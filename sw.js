// Offline support. Bump VERSION whenever you upload changed files,
// so everyone's installed app picks up the new version.
const VERSION = 'wrg-salary-v2.1';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './favicon-32.png',
  './raleway-latin-300-normal.woff2',
  './raleway-latin-400-normal.woff2',
  './raleway-latin-500-normal.woff2',
  './raleway-latin-600-normal.woff2',
  './raleway-latin-700-normal.woff2',
  './raleway-latin-ext-400-normal.woff2',
  './raleway-latin-ext-600-normal.woff2',
  './raleway-latin-ext-700-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Pages: try the network first (so updates show up), fall back to cache when offline.
// Everything else: cache first.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
