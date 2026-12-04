# Asterism

![Asterism](og.png)

Asterism est une carte interactive des artistes proches les uns des autres, dans l'esprit de l'ancien TuneGlue Music Map. On cherche un artiste, on ouvre sa fiche, et on explore le graphe de proche en proche. Les données viennent d'API publiques, sans clé : Deezer d'abord, complété par iTunes, MusicBrainz, ListenBrainz et Wikidata.

Un astérisme est une figure d'étoiles reconnaissable, comme la Grande Ourse. C'est ce que dessinent des artistes reliés entre eux, et c'est aussi le nom du signe typographique ⁂ qui a inspiré le logo.

Pas de build, pas de serveur, pas de clé d'API : tout se passe dans le navigateur. On peut ouvrir `index.html` directement depuis le disque.

## Fonctions

- **Accueil** : le titre et un court texte de présentation ; on commence par la recherche ou par « Surprends-moi ».
- **Recherche** d'un artiste, ou bouton **Surprends-moi** (recherche au hasard, puis un saut vers un voisin pour tomber sur un artiste bien relié).
- **Fiche** au clic sur un nœud (déplaçable par son en-tête sur grand écran, position mémorisée, double-clic sur l'en-tête pour la replacer) : Explorer, Écouter, Top des titres ouvert par défaut (3 à 10, réglable). La barre de lecture se déplace dans l'extrait de 30 secondes.
- **Lecteur** : un encart séparé, en bas à droite (sous la recherche sur téléphone), visible pendant toute la lecture. Photo cliquable pour rouvrir la fiche, lecture et pause, temps, barre de progression. Volume réglable avec bouton pour couper le son, mémorisé d'une visite à l'autre. La musique continue quand on ferme la fiche ou qu'on regarde un autre artiste (seule l'écoute au survol s'arrête).
- **Écouter ses voisins** : depuis la fiche ou le menu, l'artiste puis ses voisins, du plus compatible au moins compatible, un extrait chacun, pilotée depuis l'encart du lecteur (précédent, suivant, arrêter, position 3/21). Choisir un artiste à la main arrête l'écoute. En mode Spotify (sur ordinateur), c'est une radio en titres entiers : chaque artiste qui a un profil Spotify joue son titre le plus populaire dans le lecteur Spotify, avec les mêmes commandes en haut du lecteur, puis la radio passe au voisin suivant ; les autres gardent leur extrait Deezer. Avec le relais, la radio joue pour chaque voisin son titre le plus écouté chez Deezer, retrouvé chez Spotify par son ISRC, dans le lecteur d'un titre (titre affiché, fin nette) ; « Copier » dans le lecteur, ou le message de fin de radio, met les titres écoutés en liens Spotify dans le presse-papiers. Sans ce titre, la radio prend le lecteur de l'artiste, qui ne dit pas quel titre joue : la fin d'un titre se repère alors à sa position.
- **Chemin entre deux artistes** : « Chemin vers… » dans le menu d'un artiste, puis un clic sur l'artiste d'arrivée. La carte surligne la chaîne qui les relie (le reste est estompé) et un bandeau la détaille : chaque nom est cliquable, et « Écouter le chemin » joue un extrait par étape. Le chemin ne passe que par les liens affichés ; à nombre d'étapes égal, il préfère les meilleurs scores. Échap le retire.
- **Discographie** : albums, EP et singles Deezer avec pochette et année, un clic joue le premier extrait de l'album. Deezer mélange parfois des homonymes sous un même artiste et ajoute ses featurings : les sorties d'un genre éloigné du genre dominant, quand elles forment un vrai groupe, sont repliées sous « + N sorties d'un autre genre ».
- **Mes écoutes** : marquer un artiste « À écouter », « Aimé » ou « Écouté ». Un anneau entoure sa photo sur la carte (plein orange pour Aimé, tirets orange pour À écouter, pointillé fin pour Écouté), avec une légende et un filtre « Tout, Aimés, À écouter, Écoutés » dans les réglages (groupe Affichage) qui estompe les autres artistes. Le bouton « Mes écoutes », à côté de « Surprends-moi », affiche leur nombre et ouvre la liste : filtre par état, changement d'état, retrait, ouverture de l'artiste sur la carte, export en fichier texte avec les liens Deezer. Tout reste dans le navigateur.
- **Repli Apple** : quand Deezer n'a aucun extrait, ceux d'Apple (iTunes) prennent le relais, avec un appariement strict sur le nom.
- **Ouvrir ailleurs** : logos Deezer, Spotify, Apple Music, YouTube Music, Bandcamp et SoundCloud. Lien exact quand Wikidata connaît l'artiste (souligné en orange), sinon recherche sur le nom.
- **Identité et liens (Wikidata)** : genres, pays, dates, site officiel, Instagram, Discogs, Wikipédia, pour les artistes qui ont une fiche Wikidata.
- **Écouter avec Spotify** : un mode à activer dans Réglages, rubrique Écoute, ou par le lien « Écouter avec Spotify » de la fiche, et retenu d'une visite à l'autre. Le bouton Écouter de la fiche charge alors l'artiste dans le lecteur officiel de Spotify, ancré en bas de l'écran, qui reste en place quand on passe d'un artiste à l'autre (Agrandir montre la liste des titres). Titres en entier si le visiteur est connecté à Spotify dans ce navigateur, sinon extraits de 30 secondes. Sur écran tactile, le bouton ouvre l'artiste dans l'application Spotify. Le profil Spotify vient de Wikidata, sinon de la fiche MusicBrainz de l'artiste, retrouvée par son lien Deezer (donc sans homonyme possible) : sur une carte techno underground comme celle de DICA, Wikidata n'en connaît aucun et MusicBrainz 9 sur 21. En mode Spotify, dernier recours : les codes ISRC de trois titres Deezer de l'artiste, que MusicBrainz relie à l'enregistrement exact, donc à l'artiste, même quand sa fiche ne porte pas le lien Deezer (2 profils de plus sur les 12 restants de cette carte). Mieux, quand le relais est joignable : Spotify retrouve lui-même le titre qui porte l'ISRC, donc l'artiste exact (les 10 derniers de la carte de DICA, et Moldetek) ; sans ISRC reconnu, une recherche par nom n'est gardée que si un seul artiste Spotify porte exactement ce nom. S'il y a plusieurs profils, on garde celui qui porte le nom de l'artiste. Sans profil connu, on garde l'extrait Deezer ; ajouter le lien Spotify sur la fiche MusicBrainz de l'artiste suffit à le rendre écoutable. Le menu du clic droit suit le même mode. Une seule musique à la fois : Spotify met l'extrait Deezer en pause et inversement, et l'écoute au survol se tait pendant que Spotify joue. Rien n'est chargé depuis Spotify avant que le visiteur demande à écouter. Avec le relais, la liste des titres de la fiche reste affichée et chaque titre se joue en entier sur Spotify (son ISRC Deezer donne le même titre chez Spotify ; sur téléphone, il s'ouvre dans l'application) ; un titre absent de Spotify garde son extrait Deezer. **Copier pour Spotify** : « Copier ces titres pour Spotify » sous la liste de la fiche, et « Copier pour Spotify » dans Mes écoutes (le titre le plus écouté de chaque artiste affiché) mettent des liens de titres dans le presse-papiers ; collés dans une playlist de l'application Spotify sur ordinateur (Ctrl+V), ils s'y ajoutent tous, sans connecter son compte au site.
- **Biographie (Wikipédia)** : le résumé de la page Wikipédia liée à la fiche Wikidata (jamais une recherche par nom, trop d'homonymes), dans la langue de l'interface si elle existe, avec la source et la licence CC BY-SA.
- **Genres (MusicBrainz)** : les genres votés par la communauté MusicBrainz, à côté des styles Discogs.
- **Score de compatibilité** de chaque lien, avec ses preuves source par source (au survol d'un lien et dans la fiche).
- **Radio Deezer et collaborations** : toujours actives, elles complètent les artistes similaires à chaque exploration. Chaque type de lien a sa case dans la légende du groupe Sources.
- **Sources étendues** (option expérimentale, décochée par défaut) : en plus de la radio et des collaborations, artistes du même label, voisins ListenBrainz, relations MusicBrainz (même artiste ou groupe), influences Wikidata (« influencé par », dans les deux sens, retrouvées chez Deezer par leur identifiant Deezer). Les styles Discogs (Freetekno, Tribal, House...) de l'artiste et de ses voisins ajustent le score : des styles proches le renforcent, des styles sans rapport le réduisent. Les styles de l'artiste sélectionné s'affichent dans sa fiche. Un panneau montre l'avancement de chaque source (la bulle d'aide passe alors en haut pour ne pas le cacher), et les nouveaux artistes arrivent tous ensemble. Quand Deezer propose peu de voisins, la fiche invite à les essayer.
- **Réglages** en quatre groupes : Affichage (focus, distance, score minimal, petits artistes), Écoute, Sources, Carte. Un score minimal actif s'affiche en pastille orange sur le titre « Réglages », même panneau fermé.
- **Sur téléphone** : la fiche est un tiroir à trois hauteurs (réduit, moitié, plein écran) qu'on tire par sa poignée ou son en-tête, et qu'on ferme en le glissant vers le bas ; le mini-lecteur se pose juste au-dessus. Cibles tactiles d'au moins 40 pixels, zoom au pincement (pas de boutons + et −).
- **Longueur des liens** : plus la compatibilité est forte, plus le lien est court (de la moitié à une fois et demie la distance réglée).
- **Petits artistes** : estompe les artistes au-delà d'un nombre de fans, pour faire ressortir les petits.
- **Partage** : un lien qui contient toute la carte, ou une image PNG.
- **Menu contextuel**, **annuler et rétablir**, **écoute au survol** (option), **mode clair ou sombre**, **français ou anglais (selon la langue du navigateur : français si elle est française, anglais sinon ; le bouton FR / EN mémorise ton choix)**, aide intégrée (bouton `?`).

## Raccourcis

| Action | Souris | Clavier | Tactile |
| --- | --- | --- | --- |
| Ouvrir la fiche | clic | | tap |
| Explorer un artiste | double-clic | Entrée | double-tap |
| Menu de l'artiste | clic droit | | appui long |
| Passer à l'artiste voisin | | flèches | |
| Chercher un artiste | | `/` | |
| Zoomer, dézoomer | molette, boutons + et − | `+`, `-` | pincement |
| Supprimer l'artiste sélectionné | | Suppr | |
| Annuler, rétablir | | Ctrl+Z, Ctrl+Y | |
| Fermer l'aide, puis la fiche | | Échap | |
| Afficher l'aide | bouton `?` | `?` | bouton `?` |

L'adresse de la page mémorise l'artiste de départ : `.../#Radiohead` ouvre directement la carte de Radiohead. Un lien de partage commence par `#s=` et contient la carte entière.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Structure de la page et balises de référencement, puis chargement des scripts. |
| `style.css` | Tous les styles (variables de thème, bureau, puis mobile). |
| `js/core.js` | Base : débogage, cache local, API Deezer, état du graphe, simulation, types de liens et score. |
| `js/sources.js` | Sources étendues et panneau de progression. |
| `js/render.js` | Dessin du graphe sur le canevas et interactions (zoom, glisser, survol). |
| `js/actions.js` | Menu contextuel, historique, partage par lien et image. |
| `js/card.js` | Fiche de l'artiste : écoute, top des titres, repli Apple, Wikidata, logos. |
| `js/ui.js` | Recherche, réglages, bulles de retour, zoom, aide, clavier, thème. |
| `js/i18n.js` | Dictionnaire anglais, traduction du HTML statique, bascule de langue. |
| `js/boot.js` | Démarrage. |
| `og.png` | Image d'aperçu pour le partage (1200 x 630), sans photo d'artiste. |
| `logo.svg` | Le logo seul, qui s'adapte au mode clair ou sombre. |
| `sitemap.xml` | Plan du site, à déclarer dans la Search Console. |
| `.nojekyll` | Désactive le traitement Jekyll de GitHub Pages, inutile ici. |

**Numéro de version** : `index.html` charge `style.css` et les scripts avec `?v=AAAAMMJJx`. GitHub Pages autorise 10 minutes de cache : sans changer ce numéro à chaque publication, un visiteur peut recevoir le nouveau `index.html` avec d'anciens scripts. Changer les neuf occurrences d'un coup (même valeur partout).

Les scripts sont des scripts classiques, pas des modules : ils partagent la portée globale et sont chargés dans l'ordre ci-dessus. C'est ce qui permet d'ouvrir `index.html` depuis le disque (les modules y sont bloqués par le navigateur). Conséquence : un fichier ne doit pas appeler, au chargement, une fonction définie dans un fichier suivant. Les appels faits plus tard (clics, minuteries) ne posent pas de problème.

## Développer

- **Mode débogage** : ajouter `?debug=1` à l'adresse (ou mettre `mg-debug` à `1` dans le stockage local). Les erreurs volontairement ignorées (source indisponible, stockage refusé, lien de partage illisible) sont alors écrites dans la console.
- **Traductions** : tout texte affiché passe par `T('texte français', { valeurs })` et doit avoir son entrée dans le dictionnaire `EN` de `js/i18n.js`. Le HTML statique est traduit automatiquement s'il a une entrée.
- **Tester en local** : ouvrir `index.html` directement, ou servir le dossier (`python -m http.server`) pour tester sur téléphone.

## Publier sur GitHub Pages

La page est statique, il suffit de la servir telle quelle : **Settings > Pages > Build and deployment**, source **Deploy from a branch**, branche `main`, dossier `/ (root)`. Chaque push sur `main` met le site à jour en une ou deux minutes.

Si le compte ou le nom du dépôt changent, il faut mettre à jour l'adresse à quatre endroits : la balise `canonical`, les balises Open Graph et Twitter, les données structurées de `index.html`, et `sitemap.xml`. L'adresse de base des liens de partage ouverts depuis le disque est aussi dans `js/actions.js` (`SHARE_BASE`).

## Référencement

Ce qui est en place :

- Titre, description, adresse canonique, balises Open Graph et Twitter, données structurées `WebApplication`, couleur de thème claire et sombre.
- Un texte réel dans l'écran d'accueil, visible par tous les visiteurs, avec un seul `h1`.
- Une image de partage et un plan du site.

À faire, plutôt avec un nom de domaine :

1. Vérifier le site dans la [Google Search Console](https://search.google.com/search-console), puis y déclarer `sitemap.xml`.
2. Faire de même dans les outils pour webmasters de Bing.
3. Obtenir quelques liens entrants : c'est ce qui compte le plus pour un petit outil de niche.

Limites : un `robots.txt` placé dans ce dépôt serait ignoré (les robots ne le cherchent qu'à la racine du domaine `github.io`), et les adresses du type `#Radiohead` ne sont pas indexées, car Google ignore ce qui suit le `#`.

## Notes techniques

- **Deezer** : appels en JSONP (`output=jsonp`), car l'API ne renvoie pas d'en-têtes CORS. Environ 50 requêtes toutes les 5 secondes par adresse IP ; les sources étendues sont cadencées et réessayées en cas de quota dépassé. Le mode JSONP n'est pas garanti dans la durée.
- **Apple (iTunes Search)** : sans clé. Si `fetch` est refusé par le navigateur ou le réseau, un second essai passe par une balise script (JSONP, sans le paramètre `output=jsonp` que l'API refuse).
- **Discogs** : jeton obligatoire depuis décembre 2026. Le relais fournit un jeton partagé (`/dg/key`, secret `DISCOGS_SHARED`, compte Discogs dédié et vide : ce jeton est de fait public). Un visiteur peut coller le sien dans Réglages > Sources (« Jeton Discogs »), prioritaire, gardé dans son navigateur seulement (`mg-dgtoken`), jamais dans le site publié ; le navigateur appelle Discogs directement (60 requêtes par minute, file à une requête toutes les 1,1 s), réponses en cache 30 jours. Sans jeton, ou jeton refusé (Discogs le signale sans en-tête CORS, donc comme une panne réseau), plus aucune requête jusqu au prochain chargement. Un jeton personnel donne accès à tout le compte Discogs : le créer sur un compte dédié, vide.
- **MusicBrainz** : une requête toutes les 1,3 seconde au plus, réessais en cas de 503. **ListenBrainz**, **Wikidata** : sans clé, CORS ouvert.
- **Liens de partage** : toutes les valeurs sont vérifiées avant usage (identifiants entiers, empreintes d'image, types de liens, preuves), car un lien peut venir de n'importe qui.
- **Stockage local** : réglages (`mg-theme`, `mg-lang`, `mg-hover`, `mg-ext`, `mg-kinds`, `mg-min`, `mg-top`, `mg-fan`, `mg-hint`, `mg-markf`, `mg-spot`, `mg-dgtoken`), mes écoutes (`mg-marks`) et cache `mg-cache` (fiche Wikidata 7 jours, identifiant MusicBrainz et styles Discogs 30 jours, 600 entrées au plus).
- **d3** : chargé depuis jsDelivr en version figée (`d3@7.9.0`).
- **Logos** : icônes monochromes Simple Icons (CC0), intégrées dans `js/card.js`. Les marques appartiennent à leurs propriétaires.
- **Typographie** : Fraunces (titres, noms) et IBM Plex Mono (interface, noms sur la carte), chargées depuis Google Fonts, avec repli sur les polices système. La carte est redessinée une fois les polices chargées.

## Mentions

Projet indépendant, sans lien avec Deezer, Apple, Spotify ni les autres services cités. Les noms, images et extraits audio appartiennent à leurs ayants droit. Les données Wikidata sont sous licence CC0 ; Wikipédia n'est cité que par des liens. Vérifier les conditions d'utilisation de chaque API avant tout usage au-delà d'une démonstration personnelle.

Licence : à choisir par l'auteur du dépôt.

## Relais avec clés (Cloudflare Worker)

Le dossier `worker/` contient `asterism-proxy.js`, un petit relais hébergé gratuitement chez Cloudflare (`https://asterism-proxy.guigner-f.workers.dev`), qui garde les clés hors du site public. Il ne répond qu'au site publié et au serveur local de test, garde ses réponses 7 jours en cache et ne stocke rien des visiteurs.

- `/sp/isrc?isrc=…` : le titre Spotify qui porte cet ISRC, et ses artistes.
- `/sp/upc?upc=…` : l'album Spotify qui porte ce code UPC (celui de l'album Deezer). En mode Spotify, un clic sur un album de la discographie le charge entier dans le lecteur Spotify ; sans réponse du relais, l'extrait Deezer comme avant.
- `/sp/artist?q=…` : les artistes Spotify d'un nom (5 au plus).
- `/dg/key` : le jeton Discogs partagé, légèrement brouillé (pas chiffré). Le navigateur appelle Discogs lui-même avec. Le changer ou le supprimer dans Cloudflare suffit, sans republier le site.

Discogs exige un jeton depuis décembre 2026 et répond « trop de requêtes » à tout ce qui vient de Cloudflare : le relais ne le joint pas (la route `/dg/` a été retirée). Les styles passent par le jeton de chaque visiteur, saisi dans Réglages.

Sécurité : les clés restent dans les secrets Cloudflare et ne sont jamais renvoyées. La vérification de l'origine n'arrête que les navigateurs, un script peut l'imiter ; le relais ne donne donc accès qu'au catalogue public de Spotify, jamais à un compte. Pour limiter un usage abusif : règle gratuite de limite de débit dans Cloudflare (Security > WAF > Rate limiting rules), et régénérer le secret Spotify au moindre doute.

Mise en place : application sur le tableau de bord développeur Spotify (Web API ; depuis 2026 le propriétaire doit être abonné Premium), Worker créé depuis « Start with Hello World! », code collé dans l'éditeur, puis les variables de type Secret dans Settings > Variables and Secrets : `SPOTIFY_ID`, `SPOTIFY_SECRET` et, facultatif, `DISCOGS_SHARED` (jeton d'un compte Discogs dédié et vide). L'adresse du relais est dans `PROXY` (js/core.js) ; vide, le site se contente des sources sans clé. Pour essayer une autre adresse sans publier : `localStorage.setItem('mg-proxy', 'https://…')`.
