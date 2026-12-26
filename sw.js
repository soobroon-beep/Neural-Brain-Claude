/* Neural Brain · service worker: la app abre sin internet, pero siempre busca primero la versión nueva. */
const CACHE = 'neural-brain-v27';
const ASSETS = ['./zelda/zelda.js?v=2', './zelda/zelda.webp?v=1', './zelda/mesh.json?v=1', './zelda/zelda-full.webp?v=1', './zelda/zelda-head.webp?v=1', './', './index.html', './app.js', './app.css', './graph-view.js', './ingest.js', './ias-lib.js', './mis-ias.js', './icons/marcas/claude.svg', './icons/marcas/openai.svg', './icons/marcas/gemini.svg', './brain-learn.js', './graphs.js', './week-review.js', './neura.js', './voz-limpia.js', './ai-core-lib.js', './manifest.json', './icon-192.png', './manifest-pc2.json', './icon-pc2-32.png', './icon-pc2-96.png', './icon-pc2-192.png', './icon-pc2-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Firebase, IA y fuentes: directo a la red
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
