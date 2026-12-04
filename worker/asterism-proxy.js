/* Asterism : petit relais (Cloudflare Worker) qui garde les cles hors du site public.
   A coller tel quel dans l'editeur du Worker (Cloudflare > Workers & Pages > le Worker > Modifier le code).
   Variables a declarer dans Parametres > Variables et secrets (type Secret) :
     SPOTIFY_ID, SPOTIFY_SECRET : application du tableau de bord developpeur Spotify
     DISCOGS_SHARED             : jeton d'un compte Discogs DEDIE et vide (facultatif, voir /dg/key)
   Points d'entree, tous en GET :
     /sp/isrc?isrc=FRX202312345   titre Spotify portant cet ISRC : { track, name, artists: [{ id, name }] } ou { track: null }
     /sp/upc?upc=3701478106993    album Spotify portant ce code UPC : { album, name, artists } ou { album: null }
     /sp/artist?q=Moldetek        artistes Spotify de ce nom (5 au plus) : { artists: [{ id, name, followers }] }
     /dg/key                      jeton Discogs partage, legerement brouille : { k } ou { k: null }
   Seuls le site publie et le serveur local de test peuvent l'appeler (en-tete Origin). Un script peut imiter cet
   en-tete : le relais ne donne donc acces qu'au catalogue public de Spotify, jamais a un compte. La route Discogs
   (jeton personnel) a ete retiree le 05/12/2026 : Discogs repond 429 a tout ce qui vient de Cloudflare.
   /dg/key donne donc au navigateur un jeton partage, qui appelle Discogs lui-meme (limite comptee par visiteur). Ce
   jeton est de fait public (brouille, pas chiffre) : il doit venir d'un compte Discogs dedie et vide. Le changer ou le
   supprimer ici suffit, sans republier le site. Les reponses sont gardees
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
  if (p === '/dg/key') {
    const t = env.DISCOGS_SHARED || '';
    /* Brouillage : chaine inversee puis base64, pour qu'il n'apparaisse pas tel quel. Pas une protection. */
    return json({ k: t ? btoa(t.split('').reverse().join('')) : null }, 200, origin);
  }
  if (p === '/sp/artist') {
    const q = (url.searchParams.get('q') || '').slice(0, 100);
    if (!q) return json({ error: 'q' }, 400, origin);
    const d = await spotify(env, '/search?type=artist&limit=5&q=' + encodeURIComponent(q));
    const list = (d.artists && d.artists.items) || [];
    return json({ artists: list.map(a => ({ id: a.id, name: a.name, followers: a.followers ? a.followers.total : null })) }, 200, origin, true);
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
