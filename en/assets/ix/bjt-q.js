/* Chapitre 4 : montage générique du transistor npn (figure 4.7), du blocage à la saturation.
   Équations d'Ebers et Moll du cours (4.x) : i_C = I_S(e^{v_BE/V_T} − e^{v_BC/V_T}) − (I_S/β_R)(e^{v_BC/V_T} − 1),
   i_B = (I_S/β_F)(e^{v_BE/V_T} − 1) + (I_S/β_R)(e^{v_BC/V_T} − 1), avec l'effet Early (1 + v_CE/V_A) sur i_C ;
   droites de charge i_B = (V_BB − v_BE)/R_B (4.x) et i_C = (V_CC − v_CE)/R_C (4.x).
   Valeurs du cours : I_S = 1,2·10⁻¹⁴ A, β_F = 100, V_A = 100 V, V_T = 25,85 mV ; V_CC = 10 V, R_C = 1,25 kΩ, R_B = 50 kΩ.
   β_R n'est pas donné par le cours (« faible, sans importance ici ») : β_R = 0,12 est un choix pédagogique qui redonne
   le point E du tableau 4.3 (V_CE ≈ 0,23 V). Points A à E : V_BB = 0,5 / 2 / 3 / 4 / 5 V.
   Principes de la révision des interactifs (2026-12) : tout sur un écran (projecteur, téléphone en paysage), bouton plein
   écran, axes fixes (jamais de changement d'échelle en direct : les plages des curseurs sont choisies pour que tout reste
   dans le cadre), vue qualitative, état précédent en pâle avec une flèche, ▲/▼ sur les valeurs qui changent.
   Même fichier pour les pages française et anglaise (langue lue sur <html lang>). */
(function () {
  'use strict';
  window.IX = window.IX || {};
  var IS = 1.2e-14, BR = 0.12, VA = 100, VT = 0.02585;
  var REF = { VBB: 3, RB: 50000, RC: 1250, VCC: 10, BF: 100 };
  var BETAS = [50, 100, 300];
  // plages fixes : V_CC/R_C ≤ 12 mA et V_BB/R_B ≤ 200 µA, donc les deux droites restent toujours dans le cadre
  var X_OUT = 12.5, Y_OUT = 12.5, X_IN = 10, Y_IN = 210, X_TR = 10, XZ_IN = 1, YZ_IN = 100; // entrée : vue complète ou zoom sur le coude
  function ex(x) { return Math.exp(Math.min(x, 60)); }
  function iC(vbe, vce, bf) { var vbc = vbe - vce; return (IS * (ex(vbe / VT) - ex(vbc / VT)) - IS / BR * (ex(vbc / VT) - 1)) * (1 + Math.max(vce, 0) / VA); }
  function iB(vbe, vce, bf) { var vbc = vbe - vce; return IS / bf * (ex(vbe / VT) - 1) + IS / BR * (ex(vbc / VT) - 1); }
  function bis(f, a, b, n) { var fa = f(a); for (var k = 0; k < n; k++) { var m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; }
  function solve(VBB, RB, VCC, RC, BF) {
    function out(vbe) { return bis(function (vce) { return iC(vbe, vce, BF) - (VCC - vce) / RC; }, -0.5, VCC + 1, 50); }
    var vbe = bis(function (v) { return iB(v, out(v), BF) - (VBB - v) / RB; }, Math.min(0, VBB) - 0.1, Math.max(0.05, Math.min(VBB, 0.95)), 50);
    var vce = out(vbe);
    return { vbe: vbe, vce: vce, ib: iB(vbe, vce, BF), ic: (VCC - vce) / RC };
  }
  function region(q) { return q.ib < 0.5e-6 ? 'cut' : q.vce < 0.4 ? 'sat' : 'act'; }
  var FAM = {};
  function family(bf) { // courbes de sortie i_C(v_CE) à i_B fixé : i_C ≈ 2, 4, … 12 mA quel que soit β
    var key = Math.round(bf);
    if (FAM[key]) return FAM[key];
    var out = [];
    for (var k = 1; k <= 6; k++) {
      var ib = k * 2e-3 / bf, pts = [];
      for (var j = 0; j <= 90; j++) {
        var vce = X_OUT * Math.pow(j / 90, 1.7);
        var vbe = bis(function (v) { return iB(v, vce, bf) - ib; }, 0.3, 0.95, 40);
        pts.push([vce, iC(vbe, vce, bf) * 1e3]);
      }
      out.push({ ib: ib, pts: pts });
    }
    return (FAM[key] = out);
  }
  var EN = (document.documentElement.lang || 'fr').indexOf('en') === 0;
  var L = EN ? {
    tab: 'Table 4.3', cut: 'CUT-OFF', act: 'ACTIVE', sat: 'SATURATION', out: 'OUTPUT: i_C(v_CE) AND LOAD LINE',
    inp: 'INPUT: i_B(v_BE) AND INPUT LINE', tr: 'TRANSFER v_CE(V_BB)', swap: '⇄ Input / transfer', zin: '🔍 Knee 0–1 V', zout: '↔ Full 0–10 V', forced: 'forced β',
    hint: 'Turn your phone sideways, or use full screen, to see everything at once.',
    cap: 'Ebers–Moll equations with the Early effect (<i>I</i><sub>S</sub> = 1.2·10<sup>−14</sup> A, <i>V</i><sub>A</sub> = 100 V, β<sub>R</sub> = 0.12, a teaching choice that reproduces point E). Fixed axes; ▲/▼: change since the previous setting. The equation line rounds the values.',
    memo: { cut: ['Open switch', 'I_C = 0'], act: ['Resistance set by I_B', 'I_C ≈ β I_B'], sat: ['Closed switch', 'V_CE ≈ 0'] }, memoTag: 'memory aid · model: fig. 4.10',
    pre: { A: 'A<span class="ixe-long"> · cut-off</span>', B: 'B', C: 'C<span class="ixe-long"> · active</span>', D: 'D', E: 'E<span class="ixe-long"> · saturation</span>' }
  } : {
    tab: 'Tableau 4.3', cut: 'BLOQUÉ', act: 'ACTIF', sat: 'SATURÉ', out: 'SORTIE : i_C(v_CE) ET DROITE DE CHARGE',
    inp: 'ENTRÉE : i_B(v_BE) ET DROITE D’ENTRÉE', tr: 'TRANSFERT v_CE(V_BB)', swap: '⇄ Entrée / transfert', zin: '🔍 Coude 0–1 V', zout: '↔ Tout 0–10 V', forced: 'β forcé',
    hint: 'Tournez le téléphone, ou passez en plein écran, pour tout voir à la fois.',
    cap: 'Équations d’Ebers et Moll avec l’effet Early (<i>I</i><sub>S</sub> = 1,2·10<sup>−14</sup> A, <i>V</i><sub>A</sub> = 100 V, β<sub>R</sub> = 0,12, choix pédagogique qui redonne le point E). Axes fixes ; ▲/▼ : variation depuis le réglage précédent. La ligne d’équations arrondit les valeurs.',
    memo: { cut: ['Interrupteur ouvert', 'I_C = 0'], act: ['Résistance réglée par I_B', 'I_C ≈ β I_B'], sat: ['Interrupteur fermé', 'V_CE ≈ 0'] }, memoTag: 'image mémo · modèle : fig. 4.10',
    pre: { A: 'A<span class="ixe-long"> · blocage</span>', B: 'B', C: 'C<span class="ixe-long"> · actif</span>', D: 'D', E: 'E<span class="ixe-long"> · saturation</span>' }
  };
  var COL = { cut: '#6B6B6B', act: '#1F4E9A', sat: '#D9771A' };
  /* image mémo (volontairement simplifiée) : interrupteur ouvert, résistance réglable, interrupteur fermé, entre C et E */
  function memoIcon(reg, col) {
    var g = '<svg viewBox="0 0 64 104" aria-hidden="true" fill="none" stroke="' + col + '" stroke-width="4" stroke-linecap="round">' +
      '<circle cx="32" cy="9" r="5" fill="#fff"/><circle cx="32" cy="95" r="5" fill="#fff"/>' +
      '<text x="44" y="14" font-size="14" font-weight="700" fill="' + col + '" stroke="none">C</text><text x="44" y="100" font-size="14" font-weight="700" fill="' + col + '" stroke="none">E</text>';
    if (reg === 'act') g += '<path d="M32 14V30M32 74V90"/><rect x="22" y="30" width="20" height="44" rx="2" fill="#fff"/>' +
      '<path d="M10 82L52 22"/><path d="M52 22L40 27M52 22L49 35" />';
    else if (reg === 'sat') g += '<path d="M32 14V30M32 74V90"/><circle cx="32" cy="30" r="3.5" fill="' + col + '"/><circle cx="32" cy="74" r="3.5" fill="' + col + '"/><path d="M32 74L32 30" stroke-width="5"/>';
    else g += '<path d="M32 14V30M32 74V90"/><circle cx="32" cy="30" r="3.5" fill="#fff"/><circle cx="32" cy="74" r="3.5" fill="' + col + '"/><path d="M32 74L54 38" stroke-width="5"/>';
    return g + '</svg>';
  }


  window.IX['bjt-q'] = function mount(root) {
    var K = window.IX._ea; K.css();
    var S = {}, k; for (k in REF) S[k] = REF[k];
    var P = [['A', 0.5], ['B', 2], ['C', 3], ['D', 4], ['E', 5]];
    var ctl, anim, box, badge, pop, popReg = null, popT = 0, aOut, aIn, aTr, Aout, Ain, Atr, eq, side;
    var ghost = null, cur = copy(S), lastT = 0, gq = null, trCache = {}, fs = 11, zoom = false;
    function copy(o) { var r = {}; for (var x in o) r[x] = o[x]; return r; }
    function isRef(o, but) { for (var x in REF) if (x !== but && Math.abs(o[x] - REF[x]) > 1e-9) return false; return true; }
    function changed() {
      var t = Date.now();
      if (t - lastT > 700) { ghost = copy(cur); gq = solve(ghost.VBB, ghost.RB, ghost.VCC, ghost.RC, ghost.BF); }
      lastT = t; cur = copy(S); anim.kick();
    }
    function transfer(D) {
      var key = [Math.round(D.RB), Math.round(D.RC), D.VCC.toFixed(3), Math.round(D.BF)].join('|');
      if (trCache[key]) return trCache[key];
      var pts = []; for (var j = 0; j <= 50; j++) { var v = X_TR * j / 50; pts.push([v, solve(v, D.RB, D.VCC, D.RC, D.BF).vce]); }
      var n = 0; for (var kk in trCache) n++; if (n > 40) trCache = {};
      return (trCache[key] = pts);
    }
    function build() {
      root.innerHTML = '';
      box = K.el('div', { cls: 'ixe ixe-stage' }, root);
      ctl = K.Controls(changed);
      var top = K.el('div', { cls: 'ixe-top' }, box);
      K.el('span', { cls: 'ixe-tag' }, top, L.tab);
      var pre = K.el('div', { cls: 'ixe-pre' }, top);
      P.forEach(function (p) {
        ctl.button(pre, { label: L.pre[p[0]], title: 'V_BB = ' + K.num(p[1]) + ' V',
          apply: function () { for (var x in REF) S[x] = REF[x]; S.VBB = p[1]; },
          is: function () { return Math.abs(S.VBB - p[1]) < 1e-9 && isRef(S, 'VBB'); } });
      });
      var bt = K.el('div', { cls: 'ixe-pre' }, top);
      K.el('span', { cls: 'ixe-tag ixe-nc' }, bt, 'β');
      BETAS.forEach(function (b) {
        ctl.button(bt, { label: String(b), title: b === 100 ? (EN ? 'course value' : 'valeur du cours') : b === 50 ? 'β min' : 'β max',
          apply: function () { S.BF = b; }, is: function () { return S.BF === b; } });
      });
      K.el('span', { cls: 'ixe-sp' }, top);
      var sw = K.el('button', { type: 'button', cls: 'ixe-b ixe-swap' }, top, L.swap);
      sw.addEventListener('click', function () { side.classList.toggle('ixe-swapped'); layout(); });
      K.fullscreen(box, top, layout);
      var pO = K.el('div', { cls: 'ixe-panel ixe-main' }, box);
      var hO = K.el('div', { cls: 'ixe-ph ixe-phb' }, pO); K.el('span', {}, hO, K.lab(L.out)); badge = K.el('span', { cls: 'ixe-badge' }, hO);
      aOut = K.area(pO);
      pop = K.el('div', { cls: 'ixe-pop mini', role: 'status' }, aOut);
      pop.addEventListener('click', function () { showPop(popReg, true); });
      side = K.el('div', { cls: 'ixe-side' }, box);
      var pI = K.el('div', { cls: 'ixe-panel ixe-alt' }, side);
      var hI = K.el('div', { cls: 'ixe-ph ixe-phb' }, pI); K.el('span', {}, hI, K.lab(L.inp));
      var zb = K.el('button', { type: 'button', cls: 'ixe-b' }, hI, L.zin);
      zb.addEventListener('click', function () { zoom = !zoom; zb.textContent = zoom ? L.zout : L.zin; zb.classList.toggle('on', zoom); layout(); });
      aIn = K.area(pI);
      var pT = K.el('div', { cls: 'ixe-panel ixe-opt' }, side);
      K.el('div', { cls: 'ixe-ph' }, pT, K.lab(L.tr));
      aTr = K.area(pT);
      eq = K.el('div', { cls: 'ixe-eq' }, box);
      var c = K.el('div', { cls: 'ixe-strip ixe-ctl' }, box);
      ctl.slider(c, { key: 'VBB', label: 'V_BB', min: 0, max: 10, step: 0.05, get: function () { return S.VBB; }, set: function (v) { S.VBB = v; }, fmt: function (v) { return K.num(v, 2) + ' V'; } });
      ctl.slider(c, { key: 'RB', label: 'R_B', min: 50000, max: 250000, log: true, snap: function (v) { return Math.round(v / 1000) * 1000; }, get: function () { return S.RB; }, set: function (v) { S.RB = v; }, fmt: function (v) { return K.si(v, 'Ω', 3); } });
      ctl.slider(c, { key: 'VCC', label: 'V_CC', min: 4, max: 12, step: 0.5, get: function () { return S.VCC; }, set: function (v) { S.VCC = v; }, fmt: function (v) { return K.num(v, 1) + ' V'; } });
      ctl.slider(c, { key: 'RC', label: 'R_C', min: 1000, max: 5000, step: 50, get: function () { return S.RC; }, set: function (v) { S.RC = v; }, fmt: function (v) { return K.si(v, 'Ω', 3); } });
      K.el('p', { cls: 'ixe-hint' }, box, L.hint);
      K.el('p', { cls: 'ixe-cap' }, root, L.cap);
      anim = K.Anim(S, draw, 900);
      layout();
      K.watch(box, layout);
    }
    function mk(a, o) {
      [].slice.call(a.querySelectorAll('svg.ixe-fig')).forEach(function (n) { n.remove(); });
      var z = K.sizeOf(a);
      var svg = K.sv('svg', { viewBox: '0 0 ' + z.W + ' ' + z.H, 'class': 'ixe-fig', role: 'img' }); a.insertBefore(svg, a.firstChild);
      o.W = z.W; o.H = z.H; o.fs = fs; o.l = Math.round(fs * 3.4); o.b = Math.round(fs * 3.5); o.t = Math.round(fs * 2.2); o.ylOut = true; o.r = Math.round(fs * 1.2);
      return K.axes(svg, o);
    }
    function layout() {
      var z = K.sizeOf(aOut);
      fs = Math.max(10, Math.min(18, Math.round(Math.min(z.W, z.H * 1.5) / 34)));
      Aout = mk(aOut, { x: [0, X_OUT], y: [0, Y_OUT], xt: [0, 2, 4, 6, 8, 10, 12], yt: [0, 2, 4, 6, 8, 10, 12], xl: 'v_CE (V)', yl: 'i_C (mA)' });
      Ain = aIn.offsetParent ? mk(aIn, zoom ? { x: [0, XZ_IN], y: [0, YZ_IN], xt: [0, 0.2, 0.4, 0.6, 0.8, 1], yt: [0, 25, 50, 75, 100], xl: 'v_BE (V)', yl: 'i_B (µA)' }
                                            : { x: [0, X_IN], y: [0, Y_IN], xt: [0, 2, 4, 6, 8, 10], yt: [0, 50, 100, 150, 200], xl: 'v_BE (V)', yl: 'i_B (µA)' }) : null;
      Atr = aTr.offsetParent ? mk(aTr, { x: [0, X_TR], y: [0, Y_OUT], xt: [0, 2, 4, 6, 8, 10], yt: [0, 4, 8, 12], xl: 'V_BB (V)', yl: 'v_CE (V)' }) : null;
      anim.kick(true); ctl.refresh();
    }
    function showPop(reg, big) {
      var col = COL[reg], m = L.memo[reg];
      pop.style.color = col;
      pop.innerHTML = memoIcon(reg, col) + '<div><div class="t">' + K.lab(m[0]) + '</div><div class="s">' + K.lab(m[1]) + '</div><div class="m">' + L.memoTag + '</div></div>';
      if (Aout) { pop.style.setProperty('--r', (Aout.o.W - Aout.R) + 'px'); pop.style.setProperty('--t', Aout.T + 'px'); }
      clearTimeout(popT);
      if (!big) { pop.classList.add('mini'); pop.classList.remove('in'); return; }
      pop.classList.remove('mini'); pop.classList.remove('in'); void pop.offsetWidth; pop.classList.add('in');
      popT = setTimeout(function () { pop.classList.add('mini'); pop.classList.remove('in'); }, 2200);
    }
    function arrow(A, x0, y0, x1, y1, col) {
      var X0 = A.X(x0), Y0 = A.Y(y0), X1 = A.X(x1), Y1 = A.Y(y1), d = Math.hypot(X1 - X0, Y1 - Y0);
      if (d < 14) return;
      var ux = (X1 - X0) / d, uy = (Y1 - Y0) / d, r = fs * 0.6, h = fs * 0.75;
      var xe = X1 - ux * r, ye = Y1 - uy * r;
      K.sv('line', { x1: X0 + ux * r * 0.7, y1: Y0 + uy * r * 0.7, x2: xe - ux * h * 0.6, y2: ye - uy * h * 0.6, stroke: col, 'stroke-width': 1.6, 'stroke-dasharray': '4 3', opacity: 0.8 }, A.top);
      K.sv('path', { d: 'M' + xe + ' ' + ye + 'L' + (xe - ux * h - uy * h * 0.5) + ' ' + (ye - uy * h + ux * h * 0.5) + 'L' + (xe - ux * h + uy * h * 0.5) + ' ' + (ye - uy * h - ux * h * 0.5) + 'Z', fill: col, opacity: 0.85 }, A.top);
    }
    function ghostDot(A, x, y) { A.dot(x, y, { r: fs * 0.5, fill: '#c9d3df', stroke: '#fff', 'stroke-width': 1.5 }); }
    function tag(A, x, y, t, attrs) { return K.text(A.top, A.X(x), A.Y(y), t, Object.assign({ 'font-size': fs, fill: '#5a6a80', 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 3 }, attrs || {})); }
    function draw(D) {
      var q = solve(D.VBB, D.RB, D.VCC, D.RC, D.BF), reg = region(q), col = COL[reg];
      var G = null; // état précédent non dessiné (retiré à la demande) ; il sert seulement aux ▲/▼
      /* ---- sortie ---- */
      var A = Aout; A.draw();
      K.sv('rect', { x: A.X(0), y: A.Y(Y_OUT), width: A.X(0.4) - A.X(0), height: A.Y(0) - A.Y(Y_OUT), fill: '#FDF3E7' }, A.c);
      K.sv('rect', { x: A.X(0), y: A.Y(0.25), width: A.X(X_OUT) - A.X(0), height: A.Y(0) - A.Y(0.25), fill: '#eceff3' }, A.c);
      family(D.BF).forEach(function (c) {
        A.path(c.pts, { stroke: '#a9bdd8', 'stroke-width': 1.2 });
        var e = c.pts[c.pts.length - 1];
        if (e[1] < Y_OUT - 0.4) tag(A, e[0], e[1], K.si(c.ib, 'A', 2), { 'text-anchor': 'end', dx: -3, dy: -4, 'font-size': fs * 0.8, fill: '#7d93b3' });
      });
      if (q.ib > 0.2e-6) {
        var cu = [];
        for (var j = 0; j <= 90; j++) {
          var vce = X_OUT * Math.pow(j / 90, 1.7);
          var vb = bis(function (v) { return iB(v, vce, D.BF) - q.ib; }, 0.3, 0.95, 40);
          cu.push([vce, iC(vb, vce, D.BF) * 1e3]);
        }
        A.path(cu, { stroke: K.C.accent, 'stroke-width': 1.8, opacity: 0.75 });
      }
      if (G && (Math.abs(G.VCC - D.VCC) > 1e-6 || Math.abs(G.RC - D.RC) > 1e-6))
        A.path([[0, G.VCC / G.RC * 1e3], [G.VCC, 0]], { stroke: '#c9d3df', 'stroke-width': 2.2, 'stroke-dasharray': '6 4' });
      var i0 = D.VCC / D.RC * 1e3, vSat = 0.4, vCut = D.VCC - 0.25e-3 * D.RC;
      A.path([[0, i0], [vSat, (D.VCC - vSat) / D.RC * 1e3]], { stroke: COL.sat, 'stroke-width': 3.2 });
      A.path([[vSat, (D.VCC - vSat) / D.RC * 1e3], [vCut, 0.25]], { stroke: COL.act, 'stroke-width': 3.2 });
      A.path([[vCut, 0.25], [D.VCC, 0]], { stroke: COL.cut, 'stroke-width': 3.2 });
      tag(A, D.VCC, 0, 'V_CC', { dx: fs * 0.5, dy: -fs * 0.9, fill: '#b0472a', 'font-weight': 700 });
      tag(A, 0, i0, 'V_CC / R_C', { dx: A.X(0.7) - A.X(0), dy: fs * 1.5, fill: '#b0472a', 'font-weight': 700 });
      if (G) { ghostDot(A, gq.vce, gq.ic * 1e3); arrow(A, gq.vce, gq.ic * 1e3, q.vce, q.ic * 1e3, col); }
      A.dot(q.vce, q.ic * 1e3, { r: fs * 0.62, fill: col });
      tag(A, q.vce, q.ic * 1e3, 'Q', reg === 'cut' ? { 'text-anchor': 'end', dx: -fs * 0.8, dy: -fs * 0.7, 'font-weight': 700, fill: col, 'font-size': fs * 1.2 } : { dx: fs * 0.8, dy: -fs * 0.7, 'font-weight': 700, fill: col, 'font-size': fs * 1.2 });
      var bh = L[reg] + (reg === 'sat' ? '<small>' + L.forced + ' = ' + K.num(q.ic / q.ib, 0) + ' &lt; β = ' + Math.round(D.BF) + '</small>' : '');
      if (badge._h !== bh) { badge.innerHTML = bh; badge._h = bh; } badge.style.color = col;
      if (reg !== popReg) { var first = popReg === null; popReg = reg; showPop(reg, !first); }
      else if (pop.classList.contains('mini')) { pop.style.setProperty('--r', (A.o.W - A.R) + 'px'); pop.style.setProperty('--t', A.T + 'px'); }
      /* ---- entrée ---- */
      if (Ain) {
        A = Ain; A.draw();
        var pts = []; for (j = 0; j <= 200; j++) { var v = 0.95 * j / 200; pts.push([v, iB(v, Math.max(q.vce, 0), D.BF) * 1e6]); }
        A.path(pts, { stroke: K.C.navy, 'stroke-width': 2.4 });
        if (G && (Math.abs(G.VBB - D.VBB) > 1e-6 || Math.abs(G.RB - D.RB) > 1e-6))
          A.path([[0, G.VBB / G.RB * 1e6], [G.VBB, 0]], { stroke: '#c9d3df', 'stroke-width': 2, 'stroke-dasharray': '6 4' });
        A.path([[0, D.VBB / D.RB * 1e6], [D.VBB, 0]], { stroke: '#b0472a', 'stroke-width': 2.4 });
        var xr = zoom ? XZ_IN : X_IN, yr = zoom ? YZ_IN : Y_IN, i0b = D.VBB / D.RB * 1e6;
        if (D.VBB <= xr && (zoom || D.VBB > 0.8)) tag(A, D.VBB, 0, 'V_BB', { 'text-anchor': 'end', dx: -fs * 0.7, dy: -fs * 0.6, fill: '#b0472a', 'font-weight': 700 });
        if (i0b <= yr && i0b > yr * 0.12) tag(A, 0, i0b, 'V_BB / R_B', { dx: A.X(xr * 0.12) - A.X(0), dy: -fs * 0.9, fill: '#b0472a', 'font-weight': 700 });
        if (G) { ghostDot(A, gq.vbe, gq.ib * 1e6); arrow(A, gq.vbe, gq.ib * 1e6, q.vbe, q.ib * 1e6, col); }
        A.dot(q.vbe, q.ib * 1e6, { r: fs * 0.55, fill: col });
      }
      /* ---- transfert ---- */
      if (Atr) {
        A = Atr; A.draw();
        if (G && !(Math.abs(G.RB - D.RB) < 1e-6 && Math.abs(G.RC - D.RC) < 1e-6 && Math.abs(G.VCC - D.VCC) < 1e-6 && Math.abs(G.BF - D.BF) < 1e-6))
          A.path(transfer(G), { stroke: '#c9d3df', 'stroke-width': 2, 'stroke-dasharray': '6 4' });
        A.path(transfer(D), { stroke: K.C.navy, 'stroke-width': 2.4 });
        if (isRef(D, 'VBB')) P.forEach(function (p) {
          var s = solve(p[1], REF.RB, REF.VCC, REF.RC, REF.BF);
          A.dot(p[1], s.vce, { r: fs * 0.3, fill: '#7d9cc4', stroke: 'none' });
          if (Math.abs(p[1] - D.VBB) > 0.15) tag(A, p[1], s.vce, p[0], { dx: 4, dy: p[0] === 'A' ? fs * 1.3 : -fs * 0.4, 'font-size': fs * 0.85, fill: '#5a7aa6', 'font-weight': 700 });
        });
        if (G) { ghostDot(A, G.VBB, gq.vce); arrow(A, G.VBB, gq.vce, D.VBB, q.vce, col); }
        A.dot(D.VBB, q.vce, { r: fs * 0.55, fill: col });
      }
      equations(D, q, reg);
      ctl.refresh();
    }
    function I(s, sub) { return '<i>' + s + '</i><sub>' + sub + '</sub>'; }
    function V(x) { return K.num(x, Math.abs(x) < 1 ? 2 : 1) + ' V'; }
    function equations(D, q, reg) {
      var g = gq, tr = K.trend, h;
      var ib = q.ib, ic = reg === 'act' ? D.BF * ib : q.ic, vce = reg === 'act' ? D.VCC - D.RC * ic : q.vce;
      var gib = g ? g.ib : null, gic = g ? (region(g) === 'act' ? ghost.BF * g.ib : g.ic) : null, gvce = g ? (region(g) === 'act' ? ghost.VCC - ghost.RC * gic : g.vce) : null;
      if (reg === 'cut') {
        h = I('V', 'BB') + ' = ' + V(D.VBB) + ' : ' + I('V', 'BE') + ' < 0,6 V → ' + I('I', 'B') + ' ≈ 0 → ' + I('I', 'C') + ' ≈ 0 → ' +
            I('V', 'CE') + ' = ' + I('V', 'CC') + ' = <b>' + V(D.VCC) + '</b>';
        if (EN) h = h.replace('0,6', '0.6');
      } else {
        h = I('I', 'B') + ' = (' + I('V', 'BB') + ' − ' + I('V', 'BE') + ')/' + I('R', 'B') + ' = (' + K.num(D.VBB, 1) + ' − ' + K.num(q.vbe, 2) + ')/' + K.si(D.RB, 'Ω', 3) +
            ' = <b>' + K.si(ib, 'A', 2) + '</b>' + tr(ib, gib) + ' → ';
        if (reg === 'act')
          h += I('I', 'C') + ' = β' + I('I', 'B') + ' = ' + Math.round(D.BF) + ' × ' + K.si(ib, 'A', 2) + ' = <b>' + K.si(ic, 'A', 2) + '</b>' + tr(ic, gic) + ' → ' +
               I('V', 'CE') + ' = ' + I('V', 'CC') + ' − ' + I('R', 'C') + I('I', '').replace('<sub></sub>', '') + '<sub>C</sub> = <b>' + V(vce) + '</b>' + tr(vce, gvce, 0.05);
        else
          h += '<s>' + I('I', 'C') + ' = β' + I('I', 'B') + '</s> ' + I('I', 'C') + ' ≈ (' + I('V', 'CC') + ' − ' + I('V', 'CE,sat') + ')/' + I('R', 'C') + ' = <b>' + K.si(ic, 'A', 2) + '</b>' + tr(ic, gic) +
               ' → ' + I('V', 'CE') + ' ≈ <b>' + V(vce) + '</b>' + tr(vce, gvce, 0.05);
      }
      if (eq._h !== h) { eq.innerHTML = h; eq._h = h; }
    }
    build();
  };
})();
