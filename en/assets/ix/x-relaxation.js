/* Chapitre 2, explorateur « La période selon k » : oscillateur à relaxation, sortie ±V_sat, seuils ±kV_sat,
   k = R_1/(R_1 + R_2) ; période T = 2RC ln((1 + k)/(1 − k)) (départ u_C = 0, sortie +V_sat).
   Révision 2026-12 : plein écran, axes fixes, période marquée sur la figure, ligne d'équations. FR et EN. */
(function () {
  'use strict';
  window.IX = window.IX || {};
  var EN = (document.documentElement.lang || 'fr').indexOf('en') === 0;
  var L = EN ? { title: 'RELAXATION OSCILLATOR: OUTPUT AND CAPACITOR', lg: [['output u_s', '#1B2733', ''], ['capacitor u_C', '#1F4E79', ''], ['thresholds ±k V_sat', '#C55A11', '5 5']], th: 'thresholds' }
               : { title: 'OSCILLATEUR À RELAXATION : SORTIE ET CONDENSATEUR', lg: [['sortie u_s', '#1B2733', ''], ['condensateur u_C', '#1F4E79', ''], ['seuils ±k V_sat', '#C55A11', '5 5']], th: 'seuils' };
  var PRE = [0.2, 0.5, 0.8];
  window.IX['x-relaxation'] = function mount(root) {
    var K = window.IX._ea;
    var S = { k: 0.5 }, fs = 11, A, anim, prev = null, cur = 0.5, lastT = 0;
    var st = K.stage(root, {
      presets: PRE.map(function (k) { return { label: 'k = ' + K.num(k, 1), apply: function () { S.k = k; }, is: function () { return Math.abs(S.k - k) < 1e-6; } }; }),
      main: { title: L.title, legend: L.lg },
      onChange: function () { var t = Date.now(); if (t - lastT > 700) prev = cur; lastT = t; cur = S.k; anim.kick(); }
    });
    st.ctl.slider(st.strip, { key: 'k', label: 'k = R_1/(R_1 + R_2)', min: 0.05, max: 0.95, step: 0.01, get: function () { return S.k; }, set: function (v) { S.k = v; }, fmt: function (v) { return K.num(v, 2); } });
    st.layout = function () {
      fs = K.fsOf(st.main.area);
      A = K.fig(st.main.area, { x: [0, 8], y: [-1.3, 1.3], xt: [0, 1, 2, 3, 4, 5, 6, 7, 8], yt: [-1, -0.5, 0, 0.5, 1], xl: 't / RC', yl: 'u / V_sat', yf: function (v) { return K.num(v, v % 1 ? 1 : 0); } }, fs);
      anim.kick(true); st.ctl.refresh();
    };
    function draw(D) {
      var k = D.k, Tp = 2 * Math.log((1 + k) / (1 - k));
      var uc = 0, us = 1, t = 0, dt = 8 / 3000, pc = [[0, 0]], ps = [[0, 1]], sw = [];
      while (t < 8) {
        t += dt; uc = us + (uc - us) * Math.exp(-dt);
        if (us > 0 && uc >= k) { us = -1; ps.push([t, 1], [t, -1]); sw.push(t); }
        else if (us < 0 && uc <= -k) { us = 1; ps.push([t, -1], [t, 1]); sw.push(t); }
        pc.push([t, uc]);
      }
      ps.push([8, us]);
      A.draw();
      A.path([[0, k], [8, k]], { stroke: '#C55A11', 'stroke-width': 1.4, 'stroke-dasharray': '5 5' });
      A.path([[0, -k], [8, -k]], { stroke: '#C55A11', 'stroke-width': 1.4, 'stroke-dasharray': '5 5' });
      A.path(ps, { stroke: '#1B2733', 'stroke-width': 2 });
      A.path(pc, { stroke: '#1F4E79', 'stroke-width': 3 });
      K.tag(A, 8, k, '+k V_sat', fs, { 'text-anchor': 'end', dx: -4, dy: -fs * 0.5, fill: '#C55A11' });
      K.tag(A, 8, -k, '−k V_sat', fs, { 'text-anchor': 'end', dx: -4, dy: fs * 1.2, fill: '#C55A11' });
      if (sw.length >= 3) { // une période complète, entre deux basculements de même sens
        var a = sw[1], b = sw[3] != null ? sw[3] : sw[1] + Tp, y = -1.18, X0 = A.X(a), X1 = A.X(Math.min(b, 8)), Y = A.Y(y), h = fs * 0.5;
        K.sv('path', { d: 'M' + X0 + ' ' + (Y - h) + 'V' + (Y + h) + 'M' + X1 + ' ' + (Y - h) + 'V' + (Y + h) + 'M' + X0 + ' ' + Y + 'H' + X1 +
          'M' + (X0 + h) + ' ' + (Y - h * 0.7) + 'L' + X0 + ' ' + Y + 'L' + (X0 + h) + ' ' + (Y + h * 0.7) + 'M' + (X1 - h) + ' ' + (Y - h * 0.7) + 'L' + X1 + ' ' + Y + 'L' + (X1 - h) + ' ' + (Y + h * 0.7),
          stroke: '#2E7D4F', 'stroke-width': 2, fill: 'none' }, A.top);
        K.tag(A, (a + Math.min(b, 8)) / 2, y, 'T', fs * 1.2, { 'text-anchor': 'middle', dy: -fs * 0.5, fill: '#2E7D4F' });
      }
      var tr = K.trend, pT = prev != null ? 2 * Math.log((1 + prev) / (1 - prev)) : null;
      K.setHTML(st.eq, L.th + ' ±<i>k V</i><sub>sat</sub> = <b>± ' + K.num(k, 2) + ' <i>V</i><sub>sat</sub></b> → <i>T</i> = 2<i>RC</i> ln((1 + <i>k</i>)/(1 − <i>k</i>)) = <b>' + K.num(Tp, 3) + ' <i>RC</i></b>' + tr(Tp, pT));
      st.ctl.refresh();
    }
    anim = K.Anim(S, draw, 700);
    st.layout(); st.watch();
  };
})();
