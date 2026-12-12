/* Chapitre 5 : excursion du signal dans l'émetteur commun — outil d'explication, même esprit que le chapitre 1.
   Étage de la section 5.4 : V_CC = 12 V, R_1 = 47 kΩ, R_C = 2,2 kΩ, R_E = 1 kΩ (découplée sauf R_E1), β = 100,
   R_s = 1 kΩ, V_T = 25,85 mV, V_CE,sat = 0,2 V. Le transistor suit sa loi exponentielle (maille d'entrée :
   k v_s = R_th (i_C − I_C)/β + V_T ln(i_C/I_C) + R_E1 (i_C − I_C)(β+1)/β), le point parcourt la droite dynamique
   de pente −1/(R_ac + R_E1), R_ac = R_C ∥ R_L ; le modèle linéaire prédit v_o = G v_s.
   Construction graphique : plan (v_CE, i_C) ; i_C(t) à côté de l'axe i_C ; v_CE(t) sous l'axe v_CE (temps vers le bas),
   reliés au point instantané par ses projections. Étapes 1 → 4 (polarisation, petit signal, modèle linéaire, grand signal),
   point exact et point linéaire (anneau vert), curseur de temps, axes fixes. Remplace l'explorateur « Excursion »
   (révision 2026-12). Même fichier pour FR et EN. */
(function () {
  'use strict';
  window.IX = window.IX || {};
  var VCC = 12, R1 = 47e3, RC = 2.2e3, RE = 1e3, BETA = 100, VT = 0.02585, RS = 1e3, VBE = 0.7, VS = 0.2, NP = 240;
  // vues fixes (bouton ou étape) : zoom autour de Q (petit signal), 0–6 mA, 0–14 mA (saturation atteinte)
  var VIEWS = [{ x: [5.5, 10.5], xt: [6, 7, 8, 9, 10], y: [0, 3], yt: [0, 1, 2, 3] }, { x: [0, 13], xt: [0, 2, 4, 6, 8, 10, 12], y: [0, 6], yt: [0, 1, 2, 3, 4, 5, 6] },
               { x: [0, 13], xt: [0, 2, 4, 6, 8, 10, 12], y: [0, 14], yt: [0, 2, 4, 6, 8, 10, 12, 14] }];
  var C = { curve: '#a9bdd8', stat: '#56657A', dyn: '#1F3A5F', lin: '#2E7D4F', pt: '#C55A11', proj: '#8a94a6' };
  var EN = (document.documentElement.lang || 'fr').indexOf('en') === 0;
  var L = EN ? {
    steps: ['1 · Bias', '2 · Small signal', '3 · Linear model', '4 · Large signal'], extra: ['R_E1 = 220 Ω', 'v_s = 42 mV'], views: ['zoom around Q', 'view 0–6 mA', 'view 0–14 mA'], stepsTag: 'Steps',
    cap: ['Bias only: Q sits on the static load line (slope −1/(R_C + R_E)).',
          'Small signal: the point travels along the dynamic load line (slope −1/(R_ac + R_E1)); its projections draw i_C(t) and v_CE(t), the amplified output.',
          'Linear model: green ring = what the small-signal model predicts (v_o = G v_s). In small signal the two points almost coincide.',
          'Large signal: the point hits saturation or cut-off; i_C(t) and v_CE(t) are clipped. The linear model keeps going: it is wrong there.',
          'R_E1 = 220 Ω left unbypassed: lower gain, but much less distortion for the same output swing.',
          'v_s = 42 mV: the distortion is visible before any clipping (the exponential law of the transistor).'],
    title: 'OUTPUT CHARACTERISTICS, LOAD LINES, i_C(t) AND v_CE(t)',
    lg: [['static load line', '#56657A', ''], ['dynamic load line', '#1F3A5F', ''], ['exact', '#C55A11', ''], ['linear model', '#2E7D4F', '6 4']],
    vs: 'v_s peak', t: 't/T', pause: '❚❚ Pause', play: '▶ Play', b: { lin: 'QUASI LINEAR', dist: 'DISTORTION', sat: 'CLIPPED AT SATURATION', cut: 'CLIPPED AT CUT-OFF', both: 'CLIPPED BOTH SIDES', off: 'BIAS OUT OF THE ACTIVE REGION' },
    cutl: 'cut-off', satl: 'saturation', vt: 'v_CE(t)', it: 'i_C(t)', gain: 'gain', capt: 'Common-emitter stage of section 5.4 (<i>V</i><sub>CC</sub> = 12 V, <i>R</i><sub>1</sub> = 47 kΩ, <i>R</i><sub>C</sub> = 2.2 kΩ, <i>R</i><sub>E</sub> = 1 kΩ, β = 100, <i>R</i><sub>s</sub> = 1 kΩ). The transistor follows its exponential law, not the linear model. Light blue: output characteristics drawn for <i>i</i><sub>B</sub> = 10 … 50 µA (illustration). One period takes 4 s; the time slider freezes any instant. Fixed axes.'
  } : {
    steps: ['1 · Polarisation', '2 · Petit signal', '3 · Modèle linéaire', '4 · Grand signal'], extra: ['R_E1 = 220 Ω', 'v_s = 42 mV'], views: ['zoom autour de Q', 'vue 0–6 mA', 'vue 0–14 mA'], stepsTag: 'Étapes',
    cap: ['Polarisation seule : Q est sur la droite de charge statique (pente −1/(R_C + R_E)).',
          'Petit signal : le point parcourt la droite dynamique (pente −1/(R_ac + R_E1)) ; ses projections tracent i_C(t) et v_CE(t), la sortie amplifiée.',
          'Modèle linéaire : anneau vert = ce que prédit le modèle petit signal (v_o = G v_s). En petit signal, les deux points se confondent presque.',
          'Grand signal : le point bute sur la saturation ou le blocage ; i_C(t) et v_CE(t) sont écrêtés. Le modèle linéaire continue : il se trompe.',
          'R_E1 = 220 Ω non découplée : gain plus faible, mais bien moins de distorsion pour la même excursion.',
          'v_s = 42 mV : la distorsion se voit avant tout écrêtage (loi exponentielle du transistor).'],
    title: 'CARACTÉRISTIQUES DE SORTIE, DROITES DE CHARGE, i_C(t) ET v_CE(t)',
    lg: [['droite statique', '#56657A', ''], ['droite dynamique', '#1F3A5F', ''], ['exact', '#C55A11', ''], ['modèle linéaire', '#2E7D4F', '6 4']],
    vs: 'v_s crête', t: 't/T', pause: '❚❚ Pause', play: '▶ Lecture', b: { lin: 'QUASI LINÉAIRE', dist: 'DISTORSION', sat: 'ÉCRÊTAGE À LA SATURATION', cut: 'ÉCRÊTAGE AU BLOCAGE', both: 'ÉCRÊTAGE DES DEUX CÔTÉS', off: 'POLARISATION HORS DU RÉGIME ACTIF' },
    cutl: 'blocage', satl: 'saturation', vt: 'v_CE(t)', it: 'i_C(t)', gain: 'gain', capt: 'Émetteur commun de la section 5.4 (<i>V</i><sub>CC</sub> = 12 V, <i>R</i><sub>1</sub> = 47 kΩ, <i>R</i><sub>C</sub> = 2,2 kΩ, <i>R</i><sub>E</sub> = 1 kΩ, β = 100, <i>R</i><sub>s</sub> = 1 kΩ). Le transistor suit sa loi exponentielle, et non le modèle linéaire. Bleu clair : caractéristiques de sortie tracées pour <i>i</i><sub>B</sub> = 10 … 50 µA (illustration). Une période dure 4 s ; le curseur de temps fige un instant. Axes fixes.'
  };
  var COLB = { lin: '#2E7D4F', dist: '#D9771A', sat: '#A33A3A', cut: '#A33A3A', both: '#A33A3A', off: '#A33A3A' };
  var BASE = { RL: 1000, RE1: 0, R2: 10000 };
  function P(vs, o) { var v = { vs: vs, RL: BASE.RL, RE1: BASE.RE1, R2: BASE.R2 }; for (var k in o || {}) v[k] = o[k]; return v; }
  var STEPS = [{ v: P(0.01), sig: false, lin: false, view: 1 }, { v: P(0.01), sig: true, lin: false, view: 0 }, { v: P(0.01), sig: true, lin: true, view: 0 }, { v: P(0.3), sig: true, lin: true, view: 2 },
               { v: P(0.42, { RE1: 220 }), sig: true, lin: true, view: 1 }, { v: P(0.042), sig: true, lin: true, view: 1 }];

  function model(vs, RL, RE1, R2) {
    var Eth = VCC * R2 / (R1 + R2), RB = R1 * R2 / (R1 + R2);
    var IB = (Eth - VBE) / (RB + (BETA + 1) * RE), IC = BETA * IB, VCEQ = VCC - RC * IC - RE * IC * (BETA + 1) / BETA, bias = 'act';
    if (IB <= 0) { IC = 0; VCEQ = VCC; bias = 'off'; } else if (VCEQ <= VS) bias = 'off';
    var Rac = RC * RL / (RC + RL), Rth = RS * RB / (RS + RB), k = RB / (RS + RB), sl = Rac + RE1;
    var gm = IC / VT, re = VT / (IC * (BETA + 1) / BETA), rpi = BETA / gm;
    var Rin = RB * (rpi + (BETA + 1) * RE1) / (RB + rpi + (BETA + 1) * RE1);
    var Av = RE1 > 0 ? -Rac / (re + RE1) * (BETA / (BETA + 1)) : -gm * Rac, G = Rin / (RS + Rin) * Av;
    var o = { IC: IC, VCEQ: VCEQ, bias: bias, Rac: Rac, sl: sl, G: G, ic: [], v: [], icl: [], vl: [] };
    if (bias !== 'act') return o;
    for (var n = 0; n <= NP; n++) {
      var th = 2 * Math.PI * n / NP, e = k * vs * Math.sin(th), lo = 1e-15, hi = IC * 1e4;
      for (var it = 0; it < 70; it++) { var m = Math.sqrt(lo * hi), f = e - (Rth * (m - IC) / BETA + VT * Math.log(m / IC) + RE1 * (m - IC) * (BETA + 1) / BETA); if (f > 0) lo = m; else hi = m; }
      var ic = Math.sqrt(lo * hi), v = VCEQ - (ic - IC) * sl;
      if (v < VS) { v = VS; ic = IC + (VCEQ - VS) / sl; }
      var vo = G * vs * Math.sin(th), dic = -vo / Rac;           // modèle linéaire : v_o = G v_s, sur la droite dynamique
      o.ic.push(ic); o.v.push(v); o.icl.push(IC + dic); o.vl.push(VCEQ - dic * sl);
    }
    var mx = -1e9, mn = 1e9, a1 = 0, b1 = 0, a2 = 0, b2 = 0;
    for (n = 0; n < NP; n++) { var t2 = 2 * Math.PI * n / NP, d = o.v[n] - VCEQ; a1 += d * Math.sin(t2); b1 += d * Math.cos(t2); a2 += d * Math.sin(2 * t2); b2 += d * Math.cos(2 * t2); mx = Math.max(mx, d); mn = Math.min(mn, d); }
    o.hd = 100 * Math.hypot(a2, b2) / Math.max(1e-12, Math.hypot(a1, b1));
    o.lb = IC * sl; o.ls = -(VCEQ - VS);
    o.clipC = mx > 0.97 * o.lb; o.clipS = mn < 0.995 * o.ls;
    return o;
  }

  window.IX['x-excursion'] = function mount(root) {
    var K = window.IX._ea;
    var S = P(0.01), view = 0, vb, lay = { sig: true, lin: true }, T = { t: 0.25 }, capK = 2, fs = 11, A, It, Vt, anim, clock, capEl, playBtn, D0 = null, g = {}, cache = {};
    var prev = null, cur = null, lastT = 0, pm = null;
    function copy(o) { var r = {}; for (var x in o) r[x] = o[x]; return r; }
    function M(D) {
      var key = [D.vs.toPrecision(5), Math.round(D.RL), Math.round(D.RE1), Math.round(D.R2)].join('|');
      if (cache[key]) return cache[key];
      var n = 0; for (var kk in cache) n++; if (n > 40) cache = {};
      return (cache[key] = model(D.vs, D.RL, D.RE1, D.R2));
    }
    function isStep(p) { for (var x in p.v) if (Math.abs(S[x] - p.v[x]) > 1e-9 * Math.max(1, p.v[x])) return false; return lay.sig === p.sig && lay.lin === p.lin; }
    function setStep(p, k) { for (var x in p.v) S[x] = p.v[x]; lay.sig = p.sig; lay.lin = p.lin; capK = k; setCap(); view = p.view; vb.set(view); setTimeout(st.layout, 0); }
    var st = K.stage(root, {
      tab: L.stepsTag,
      presets: STEPS.slice(0, 4).map(function (p, k) { return { label: L.steps[k], apply: function () { setStep(p, k); }, is: function () { return isStep(p) && capK === k; } }; })
        .concat(L.extra.map(function (lb, j) { var p = STEPS[4 + j]; return { label: K.lab(lb), apply: function () { setStep(p, 4 + j); }, is: function () { return isStep(p); } }; })),
      main: { title: L.title, badge: true, legend: L.lg },
      onChange: function () { var t = Date.now(); if (t - lastT > 700 && cur) { prev = cur; pm = M(prev); } lastT = t; cur = copy(S); anim.kick(); },
      cap: L.capt
    });
    cur = copy(S);
    capEl = K.el('div', { cls: 'ixe-ph ixe-stepcap' }, st.main.panel); st.main.panel.insertBefore(capEl, st.main.panel.children[1]);
    function setCap() { K.setHTML(capEl, (capK < 4 ? '<b>' + (capK + 1) + ' · </b>' : '') + K.lab(L.cap[capK])); }
    setCap();
    vb = K.cycle(st.main.tools, L.views, function (i) { view = i; st.layout(); }, 0);
    st.ctl.slider(st.strip, { key: 'vs', label: L.vs, min: 0.002, max: 0.6, log: true, snap: function (v) { return +v.toPrecision(2); }, get: function () { return S.vs; }, set: function (v) { S.vs = v; }, fmt: function (v) { return K.si(v, 'V', 2); } });
    st.ctl.slider(st.strip, { key: 'RL', label: 'R_L', min: 300, max: 30000, log: true, snap: function (v) { return +v.toPrecision(2); }, get: function () { return S.RL; }, set: function (v) { S.RL = v; }, fmt: function (v) { return K.si(v, 'Ω', 2); } });
    st.ctl.slider(st.strip, { key: 'RE1', label: 'R_E1', min: 0, max: 470, step: 10, get: function () { return S.RE1; }, set: function (v) { S.RE1 = v; }, fmt: function (v) { return K.num(v, 0) + ' Ω'; } });
    st.ctl.slider(st.strip, { key: 'R2', label: 'R_2 (Q)', min: 6000, max: 20000, step: 100, get: function () { return S.R2; }, set: function (v) { S.R2 = v; }, fmt: function (v) { return K.si(v, 'Ω', 3); } });
    st.ctl.slider(st.strip, { key: 't', label: L.t, min: 0, max: 2, step: 0.01, get: function () { return T.t; }, set: function (v) { T.t = v; if (clock.on) togglePlay(); moving(); }, fmt: function (v) { return K.num(v, 2); } });
    playBtn = K.el('button', { type: 'button', cls: 'ixe-b play on' }, st.strip, L.pause);
    function togglePlay() { clock.toggle(); playBtn.textContent = clock.on ? L.pause : L.play; playBtn.classList.toggle('on', clock.on); }
    playBtn.addEventListener('click', togglePlay);
    st.layout = function () {
      fs = K.fsOf(st.main.area);
      var a = st.main.area;
      [].slice.call(a.querySelectorAll('svg.ixe-fig')).forEach(function (n) { n.remove(); });
      var z = K.sizeOf(a), svg = K.sv('svg', { viewBox: '0 0 ' + z.W + ' ' + z.H, 'class': 'ixe-fig', role: 'img' });
      a.insertBefore(svg, a.firstChild);
      var V = VIEWS[view], sx = Math.round(z.W * 0.68), sy = Math.round(z.H * 0.56), l = Math.round(fs * 3.4), t = Math.round(fs * 2.2), gap = Math.round(fs * 3.3);
      A = K.axes(svg, { W: z.W, H: z.H, l: l, r: z.W - sx, t: t, b: z.H - sy, fs: fs, x: V.x.slice(), y: V.y.slice(), xt: V.xt, yt: V.yt, xl: 'v_CE (V)', yl: 'i_C (mA)', ylOut: true,
        xf: function (v) { return K.num(v, 0); }, yf: function (v) { return K.num(v, 0); } });
      It = K.axes(svg, { W: z.W, H: z.H, l: sx + Math.round(fs * 1.2), r: Math.round(fs * 1.2), t: t, b: z.H - sy, fs: fs, x: [0, 2], y: V.y.slice(), xt: [0, 1, 2], yt: V.yt, xl: 't / T', yl: L.it, ylOut: true,
        xf: function (v) { return K.num(v, 0); }, yf: function () { return ''; } });
      Vt = K.axes(svg, { W: z.W, H: z.H, l: l, r: z.W - sx, t: sy + gap, b: Math.round(fs * 0.8), fs: fs, x: V.x.slice(), y: [2, 0], xt: V.xt, yt: [0, 1, 2], xl: '', yl: '',
        xf: function () { return ''; }, yf: function (v) { return K.num(v, 0); } });
      anim.kick(true); st.ctl.refresh();
    };
    function tag(Ax, x, y, t, attrs) { return K.tag(Ax, x, y, t, fs, attrs); }
    function draw(D) {
      D0 = D;
      var m = M(D), k, j, V = VIEWS[view], XM = V.x[1], YM = V.y[1];
      A.draw();
      // caractéristiques de sortie (illustration, β = 100 ; quasi plates avec un coude vers 0,2 V)
      for (k = 1; k <= 5; k++) {
        var ib = k * 1e-5, pts = [];
        for (j = 0; j <= 60; j++) { var v = XM * Math.pow(j / 60, 1.6); pts.push([v, BETA * ib * (1 - Math.exp(-v / 0.08)) * (1 + v / 100) * 1e3]); }
        A.path(pts, { stroke: C.curve, 'stroke-width': 1.2 });
        if (BETA * ib * 1e3 < YM * 0.97) tag(A, XM, BETA * ib * (1 + XM / 100) * 1e3, (k * 10) + ' µA', { 'text-anchor': 'end', dx: -3, dy: -4, 'font-size': fs * 0.75, fill: '#7d93b3', 'font-weight': 400 });
      }
      var Rdc = RC + RE * (BETA + 1) / BETA;
      A.path([[0, VCC / Rdc * 1e3], [VCC, 0]], { stroke: C.stat, 'stroke-width': 2 });
      K.sv('line', { x1: A.X(VS), x2: A.X(VS), y1: A.T, y2: A.B, stroke: '#A33A3A', 'stroke-width': 1, 'stroke-dasharray': '4 4' }, A.c);
      tag(A, VS, YM * 0.55, 'V_CE,sat', { dx: 4, dy: 0, 'font-size': fs * 0.85, fill: '#A33A3A' });
      g.pt = null;
      Vt.draw(); It.draw();
      K.text(Vt.top, Vt.R + fs * 1.2, Vt.T + fs * 1.3, L.vt, { 'font-size': fs + 1, fill: '#1d2430' });
      K.text(Vt.top, Vt.R + fs * 1.2, Vt.T + fs * 2.9, '↓ t/T (0 → 2)', { 'font-size': fs * 0.9, fill: '#56657A' });
      K.text(Vt.top, Vt.R + fs * 1.2, Vt.T + fs * 4.5, EN ? 'output, under the v_CE axis' : 'la sortie, sous l’axe v_CE', { 'font-size': fs * 0.9, fill: '#56657A' });
      if (m.bias !== 'act') {
        K.text(A.top, (A.L + A.R) / 2, (A.T + A.B) / 2, L.b.off, { 'text-anchor': 'middle', 'font-size': fs * 1.1, 'font-weight': 700, fill: '#A33A3A' });
        K.setHTML(st.main.badge, L.b.off); st.main.badge.style.color = COLB.off; K.setHTML(st.eq, ''); st.ctl.refresh(); return;
      }
      var vcut = m.VCEQ + m.IC * m.sl;
      A.path([[vcut, 0], [VS, (m.IC + (m.VCEQ - VS) / m.sl) * 1e3]], { stroke: C.dyn, 'stroke-width': 2.4 });
      if (lay.sig) {
        if (lay.lin) A.path([[Math.max(0, m.VCEQ - (m.icl[NP / 4] - m.IC) * m.sl), m.icl[NP / 4] * 1e3], [m.VCEQ - (m.icl[3 * NP / 4] - m.IC) * m.sl, m.icl[3 * NP / 4] * 1e3]], { stroke: C.lin, 'stroke-width': 6, opacity: 0.25 });
        A.path(m.ic.map(function (ic, n) { return [m.v[n], ic * 1e3]; }), { stroke: C.pt, 'stroke-width': 6, opacity: 0.35 });
      }
      tag(A, vcut, 0, L.cutl, { 'text-anchor': 'start', dx: fs * 0.5, dy: -fs * 0.6, 'font-size': fs * 0.85, fill: C.dyn });
      A.dot(m.VCEQ, m.IC * 1e3, { r: fs * 0.45, fill: C.dyn });
      tag(A, m.VCEQ, m.IC * 1e3, 'Q', { 'text-anchor': 'end', dx: -fs * 0.7, dy: fs * 1.4, fill: C.dyn, 'font-size': fs * 1.2 });
      // i_C(t) et v_CE(t)
      It.path([[0, m.IC * 1e3], [2, m.IC * 1e3]], { stroke: C.dyn, 'stroke-width': 1, 'stroke-dasharray': '2 4' });
      Vt.path([[m.VCEQ, 0], [m.VCEQ, 2]], { stroke: C.dyn, 'stroke-width': 1, 'stroke-dasharray': '2 4' });
      Vt.path([[m.VCEQ + m.lb, 0], [m.VCEQ + m.lb, 2]], { stroke: '#A33A3A', 'stroke-width': 1, 'stroke-dasharray': '4 4' });
      Vt.path([[VS, 0], [VS, 2]], { stroke: '#A33A3A', 'stroke-width': 1, 'stroke-dasharray': '4 4' });
      if (lay.sig) {
        var twice = function (arr, f) { var p = []; for (var q = 0; q <= 2 * NP; q++) p.push(f(arr, q % NP, q / NP)); return p; };
        if (lay.lin) {
          It.path(twice(m.icl, function (a, n, t) { return [t, a[n] * 1e3]; }), { stroke: C.lin, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
          Vt.path(twice(m.vl, function (a, n, t) { return [a[n], t]; }), { stroke: C.lin, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
        }
        It.path(twice(m.ic, function (a, n, t) { return [t, a[n] * 1e3]; }), { stroke: C.pt, 'stroke-width': 2.6 });
        Vt.path(twice(m.v, function (a, n, t) { return [a[n], t]; }), { stroke: C.pt, 'stroke-width': 2.6 });
      }
      g.vd = K.sv('line', { stroke: C.proj, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }, A.top);
      g.vd2 = K.sv('line', { stroke: C.proj, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }, Vt.top);
      g.hd = K.sv('line', { stroke: C.proj, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }, A.top);
      g.ring = K.sv('circle', { r: fs * 0.6, fill: 'none', stroke: C.lin, 'stroke-width': 2.4 }, A.top);
      g.pt = A.dot(m.VCEQ, m.IC * 1e3, { r: fs * 0.55, fill: C.pt });
      g.ic = It.dot(0, 0, { r: fs * 0.5, fill: C.pt }); g.icr = K.sv('circle', { r: fs * 0.5, fill: 'none', stroke: C.lin, 'stroke-width': 2.2 }, It.top);
      g.vc = Vt.dot(0, 0, { r: fs * 0.5, fill: C.pt }); g.vcr = K.sv('circle', { r: fs * 0.5, fill: 'none', stroke: C.lin, 'stroke-width': 2.2 }, Vt.top);
      g.tI = K.sv('line', { y1: It.T, y2: It.B, stroke: C.pt, 'stroke-width': 1.1 }, It.top);
      g.tV = K.sv('line', { x1: Vt.L, x2: Vt.R, stroke: C.pt, 'stroke-width': 1.1 }, Vt.top);
      var b = m.clipS && m.clipC ? 'both' : m.clipS ? 'sat' : m.clipC ? 'cut' : m.hd < 5 ? 'lin' : 'dist';  // H2 < 5 % : quasi linéaire
      K.setHTML(st.main.badge, lay.sig ? L.b[b] : ''); st.main.badge.style.color = COLB[b];
      equations(D, m);
      st.ctl.refresh();
      moving();
    }
    function moving() {
      if (!D0 || !g.pt) return;
      var m = M(D0), t = T.t, n = Math.round((t % 1) * NP) % NP, show = lay.sig;
      var ic = show ? m.ic[n] : m.IC, v = show ? m.v[n] : m.VCEQ, X = A.X(v), Y = A.Y(ic * 1e3);
      var vis = function (e, on) { e.style.display = on ? '' : 'none'; };
      g.pt.setAttribute('cx', X); g.pt.setAttribute('cy', Y); vis(g.pt, show);
      [g.vd, g.vd2, g.hd, g.ic, g.vc, g.tI, g.tV].forEach(function (e) { vis(e, show); });
      [g.ring, g.icr, g.vcr].forEach(function (e) { vis(e, show && lay.lin); });
      if (!show) return;
      g.vd.setAttribute('x1', X); g.vd.setAttribute('y1', Y); g.vd.setAttribute('x2', X); g.vd.setAttribute('y2', A.B);
      g.vd2.setAttribute('x1', X); g.vd2.setAttribute('y1', Vt.T); g.vd2.setAttribute('x2', X); g.vd2.setAttribute('y2', Vt.Y(t));
      g.hd.setAttribute('x1', A.L); g.hd.setAttribute('y1', Y); g.hd.setAttribute('x2', It.X(t)); g.hd.setAttribute('y2', Y);
      g.ic.setAttribute('cx', It.X(t)); g.ic.setAttribute('cy', It.Y(ic * 1e3));
      g.vc.setAttribute('cx', Vt.X(v)); g.vc.setAttribute('cy', Vt.Y(t));
      g.tI.setAttribute('x1', It.X(t)); g.tI.setAttribute('x2', It.X(t));
      g.tV.setAttribute('y1', Vt.Y(t)); g.tV.setAttribute('y2', Vt.Y(t));
      var icl = m.icl[n], vl = m.vl[n];
      g.ring.setAttribute('cx', A.X(vl)); g.ring.setAttribute('cy', A.Y(icl * 1e3));
      g.icr.setAttribute('cx', It.X(t)); g.icr.setAttribute('cy', It.Y(icl * 1e3));
      g.vcr.setAttribute('cx', Vt.X(vl)); g.vcr.setAttribute('cy', Vt.Y(t));
    }
    function I(s, sub) { return '<i>' + s + '</i><sub>' + sub + '</sub>'; }
    function equations(D, m) {
      var tr = K.trend, p = pm;
      var h = 'Q : ' + I('I', 'C') + ' = <b>' + K.si(m.IC, 'A', 3) + '</b>' + tr(m.IC, p && p.IC) + ', ' + I('V', 'CEQ') + ' = <b>' + K.num(m.VCEQ, 2) + ' V</b>' + tr(m.VCEQ, p && p.VCEQ, 0.02) +
        ' · ' + I('R', 'ac') + ' = ' + I('R', 'C') + ' ∥ ' + I('R', 'L') + ' = <b>' + K.si(m.Rac, 'Ω', 3) + '</b>' +
        ' · ' + L.gain + ' <i>G</i> = <b>' + K.num(m.G, 1) + '</b>' + tr(Math.abs(m.G), p && Math.abs(p.G)) +
        ' · ' + (EN ? 'limits' : 'limites') + ' <b>+' + K.num(m.lb, 2) + ' V</b> (' + L.cutl + ') / <b>' + K.num(m.ls, 2) + ' V</b> (' + L.satl + ')';
      K.setHTML(st.eq, h);
    }
    anim = K.Anim(S, draw, 800);
    clock = K.Clock(function (dt) { T.t = (T.t + dt / 4) % 2; moving(); if ((T._n = (T._n || 0) + 1) % 6 === 0) st.ctl.refresh(); });
    clock.start(root);
    if (!clock.on) { playBtn.textContent = L.play; playBtn.classList.remove('on'); }
    st.layout(); st.watch();
  };
})();
