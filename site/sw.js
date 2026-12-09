// کش آفلاین. CI مقدار VERSION را در هر دیپلوی عوض می‌کند.
const VERSION = 'dev';
const PREFIX = 'hafez-yalda-';
const CORE = ['./', 'index.html', 'styles.css', 'js/app.js', 'js/core.js', 'js/story.js',
  'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'data/hafez.json'];
// این‌ها در توسعهٔ محلی ممکن است وجود نداشته باشند
const OPTIONAL = ['fonts/Vazirmatn.woff2'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(PREFIX + VERSION);
  await cache.addAll(CORE);
  await Promise.allSettled(OPTIONAL.map(u => cache.add(u)));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const key of await caches.keys())
    if (key.startsWith(PREFIX) && key !== PREFIX + VERSION) await caches.delete(key);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const { request } = e;
  const url = new URL(request.url);
  // صدا کش نمی‌شود و درخواست‌های Range مستقیم به شبکه می‌روند
  if (request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('.mp3')) return;
  e.respondWith((async () => {
    const cache = await caches.open(PREFIX + VERSION);
    const hit = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
    return hit || fetch(request);
  })());
});
