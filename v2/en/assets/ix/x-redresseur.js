/* Chapitre 3, explorateur « Redressement et condensateur de filtrage » : modèle à seuil (V_0 = 0,7 V), source 50 Hz,
   simple alternance ; sortie sans C (v_e − V_0 quand positive) et avec C (charge à la crête, décharge dans R).
   Valeurs par défaut : exercice 2 du chapitre (V_m = 12 V, R = 1 kΩ, C = 100 µF, RC = 5T) ; ΔV ≈ (V_m − V_0)·T/(RC).
   Révision 2026-12 : axes fixes (la tension ne change plus d'échelle avec V_m), zoom fixe sur l'ondulation
   (v_s − (V_m − V_0)), plein écran, ligne d'équations. FR et EN. */
(function () {
  'use strict';
  window.IX = window.IX || {};
  var V0 = 0.7, F = 50, T = 1 / F, P = 4, N = 2400;
  var EN = (document.documentElement.lang || 'fr').indexOf('en') === 0;
  var L = EN ? { main: 'INPUT AND OUTPUT OVER FOUR PERIODS', side: 'ZOOM ON THE RIPPLE: v_s − (V_m − V_0)', lg: [['v_e', '#56657A', '5 4'], ['v_s without C', '#1F4E79', ''], ['v_s with C', '#C55A11', '']],
                 b: { ok: 'RC ≫ T: FORMULA VALID', mid: 'RC ≈ T: FORMULA ROUGH', out: 'RC < T: OUT OF RANGE' }, sim: 'simulated', avg: 'mean', form: 'formula', y: 'voltage (V)',
                 pre: [['Exercise 2', 'V_m = 12 V, R = 1 kΩ, C = 100 µF (RC = 5T)'], ['Large C', 'C = 1000 µF: tiny ripple'], ['Small C', 'C = 10 µF: RC = T/2']] }
               : { main: 'ENTRÉE ET SORTIE SUR QUATRE PÉRIODES', side: 'ZOOM SUR L’ONDULATION : v_s − (V_m − V_0)', lg: [['v_e', '#56657A', '5 4'], ['v_s sans C', '#1F4E79', ''], ['v_s avec C', '#C55A11', '']],
                 b: { ok: 'RC ≫ T : FORMULE VALABLE', mid: 'RC ≈ T : FORMULE APPROCHÉE', out: 'RC < T : HORS DOMAINE' }, sim: 'simulé', avg: 'moyenne', form: 'formule', y: 'tension (V)',
                 pre: [['Exercice 2', 'V_m = 12 V, R = 1 kΩ, C = 100 µF (RC = 5T)'], ['Grand C', 'C = 1000 µF : ondulation minime'], ['Petit C', 'C = 10 µF : RC = T/2']] };
  var PRE = [{ Vm: 12, R: 1000, C: 100e-6 }, { Vm: 12, R: 1000, C: 1000e-6 }, { Vm: 12, R: 1000, C: 10e-6 }];
  window.IX['x-redresseur'] = function mount(root) {
    var K = window.IX._ea;
    var S = { Vm: 12, R: 1000, C: 100e-6 }, fs = 11, A, Z, anim, prev = null, cur = null, lastT = 0, pr = null;
    function sim(Vm, R, C) {
      var RC = R * C, dt = P * T / N, k = Math.exp(-dt / RC), ve = [], v1 = [], v2 = [], vc = 0, n;
      for (n = 0; n <= N; n++) { var e = Vm * Math.sin(2 * Math.PI * F * n * dt); vc = Math.max(vc * k, e - V0, 0); ve.push(e); v1.push(Math.max(e - V0, 0)); v2.push(vc); }
      var mx = -1e9, mn = 1e9, s = 0, n0 = Math.round(N * (P - 1) / P);
      for (n = n0; n <= N; n++) { mx = Math.max(mx, v2[n]); mn = Math.min(mn, v2[n]); s += v2[n]; }
      return { ve: ve, v1: v1, v2: v2, dt: dt, RC: RC, dvs: mx - mn, dvf: (Vm - V0) * T / RC, moy: s / (N - n0 + 1) };
    }
    var st = K.stage(root, {
      presets: PRE.map(function (p, k) { return { label: L.pre[k][0], title: L.pre[k][1].replace(/_/g, ''), apply: function () { for (var x in p) S[x] = p[x]; },
        is: function () { for (var x in p) if (Math.abs(S[x] - p[x]) > 1e-12) return false; return true; } }; }),
      main: { title: L.main, badge: true, legend: L.lg },
      side: [{ title: L.side }],
      onChange: function () { var t = Date.now(); if (t - lastT > 700 && cur) { prev = cur; pr = sim(prev.Vm, prev.R, prev.C); } lastT = t; cur = { Vm: S.Vm, R: S.R, C: S.C }; anim.kick(); }
    });
    cur = { Vm: S.Vm, R: S.R, C: S.C };
    st.ctl.slider(st.strip, { key: 'Vm', label: 'V_m', min: 2, max: 20, step: 0.5, get: function () { return S.Vm; }, set: function (v) { S.Vm = v; }, fmt: function (v) { return K.num(v, 1) + ' V'; } });
    st.ctl.slider(st.strip, { key: 'R', label: 'R', min: 100, max: 10000, log: true, snap: function (v) { return Math.round(v / 10) * 10; }, get: function () { return S.R; }, set: function (v) { S.R = v; }, fmt: function (v) { return K.si(v, 'Ω', 3); } });
    st.ctl.slider(st.strip, { key: 'C', label: 'C', min: 1e-6, max: 1e-3, log: true, snap: function (v) { return +v.toPrecision(2); }, get: function () { return S.C; }, set: function (v) { S.C = v; }, fmt: function (v) { return K.si(v, 'F', 2); } });
    st.layout = function () {
      fs = K.fsOf(st.main.area);
      var xt = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4], xf = function (v) { return K.num(v, v % 1 ? 1 : 0); };
      A = K.fig(st.main.area, { x: [0, 4], y: [-21, 21], xt: xt, yt: [-20, -10, 0, 10, 20], xl: 't / T', yl: L.y, xf: xf }, fs);
      Z = K.fig(st.side[0].area, { x: [0, 4], y: [-6.5, 0.5], xt: [0, 1, 2, 3, 4], yt: [-6, -4, -2, 0], xl: 't / T', yl: 'Δv (V)', xf: xf }, fs);
      anim.kick(true); st.ctl.refresh();
    };
    function pts(arr, dt, off) { var p = []; for (var n = 0; n <= N; n += 3) p.push([n * dt / T, arr[n] - (off || 0)]); return p; }
    function draw(D) {
      var s = sim(D.Vm, D.R, D.C), rct = s.RC / T, crest = D.Vm - V0;
      A.draw();
      A.path([[0, crest], [4, crest]], { stroke: '#8A97A8', 'stroke-width': 1.2, 'stroke-dasharray': '2 3' });
      A.path(pts(s.ve, s.dt), { stroke: '#56657A', 'stroke-width': 1.6, 'stroke-dasharray': '5 4' });
      A.path(pts(s.v1, s.dt), { stroke: '#1F4E79', 'stroke-width': 2.4 });
      A.path(pts(s.v2, s.dt), { stroke: '#C55A11', 'stroke-width': 2.8 });
      K.tag(A, 4, crest, 'V_m − V_0', fs, { 'text-anchor': 'end', dx: -4, dy: -fs * 0.5, fill: '#56657A' });
      Z.draw();
      Z.path([[0, 0], [4, 0]], { stroke: '#8A97A8', 'stroke-width': 1.2, 'stroke-dasharray': '2 3' });
      if (rct >= 1) { Z.path([[0, -s.dvf], [4, -s.dvf]], { stroke: '#2E7D4F', 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }); K.tag(Z, 4, -s.dvf, (EN ? 'formula' : 'formule') + ' −ΔV', fs, { 'text-anchor': 'end', dx: -4, dy: fs * 1.2, fill: '#2E7D4F' }); }
      Z.path(pts(s.v2, s.dt, crest), { stroke: '#C55A11', 'stroke-width': 2.6 });
      var b = rct >= 3 ? 'ok' : rct >= 1 ? 'mid' : 'out';
      K.setHTML(st.main.badge, L.b[b]); st.main.badge.style.color = b === 'ok' ? '#2E7D4F' : b === 'mid' ? '#D9771A' : '#A33A3A';
      var tr = K.trend, p = pr;
      K.setHTML(st.eq, '<i>RC</i>/<i>T</i> = <b>' + K.num(rct, rct < 10 ? 2 : 1) + '</b>' + tr(rct, p && p.RC / T) +
        ' → Δ<i>V</i> ≈ (<i>V</i><sub>m</sub> − <i>V</i><sub>0</sub>)<i>T</i>/(<i>RC</i>) = <b>' + (rct < 1 ? '—' : K.si(s.dvf, 'V', 3)) + '</b>' +
        ' · ' + L.sim + ' <b>' + K.si(s.dvs, 'V', 3) + '</b>' + tr(s.dvs, p && p.dvs) + ' · ' + L.avg + ' <b>' + K.si(s.moy, 'V', 3) + '</b>' + tr(s.moy, p && p.moy));
      st.ctl.refresh();
    }
    anim = K.Anim(S, draw, 600);
    st.layout(); st.watch();
  };
})();
