const cacheName = 'bagyt-shell-v06';
const shell = ['./', 'index.html', 'app.js', 'accounts.js', 'config.js', 'platform.css',
  'logo.png', 'qabilet.png', 'manifest.json', 'icon192.png', 'icon512.png',
  'fonts/montserrat-regular.woff', 'fonts/montserrat-bold.woff'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(shell)));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('bagyt-') && key !== cacheName)
    .map(key => caches.delete(key)))));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.match('./')));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
