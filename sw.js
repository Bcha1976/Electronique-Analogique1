/* Électronique Analogique 1 : service worker (application installable, lecture hors ligne).
   Pages HTML et PDF : réseau d'abord, copie en cache en secours (un PDF est gardé dès sa première ouverture).
   CSS, JS, images, polices : copie en cache servie tout de suite, mise à jour en arrière-plan.
   Après un changement de cette stratégie ou de la liste PRECACHE, augmenter VERSION. */
var VERSION = 'ea1-v1';
var CACHE = VERSION;
var PRECACHE = [
  './', 'index.html', 'en/index.html',
  'manifest.webmanifest', 'en/manifest.webmanifest',
  'assets/site.css', 'assets/ea1.css', 'assets/site.js', 'assets/favicon.svg',
  'en/assets/site.css', 'en/assets/ea1.css', 'en/assets/site.js', 'en/assets/favicon.svg',
  'assets/icons/icon-192.png', 'assets/icons/maskable-192.png', 'assets/icons/apple-touch-icon.png',
  'img/couverture.png'
];
var ROOT = new URL('./', self.location).href;

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    // Chaque fichier séparément : un fichier absent ne bloque pas l'installation.
    return Promise.all(PRECACHE.map(function (u) {
      return c.add(new Request(u, {cache: 'reload'})).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('ea1-') === 0 && k !== CACHE; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); })
    .then(function () { return self.clients.matchAll({type: 'window'}); })
    .then(function (list) { // la page d'arrivée, ouverte avant le service worker, est gardée elle aussi
      return caches.open(CACHE).then(function (c) {
        return Promise.all(list.map(function (w) {
          var u = w.url.split('#')[0];
          return u.indexOf(ROOT) === 0 ? c.match(u).then(function (hit) { return hit || c.add(u); }).catch(function () {}) : null;
        }));
      });
    }));
});

function put(req, res) {
  if (res && res.status === 200 && res.type === 'basic') {
    var copy = res.clone();
    caches.open(CACHE).then(function (c) { c.put(req, copy); });
  }
  return res;
}

function networkFirst(req, fallbackHome) {
  return fetch(req).then(function (res) { return put(req, res); }).catch(function () {
    return caches.match(req).then(function (hit) {
      if (hit) return hit;
      return caches.match(req, {ignoreSearch: true}).then(function (hit2) {
        if (hit2 || !fallbackHome) return hit2 || Response.error();
        var home = req.url.indexOf(ROOT + 'en/') === 0 ? 'en/index.html' : 'index.html';
        return caches.match(new URL(home, ROOT).href).then(function (h) { return h || Response.error(); });
      });
    });
  });
}

function staleWhileRevalidate(e, req) {
  return caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) { return put(req, res); });
    if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
    return net;
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || req.url.indexOf(ROOT) !== 0) return; // statistiques et sites externes : non touchés
  if (req.headers.has('range')) return;                            // lecture partielle d'un PDF : réseau direct
  var path = new URL(req.url).pathname.toLowerCase();
  if (/\.zip$/.test(path)) return;                                // archives : jamais en cache
  if (/\.pdf$/.test(path)) {
    e.respondWith(networkFirst(req, false));
  } else if (req.mode === 'navigate' || /\.html?$/.test(path) || path.slice(-1) === '/') {
    e.respondWith(networkFirst(req, true));
  } else {
    e.respondWith(staleWhileRevalidate(e, req));
  }
});
