// Network first, so updates show up at once. The cached copy is only used offline.
const CACHE = 'crocoboom-2';
const FILES = ['./', 'style.css', 'game.js', 'sound.js', 'words.js', 'manifest.webmanifest', 'icons/icon-192.png',
  'fonts/bagel-fat-one-latin-400-normal.woff2', 'fonts/gabarito-latin-wght-normal.woff2'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('crocoboom-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
