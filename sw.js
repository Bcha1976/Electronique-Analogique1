/* Électronique Analogique 1 : service worker (application installable, lecture hors ligne).
   Pages HTML et PDF : réseau d'abord, copie en cache en secours (un PDF est gardé dès sa première ouverture).
   CSS, JS : réseau d'abord aussi. Images, polices : copie en cache servie tout de suite, mise à jour en arrière-plan.
   Chaque requête au site revalide le cache HTTP (cache: 'no-cache'), car GitHub Pages le garde 10 min après une mise à jour.
   Dans l'application installée, site.js demande « warm » : tout le cours de la langue (pages, quiz,
   interactifs, figures, PDF, diapositives) est téléchargé une fois, pour un usage entièrement hors ligne.
   Après un changement de cette stratégie ou de la liste PRECACHE, augmenter VERSION. */
var VERSION = 'ea1-v3-r1';
var CACHE = VERSION;
var PRECACHE = [
  './', 'index.html', 'en/index.html',
  'manifest.webmanifest', 'en/manifest.webmanifest',
  'assets/site.css', 'assets/ea1.css', 'assets/site.js', 'assets/favicon.svg',
  'en/assets/site.css', 'en/assets/ea1.css', 'en/assets/site.js', 'en/assets/favicon.svg',
  'assets/icons/icon-192.png', 'assets/icons/maskable-192.png', 'assets/icons/apple-touch-icon.png', 'assets/icons/icon-512.png', 'assets/icons/maskable-512.png',
  // anciennes adresses et quiz-chN : petites pages de redirection, gardées pour que les anciens liens marchent hors ligne
  'annA/index.html', 'annB/index.html', 'annC/index.html', 'bibliographie/index.html', 'ch0/index.html', 'ch1/index.html', 'ch2/index.html', 'ch3/index.html', 'ch4/index.html', 'ch5/index.html', 'corriges/ch1/index.html', 'corriges/ch2/index.html', 'corriges/ch3/index.html', 'corriges/ch4/index.html', 'corriges/ch5/index.html', 'corriges/index.html', 'interactif/index.html', 'quiz-ch0.html', 'quiz-ch1.html', 'quiz-ch2.html', 'quiz-ch3.html', 'quiz-ch4.html', 'quiz-ch5.html', 'td/ch1/index.html', 'td/ch2/index.html', 'td/ch3/index.html', 'td/ch4/index.html', 'td/ch5/index.html', 'td/index.html', 'telechargements/index.html',
  'img/couverture.png',
  'quiz.html', 'entrainement.html', 'evaluation.html', 'diapositives.html', 'assets/quiz.css', 'assets/eval.css', 'assets/eval.js', 'assets/sch.js',
  'en/quiz.html', 'en/entrainement.html', 'en/evaluation.html', 'en/slides.html',
  // menu et pages de la refonte (Cours, Résumé, Téléchargements) : présents hors ligne dès l'installation.
  // Les PDF ne sont plus liés depuis les chapitres : la page Téléchargements, dans le menu de chaque page, les relie tous,
  // et la page Diapositives annonce PDF.js (lien prefetch) : le préchargement « warm » les trouve ainsi.
  'sommaire.html', 'resume.html', 'telechargements.html', 'en/sommaire.html', 'en/summary.html', 'en/downloads.html',
  'assets/menu3d.css', 'assets/menu3d.js', 'assets/redesign.css', 'assets/decks.js'
].concat([0, 1, 2, 3, 4, 5].reduce(function (a, n) { return a.concat('assets/bank/ch' + n + '.js', 'en/assets/bank/ch' + n + '.js'); }, []));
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
  var key = fallbackHome ? req.url.split('?')[0].split('#')[0] : req; // une page statique : la même copie pour ?ch=0, ?ch=1…
  return fetch(req, {cache: 'no-cache'}).then(function (res) { return put(key, res); }).catch(function () {
    return caches.match(key).then(function (hit) {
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
    var net = fetch(req, {cache: 'no-cache'}).then(function (res) { return put(req, res); });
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
  } else if (/\.(m?js|css|webmanifest)$/.test(path)) {
    e.respondWith(networkFirst(req, false));                       // code et styles : toujours la version publiée
  } else {
    e.respondWith(staleWhileRevalidate(e, req));
  }
});

/* Préchargement complet d'une langue : on part de son accueil et on suit les liens du site.
   Seuls les fichiers absents du cache sont téléchargés, donc une relance ne coûte presque rien. */
var warming = {};
function warm(base) {
  if (warming[base]) return warming[base];
  var seen = {}, queue = [base + 'index.html'], active = 0;
  function want(u) {
    if (u.indexOf(ROOT) !== 0 || /\.zip$/i.test(u) || seen[u]) return false;
    var html = /(\.html?|\/)$/i.test(u.split('?')[0]);
    if (html && u.indexOf(base) !== 0) return false;                       // pages : la langue choisie seulement
    if (html && base === ROOT && u.indexOf(ROOT + 'en/') === 0) return false;
    if (/\/google[0-9a-f]+\.html$/.test(u)) return false;
    return true;
  }
  function links(u, text) {
    var re = /(?:href|src)\s*=\s*"([^"#]+)/g, m, out = [];
    while ((m = re.exec(text))) {
      if (/^(mailto:|tel:|javascript:|data:)/i.test(m[1])) continue;
      try { var l = new URL(m[1].replace(/&amp;/g, '&'), u); if (/(\.html?|\/)$/i.test(l.pathname)) l.search = ''; out.push(l.href); } catch (e) {}
    }
    return out;
  }
  function one(c, u) {
    return c.match(u).then(function (hit) {
      if (hit) return hit;
      return fetch(u, {credentials: 'same-origin', cache: 'no-cache'}).then(function (res) {
        if (res.ok && res.type === 'basic') { return c.put(u, res.clone()).then(function () { return res; }); }
        return null;
      });
    }).then(function (res) {
      if (!res || !/text\/html/.test(res.headers.get('content-type') || '')) return;
      return res.text().then(function (t) { links(u, t).forEach(function (l) { if (want(l)) { seen[l] = 1; queue.push(l); } }); });
    }).catch(function () {});
  }
  queue.forEach(function (u) { seen[u] = 1; });
  var done = 0, lastTell = 0;
  function tell(type) { // progression envoyée aux pages ouvertes
    var now = Date.now();
    if (type === 'warm-progress' && now - lastTell < 400) return;
    lastTell = now;
    self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(function (list) {
      list.forEach(function (w) { w.postMessage({type: type, base: base, done: done, total: Object.keys(seen).length}); });
    });
  }
  warming[base] = caches.open(CACHE).then(function (c) {
    return new Promise(function (finish) {
      function pump() {
        while (active < 4 && queue.length) { active++; one(c, queue.shift()).then(function () { active--; done++; tell('warm-progress'); pump(); }); }
        if (!active && !queue.length) finish();
      }
      pump();
    });
  }).then(function () { delete warming[base]; tell('warm-done'); });
  return warming[base];
}
self.addEventListener('message', function (e) {
  var d = e.data || {};
  if (d.type === 'warm' && typeof d.base === 'string' && d.base.indexOf(ROOT) === 0) {
    e.waitUntil(warm(d.base));
  }
});

