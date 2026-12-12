/* Chapitre 1, explorateur « Déplacez le point Q » : E_0 et R font pivoter la droite de charge, Q glisse sur la
   caractéristique, le modèle petit signal (r_d = nV_T/I_Q, V_0 = V_Q − r_d I_Q) se recalcule.
   Diode du cours : I_S = 8,7 fA, n = 1, V_T = 25,85 mV. Plages de l'explorateur d'origine : E_0 1–12 V, R 100 Ω–5 kΩ.
   Révision 2026-12 : axes fixes (vue complète avec les deux points d'intersection de la droite, ou zoom sur le coude ;
   deux échelles de courant), plein écran, ligne d'équations. Même fichier pour FR et EN. */
(function () {
  'use strict';
  window.IX = window.IX || {};
  var IS = 8.7e-15, VT = 0.02585;
  var XV = [{ x: [0, 12.5], xt: [0, 2, 4, 6, 8, 10, 12], d: 0 }, { x: [0.5, 0.8], xt: [0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8], d: 2 }];
  var YV = [{ m: 12.5, yt: [0, 2, 4, 6, 8, 10, 12] }, { m: 125, yt: [0, 25, 50, 75, 100, 125] }];
  function f(v) { return IS * (Math.exp(Math.min(v, 2) / VT) - 1); }
  function solve(E, R) { var a = -1, b = E + 0.001, fa = f(a) - (E - a) / R; for (var k = 0; k < 90; k++) { var m = (a + b) / 2, fm = f(m) - (E - m) / R; if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; }
  var EN = (document.documentElement.lang || 'fr').indexOf('en') === 0;
  var L = EN ? {
    title: 'CHARACTERISTIC, LOAD LINE AND TANGENT AT Q', lg: [['characteristic', '#1F4E79', ''], ['load line, slope −1/R', '#C55A11', ''], ['tangent at Q', '#C55A11', '6 5']],
    xs: ['view 0–12 V (all)', 'view 0.5–0.8 V (knee)'], ys: ['scale 0–12.5 mA', 'scale 0–125 mA'], off: 'Q off the chart: change the scale',
    pre: [['Course example', 'E_0 = 5 V, R = 1 kΩ'], ['Small R', 'E_0 = 5 V, R = 100 Ω'], ['Large E_0', 'E_0 = 12 V, R = 1 kΩ']]
  } : {
    title: 'CARACTÉRISTIQUE, DROITE DE CHARGE ET TANGENTE EN Q', lg: [['caractéristique', '#1F4E79', ''], ['droite de charge, pente −1/R', '#C55A11', ''], ['tangente en Q', '#C55A11', '6 5']],
    xs: ['vue 0–12 V (tout)', 'vue 0,5–0,8 V (coude)'], ys: ['échelle 0–12,5 mA', 'échelle 0–125 mA'], off: 'Q hors cadre : changez l’échelle',
    pre: [['Exemple du cours', 'E_0 = 5 V, R = 1 kΩ'], ['Petite résistance', 'E_0 = 5 V, R = 100 Ω'], ['Grande tension', 'E_0 = 12 V, R = 1 kΩ']]
  };
  var PRE = [{ v: { E0: 5, R: 1000 }, y: 0 }, { v: { E0: 5, R: 100 }, y: 1 }, { v: { E0: 12, R: 1000 }, y: 0 }];

  window.IX['x-point-q'] = function mount(root) {
    var K = window.IX._ea;
    var S = { E0: 5, R: 1000 }, xv = 0, yv = 0, fs = 11, A, anim, xb, yb, prev = null, cur = { E0: 5, R: 1000 }, lastT = 0, pq = null;
    function calc(E, R) { var vq = solve(E, R), iq = (E - vq) / R, rd = VT / (iq + IS); return { vq: vq, iq: iq, rd: rd, v0: vq - rd * iq }; }
    var st = K.stage(root, {
      presets: PRE.map(function (p, k) { return { label: L.pre[k][0], title: L.pre[k][1].replace(/_/g, ''),
        apply: function () { S.E0 = p.v.E0; S.R = p.v.R; yv = p.y; yb.set(yv); setTimeout(st.layout, 0); },
        is: function () { return S.E0 === p.v.E0 && S.R === p.v.R; } }; }),
      main: { title: L.title, legend: L.lg },
      onChange: function () { var t = Date.now(); if (t - lastT > 700) { prev = { E0: cur.E0, R: cur.R }; pq = calc(prev.E0, prev.R); } lastT = t; cur = { E0: S.E0, R: S.R }; anim.kick(); }
    });
    xb = K.cycle(st.main.tools, L.xs, function (i) { xv = i; st.layout(); }, 0);
    yb = K.cycle(st.main.tools, L.ys, function (i) { yv = i; st.layout(); }, 0);
    st.ctl.slider(st.strip, { key: 'E0', label: 'E_0', min: 1, max: 12, step: 0.1, get: function () { return S.E0; }, set: function (v) { S.E0 = v; }, fmt: function (v) { return K.num(v, 1) + ' V'; } });
    st.ctl.slider(st.strip, { key: 'R', label: 'R', min: 100, max: 5000, step: 50, get: function () { return S.R; }, set: function (v) { S.R = v; }, fmt: function (v) { return K.si(v, 'Ω', 3); } });
    st.layout = function () {
      fs = K.fsOf(st.main.area);
      var X = XV[xv], Y = YV[yv];
      A = K.fig(st.main.area, { x: X.x.slice(), y: [0, Y.m], xt: X.xt, yt: Y.yt, xl: 'v (V)', yl: 'i (mA)', xf: function (v) { return K.num(v, X.d); } }, fs);
      anim.kick(true); st.ctl.refresh();
    };
    function draw(D) {
      var q = calc(D.E0, D.R), X = XV[xv], Y = YV[yv], x0 = X.x[0], x1 = X.x[1], k, pts = [];
      A.draw();
      for (k = 0; k <= 400; k++) { var v = x0 + (Math.min(x1, 1) - x0) * k / 400; pts.push([v, f(v) * 1e3]); }
      A.path([[x0, (D.E0 - x0) / D.R * 1e3], [D.E0, 0]], { stroke: '#C55A11', 'stroke-width': 2.6 });
      var top = Y.m / 1e3;
      A.path([[q.v0, 0], [q.vq + (top - q.iq) * q.rd, top]], { stroke: '#C55A11', 'stroke-width': 1.8, 'stroke-dasharray': '6 5' });
      A.path(pts, { stroke: '#1F4E79', 'stroke-width': 2.8 });
      var i0 = (D.E0 - x0) / D.R * 1e3;
      if (D.E0 <= x1) K.tag(A, D.E0, 0, 'E_0', fs, { 'text-anchor': 'middle', dy: -fs * 0.8, fill: '#C55A11' });
      if (xv === 0 && i0 <= Y.m && i0 > Y.m * 0.08) K.tag(A, 0, i0, 'E_0 / R', fs, { dx: fs * 0.4, dy: fs * 1.5, fill: '#C55A11' });
      if (xv === 1 && q.v0 > x0) { A.dot(q.v0, 0, { r: fs * 0.35, fill: '#2E7D4F' }); K.tag(A, q.v0, 0, 'V_0', fs, { 'text-anchor': 'end', dx: -fs * 0.4, dy: -fs * 0.5, fill: '#2E7D4F' }); }
      if (q.iq * 1e3 > Y.m || q.vq > x1 || q.vq < x0) K.text(A.top, A.R - fs * 0.5, A.T + fs * 1.2, L.off, { 'text-anchor': 'end', 'font-size': fs, 'font-weight': 700, fill: '#A33A3A' });
      A.dot(q.vq, q.iq * 1e3, { r: fs * 0.6, fill: '#C55A11' });
      K.tag(A, q.vq, q.iq * 1e3, 'Q', fs * 1.2, { dx: fs * 0.8, dy: -fs * 0.6, fill: '#1B2733' });
      var tr = K.trend, p = pq;
      K.setHTML(st.eq, '<i>V</i><sub>Q</sub> = <b>' + K.num(q.vq, 3) + ' V</b>' + tr(q.vq, p && p.vq, 0.001) +
        ' · <i>I</i><sub>Q</sub> = (<i>E</i><sub>0</sub> − <i>V</i><sub>Q</sub>)/<i>R</i> = <b>' + K.si(q.iq, 'A', 3) + '</b>' + tr(q.iq, p && p.iq) +
        ' → <i>r</i><sub>d</sub> = <i>nV</i><sub>T</sub>/<i>I</i><sub>Q</sub> = <b>' + K.si(q.rd, 'Ω', 3) + '</b>' + tr(q.rd, p && p.rd) +
        ' → <i>V</i><sub>0</sub> = <i>V</i><sub>Q</sub> − <i>r</i><sub>d</sub><i>I</i><sub>Q</sub> = <b>' + K.num(q.v0, 3) + ' V</b>' + tr(q.v0, p && p.v0, 0.001));
      st.ctl.refresh();
    }
    anim = K.Anim(S, draw, 700);
    st.layout(); st.watch();
  };
})();
