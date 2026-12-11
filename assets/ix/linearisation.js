/* Chapitre 1 : linéariser une diode autour de son point de fonctionnement.
   Équations du cours : i = I_S (e^{v/(nV_T)} − 1) (1.x, Shockley), droite de charge E_0 = R i + v (éq. Q),
   g = (I_Q + I_S)/(nV_T), r_d = 1/g, V_0 = V_Q − r_d I_Q ; petit signal δi = e_s/(R + r_d).
   Diode de référence : I_S = 8,7 fA, n = 1, V_T = 25,85 mV ; E_0 = 5 V, R = 1 kΩ -> V_Q ≈ 0,696 V, I_Q ≈ 4,30 mA.
   Révision 2026-12 (mêmes principes que le chapitre 4) : tout sur un écran, plein écran, axes fixes avec deux
   échelles au choix (vue complète : les deux points d'intersection de la droite de charge ; zoom sur le coude),
   plages de E_0 et R choisies pour que la droite reste dans le cadre, ligne d'équations compacte, ▲/▼.
   Même fichier pour les pages française et anglaise. */
(function () {
  'use strict';
  window.IX = window.IX || {};
  var IS = 8.7e-15, N = 1, VT = 0.02585;
  // vue complète : E_0 ≤ 10 V et R ≥ 1 kΩ, donc E_0/R ≤ 10 mA ; zoom : le coude de la diode
  var FULL = { x: [0, 10.5], y: [0, 10.5], xt: [0, 2, 4, 6, 8, 10], yt: [0, 2, 4, 6, 8, 10] };
  var ZOOM = { x: [0.3, 0.8], y: [0, 10.5], xt: [0.3, 0.4, 0.5, 0.6, 0.7, 0.8], yt: [0, 2, 4, 6, 8, 10] };
  var SMALL = { m: 50, u: 1e6, yl: 'δi (µA)', yt: [-50, -25, 0, 25, 50] }, LARGE = { m: 1.2, u: 1e3, yl: 'δi (mA)', yt: [-1, -0.5, 0, 0.5, 1] };
  function idiode(v) { return IS * (Math.exp(Math.min(v, 2) / (N * VT)) - 1); }
  function solve(E, R) {
    var a = Math.min(E, 0) - 1, b = Math.max(E, 0) + 0.001, f = function (v) { return idiode(v) - (E - v) / R; }, fa = f(a);
    for (var k = 0; k < 90; k++) { var m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; }
    return (a + b) / 2;
  }
  var EN = (document.documentElement.lang || 'fr').indexOf('en') === 0;
  var L = EN ? {
    pre: [['Course example', 'E_0 = 5 V, R = 1 kΩ, e_s = 20 mV peak'], ['Stronger signal', 'E_0 = 1 V, e_s = 0.5 V peak: unequal half-cycles, the linear model fails'],
          ['Weak bias', 'E_0 = 1 V: smaller I_Q, larger r_d'], ['No bias', 'E_0 = 0, e_s = 0.72 V (figure 1.10, left)']],
    tab: 'Presets', pA: 'CHARACTERISTIC, LOAD LINE AND TANGENT AT Q', pB: 'CURRENT VARIATION: EXACT AND LINEAR',
    lgA: [['diode', '#1F3A5F', ''], ['load line', '#D9771A', ''], ['tangent at Q', '#2E7D4F', '6 4']], lgB: [['exact', '#1F3A5F', ''], ['linearised', '#2E7D4F', '6 4']],
    full: '↔ Full 0–10 V', zoom: '🔍 Knee 0.3–0.8 V', small: 'small signal ±50 µA', large: 'large signal ±1.2 mA',
    ok: 'LINEAR ✓', warn: 'DISTORTING', bad: 'NOT LINEAR', nob: 'NO BIAS', out: 'off the chart: use “large signal”',
    pause: '❚❚ Pause', play: '▶ Play', es: 'e_s peak',
    hint: 'Turn your phone sideways, or use full screen, to see everything at once.',
    cap: 'Course diode: <i>I</i><sub>S</sub> = 8.7 fA, <i>n</i> = 1, <i>V</i><sub>T</sub> = 25.85 mV. Exact current: the transcendental equation solved at each instant; linear current: <i>e</i><sub>s</sub>/(<i>R</i> + <i>r</i><sub>d</sub>). The orange point follows the signal slowly (one period in 4 s). Fixed axes; ▲/▼: change since the previous setting.'
  } : {
    pre: [['Exemple du cours', 'E_0 = 5 V, R = 1 kΩ, e_s = 20 mV crête'], ['Signal plus fort', 'E_0 = 1 V, e_s = 0,5 V crête : alternances inégales, le modèle linéaire décroche'],
          ['Polarisation faible', 'E_0 = 1 V : I_Q plus petit, r_d plus grand'], ['Sans polarisation', 'E_0 = 0, e_s = 0,72 V (figure 1.10, à gauche)']],
    tab: 'Préréglages', pA: 'CARACTÉRISTIQUE, DROITE DE CHARGE ET TANGENTE EN Q', pB: 'VARIATION DU COURANT : EXACTE ET LINÉARISÉE',
    lgA: [['diode', '#1F3A5F', ''], ['droite de charge', '#D9771A', ''], ['tangente en Q', '#2E7D4F', '6 4']], lgB: [['exact', '#1F3A5F', ''], ['linéarisé', '#2E7D4F', '6 4']],
    full: '↔ Tout 0–10 V', zoom: '🔍 Coude 0,3–0,8 V', small: 'petit signal ±50 µA', large: 'grand signal ±1,2 mA',
    ok: 'LINÉAIRE ✓', warn: 'SE DÉFORME', bad: 'NON LINÉAIRE', nob: 'SANS POLARISATION', out: 'hors cadre : passez en « grand signal »',
    pause: '❚❚ Pause', play: '▶ Lecture', es: 'e_s crête',
    hint: 'Tournez le téléphone, ou passez en plein écran, pour tout voir à la fois.',
    cap: 'Diode du cours : <i>I</i><sub>S</sub> = 8,7 fA, <i>n</i> = 1, <i>V</i><sub>T</sub> = 25,85 mV. Courant exact : l’équation transcendante résolue à chaque instant ; courant linéaire : <i>e</i><sub>s</sub>/(<i>R</i> + <i>r</i><sub>d</sub>). Le point orange suit le signal, lentement (une période en 4 s). Axes fixes ; ▲/▼ : variation depuis le réglage précédent.'
  };
  var PRE = [{ E0: 5, R: 1000, Em: 0.02 }, { E0: 1, R: 1000, Em: 0.5 }, { E0: 1, R: 1000, Em: 0.02 }, { E0: 0, R: 1000, Em: 0.72 }];
  var COLV = { ok: '#2E7D4F', warn: '#D9771A', bad: '#A33A3A', nob: '#A33A3A' };

  window.IX['linearisation'] = function mount(root) {
    var K = window.IX._ea; K.css();
    var S = { E0: 5, R: 1000, Em: 0.02 }, view = { t: 0 };
    var ctl, anim, clock, box, aA, aB, A, B, eq, badgeB, zbtn, sbtn, fs = 11, zoom = false, large = false, gA = {}, gB = {}, D0 = null;
    var prev = null, cur = copy(S), lastT = 0, pr = null, cache = {};
    function copy(o) { var r = {}; for (var x in o) r[x] = o[x]; return r; }
    function compute(E0, R, Em) {
      var key = E0.toFixed(5) + '|' + R.toFixed(3) + '|' + Em.toFixed(6);
      if (cache[key]) return cache[key];
      var VQ = solve(E0, R), IQ = (E0 - VQ) / R, g = (IQ + IS) / (N * VT), rd = 1 / g, V0 = VQ - rd * IQ;
      var ex = [], li = [], dvmax = 0, dimax = 0, dlmax = 0;
      for (var k = 0; k <= 160; k++) {
        var t = 2 * k / 160, es = Em * Math.sin(2 * Math.PI * t), v = solve(E0 + es, R), i = (E0 + es - v) / R;
        ex.push([t, i - IQ]); li.push([t, es / (R + rd)]);
        dvmax = Math.max(dvmax, Math.abs(v - VQ)); dimax = Math.max(dimax, Math.abs(i - IQ)); dlmax = Math.max(dlmax, Math.abs(es / (R + rd)));
      }
      var n = 0; for (var kk in cache) n++; if (n > 30) cache = {};
      return (cache[key] = { VQ: VQ, IQ: IQ, g: g, rd: rd, V0: V0, ex: ex, li: li, dvmax: dvmax, dimax: dimax, dlmax: dlmax });
    }
    function changed() {
      var t = Date.now();
      if (t - lastT > 700) { prev = copy(cur); pr = compute(prev.E0, prev.R, prev.Em); }
      lastT = t; cur = copy(S); anim.kick();
    }
    function legend(parent, items) {
      var d = K.el('span', { cls: 'ixe-lg' }, parent);
      d.innerHTML = items.map(function (it) {
        return '<span><svg width="22" height="8"><line x1="0" x2="22" y1="4" y2="4" stroke="' + it[1] + '" stroke-width="2.4"' + (it[2] ? ' stroke-dasharray="' + it[2] + '"' : '') + '/></svg><span>' + K.lab(it[0]) + '</span></span>';
      }).join('');
    }
    function build() {
      root.innerHTML = '';
      box = K.el('div', { cls: 'ixe ixe-stage ixe-one' }, root);
      ctl = K.Controls(changed);
      var top = K.el('div', { cls: 'ixe-top' }, box);
      K.el('span', { cls: 'ixe-tag' }, top, L.tab);
      var pre = K.el('div', { cls: 'ixe-pre' }, top);
      PRE.forEach(function (p, k) {
        ctl.button(pre, { label: L.pre[k][0], title: L.pre[k][1].replace(/_/g, ''),
          apply: function () { for (var x in p) S[x] = p[x]; if (k === 3) { zoom = false; setZoom(); } large = p.Em > 0.1; setScale(); setTimeout(layout, 0); },
          is: function () { for (var x in p) if (Math.abs(S[x] - p[x]) > 1e-9) return false; return true; } });
      });
      K.el('span', { cls: 'ixe-sp' }, top);
      K.fullscreen(box, top, layout);
      // A : caractéristique
      var pA = K.el('div', { cls: 'ixe-panel ixe-main' }, box);
      var hA = K.el('div', { cls: 'ixe-ph ixe-phb' }, pA); K.el('span', {}, hA, K.lab(L.pA));
      zbtn = K.el('button', { type: 'button', cls: 'ixe-b' }, hA, L.zoom);
      zbtn.addEventListener('click', function () { zoom = !zoom; setZoom(); layout(); });
      legend(K.el('div', { cls: 'ixe-ph' }, pA), L.lgA);
      aA = K.area(pA);
      // B : δi(t)
      var side = K.el('div', { cls: 'ixe-side' }, box);
      var pB = K.el('div', { cls: 'ixe-panel' }, side);
      var hB = K.el('div', { cls: 'ixe-ph ixe-phb' }, pB); K.el('span', {}, hB, K.lab(L.pB)); badgeB = K.el('span', { cls: 'ixe-badge' }, hB);
      var hB2 = K.el('div', { cls: 'ixe-ph ixe-phb' }, pB); legend(hB2, L.lgB);
      sbtn = K.el('button', { type: 'button', cls: 'ixe-b' }, hB2, L.small);
      sbtn.addEventListener('click', function () { large = !large; setScale(); layout(); });
      aB = K.area(pB);
      eq = K.el('div', { cls: 'ixe-eq' }, box);
      var c = K.el('div', { cls: 'ixe-strip ixe-ctl' }, box);
      ctl.slider(c, { key: 'E0', label: 'E_0', min: 0, max: 10, step: 0.05, get: function () { return S.E0; }, set: function (v) { S.E0 = v; }, fmt: function (v) { return K.num(v, 2) + ' V'; } });
      ctl.slider(c, { key: 'R', label: 'R', min: 1000, max: 10000, log: true, snap: function (v) { return Math.round(v / 10) * 10; }, get: function () { return S.R; }, set: function (v) { S.R = v; }, fmt: function (v) { return K.si(v, 'Ω', 3); } });
      ctl.slider(c, { key: 'Em', label: L.es, min: 0.001, max: 1, log: true, snap: function (v) { return v < 0.1 ? Math.round(v * 1e4) / 1e4 : Math.round(v * 1e3) / 1e3; }, get: function () { return S.Em; }, set: function (v) { S.Em = v; }, fmt: function (v) { return K.si(v, 'V', 3); } });
      var pl = K.el('button', { type: 'button', cls: 'ixe-b play on' }, c, L.pause);
      pl.addEventListener('click', function () { clock.toggle(); pl.textContent = clock.on ? L.pause : L.play; pl.classList.toggle('on', clock.on); });
      K.el('p', { cls: 'ixe-hint' }, box, L.hint);
      K.el('p', { cls: 'ixe-cap' }, root, L.cap);
      anim = K.Anim(S, draw, 900);
      clock = K.Clock(function (dt) { view.t = (view.t + dt / 4) % 2; drawMoving(); });
      clock.start(root);
      if (!clock.on) { pl.textContent = L.play; pl.classList.remove('on'); }
      layout();
      K.watch(box, layout);
    }
    function setZoom() { zbtn.textContent = zoom ? L.full : L.zoom; zbtn.classList.toggle('on', zoom); }
    function setScale() { sbtn.textContent = large ? L.large : L.small; sbtn.classList.toggle('on', large); }
    function mk(a, o) {
      [].slice.call(a.querySelectorAll('svg.ixe-fig')).forEach(function (n) { n.remove(); });
      var z = K.sizeOf(a), svg = K.sv('svg', { viewBox: '0 0 ' + z.W + ' ' + z.H, 'class': 'ixe-fig', role: 'img' });
      a.insertBefore(svg, a.firstChild);
      o.W = z.W; o.H = z.H; o.fs = fs; o.l = Math.round(fs * 3.6); o.b = Math.round(fs * 3.5); o.t = Math.round(fs * 2.2); o.r = Math.round(fs * 1.2); o.ylOut = true;
      return K.axes(svg, o);
    }
    function layout() {
      var z = K.sizeOf(aA);
      fs = Math.max(10, Math.min(18, Math.round(Math.min(z.W, z.H * 1.5) / 34)));
      var v = zoom ? ZOOM : FULL, sc = large ? LARGE : SMALL;
      A = mk(aA, { x: v.x.slice(), y: v.y.slice(), xt: v.xt, yt: v.yt, xl: 'v (V)', yl: 'i (mA)', xf: zoom ? function (x) { return K.num(x, 1); } : null });
      B = mk(aB, { x: [0, 2], y: [-sc.m, sc.m], xt: [0, 0.5, 1, 1.5, 2], yt: sc.yt, xl: 't / T', yl: sc.yl });
      anim.kick(true); ctl.refresh();
    }
    function tag(Ax, x, y, t, attrs) { return K.text(Ax.top, Ax.X(x), Ax.Y(y), t, Object.assign({ 'font-size': fs, 'font-weight': 700, 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 3 }, attrs || {})); }
    function draw(D) {
      D0 = D;
      var r = compute(D.E0, D.R, D.Em), v = zoom ? ZOOM : FULL, sc = large ? LARGE : SMALL, k;
      /* A */
      A.draw();
      var cu = []; for (k = 0; k <= 300; k++) { var x = v.x[0] + (Math.min(v.x[1], 0.85) - v.x[0]) * k / 300; cu.push([x, idiode(x) * 1e3]); }
      A.path(cu, { stroke: K.C.navy, 'stroke-width': 2.6 });
      var i0 = D.E0 / D.R * 1e3;
      A.path([[0, i0], [D.E0, 0]], { stroke: K.C.accent, 'stroke-width': 2.4 });
      if (r.IQ > 1e-7) A.path([[r.V0, 0], [r.VQ + (v.y[1] / 1e3 - r.IQ) / r.g, v.y[1]]], { stroke: K.C.green, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
      gA.ll = A.path([], { stroke: K.C.accent, 'stroke-width': 1.3, 'stroke-dasharray': '3 3', opacity: 0.8 });
      if (D.E0 >= v.x[0] && D.E0 <= v.x[1] && D.E0 > 0.2) tag(A, D.E0, 0, 'E_0', { 'text-anchor': 'middle', dy: -fs * 0.8, fill: K.C.accent });
      if (i0 <= v.y[1] && i0 > 0.4 && !zoom) tag(A, 0, i0, 'E_0 / R', { dx: A.X(1.1) - A.X(0), dy: -fs * 0.5, fill: K.C.accent });
      if (zoom && r.V0 > v.x[0] && r.IQ > 1e-6) { A.dot(r.V0, 0, { fill: K.C.green, r: fs * 0.35 }); tag(A, r.V0, 0, 'V_0', { 'text-anchor': 'end', dx: -fs * 0.4, dy: -fs * 0.5, fill: K.C.green }); }
      A.dot(r.VQ, r.IQ * 1e3, { fill: K.C.navy, r: fs * 0.5 });
      tag(A, r.VQ, r.IQ * 1e3, 'Q', { 'text-anchor': 'end', dx: -fs * 0.7, dy: -fs * 0.3, fill: K.C.navy, 'font-size': fs * 1.2 });
      gA.pt = A.dot(r.VQ, r.IQ * 1e3, { r: fs * 0.45 }, A.c);
      /* B */
      B.draw();
      var s = function (a) { return a.map(function (p) { return [p[0], p[1] * sc.u]; }); };
      B.path(s(r.ex), { stroke: K.C.navy, 'stroke-width': 2.6 });
      B.path(s(r.li), { stroke: K.C.green, 'stroke-width': 2.2, 'stroke-dasharray': '6 4' });
      gB.cur = K.sv('line', { y1: B.T, y2: B.B, stroke: K.C.accent, 'stroke-width': 1.3 }, B.top);
      gB.pt = B.dot(0, 0, { r: fs * 0.45 }, B.c);
      gB.u = sc.u;
      var st = D.E0 < 0.3 ? 'nob' : r.dvmax < 0.1 * 2 * N * VT ? 'ok' : r.dvmax < 2 * N * VT ? 'warn' : 'bad';
      var off = Math.max(r.dimax, r.dlmax) * sc.u > sc.m * 1.02;
      var bh = (EN ? L[st] : L[st]) + (off ? '<small>' + L.out + '</small>' : '');
      if (badgeB._h !== bh) { badgeB.innerHTML = bh; badgeB._h = bh; } badgeB.style.color = COLV[st];
      equations(D, r);
      ctl.refresh();
      drawMoving();
    }
    function drawMoving() {
      if (!D0 || !gA.pt) return;
      var r = compute(D0.E0, D0.R, D0.Em), t = view.t, es = D0.Em * Math.sin(2 * Math.PI * t);
      var v = solve(D0.E0 + es, D0.R), i = (D0.E0 + es - v) / D0.R;
      gA.pt.setAttribute('cx', A.X(v)); gA.pt.setAttribute('cy', A.Y(i * 1e3));
      gA.ll.setAttribute('d', 'M' + A.X(0) + ' ' + A.Y((D0.E0 + es) / D0.R * 1e3) + 'L' + A.X(Math.max(0, D0.E0 + es)) + ' ' + A.Y(0));
      gB.cur.setAttribute('x1', B.X(t)); gB.cur.setAttribute('x2', B.X(t));
      gB.pt.setAttribute('cx', B.X(t)); gB.pt.setAttribute('cy', B.Y((i - r.IQ) * gB.u));
    }
    function I(s, sub) { return '<i>' + s + '</i><sub>' + sub + '</sub>'; }
    function equations(D, r) {
      var tr = K.trend, h;
      if (D.E0 < 0.3) {
        h = I('E', '0') + ' ≈ 0 : ' + I('I', 'Q') + ' ≈ 0 → ' + I('r', 'd') + ' → ∞ → ' + (EN ? 'the diode conducts only on the peaks: no linear model around Q' : 'la diode ne conduit que sur les crêtes : pas de modèle linéaire autour de Q');
      } else {
        var dl = D.Em / (D.R + r.rd);
        h = I('I', 'Q') + ' = (' + I('E', '0') + ' − ' + I('V', 'Q') + ')/' + '<i>R</i> = (' + K.num(D.E0, 1) + ' − ' + K.num(r.VQ, 2) + ')/' + K.si(D.R, 'Ω', 3) + ' = <b>' + K.si(r.IQ, 'A', 2) + '</b>' + tr(r.IQ, pr && pr.IQ) +
            ' → ' + I('r', 'd') + ' = <i>nV</i><sub>T</sub>/' + I('I', 'Q') + ' = <b>' + K.si(r.rd, 'Ω', 2) + '</b>' + tr(r.rd, pr && pr.rd) +
            ' → δ<i>i</i> ≈ ' + I('e', 's') + '/(<i>R</i> + ' + I('r', 'd') + ') = <b>' + K.si(dl, 'A', 2) + '</b>' + tr(dl, prev ? prev.Em / (prev.R + pr.rd) : null);
      }
      if (eq._h !== h) { eq.innerHTML = h; eq._h = h; }
    }
    build();
  };
})();
