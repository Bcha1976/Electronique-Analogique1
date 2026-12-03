/* EA1 — banque de questions, entraînement et évaluation.
 *
 * FORMAT D'UNE BANQUE (assets/bank/chN.js) :
 *   EA1.banque(N, { titre, idee, minutes, tirage, items:[ ... ] });
 *   Question fixe :
 *     { id:'1-01', t:'E'|'A', c:1 (circuit, facultatif),
 *       q:'énoncé HTML', fig:'<svg>…</svg>' (facultatif),
 *       o:[ {tx:'choix HTML', ok:1|0, x:'explication HTML'}, … 4 choix ],
 *       l:[ {h:'ch1.html#ancre', s:'§ 1.5 …'} ]  (liens vers le cours, montrés seulement en entraînement et dans le relevé),
 *       ext:1 (facultatif : l'énoncé renvoie au cours, la question est exclue de l'évaluation) }
 *   Question à valeurs aléatoires :
 *     { id, t, c, l, gen:function(R){ … return {q, fig, o:[…]}; } }
 *     R.pick(tab), R.int(a,b), R.num(a,b,pas), R.f(x,unité,chiffres) (format ingénieur, virgule décimale),
 *     R.shuf(tab). Les choix faux se calculent à partir d'erreurs typiques.
 */
(function(){
  var EA1 = window.EA1 = window.EA1 || {};
  EA1.banks = EA1.banks || {};
  EA1.banque = function(n, b){ EA1.banks[n] = b; };

  /* ---------- outils ---------- */
  var PFX = [[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n'],[1e-12,'p'],[1e-15,'f']];
  function f(x, u, d){
    d = d || 3; if(x === 0) return '0 ' + (u||'');
    var ax = Math.abs(x), p = PFX[PFX.length-1];
    if((u==='V'||u==='Ω') && ax >= 0.1 && ax < 1) return String(+x.toPrecision(d)).replace('.', ',').replace('-', '−') + '\u202f' + u;
    for(var i=0;i<PFX.length;i++){ if(ax >= PFX[i][0]*0.9995){ p = PFX[i]; break; } }
    var v = x / p[0], s = v.toPrecision(d);
    if(s.indexOf('e') >= 0) s = String(+v.toFixed(2));
    s = String(+s).replace('.', ',').replace('-', '−');
    return s + ' ' + p[1] + (u||'');
  }
  var R = {
    pick:function(a){ return a[Math.floor(Math.random()*a.length)]; },
    int:function(a,b){ return a + Math.floor(Math.random()*(b-a+1)); },
    num:function(a,b,s){ var n = Math.round((b-a)/s); return +(a + s*Math.floor(Math.random()*(n+1))).toFixed(10); },
    shuf:function(a){ a = a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; },
    f:f
  };
  EA1.R = R;
  function inst(it){ // rend une question concrète (tire les valeurs si besoin)
    var g = it.gen ? it.gen(R) : it;
    return { id:it.id, t:it.t, c:it.c, l:it.l||[], q:g.q, fig:g.fig||'', o:R.shuf(g.o.map(function(o,i){ return {tx:o.tx, ok:+o.ok, x:o.x||'', i:i}; })) };
  }
  EA1.inst = inst;
  function grade(p){
    var s = [[90,'A+'],[85,'A'],[80,'A−'],[75,'B+'],[70,'B'],[65,'B−'],[60,'C+'],[55,'C'],[50,'C−']];
    for(var i=0;i<s.length;i++) if(p >= s[i][0]) return s[i][1];
    return 'D';
  }
  EA1.grade = grade;
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function mmss(s){ s = Math.max(0, Math.round(s)); return Math.floor(s/60) + ' min ' + ('0'+(s%60)).slice(-2) + ' s'; }
  function liens(l){ return (l||[]).map(function(x){ return '<a href="'+x.h+'">'+x.s+'</a>'; }).join(' · '); }
  function qparam(k){ var m = location.search.match(new RegExp('[?&]'+k+'=([^&]+)')); return m ? decodeURIComponent(m[1]) : null; }

  /* ---------- ENTRAÎNEMENT ---------- */
  EA1.entrainement = function(root){
    var n = +(qparam('ch') || 0), b = EA1.banks[n];
    if(!b){ root.innerHTML = '<p class="qz-empty">Chapitre inconnu.</p>'; return; }
    document.title = 'Entraînement · Chapitre ' + n + ' · Électronique Analogique 1';
    var sc = {ok:0, done:0};
    root.innerHTML =
      '<header class="chap-head"><div class="chap-k">ENTRAÎNEMENT · CHAPITRE '+n+'</div><h1>'+b.titre+'</h1>'+
      '<p class="chap-kw">'+b.items.length+' questions · corrections immédiates · <a href="ch'+n+'.html">Relire le chapitre '+n+'</a> · <a href="evaluation.html?ch='+n+'">Passer l’évaluation</a></p></header>'+
      '<div class="qz-idee"><div class="qz-idee-k">L’idée du chapitre</div><p>'+b.idee+'</p></div>'+
      '<div class="qz-bar"><div class="qz-score"><b class="qz-s-all">0 / 0</b> <span>bonnes réponses</span></div>'+
      '<div class="qz-filt"><button type="button" class="ix-btn qz-reset">Recommencer</button></div></div><div class="qz-list"></div>'+
      '<p class="qz-pn">'+(n>0?'<a href="entrainement.html?ch='+(n-1)+'">← Chapitre '+(n-1)+'</a>':'<span></span>')+
      '<a href="quiz.html">Tous les chapitres</a>'+(EA1.banks[n+1]||n<5?'<a href="entrainement.html?ch='+(n+1)+'">Chapitre '+(n+1)+' →</a>':'')+'</p>';
    var list = root.querySelector('.qz-list');
    function upd(){ root.querySelector('.qz-s-all').textContent = sc.ok + ' / ' + sc.done; }
    function card(it, k){
      var q = inst(it), a = document.createElement('article'); a.className = 'qz';
      a.innerHTML = '<div class="qz-h"><span class="qz-n">Question '+(k+1)+'</span>'+
        (it.t==='E'?'<span class="qz-tag essentiel">Essentiel</span>':'<span class="qz-tag plus">Pour aller plus loin</span>')+
        (it.c?'<span class="qz-tag circ">Circuit</span>':'')+(it.gen?'<span class="qz-tag circ">Valeurs aléatoires</span>':'')+'</div>'+
        '<p class="qz-q">'+q.q+'</p>'+(q.fig?'<div class="ev-fig">'+q.fig+'</div>':'')+
        '<ol class="qz-o">'+q.o.map(function(o,j){ return '<li data-ok="'+o.ok+'"><button type="button" class="qz-c"><span class="qz-m" aria-hidden="true"></span><span class="qz-tx">'+o.tx+'</span></button><div class="qz-x" hidden>'+o.x+'</div></li>'; }).join('')+'</ol>'+
        '<div class="qz-f" role="status" aria-live="polite"></div><button type="button" class="qz-all" hidden>Voir l’explication de chaque choix</button>'+
        (q.l.length?'<p class="qz-l">Revoir dans le cours : '+liens(q.l)+'</p>':'')+
        (it.gen?'<p class="qz-v"><button type="button" class="qz-all ev-new">Nouvelles valeurs</button></p>':'');
      a.querySelector('.qz-o').addEventListener('click', function(e){
        var bt = e.target.closest('.qz-c'); if(!bt || bt.disabled) return;
        var lis = [].slice.call(a.querySelectorAll('.qz-o li')), pick = bt.parentNode, good = a.querySelector('li[data-ok="1"]');
        lis.forEach(function(li){ li.querySelector('.qz-c').disabled = true; li.classList.add(li===good?'juste':(li===pick?'faux':'autre')); });
        pick.querySelector('.qz-x').hidden = false; good.querySelector('.qz-x').hidden = false;
        var ok = pick === good, fb = a.querySelector('.qz-f');
        fb.className = 'qz-f ' + (ok?'ok':'ko'); fb.textContent = ok ? 'Juste.' : 'Faux. La bonne réponse est en vert, avec son explication.';
        a.querySelector('.qz-all').hidden = false; sc.done++; if(ok) sc.ok++; upd();
      });
      a.querySelector('.qz-all').addEventListener('click', function(){ [].forEach.call(a.querySelectorAll('.qz-x'), function(x){ x.hidden=false; }); this.hidden = true; });
      var nv = a.querySelector('.ev-new'); if(nv) nv.addEventListener('click', function(){ list.replaceChild(card(it,k), a); });
      return a;
    }
    function build(){ list.innerHTML = ''; sc = {ok:0, done:0}; upd(); b.items.forEach(function(it,k){ list.appendChild(card(it,k)); }); }
    root.querySelector('.qz-reset').addEventListener('click', build);
    build();
  };

  /* ---------- ÉVALUATION ---------- */
  EA1.evaluation = function(root){
    var S = { nom:'', debut:null, ch:{}, close:false };   // ch[n] = {essais:[...], best:{...}}
    var cur = null, timer = null;
    window.addEventListener('beforeunload', function(e){
      if(!S.close && Object.keys(S.ch).length){ e.preventDefault(); e.returnValue = ''; }
    });
    var GUIDE = '<div class="qz-idee"><div class="qz-idee-k">L’évaluation en bref</div><ul class="ev-guide">'+
      '<li>Entrez votre nom, puis choisissez un ou plusieurs chapitres.</li>'+
      '<li>Chaque chapitre est chronométré ; le temps écoulé, vos réponses sont envoyées.</li>'+
      '<li>Tout est dans l’énoncé : le cours n’est pas nécessaire.</li>'+
      '<li>Une seule réponse par question, sans retour en arrière.</li>'+
      '<li>Note par chapitre, de A+ à D. Repasser un chapitre est permis : la meilleure note compte.</li>'+
      '<li><b>Terminer la session</b> donne votre relevé PDF. Fermer la page avant, c’est tout perdre.</li></ul></div>';
    function head(k, t){ return '<header class="chap-head"><div class="chap-k">'+k+'</div><h1>'+t+'</h1></header>'; }
    function pool(n){ var b = EA1.banks[n]; return b ? b.items.filter(function(i){ return !i.ext; }) : []; }

    function accueil(){
      root.innerHTML = head('ÉVALUATION', 'Évaluation') + GUIDE +
        '<form class="ev-nom"><label>Nom et prénom <input name="nom" required autocomplete="name" maxlength="80"></label>'+
        '<button class="btn" type="submit">Commencer la session</button></form>'+
        '<p class="qz-l">Pour vous entraîner avec corrections immédiates et liens vers le cours : <a href="quiz.html">mode Entraînement</a>.</p>';
      root.querySelector('form').addEventListener('submit', function(e){
        e.preventDefault(); S.nom = this.nom.value.trim(); if(!S.nom) return; S.debut = new Date();
        var c = qparam('ch'); if(c !== null && EA1.banks[+c]) lancer(+c); else chapitres();
      });
    }
    function chapitres(msg){
      var rows = [0,1,2,3,4,5].map(function(n){
        var b = EA1.banks[n]; if(!b) return '';
        var st = S.ch[n], p = pool(n), k = Math.min(b.tirage, p.length);
        return '<li class="ev-ch"><div><span class="n">Chapitre '+n+'</span><b>'+b.titre+'</b>'+
          '<small>'+k+' questions · '+b.minutes+' min</small></div>'+
          '<div class="ev-ch-r">'+(st?'<span class="ev-gr">'+st.best.note+'</span><small>'+st.essais.length+' essai'+(st.essais.length>1?'s':'')+'</small>':'')+
          '<button class="btn'+(st?' alt':'')+'" data-ch="'+n+'"'+(k?'':' disabled')+'>'+(st?'Repasser':'Commencer')+'</button></div></li>';
      }).join('');
      var done = Object.keys(S.ch).length;
      root.innerHTML = head('ÉVALUATION · '+esc(S.nom).toUpperCase(), 'Choisissez un chapitre') +
        (msg?'<div class="ev-msg">'+msg+'</div>':'') +
        '<ol class="ev-list">'+rows+'</ol>'+
        '<p class="ev-end"><button class="btn" id="fin"'+(done?'':' disabled')+'>Terminer la session</button>'+
        (done?'':' <small>Passez au moins un chapitre pour obtenir un relevé.</small>')+'</p>';
      root.querySelectorAll('[data-ch]').forEach(function(bt){ bt.addEventListener('click', function(){ lancer(+bt.dataset.ch); }); });
      root.querySelector('#fin').addEventListener('click', function(){
        if(confirm('Terminer la session ? Vous ne pourrez plus passer de chapitre sous ce nom.')) releve();
      });
      window.scrollTo(0,0);
    }
    function lancer(n){
      var b = EA1.banks[n], p = R.shuf(pool(n)).slice(0, b.tirage);
      cur = { n:n, qs:p.map(inst), rep:[], k:0, t0:Date.now(), dur:b.minutes*60 };
      montrer();
      timer = setInterval(function(){
        var r = cur.dur - (Date.now()-cur.t0)/1000, el = root.querySelector('.ev-time');
        if(el){ el.textContent = mmss(r); el.classList.toggle('ev-late', r < 60); }
        if(r <= 0) finir(true);
      }, 500);
    }
    function montrer(){
      var q = cur.qs[cur.k], b = EA1.banks[cur.n];
      root.innerHTML = '<div class="ev-top"><span>Chapitre '+cur.n+' · question '+(cur.k+1)+' / '+cur.qs.length+'</span>'+
        '<span class="ev-time">'+mmss(cur.dur-(Date.now()-cur.t0)/1000)+'</span></div>'+
        '<article class="qz ev-q"><p class="qz-q">'+q.q+'</p>'+(q.fig?'<div class="ev-fig">'+q.fig+'</div>':'')+
        '<ol class="qz-o">'+q.o.map(function(o,j){ return '<li><button type="button" class="qz-c" data-j="'+j+'"><span class="qz-m" aria-hidden="true"></span><span class="qz-tx">'+o.tx+'</span></button></li>'; }).join('')+
        '</ol><p class="ev-nav"><button class="btn" id="ok" disabled>Valider et continuer</button></p></article>';
      var sel = null;
      root.querySelector('.qz-o').addEventListener('click', function(e){
        var bt = e.target.closest('.qz-c'); if(!bt) return; sel = +bt.dataset.j;
        root.querySelectorAll('.qz-o li').forEach(function(li,j){ li.classList.toggle('ev-sel', j===sel); });
        root.querySelector('#ok').disabled = false;
      });
      root.querySelector('#ok').addEventListener('click', function(){
        cur.rep[cur.k] = sel; cur.k++;
        if(cur.k >= cur.qs.length) finir(false); else montrer();
      });
      window.scrollTo(0,0);
    }
    function finir(auto){
      clearInterval(timer); timer = null;
      var ok = 0, det = cur.qs.map(function(q,k){
        var j = cur.rep[k], good = q.o.filter(function(o){ return o.ok; })[0];
        var juste = j !== undefined && q.o[j].ok === 1; if(juste) ok++;
        return { q:q, rep:(j===undefined?null:q.o[j]), good:good, juste:juste };
      });
      var tot = cur.qs.length, pct = Math.round(100*ok/tot);
      var essai = { ok:ok, tot:tot, pct:pct, note:grade(pct), temps:Math.min(cur.dur,(Date.now()-cur.t0)/1000), auto:auto, det:det };
      var st = S.ch[cur.n] = S.ch[cur.n] || { essais:[], best:null };
      st.essais.push(essai);
      if(!st.best || essai.pct >= st.best.pct) st.best = essai;
      var n = cur.n; cur = null;
      chapitres((auto?'Temps écoulé : vos réponses ont été envoyées. ':'')+'Chapitre '+n+' : <b>'+essai.note+'</b> ('+ok+' / '+tot+'). '+
        (st.essais.length>1?'Meilleure note retenue : <b>'+st.best.note+'</b>.':''));
    }
    function releve(){
      S.close = true;
      var d = new Date(), ds = d.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})+' à '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
      var ns = Object.keys(S.ch).map(Number).sort();
      var tab = ns.map(function(n){ var b = S.ch[n].best; return '<tr><td>Chapitre '+n+' · '+EA1.banks[n].titre+'</td><td class="ev-gr">'+b.note+'</td><td>'+b.ok+' / '+b.tot+' ('+b.pct+' %)</td><td>'+mmss(b.temps)+'</td><td>'+S.ch[n].essais.length+'</td></tr>'; }).join('');
      var err = ns.map(function(n){
        var b = S.ch[n].best, f = b.det.filter(function(x){ return !x.juste; });
        if(!f.length) return '<h3>Chapitre '+n+'</h3><p>Aucune erreur.</p>';
        return '<h3>Chapitre '+n+'</h3>'+f.map(function(x){
          return '<div class="ev-err"><p class="qz-q">'+x.q.q+'</p>'+(x.q.fig?'<div class="ev-fig">'+x.q.fig+'</div>':'')+
            '<p><span class="ev-ko">Votre réponse :</span> '+(x.rep?x.rep.tx:'<i>sans réponse</i>')+(x.rep&&x.rep.x?'<br><small>'+x.rep.x+'</small>':'')+'</p>'+
            '<p><span class="ev-okk">Bonne réponse :</span> '+x.good.tx+(x.good.x?'<br><small>'+x.good.x+'</small>':'')+'</p>'+
            (x.q.l.length?'<p class="qz-l">À revoir : '+liens(x.q.l)+'</p>':'')+'</div>';
        }).join('');
      }).join('');
      root.innerHTML = '<div class="ev-report">'+
        '<header class="ev-rh"><div class="chap-k">ÉLECTRONIQUE ANALOGIQUE 1 · RELEVÉ D’ÉVALUATION</div><h1>'+esc(S.nom)+'</h1>'+
        '<p>Session du '+ds+' · ENISO 2026/2027 · Dr Bassem CHAABANE</p></header>'+
        '<table class="ev-tab"><thead><tr><th>Chapitre</th><th>Note</th><th>Bonnes réponses</th><th>Temps</th><th>Essais</th></tr></thead><tbody>'+tab+'</tbody></table>'+
        '<p class="ev-scale">Échelle : A+ ≥ 90 % · A ≥ 85 % · A− ≥ 80 % · B+ ≥ 75 % · B ≥ 70 % · B− ≥ 65 % · C+ ≥ 60 % · C ≥ 55 % · C− ≥ 50 % · D &lt; 50 %. Pour chaque chapitre, la meilleure note de la session est retenue.</p>'+
        '<h2>Erreurs et corrections</h2>'+err+'</div>'+
        '<p class="ev-end noprint"><button class="btn" id="pdf">Télécharger mon relevé (PDF)</button> <button class="btn alt" id="new">Nouvelle session</button></p>'+
        '<p class="qz-l noprint">Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF ».</p>';
      root.querySelector('#pdf').addEventListener('click', function(){ window.print(); });
      root.querySelector('#new').addEventListener('click', function(){ location.href = 'evaluation.html'; });
      window.scrollTo(0,0);
    }
    accueil();
  };
})();
