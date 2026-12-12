/* Chapitre 3 : quatre modèles de diode, un même circuit (E_0, R, diode).
   Modèles du cours (section 3.3) : idéale (v = 0 si passante), seuil V_0, seuil et résistance i = (v − V_0)/r_D,
   et le modèle exponentiel i = I_S (e^{v/(nV_T)} − 1) avec I_S = 8,7 fA, n = 1, V_T = 25,85 mV.
   Valeurs du chapitre 1 : V_0 = 0,65 V, r_D = 12 Ω ; E_0 = 5 V, R = 1 kΩ -> seuil + r_D : 4,30 mA et 0,702 V (préréglage).
   Départ (révision 2026-12) : E_0 = 1,5 V dans la vue 0–2 V, pour voir ensemble le coude et le point E_0 de la droite.
   Révision 2026-12 : tout sur un écran, plein écran, axes fixes (vue complète ou coude ; trois échelles de courant (0–2 / 12,5 / 125 mA),
   choisies par bouton ou par préréglage, jamais en direct), barres de courant avec le schéma de chaque modèle
   (cliquer une barre masque ou montre le modèle), ligne d'équations compacte. Même fichier pour FR et EN. */
(function () {
  'use strict';
  window.IX = window.IX || {};
  var IS = 8.7e-15, VT = 0.02585;
  var XV = [{ x: [-0.05, 1.0], xt: [0, 0.2, 0.4, 0.6, 0.8, 1], d: 1 }, { x: [-0.1, 2.0], xt: [0, 0.5, 1, 1.5, 2], d: 1 }, { x: [-0.25, 10.5], xt: [0, 2, 4, 6, 8, 10], d: 0 }];
  var YV = [{ m: 2, yt: [0, 0.5, 1, 1.5, 2], d: 1 }, { m: 12.5, yt: [0, 2, 4, 6, 8, 10, 12], d: 0 }, { m: 125, yt: [0, 25, 50, 75, 100, 125], d: 0 }];
  var EN = (document.documentElement.lang || 'fr').indexOf('en') === 0;
  var L = EN ? {
    names: { id: 'ideal', s: 'threshold V_0', sr: 'threshold + r_D', ex: 'exponential' },
    pre: [['Start (1.5 V)', 'E_0 = 1.5 V, R = 1 kΩ: the knee and the source fit in the 0–2 V view'], ['Course example (5 V)', 'E_0 = 5 V, R = 1 kΩ, V_0 = 0.65 V, r_D = 12 Ω (full view)'], ['Low voltage (1 V)', 'E_0 = 1 V: the ideal model is far off'],
          ['Small resistance (47 Ω)', 'R = 47 Ω: r_D matters'], ['High voltage (10 V)', 'E_0 = 10 V: all models agree']],
    tab: 'Presets', pA: 'THE MODELS AND THE LOAD LINE', pB: 'CURRENT GIVEN BY EACH MODEL', xs: ['view 0–1 V (knee)', 'view 0–2 V', 'view 0–10 V (all)'],
    ys: ['scale 0–2 mA', 'scale 0–12.5 mA', 'scale 0–125 mA'], ref: 'reference', tap: 'tap a bar to hide or show a model',
    off: 'Q off the chart: change the scale', ll: 'load line',
    v: { cut: 'E_0 below the threshold: the diode is off; only the ideal model believes it conducts.', id: 'Voltages not large compared with 0.7 V: the ideal model is %% off. Use at least the threshold.',
         rd: 'Small resistance, strong current: the slope of the diode matters; only “threshold + r_D” follows the exponential model.', big: 'Large voltage compared with 0.7 V: even the ideal model is within %%. The simplest model is enough.',
         ok: 'The threshold model is within %%; “threshold + r_D” does even better. Pick the simplest model that answers the question (table 3.2).' },
    hint: 'Turn your phone sideways, or use full screen, to see everything at once.',
    cap: 'The exponential model is the course diode (<i>I</i><sub>S</sub> = 8.7 fA, <i>n</i> = 1, <i>V</i><sub>T</sub> = 25.85 mV); it is the reference for the errors. Each point <i>Q</i> is where the load line <i>i</i> = (<i>E</i><sub>0</sub> − <i>v</i>)/<i>R</i> meets the model of the same colour. Fixed axes: change the view or the scale with the buttons.'
  } : {
    names: { id: 'idéale', s: 'seuil V_0', sr: 'seuil + r_D', ex: 'exponentiel' },
    pre: [['Départ (1,5 V)', 'E_0 = 1,5 V, R = 1 kΩ : le coude et la source tiennent dans la vue 0–2 V'], ['Exemple du cours (5 V)', 'E_0 = 5 V, R = 1 kΩ, V_0 = 0,65 V, r_D = 12 Ω (vue complète)'], ['Petite tension (1 V)', 'E_0 = 1 V : l’idéale se trompe beaucoup'],
          ['Petite résistance (47 Ω)', 'R = 47 Ω : r_D compte'], ['Grande tension (10 V)', 'E_0 = 10 V : tous les modèles se rejoignent']],
    tab: 'Préréglages', pA: 'LES MODÈLES ET LA DROITE DE CHARGE', pB: 'COURANT DONNÉ PAR CHAQUE MODÈLE', xs: ['vue 0–1 V (coude)', 'vue 0–2 V', 'vue 0–10 V (tout)'],
    ys: ['échelle 0–2 mA', 'échelle 0–12,5 mA', 'échelle 0–125 mA'], ref: 'référence', tap: 'toucher une barre masque ou montre le modèle',
    off: 'Q hors cadre : changez l’échelle', ll: 'droite de charge',
    v: { cut: 'E_0 est sous le seuil : la diode est bloquée ; seul le modèle idéal la croit passante.', id: 'Tensions pas grandes devant 0,7 V : l’idéale se trompe de %%. Il faut au moins le seuil.',
         rd: 'Petite résistance, fort courant : la pente de la diode compte ; seul « seuil + r_D » suit le modèle exponentiel.', big: 'Grande tension devant 0,7 V : même l’idéale donne le courant à %% près. Le plus simple suffit.',
         ok: 'Le modèle à seuil donne le courant à %% près ; « seuil + r_D » fait encore mieux. Choisissez le plus simple qui répond à la question (tableau 3.2).' },
    hint: 'Tournez le téléphone, ou passez en plein écran, pour tout voir à la fois.',
    cap: 'Le modèle exponentiel est la diode du cours (<i>I</i><sub>S</sub> = 8,7 fA, <i>n</i> = 1, <i>V</i><sub>T</sub> = 25,85 mV) ; il sert de référence pour les écarts. Chaque point <i>Q</i> est l’intersection de la droite de charge <i>i</i> = (<i>E</i><sub>0</sub> − <i>v</i>)/<i>R</i> avec le modèle de même couleur. Axes fixes : la vue et l’échelle se changent par les boutons.'
  };
  var M = [{ k: 'id', col: '#8a94a6', dash: '2 3' }, { k: 's', col: '#2E7D4F', dash: '7 4' }, { k: 'sr', col: '#D9771A', dash: '' }, { k: 'ex', col: '#1F3A5F', dash: '' }];
  // préréglages : valeurs, vue (0 coude, 1 tout) et échelle de courant
  var PRE = [{ v: { E0: 1.5, R: 1000, V0: 0.65, rD: 12 }, xv: 1, yv: 0 }, { v: { E0: 5, R: 1000, V0: 0.65, rD: 12 }, xv: 2, yv: 1 }, { v: { E0: 1, R: 1000, V0: 0.65, rD: 12 }, xv: 0, yv: 0 },
             { v: { E0: 5, R: 47, V0: 0.65, rD: 12 }, xv: 1, yv: 2 }, { v: { E0: 10, R: 1000, V0: 0.65, rD: 12 }, xv: 2, yv: 1 }];
  /* schéma de chaque modèle (pour la mémoire) : interrupteur fermé, source V_0, source + r_D, diode */
  function icon(k, col) {
    var g = '<svg viewBox="0 0 74 24" width="74" height="24" aria-hidden="true" fill="none" stroke="' + col + '" stroke-width="2.2" stroke-linecap="round">';
    if (k === 'id') g += '<path d="M2 12H26M48 12H72"/><circle cx="26" cy="12" r="2.6" fill="' + col + '"/><circle cx="48" cy="12" r="2.6" fill="' + col + '"/><path d="M26 12H48" stroke-width="3"/>';
    else if (k === 's') g += '<path d="M2 12H33M41 12H72M33 4V20M41 8V16" /><text x="31" y="23" font-size="7" fill="' + col + '" stroke="none">V0</text>';
    else if (k === 'sr') g += '<path d="M2 12H17M25 12H38M60 12H72M17 4V20M25 8V16"/><rect x="38" y="7" width="22" height="10" rx="1.5"/><text x="43" y="24" font-size="7" fill="' + col + '" stroke="none">rD</text>';
    else g += '<path d="M2 12H28M46 12H72M46 4V20"/><path d="M28 4L46 12L28 20Z" fill="' + col + '"/>';
    return g + '</svg>';
  }

  window.IX['diode-modeles'] = function mount(root) {
    var K = window.IX._ea; K.css();
    var S = { E0: 1.5, R: 1000, V0: 0.65, rD: 12 }, show = { id: true, s: true, sr: true, ex: true };
    var ctl, anim, box, aA, A, bars, verdict, eq, xb, yb, fs = 11, xv = 1, yv = 0, prev = null, pq = null, cur = copy(S), lastT = 0, rows = {};
    function copy(o) { var r = {}; for (var x in o) r[x] = o[x]; return r; }
    function solve(D) {
      var E = D.E0, R = D.R, out = {};
      out.id = { i: Math.max(0, E / R), v: E > 0 ? 0 : E };
      out.s = E > D.V0 ? { i: (E - D.V0) / R, v: D.V0 } : { i: 0, v: E };
      out.sr = E > D.V0 ? { i: (E - D.V0) / (R + D.rD), v: D.V0 + D.rD * (E - D.V0) / (R + D.rD) } : { i: 0, v: E };
      var v = K.bisect(function (x) { return IS * (Math.exp(Math.min(x, 2) / VT) - 1) - (E - x) / R; }, Math.min(E, 0) - 1, Math.max(E, 0) + 0.001, 90);
      out.ex = { i: (E - v) / R, v: v };
      return out;
    }
    function changed() {
      var t = Date.now();
      if (t - lastT > 700) { prev = copy(cur); pq = solve(prev); }
      lastT = t; cur = copy(S); anim.kick();
    }
    function build() {
      root.innerHTML = '';
      box = K.el('div', { cls: 'ixe ixe-stage' }, root);
      ctl = K.Controls(changed);
      var top = K.el('div', { cls: 'ixe-top' }, box);
      K.el('span', { cls: 'ixe-tag' }, top, L.tab);
      var pre = K.el('div', { cls: 'ixe-pre' }, top);
      PRE.forEach(function (p, k) {
        ctl.button(pre, { label: L.pre[k][0], title: L.pre[k][1].replace(/_/g, ''),
          apply: function () { for (var x in p.v) S[x] = p.v[x]; xv = p.xv; yv = p.yv; xb.set(xv); yb.set(yv); setTimeout(layout, 0); },
          is: function () { for (var x in p.v) if (Math.abs(S[x] - p.v[x]) > 1e-9) return false; return true; } });
      });
      K.el('span', { cls: 'ixe-sp' }, top);
      K.fullscreen(box, top, layout);
      var pA = K.el('div', { cls: 'ixe-panel ixe-main' }, box);
      var hA = K.el('div', { cls: 'ixe-ph ixe-phb' }, pA); K.el('span', {}, hA, K.lab(L.pA));
      var vb = K.el('span', { cls: 'ixe-pre', style: 'margin-left:auto' }, hA);
            xb = K.cycle(vb, L.xs, function (i) { xv = i; layout(); }, 1);
      yb = K.cycle(vb, L.ys, function (i) { yv = i; layout(); }, 0);
      aA = K.area(pA);
      var side = K.el('div', { cls: 'ixe-side' }, box);
      var pB = K.el('div', { cls: 'ixe-panel' }, side);
      K.el('div', { cls: 'ixe-ph' }, pB, K.lab(L.pB));
      bars = K.el('div', { cls: 'ixe-bars' }, pB);
      M.forEach(function (m) {
        var r = K.el('button', { type: 'button', cls: 'ixe-bar' }, bars);
        r.innerHTML = '<span class="ic">' + icon(m.k, m.col) + '</span><span class="nm" style="color:' + m.col + '">' + K.lab(L.names[m.k]) + '</span><span class="tr"><span class="fl" style="background:' + m.col + '"></span></span><span class="vl"></span>';
        r.addEventListener('click', function () { show[m.k] = !show[m.k]; anim.kick(true); });
        rows[m.k] = r;
      });
      K.el('p', { cls: 'ixe-tip' }, pB, L.tap);
      verdict = K.el('p', { cls: 'ixe-verdict' }, pB);
      eq = K.el('div', { cls: 'ixe-eq' }, box);
      var c = K.el('div', { cls: 'ixe-strip ixe-ctl' }, box);
      ctl.slider(c, { key: 'E0', label: 'E_0', min: 0.2, max: 10, step: 0.05, get: function () { return S.E0; }, set: function (v) { S.E0 = v; }, fmt: function (v) { return K.num(v, 2) + ' V'; } });
      ctl.slider(c, { key: 'R', label: 'R', min: 47, max: 10000, log: true, snap: function (v) { return v < 100 ? Math.round(v) : Math.round(v / 10) * 10; }, get: function () { return S.R; }, set: function (v) { S.R = v; }, fmt: function (v) { return K.si(v, 'Ω', 3); } });
      ctl.slider(c, { key: 'V0', label: 'V_0', min: 0.3, max: 0.8, step: 0.01, get: function () { return S.V0; }, set: function (v) { S.V0 = v; }, fmt: function (v) { return K.num(v, 2) + ' V'; } });
      ctl.slider(c, { key: 'rD', label: 'r_D', min: 0, max: 50, step: 1, get: function () { return S.rD; }, set: function (v) { S.rD = v; }, fmt: function (v) { return K.num(v, 0) + ' Ω'; } });
      K.el('p', { cls: 'ixe-hint' }, box, L.hint);
      K.el('p', { cls: 'ixe-cap' }, root, L.cap);
      anim = K.Anim(S, draw, 900);
      layout();
      K.watch(box, layout);
    }
    function layout() {
      fs = K.fsOf(aA);
      var X = XV[xv], Y = YV[yv];
      A = K.fig(aA, { x: X.x.slice(), y: [0, Y.m], xt: X.xt, yt: Y.yt, xl: 'v (V)', yl: 'i (mA)', yf: function (v) { return K.num(v, Y.d); }, xf: function (v) { return K.num(v, X.d); } }, fs);
      anim.kick(true); ctl.refresh();
    }
    function curve(k, D, v) {
      if (k === 'sr') return v < D.V0 ? 0 : (v - D.V0) / D.rD;
      return IS * (Math.exp(Math.min(v, 2) / VT) - 1);
    }
    function draw(D) {
      var q = solve(D), X = XV[xv], Y = YV[yv], x0 = X.x[0], x1 = X.x[1];
      A.draw();
      var i0 = (D.E0 - x0) / D.R * 1e3;
      A.path([[x0, i0], [D.E0, 0]], { stroke: '#b0472a', 'stroke-width': 2.2 });
      M.forEach(function (m) {
        if (!show[m.k]) return;
        var pts = [], k, v;
        if (m.k === 'ex' || m.k === 'sr') { var xe = m.k === 'sr' ? x1 : Math.min(x1, 1.2); for (k = 0; k <= 400; k++) { v = x0 + (xe - x0) * k / 400; pts.push([v, curve(m.k, D, v) * 1e3]); } }
        else { var v0 = m.k === 'id' ? 0 : D.V0; pts = [[x0, 0], [v0, 0], [v0, Y.m * 10]]; }
        A.path(pts, { stroke: m.col, 'stroke-width': m.k === 'ex' ? 2.8 : 2.4, 'stroke-dasharray': m.dash || null });
      });
      var offQ = false;
      M.forEach(function (m) {
        if (!show[m.k]) return;
        var p = q[m.k]; if (p.i * 1e3 > Y.m || p.v > x1) offQ = true;
        A.dot(p.v, p.i * 1e3, { fill: m.col, r: fs * (m.k === 'ex' ? 0.55 : 0.45) });
      });
      if (D.E0 <= x1 && D.E0 > x0 + (x1 - x0) * 0.08) K.tag(A, D.E0, 0, 'E_0', fs, { 'text-anchor': 'middle', dy: -fs * 0.8, fill: '#b0472a' });
      if (i0 <= Y.m && i0 > Y.m * 0.1) K.tag(A, x0, i0, xv === 2 ? 'E_0 / R' : L.ll, fs, { dx: A.X(x0 + (x1 - x0) * 0.12) - A.X(x0), dy: -fs * 0.6, fill: '#b0472a' });
      if (offQ) K.text(A.top, A.R - fs * 0.5, A.T + fs * 1.2, L.off, { 'text-anchor': 'end', 'font-size': fs, 'font-weight': 700, fill: '#A33A3A' });
      // barres
      var mx = Math.max(q.id.i, q.ex.i, 1e-12), ex = q.ex;
      M.forEach(function (m) {
        var r = rows[m.k], e = ex.i > 0 ? (q[m.k].i - ex.i) / ex.i * 100 : 0;
        r.classList.toggle('off', !show[m.k]);
        r.querySelector('.fl').style.width = (100 * q[m.k].i / mx).toFixed(1) + '%';
        var t = '<b>' + K.si(q[m.k].i, 'A', 3) + '</b> ' + (m.k === 'ex' ? '<small>' + L.ref + '</small>' : '<small' + (Math.abs(e) > 10 ? ' class="bad"' : '') + '>' + (e >= 0 ? '+' : '−') + K.num(Math.abs(e), 1) + ' %</small>');
        var vl = r.querySelector('.vl'); if (vl._h !== t) { vl.innerHTML = t; vl._h = t; }
      });
      var eid = ex.i > 0 ? Math.abs(q.id.i - ex.i) / ex.i : 0, es = ex.i > 0 ? Math.abs(q.s.i - ex.i) / ex.i : 0;
      var vt = ex.i < 1e-6 ? L.v.cut : eid > 0.3 ? L.v.id.replace('%%', K.num(eid * 100, 0) + ' %') : es > 0.02 && D.R < 200 ? L.v.rd
             : eid < 0.1 ? L.v.big.replace('%%', K.num(eid * 100, 0) + ' %') : L.v.ok.replace('%%', K.num(es * 100, 1) + ' %');
      vt = K.lab(vt); if (verdict._h !== vt) { verdict.innerHTML = vt; verdict._h = vt; }
      equations(D, q);
      ctl.refresh();
    }
    function I(s, sub) { return '<i>' + s + '</i><sub>' + sub + '</sub>'; }
    function equations(D, q) {
      var tr = K.trend, g = pq, n = L.names;
      var h = K.lab(n.id) + ' : ' + I('E', '0') + '/<i>R</i> = <b>' + K.si(q.id.i, 'A', 3) + '</b>' + tr(q.id.i, g && g.id.i) +
        ' · ' + K.lab(n.s) + ' : (' + I('E', '0') + ' − ' + I('V', '0') + ')/<i>R</i> = <b>' + K.si(q.s.i, 'A', 3) + '</b>' + tr(q.s.i, g && g.s.i) +
        ' · ' + K.lab(n.sr) + ' : (' + I('E', '0') + ' − ' + I('V', '0') + ')/(<i>R</i> + ' + I('r', 'D') + ') = <b>' + K.si(q.sr.i, 'A', 3) + '</b>' + tr(q.sr.i, g && g.sr.i) +
        ' · ' + K.lab(n.ex) + ' : <b>' + K.si(q.ex.i, 'A', 3) + '</b>' + tr(q.ex.i, g && g.ex.i);
      if (eq._h !== h) { eq.innerHTML = h; eq._h = h; }
    }
    build();
  };
})();
