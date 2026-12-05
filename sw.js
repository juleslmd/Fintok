// Cache hors-ligne : l'app marche sans connexion après la 1re ouverture.
const V = 'fintok-v4';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'content.js', 'manifest.webmanifest', 'icon-512.png', 'content/s1.js', 'content/s2.js', 'content/s3.js', 'content/s4.js', 'content/s5.js', 'content/s6.js', 'speech.js', 'audio/index.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))));
  self.clients.claim();
});
// réseau d'abord (pour recevoir les mises à jour du cours), cache si hors-ligne
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(V).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request)));
});
