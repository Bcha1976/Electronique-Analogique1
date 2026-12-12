/* Chapitre 1 : linéariser une diode autour de son point de fonctionnement — outil d'explication complet.
   Équations du cours : i = I_S (e^{v/(nV_T)} − 1) (Shockley), droite de charge E_0 + e_s = R i + v,
   g = (I_Q + I_S)/(nV_T), r_d = 1/g, V_0 = V_Q − r_d I_Q ; petit signal δi = e_s/(R + r_d), δv = r_d δi.
   Diode de référence : I_S = 8,7 fA, n = 1, V_T = 25,85 mV ; exemple du cours E_0 = 5 V, R = 1 kΩ (V_Q ≈ 0,696 V, I_Q ≈ 4,30 mA).
   Révision 2026-12 (outil d'explication) : étapes 1 → 4 (polarisation, petit signal, modèle linéaire, grand signal) ;
   le point instantané est projeté sur les deux axes ; la droite de charge se déplace avec e_s (son point sur l'axe v
   est E_0 + e_s(t)) ; i(t) est tracé à côté de l'axe i ; point exact et point du modèle linéaire (anneau vert) ;
   curseur de temps et pause ; e_s de 0,1 à 1,5 V pour que le mouvement se voie ; axes fixes (vues par bouton) ;
   fenêtre δi : échelle en mA par paliers (A) ou forme normalisée (B). Même fichier pour FR et EN. */
(function () {
  'use strict';
  window.IX = window.IX || {};
  var IS = 8.7e-15, N = 1, VT = 0.02585;
  // vues fixes (x, y) : principale (le coude et la source tiennent ensemble), zoom sur le coude, vue complète (exemple du cours)
  var VIEWS = [{ x: [-0.6, 2.6], y: [0, 4], xt: [-0.5, 0, 0.5, 1, 1.5, 2, 2.5], yt: [0, 1, 2, 3, 4], d: 1 },
               { x: [0.55, 0.8], y: [0, 4], xt: [0.55, 0.6, 0.65, 0.7, 0.75, 0.8], yt: [0, 1, 2, 3, 4], d: 2 },
               { x: [-1, 10.5], y: [0, 10.5], xt: [0, 2, 4, 6, 8, 10], yt: [0, 2, 4, 6, 8, 10], d: 0 }];
  var STEPS_A = [0.05, 0.1, 0.2, 0.5, 1, 2, 5]; // paliers de la fenêtre δi en mA (vue A)
  var C = { curve: '#1F3A5F', load: '#D9771A', lin: '#2E7D4F', pt: '#C55A11', proj: '#8a94a6' };
  function idiode(v) { return IS * (Math.exp(Math.min(v, 2) / (N * VT)) - 1); }
  function solve(E, R) {
    var a = Math.min(E, 0) - 1, b = Math.max(E, 0) + 0.001, f = function (v) { return idiode(v) - (E - v) / R; }, fa = f(a);
    for (var k = 0; k < 90; k++) { var m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; }
    return (a + b) / 2;
  }
  var EN = (document.documentElement.lang || 'fr').indexOf('en') === 0;
  var L = EN ? {
    steps: ['1 · Bias', '2 · Small signal', '3 · Linear model', '4 · Large signal'], course: 'Course example (20 mV)', stepsTag: 'Steps',
    cap: ['Bias only: the load line meets the characteristic at Q.',
          'Small signal: the source shifts the load line; the point slides along the curve. v barely moves, i follows.',
          'Linear model: the tangent at Q replaces the curve. Green ring = what the linear model predicts.',
          'Large signal: the point leaves the knee and enters the zero-current zone: v follows the source, i(t) is clipped.',
          'Course example: E_0 = 5 V, R = 1 kΩ, e_s = 20 mV peak (full view).'],
    pA: 'CHARACTERISTIC, LOAD LINE AND i(t)', pB: 'ZOOM ON δi: EXACT AND LINEAR',
    lgA: [['diode', '#1F3A5F', ''], ['load line (moves with e_s)', '#D9771A', ''], ['tangent at Q', '#2E7D4F', '6 4']], lgB: [['exact', '#C55A11', ''], ['linear', '#2E7D4F', '6 4']],
    views: ['view −0.6–2.6 V', 'view 0.55–0.8 V (knee)', 'view 0–10 V (all)'], ab: ['δi in mA', 'shape only'],
    ok: 'LINEAR ✓', warn: 'DISTORTING', bad: 'NOT LINEAR', nob: 'NO BIAS', es: 'e_s peak', t: 't/T', pause: '❚❚ Pause', play: '▶ Play',
    it: 'i(t)', vax: 'v barely moves', nolin: 'linear model off: compare the exact curve', shape: 'δi / (e_s/(R + r_d))',
    capt: 'Course diode: <i>I</i><sub>S</sub> = 8.7 fA, <i>n</i> = 1, <i>V</i><sub>T</sub> = 25.85 mV. Exact current: the transcendental equation solved at each instant; linear current: <i>I</i><sub>Q</sub> + <i>e</i><sub>s</sub>/(<i>R</i> + <i>r</i><sub>d</sub>). One period takes 4 s; the time slider freezes any instant. Fixed axes: change the view with the button.'
  } : {
    steps: ['1 · Polarisation', '2 · Petit signal', '3 · Modèle linéaire', '4 · Grand signal'], course: 'Exemple du cours (20 mV)', stepsTag: 'Étapes',
    cap: ['Polarisation seule : la droite de charge coupe la caractéristique en Q.',
          'Petit signal : la source déplace la droite de charge ; le point glisse sur la courbe. v bouge à peine, i suit.',
          'Modèle linéaire : la tangente en Q remplace la courbe. Anneau vert = ce que prédit le modèle linéaire.',
          'Grand signal : le point quitte le coude et entre dans la zone de courant nul : v suit la source, i(t) est écrêté.',
          'Exemple du cours : E_0 = 5 V, R = 1 kΩ, e_s = 20 mV crête (vue complète).'],
    pA: 'CARACTÉRISTIQUE, DROITE DE CHARGE ET i(t)', pB: 'ZOOM SUR δi : EXACT ET LINÉAIRE',
    lgA: [['diode', '#1F3A5F', ''], ['droite de charge (bouge avec e_s)', '#D9771A', ''], ['tangente en Q', '#2E7D4F', '6 4']], lgB: [['exact', '#C55A11', ''], ['linéaire', '#2E7D4F', '6 4']],
    views: ['vue −0,6–2,6 V', 'vue 0,55–0,8 V (coude)', 'vue 0–10 V (tout)'], ab: ['δi en mA', 'forme seule'],
    ok: 'LINÉAIRE ✓', warn: 'SE DÉFORME', bad: 'NON LINÉAIRE', nob: 'SANS POLARISATION', es: 'e_s crête', t: 't/T', pause: '❚❚ Pause', play: '▶ Lecture',
    it: 'i(t)', vax: 'v bouge à peine', nolin: 'modèle linéaire dépassé : voir la courbe exacte', shape: 'δi / (e_s/(R + r_d))',
    capt: 'Diode du cours : <i>I</i><sub>S</sub> = 8,7 fA, <i>n</i> = 1, <i>V</i><sub>T</sub> = 25,85 mV. Courant exact : l’équation transcendante résolue à chaque instant ; courant linéaire : <i>I</i><sub>Q</sub> + <i>e</i><sub>s</sub>/(<i>R</i> + <i>r</i><sub>d</sub>). Une période dure 4 s ; le curseur de temps fige un instant. Axes fixes : la vue se change par le bouton.'
  };
  // étapes : valeurs et couches visibles (signal, modèle linéaire), vue
  var STEPS = [{ v: { E0: 1.5, R: 1000, Em: 0.5 }, sig: false, lin: false, view: 0 }, { v: { E0: 1.5, R: 1000, Em: 0.5 }, sig: true, lin: false, view: 0 },
               { v: { E0: 1.5, R: 1000, Em: 0.5 }, sig: true, lin: true, view: 0 }, { v: { E0: 1, R: 1000, Em: 1.5 }, sig: true, lin: true, view: 0 }];
  var COURSE = { v: { E0: 5, R: 1000, Em: 0.02 }, sig: true, lin: true, view: 2 };
  var COLV = { ok: '#2E7D4F', warn: '#D9771A', bad: '#A33A3A', nob: '#A33A3A' };

  window.IX['linearisation'] = function mount(root) {
    var K = window.IX._ea;
    var S = { E0: 1.5, R: 1000, Em: 0.5 }, lay = { sig: true, lin: true }, view = 0, ab = 0, T = { t: 0.25 }, capK = 2;
    var A, Tt, B, bScale = null, fs = 11, anim, clock, vb, abb, capEl, playBtn, D0 = null, g = {};
    var prev = null, cur = copy(S), lastT = 0, pr = null, cache = {};
    function copy(o) { var r = {}; for (var x in o) r[x] = o[x]; return r; }
    function compute(E0, R, Em) {
      var key = E0.toFixed(5) + '|' + R.toFixed(3) + '|' + Em.toFixed(6);
      if (cache[key]) return cache[key];
      var VQ = solve(E0, R), IQ = (E0 - VQ) / R, g0 = (IQ + IS) / (N * VT), rd = 1 / g0, V0 = VQ - rd * IQ;
      var ex = [], li = [], dvmax = 0, dimax = 0, dlmax = 0;
      for (var k = 0; k <= 200; k++) {
        var t = 2 * k / 200, es = Em * Math.sin(2 * Math.PI * t), v = solve(E0 + es, R), i = (E0 + es - v) / R, il = es / (R + rd);
        ex.push([t, i]); li.push([t, IQ + il]);
        dvmax = Math.max(dvmax, Math.abs(v - VQ)); dimax = Math.max(dimax, Math.abs(i - IQ)); dlmax = Math.max(dlmax, Math.abs(il));
      }
      var n = 0; for (var kk in cache) n++; if (n > 40) cache = {};
      return (cache[key] = { VQ: VQ, IQ: IQ, g: g0, rd: rd, V0: V0, ex: ex, li: li, dvmax: dvmax, dimax: dimax, dlmax: dlmax });
    }
    function setStep(p, k) {
      for (var x in p.v) S[x] = p.v[x]; lay.sig = p.sig; lay.lin = p.lin; view = p.view; vb.set(view); capK = k; setCap(); setTimeout(st.layout, 0);
    }
    function isStep(p) { for (var x in p.v) if (Math.abs(S[x] - p.v[x]) > 1e-9) return false; return lay.sig === p.sig && lay.lin === p.lin; }
    var st = K.stage(root, {
      tab: L.stepsTag,
      presets: STEPS.map(function (p, k) { return { label: L.steps[k], apply: function () { setStep(p, k); }, is: function () { return isStep(p) && capK === k; } }; })
        .concat([{ label: L.course, apply: function () { setStep(COURSE, 4); }, is: function () { return isStep(COURSE); } }]),
      main: { title: L.pA, legend: L.lgA }, side: [{ title: L.pB, badge: true, legend: L.lgB }],
      onChange: function () { var t = Date.now(); if (t - lastT > 700) { prev = copy(cur); pr = compute(prev.E0, prev.R, prev.Em); } lastT = t; cur = copy(S); anim.kick(); },
      cap: L.capt
    });
    capEl = K.el('div', { cls: 'ixe-ph ixe-stepcap' }, st.main.panel); st.main.panel.insertBefore(capEl, st.main.panel.children[1]);
    function setCap() { K.setHTML(capEl, '<b>' + (capK < 4 ? (capK + 1) + ' · ' : '') + '</b>' + K.lab(L.cap[capK])); }
    setCap();
    vb = K.cycle(st.main.tools, L.views, function (i) { view = i; st.layout(); }, 0);
    abb = K.cycle(st.side[0].tools, L.ab, function (i) { ab = i; bScale = null; anim.kick(true); }, 0);
    st.ctl.slider(st.strip, { key: 'E0', label: 'E_0', min: 0, max: 2, step: 0.05, get: function () { return S.E0; }, set: function (v) { S.E0 = v; }, fmt: function (v) { return K.num(v, 2) + ' V'; } });
    st.ctl.slider(st.strip, { key: 'R', label: 'R', min: 1000, max: 10000, log: true, snap: function (v) { return Math.round(v / 10) * 10; }, get: function () { return S.R; }, set: function (v) { S.R = v; }, fmt: function (v) { return K.si(v, 'Ω', 3); } });
    st.ctl.slider(st.strip, { key: 'Em', label: L.es, min: 0.1, max: 1.5, step: 0.01, get: function () { return S.Em; }, set: function (v) { S.Em = v; }, fmt: function (v) { return K.si(v, 'V', 3); } });
    st.ctl.slider(st.strip, { key: 't', label: L.t, min: 0, max: 2, step: 0.01, get: function () { return T.t; }, set: function (v) { T.t = v; if (clock.on) togglePlay(); moving(); }, fmt: function (v) { return K.num(v, 2); } });
    playBtn = K.el('button', { type: 'button', cls: 'ixe-b play on' }, st.strip, L.pause);
    function togglePlay() { clock.toggle(); playBtn.textContent = clock.on ? L.pause : L.play; playBtn.classList.toggle('on', clock.on); }
    playBtn.addEventListener('click', togglePlay);
    st.layout = function () {
      fs = K.fsOf(st.main.area);
      var V = VIEWS[view], a = st.main.area;
      [].slice.call(a.querySelectorAll('svg.ixe-fig')).forEach(function (n) { n.remove(); });
      var z = K.sizeOf(a), svg = K.sv('svg', { viewBox: '0 0 ' + z.W + ' ' + z.H, 'class': 'ixe-fig', role: 'img' });
      a.insertBefore(svg, a.firstChild);
      var split = Math.round(z.W * 0.66), b = Math.round(fs * 3.5), t = Math.round(fs * 2.2);
      A = K.axes(svg, { W: z.W, H: z.H, l: Math.round(fs * 3.4), r: z.W - split, t: t, b: b, fs: fs, x: V.x.slice(), y: V.y.slice(), xt: V.xt, yt: V.yt, xl: 'v (V)', yl: 'i (mA)', ylOut: true,
        xf: function (v) { return K.num(v, V.d); }, yf: function (v) { return K.num(v, 0); } });
      Tt = K.axes(svg, { W: z.W, H: z.H, l: split + Math.round(fs * 1.2), r: Math.round(fs * 1.2), t: t, b: b, fs: fs, x: [0, 2], y: V.y.slice(), xt: [0, 1, 2], yt: V.yt, xl: 't / T', yl: L.it, ylOut: true,
        yf: function () { return ''; }, xf: function (v) { return K.num(v, 0); } });
      bScale = null;
      anim.kick(true); st.ctl.refresh();
    };
    function bAxes(sc) { // fenêtre δi : axes fixes pour une échelle donnée (A : mA ; B : forme normalisée)
      if (ab === 1) return K.fig(st.side[0].area, { x: [0, 2], y: [-1.3, 1.3], xt: [0, 0.5, 1, 1.5, 2], yt: [-1, -0.5, 0, 0.5, 1], xl: 't / T', yl: L.shape, yf: function (v) { return K.num(v, v % 1 ? 1 : 0); } }, fs);
      return K.fig(st.side[0].area, { x: [0, 2], y: [-sc, sc], xt: [0, 0.5, 1, 1.5, 2], yt: [-sc, -sc / 2, 0, sc / 2, sc], xl: 't / T', yl: 'δi (mA)', yf: function (v) { return K.num(v, sc < 0.2 ? 3 : sc < 2 ? 2 : 1); } }, fs);
    }
    function tag(Ax, x, y, t, attrs) { return K.tag(Ax, x, y, t, fs, attrs); }
    function draw(D) {
      D0 = D;
      var r = compute(D.E0, D.R, D.Em), V = VIEWS[view], k, x0 = V.x[0], x1 = V.x[1], ytop = V.y[1];
      /* caractéristique */
      A.draw();
      var cu = []; for (k = 0; k <= 400; k++) { var x = x0 + (Math.min(x1, 0.9) - x0) * k / 400; cu.push([x, idiode(x) * 1e3]); }
      A.path(cu, { stroke: C.curve, 'stroke-width': 2.8 });
      if (lay.lin && r.IQ > 1e-7) A.path([[r.V0, 0], [r.VQ + (ytop / 1e3 - r.IQ) / r.g, ytop]], { stroke: C.lin, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
      A.path([[x0, (D.E0 - x0) / D.R * 1e3], [D.E0, 0]], { stroke: C.load, 'stroke-width': lay.sig ? 1.6 : 2.6, opacity: lay.sig ? 0.45 : 1 });
      if (!lay.sig && D.E0 >= x0 && D.E0 <= x1) tag(A, D.E0, 0, 'E_0', { 'text-anchor': 'middle', dy: -fs * 1.6, fill: C.load });
      g.ll = A.path([], { stroke: C.load, 'stroke-width': 2.6 });
      g.vd = K.sv('line', { stroke: C.proj, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }, A.top);
      g.hd = K.sv('line', { stroke: C.proj, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }, A.top);
      A.dot(r.VQ, r.IQ * 1e3, { fill: C.curve, r: fs * 0.45 });
      tag(A, r.VQ, r.IQ * 1e3, 'Q', { 'text-anchor': 'end', dx: -fs * 0.7, dy: -fs * 0.4, fill: C.curve, 'font-size': fs * 1.2 });
      g.ring = K.sv('circle', { r: fs * 0.6, fill: 'none', stroke: C.lin, 'stroke-width': 2.4 }, A.top);
      g.pt = A.dot(r.VQ, r.IQ * 1e3, { r: fs * 0.55, fill: C.pt });
      g.mv = K.sv('path', { fill: C.pt, stroke: '#fff', 'stroke-width': 1.5 }, A.top);          // marqueur sur l'axe v
      g.mi = K.sv('path', { fill: C.pt, stroke: '#fff', 'stroke-width': 1.5 }, A.top);          // marqueur sur l'axe i
      g.me = K.sv('path', { fill: C.load, stroke: '#fff', 'stroke-width': 1.5 }, A.top);        // E_0 + e_s(t) sur l'axe v
      g.mel = tag(A, D.E0, 0, 'E_0 + e_s', { 'text-anchor': 'start', dx: fs * 0.7, dy: -fs * 1.6, fill: C.load });
      /* i(t) à côté de l'axe i */
      Tt.draw();
      Tt.path([[0, r.IQ * 1e3], [2, r.IQ * 1e3]], { stroke: C.curve, 'stroke-width': 1, 'stroke-dasharray': '2 4' });
      if (lay.sig) {
        if (lay.lin) Tt.path(r.li.map(function (p) { return [p[0], p[1] * 1e3]; }), { stroke: C.lin, 'stroke-width': 2, 'stroke-dasharray': '6 4' });
        Tt.path(r.ex.map(function (p) { return [p[0], p[1] * 1e3]; }), { stroke: C.pt, 'stroke-width': 2.6 });
      }
      g.tc = K.sv('line', { y1: Tt.T, y2: Tt.B, stroke: C.pt, 'stroke-width': 1.2 }, Tt.top);
      g.tp = Tt.dot(0, 0, { r: fs * 0.5, fill: C.pt });
      g.tl = K.sv('circle', { r: fs * 0.5, fill: 'none', stroke: C.lin, 'stroke-width': 2.2 }, Tt.top);
      /* fenêtre δi */
      var dmax = Math.max(r.dimax, r.dlmax) * 1e3 * 1.1, sc = STEPS_A[STEPS_A.length - 1];
      for (k = 0; k < STEPS_A.length; k++) if (STEPS_A[k] >= dmax) { sc = STEPS_A[k]; break; }
      var want = ab === 1 ? 'B' : sc;
      if (bScale !== want) { B = bAxes(sc); bScale = want; }
      B.draw();
      var nrm = D.Em / (D.R + r.rd), conv = ab === 1 ? function (v) { return nrm > 0 ? v / nrm : 0; } : function (v) { return v * 1e3; };
      if (lay.sig) {
        if (lay.lin) B.path(r.li.map(function (p) { return [p[0], conv(p[1] - r.IQ)]; }), { stroke: C.lin, 'stroke-width': 2.2, 'stroke-dasharray': '6 4' });
        B.path(r.ex.map(function (p) { return [p[0], conv(p[1] - r.IQ)]; }), { stroke: C.pt, 'stroke-width': 2.6 });
      }
      g.bc = K.sv('line', { y1: B.T, y2: B.B, stroke: C.pt, 'stroke-width': 1.2 }, B.top);
      // verdict sur l'écart réel entre courant exact et courant linéaire (crêtes)
      var err = r.dlmax > 0 ? Math.abs(r.dimax - r.dlmax) / r.dlmax : 0;
      var stt = D.E0 < 0.3 ? 'nob' : err < 0.03 ? 'ok' : err < 0.15 ? 'warn' : 'bad';
      K.setHTML(st.side[0].badge, lay.sig ? L[stt] : ''); st.side[0].badge.style.color = COLV[stt]; D0.stt = stt;
      equations(D, r);
      st.ctl.refresh();
      moving();
    }
    function tri(x, y, dir) { // petit triangle repère : 'up' (sous l'axe v) ou 'right' (contre l'axe i)
      var h = fs * 0.55;
      return dir === 'up' ? 'M' + x + ' ' + y + 'L' + (x - h) + ' ' + (y + h * 1.6) + 'L' + (x + h) + ' ' + (y + h * 1.6) + 'Z'
                          : 'M' + x + ' ' + y + 'L' + (x - h * 1.6) + ' ' + (y - h) + 'L' + (x - h * 1.6) + ' ' + (y + h) + 'Z';
    }
    function moving() {
      if (!D0 || !g.pt) return;
      var D = D0, r = compute(D.E0, D.R, D.Em), t = T.t, show = lay.sig, V = VIEWS[view];
      var es = show ? D.Em * Math.sin(2 * Math.PI * t) : 0, v = solve(D.E0 + es, D.R), i = (D.E0 + es - v) / D.R;
      var il = es / (D.R + r.rd), vl = r.VQ + r.rd * il, X = A.X(v), Y = A.Y(i * 1e3), Yb = A.B, Xl = A.L;
      var inX = v >= V.x[0] && v <= V.x[1];
      g.pt.setAttribute('cx', X); g.pt.setAttribute('cy', Y);
      g.ll.setAttribute('d', show ? 'M' + A.X(V.x[0]) + ' ' + A.Y((D.E0 + es - V.x[0]) / D.R * 1e3) + 'L' + A.X(D.E0 + es) + ' ' + A.Y(0) : '');
      var vis = function (e, on) { e.style.display = on ? '' : 'none'; };
      vis(g.pt, inX && show); vis(g.vd, show && inX); vis(g.hd, show); vis(g.mv, show && inX); vis(g.mi, show); vis(g.me, show); vis(g.mel, show); vis(g.ring, show && lay.lin); vis(g.tl, show && lay.lin);
      if (show) {
        g.vd.setAttribute('x1', X); g.vd.setAttribute('y1', Y); g.vd.setAttribute('x2', X); g.vd.setAttribute('y2', Yb);
        g.hd.setAttribute('x1', Xl); g.hd.setAttribute('y1', Y); g.hd.setAttribute('x2', Tt.X(t)); g.hd.setAttribute('y2', Y);
        g.mv.setAttribute('d', tri(X, Yb, 'up'));
        g.mi.setAttribute('d', tri(Xl, Y, 'right'));
        var xe = D.E0 + es, h = fs * 0.6;
        var inE = xe >= V.x[0] && xe <= V.x[1] - (V.x[1] - V.x[0]) * 0.12; vis(g.mel, inE); if (inE) g.mel.setAttribute('x', A.X(xe));
        g.me.setAttribute('d', xe >= V.x[0] && xe <= V.x[1] ? 'M' + A.X(xe) + ' ' + (Yb - h * 1.4) + 'l' + h + ' ' + h * 1.4 + 'l' + (-h) + ' ' + h * 1.4 + 'l' + (-h) + ' ' + (-h * 1.4) + 'Z' : '');
        g.ring.setAttribute('cx', A.X(vl)); g.ring.setAttribute('cy', A.Y((r.IQ + il) * 1e3));
        g.tl.setAttribute('cx', Tt.X(t)); g.tl.setAttribute('cy', Tt.Y((r.IQ + il) * 1e3));
      }
      g.tc.setAttribute('x1', Tt.X(t)); g.tc.setAttribute('x2', Tt.X(t));
      g.tp.setAttribute('cx', Tt.X(t)); g.tp.setAttribute('cy', Tt.Y(i * 1e3)); vis(g.tp, show); vis(g.tc, show);
      if (B && g.bc) { g.bc.setAttribute('x1', B.X(t)); g.bc.setAttribute('x2', B.X(t)); vis(g.bc, show); }
    }
    function I(s, sub) { return '<i>' + s + '</i><sub>' + sub + '</sub>'; }
    function equations(D, r) {
      var tr = K.trend, h;
      if (D.E0 < 0.3) {
        h = I('E', '0') + ' ≈ 0 : ' + I('I', 'Q') + ' ≈ 0 → ' + I('r', 'd') + ' → ∞ → ' + (EN ? 'the diode conducts only on the peaks: no linear model around Q' : 'la diode ne conduit que sur les crêtes : pas de modèle linéaire autour de Q');
      } else {
        var dl = D.Em / (D.R + r.rd), dv = r.rd * dl, ok = D0 && D0.stt === 'ok';
        h = I('I', 'Q') + ' = (' + I('E', '0') + ' − ' + I('V', 'Q') + ')/<i>R</i> = <b>' + K.si(r.IQ, 'A', 2) + '</b>' + tr(r.IQ, pr && pr.IQ) +
            ' → ' + I('r', 'd') + ' = <i>nV</i><sub>T</sub>/' + I('I', 'Q') + ' = <b>' + K.si(r.rd, 'Ω', 2) + '</b>' + tr(r.rd, pr && pr.rd) +
            (lay.sig ? ' → δ<i>i</i> ≈ ' + I('e', 's') + '/(<i>R</i> + ' + I('r', 'd') + ') = <b>' + K.si(dl, 'A', 2) + '</b>' + tr(dl, prev && pr ? prev.Em / (prev.R + pr.rd) : null) +
            ' → δ<i>v</i> = ' + I('r', 'd') + 'δ<i>i</i> = <b>' + K.si(dv, 'V', 2) + '</b>' + (ok ? ' (' + L.vax + ')' : ' (' + L.nolin + ')') : '');
      }
      K.setHTML(st.eq, h);
    }
    anim = K.Anim(S, draw, 800);
    clock = K.Clock(function (dt) { T.t = (T.t + dt / 4) % 2; moving(); if ((T._n = (T._n || 0) + 1) % 6 === 0) st.ctl.refresh(); });
    clock.start(root);
    if (!clock.on) { playBtn.textContent = L.play; playBtn.classList.remove('on'); }
    st.layout(); st.watch();
  };
})();
