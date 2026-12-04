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
  // Pages anglaises (<html lang="en">) : les quelques mots des schémas sont traduits.
  var EN = document.documentElement.lang === 'en';
  var MOTS = { 'Schéma du circuit':'Circuit diagram', 'quadripôle':'two-port', 'étage':'stage', 'étage 1':'stage 1', 'étage 2':'stage 2', 'vers la charge':'to the load' };
  function tr(s){ return (EN && MOTS[s]) || s; }
  function T(x,y,s,o){ o=o||{}; return '<text x="'+x+'" y="'+y+'" font-size="'+(o.fs||14)+'" fill="'+(o.c||C)+'" text-anchor="'+(o.a||'middle')+'" font-family="DejaVu Serif, Georgia, serif">'+(o.raw?tr(s):lbl(s))+'</text>'; }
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
      (ac==='sq'?'<path d="M'+(x-9)+' '+(m+4)+' h4 v-8 h5 v8 h5 v-8 h4" fill="none" stroke="'+C+'" stroke-width="1.6"/>':ac?'<path d="M'+(x-8)+' '+m+' q4 -8 8 0 t8 0" fill="none" stroke="'+C+'" stroke-width="1.6"/>':W(x,m-9,x,m+9))+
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
  function svg(w,h,body){ return '<svg viewBox="0 0 '+w+' '+h+'" width="'+w+'" role="img" aria-label="'+tr('Schéma du circuit')+'" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>'; }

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
    else if(o.load==='C') b += S.Cv(x1,yt,yb,o.L||'C',o.Lv);
    else if(o.load==='X') b += W(x1,yt,x1,80)+Box(x1-22,80,44,40,o.L||'?')+W(x1,120,x1,yb);
    else b += Rv(x1,yt,yb,o.L||'R_L',o.Lv);
    var vx = o.load==='C' ? x1+75 : x1+48;
    if(o.v) b += Va(vx,yt+12,yb-12,o.v);
    return svg(o.load==='C'?360:330,200,b);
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

  /* ===== Briques ajoutées pour les chapitres 2 à 5 ===== */
  function P(d,w,f){ return '<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+C+'" stroke-width="'+(w||1.8)+'"/>'; }
  // plusieurs symboles séparés par des espaces : « g_m v_be »
  function TX(x,y,s,o){ o=o||{}; return T(x,y,String(s).split(' ').map(lbl).join(' '),{a:o.a,c:o.c,fs:o.fs,raw:true}); }
  // condensateur vertical / horizontal
  function Cv(x,y1,y2,l,v,left){ var m=(y1+y2)/2, a=left?'end':'start', dx=left?-17:17;
    return W(x,y1,x,m-5)+W(x,m+5,x,y2)+P('M'+(x-12)+' '+(m-5)+' H'+(x+12)+' M'+(x-12)+' '+(m+5)+' H'+(x+12),2.4)+T(x+dx,m+1,l,{a:a})+(v?V(x+dx,m+16,v,a):''); }
  function Ch(x1,x2,y,l,v,below){ var m=(x1+x2)/2;
    return W(x1,y,m-5,y)+W(m+5,y,x2,y)+P('M'+(m-5)+' '+(y-12)+' V'+(y+12)+' M'+(m+5)+' '+(y-12)+' V'+(y+12),2.4)+(below?T(m,y+31,l):T(m,y-17,l)+(v?V(m,y+28,v):'')); }
  // bobine verticale
  function Lv(x,y1,y2,l,v,left){ var m=(y1+y2)/2, a=left?'end':'start', dx=left?-14:17, d='M'+x+' '+(m-24);
    for(var k=0;k<4;k++) d+=' a6 6 0 0 1 0 12';
    return W(x,y1,x,m-24)+W(x,m+24,x,y2)+P(d)+T(x+dx,m+1,l,{a:a})+(v?V(x+dx,m+16,v,a):''); }
  // diode entre deux points quelconques, anode en (x1,y1) ; lo = {dx,dy,a} pour l'étiquette
  function Dl(x1,y1,x2,y2,l,lo){ var dx=x2-x1, dy=y2-y1, L=Math.sqrt(dx*dx+dy*dy), ang=Math.atan2(dy,dx)*180/Math.PI, m=L/2;
    var g='<g transform="translate('+x1+' '+y1+') rotate('+ang+')">'+W(0,0,m-10,0)+W(m+10,0,L,0)+P('M'+(m-10)+' -10 L'+(m-10)+' 10 L'+(m+8)+' 0Z',1.8,'#fff')+W(m+9,-10,m+9,10)+'</g>';
    if(l){ lo=lo||{}; g+=T((x1+x2)/2+(lo.dx||0),(y1+y2)/2+(lo.dy!=null?lo.dy:-14),l,{a:lo.a||'middle'}); }
    return g; }
  function Dh(x1,x2,y,l){ return Dl(x1,y,x2,y,l); }
  function Dvu(x,y1,y2,l){ return Dl(x,y2,x,y1,l,{dx:16,dy:4,a:'start'}); }   // verticale, anode en bas
  // diode Zener verticale, cathode en haut
  function Zv(x,y1,y2,l,v){ var m=(y1+y2)/2;
    return W(x,y1,x,m-9)+W(x,m+10,x,y2)+P('M'+(x-10)+' '+(m+10)+' L'+(x+10)+' '+(m+10)+' L'+x+' '+(m-8)+'Z',1.8,'#fff')+P('M'+(x-14)+' '+(m-13)+' L'+(x-10)+' '+(m-9)+' L'+(x+10)+' '+(m-9)+' L'+(x+14)+' '+(m-5))+(l?T(x+18,m+2,l,{a:'start'}):'')+(v?V(x+18,m+17,v,'start'):''); }
  function gnd(x,y){ return W(x,y,x,y+7)+W(x-11,y+7,x+11,y+7)+W(x-7,y+11,x+7,y+11)+W(x-3,y+15,x+3,y+15); }
  // interrupteur ouvert horizontal
  function Sw(x1,x2,y,l){ var m=(x1+x2)/2; return W(x1,y,m-14,y)+W(m+14,y,x2,y)+W(m-14,y,m+11,y-15)+term(m-14,y)+term(m+14,y)+(l?T(m,y-21,l):''); }
  // flèche de courant verticale (vers le bas), étiquette à droite
  function Iv(x,y,l){ return '<path d="M'+(x-5)+' '+(y-6)+' L'+x+' '+(y+6)+' L'+(x+5)+' '+(y-6)+'Z" fill="'+A+'"/>'+T(x+10,y+5,l,{a:'start',c:A}); }
  // petite flèche de liaison (schéma-bloc) : pointe en (x,y), direction d = 'r','l','u','d'
  function Ar(x,y,d){ var p={r:[-8,-4,-8,4],l:[8,-4,8,4],u:[-4,8,4,8],d:[-4,-8,4,-8]}[d];
    return '<path d="M'+x+' '+y+' L'+(x+p[0])+' '+(y+p[1])+' L'+(x+p[2])+' '+(y+p[3])+'Z" fill="'+C+'"/>'; }
  // amplificateur opérationnel : entrées (x, y−15) et (x, y+15), sortie (x+62, y) ; plusTop : + en haut
  function AOP(x,y,plusTop){ return P('M'+x+' '+(y-32)+' L'+x+' '+(y+32)+' L'+(x+62)+' '+y+'Z',1.8,'#fff')+
      T(x+10,y-10,plusTop?'+':'−',{raw:true,fs:16})+T(x+10,y+21,plusTop?'−':'+',{raw:true,fs:16}); }
  // transistor npn : base (x−22, y), collecteur (x+16, y−30), émetteur (x+16, y+30) ; flip : base à droite
  function Q(x,y,flip){ var s=flip?-1:1, xc=x+16*s, xb=x-22*s;
    var ux=16*s/19.42, uy=11/19.42, tx=x+13*s, ty=y+7+11*13/16, bx=tx-8*ux, by=ty-8*uy;
    return W(xb,y,x,y)+P('M'+x+' '+(y-15)+' V'+(y+15),3.2)+W(x,y-7,xc,y-18,xc,y-30)+W(x,y+7,xc,y+18,xc,y+30)+
      '<path d="M'+tx+' '+ty+' L'+(bx-4.4*uy)+' '+(by+4.4*ux)+' L'+(bx+4.4*uy)+' '+(by-4.4*ux)+'Z" fill="'+C+'"/>'; }
  // npn tourné pour la base commune : émetteur à gauche (x−30, y−16), collecteur à droite (x+30, y−16), base en bas (x, y+22)
  function Qcb(x,y){ return '<g transform="matrix(0 -1 -1 0 '+x+' '+y+')">'+Q(0,0)+'</g>'; }
  // source commandée (losange) verticale : kind 'i' (courant vers le bas) ou 'v' (+ en haut)
  function Gs(x,y1,y2,l,kind,left){ var m=(y1+y2)/2, a=left?'end':'start', dx=left?-20:20;
    var b=W(x,y1,x,m-16)+W(x,m+16,x,y2)+P('M'+x+' '+(m-16)+' L'+(x+14)+' '+m+' L'+x+' '+(m+16)+' L'+(x-14)+' '+m+'Z',1.8,'#fff');
    b += kind==='v' ? T(x,m-2,'+',{raw:true,fs:11})+T(x,m+11,'−',{raw:true,fs:12}) : W(x,m-9,x,m+3)+'<path d="M'+(x-4)+' '+(m+2)+' L'+x+' '+(m+9)+' L'+(x+4)+' '+(m+2)+'Z" fill="'+C+'"/>';
    return b+TX(x+dx,m+5,l,{a:a}); }
  function dash(x,y,w,h){ return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="none" stroke="'+G+'" stroke-width="1.2" stroke-dasharray="5 4"/>'; }
  function rail(x1,x2,y,v){ return W(x1,y,x2,y)+term(x2,y)+T(x2+9,y+5,'V_CC',{a:'start'})+(v?V(x2+9,y+25,v,'start'):''); }
  function svgm(w,h,b){ return svg(w+30,h,'<g transform="translate(30 0)">'+b+'</g>'); }
  [['P',P],['TX',TX],['Cv',Cv],['Ch',Ch],['Lv',Lv],['Dl',Dl],['Dh',Dh],['Dvu',Dvu],['Zv',Zv],['gnd',gnd],['Sw',Sw],['Iv',Iv],['Ar',Ar],['AOP',AOP],['Q',Q],['Qcb',Qcb],['Gs',Gs],['dash',dash],['rail',rail]].forEach(function(e){ S[e[0]]=e[1]; });

  /* --- Chapitre 2 --- */
  // RC attaqué par un signal carré, sortie sur C
  S.rc = function(o){ o=o||{}; // marge de 30 px à gauche pour les valeurs longues de la source (« 0 → 12 V »)
    return S.boucle({load:'C',ac:o.ac||'sq',e:o.e||'u_e',ev:o.ev,R:'R',Rv:o.Rv,L:'C',Lv:o.Cv,v:o.v||'u_C',i:o.i})
      .replace(/viewBox="0 0 (\d+) (\d+)" width="(\d+)"/, function(_, w, h){ return 'viewBox="-30 0 '+(+w+30)+' '+h+'" width="'+(+w+30)+'"'; }); };
  // Oscillateur à relaxation : comparateur à seuils (R1, R2) et RC
  S.relax = function(o){ o=o||{};
    var b = AOP(150,100,false)+W(212,100,320,100)+dot(270,100)+term(320,100)+T(330,105,'u_s',{a:'start'})+
      W(270,100,270,40)+Rh(115,270,40,'R',o.Rv)+W(115,40,115,85,150,85)+dot(115,85)+Cv(115,85,235,'C',o.Cv,true)+
      Rv(270,100,170,'R_2',o.R2v)+Rv(270,170,235,'R_1',o.R1v)+dot(270,170)+W(150,115,135,115,135,170,270,170)+
      W(115,235,270,235)+gnd(190,235)+Va(35,95,225,'u_C',true);
    return svg(370,260,b); };
  // Boucle de rétroaction (schéma-bloc), signe '−' ou '+'
  S.retro = function(o){ o=o||{}; var sg=o.signe||'−';
    var b = W(20,70,68,70)+Ar(68,70,'r')+T(22,60,'u_e',{a:'start'})+'<circle cx="80" cy="70" r="12" fill="#fff" stroke="'+C+'" stroke-width="1.8"/>'+
      T(62,62,'+',{raw:true,fs:13})+T(96,100,sg,{raw:true,fs:15})+W(92,70,130,70)+Ar(130,70,'r')+Box(130,48,60,44,o.A||'A')+
      W(190,70,250,70)+Ar(250,70,'r')+dot(225,70)+T(252,60,'u_s',{a:'end'})+
      W(225,70,225,140,190,140)+Ar(190,140,'l')+Box(130,120,60,40,o.k||'k')+W(130,140,80,140,80,82)+Ar(80,82,'u');
    return svg(270,175,b); };

  /* --- Chapitre 3 --- */
  // Redressement simple alternance ; o.C : détecteur de crête
  S.demi = function(o){ o=o||{};
    var b = Vs(50,30,190,o.e||'v_e',o.ev,true)+W(50,30,90,30)+Dh(90,170,30,'D')+W(170,30,260,30)+W(50,190,260,190)+Rv(260,30,190,o.L||'R',o.Lv);
    if(o.C) b += Cv(180,30,190,'C',o.Cv)+dot(180,30)+dot(180,190);
    return svgm(370,215,b+Va(325,42,178,o.v||'v_s')); };
  S.doubleur = function(o){ o=o||{};
    var b = Vs(50,30,190,'v_e',o.ev,true)+W(50,30,80,30)+Ch(80,140,30,'C_1')+W(140,30,160,30)+dot(160,30)+Dvu(160,30,190,'D_1')+Dh(160,250,30,'D_2')+
      W(250,30,280,30)+Cv(280,30,190,'C_2')+W(50,190,280,190)+dot(160,190);
    return svgm(370,215,b+Va(325,42,178,'v_s')); };
  S.clamper = function(o){ o=o||{};
    var b = Vs(50,30,190,'v_e',o.ev,true)+W(50,30,80,30)+Ch(80,160,30,'C')+W(160,30,260,30)+dot(200,30)+Dvu(200,30,190,'D')+W(50,190,260,190)+dot(200,190)+term(260,30)+term(260,190);
    return svgm(330,215,b+Va(285,42,178,'v_s')); };
  S.rouelibre = function(o){ o=o||{};
    var b = Vs(50,30,200,'E',o.Ev)+W(50,30,290,30)+Rv(220,30,95,'r_L',o.rv)+Lv(220,95,160,'L',o.Lv)+W(220,160,290,160)+W(220,160,220,200,170,200)+Sw(100,170,200,'K')+W(100,200,50,200)+
      dot(220,30)+dot(220,160)+Dvu(290,30,160,'D')+dash(195,38,80,128);
    return svgm(350,230,b); };
  S.ecreteur = function(o){ o=o||{};
    var b = Vs(50,30,200,'v_e',o.ev,true)+W(50,30,80,30)+Rh(80,160,30,'R',o.Rv)+W(160,30,260,30)+dot(200,30)+Dv(200,30,110,'D')+Vs(200,110,200,'V_p',o.Vpv,false,true)+
      W(50,200,260,200)+dot(200,200)+term(260,30)+term(260,200);
    return svgm(340,225,b+Va(290,42,188,'v_s')); };
  S.zener = function(o){ o=o||{};
    var b = Vs(50,30,190,'E',o.Ev)+W(50,30,80,30)+Rh(80,160,30,'R_S',o.Rv)+W(160,30,280,30)+dot(200,30)+Zv(200,30,190,'D_Z',o.Zv)+Rv(280,30,190,'R_L',o.Lv)+W(50,190,280,190)+dot(200,190);
    return svgm(350,215,b); };
  S.graetz = function(o){ o=o||{};
    var b = Dl(100,110,170,40,'D_1',{dx:-14,dy:-6,a:'end'})+Dl(240,110,170,40,'D_2',{dx:14,dy:-6,a:'start'})+Dl(170,180,100,110,'D_3',{dx:-14,dy:16,a:'end'})+Dl(170,180,240,110,'D_4',{dx:14,dy:16,a:'start'})+
      dot(100,110)+dot(240,110)+dot(170,40)+dot(170,180)+
      Vs(40,70,150,'v_e',o.ev,true)+W(40,70,70,70,70,110,100,110)+W(40,150,40,230,270,230,270,110,240,110)+
      W(170,40,170,20,330,20)+Rv(330,20,200,'R_L',o.Lv)+W(330,200,170,200,170,180);
    return svgm(410,245,b+Va(375,32,188,'v_s')); };
  S.precision = function(o){ o=o||{};
    var b = AOP(130,100,false)+W(192,100,205,100)+Dh(205,265,100,'D')+W(265,100,280,100)+dot(280,100)+W(280,100,280,45,110,45,110,85,130,85)+
      Rv(280,100,220,'R_L',o.Lv)+Vs(50,115,220,'v_e',o.ev,true)+W(50,115,130,115)+W(50,220,280,220);
    return svgm(360,245,b+Va(322,112,208,'v_s')); };

  /* --- Chapitre 4 --- */
  // Montage générique : V_BB, R_B sur la base ; V_CC, R_C sur le collecteur
  S.generique = function(o){ o=o||{};
    var b = Vs(60,140,230,'V_BB',o.VBBv)+Rh(60,148,140,'R_B',o.RBv)+Q(170,140)+Rv(186,30,110,'R_C',o.RCv)+W(186,170,186,230)+
      W(186,30,320,30)+Vs(320,30,230,'V_CC',o.VCCv,false,true)+W(60,230,320,230)+dot(186,230);
    if(o.vce) b += Va(232,112,168,'V_CE');
    if(o.ib) b += Ia(140,140,'I_B');
    return svg(410,255,b); };
  // Circuits de polarisation : type 'fixe' (R_B), 'RE' (R_B et R_E), 'pont' (R_1, R_2, R_E), 'zener' (R_Z, D_Z, R_E, charge R_L)
  S.polar = function(o){ o=o||{}; var t=o.type||'pont', b = rail(90,250,30,o.VCCv)+W(90,150,148,150)+Q(170,150);
    b += Rv(90,30,150,t==='pont'?'R_1':t==='zener'?'R_Z':'R_B',o.R1v);
    if(t==='pont') b += Rv(90,150,250,'R_2',o.R2v)+dot(90,150);
    else if(t==='zener') b += Zv(90,150,250,'D_Z',o.Zv)+dot(90,150);
    b += Rv(186,30,120,t==='zener'?'R_L':'R_C',o.RCv)+dot(186,30);
    b += (t==='fixe') ? W(186,180,186,250) : Rv(186,180,250,'R_E',o.REv);
    if(t==='pont'||t==='zener') b += W(90,250,186,250);
    b += gnd(186,250);
    if(o.vce) b += Va(226,122,178,'V_CE');
    return svg(340,275,b); };
  // Miroir de courant
  S.miroir = function(o){ o=o||{};
    var b = W(104,30,150,30)+term(150,30)+T(159,35,'V_CC',{a:'start'})+Rv(104,30,105,'R',o.Rv,true)+dot(104,105)+W(104,105,104,120)+W(104,105,180,105,180,150)+dot(180,150)+
      Q(120,150,true)+Q(240,150)+W(142,150,218,150)+W(104,180,104,230,256,230,256,180)+gnd(180,230)+
      W(256,120,256,58)+term(256,58)+Iv(256,90,'I_o')+T(268,62,'vers la charge',{raw:true,fs:12,c:G,a:'start'})+T(78,160,'Q_1',{a:'end'})+T(282,160,'Q_2',{a:'start'});
    return svg(380,255,b); };

  /* --- Chapitre 5 --- */
  // Un étage vu comme un quadripôle : source (v_s, R_s), R_in, A_v0 v_in, R_out, charge R_L
  S.etage = function(o){ o=o||{};
    var b = Vs(50,40,180,'v_s',o.vsv,true)+W(50,40,70,40)+Rh(70,145,40,'R_s',o.Rsv)+W(145,40,200,40)+dot(200,40)+Rv(200,40,180,'R_in',o.Rinv)+
      Va(170,52,168,'v_in',true)+Gs(290,40,180,'A_v0 v_in','v')+Rh(290,380,40,'',o.Routv)+T(335,25,'R_out')+W(380,40,445,40)+Rv(445,40,180,'R_L',o.RLv)+
      W(50,180,445,180)+dot(200,180)+dash(182,14,215,182)+T(290,210,'étage',{raw:true,fs:12,c:G});
    return svg(545,220,'<g transform="translate(20 0)">'+b+Va(490,52,168,'v_o')+'</g>'); };
  // Étage émetteur commun (type 'EC', o.bypass : C_E présent) ou collecteur commun ('CC'), avec condensateurs de liaison
  S.etageEC = function(o){ o=o||{}; var cc = o.type==='CC';
    var b = rail(170,300,30,o.VCCv)+Rv(170,30,150,'R_1',o.R1v)+Rv(170,150,260,'R_2',o.R2v)+dot(170,30)+dot(170,150)+W(170,150,218,150)+Q(240,150)+
      Vs(40,150,260,'v_s','',true)+Rh(40,100,150,'R_s',o.Rsv)+Ch(100,170,150,'C_1')+
      W(256,180,256,190)+dot(256,190)+Rv(256,190,260,'R_E',o.REv)+W(40,260,390,260)+gnd(215,260);
    if(cc){ b += W(256,30,256,120)+dot(256,30)+Ch(256,340,190,'C_2')+W(340,190,390,190)+Rv(390,190,260,'R_L',o.RLv)+Va(452,200,250,'v_o'); }
    else { b += Rv(256,30,100,'R_C',o.RCv)+dot(256,30)+W(256,100,256,120)+dot(256,100)+Ch(256,340,100,'C_2','',true)+W(340,100,390,100)+Rv(390,100,260,'R_L',o.RLv)+Va(452,112,248,'v_o');
      if(o.bypass) b += W(256,190,330,190)+Cv(330,190,260,'C_E'); }
    return svg(495,285,b); };
  // Étage base commune (polarisation de la base non représentée ; C_B met la base à la masse pour les variations)
  S.etageBC = function(o){ o=o||{};
    var b = Vs(40,104,230,'v_s','',true)+Rh(40,100,104,'R_s',o.Rsv)+Ch(100,160,104,'C_1')+W(160,104,190,104)+dot(172,104)+Rv(172,104,230,'R_E',o.REv,true)+
      Qcb(220,120)+W(250,104,280,104)+dot(280,104)+Rv(280,30,104,'R_C',o.RCv)+rail(280,330,30,o.VCCv)+Ch(280,350,104,'C_2','',true)+W(350,104,390,104)+Rv(390,104,230,'R_L',o.RLv)+
      W(220,142,220,170)+Cv(220,170,230,'C_B')+W(40,230,390,230)+dot(172,230)+dot(220,230)+gnd(300,230);
    return svg(495,255,b+Va(452,116,218,'v_o')); };
  // Cascade de deux étages (boîtes décrites par trois nombres), entre une source (v_s, R_s) et une charge R_L
  S.cascade = function(o){ o=o||{}; var p1=o.p1||[], p2=o.p2||[];
    var b = Vs(40,60,150,'v_s','',true)+Rh(40,125,60,'R_s',o.Rsv)+W(125,60,140,60)+Box(140,15,140,95,'')+W(280,60,310,60)+Box(310,15,140,95,'')+
      W(450,60,480,60)+Rv(480,60,150,'R_L',o.RLv)+W(40,150,480,150)+T(210,33,'étage 1',{raw:true,fs:12,c:G})+T(380,33,'étage 2',{raw:true,fs:12,c:G});
    p1.forEach(function(t,i){ b += TX(210,56+i*19,t,{fs:13}); }); p2.forEach(function(t,i){ b += TX(380,56+i*19,t,{fs:13}); });
    return svg(560,170,b); };
  // Modèle petit signal en π (Giacoletto si o.cap)
  S.pi = function(o){ o=o||{};
    var b = term(40,60)+T(40,48,'B')+W(40,60,130,60)+dot(130,60)+Rv(130,60,180,'r_π',o.rpv)+Va(85,72,168,'v_be')+
      Gs(270,60,180,'g_m v_be','i')+W(270,60,420,60)+dot(270,60)+dot(370,60)+Rv(370,60,180,'r_o',o.rov)+term(420,60)+T(420,48,'C')+
      W(40,180,420,180)+term(40,180)+term(420,180)+T(40,202,'E')+T(420,202,'E')+dot(130,180)+dot(270,180)+dot(370,180);
    if(o.cap) b += W(130,60,200,60)+dot(200,60)+Cv(200,60,180,'C_π')+dot(200,180)+W(130,60,130,28)+Ch(130,270,28,'C_μ')+W(270,28,270,60);
    return svg(470,215,b); };
})();
