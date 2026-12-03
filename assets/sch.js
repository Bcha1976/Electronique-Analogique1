/* EA1 — petits schémas SVG pour la banque de questions (style du cours : traits bleu marine, résistances rectangulaires).
 * Toutes les fonctions renvoient une chaîne SVG. Les étiquettes « X_ab » donnent X en italique et « ab » en indice. */
(function(){
  var EA1 = window.EA1 = window.EA1 || {};
  var C = '#1f3a5f', G = '#5b6573', A = '#d9822b';
  function lbl(s){
    if(!s) return '';
    var m = String(s).match(/^([A-Za-zΑ-ωδ]+)(?:_(.+))?$/);
    if(!m) return '<tspan>'+s+'</tspan>';
    var b = m[1], it = /^[A-Za-z]$/.test(b) || /^δ[a-z]$/.test(b);
    return '<tspan font-style="'+(it?'italic':'normal')+'">'+b+'</tspan>'+(m[2]?'<tspan baseline-shift="sub" font-size="72%">'+m[2]+'</tspan>':'');
  }
  function T(x,y,s,o){ o=o||{}; return '<text x="'+x+'" y="'+y+'" font-size="'+(o.fs||14)+'" fill="'+(o.c||C)+'" text-anchor="'+(o.a||'middle')+'" font-family="DejaVu Serif, Georgia, serif">'+(o.raw?s:lbl(s))+'</text>'; }
  function V(x,y,s,a){ return T(x,y,s,{c:G,fs:12.5,a:a||'middle',raw:true}); }
  function W(){ var p=[].slice.call(arguments), d='M'+p[0]+' '+p[1]; for(var i=2;i<p.length;i+=2) d+=' L'+p[i]+' '+p[i+1]; return '<path d="'+d+'" fill="none" stroke="'+C+'" stroke-width="1.8"/>'; }
  function dot(x,y){ return '<circle cx="'+x+'" cy="'+y+'" r="2.8" fill="'+C+'"/>'; }
  function term(x,y){ return '<circle cx="'+x+'" cy="'+y+'" r="3.5" fill="#fff" stroke="'+C+'" stroke-width="1.6"/>'; }
  // résistance horizontale entre x1 et x2 à l'ordonnée y
  function Rh(x1,x2,y,l,v){ var m=(x1+x2)/2; return W(x1,y,m-18,y)+W(m+18,y,x2,y)+'<rect x="'+(m-18)+'" y="'+(y-6)+'" width="36" height="12" fill="#fff" stroke="'+C+'" stroke-width="1.8"/>'+T(m,y-11,l)+(v?V(m,y+22,v):''); }
  // résistance verticale entre y1 et y2 à l'abscisse x (étiquette à droite par défaut)
  function Rv(x,y1,y2,l,v,left){ var m=(y1+y2)/2, a=left?'end':'start', dx=left?-12:12; return W(x,y1,x,m-18)+W(x,m+18,x,y2)+'<rect x="'+(x-6)+'" y="'+(m-18)+'" width="12" height="36" fill="#fff" stroke="'+C+'" stroke-width="1.8"/>'+T(x+dx,m-2,l,{a:a})+(v?V(x+dx,m+14,v,a):''); }
  // source de tension verticale (+ en haut) ; ac : symbole ~
  function Vs(x,y1,y2,l,v,ac,right){ var m=(y1+y2)/2, a=right?'start':'end', dx=right?22:-22;
    return W(x,y1,x,m-15)+W(x,m+15,x,y2)+'<circle cx="'+x+'" cy="'+m+'" r="15" fill="#fff" stroke="'+C+'" stroke-width="1.8"/>'+
      (ac?'<path d="M'+(x-8)+' '+m+' q4 -8 8 0 t8 0" fill="none" stroke="'+C+'" stroke-width="1.6"/>':W(x,m-9,x,m+9))+
      T(x+(right?7:-7),m-17,'+',{fs:12,a:'middle',raw:true})+T(x+dx,m-1,l,{a:a})+(v?V(x+dx,m+14,v,a):''); }
  // source de courant verticale, flèche vers le haut
  function Is(x,y1,y2,l,v,right){ var m=(y1+y2)/2, a=right?'start':'end', dx=right?22:-22;
    return W(x,y1,x,m-15)+W(x,m+15,x,y2)+'<circle cx="'+x+'" cy="'+m+'" r="15" fill="#fff" stroke="'+C+'" stroke-width="1.8"/>'+
      W(x,m+8,x,m-6)+'<path d="M'+(x-4)+' '+(m-4)+' L'+x+' '+(m-10)+' L'+(x+4)+' '+(m-4)+'Z" fill="'+C+'"/>'+T(x+dx,m-1,l,{a:a})+(v?V(x+dx,m+14,v,a):''); }
  // diode verticale, anode en haut (conduit vers le bas)
  function Dv(x,y1,y2,l){ var m=(y1+y2)/2; return W(x,y1,x,m-10)+W(x,m+10,x,y2)+'<path d="M'+(x-10)+' '+(m-10)+' L'+(x+10)+' '+(m-10)+' L'+x+' '+(m+8)+'Z" fill="#fff" stroke="'+C+'" stroke-width="1.8"/>'+W(x-10,m+9,x+10,m+9)+(l?T(x+14,m+4,l,{a:'start'}):''); }
  function Box(x,y,w,h,l){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="#fff" stroke="'+C+'" stroke-width="1.8"/>'+(l?T(x+w/2,y+h/2+5,l,{raw:true,fs:13}):''); }
  // flèche de tension (convention du cours : la pointe indique la borne +), verticale de y2 vers y1 à l'abscisse x
  function Va(x,y1,y2,l,left){ return '<path d="M'+x+' '+(y2-4)+' L'+x+' '+(y1+10)+'" stroke="'+A+'" stroke-width="1.6" fill="none"/><path d="M'+(x-4)+' '+(y1+12)+' L'+x+' '+(y1+3)+' L'+(x+4)+' '+(y1+12)+'Z" fill="'+A+'"/>'+T(x+(left?-8:8),(y1+y2)/2+5,l,{a:left?'end':'start',c:A}); }
  // flèche de courant sur un fil horizontal (vers la droite)
  function Ia(x,y,l,left){ var d = left?-1:1; return '<path d="M'+(x-6*d)+' '+(y-5)+' L'+(x+6*d)+' '+y+' L'+(x-6*d)+' '+(y+5)+'Z" fill="'+A+'"/>'+T(x,y-9,l,{c:A}); }
  function svg(w,h,body){ return '<svg viewBox="0 0 '+w+' '+h+'" width="'+w+'" role="img" aria-label="Schéma du circuit" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>'; }

  var S = EA1.sch = { lbl:lbl, T:T, V:V, W:W, dot:dot, term:term, Rh:Rh, Rv:Rv, Vs:Vs, Is:Is, Dv:Dv, Box:Box, Va:Va, Ia:Ia, svg:svg };

  /* --- Circuits types --- */
  // Boucle : source (ou E0 + es en série) à gauche, R en haut, charge à droite (R, D ou boîte).
  S.boucle = function(o){
    var x0=70, x1=250, yt=30, yb=170, b='';
    if(o.es){ b += Vs(x0,yt,100,o.es,o.esv,true)+Vs(x0,100,yb,o.e||'E_0',o.ev); }
    else b += Vs(x0,yt,yb,o.e||'e',o.ev,o.ac);
    b += W(x0,yt,100,yt)+Rh(100,200,yt,o.R||'R',o.Rv)+W(200,yt,x1,yt)+W(x0,yb,x1,yb);
    if(o.i) b += Ia(222,yt,o.i);
    if(o.load==='D') b += Dv(x1,yt,yb,o.L||'');
    else if(o.load==='X') b += W(x1,yt,x1,80)+Box(x1-22,80,44,40,o.L||'?')+W(x1,120,x1,yb);
    else b += Rv(x1,yt,yb,o.L||'R_L',o.Lv);
    if(o.v) b += Va(x1+48,yt+12,yb-12,o.v);
    return svg(330,200,b);
  };
  // Source réelle de tension (Thévenin) branchée sur des bornes A, B
  S.sourceV = function(o){
    var b = Vs(60,30,150,o.E||'E',o.Ev)+W(60,30,90,30)+Rh(90,170,30,o.R||'R_i',o.Rv)+W(170,30,220,30)+term(220,30)+W(60,150,220,150)+term(220,150)+
      T(232,35,'A',{a:'start',fs:13})+T(232,155,'B',{a:'start',fs:13});
    if(o.i) b += Ia(198,30,o.i);
    if(o.u) b += Va(255,40,140,o.u);
    return svg(300,180,b);
  };
  // Source de Norton : I_N en parallèle avec R_N, bornes A, B
  S.norton = function(o){
    var b = Is(60,30,150,o.I||'I_N',o.Iv)+W(60,30,220,30)+W(60,150,220,150)+Rv(140,30,150,o.R||'R_N',o.Rv)+dot(140,30)+dot(140,150)+term(220,30)+term(220,150)+
      T(232,35,'A',{a:'start',fs:13})+T(232,155,'B',{a:'start',fs:13});
    return svg(270,180,b);
  };
  // Superposition : e – R1 – nœud N ; R2 de N à la masse ; I0 injecte dans N
  S.superpos = function(o){
    var b = Vs(50,30,170,o.e||'e',o.ev)+W(50,30,80,30)+Rh(80,160,30,o.R1||'R_1',o.R1v)+W(160,30,280,30)+dot(190,30)+dot(190,170)+
      Rv(190,30,170,o.R2||'R_2',o.R2v,true)+Is(280,30,170,o.I||'I_0',o.Iv,true)+W(50,170,280,170)+Va(215,42,158,o.x||'x');
    return svg(350,200,b);
  };
  // Quadripôle
  S.quad = function(){
    var b = Box(120,40,120,100,'quadripôle')+W(40,60,120,60)+W(40,120,120,120)+W(240,60,320,60)+W(240,120,320,120)+term(40,60)+term(40,120)+term(320,60)+term(320,120)+
      Ia(80,60,'i_1')+Ia(280,60,'i_2',true)+Va(55,66,114,'u_1',false)+Va(305,66,114,'u_2',true);
    return svg(360,170,b);
  };
  // Mesures : voltmètre en parallèle, ampèremètre en série (deux montages proposés)
  S.mesure = function(){
    function M(x,y,t){ return '<circle cx="'+x+'" cy="'+y+'" r="13" fill="#fff" stroke="'+C+'" stroke-width="1.8"/>'+T(x,y+5,t,{raw:true,fs:13}); }
    var b = Vs(40,30,150,'E')+W(40,30,140,30)+Rv(140,30,150,'R')+W(40,150,140,150)+W(140,50,185,50)+M(185,90,'V')+W(185,50,185,77)+W(185,103,185,130)+W(185,130,140,130)+T(110,185,'(a)',{raw:true,fs:13});
    b += Vs(250,30,150,'E')+W(250,30,300,30)+M(313,30,'A')+W(326,30,360,30)+Rv(360,30,150,'R')+W(250,150,360,150)+T(320,185,'(b)',{raw:true,fs:13});
    return svg(420,200,b);
  };
})();
