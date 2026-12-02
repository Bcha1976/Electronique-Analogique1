/* Quiz d'auto-évaluation EA1 : choix mélangés, correction immédiate, score par chapitre. */
(function(){
  var KEY='ea1-quiz-ch';
  function load(ch){ try{ return JSON.parse(localStorage.getItem(KEY+ch))||{}; }catch(e){ return {}; } }
  function save(ch,st){ try{ localStorage.setItem(KEY+ch,JSON.stringify(st)); }catch(e){} }
  function clear(ch){ try{ localStorage.removeItem(KEY+ch); }catch(e){} }

  // Page de présentation : rappelle le score gardé pour chaque chapitre.
  [].forEach.call(document.querySelectorAll('.qz-hub-s'),function(s){
    var st=load(s.dataset.ch), n=+s.dataset.n, done=0, ok=0;
    Object.keys(st).forEach(function(k){ done++; if(st[k].ok) ok++; });
    if(done) s.textContent='Votre score : '+ok+' / '+done+(done<n?' (sur '+n+' questions, '+(n-done)+' sans réponse)':'');
  });

  var list=document.querySelector('.qz-list'); if(!list) return;
  var ch=list.dataset.ch, st=load(ch), filtre='tout';
  var qs=[].slice.call(list.querySelectorAll('.qz'));
  var bar=document.querySelector('.qz-bar');

  function shuffle(q){
    var ol=q.querySelector('.qz-o'), li=[].slice.call(ol.children);
    for(var i=li.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=li[i]; li[i]=li[j]; li[j]=t; }
    li.forEach(function(x){ ol.appendChild(x); });
  }
  function reset(q){
    [].forEach.call(q.querySelectorAll('.qz-o li'),function(li){
      li.className=''; li.querySelector('.qz-c').disabled=false;
      li.querySelector('.qz-c').removeAttribute('aria-pressed'); li.querySelector('.qz-x').hidden=true; });
    var f=q.querySelector('.qz-f'); f.textContent=''; f.className='qz-f';
    q.querySelector('.qz-all').hidden=true;
  }
  function show(q,i){
    var lis=[].slice.call(q.querySelectorAll('.qz-o li')), pick=null, good=null;
    lis.forEach(function(li){ if(li.dataset.i===String(i)) pick=li; if(li.dataset.ok==='1') good=li;
      li.querySelector('.qz-c').disabled=true; });
    if(!pick) return false;
    var ok=pick===good;
    lis.forEach(function(li){ li.classList.add(li===good?'juste':(li===pick?'faux':'autre')); });
    pick.querySelector('.qz-c').setAttribute('aria-pressed','true');
    pick.querySelector('.qz-x').hidden=false; good.querySelector('.qz-x').hidden=false;
    var f=q.querySelector('.qz-f');
    f.className='qz-f '+(ok?'ok':'ko');
    f.textContent=ok?'Juste.':'Faux. La bonne réponse est en vert, avec son explication.';
    q.querySelector('.qz-all').hidden=false;
    return ok;
  }
  function score(){
    var n=0, done=0, ok=0, ne=0, de=0, oke=0;
    qs.forEach(function(q){
      if(filtre!=='tout'&&q.dataset.t!==filtre) return;
      var r=st[q.id], e=q.dataset.t==='E'; n++; if(e) ne++;
      if(r){ done++; if(r.ok) ok++; if(e){ de++; if(r.ok) oke++; } }
    });
    bar.querySelector('.qz-s-all').textContent=ok+' / '+done;
    bar.querySelector('.qz-s-e').textContent=(filtre!=='A'&&ne)?'Essentiel : '+oke+' / '+de:'';
    bar.querySelector('.qz-s-done').textContent=done<n?(n-done)+' question'+(n-done>1?'s':'')+' sans réponse':'Toutes les questions affichées ont une réponse.';
  }

  qs.forEach(function(q){
    shuffle(q);
    if(st[q.id]) show(q,st[q.id].i);
    q.querySelector('.qz-o').addEventListener('click',function(e){
      var b=e.target.closest('.qz-c'); if(!b||b.disabled) return;
      var li=b.parentNode, ok=show(q,li.dataset.i);
      st[q.id]={i:+li.dataset.i,ok:ok}; save(ch,st); score();
    });
    q.querySelector('.qz-all').addEventListener('click',function(){
      [].forEach.call(q.querySelectorAll('.qz-x'),function(x){ x.hidden=false; }); this.hidden=true;
    });
  });

  bar.querySelector('.qz-filt').addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b) return;
    if(b.classList.contains('qz-reset')){
      st={}; clear(ch); qs.forEach(function(q){ reset(q); shuffle(q); }); score();
      var top=document.querySelector('.qz-idee'); if(top) top.scrollIntoView({behavior:'smooth',block:'start'});
      return;
    }
    filtre=b.dataset.f;
    [].forEach.call(this.querySelectorAll('[data-f]'),function(x){ x.classList.toggle('on',x===b); });
    qs.forEach(function(q){ q.hidden=filtre!=='tout'&&q.dataset.t!==filtre; });
    score();
  });
  score();
})();
