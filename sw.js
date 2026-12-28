// Offline support. Pages load from the network when online (so new weeks show up
// right away) and fall back to the saved copy when offline.
// When you add a week, add its folder to PAGES and bump VERSION.
const VERSION = 'trail-v11';
const PAGES = [
  './',
  'weeks/2026-11-02-pip-the-watchman/',
  'weeks/2026-11-09-sunny-the-lion/',
  'weeks/2026-11-16-coo-comes-home/',
  'weeks/2026-11-23-wally-the-whale/',
  'weeks/2026-11-30-mika-the-dove/',
  'weeks/2026-12-07-dusty-the-colt/',
  'weeks/2026-12-14-clover-the-calf/',
  'weeks/2026-12-21-lumi-the-lamb/',
  'weeks/2026-12-28-wren-the-songbird/',
];
const CORE = [...PAGES, 'manifest.webmanifest', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then(hit => hit || caches.match(req.url.replace(/index\.html$/, ''))))
  );
});
