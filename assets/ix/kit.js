/* Électronique Analogique 1 : outils communs des interactifs (même contrat que le site « Semiconductor Devices Physics »).
   window.IX._ea : axes et tracés SVG, curseurs synchronisés (plusieurs copies d'un même réglage, chacune
   sous la figure qu'elle commande), boutons de préréglage, animation lente vers l'état demandé,
   nombres à la française (virgule décimale, préfixes SI). Chargé avant les modules. */
(function () {
  'use strict';
  window.IX = window.IX || {};
  if (window.IX._ea) return;
  var NS = 'http://www.w3.org/2000/svg';
  var C = { navy: '#1F3A5F', accent: '#D9771A', ink: '#1d2430', grey: '#6B6B6B', line: '#dde3ea', green: '#2E7D4F',
            blue: '#1F4E9A', red: '#A33A3A', violet: '#6a4c93', pale: '#c9d3df' };
  var CSS = [
    '.ixe{font:14px/1.4 "DejaVu Sans","Segoe UI",system-ui,sans-serif;color:#1d2430}',
    '.ixe *{box-sizing:border-box}',
    '.ixe-top{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:0 0 10px}',
    '.ixe-tag{font-size:11px;font-weight:700;letter-spacing:.06em;color:#6B6B6B;text-transform:uppercase;white-space:nowrap}',
    '.ixe-pre{display:flex;flex-wrap:wrap;gap:5px}',
    '.ixe button.ixe-b{font:600 12.5px/1.2 inherit;font-family:inherit;padding:6px 10px;border:1px solid #c6d2e0;border-radius:6px;background:#fff;color:#1F3A5F;cursor:pointer;white-space:nowrap}',
    '.ixe button.ixe-b:hover{border-color:#1F3A5F}',
    '.ixe button.ixe-b.on{background:#1F3A5F;color:#fff;border-color:#1F3A5F}',
    '.ixe button.ixe-b.play{border-color:#D9771A;color:#D9771A}',
    '.ixe button.ixe-b.play.on{background:#D9771A;color:#fff}',
    '.ixe-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:14px}',
    '.ixe-panel{background:#fff;border:1px solid #dde3ea;border-radius:6px;min-width:0;display:flex;flex-direction:column}',
    '.ixe-ph{font:700 12.5px/1.3 inherit;letter-spacing:.04em;color:#1F3A5F;padding:8px 12px 0}',
    '.ixe-panel svg.ixe-fig{display:block;width:100%;height:auto}',
    '.ixe-strip{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;padding:7px 10px;background:#f6f8fb;border-top:1px solid #dde3ea;border-radius:0 0 6px 6px;margin-top:auto}',
    '.ixe-sl{display:flex;align-items:center;gap:7px;flex:1 1 190px;min-width:0}',
    '.ixe-sl>span.l{white-space:nowrap}',
    '.ixe-sl>input{flex:1 1 80px;min-width:60px;width:auto;accent-color:#D9771A;margin:0}',
    '.ixe-sl>b{font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap;min-width:4.8em;text-align:right;color:#1F3A5F}',
    '.ixe-ck{display:inline-flex;align-items:center;gap:5px;white-space:nowrap;font-size:13px}',
    '.ixe-ck input{accent-color:#D9771A;margin:0}',
    '.ixe-read{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}',
    '.ixe-v{display:flex;flex-direction:column;background:#fff;border:1px solid #dde3ea;border-radius:6px;padding:5px 10px;flex:1 1 120px;min-width:0}',
    '.ixe-v span{font-size:12px;color:#6B6B6B}',
    '.ixe-v b{font-size:15px;color:#1F3A5F;font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.ixe-v.warn b{color:#A33A3A}',
    '.ixe-note{margin:8px 0 0;padding:7px 12px;border-left:3px solid #D9771A;background:#FDF3E7;font-size:13.5px;min-height:2.2em}',
    '.ixe-cap{margin:6px 0 0;font-size:12.5px;color:#6B6B6B}',
    '.ixe i{font-style:italic}.ixe sub,.ixe sup{font-size:.72em;line-height:0}',
    '.ixe table.ixe-t{border-collapse:collapse;width:100%;font-size:13px;font-variant-numeric:tabular-nums}',
    '.ixe table.ixe-t th,.ixe table.ixe-t td{padding:4px 6px;border-bottom:1px solid #eef1f5;text-align:right;white-space:nowrap}',
    '.ixe table.ixe-t th:first-child,.ixe table.ixe-t td:first-child{text-align:left}',
    '.ixe table.ixe-t th{font-size:11.5px;color:#6B6B6B;font-weight:700}',
    '.ixe .ixe-tw{overflow-x:auto;padding:4px 10px 8px}',
    '.ixe svg text{font-family:"DejaVu Sans","Segoe UI",system-ui,sans-serif}',
    /* scène : tout l'interactif sur un écran (projecteur, téléphone en paysage), plein écran */
    '.ixe-stage{display:grid;gap:8px;grid-template-columns:minmax(0,3fr) minmax(0,2fr);grid-template-rows:auto minmax(0,1fr) auto auto;grid-template-areas:"top top" "main side" "eq eq" "ctl ctl";height:clamp(440px,calc(100vh - 150px),760px);background:#fff}',
    '.ixe-stage>.ixe-top{grid-area:top;margin:0}',
    '.ixe-stage.ixe-solo{grid-template-columns:minmax(0,1fr);grid-template-areas:"top" "main" "eq" "ctl"}',
    '.ixe-stage .ixe-top>.ixe-pre:empty,.ixe-ph .ixe-pre:empty{display:none}',
    '.ixe-stage>.ixe-main{grid-area:main;min-height:0}',
    '.ixe-stage>.ixe-side{grid-area:side;min-height:0;display:flex;flex-direction:column;gap:8px}',
    '.ixe-stage>.ixe-side>.ixe-panel{flex:1 1 0;min-height:0}',
    '.ixe-stage .ixe-panel{overflow:hidden}',
    '.ixe-stage .ixe-area{flex:1 1 auto;min-height:0;position:relative}',
    '.ixe-stage .ixe-area>svg{position:absolute;inset:0;width:100%;height:100%;display:block}',
    '.ixe-stage>.ixe-eq{grid-area:eq}',
    '.ixe-stage>.ixe-ctl{grid-area:ctl;margin:0;border:1px solid #dde3ea;border-radius:6px}',
    '.ixe-eq{font-size:15px;line-height:1.5;padding:5px 10px;background:#f6f8fb;border:1px solid #dde3ea;border-radius:6px;overflow-x:auto;white-space:nowrap;font-variant-numeric:tabular-nums}',
    '.ixe-eq s{color:#A33A3A;text-decoration-thickness:2px}',
    '.ixe-up{color:#2E7D4F;font-size:.8em}.ixe-dn{color:#A33A3A;font-size:.8em}',
    '.ixe-sp{flex:1 1 auto}',
    '.ixe-phb{display:flex;align-items:baseline;gap:4px 10px;flex-wrap:wrap}',
    '.ixe-badge{margin-left:auto;font-weight:700;letter-spacing:.04em;font-size:1.15em}',
    '.ixe-badge small{font-weight:600;letter-spacing:0;font-size:.8em;margin-left:6px}',
    '.ixe-tag.ixe-nc{text-transform:none;font-size:13px}',
    '.ixe-phb>.ixe-b{margin-left:auto;padding:2px 8px;font-size:12px}',
    '.ixe-ph.ixe-stepcap{text-transform:none;letter-spacing:0;font-size:14px;color:#1F3A5F;font-weight:400;line-height:1.35}',
    '.ixe-full .ixe-ph.ixe-stepcap{font-size:clamp(13px,2vh,19px)}',
    /* barres de comparaison (une ligne par modèle, cliquable) */
    '.ixe-bars{display:flex;flex-direction:column;gap:6px;padding:8px 10px 2px;flex:1 1 auto;min-height:0;justify-content:space-around;overflow:auto}',
    '.ixe-bar{display:grid;grid-template-columns:auto 1fr;grid-template-areas:"ic nm" "tr tr" "vl vl";gap:2px 8px;align-items:center;text-align:left;background:#fff;border:1px solid #dde3ea;border-radius:8px;padding:5px 8px;cursor:pointer;font:inherit;color:inherit}',
    '.ixe-bar .ic{grid-area:ic;line-height:0}.ixe-bar .nm{grid-area:nm;font-weight:700;font-size:13px}',
    '.ixe-bar .tr{grid-area:tr;height:10px;background:#eef1f5;border-radius:5px;overflow:hidden}.ixe-bar .fl{display:block;height:100%;border-radius:5px;transition:width .3s}',
    '.ixe-bar .vl{grid-area:vl;font-size:13px;font-variant-numeric:tabular-nums}.ixe-bar .vl small{color:#6B6B6B;margin-left:6px}.ixe-bar .vl small.bad{color:#A33A3A;font-weight:700}',
    '.ixe-bar.off{opacity:.35}',
    '.ixe-tip{margin:2px 10px;font-size:11px;color:#8a94a6}',
    '.ixe-verdict{margin:4px 10px 8px;font-size:13px;line-height:1.4;color:#1d2430;border-left:3px solid #1F3A5F;padding-left:8px}',
    '@media (min-width:900px){.ixe-bar{grid-template-columns:auto auto 1fr;grid-template-areas:"ic nm vl" "tr tr tr"}.ixe-bar .vl{text-align:right}}',
    '.ixe-lg{display:inline-flex;flex-wrap:wrap;gap:2px 12px;font-weight:400;letter-spacing:0;font-size:12px;color:#1d2430}',
    '.ixe-lg>span{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}',
    /* image mémo : surgit au centre quand l'état change, puis se range dans un coin (cliquer la rappelle) */
    '.ixe-pop{position:absolute;z-index:3;display:flex;align-items:center;gap:8px;background:#fff;border:2px solid currentColor;border-radius:10px;box-shadow:0 4px 16px rgba(20,40,70,.22);padding:6px 10px;right:calc(var(--r,14px) + 6px);top:calc(var(--t,24px) + 6px);transform-origin:top right;transition:padding .3s,gap .3s;cursor:pointer;pointer-events:auto;max-width:60%}',
    '.ixe-pop svg{width:clamp(30px,5.5vh,52px);height:auto;flex:none}',
    '.ixe-pop .t{font-weight:800;font-size:clamp(13px,2vh,18px);line-height:1.15}',
    '.ixe-pop .s{font-weight:600;font-size:clamp(12px,1.7vh,15px);color:#1d2430;margin-top:1px}',
    '.ixe-pop .m{font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:#6B6B6B;margin-top:2px}',
    '.ixe-pop.mini{padding:3px 4px;gap:0;box-shadow:0 2px 6px rgba(20,40,70,.15)}',
    '.ixe-pop.mini svg{width:clamp(22px,4vh,36px)}',
    '.ixe-pop.mini>div{display:none}',
    '.ixe-pop.in{animation:ixe-pop .45s cubic-bezier(.3,1.5,.5,1)}',
    '@keyframes ixe-pop{0%{transform:scale(.3);opacity:0}100%{transform:scale(1);opacity:1}}',
    '@media (prefers-reduced-motion:reduce){.ixe-pop,.ixe-pop.in{transition:none;animation:none}}',
    '.ixe button.ixe-fs{border-color:#1F3A5F;font-weight:700}',
    '.ixe-hint{display:none}',
    '.ixe button.ixe-swap{display:none}',
    /* plein écran (API ou repli sur iPhone : la scène couvre la page) */
    '.ixe-full{position:fixed;inset:0;z-index:9999;background:#fff;padding:8px;height:100vh;height:100dvh;margin:0}',
    '.ixe-full:fullscreen{padding:8px}',
    '.ixe-full.ixe-stage{height:100vh;height:100dvh;font-size:16px}',
    '.ixe-full .ixe-eq{font-size:clamp(14px,1.9vh,22px)}',
    '.ixe-full .ixe-sl{font-size:clamp(13px,1.8vh,20px)}',
    'body.ixe-lock{overflow:hidden}',
    /* téléphone en portrait : on empile, et on invite à tourner le téléphone */
    '@media (max-width:640px) and (orientation:portrait){.ixe-stage{height:auto;grid-template-columns:minmax(0,1fr);grid-template-rows:repeat(6,max-content);align-content:start;grid-template-areas:"top" "main" "side" "eq" "ctl" "hint"}.ixe-stage>.ixe-main,.ixe-stage>.ixe-side{min-height:auto}.ixe-stage>.ixe-hint{grid-area:hint}.ixe-pop{max-width:52%}.ixe-pop .m{display:none}.ixe-stage>.ixe-main{height:72vw}.ixe-stage>.ixe-side>.ixe-panel{flex:none;height:60vw}.ixe-full.ixe-stage{overflow:auto}.ixe-hint{display:block;font-size:12.5px;color:#6B6B6B}.ixe-eq{white-space:normal}}',
    /* téléphone en paysage : écran bas, on serre */
    '@media (max-height:500px) and (orientation:landscape){.ixe-full.ixe-stage{padding:4px;gap:4px}.ixe-full .ixe-ph{padding:3px 8px 0;font-size:11px}.ixe-full .ixe-strip{padding:3px 8px}.ixe-full .ixe-eq{padding:2px 8px}.ixe-full button.ixe-b{padding:3px 7px}.ixe-full .ixe-side>.ixe-panel.ixe-opt{display:none}.ixe-full .ixe-side.ixe-swapped>.ixe-panel.ixe-opt{display:flex}.ixe-full .ixe-side.ixe-swapped>.ixe-panel.ixe-alt{display:none}.ixe-full button.ixe-swap{display:inline-block}.ixe-full .ixe-long,.ixe-full .ixe-top>.ixe-tag{display:none}.ixe-full .ixe-tip,.ixe-full .ixe-verdict,.ixe-full .ixe-ph>.ixe-lg{display:none}.ixe-full .ixe-ph.ixe-stepcap{font-size:11px}.ixe-full .ixe-bars{gap:3px;padding:4px 6px}.ixe-full .ixe-bar{padding:2px 6px;gap:1px 6px;grid-template-columns:1fr auto;grid-template-areas:"nm vl" "tr tr"}.ixe-full .ixe-bar .ic{display:none}.ixe-full .ixe-bar .nm,.ixe-full .ixe-bar .vl{font-size:11.5px}.ixe-full .ixe-bar .tr{height:7px}.ixe-full .ixe-eq{font-size:13px}}',
    '@media (max-width:520px){.ixe-strip{padding:6px 7px}.ixe-sl{flex-basis:100%}.ixe button.ixe-b{padding:5px 8px;font-size:12px}.ixe-v{flex-basis:45%}}'
  ].join('\n');
  function css() {
    if (document.getElementById('ix-ea-css')) return;
    var s = document.createElement('style'); s.id = 'ix-ea-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, attrs, parent, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (k === 'cls') e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (html != null) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  }
  function sv(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  /* nombres à la française */
  var EN = (document.documentElement.lang || 'fr').indexOf('en') === 0;
  function num(x, d) {
    if (!isFinite(x)) return '∞';
    var s = (d == null ? x.toString() : x.toFixed(d));
    s = s.replace('-', '−');
    if (!EN) s = s.replace('.', ',');
    return s;
  }
  function dec(step) { for (var d = 0; d < 7; d++) { var a = step * Math.pow(10, d); if (Math.abs(a - Math.round(a)) < 1e-6 * Math.max(1, a)) return d; } return 6; }
  function sig(x, n) { // n chiffres significatifs
    if (x === 0 || !isFinite(x)) return num(x, 0);
    var e = Math.floor(Math.log10(Math.abs(x))), d = Math.max(0, n - 1 - e);
    return num(x, Math.min(d, 6));
  }
  var PRE = [[1e12, 'T'], [1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p'], [1e-15, 'f']];
  function si(x, unit, n) {
    n = n || 3;
    if (!isFinite(x)) return '∞ ' + unit;
    if (x === 0) return '0 ' + unit;
    var a = Math.abs(x);
    for (var k = 0; k < PRE.length; k++) if (a >= PRE[k][0] * 0.9995 || k === PRE.length - 1) {
      return sig(x / PRE[k][0], n) + ' ' + PRE[k][1] + unit;
    }
  }
  /* étiquette : « V_Q » -> V italique, Q en indice ; « i_B (µA) » */
  function lab(t) {
    return t.replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/([A-Za-zα-ωΔδτφ])_\{([^}]*)\}/g, '<i>$1</i><sub>$2</sub>')
      .replace(/([A-Za-zα-ωΔδτφ])_([A-Za-z0-9]+)/g, '<i>$1</i><sub>$2</sub>');
  }
  function svgText(parent, x, y, t, attrs) {
    var e = sv('text', Object.assign({ x: x, y: y, 'font-size': 12, fill: C.ink }, attrs || {}), parent);
    // indices : X_Y -> tspan décalé
    var parts = t.split(/([A-Za-zα-ωΔδτφ]_\{[^}]*\}|[A-Za-zα-ωΔδτφ]_[A-Za-z0-9]+)/);
    parts.forEach(function (p) {
      if (!p) return;
      var m = p.match(/^([A-Za-zα-ωΔδτφ])_\{?([^}]*)\}?$/);
      if (m) {
        sv('tspan', { 'font-style': 'italic' }, e).textContent = m[1];
        sv('tspan', { 'baseline-shift': 'sub', 'font-size': '75%' }, e).textContent = m[2];
        sv('tspan', { dx: 0 }, e).textContent = '';
      } else sv('tspan', {}, e).textContent = p;
    });
    return e;
  }

  /* axes : o = {W,H, l,t,r,b (marges), x:[a,b], y:[a,b], xlog, xt:[...], yt:[...], xl, yl, xf, yf} */
  function axes(svg, o) {
    var g = sv('g', {}, svg);
    var L = o.l || 48, T = o.t || 14, R = o.W - (o.r || 14), B = o.H - (o.b || 38);
    var ax = { g: g, L: L, T: T, R: R, B: B, o: o };
    ax.set = function (x, y) {
      if (x) o.x = x; if (y) o.y = y;
      var lx = o.xlog ? function (v) { return Math.log10(v); } : function (v) { return v; };
      var x0 = lx(o.x[0]), x1 = lx(o.x[1]);
      ax.X = function (v) { return L + (lx(v) - x0) / (x1 - x0) * (R - L); };
      ax.Y = function (v) { return B - (v - o.y[0]) / (o.y[1] - o.y[0]) * (B - T); };
      ax.draw();
    };
    ax.draw = function () {
      while (g.firstChild) g.removeChild(g.firstChild);
      var grid = sv('g', { stroke: '#eef1f5', 'stroke-width': 1 }, g);
      (o.xt || []).forEach(function (v) { if (v < Math.min(o.x[0], o.x[1]) || v > Math.max(o.x[0], o.x[1])) return; sv('line', { x1: ax.X(v), x2: ax.X(v), y1: T, y2: B }, grid); });
      (o.yt || []).forEach(function (v) { if (v < o.y[0] || v > o.y[1]) return; sv('line', { x1: L, x2: R, y1: ax.Y(v), y2: ax.Y(v) }, grid); });
      sv('rect', { x: L, y: T, width: R - L, height: B - T, fill: 'none', stroke: '#b9c4d2' }, g);
      if (o.y[0] < 0 && o.y[1] > 0) sv('line', { x1: L, x2: R, y1: ax.Y(0), y2: ax.Y(0), stroke: '#9aa7b8', 'stroke-width': 1 }, g);
      var fs = o.fs || 11, tk = sv('g', { 'font-size': fs, fill: C.grey }, g);
      (o.xt || []).forEach(function (v) {
        if (v < Math.min(o.x[0], o.x[1]) || v > Math.max(o.x[0], o.x[1])) return;
        var t = sv('text', { x: ax.X(v), y: B + fs * 1.3, 'text-anchor': 'middle' }, tk); t.textContent = o.xf ? o.xf(v) : num(v);
      });
      (o.yt || []).forEach(function (v) {
        if (v < o.y[0] || v > o.y[1]) return;
        var t = sv('text', { x: L - 5, y: ax.Y(v) + fs * 0.36, 'text-anchor': 'end' }, tk); t.textContent = o.yf ? o.yf(v) : num(v);
      });
      ax.c = sv('g', { 'clip-path': 'url(#' + ax.cid + ')' }, g);
      ax.top = sv('g', {}, g);
      // titres d'axes au-dessus des courbes (jamais masqués par un tracé)
      if (o.xl) svgText(ax.top, R, B + fs * 2.7, o.xl, { 'text-anchor': 'end', 'font-size': fs + 1, fill: C.ink });
      if (o.yl && o.ylOut) svgText(ax.top, L - fs * 0.3, T - fs * 0.55, o.yl, { 'font-size': fs + 1, fill: C.ink });
      else if (o.yl) svgText(ax.top, L + 4, T + fs + 1, o.yl, { 'font-size': fs + 1, fill: C.ink, 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 3 });
    };
    ax.cid = 'ixe-clip-' + Math.random().toString(36).slice(2);
    var cp = sv('clipPath', { id: ax.cid }, sv('defs', {}, svg));
    ax.clipRect = sv('rect', { x: L, y: T, width: R - L, height: B - T }, cp);
    ax.path = function (pts, attrs, parent) {
      var d = '', k;
      for (k = 0; k < pts.length; k++) {
        var p = pts[k];
        if (p == null || !isFinite(p[1])) { continue; }
        var X = ax.X(p[0]), Y = Math.max(-1e4, Math.min(1e4, ax.Y(p[1])));
        d += (d && pts[k - 1] != null ? 'L' : 'M') + X.toFixed(1) + ' ' + Y.toFixed(1);
      }
      return sv('path', Object.assign({ d: d, fill: 'none', stroke: C.navy, 'stroke-width': 2, 'stroke-linejoin': 'round' }, attrs || {}), parent || ax.c);
    };
    ax.dot = function (x, y, attrs, parent) {
      return sv('circle', Object.assign({ cx: ax.X(x), cy: ax.Y(y), r: 5.5, fill: C.accent, stroke: '#fff', 'stroke-width': 2 }, attrs || {}), parent || ax.top);
    };
    ax.text = function (x, y, t, attrs, parent) { return svgText(parent || ax.top, ax.X(x), ax.Y(y), t, attrs); };
    ax.set();
    return ax;
  }
  function figure(panel, W, H, title) {
    if (title) el('div', { cls: 'ixe-ph' }, panel, lab(title));
    return sv('svg', { viewBox: '0 0 ' + W + ' ' + H, 'class': 'ixe-fig', role: 'img' }, panel);
  }

  /* réglages synchronisés : model = {get(key), set(key,v), on()} ; chaque curseur créé pour une clé suit les autres */
  function Controls(onChange) {
    var inputs = {}, buttons = [];
    var self = {
      slider: function (parent, o) {
        // o = {key, label, min, max, step, get, set, fmt, log}
        var w = el('label', { cls: 'ixe-sl' }, parent);
        if (o.title) w.title = o.title;
        el('span', { cls: 'l' }, w, lab(o.label));
        var i = el('input', { type: 'range', min: o.log ? Math.log10(o.min) : o.min, max: o.log ? Math.log10(o.max) : o.max, step: o.log ? 0.001 : o.step, 'aria-label': o.aria || o.label.replace(/_/g, '') }, w);
        var b = el('b', {}, w);
        var rec = { o: o, i: i, b: b };
        (inputs[o.key] = inputs[o.key] || []).push(rec);
        i.addEventListener('input', function () {
          var v = o.log ? Math.pow(10, +i.value) : +i.value;
          if (o.snap) v = o.snap(v);
          o.set(v); onChange(o.key); self.refresh();
        });
        self.refresh();
        return w;
      },
      check: function (parent, o) {
        var w = el('label', { cls: 'ixe-ck' }, parent);
        var i = el('input', { type: 'checkbox' }, w); el('span', {}, w, o.label);
        i.checked = o.get();
        i.addEventListener('change', function () { o.set(i.checked); onChange(o.key); self.refresh(); });
        (inputs['ck:' + o.key] = inputs['ck:' + o.key] || []).push({ ck: true, o: o, i: i });
        return w;
      },
      button: function (parent, o) {
        var b = el('button', { type: 'button', cls: 'ixe-b' + (o.cls ? ' ' + o.cls : '') }, parent, o.label);
        if (o.title) b.title = o.title;
        b.addEventListener('click', function () { o.apply(); onChange(o.key || 'preset'); self.refresh(); });
        buttons.push({ b: b, o: o });
        return b;
      },
      refresh: function () {
        Object.keys(inputs).forEach(function (k) {
          inputs[k].forEach(function (r) {
            if (r.ck) { r.i.checked = r.o.get(); return; }
            var v = r.o.get(), iv = r.o.log ? Math.log10(v) : v;
            if (document.activeElement !== r.i || Math.abs(+r.i.value - iv) > 1e-9) r.i.value = iv;
            var t = r.o.fmt ? r.o.fmt(v) : num(v);
            if (r.b._t !== t) { r.b.innerHTML = t; r.b._t = t; }
          });
        });
        buttons.forEach(function (x) { if (x.o.is) x.b.classList.toggle('on', !!x.o.is()); });
      }
    };
    return self;
  }

  /* animation lente : D (affiché) rejoint S (demandé) en ~ms ; draw(D) à chaque image */
  function Anim(S, draw, ms) {
    var D = {}, k; for (k in S) D[k] = S[k];
    var raf = 0, last = 0, tau = (ms || 900) / 4;
    function step(t) {
      var dt = last ? Math.min(64, t - last) : 16; last = t;
      var a = 1 - Math.exp(-dt / tau), moving = false;
      for (var key in S) {
        if (typeof S[key] !== 'number') { D[key] = S[key]; continue; }
        var d = S[key] - D[key];
        var sc = Math.abs(S[key]) + Math.abs(D[key]) + 1e-12;
        if (Math.abs(d) <= 1e-4 * sc) D[key] = S[key]; else { D[key] += d * a; moving = true; }
      }
      draw(D);
      raf = moving ? requestAnimationFrame(step) : 0;
      if (!moving) last = 0;
    }
    return {
      D: D,
      kick: function (instant) {
        if (instant || reduce) { for (var key in S) D[key] = S[key]; if (raf) cancelAnimationFrame(raf); raf = 0; draw(D); return; }
        if (!raf) raf = requestAnimationFrame(step);
      }
    };
  }
  /* horloge pour les signaux qui défilent (lecture / pause) */
  function Clock(onTick) {
    var on = !reduce, raf = 0, last = 0, self;
    function f(t) { var dt = last ? Math.min(64, t - last) / 1000 : 0; last = t; onTick(dt); raf = on ? requestAnimationFrame(f) : 0; }
    self = {
      get on() { return on; },
      play: function () { if (!on) { on = true; last = 0; raf = requestAnimationFrame(f); } },
      pause: function () { on = false; if (raf) cancelAnimationFrame(raf); raf = 0; last = 0; },
      toggle: function () { if (on) self.pause(); else self.play(); },
      start: function (root) {
        if (on) raf = requestAnimationFrame(f);
        // arrêt quand l'interactif quitte la page (montage sur une autre page)
        var obs = setInterval(function () { if (!root.isConnected) { self.pause(); clearInterval(obs); } }, 2000);
      }
    };
    return self;
  }
  function onResize(root, fn) {
    var t = 0, w = root.clientWidth;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { if (root.clientWidth !== w) { w = root.clientWidth; fn(); } }, 150); });
  }
  function readouts(parent, defs) {
    var box = el('div', { cls: 'ixe-read' }, parent), out = {};
    defs.forEach(function (d) {
      var v = el('div', { cls: 'ixe-v' }, box);
      el('span', {}, v, lab(d[1]));
      out[d[0]] = { b: el('b', {}, v), v: v };
    });
    out.set = function (k, t, warn) { var r = out[k]; if (r.b._t !== t) { r.b.innerHTML = t; r.b._t = t; } r.v.classList.toggle('warn', !!warn); };
    return out;
  }
  function bisect(f, a, b, n) {
    var fa = f(a);
    for (var k = 0; k < (n || 80); k++) {
      var m = (a + b) / 2, fm = f(m);
      if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m;
    }
    return (a + b) / 2;
  }

  /* Plein écran : bouton ⛶. API Fullscreen quand elle existe (PC, Android, iPad) ; sinon (iPhone) la scène
     couvre toute la page. onChange() est appelé après chaque bascule pour redessiner à la nouvelle taille. */
  function fullscreen(box, parent, onChange) {
    var T = EN ? ['⛶<span class="ixe-long"> Full screen</span>', '✕<span class="ixe-long"> Exit full screen</span>'] : ['⛶<span class="ixe-long"> Plein écran</span>', '✕<span class="ixe-long"> Quitter le plein écran</span>'];
    var b = el('button', { type: 'button', cls: 'ixe-b ixe-fs', title: EN ? 'Full screen' : 'Plein écran' }, parent, T[0]);
    var fake = false;
    function api() { return document.fullscreenElement || document.webkitFullscreenElement; }
    function sync() {
      var on = api() === box || fake;
      box.classList.toggle('ixe-full', on);
      document.body.classList.toggle('ixe-lock', on);
      b.innerHTML = on ? T[1] : T[0];
      setTimeout(onChange, 60);
    }
    b.addEventListener('click', function () {
      if (api() === box) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
      if (fake) { fake = false; sync(); return; }
      var req = box.requestFullscreen || box.webkitRequestFullscreen;
      if (req) {
        var r = req.call(box);
        if (r && r.then) r.then(function () { try { var o = screen.orientation; if (o && o.lock) o.lock('landscape').catch(function () {}); } catch (e) {} }, function () { fake = true; sync(); });
      } else { fake = true; sync(); }
    });
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
    document.addEventListener('keydown', function (e) { if (fake && e.key === 'Escape') { fake = false; sync(); } });
    return b;
  }
  /* Taille d'une zone de tracé : la figure SVG prend exactement la place de la zone (pas de changement d'échelle des axes). */
  function area(panel) { return el('div', { cls: 'ixe-area' }, panel); }
  function sizeOf(a) { return { W: Math.max(200, Math.round(a.clientWidth)), H: Math.max(120, Math.round(a.clientHeight)) }; }
  /* Suivi de la taille : fn() quand la scène change vraiment de taille (fenêtre, plein écran, rotation). */
  function watch(box, fn) {
    var w = 0, h = 0, t = 0;
    function chk() { var W = box.clientWidth, H = box.clientHeight; if (Math.abs(W - w) > 2 || Math.abs(H - h) > 2) { w = W; h = H; fn(); } }
    if (window.ResizeObserver) new ResizeObserver(function () { clearTimeout(t); t = setTimeout(chk, 80); }).observe(box);
    else window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(chk, 120); });
    w = box.clientWidth; h = box.clientHeight;
  }
  /* ▲ / ▼ : sens de variation d'une grandeur depuis l'état précédent */
  function trend(now, before, tol) {
    if (before == null || !isFinite(before) || !isFinite(now)) return '';
    var d = now - before, s = tol != null ? tol : 0.02 * Math.max(Math.abs(now), Math.abs(before), 1e-30);
    return d > s ? ' <span class="ixe-up">▲</span>' : d < -s ? ' <span class="ixe-dn">▼</span>' : '';
  }

  /* Figure à axes fixes qui remplit sa zone (a) : remplace la figure précédente, garde le reste (bulles, etc.). */
  function fsOf(a) { var z = sizeOf(a); return Math.max(10, Math.min(18, Math.round(Math.min(z.W, z.H * 1.5) / 34))); }
  function fig(a, o, fs) {
    [].slice.call(a.querySelectorAll('svg.ixe-fig')).forEach(function (n) { n.remove(); });
    var z = sizeOf(a), svg = sv('svg', { viewBox: '0 0 ' + z.W + ' ' + z.H, 'class': 'ixe-fig', role: 'img' });
    a.insertBefore(svg, a.firstChild);
    o.W = z.W; o.H = z.H; o.fs = fs; o.l = o.l || Math.round(fs * 3.6); o.b = Math.round(fs * 3.5); o.t = Math.round(fs * 2.2); o.r = o.r || Math.round(fs * 1.2); o.ylOut = true;
    return axes(svg, o);
  }
  /* étiquette lisible sur une figure (halo blanc) */
  function tag(A, x, y, t, fs, attrs) { var a = { 'font-size': fs, 'font-weight': 700, 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 3 }; for (var k in attrs || {}) a[k] = attrs[k]; return svgText(A.top, A.X(x), A.Y(y), t, a); }
  /* bouton à états (échelles fixes au choix) : labels[i], onChange(i) */
  function cycle(parent, labels, onChange, start) {
    var i = start || 0, b = el('button', { type: 'button', cls: 'ixe-b' }, parent, labels[i]);
    b.addEventListener('click', function () { i = (i + 1) % labels.length; b.textContent = labels[i]; onChange(i); });
    return { el: b, set: function (j) { i = j; b.textContent = labels[i]; }, get: function () { return i; } };
  }

  /* Légende HTML (dans l'en-tête d'un panneau) : items = [[texte, couleur, tirets], …] */
  function legend(parent, items) {
    var d = el('span', { cls: 'ixe-lg' }, parent);
    d.innerHTML = items.map(function (it) { return '<span><svg width="22" height="8"><line x1="0" x2="22" y1="4" y2="4" stroke="' + it[1] + '" stroke-width="2.6"' + (it[2] ? ' stroke-dasharray="' + it[2] + '"' : '') + '/></svg><span>' + lab(it[0]) + '</span></span>'; }).join('');
    return d;
  }
  function setHTML(e, h) { if (e._h !== h) { e.innerHTML = h; e._h = h; } }
  /* Squelette commun d'un interactif « scène » : préréglages, plein écran, panneau principal (+ panneaux latéraux),
     ligne d'équations, curseurs. o = { tab, presets:[{label,title,apply,is}], main:{title,badge,legend}, side:[{title,legend,opt}],
     onChange, cap, relayout }. Renvoie les éléments ; st.layout doit être fourni par le module (axes fixes). */
  function stage(root, o) {
    css(); root.innerHTML = '';
    var st = {}, side = o.side || [];
    var box = st.box = el('div', { cls: 'ixe ixe-stage' + (side.length ? '' : ' ixe-solo') }, root);
    st.ctl = Controls(o.onChange || function () {});
    var top = st.top = el('div', { cls: 'ixe-top' }, box);
    if (o.presets && o.presets.length) {
      el('span', { cls: 'ixe-tag' }, top, o.tab || (EN ? 'Presets' : 'Préréglages'));
      var pre = el('div', { cls: 'ixe-pre' }, top);
      o.presets.forEach(function (p) { st.ctl.button(pre, p); });
    }
    st.tools = el('span', { cls: 'ixe-pre' }, top);
    el('span', { cls: 'ixe-sp' }, top);
    function relayout() { if (st.layout) st.layout(); }
    if (side.some(function (p) { return p.opt; })) {
      var sw = el('button', { type: 'button', cls: 'ixe-b ixe-swap' }, top, EN ? '⇄ Swap panels' : '⇄ Changer de figure');
      sw.addEventListener('click', function () { st.sideEl.classList.toggle('ixe-swapped'); relayout(); });
    }
    fullscreen(box, top, relayout);
    function panel(parent, p, cls) {
      var pn = el('div', { cls: 'ixe-panel ' + cls }, parent), h = el('div', { cls: 'ixe-ph ixe-phb' }, pn), r = { panel: pn, head: h };
      el('span', {}, h, lab(p.title));
      if (p.badge) r.badge = el('span', { cls: 'ixe-badge' }, h);
      r.tools = el('span', { cls: 'ixe-pre', style: 'margin-left:' + (p.badge ? '0' : 'auto') }, h);
      if (p.legend) legend(el('div', { cls: 'ixe-ph' }, pn), p.legend);
      r.area = area(pn);
      return r;
    }
    st.main = panel(box, o.main, 'ixe-main');
    if (side.length) {
      st.sideEl = el('div', { cls: 'ixe-side' }, box);
      st.side = side.map(function (p, k) { return panel(st.sideEl, p, p.opt ? 'ixe-opt' : (side.some(function (q) { return q.opt; }) ? 'ixe-alt' : '')); });
    }
    st.eq = el('div', { cls: 'ixe-eq' }, box);
    st.strip = el('div', { cls: 'ixe-strip ixe-ctl' }, box);
    el('p', { cls: 'ixe-hint' }, box, EN ? 'Turn your phone sideways, or use full screen, to see everything at once.' : 'Tournez le téléphone, ou passez en plein écran, pour tout voir à la fois.');
    if (o.cap) el('p', { cls: 'ixe-cap' }, root, o.cap);
    st.watch = function () { watch(box, relayout); };
    return st;
  }
  /* Image mémo (comme au chapitre 4) dans une zone de tracé : surgit en haut à droite quand l'état change, puis se range. */
  function memo(areaEl, A0) {
    var pop = el('div', { cls: 'ixe-pop mini', role: 'status' }, areaEl), cur = null, t = 0, last = null;
    pop.addEventListener('click', function () { if (last) show(last, true); });
    function place(A) { if (A) { pop.style.setProperty('--r', (A.o.W - A.R) + 'px'); pop.style.setProperty('--t', A.T + 'px'); } }
    function show(m, big) {
      last = m; pop.style.color = m.col;
      pop.innerHTML = m.icon + '<div><div class="t">' + lab(m.t) + '</div><div class="s">' + lab(m.s) + '</div>' + (m.m ? '<div class="m">' + m.m + '</div>' : '') + '</div>';
      clearTimeout(t);
      if (!big) { pop.classList.add('mini'); pop.classList.remove('in'); return; }
      pop.classList.remove('mini', 'in'); void pop.offsetWidth; pop.classList.add('in');
      t = setTimeout(function () { pop.classList.add('mini'); pop.classList.remove('in'); }, 2200);
    }
    return { set: function (key, m, A) { place(A); if (key !== cur) { var first = cur === null; cur = key; show(m, !first); } } };
  }
  window.IX._ea = { css: css, el: el, sv: sv, num: num, dec: dec, sig: sig, si: si, lab: lab, text: svgText, axes: axes, figure: figure,
                    Controls: Controls, Anim: Anim, fullscreen: fullscreen, area: area, fsOf: fsOf, fig: fig, tag: tag, cycle: cycle, legend: legend, setHTML: setHTML, stage: stage, memo: memo, sizeOf: sizeOf, watch: watch, trend: trend, EN: EN, Clock: Clock, onResize: onResize, readouts: readouts, bisect: bisect, C: C, reduce: reduce };
})();
