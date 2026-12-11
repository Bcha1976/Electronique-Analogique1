/* Chapitre 2, explorateur « Le RC face au signal carré » : entrée carrée ±U et u_C superposées sur trois périodes,
   régime établi (crête ±U·tanh(T/4τ)) ; option : démarrage depuis u_C(0) = 0 (transitoire puis permanent).
   Cas de la figure 2.4 : T = 20τ, 4τ, τ. Révision 2026-12 : plein écran, axes fixes, ligne d'équations. FR et EN. */
(function () {
  'use strict';
  window.IX = window.IX || {};
  var EN = (document.documentElement.lang || 'fr').indexOf('en') === 0;
  var L = EN ? { title: 'SQUARE INPUT AND CAPACITOR VOLTAGE, 3 PERIODS', lg: [['u_e (square input)', '#1B2733', '6 5'], ['u_C, steady state', '#1F4E79', ''], ['u_C from u_C(0) = 0', '#C55A11', '']],
                 tr: 'Start from u_C(0) = 0 (transient)', st: { lf: 'FOLLOWS', mid: 'ROUNDS OFF', hf: 'INTEGRATES' }, pk: 'peak' }
               : { title: 'ENTRÉE CARRÉE ET TENSION DU CONDENSATEUR, 3 PÉRIODES', lg: [['u_e (entrée carrée)', '#1B2733', '6 5'], ['u_C, régime établi', '#1F4E79', ''], ['u_C depuis u_C(0) = 0', '#C55A11', '']],
                 tr: 'Démarrage à u_C(0) = 0 (transitoire)', st: { lf: 'SUIT', mid: 'ARRONDIT', hf: 'INTÈGRE' }, pk: 'crête' };
  var COL = { lf: '#2E7D4F', mid: '#D9771A', hf: '#1F4E9A' };
  var PRE = [['T = 20τ', 0.05], ['T = 4τ', 0.25], ['T = τ', 1]];
  window.IX['x-rc-carre'] = function mount(root) {
    var K = window.IX._ea;
    var S = { r: 0.05 }, trans = { on: false }, fs = 11, A, anim, prev = null, cur = 0.05, lastT = 0;
    var st = K.stage(root, {
      tab: EN ? 'Figure 2.4' : 'Figure 2.4',
      presets: PRE.map(function (p) { return { label: p[0], apply: function () { S.r = p[1]; }, is: function () { return Math.abs(S.r - p[1]) < 1e-6; } }; }),
      main: { title: L.title, badge: true, legend: L.lg },
      onChange: function () { var t = Date.now(); if (t - lastT > 700) prev = cur; lastT = t; cur = S.r; anim.kick(); }
    });
    st.ctl.slider(st.strip, { key: 'r', label: 'τ/T', min: 0.01, max: 2, log: true, snap: function (v) { return Math.round(v * 1000) / 1000; }, get: function () { return S.r; }, set: function (v) { S.r = v; }, fmt: function (v) { return K.num(v, 3); } });
    st.ctl.check(st.strip, { key: 'tr', label: K.lab(L.tr), get: function () { return trans.on; }, set: function (v) { trans.on = v; } });
    st.layout = function () {
      fs = K.fsOf(st.main.area);
      A = K.fig(st.main.area, { x: [0, 3], y: [-1.25, 1.25], xt: [0, 0.5, 1, 1.5, 2, 2.5, 3], yt: [-1, -0.5, 0, 0.5, 1], xl: 't / T', yl: 'u / U', yf: function (v) { return K.num(v, v % 1 ? 1 : 0); }, xf: function (v) { return K.num(v, v % 1 ? 1 : 0); } }, fs);
      anim.kick(true); st.ctl.refresh();
    };
    function curve(r, fromZero) {
      var a = Math.exp(-1 / (2 * r)), V0 = (1 - a) / (1 + a), pts = [], N = 900, prevHalf = 0, uStart = fromZero ? 0 : -V0;
      for (var i = 0; i <= N; i++) {
        var t = i / N * 3, half = Math.min(5, Math.floor(t * 2)), inp = half % 2 === 0 ? 1 : -1;
        if (half !== prevHalf) { var pin = prevHalf % 2 === 0 ? 1 : -1; uStart = pin + (uStart - pin) * a; prevHalf = half; }
        pts.push([t, inp + (uStart - inp) * Math.exp(-(t - half / 2) / r)]);
      }
      return pts;
    }
    function draw(D) {
      var r = D.r, Tt = 1 / r, reg = Tt >= 12 ? 'lf' : Tt >= 3 ? 'mid' : 'hf', pk = Math.tanh(Tt / 4), k;
      A.draw();
      var sq = []; for (k = 0; k < 3; k++) sq.push([k, -1], [k, 1], [k + 0.5, 1], [k + 0.5, -1], [k + 1, -1]);
      A.path(sq, { stroke: '#1B2733', 'stroke-width': 1.8, 'stroke-dasharray': '6 5' });
      A.path([[0, pk], [3, pk]], { stroke: '#D9771A', 'stroke-width': 1.2, 'stroke-dasharray': '2 3' });
      A.path([[0, -pk], [3, -pk]], { stroke: '#D9771A', 'stroke-width': 1.2, 'stroke-dasharray': '2 3' });
      if (trans.on) A.path(curve(r, true), { stroke: '#C55A11', 'stroke-width': 2.4 });
      A.path(curve(r, false), { stroke: '#1F4E79', 'stroke-width': 3 });
      K.tag(A, 3, pk, '±U tanh(T/4τ)', fs, { 'text-anchor': 'end', dx: -4, dy: -fs * 0.5, fill: '#D9771A' });
      K.setHTML(st.main.badge, L.st[reg]); st.main.badge.style.color = COL[reg];
      var tr = K.trend, pT = prev ? 1 / prev : null;
      K.setHTML(st.eq, '<i>T</i>/τ = <b>' + K.num(Tt, Tt < 2 ? 2 : 1) + '</b>' + tr(Tt, pT) +
        ' → ' + L.pk + ' <i>u</i><sub>C</sub> = <i>U</i> tanh(<i>T</i>/4τ) = <b>± ' + K.num(pk, 3) + ' <i>U</i></b>' + tr(pk, pT ? Math.tanh(pT / 4) : null, 0.005) +
        ' · <i>f</i>/<i>f</i><sub>c</sub> = 2πτ/<i>T</i> = <b>' + K.num(2 * Math.PI * r, 2) + '</b>');
      st.ctl.refresh();
    }
    anim = K.Anim(S, draw, 700);
    st.layout(); st.watch();
  };
})();
