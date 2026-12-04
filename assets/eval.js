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
  // Langue de la page : les pages anglaises (<html lang="en">) chargent les banques anglaises et ce texte d’interface.
  var EN = EA1.en = document.documentElement.lang === 'en';
  function lg(fr, en){ return EN ? en : fr; }
  var DEC = EN ? '.' : ',';

  /* ---------- outils ---------- */
  var PFX = [[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n'],[1e-12,'p'],[1e-15,'f']];
  function f(x, u, d){
    d = d || 3; if(x === 0) return '0 ' + (u||'');
    var ax = Math.abs(x), p = PFX[PFX.length-1];
    if((u==='V'||u==='Ω') && ax >= 0.1 && ax < 1) return String(+x.toPrecision(d)).replace('.', DEC).replace('-', '−') + '\u202f' + u;
    for(var i=0;i<PFX.length;i++){ if(ax >= PFX[i][0]*0.9995){ p = PFX[i]; break; } }
    var v = x / p[0], s = v.toPrecision(d);
    if(s.indexOf('e') >= 0) s = String(+v.toFixed(2));
    s = String(+s).replace('.', DEC).replace('-', '−');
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
    if(!b){ root.innerHTML = '<p class="qz-empty">'+lg('Chapitre inconnu.','Unknown chapter.')+'</p>'; return; }
    document.title = lg('Entraînement · Chapitre ','Practice · Chapter ') + n + lg(' · Électronique Analogique 1',' · Analog Electronics 1');
    var sc = {ok:0, done:0};
    root.innerHTML =
      '<header class="chap-head"><div class="chap-k">'+lg('ENTRAÎNEMENT · CHAPITRE ','PRACTICE · CHAPTER ')+n+'</div><h1>'+b.titre+'</h1>'+
      '<p class="chap-kw">'+b.items.length+lg(' questions · corrections immédiates · ',' questions · instant feedback · ')+'<a href="ch'+n+'.html">'+lg('Relire le chapitre ','Reread chapter ')+n+'</a> · <a href="evaluation.html?ch='+n+'">'+lg('Passer l’évaluation','Take the assessment')+'</a></p></header>'+
      '<div class="qz-idee"><div class="qz-idee-k">'+lg('L’idée du chapitre','The idea of the chapter')+'</div><p>'+b.idee+'</p></div>'+
      '<div class="qz-bar"><div class="qz-score"><b class="qz-s-all">0 / 0</b> <span>'+lg('bonnes réponses','correct answers')+'</span></div>'+
      '<div class="qz-filt"><button type="button" class="ix-btn qz-reset">'+lg('Recommencer','Start again')+'</button></div></div><div class="qz-list"></div>'+
      '<p class="qz-pn">'+(n>0?'<a href="entrainement.html?ch='+(n-1)+'">'+lg('← Chapitre ','← Chapter ')+(n-1)+'</a>':'<span></span>')+
      '<a href="quiz.html">'+lg('Tous les chapitres','All chapters')+'</a>'+(EA1.banks[n+1]||n<5?'<a href="entrainement.html?ch='+(n+1)+'">'+lg('Chapitre ','Chapter ')+(n+1)+' →</a>':'')+'</p>';
    var list = root.querySelector('.qz-list');
    function upd(){ root.querySelector('.qz-s-all').textContent = sc.ok + ' / ' + sc.done; }
    function card(it, k){
      var q = inst(it), a = document.createElement('article'); a.className = 'qz';
      a.innerHTML = '<div class="qz-h"><span class="qz-n">Question '+(k+1)+'</span>'+
        (it.t==='E'?'<span class="qz-tag essentiel">'+lg('Essentiel','Essential')+'</span>':'<span class="qz-tag plus">'+lg('Pour aller plus loin','Going further')+'</span>')+
        (it.c?'<span class="qz-tag circ">Circuit</span>':'')+(it.gen?'<span class="qz-tag circ">'+lg('Valeurs aléatoires','Random values')+'</span>':'')+'</div>'+
        '<p class="qz-q">'+q.q+'</p>'+(q.fig?'<div class="ev-fig">'+q.fig+'</div>':'')+
        '<ol class="qz-o">'+q.o.map(function(o,j){ return '<li data-ok="'+o.ok+'"><button type="button" class="qz-c"><span class="qz-m" aria-hidden="true"></span><span class="qz-tx">'+o.tx+'</span></button><div class="qz-x" hidden>'+o.x+'</div></li>'; }).join('')+'</ol>'+
        '<div class="qz-f" role="status" aria-live="polite"></div><button type="button" class="qz-all" hidden>'+lg('Voir l’explication de chaque choix','See the explanation of every choice')+'</button>'+
        (q.l.length?'<p class="qz-l">'+lg('Revoir dans le cours : ','Review in the course: ')+liens(q.l)+'</p>':'')+
        (it.gen?'<p class="qz-v"><button type="button" class="qz-all ev-new">'+lg('Nouvelles valeurs','New values')+'</button></p>':'');
      a.querySelector('.qz-o').addEventListener('click', function(e){
        var bt = e.target.closest('.qz-c'); if(!bt || bt.disabled) return;
        var lis = [].slice.call(a.querySelectorAll('.qz-o li')), pick = bt.parentNode, good = a.querySelector('li[data-ok="1"]');
        lis.forEach(function(li){ li.querySelector('.qz-c').disabled = true; li.classList.add(li===good?'juste':(li===pick?'faux':'autre')); });
        pick.querySelector('.qz-x').hidden = false; good.querySelector('.qz-x').hidden = false;
        var ok = pick === good, fb = a.querySelector('.qz-f');
        fb.className = 'qz-f ' + (ok?'ok':'ko'); fb.textContent = ok ? lg('Juste.','Correct.') : lg('Faux. La bonne réponse est en vert, avec son explication.','Wrong. The correct answer is in green, with its explanation.');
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
    var GUIDE = '<div class="qz-idee"><div class="qz-idee-k">'+lg('L’évaluation en bref','The assessment in brief')+'</div><ul class="ev-guide">'+
      '<li>'+lg('Entrez votre nom, puis choisissez un ou plusieurs chapitres.','Enter your name, then choose one or more chapters.')+'</li>'+
      '<li>'+lg('Chaque chapitre est chronométré ; le temps écoulé, vos réponses sont envoyées.','Each chapter is timed; when time runs out, your answers are submitted.')+'</li>'+
      '<li>'+lg('Tout est dans l’énoncé : le cours n’est pas nécessaire.','Everything is in the question: you do not need the course.')+'</li>'+
      '<li>'+lg('Une seule réponse par question, sans retour en arrière.','One answer per question, with no going back.')+'</li>'+
      '<li>'+lg('Note par chapitre, de A+ à D. Repasser un chapitre est permis : la meilleure note compte.','One grade per chapter, from A+ to D. You may retake a chapter: the best grade counts.')+'</li>'+
      '<li>'+lg('<b>Terminer la session</b> donne votre relevé PDF. Fermer la page avant, c’est tout perdre.','<b>End the session</b> gives your PDF report. Closing the page before that loses everything.')+'</li></ul></div>';
    function head(k, t){ return '<header class="chap-head"><div class="chap-k">'+k+'</div><h1>'+t+'</h1></header>'; }
    function pool(n){ var b = EA1.banks[n]; return b ? b.items.filter(function(i){ return !i.ext; }) : []; }

    function accueil(){
      root.innerHTML = head(lg('ÉVALUATION','ASSESSMENT'), lg('Évaluation','Assessment')) + GUIDE +
        '<form class="ev-nom"><label>'+lg('Nom et prénom','Full name')+' <input name="nom" required autocomplete="name" maxlength="80"></label>'+
        '<button class="btn" type="submit">'+lg('Commencer la session','Start the session')+'</button></form>'+
        '<p class="qz-l">'+lg('Pour vous entraîner avec corrections immédiates et liens vers le cours : <a href="quiz.html">mode Entraînement</a>.','To practise with instant feedback and links to the course: <a href="quiz.html">Practice mode</a>.')+'</p>';
      root.querySelector('form').addEventListener('submit', function(e){
        e.preventDefault(); S.nom = this.nom.value.trim(); if(!S.nom) return; S.debut = new Date();
        var c = qparam('ch'); if(c !== null && EA1.banks[+c]) lancer(+c); else chapitres();
      });
    }
    function chapitres(msg){
      var rows = [0,1,2,3,4,5].map(function(n){
        var b = EA1.banks[n]; if(!b) return '';
        var st = S.ch[n], p = pool(n), k = Math.min(b.tirage, p.length);
        return '<li class="ev-ch"><div><span class="n">'+lg('Chapitre ','Chapter ')+n+'</span><b>'+b.titre+'</b>'+
          '<small>'+k+' questions · '+b.minutes+' min</small></div>'+
          '<div class="ev-ch-r">'+(st?'<span class="ev-gr">'+st.best.note+'</span><small>'+st.essais.length+lg(' essai',' attempt')+(st.essais.length>1?'s':'')+'</small>':'')+
          '<button class="btn'+(st?' alt':'')+'" data-ch="'+n+'"'+(k?'':' disabled')+'>'+(st?lg('Repasser','Retake'):lg('Commencer','Start'))+'</button></div></li>';
      }).join('');
      var done = Object.keys(S.ch).length;
      root.innerHTML = head(lg('ÉVALUATION · ','ASSESSMENT · ')+esc(S.nom).toUpperCase(), lg('Choisissez un chapitre','Choose a chapter')) +
        (msg?'<div class="ev-msg">'+msg+'</div>':'') +
        '<ol class="ev-list">'+rows+'</ol>'+
        '<p class="ev-end"><button class="btn" id="fin"'+(done?'':' disabled')+'>'+lg('Terminer la session','End the session')+'</button>'+
        (done?'':' <small>'+lg('Passez au moins un chapitre pour obtenir un relevé.','Take at least one chapter to get a report.')+'</small>')+'</p>';
      root.querySelectorAll('[data-ch]').forEach(function(bt){ bt.addEventListener('click', function(){ lancer(+bt.dataset.ch); }); });
      root.querySelector('#fin').addEventListener('click', function(){
        if(confirm(lg('Terminer la session ? Vous ne pourrez plus passer de chapitre sous ce nom.','End the session? You will not be able to take another chapter under this name.'))) releve();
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
      root.innerHTML = '<div class="ev-top"><span>'+lg('Chapitre ','Chapter ')+cur.n+' · question '+(cur.k+1)+' / '+cur.qs.length+'</span>'+
        '<span class="ev-time">'+mmss(cur.dur-(Date.now()-cur.t0)/1000)+'</span></div>'+
        '<article class="qz ev-q"><p class="qz-q">'+q.q+'</p>'+(q.fig?'<div class="ev-fig">'+q.fig+'</div>':'')+
        '<ol class="qz-o">'+q.o.map(function(o,j){ return '<li><button type="button" class="qz-c" data-j="'+j+'"><span class="qz-m" aria-hidden="true"></span><span class="qz-tx">'+o.tx+'</span></button></li>'; }).join('')+
        '</ol><p class="ev-nav"><button class="btn" id="ok" disabled>'+lg('Valider et continuer','Confirm and continue')+'</button></p></article>';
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
      chapitres((auto?lg('Temps écoulé : vos réponses ont été envoyées. ','Time is up: your answers have been submitted. '):'')+lg('Chapitre ','Chapter ')+n+lg(' : <b>',': <b>')+essai.note+'</b> ('+ok+' / '+tot+'). '+
        (st.essais.length>1?lg('Meilleure note retenue : <b>','Best grade kept: <b>')+st.best.note+'</b>.':''));
    }
    function releve(){
      S.close = true;
      var d = new Date(), ds = d.toLocaleDateString(lg('fr-FR','en-GB'),{day:'numeric',month:'long',year:'numeric'})+lg(' à ',' at ')+d.toLocaleTimeString(lg('fr-FR','en-GB'),{hour:'2-digit',minute:'2-digit'});
      var ns = Object.keys(S.ch).map(Number).sort();
      var tab = ns.map(function(n){ var b = S.ch[n].best; return '<tr><td>'+lg('Chapitre ','Chapter ')+n+' · '+EA1.banks[n].titre+'</td><td class="ev-gr">'+b.note+'</td><td>'+b.ok+' / '+b.tot+' ('+b.pct+lg(' %)','%)')+'</td><td>'+mmss(b.temps)+'</td><td>'+S.ch[n].essais.length+'</td></tr>'; }).join('');
      var err = ns.map(function(n){
        var b = S.ch[n].best, f = b.det.filter(function(x){ return !x.juste; });
        if(!f.length) return '<h3>'+lg('Chapitre ','Chapter ')+n+'</h3><p>'+lg('Aucune erreur.','No errors.')+'</p>';
        return '<h3>'+lg('Chapitre ','Chapter ')+n+'</h3>'+f.map(function(x){
          return '<div class="ev-err"><p class="qz-q">'+x.q.q+'</p>'+(x.q.fig?'<div class="ev-fig">'+x.q.fig+'</div>':'')+
            '<p><span class="ev-ko">'+lg('Votre réponse :','Your answer:')+'</span> '+(x.rep?x.rep.tx:'<i>'+lg('sans réponse','no answer')+'</i>')+(x.rep&&x.rep.x?'<br><small>'+x.rep.x+'</small>':'')+'</p>'+
            '<p><span class="ev-okk">'+lg('Bonne réponse :','Correct answer:')+'</span> '+x.good.tx+(x.good.x?'<br><small>'+x.good.x+'</small>':'')+'</p>'+
            (x.q.l.length?'<p class="qz-l">'+lg('À revoir : ','To review: ')+liens(x.q.l)+'</p>':'')+'</div>';
        }).join('');
      }).join('');
      root.innerHTML = '<div class="ev-report">'+
        '<header class="ev-rh"><div class="chap-k">'+lg('ÉLECTRONIQUE ANALOGIQUE 1 · RELEVÉ D’ÉVALUATION','ANALOG ELECTRONICS 1 · ASSESSMENT REPORT')+'</div><h1>'+esc(S.nom)+'</h1>'+
        '<p>'+lg('Session du ','Session of ')+ds+' · ENISO 2026/2027 · Dr Bassem CHAABANE</p></header>'+
        '<table class="ev-tab"><thead><tr>'+lg('<th>Chapitre</th><th>Note</th><th>Bonnes réponses</th><th>Temps</th><th>Essais</th>','<th>Chapter</th><th>Grade</th><th>Correct answers</th><th>Time</th><th>Attempts</th>')+'</tr></thead><tbody>'+tab+'</tbody></table>'+
        '<p class="ev-scale">'+lg('Échelle : A+ ≥ 90 % · A ≥ 85 % · A− ≥ 80 % · B+ ≥ 75 % · B ≥ 70 % · B− ≥ 65 % · C+ ≥ 60 % · C ≥ 55 % · C− ≥ 50 % · D &lt; 50 %. Pour chaque chapitre, la meilleure note de la session est retenue.','Scale: A+ ≥ 90% · A ≥ 85% · A− ≥ 80% · B+ ≥ 75% · B ≥ 70% · B− ≥ 65% · C+ ≥ 60% · C ≥ 55% · C− ≥ 50% · D &lt; 50%. For each chapter, the best grade of the session is kept.')+'</p>'+
        '<h2>'+lg('Erreurs et corrections','Errors and corrections')+'</h2>'+err+'</div>'+
        '<p class="ev-end noprint"><button class="btn" id="pdf">'+lg('Télécharger mon relevé (PDF)','Download my report (PDF)')+'</button> <button class="btn alt" id="new">'+lg('Nouvelle session','New session')+'</button></p>'+
        '<p class="qz-l noprint">'+lg('Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF ».','In the print window, choose “Save as PDF”.')+'</p>';
      root.querySelector('#pdf').addEventListener('click', function(){ window.print(); });
      root.querySelector('#new').addEventListener('click', function(){ location.href = 'evaluation.html'; });
      window.scrollTo(0,0);
    }
    accueil();
  };
})();
