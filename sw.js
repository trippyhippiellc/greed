/* GREED service worker: caches the app shell and every local file for offline play. */
const CACHE = 'greed-shell-v24';

const SHELL = [
  './',
  './index.html',
  './styles.css',
  './shell.css',
  './shell-shop.css',
  './shell-test.css',
  './shell-end.css',
  './shell-r15.css',
  './img/table.avif',
  './img/tray.avif',
  './img/coin.avif',
  './img/sweeper.avif',
  './img/dot.avif',
  './app.js',
  './manifest.webmanifest',
  './src/core.js',
  './src/menu_tray.js',
  './src/arena.js',
  './src/feel.js',
  './src/audio.js',
  './src/feel-base.js',
  './src/feel-art.js',
  './src/feel-draw.js',
  './src/feel-paint.js',
  './src/feel-render.js',
  './fonts/alfa-slab-one-latin.woff2',
  './src/boards.js',
  './src/cosmetics.js',
  './src/ui.js',
  './src/preview.js',
  './src/shop.js',
  './src/products.js',
  './src/payments.js',
  './src/dev_tester.js',
  './src/coin_shop.js',
  './src/run.js',
  './src/shell.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // Cache each file on its own so one missing file cannot break the whole install.
      await Promise.all(
        SHELL.map((url) =>
          fetch(new Request(url, { cache: 'reload' }))
            .then((res) => (res && res.ok ? cache.put(url, res) : null))
            .catch(() => null)
        )
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Page loads: network first, fall back to the cached shell when offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(req);
          if (fresh && fresh.ok) {
            const cache = await caches.open(CACHE);
            cache.put('./index.html', fresh.clone());
          }
          return fresh;
        } catch (err) {
          const cache = await caches.open(CACHE);
          return (
            (await cache.match('./index.html')) ||
            (await cache.match('./')) ||
            new Response('<h1>GREED is offline</h1>', { headers: { 'Content-Type': 'text/html' } })
          );
        }
      })()
    );
    return;
  }

  // Local files: network first so a deploy is picked up at once and a phone never
  // runs a new index.html with an old cached script. Fall back to cache offline.
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      // One cache entry per file: ignore any query string so it cannot shadow the real file.
      const key = new URL(req.url);
      key.search = '';
      try {
        const fresh = await fetch(req, { cache: 'no-cache' });
        if (fresh && fresh.ok) {
          if (fresh.type === 'basic') cache.put(key.href, fresh.clone());
          return fresh;
        }
      } catch (err) { /* offline: use the cached copy */ }
      const cached = await cache.match(key.href);
      return cached || new Response('', { status: 504, statusText: 'Offline' });
    })()
  );
});
