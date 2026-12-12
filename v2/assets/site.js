// Électronique Analogique 1 : navigateur, progression de lecture, filtre des sections, chargement des interactifs (repris du site « Semiconductor Devices Physics » v2).
(function(){
  var side=document.getElementById('side'), menu=document.getElementById('menu'), veil=document.getElementById('veil');
  function close(){side.classList.remove('open');document.body.style.overflow='';}
  if(menu&&side){
    menu.onclick=function(){side.classList.add('open');document.body.style.overflow='hidden';};
    side.querySelector('.side-close').onclick=close;
    if(veil)veil.onclick=close;
    side.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&a.hash&&a.pathname===location.pathname)close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  }
  // in a chapter button, the title follows the link and the arrow folds
  [].forEach.call(document.querySelectorAll('.nc summary .nc-a'),function(a){
    a.addEventListener('click',function(e){e.stopPropagation();});
  });

  var inner=side&&side.querySelector('.side-in'), on=side&&side.querySelector('.nc.on');
  if(inner&&on){inner.scrollTop=Math.max(0,on.offsetTop-110);}

  // reading progress + current section
  var bar=document.getElementById('readbar'), prog=document.getElementById('prog'), progtxt=document.getElementById('progtxt');
  var links=[].slice.call(document.querySelectorAll('.nc.on .toc a'));
  var map={};links.forEach(function(a){map[decodeURIComponent(a.hash.slice(1))]=a;});
  var heads=[].slice.call(document.querySelectorAll('.course h2[id], .course .coursepart[id]')).filter(function(h){return map[h.id];});
  var last=null;
  function upd(){
    var d=document.documentElement, max=d.scrollHeight-window.innerHeight, f=max>0?Math.min(1,window.scrollY/max):0;
    if(bar)bar.style.width=(f*100)+'%';
    if(prog)prog.style.width=(f*100)+'%';
    if(progtxt)progtxt.textContent=Math.round(f*100)+'%';
    if(!heads.length)return;
    var y=140,cur=null;
    for(var i=0;i<heads.length;i++){if(heads[i].getBoundingClientRect().top<=y)cur=heads[i];}
    if(cur!==last){
      links.forEach(function(a){a.classList.remove('cur');});
      if(cur){var a=map[cur.id];a.classList.add('cur');
        if(inner&&window.innerWidth>980){var r=a.getBoundingClientRect(),R=inner.getBoundingClientRect();
          if(r.top<R.top+60||r.bottom>R.bottom-20)inner.scrollTop+=r.top-R.top-R.height/3;}}
      last=cur;
    }
  }
  window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();

  // filter the navigator
  var filt=document.getElementById('filter');
  if(filt){
    var chaps=[].slice.call(side.querySelectorAll('.chaps>.nc'));
    var saved=chaps.map(function(li){var d=li.querySelector('details');return d?d.open:false;});
    var norm=function(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');};
    filt.addEventListener('input',function(){
      var q=norm(filt.value.trim());
      chaps.forEach(function(li,k){
        var d=li.querySelector('details'), items=[].slice.call(li.querySelectorAll('.toc li'));
        if(!q){li.classList.remove('hide');items.forEach(function(x){x.classList.remove('hide');});if(d)d.open=saved[k];return;}
        var any=false;
        items.forEach(function(x){if(x.classList.contains('tp'))return;
          var ok=norm(x.textContent).indexOf(q)>=0;x.classList.toggle('hide',!ok);if(ok)any=true;});
        items.forEach(function(x){if(!x.classList.contains('tp'))return;
          var self=norm(x.querySelector('.tp-h').textContent).indexOf(q)>=0;
          if(self)[].forEach.call(x.querySelectorAll('li'),function(y){y.classList.remove('hide');});
          var vis=self||[].some.call(x.querySelectorAll('li'),function(y){return !y.classList.contains('hide');});
          x.classList.toggle('hide',!vis);if(vis)any=true;});
        var hit=any||norm(li.querySelector('.nc-t').textContent).indexOf(q)>=0;
        li.classList.toggle('hide',!hit);
        if(d)d.open=any;
      });
    });
  }

  // exercises: open / fold all
  [].forEach.call(document.querySelectorAll('.ex-tools .tbtn'),function(b){
    b.onclick=function(){var open=b.getAttribute('data-act')==='open';
      [].forEach.call(document.querySelectorAll('.exo details'),function(d){d.open=open;});};
  });
  // open a folded block when a link points inside it
  function reveal(){if(!location.hash)return;var t=null;try{t=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch(e){}
    while(t){if(t.tagName==='DETAILS')t.open=true;t=t.parentElement;}}
  window.addEventListener('hashchange',reveal);reveal();

  // long inline formulas: scroll sideways inside the column
  function fit(){[].forEach.call(document.querySelectorAll('.course .katex'),function(k){
    if(k.parentElement.classList.contains('katex-display'))return;
    k.classList.remove('wide');var c=k.closest('p,li,td,div');if(!c)return;
    if(k.getBoundingClientRect().width>c.getBoundingClientRect().width)k.classList.add('wide');});}
  window.addEventListener('load',fit);window.addEventListener('resize',fit);

  // interactives: mount when they come near the screen
  var boxes=[].slice.call(document.querySelectorAll('.ix[data-ix]'));
  function mount(el){
    if(el.getAttribute('data-mounted'))return;var id=el.getAttribute('data-ix');
    if(!(window.IX&&window.IX[id]))return;
    el.setAttribute('data-mounted','1');el.innerHTML='';
    var keep=anchorKeep();
    try{window.IX[id](el);}catch(e){el.innerHTML='<div class="ix-loading">Cet interactif n’a pas pu démarrer.</div>';if(window.console)console.error(e);}
  }
  boxes.forEach(function(el){el.innerHTML='<div class="ix-loading">Chargement de l’interactif…</div>';});
  // keep a #hash target in place while interactives above it grow (first seconds after load)
  var t0=Date.now(), userMoved=false;
  ['wheel','touchstart','keydown','mousedown'].forEach(function(ev){window.addEventListener(ev,function(){userMoved=true;},{passive:true});});
  function anchorKeep(){
    if(!location.hash||userMoved||Date.now()-t0>6000)return null;
    var t=null;try{t=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch(e){}
    if(!t)return null;
    setTimeout(function(){document.documentElement.style.scrollBehavior='auto';t.scrollIntoView();document.documentElement.style.scrollBehavior='';},60);
    return t;
  }
  function start(){
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){mount(e.target);io.unobserve(e.target);}});},{rootMargin:'600px 0px'});
      boxes.forEach(function(el){io.observe(el);});
    }else boxes.forEach(mount);
  }
  if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();

// Application installable : enregistre le service worker (racine du site) et gère le bouton « Installer l'application » de l'accueil.
(function(){
  var me=document.currentScript||document.querySelector('script[src$="assets/site.js"]');
  if('serviceWorker' in navigator&&me&&location.protocol!=='file:'){
    var root=new URL('../'+(/\/en\/assets\/site\.js/.test(me.src)?'../':''),me.src).href;
    window.addEventListener('load',function(){navigator.serviceWorker.register(root+'sw.js',{scope:root,updateViaCache:'none'}).then(function(r){r.update().catch(function(){});}).catch(function(){});});
  }
  var btn=document.getElementById('install-app'), hint=document.getElementById('install-hint'), ev=null;
  if(!btn)return;
  var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  if(standalone)return;
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();ev=e;btn.hidden=false;});
  window.addEventListener('appinstalled',function(){ev=null;btn.hidden=true;if(hint)hint.hidden=true;});
  if(ios&&hint)btn.hidden=false;
  btn.addEventListener('click',function(){
    if(ev){ev.prompt();ev.userChoice.then(function(){ev=null;btn.hidden=true;});}
    else if(hint)hint.hidden=!hint.hidden;
  });
})();

// Application installée : tout le cours de la langue est gardé hors ligne, et les PDF s'ouvrent aussi hors ligne sur Android.
(function(){
  var me=document.querySelector('script[src$="assets/site.js"]');
  var app=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
  if(!me||!('serviceWorker' in navigator))return;
  var en=/\/en\/assets\/site\.js/.test(me.src), root=new URL(en?'../../':'../',me.src).href, base=en?root+'en/':root;
  var fr=(document.documentElement.lang||'fr').indexOf('en')!==0;
  // Tout le cours est enregistré dès l'installation (et repris au lancement de l'application s'il a été interrompu),
  // puis vérifié au plus une fois par jour. La date n'est notée qu'à la fin, donc un arrêt en cours reprend au lancement suivant.
  var key='ea1-warm3:'+base, last=0, note=null, shown=false, pct=0;try{last=+localStorage.getItem(key)||0;}catch(e){}
  function show(t){
    if(!note){note=document.createElement('div');note.setAttribute('role','status');
      note.style.cssText='position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:90;max-width:92vw;padding:9px 14px;border-radius:8px;background:#0f3b45;color:#fff;font:600 13.5px "DejaVu Sans","Segoe UI",system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.25)';
      document.body.appendChild(note);}
    note.textContent=t;
  }
  navigator.serviceWorker.addEventListener('message',function(e){
    var d=e.data||{};if(d.base!==base)return;
    if(d.type==='warm-progress'&&shown)show((fr?'Enregistrement du cours pour l’utilisation hors ligne… ':'Saving the course for offline use… ')+(pct=Math.max(pct,Math.min(99,Math.round(100*d.done/Math.max(1,d.total)))))+' %');
    if(d.type==='warm-done'){try{localStorage.setItem(key,String(Date.now()));}catch(x){}
      if(shown){show(fr?'Cours enregistré : il s’ouvre maintenant sans connexion.':'Course saved: it now opens without a connection.');setTimeout(function(){if(note)note.remove();note=null;},5000);}}
  });
  function warm(){shown=!last;if(shown)show(fr?'Enregistrement du cours pour l’utilisation hors ligne…':'Saving the course for offline use…');
    navigator.serviceWorker.ready.then(function(r){if(r.active)r.active.postMessage({type:'warm',base:base});});}
  window.addEventListener('appinstalled',warm);
  if(!app)return;
  if(Date.now()-last>864e5)warm();
  // Sur Android, Chrome confie les PDF à son gestionnaire de téléchargements, qui ignore le cache de l'application :
  // on lit donc le PDF nous-mêmes (cache ou réseau) et on l'enregistre, il s'ouvre ensuite dans le lecteur PDF du téléphone.
  if(!/android/i.test(navigator.userAgent))return;
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey)return;
    var u=new URL(a.getAttribute('href'),location.href);
    if(u.origin!==location.origin||!/\.pdf$/i.test(u.pathname))return;
    e.preventDefault();
    document.documentElement.style.cursor='progress';
    fetch(u.href).then(function(r){if(!r.ok)throw 0;return r.blob();}).then(function(b){
      var l=document.createElement('a'),url=URL.createObjectURL(new Blob([b],{type:'application/pdf'}));
      l.href=url;l.download=decodeURIComponent(u.pathname.split('/').pop());document.body.appendChild(l);l.click();l.remove();
      setTimeout(function(){URL.revokeObjectURL(url);},60000);
    }).catch(function(){location.href=u.href;}).then(function(){document.documentElement.style.cursor='';});
  });
})();

// Explorateurs (.lab) : bouton plein écran. En paysage, réglages à gauche et figures à droite, tout sur un écran ;
// en portrait, la page de l'explorateur défile. API Fullscreen quand elle existe, sinon l'explorateur couvre la page (iPhone).
(function(){
  var EN=(document.documentElement.lang||'fr').indexOf('en')===0;
  var T=EN?['⛶ Full screen','✕ Exit']:['⛶ Plein écran','✕ Quitter'];
  function css(){
    if(document.getElementById('xst-css'))return;
    var s=document.createElement('style');s.id='xst-css';
    s.textContent=[
      '.lab h3 .xst-b{float:right;font:600 13px var(--sans,system-ui);padding:4px 10px;border:1px solid #1F3A5F;border-radius:6px;background:#fff;color:#1F3A5F;cursor:pointer;margin-left:10px}',
      '.lab.xst-on{position:fixed!important;inset:0;z-index:9999;margin:0!important;max-width:none!important;width:auto!important;border-radius:0!important;background:#fff;padding:8px 10px!important;overflow:auto}',
      '.lab.xst-on h3{margin:0 0 6px!important;font-size:16px!important}',
      '.lab.xst-on>p,.lab.xst-on .xst-l>p{display:none}',
      '@media (orientation:landscape){',
      '.lab.xst-on{display:grid;grid-template-columns:minmax(230px,27%) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);gap:6px 12px;overflow:hidden}',
      '.lab.xst-on>h3{grid-column:1/3}',
      '.lab.xst-on>.xst-l{grid-column:1;overflow:auto;min-height:0;font-size:13px}',
      '.lab.xst-on>.xst-r{grid-column:2;display:flex;flex-direction:column;gap:6px;min-height:0}',
      '.lab.xst-on>.xst-r>*{flex:1 1 0;min-height:0;margin:0!important;display:flex;flex-direction:column}',
      '.lab.xst-on>.xst-r>div canvas{flex:1 1 auto;min-height:0;width:100%!important;height:100%!important;object-fit:contain}',
      '.lab.xst-on>.xst-r>canvas{flex:1 1 0;min-height:0;width:100%!important;height:auto!important;object-fit:contain}',
      '.lab.xst-on>.xst-r>canvas[data-noghost]{flex:.75 1 0}',
      '.lab.xst-on .xst-l .ctrls,.lab.xst-on .xst-l .vals{grid-template-columns:1fr!important;display:grid;gap:4px!important}',
      '.lab.xst-on .xst-l .vals{grid-template-columns:1fr 1fr!important}',
      '.lab.xst-on .xst-l .val{padding:4px 6px!important}',
      '.lab.xst-on .xst-l .presets{display:flex;flex-wrap:wrap;gap:4px}',
      '.lab.xst-on .xst-l .presets button{padding:3px 7px;font-size:12px}',
      '}',
      'body.xst-lock{overflow:hidden}',
      '.lab canvas.ghost,.lab .ghost-note{display:none!important}' /* état précédent en pâle : retiré (révision 2026-12) */
    ].join('');
    document.head.appendChild(s);
  }
  function setup(lab){
    var h=lab.querySelector('h3');if(!h||h.querySelector('.xst-b')||lab.querySelector('.ix[data-ix]'))return;
    var b=document.createElement('button');b.type='button';b.className='xst-b';b.textContent=T[0];h.appendChild(b);
    var fake=false,saved=null;
    function wrap(){ // range les blocs : réglages à gauche, blocs contenant une figure à droite
      if(saved)return;
      saved=[].slice.call(lab.children);
      var l=document.createElement('div'),r=document.createElement('div');l.className='xst-l';r.className='xst-r';
      saved.forEach(function(c){ if(c===h)return; (c.querySelector&&c.querySelector('canvas,svg')&&!c.classList.contains('ctrls')||c.tagName==='CANVAS'?r:l).appendChild(c); });
      lab.appendChild(l);lab.appendChild(r);
    }
    function unwrap(){
      if(!saved)return;
      saved.forEach(function(c){lab.appendChild(c);});
      [].slice.call(lab.querySelectorAll(':scope>.xst-l,:scope>.xst-r')).forEach(function(n){n.remove();});
      saved=null;
    }
    function api(){return document.fullscreenElement||document.webkitFullscreenElement;}
    function sync(){
      var on=api()===lab||fake;
      if(on)wrap();else unwrap();
      lab.classList.toggle('xst-on',on);document.body.classList.toggle('xst-lock',on);
      b.textContent=on?T[1]:T[0];
      window.dispatchEvent(new Event('resize'));
      if(!on)lab.scrollIntoView({block:'start'});
    }
    b.addEventListener('click',function(){
      if(api()===lab){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return;}
      if(fake){fake=false;sync();return;}
      var req=lab.requestFullscreen||lab.webkitRequestFullscreen;
      if(req){var p=req.call(lab);if(p&&p.then)p.then(function(){try{screen.orientation.lock('landscape').catch(function(){});}catch(e){}},function(){fake=true;sync();});}
      else{fake=true;sync();}
    });
    document.addEventListener('fullscreenchange',sync);document.addEventListener('webkitfullscreenchange',sync);
    document.addEventListener('keydown',function(e){if(fake&&e.key==='Escape'){fake=false;sync();}});
  }
  function init(){css();[].slice.call(document.querySelectorAll('.lab')).forEach(setup);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
