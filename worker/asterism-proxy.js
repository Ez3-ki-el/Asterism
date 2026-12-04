/* Asterism : petit relais (Cloudflare Worker) qui garde les cles hors du site public.
   A coller tel quel dans l'editeur du Worker (Cloudflare > Workers & Pages > le Worker > Modifier le code).
   Variables a declarer dans Parametres > Variables et secrets (type Secret pour les trois) :
     SPOTIFY_ID, SPOTIFY_SECRET : application du tableau de bord developpeur Spotify
     DISCOGS_TOKEN              : jeton personnel Discogs (Parametres > Developpeurs)
   Points d'entree, tous en GET :
     /sp/isrc?isrc=FRX202312345   titre Spotify portant cet ISRC : { track, name, artists: [{ id, name }] } ou { track: null }
     /sp/upc?upc=3701478106993    album Spotify portant ce code UPC : { album, name, artists } ou { album: null }
     /sp/artist?q=Moldetek        artistes Spotify de ce nom (5 au plus) : { artists: [{ id, name, followers }] }
     /dg/<chemin Discogs>?...     relais vers api.discogs.com, limite a database/search, artists/ et releases/
   Seuls le site publie et le serveur local de test peuvent l'appeler (en-tete Origin). Les reponses sont gardees
   7 jours dans le cache de Cloudflare pour menager les quotas. Aucune donnee de visiteur n'est stockee. */

const ORIGINS = ['https://ez3-ki-el.github.io', 'http://localhost:8765'];
const CACHE_S = 7 * 24 * 3600;
let spToken = null, spExp = 0;

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0],
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Vary': 'Origin'
  };
}
function json(data, status, origin, cacheable) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheable ? 'public, max-age=' + CACHE_S : 'no-store' }, cors(origin))
  });
}

async function spotifyToken(env) {
  if (spToken && Date.now() < spExp - 60000) return spToken;
  const r = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { 'Authorization': 'Basic ' + btoa(env.SPOTIFY_ID + ':' + env.SPOTIFY_SECRET),
      'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=client_credentials'
  });
  if (!r.ok) throw new Error('Spotify jeton ' + r.status);
  const d = await r.json();
  spToken = d.access_token; spExp = Date.now() + d.expires_in * 1000;
  return spToken;
}
async function spotify(env, path) {
  const r = await fetch('https://api.spotify.com/v1' + path, { headers: { 'Authorization': 'Bearer ' + await spotifyToken(env) } });
  if (r.status === 429) throw new Error('Spotify occupe');
  if (!r.ok) throw new Error('Spotify ' + r.status);
  return r.json();
}

async function handle(url, env, origin) {
  const p = url.pathname;
  if (p === '/sp/isrc') {
    const isrc = (url.searchParams.get('isrc') || '').toUpperCase();
    if (!/^[A-Z0-9]{12}$/.test(isrc)) return json({ error: 'isrc' }, 400, origin);
    const d = await spotify(env, '/search?type=track&limit=1&q=' + encodeURIComponent('isrc:' + isrc));
    const t = d.tracks && d.tracks.items && d.tracks.items[0];
    return json(t ? { track: t.id, name: t.name, artists: t.artists.map(a => ({ id: a.id, name: a.name })) } : { track: null }, 200, origin, true);
  }
  if (p === '/sp/upc') {
    const upc = (url.searchParams.get('upc') || '').replace(/\D/g, '');
    if (upc.length < 8 || upc.length > 14) return json({ error: 'upc' }, 400, origin);
    const d = await spotify(env, '/search?type=album&limit=1&q=' + encodeURIComponent('upc:' + upc));
    const a = d.albums && d.albums.items && d.albums.items[0];
    return json(a ? { album: a.id, name: a.name, artists: a.artists.map(x => ({ id: x.id, name: x.name })) } : { album: null }, 200, origin, true);
  }
  if (p === '/sp/artist') {
    const q = (url.searchParams.get('q') || '').slice(0, 100);
    if (!q) return json({ error: 'q' }, 400, origin);
    const d = await spotify(env, '/search?type=artist&limit=5&q=' + encodeURIComponent(q));
    const list = (d.artists && d.artists.items) || [];
    return json({ artists: list.map(a => ({ id: a.id, name: a.name, followers: a.followers ? a.followers.total : null })) }, 200, origin, true);
  }
  if (p.startsWith('/dg/')) {
    const rest = p.slice(4);
    if (!/^(database\/search|artists\/\d+(\/releases)?|releases\/\d+)$/.test(rest)) return json({ error: 'chemin' }, 400, origin);
    const r = await fetch('https://api.discogs.com/' + rest + url.search, {
      headers: { 'Authorization': 'Discogs token=' + env.DISCOGS_TOKEN, 'User-Agent': 'AsterismProxy/1.0' }
    });
    const body = await r.text();
    return new Response(body, { status: r.status, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': r.ok ? 'public, max-age=' + CACHE_S : 'no-store' }, cors(origin)) });
  }
  return json({ error: 'inconnu' }, 404, origin);
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors(origin) });
    if (request.method !== 'GET') return json({ error: 'methode' }, 405, origin);
    if (!ORIGINS.includes(origin)) return json({ error: 'origine' }, 403, origin);
    const url = new URL(request.url);
    /* Cache partage de Cloudflare, cle = adresse sans l'origine. */
    const key = new Request(url.toString(), { method: 'GET' });
    const hit = await caches.default.match(key);
    if (hit) {
      const res = new Response(hit.body, hit);
      Object.entries(cors(origin)).forEach(([k, v]) => res.headers.set(k, v));
      return res;
    }
    let res;
    try { res = await handle(url, env, origin); }
    catch (e) { return json({ error: String(e && e.message || e) }, 502, origin); }
    if (res.ok && (res.headers.get('Cache-Control') || '').startsWith('public')) ctx.waitUntil(caches.default.put(key, res.clone()));
    return res;
  }
};
