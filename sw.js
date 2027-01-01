/* GREED service worker: caches the app shell and every local file for offline play. */
const CACHE = 'greed-shell-v9';

const SHELL = [
  './',
  './index.html',
  './styles.css',
  './shell.css',
  './app.js',
  './manifest.webmanifest',
  './src/core.js',
  './src/arena.js',
  './src/feel.js',
  './src/boards.js',
  './src/cosmetics.js',
  './src/ui.js',
  './src/preview.js',
  './src/shop.js',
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

  // Local files: serve from cache at once, refresh the cache in the background.
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      // One cache entry per file: ignore any query string so it cannot shadow the real file.
      const key = new URL(req.url);
      key.search = '';
      const cached = await cache.match(key.href);
      // Revalidate with the server so a cached file picks up updates on the next load.
      const network = fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.ok && res.type === 'basic') cache.put(key.href, res.clone());
          return res;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(network);
        return cached;
      }
      const fresh = await network;
      return fresh || new Response('', { status: 504, statusText: 'Offline' });
    })()
  );
});
