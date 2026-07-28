self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('bendahara-v3').then((cache) => { // UDAH GANTI V3
      return cache.addAll(['index.html', 'manifest.json']);
    })
  );
});
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});