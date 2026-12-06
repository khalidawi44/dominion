// Dominion Empire : mises à jour automatiques et mode hors ligne
// Stratégie : réseau d'abord (toujours la dernière version publiée),
// copie en cache pour jouer sans connexion.
const V = 'dominion-v3';
const CORE = ['./', 'index.html', 'maps.json', 'art.js', 'manifest.webmanifest', 'icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const same = new URL(e.request.url).origin === self.location.origin;
  // pour nos propres fichiers, on contourne le cache HTTP du navigateur : la nouvelle version arrive dès l'ouverture
  const req = same ? new Request(e.request, { cache: 'no-cache' }) : e.request;
  e.respondWith(
    fetch(req).then(r => {
      if (r.ok && (r.type === 'basic' || r.type === 'cors')) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
