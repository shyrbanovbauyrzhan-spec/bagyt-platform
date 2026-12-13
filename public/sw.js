const cacheName = 'bagyt-shell-v17';
const shell = ['./', 'index.html', 'app.js', 'accounts.js', 'onboarding.js', 'classroom.js', 'config.js', 'platform.css',
  'logo.png', 'qabilet.png', 'manifest.json', 'icon192.png', 'icon512.png',
  'fonts/montserrat-regular.woff', 'fonts/montserrat-bold.woff',
  'design.css',
  'design.js',
  'career-explorer.js',
  'career-catalog-data.js',
  'career-profiles.js',
  'admissions.js',
  'catalog-editor.js',
  'admissions-data.js',
  'admissions-numbers.js',
  'admissions.css',
  'assessment-bank.js',
  'assessment-insights.js',
  'assessment-flow.js',
  'portfolio-report.js',
  'portfolio-report.css',
  'design-talents.js',
  'qabilet-bank.js',
  'qabilet.js',
  'qabilet-account.js',
  'qabilet.css',
  'assets/curiosity.webp',
  'assets/direction.webp',
  'assets/friends/01.webp',
  'assets/friends/02.webp',
  'assets/friends/03.webp',
  'assets/friends/04.webp',
  'assets/friends/05.webp',
  'assets/friends/06.webp',
  'assets/friends/07.webp',
  'assets/friends/08.webp',
  'assets/friends/09.webp',
  'assets/friends/10.webp',
  'assets/friends/11.webp',
  'assets/friends/12.webp',
  'assets/friends/13.webp',
  'assets/friends/14.webp',
  'assets/friends/15.webp',
  'assets/friends/16.webp',
  'assets/friends/17.webp',
  'assets/friends/18.webp',
  'assets/friends/19.webp',
  'assets/friends/20.webp',
  'assets/home-hero.webp',
  'assets/sidebar.webp'];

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
