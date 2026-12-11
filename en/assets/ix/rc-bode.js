/* Chapitre 2 : le RC vu dans le temps et en fréquence.
   Équations du cours : RC du_C/dt + u_C = u_e (2.x) ; échelon u_C = U(1 − e^{−t/τ}), τ = RC ;
   H(jω) = 1/(1 + jωRC), |H| = 1/√(1 + (ω/ω_c)²), φ = −arctan(ω/ω_c) ; carré ±U : régime établi, crête U·tanh(T/(4τ))
   (figure 2.4 : T = 20τ, 4τ, τ). Valeurs : R = 1 kΩ, C = 100 nF (figure des impédances), τ = 100 µs, f_c ≈ 1,59 kHz.
   Révision 2026-12 : tout sur un écran, plein écran, un seul curseur T/τ, axes fixes, ligne d'équations compacte,
   image mémo du condensateur (basse fréquence : C ≈ circuit ouvert, u_C suit u_e ; haute fréquence : C ≈ court-circuit,
   u_C petit triangle). Même fichier pour FR et EN. */
(function () {
  'use strict';
  window.IX = window.IX || {};
  var R = 1000, Cc = 100e-9, TAU = R * Cc, FC = 1 / (2 * Math.PI * TAU);
  var EN = (document.documentElement.lang || 'fr').indexOf('en') === 0;
  var L = EN ? {
    pre: [['T = 20τ', 'Low frequency: u_C follows u_e'], ['T = 4τ', 'Figure 2.4, centre'], ['T = τ', 'High frequency: small triangle'], ['f = f_c', 'Fundamental at the cut-off frequency: T = 2πτ']],
    tab: 'Presets', pA: 'TIME RESPONSE (STEADY STATE)', pB: 'BODE: GAIN AND HARMONICS OF THE SQUARE WAVE', pP: 'BODE: PHASE', swap: '⇄ Gain / phase',
    lgA: [['u_e (square ±U)', '#6B6B6B', '5 3'], ['u_C', '#1F3A5F', ''], ['peak of u_C', '#D9771A', '2 3']], lgB: [['|H| (dB)', '#1F3A5F', ''], ['asymptotes', '#c9d3df', '']],
    st: { lf: 'FOLLOWS', mid: 'ROUNDS OFF', hf: 'INTEGRATES' },
    memo: { lf: ['C ≈ open circuit', 'u_C ≈ u_e'], mid: ['C charges, partly', 'the edges round off'], hf: ['C ≈ short circuit', 'u_C ≈ small triangle'] }, memoTag: 'memory aid · the capacitor',
    pause: '❚❚ Pause', play: '▶ Play', h3: '3rd harmonic',
    hint: 'Turn your phone sideways, or use full screen, to see everything at once.',
    cap: '<i>R</i> = 1 kΩ, <i>C</i> = 100 nF: τ = <i>RC</i> = 100 µs, <i>f</i><sub>c</sub> = 1/(2πτ) ≈ 1.59 kHz. The ±<i>U</i> square wave has odd harmonics of amplitude 4<i>U</i>/(<i>k</i>π); each orange point sits at <i>kf</i> on the gain curve. The vertical line covers 2 periods in 6 s. Fixed axes.'
  } : {
    pre: [['T = 20τ', 'Basse fréquence : u_C suit u_e'], ['T = 4τ', 'Figure 2.4, au centre'], ['T = τ', 'Haute fréquence : petit triangle'], ['f = f_c', 'Fondamentale à la fréquence de coupure : T = 2πτ']],
    tab: 'Préréglages', pA: 'RÉPONSE TEMPORELLE (RÉGIME ÉTABLI)', pB: 'BODE : GAIN ET HARMONIQUES DU CARRÉ', pP: 'BODE : PHASE', swap: '⇄ Gain / phase',
    lgA: [['u_e (carré ±U)', '#6B6B6B', '5 3'], ['u_C', '#1F3A5F', ''], ['crête de u_C', '#D9771A', '2 3']], lgB: [['|H| (dB)', '#1F3A5F', ''], ['asymptotes', '#c9d3df', '']],
    st: { lf: 'SUIT', mid: 'ARRONDIT', hf: 'INTÈGRE' },
    memo: { lf: ['C ≈ circuit ouvert', 'u_C ≈ u_e'], mid: ['C se charge en partie', 'les fronts s’arrondissent'], hf: ['C ≈ court-circuit', 'u_C ≈ petit triangle'] }, memoTag: 'image mémo · le condensateur',
    pause: '❚❚ Pause', play: '▶ Lecture', h3: 'harmonique 3',
    hint: 'Tournez le téléphone, ou passez en plein écran, pour tout voir à la fois.',
    cap: '<i>R</i> = 1 kΩ, <i>C</i> = 100 nF : τ = <i>RC</i> = 100 µs, <i>f</i><sub>c</sub> = 1/(2πτ) ≈ 1,59 kHz. Le carré ±<i>U</i> a des harmoniques impaires d’amplitude 4<i>U</i>/(<i>k</i>π) ; chaque point orange est placé à <i>kf</i> sur la courbe de gain. Le trait vertical parcourt 2 périodes en 6 s. Axes fixes.'
  };
  var PRE = [20, 4, 1, 2 * Math.PI];
  var COL = { lf: '#2E7D4F', mid: '#D9771A', hf: '#1F4E9A' };
  function regime(r) { return r >= 12 ? 'lf' : r >= 3 ? 'mid' : 'hf'; }
  /* image mémo : le condensateur vu par le signal (ouvert, se charge, court-circuit) */
  function memoIcon(st, col) {
    var g = '<svg viewBox="0 0 64 104" aria-hidden="true" fill="none" stroke="' + col + '" stroke-width="4" stroke-linecap="round">' +
      '<circle cx="32" cy="9" r="5" fill="#fff"/><circle cx="32" cy="95" r="5" fill="#fff"/>';
    if (st === 'lf') g += '<path d="M32 14V40M32 64V90"/><path d="M18 40H46M18 64H46" stroke-dasharray="3 4"/><text x="40" y="57" font-size="14" font-weight="700" fill="' + col + '" stroke="none">∞</text>';
    else if (st === 'hf') g += '<path d="M32 14V90" stroke-width="5"/><text x="40" y="57" font-size="14" font-weight="700" fill="' + col + '" stroke="none">0</text>';
    else g += '<path d="M32 14V44M32 60V90M16 44H48M16 60H48"/>';
    return g + '</svg>';
  }
  function uc(t, r) { // régime établi, t en périodes, carré +U sur [0, 1/2), −U sur [1/2, 1)
    var a = Math.exp(-r / 2), V1 = -(1 - a) / (1 + a);
    var x = ((t % 1) + 1) % 1;
    if (x < 0.5) return 1 + (V1 - 1) * Math.exp(-x * r);
    return -1 + (-V1 + 1) * Math.exp(-(x - 0.5) * r);
  }
  function fk(v) { return v >= 1e3 ? window.IX._ea.num(v / 1e3) + ' k' : window.IX._ea.num(v); }

  window.IX['rc-bode'] = function mount(root) {
    var K = window.IX._ea; K.css();
    var S = { r: 4 }, view = { t: 0 };
    var ctl, anim, clock, box, aA, aB, aP, A, B, P, eq, badge, pop, side, popSt = null, popT = 0, fs = 11, g = {}, D0 = null;
    var prev = null, cur = { r: 4 }, lastT = 0;
    function changed() { var t = Date.now(); if (t - lastT > 700) prev = { r: cur.r }; lastT = t; cur = { r: S.r }; anim.kick(); }
    function legend(parent, items) {
      var d = K.el('span', { cls: 'ixe-lg' }, parent);
      d.innerHTML = items.map(function (it) { return '<span><svg width="22" height="8"><line x1="0" x2="22" y1="4" y2="4" stroke="' + it[1] + '" stroke-width="2.4"' + (it[2] ? ' stroke-dasharray="' + it[2] + '"' : '') + '/></svg><span>' + K.lab(it[0]) + '</span></span>'; }).join('');
    }
    function build() {
      root.innerHTML = '';
      box = K.el('div', { cls: 'ixe ixe-stage' }, root);
      ctl = K.Controls(changed);
      var top = K.el('div', { cls: 'ixe-top' }, box);
      K.el('span', { cls: 'ixe-tag' }, top, L.tab);
      var pre = K.el('div', { cls: 'ixe-pre' }, top);
      PRE.forEach(function (r, k) {
        ctl.button(pre, { label: K.lab(L.pre[k][0]), title: L.pre[k][1].replace(/_/g, ''), apply: function () { S.r = r; }, is: function () { return Math.abs(S.r - r) < 1e-6; } });
      });
      K.el('span', { cls: 'ixe-sp' }, top);
      var sw = K.el('button', { type: 'button', cls: 'ixe-b ixe-swap' }, top, L.swap);
      sw.addEventListener('click', function () { side.classList.toggle('ixe-swapped'); layout(); });
      K.fullscreen(box, top, layout);
      var pA = K.el('div', { cls: 'ixe-panel ixe-main' }, box);
      var hA = K.el('div', { cls: 'ixe-ph ixe-phb' }, pA); K.el('span', {}, hA, K.lab(L.pA)); badge = K.el('span', { cls: 'ixe-badge' }, hA);
      legend(K.el('div', { cls: 'ixe-ph' }, pA), L.lgA);
      aA = K.area(pA);
      pop = K.el('div', { cls: 'ixe-pop mini', role: 'status' }, aA);
      pop.addEventListener('click', function () { showPop(popSt, true); });
      side = K.el('div', { cls: 'ixe-side' }, box);
      var pB = K.el('div', { cls: 'ixe-panel ixe-alt' }, side);
      K.el('div', { cls: 'ixe-ph' }, pB, K.lab(L.pB));
      aB = K.area(pB);
      var pP = K.el('div', { cls: 'ixe-panel ixe-opt', style: 'flex:0.6 1 0' }, side);
      K.el('div', { cls: 'ixe-ph' }, pP, K.lab(L.pP));
      aP = K.area(pP);
      eq = K.el('div', { cls: 'ixe-eq' }, box);
      var c = K.el('div', { cls: 'ixe-strip ixe-ctl' }, box);
      ctl.slider(c, { key: 'r', label: 'T/τ', min: 0.5, max: 50, log: true, snap: function (v) { return Math.round(v * 100) / 100; }, get: function () { return S.r; }, set: function (v) { S.r = v; }, fmt: function (v) { return K.sig(v, 3); } });
      var pl = K.el('button', { type: 'button', cls: 'ixe-b play on' }, c, L.pause);
      pl.addEventListener('click', function () { clock.toggle(); pl.textContent = clock.on ? L.pause : L.play; pl.classList.toggle('on', clock.on); });
      K.el('p', { cls: 'ixe-hint' }, box, L.hint);
      K.el('p', { cls: 'ixe-cap' }, root, L.cap);
      anim = K.Anim(S, draw, 900);
      clock = K.Clock(function (dt) { view.t = (view.t + dt / 3) % 2; moving(); });
      clock.start(root);
      if (!clock.on) { pl.textContent = L.play; pl.classList.remove('on'); }
      layout();
      K.watch(box, layout);
    }
    function layout() {
      fs = K.fsOf(aA);
      A = K.fig(aA, { x: [0, 2], y: [-1.25, 1.25], xt: [0, 0.5, 1, 1.5, 2], yt: [-1, -0.5, 0, 0.5, 1], xl: 't / T', yl: 'u / U', yf: function (v) { return K.num(v, v % 1 ? 1 : 0); } }, fs);
      B = aB.offsetParent ? K.fig(aB, { x: [FC / 100, FC * 100], xlog: true, y: [-45, 5], xt: [1e1, 1e2, 1e3, 1e4, 1e5], xf: fk, yt: [-40, -30, -20, -10, 0], xl: 'f (Hz)', yl: 'G (dB)' }, fs) : null;
      P = aP.offsetParent ? K.fig(aP, { x: [FC / 100, FC * 100], xlog: true, y: [-90, 0], xt: [1e1, 1e2, 1e3, 1e4, 1e5], xf: fk, yt: [-90, -45, 0], xl: 'f (Hz)', yl: 'φ (°)' }, fs) : null;
      anim.kick(true); ctl.refresh();
    }
    function showPop(st, big) {
      var col = COL[st], m = L.memo[st];
      pop.style.color = col;
      pop.innerHTML = memoIcon(st, col) + '<div><div class="t">' + K.lab(m[0]) + '</div><div class="s">' + K.lab(m[1]) + '</div><div class="m">' + L.memoTag + '</div></div>';
      pop.style.setProperty('--r', (A.o.W - A.R) + 'px'); pop.style.setProperty('--t', A.T + 'px');
      clearTimeout(popT);
      if (!big) { pop.classList.add('mini'); pop.classList.remove('in'); return; }
      pop.classList.remove('mini', 'in'); void pop.offsetWidth; pop.classList.add('in');
      popT = setTimeout(function () { pop.classList.add('mini'); pop.classList.remove('in'); }, 2200);
    }
    function draw(D) {
      D0 = D; var r = D.r, k, st = regime(r), col = COL[st];
      A.draw();
      A.path([[0, 1], [0.5, 1], [0.5, -1], [1, -1], [1, 1], [1.5, 1], [1.5, -1], [2, -1]], { stroke: K.C.grey, 'stroke-width': 1.8, 'stroke-dasharray': '5 3' });
      var pts = []; for (k = 0; k <= 400; k++) { var t = 2 * k / 400; pts.push([t, uc(t, r)]); }
      A.path(pts, { stroke: K.C.navy, 'stroke-width': 2.8 });
      var pk = Math.tanh(r / 4);
      A.path([[0, pk], [2, pk]], { stroke: K.C.accent, 'stroke-width': 1.3, 'stroke-dasharray': '2 3' });
      A.path([[0, -pk], [2, -pk]], { stroke: K.C.accent, 'stroke-width': 1.3, 'stroke-dasharray': '2 3' });
      g.cur = K.sv('line', { y1: A.T, y2: A.B, stroke: K.C.accent, 'stroke-width': 1.3 }, A.top);
      g.pt = A.dot(0, 0, { r: fs * 0.45 });
      var bh = L.st[st]; if (badge._h !== bh) { badge.innerHTML = bh; badge._h = bh; } badge.style.color = col;
      if (st !== popSt) { var first = popSt === null; popSt = st; showPop(st, !first); }
      else if (pop.classList.contains('mini')) { pop.style.setProperty('--r', (A.o.W - A.R) + 'px'); pop.style.setProperty('--t', A.T + 'px'); }
      var f1 = 1 / (r * TAU), x1 = f1 / FC;
      if (B) {
        B.draw();
        var gp = []; for (k = 0; k <= 300; k++) { var f = FC / 100 * Math.pow(10, 4 * k / 300), x = f / FC; gp.push([f, -10 * Math.log10(1 + x * x)]); }
        B.path([[FC / 100, 0], [FC, 0], [FC * 100, -40]], { stroke: '#c9d3df', 'stroke-width': 1.8 });
        B.path(gp, { stroke: K.C.navy, 'stroke-width': 2.6 });
        K.sv('line', { x1: B.X(FC), x2: B.X(FC), y1: B.T, y2: B.B, stroke: K.C.green, 'stroke-dasharray': '4 3' }, B.top);
        K.tag(B, FC, -45, 'f_c', fs, { dx: 4, dy: -fs * 0.5, fill: K.C.green });
        [1, 3, 5, 7, 9].forEach(function (h) {
          var f = h * f1; if (f > FC * 100) return; var x = f / FC, G = -10 * Math.log10(1 + x * x);
          B.dot(f, G, { r: fs * (h === 1 ? 0.55 : 0.38), fill: h === 1 ? K.C.accent : '#f0a35e' });
          if (h <= 3) K.tag(B, f, G, h === 1 ? 'f' : '3f', fs, { 'text-anchor': 'middle', dy: -fs * 0.9, fill: K.C.accent });
        });
      }
      if (P) {
        P.draw();
        var pp = []; for (k = 0; k <= 300; k++) { var f2 = FC / 100 * Math.pow(10, 4 * k / 300); pp.push([f2, -Math.atan(f2 / FC) * 180 / Math.PI]); }
        P.path(pp, { stroke: K.C.navy, 'stroke-width': 2.4 });
        K.sv('line', { x1: P.X(FC), x2: P.X(FC), y1: P.T, y2: P.B, stroke: K.C.green, 'stroke-dasharray': '4 3' }, P.top);
        P.dot(f1, -Math.atan(x1) * 180 / Math.PI, { r: fs * 0.5 });
      }
      equations(r, f1, x1, pk);
      ctl.refresh(); moving();
    }
    function equations(r, f1, x1, pk) {
      var tr = K.trend, pr = prev ? prev.r : null, G = -10 * Math.log10(1 + x1 * x1), ph = -Math.atan(x1) * 180 / Math.PI;
      var pf = pr ? 1 / (pr * TAU) : null, pG = pr ? -10 * Math.log10(1 + Math.pow(pf / FC, 2)) : null, ppk = pr ? Math.tanh(pr / 4) : null;
      var h = '<i>f</i> = 1/<i>T</i> = <b>' + K.si(f1, 'Hz', 3) + '</b>' + tr(f1, pf) + ' → <i>f</i>/<i>f</i><sub>c</sub> = ' + K.sig(x1, 3) +
        ' → <i>G</i> = −10 log(1 + (<i>f</i>/<i>f</i><sub>c</sub>)²) = <b>' + K.num(G, 1) + ' dB</b>' + tr(G, pG, 0.2) +
        ' · φ = <b>' + K.num(ph, 0) + ' °</b> · ' + L.h3 + ' : ' + K.num(-10 * Math.log10(1 + 9 * x1 * x1), 1) + ' dB' +
        ' · ' + (EN ? 'peak' : 'crête') + ' <i>u</i><sub>C</sub> = <i>U</i> tanh(<i>T</i>/4τ) = <b>' + K.num(pk, 2) + ' <i>U</i></b>' + tr(pk, ppk, 0.01);
      if (eq._h !== h) { eq.innerHTML = h; eq._h = h; }
    }
    function moving() {
      if (!D0 || !g.pt) return;
      var t = view.t;
      g.cur.setAttribute('x1', A.X(t)); g.cur.setAttribute('x2', A.X(t));
      g.pt.setAttribute('cx', A.X(t)); g.pt.setAttribute('cy', A.Y(uc(t, D0.r)));
    }
    build();
  };
})();
