const CACHE = 'pocket-ledger-__RELEASE__';
const FILES = __PRECACHE__;
const absolute = (path) => new URL(path, self.registration.scope).href;
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(absolute));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // Keep the preceding release's assets for any page still using its modules.
    const keys = (await caches.keys()).filter((key) => key.startsWith('pocket-ledger-') && key !== CACHE);
    for (const key of keys.slice(0, -1)) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(caches.open(CACHE).then(async (cache) => (await cache.match(absolute('./index.html'))) || fetch(request)));
  } else if (FILES.some((file) => absolute(file) === request.url) || new URL(request.url).pathname.includes('/assets/')) {
    event.respondWith(caches.match(request).then((response) => response || fetch(request)));
  }
});
