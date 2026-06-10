/* Berlin Vintage Walks — service worker
 * Shell cache is VERSIONED (bump SHELL_VERSION on every content change).
 * Tile cache is UNVERSIONED so users never re-download maps for an app update.
 */
var SHELL_VERSION = 'v2';
var SHELL_CACHE = 'bvw-shell-' + SHELL_VERSION;
var TILE_CACHE = 'bvw-tiles';

var SHELL_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/app.js',
  './js/data.js',
  './vendor/leaflet/leaflet.js',
  './vendor/leaflet/leaflet.css',
  './vendor/leaflet/images/marker-icon.png',
  './vendor/leaflet/images/marker-icon-2x.png',
  './vendor/leaflet/images/marker-shadow.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(SHELL_CACHE).then(function (c) { return c.addAll(SHELL_FILES); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf('bvw-shell-') === 0 && k !== SHELL_CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isTile(url) {
  // OSM tiles, or the same-origin /tiles/ path used by the hermetic test harness
  return /tile\.openstreetmap\.org\/\d+\/\d+\/\d+\.png/.test(url) ||
         /\/tiles\/\d+\/\d+\/\d+\.png/.test(url);
}

self.addEventListener('fetch', function (e) {
  var url = e.request.url;

  // Map tiles: cache-first into the unversioned tile cache.
  // This single code path serves both live panning AND the bulk prefetch
  // (the page just fetch()es tile URLs; they land here).
  if (isTile(url)) {
    e.respondWith(
      caches.open(TILE_CACHE).then(function (cache) {
        return cache.match(e.request).then(function (hit) {
          if (hit) return hit;
          return fetch(e.request).then(function (resp) {
            // opaque (no-cors) responses are fine to cache
            if (resp && (resp.ok || resp.type === 'opaque')) {
              cache.put(e.request, resp.clone());
            }
            return resp;
          });
        });
      })
    );
    return;
  }

  if (e.request.method !== 'GET') return;

  // App shell: cache-first, network fallback (and cache what we fetch).
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).then(function (resp) {
        if (resp && resp.ok && new URL(url).origin === self.location.origin) {
          var copy = resp.clone();
          caches.open(SHELL_CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return resp;
      }).catch(function () {
        // offline navigation fallback
        if (e.request.mode === 'navigate') return caches.match('./index.html');
      });
    })
  );
});
