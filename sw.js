/* Hisab Khata service worker — scoped cache and safe offline fallback. */
var CACHE_PREFIX = 'hisab-khata-';
var CACHE_NAME = CACHE_PREFIX + 'v1';
var APP_SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
var LEGACY_APP_CACHES = []; // Leave the old generic cache untouched; its ownership cannot be proven safely.

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(APP_SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (key) {
        /* Delete only caches known to belong to this app; leave other apps' caches alone. */
        return key.indexOf(CACHE_PREFIX) === 0 || LEGACY_APP_CACHES.indexOf(key) !== -1;
      }).filter(function (key) { return key !== CACHE_NAME; }).map(function (key) {
        return caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var requestUrl = new URL(request.url);
  /* Do not cache cross-origin requests (for example, remote font/CDN requests). */
  if (requestUrl.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request).then(function (response) {
      if (response && response.ok && response.type === 'basic') {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(request, copy).catch(function (error) {
            console.warn('Hisab Khata cache write skipped', error);
          });
        }).catch(function (error) {
          console.warn('Hisab Khata cache unavailable', error);
        });
      }
      return response;
    }).catch(function () {
      return caches.match(request).then(function (cached) {
        if (cached) return cached;
        /* Only page navigations may fall back to the app shell. Missing assets stay missing. */
        if (request.mode === 'navigate') {
          return caches.match('index.html').then(function (shell) {
            return shell || new Response('Offline page unavailable', {
              status: 503,
              statusText: 'Offline',
              headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            });
          });
        }
        return new Response('', { status: 504, statusText: 'Offline' });
      });
    })
  );
});
