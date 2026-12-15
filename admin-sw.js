// Eshonguzar M34 admin ilovasi — service worker
// Har doim internetdan yangisini oladi; internet bo'lmasa oxirgi saqlangan nusxani ko'rsatadi.
const CACHE = 'em-admin-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.mode !== 'navigate') return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('admin.html', copy)); }
      return res;
    }).catch(() => caches.open(CACHE).then(c => c.match('admin.html')).then(r => r || Response.error()))
  );
});
