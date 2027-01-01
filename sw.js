const CACHE = 'hillview-fighters-v41';
const ASSETS = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './intro.mp4',
  './assets/stage-main.webp', './assets/stage-mid.webp',
  './assets/stage-foreground.webp',
  './assets/stages/thumb-merlion.webp','./assets/stages/thumb-hawker.webp',
  './assets/stages/thumb-gess.webp','./assets/stages/thumb-orchard.webp',
  './assets/stages/thumb-hdb.webp','./assets/stages/thumb-sentosa.webp',
  './assets/stages/thumb-marina.webp','./assets/stages/thumb-hillview.webp',
  './assets/ian/idle1.webp', './assets/noah/idle1.webp',
  './assets/eunjin/idle1.webp', './assets/seonguk/idle1.webp'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; })
    .catch(() => caches.match(e.request).then(m => m || caches.match('./index.html')))
  );
});
