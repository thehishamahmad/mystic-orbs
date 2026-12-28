// Offline cache. Change VERSION whenever any file in this folder changes.
const VERSION = 'mystic-orbs-2.2.0-pause-menu-patch-r2';
const FILES = ['./', './index.html', './audio/music.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-maskable-192.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png', './favicon.ico'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))));
});
// a new version takes over once every open copy of the game is closed, so play is never interrupted
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('mystic-orbs-') && n !== VERSION).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, {ignoreSearch: true}))
    .then(hit => hit || fetch(e.request).catch(err => {
      if (e.request.mode === 'navigate') return caches.open(VERSION).then(c => c.match('./index.html'));
      throw err;
    })));
});
