/* Banque de questions EA1, chapitre 3 : La diode.
 * Chaque question est autonome : valeurs et circuit dans l’énoncé. Format : voir assets/eval.js et assets/bank/ch1.js.
 * Diode du cours : I_S = 8,7 fA, n = 1, V_T = 25,85 mV. LED de l’étude de cas : V_Q = 1,9 V à 10 mA, nV_T = 50 mV. */
(function(){
  var S = EA1.sch;
  function M(s){ return String(s).replace(/\$([^$]+)\$/g, function(_, t){
    t = t.replace(/(δ?[A-Za-zα-ωΑ-Ω])(?:_([A-Za-z0-9α-ω]+(?:,[A-Za-z0-9]+)?))?/g, function(_, a, b){ return '<i>'+a+'</i>'+(b?'<sub>'+b+'</sub>':''); });
    return '<span class="qf">'+t+'</span>'; }); }
  function O(o){ return o.map(function(c){ return { tx:M(c[0]), ok:c[1], x:M(c[2]||'') }; }); }
  function fixe(it){ it.q = M(it.q); it.o = O(it.o); return it; }
  function tpl(it){ var g = it.gen; it.gen = function(R){
      for(var k=0;k<40;k++){ var r = g(R), tx = r.o.map(function(c){ return c[0]; });
        if(tx.every(function(t,i){ return tx.indexOf(t) === i; })) return { q:M(r.q), fig:r.fig||'', o:O(r.o) }; }
      var r2 = g(R); return { q:M(r2.q), fig:r2.fig||'', o:O(r2.o) }; };
    return it; }
  function L(h, s){ return { h:'ch3.html#'+h, s:s }; }
  var VT = 0.02585, IS = 8.7e-15;
  function nb(x){ var v = +(+x).toPrecision(3), a = Math.abs(v), e = Math.floor(a), d = String(+(a-e).toFixed(6)).slice(2);
    var s = String(e).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (d ? ',' + d.slice(0, Math.max(0, 3 - String(e).replace(/^0$/,'').length)) : '');
    return (v < 0 ? '−' : '') + s.replace(/,$/, ''); }

  var items = [

  /* ---------- 3.1–3.2 Panorama, modèle exponentiel ---------- */
  fixe({ id:'3-01', t:'A', l:[L('c3-sec-panorama','§ 3.1 Un panorama des diodes')],
    q:'Il faut une tension de référence stable de quelques volts, à partir d’une alimentation plus élevée. Quelle diode choisir, et comment l’utiliser ?',
    o:[['Une diode Zener, utilisée en inverse : en claquage, sa tension reste voisine de $V_Z$ quel que soit le courant, dans ses limites.',1,'C’est l’usage « référence de tension » du panorama ; le régulateur Zener en est l’application.'],
       ['Une diode Schottky en direct, pour sa faible chute de tension.',0,'Son seuil (0,2 à 0,4 V) sert au redressement rapide ; ce n’est pas une référence de plusieurs volts.'],
       ['Une LED en direct : sa tension de 2 V environ est une référence.',0,'Tentant, car sa tension directe est plus grande ; mais elle varie avec le courant et la température, et son usage est d’émettre de la lumière.'],
       ['Une varicap.',0,'Sa propriété est une capacité qui dépend de la tension inverse : elle sert à accorder un oscillateur ou un filtre.']] }),
  tpl({ id:'3-02', t:'E', l:[L('c3-sec-exponentiel','§ 3.2 Le modèle exponentiel')],
    gen:function(R){
      var I1 = R.pick([0.1,1,10])*1e-3, d = R.pick([1,2,-1]), V1 = VT*Math.log(I1/IS+1), I2 = I1*Math.pow(10,d);
      return { q:'Une diode ($n$ = 1, $V_T$ = 25,85 mV) conduit '+R.f(I1,'A')+' sous '+R.f(V1,'V')+'. Quelle tension faut-il pour qu’elle conduise '+R.f(I2,'A')+' ?', o:[
        [R.f(V1+d*VT*Math.LN10,'V'),1,'Loin au-dessus de $nV_T$, chaque décade de courant demande $nV_T$ ln 10 ≈ 60 mV de plus : '+(d>0?'+':'−')+' '+Math.abs(d)+' × 59,5 mV.'],
        [R.f(V1,'V'),0,'Idée fausse : « la diode est à 0,7 V, quel que soit le courant ». La tension change peu, mais elle change.'],
        [R.f(V1+d*VT,'V'),0,'Il manque le facteur ln 10 : une décade de courant correspond à $nV_T$ ln 10, pas à $nV_T$.'],
        [R.f(V1*Math.pow(10,d),'V'),0,'Comme pour une résistance, on a multiplié la tension par le rapport des courants. La diode est exponentielle : la tension suit le logarithme du courant.']] };
    }}),
  fixe({ id:'3-03', t:'E', l:[L('c3-sec-exponentiel','§ 3.2 Le modèle exponentiel')],
    q:'La même diode est à 0,54 V sous 10 µA et vers 0,8 V sous 100 mA. Que faut-il penser du « seuil de 0,7 V » ?',
    o:[['C’est une commodité de modélisation : sur une échelle linéaire, le courant devient visible vers 0,7 V pour des courants de l’ordre du milliampère. La relation exponentielle ne contient aucun seuil.',1,'Le « 0,7 V » est une valeur moyenne, utile quand on ne connaît pas encore le point de fonctionnement.'],
       ['C’est une constante physique de la jonction au silicium.',0,'Idée fausse fréquente : « 0,7 V est une constante de la nature ». La tension dépend du courant, à raison d’environ 60 mV par décade.'],
       ['La diode est défectueuse, puisqu’elle conduit sous 0,7 V.',0,'Elle conduit déjà, faiblement, en dessous : c’est le comportement normal de la loi exponentielle.'],
       ['Le seuil est de 0,54 V ; le 0,7 V des livres est une erreur.',0,'Il n’y a pas de seuil « vrai » : chaque valeur correspond à un courant différent.']] }),

  /* ---------- 3.3 Modèles grand signal ---------- */
  fixe({ id:'3-04', t:'E', l:[L('c3-sec-grand-signal','§ 3.3 Les modèles grand signal')],
    q:'On veut seulement comprendre le principe d’un redresseur attaqué par une tension de 300 V crête. Quel modèle de diode choisir ?',
    o:[['La diode idéale : les tensions sont grandes devant 0,7 V, et l’on cherche le principe.',1,'Règle du cours : le modèle valide le plus simple qui répond à la question. Le seuil changerait le résultat de 0,2 %.'],
       ['Le modèle exponentiel, parce qu’il est le plus précis.',0,'Le plus précis n’est pas le plus utile : il rend l’équation transcendante sans rien apporter ici.'],
       ['Le modèle petit signal.',0,'Il suppose un petit signal autour d’un point de polarisation ; 300 V crête est tout sauf petit.'],
       ['Le modèle avec seuil et résistance, toujours.',0,'Il sert quand le courant est notable et qu’on veut plus de précision, pas pour comprendre un principe.']] }),
  tpl({ id:'3-05', t:'E', c:1, l:[L('c3-sec-grand-signal','§ 3.3 Supposer, calculer, vérifier')],
    gen:function(R){
      var E = R.pick([-5,-2,0.3,2,5,12]), r = R.pick([470,1000,2200]), V0 = 0.7, on = E > V0;
      var oo = [[R.f(E/r,'A'),0,'C’est la diode idéale (sans seuil) : on a oublié $V_0$.'],
                [R.f((E+V0)/r,'A'),0,'Erreur de signe : la diode passante « coûte » $V_0$, qui se retranche de $E_0$.']];
      if(on) oo.unshift([R.f((E-V0)/r,'A'),1,'Supposons la diode passante : $i = (E_0 − V_0)/R$ > 0. L’hypothèse est vérifiée.'],['0 A : la diode est bloquée.',0,'Supposée bloquée, la diode aurait $v = E_0$ > $V_0$ : l’hypothèse « bloquée » est contredite.']);
      else oo.unshift(['0 A : la diode est bloquée.',1,'Supposée passante, elle donnerait $i = (E_0 − V_0)/R$ < 0 : hypothèse rejetée. Bloquée, $v = E_0$ < $V_0$ : hypothèse vérifiée.'],[R.f((E-V0)/r,'A'),0,'C’est le résultat de l’hypothèse « passante », gardé sans vérifier : un courant négatif dans une diode passante contredit l’hypothèse.']);
      return { fig:S.boucle({load:'D',e:'E_0',ev:R.f(E,'V'),R:'R',Rv:R.f(r,'Ω'),v:'v',i:'i',L:'D'}),
        q:'La diode suit le modèle avec seuil, $V_0$ = 0,7 V. Que vaut le courant $i$ ?', o:oo };
    }}),

  /* ---------- 3.4 Petit signal ---------- */
  tpl({ id:'3-06', t:'E', l:[L('c3-sec-petit-signal','§ 3.4 Le modèle petit signal'),L('c3-sec-cas1','§ 3.6 La LED polarisée')],
    gen:function(R){
      var I = R.pick([2,5,10,20])*1e-3, nVT = 0.05, VQ = 1.9 + nVT*Math.log(I/0.01);
      return { q:'Une LED est polarisée en $I_Q$ = '+R.f(I,'A')+', $V_Q$ = '+R.f(VQ,'V')+'. Sa caractéristique a $nV_T$ = 50 mV. Quelle résistance voit un petit signal superposé ?', o:[
        [R.f(nVT/I,'Ω'),1,'$r_d = nV_T/I_Q$ : l’inverse de la pente de la caractéristique en $Q$. Elle dépend du point de polarisation.'],
        [R.f(VQ/I,'Ω'),0,'C’est la résistance statique $V_Q/I_Q$ : la pente de la corde depuis l’origine, pas celle de la tangente.'],
        [R.f(VT/I,'Ω'),0,'On a pris $V_T$ seul, comme si $n$ = 1 : pour cette LED, l’énoncé donne $nV_T$ = 50 mV.'],
        [R.f(1000*nVT/I,'Ω'),0,'Erreur d’unités : des millivolts divisés par des milliampères donnent des ohms.']] };
    }}),

  /* ---------- 3.5.1–3.5.2 Redressement, détection de crête ---------- */
  fixe({ id:'3-07', t:'E', c:1, l:[L('c3-sec-redressement','§ 3.5.1 Redressement simple alternance')],
    fig:S.demi({ev:'10 V',Lv:'1 kΩ'}),
    q:'$v_e$ = 10 sin $ωt$ (V). La diode suit le modèle avec seuil, $V_0$ = 0,7 V. Que vaut la crête de $v_s$, et que fait $v_s$ pendant l’alternance négative ?',
    o:[['9,3 V ; pendant l’alternance négative, la diode bloque et $v_s$ = 0.',1,'$v_s = v_e − V_0$ quand $v_e$ > $V_0$, 0 sinon. La diode doit alors tenir $V_m$ = 10 V en inverse.'],
       ['10 V ; $v_s$ = 0 pendant l’alternance négative.',0,'C’est la diode idéale : la diode passante « coûte » $V_0$.'],
       ['8,6 V ; $v_s$ = 0 pendant l’alternance négative.',0,'Deux seuils perdus : c’est le pont de Graetz, où deux diodes sont en série dans le chemin.'],
       ['9,3 V ; pendant l’alternance négative, $v_s$ = −10 V.',0,'La diode bloquée ne laisse passer aucun courant : rien ne tombe dans $R$.']] }),
  fixe({ id:'3-08', t:'E', c:1, l:[L('c3-sec-crete','§ 3.5.2 Détection de crête')],
    fig:S.demi({C:1,ev:'',Cv:'',Lv:''}),
    q:'On ajoute $C$ en parallèle sur $R$ pour garder la crête de $v_e$. Comment choisir la constante de temps $RC$ par rapport à la période $T$ ?',
    o:[['$RC$ ≫ $T$ pour une faible ondulation ; mais trop grand, $v_s$ ne suit plus une enveloppe qui varie (détection d’une modulation d’amplitude).',1,'Trop petit, $C$ se décharge entre deux crêtes ; trop grand, la sortie est trop lente. C’est un compromis selon ce que l’on veut garder.'],
       ['Le plus grand possible, sans limite.',0,'Vrai pour une crête constante, mais la sortie ne suit plus un signal dont l’amplitude change.'],
       ['$RC$ ≪ $T$, pour que $C$ réagisse vite.',0,'Avec $RC$ ≪ $T$, $C$ se décharge presque complètement : on retrouve le redressement simple.'],
       ['$RC$ = $T$ exactement.',0,'Aucune égalité n’est requise ; l’ondulation serait encore très grande.']] }),
  tpl({ id:'3-09', t:'E', c:1, l:[L('c3-sec-crete','§ 3.5.2 Détection de crête')],
    gen:function(R){
      var Vm = R.pick([10,12,15]), f = 50, T = 1/f, r = R.pick([1000,2200,4700]), C = R.pick([220e-6,470e-6,1000e-6]), V0 = 0.7, dV = (Vm-V0)*T/(r*C);
      return { fig:S.demi({C:1,ev:R.f(Vm,'V'),Cv:R.f(C,'F'),Lv:R.f(r,'Ω')}),
        q:'$v_e$ est une sinusoïde de '+R.f(Vm,'V')+' crête à 50 Hz ; $V_0$ = 0,7 V. Que vaut l’ondulation crête à crête Δ$V$ de $v_s$ ?', o:[
        [R.f(dV,'V'),1,'Δ$V$ ≃ ($V_m − V_0$) $T$/($RC$), avec $T$ = 20 ms et $RC$ = '+R.f(r*C,'s')+' : $C$ se décharge presque linéairement dans $R$ pendant une période.'],
        [R.f(dV/2,'V'),0,'C’est l’amplitude de l’ondulation (moitié du crête à crête). Précisez toujours laquelle vous donnez.'],
        [R.f((Vm-V0)*r*C/T,'V'),0,'Rapport inversé : plus $RC$ est grand devant $T$, plus l’ondulation est faible.'],
        [R.f(Vm*T/(r*C),'V'),0,'On a oublié le seuil : $C$ se charge à $V_m − V_0$, pas à $V_m$.']] };
    }}),
  fixe({ id:'3-10', t:'A', c:1, l:[L('c3-sec-crete','§ 3.5.2 Détection de crête')],
    fig:S.demi({C:1,ev:'10 V',Cv:'',Lv:''}),
    q:'Détecteur de crête, $v_e$ = 10 sin $ωt$ (V), $V_0$ = 0,7 V, $RC$ ≫ $T$. Quelle tension inverse de crête la diode doit-elle tenir ?',
    o:[['Environ 19,3 V : à l’alternance négative, elle voit la tension du condensateur (≈ 9,3 V) augmentée du pic négatif (10 V).',1,'Presque le double du cas sans condensateur : il faut en tenir compte en choisissant la diode.'],
       ['10 V, comme sans condensateur.',0,'Sans $C$, la cathode est à 0 pendant l’alternance négative. Avec $C$, elle reste à $V_m − V_0$.'],
       ['9,3 V, la tension du condensateur.',0,'Il faut ajouter le pic négatif de $v_e$ sur l’anode.'],
       ['0 V : une diode bloquée ne voit aucune tension.',0,'Bloquée signifie sans courant, pas sans tension ; c’est justement en inverse qu’elle doit tenir la tension.']] }),

  /* ---------- 3.5.3–3.5.4 Doubleur, clamper ---------- */
  tpl({ id:'3-11', t:'E', c:1, l:[L('c3-sec-doubleur','§ 3.5.3 Doubleur de tension')],
    gen:function(R){
      var Vm = R.pick([3,5,6,10,12]), V0 = R.pick([0.6,0.7]);
      return { fig:S.doubleur({ev:R.f(Vm,'V')}),
        q:'$v_e$ est une sinusoïde de '+R.f(Vm,'V')+' crête ; chaque diode a un seuil $V_0$ = '+R.f(V0,'V')+'. Vers quelle tension continue $v_s$ converge-t-elle ?', o:[
        [R.f(2*(Vm-V0),'V'),1,'Le clamper ($C_1$, $D_1$) fait osciller le nœud intermédiaire entre −$V_0$ et 2$V_m − V_0$ ; le détecteur de crête ($D_2$, $C_2$) en garde la crête moins un seuil : 2($V_m − V_0$).'],
        [R.f(2*Vm,'V'),0,'Diodes idéales : chaque diode coûte pourtant un seuil.'],
        [R.f(Vm-V0,'V'),0,'C’est un simple détecteur de crête ; le premier étage ajoute la tension de $C_1$.'],
        [R.f(2*Vm-V0,'V'),0,'C’est la crête du nœud intermédiaire ; la diode $D_2$ coûte encore un seuil.']] };
    }}),
  tpl({ id:'3-12', t:'E', c:1, l:[L('c3-sec-clamper','§ 3.5.4 Le restituteur de niveau')],
    gen:function(R){
      var Vm = R.pick([2,3,5,8,10]), V0 = R.pick([0.6,0.7]);
      function iv(a,b){ return 'de '+R.f(a,'V')+' à '+R.f(b,'V'); }
      return { fig:S.clamper({ev:R.f(Vm,'V')}),
        q:'$v_e$ est une sinusoïde de '+R.f(Vm,'V')+' crête ; $V_0$ = '+R.f(V0,'V')+'. En régime établi, entre quelles valeurs varie $v_s$ ?', o:[
        [iv(-V0,2*Vm-V0),1,'$C$ se charge à $V_m − V_0$ à la première alternance négative et le reste : $v_s = v_e + V_m − V_0$. Le sommet bas est calé à −$V_0$ ; la forme est conservée.'],
        [iv(-Vm,Vm),0,'C’est oublier la charge du condensateur : il ajoute un niveau continu au signal.'],
        [iv(0,2*Vm),0,'C’est le résultat avec une diode idéale ; la diode passante fixe le bas à −$V_0$, pas à 0.'],
        [iv(V0,2*Vm+V0),0,'Erreur de signe : la diode conduit quand $v_s$ descend à −$V_0$ (anode à la masse).']] };
    }}),

  /* ---------- 3.5.5 Roue libre ---------- */
  fixe({ id:'3-13', t:'E', c:1, l:[L('c3-sec-roue-libre','§ 3.5.5 Diode de roue libre')],
    fig:S.rouelibre({Ev:'12 V',rv:'10 Ω',Lv:'10 mH'}),
    q:'La bobine d’un relais ($L$, $r_L$) est commandée par l’interrupteur $K$. Sans la diode $D$, que se passerait-il à l’ouverture de $K$ ?',
    o:[['Le courant serait coupé en un temps très court : $v_L = L$ d$i$/d$t$ deviendrait énorme (des centaines de volts), d’où un arc ou un claquage.',1,'La diode, bloquée en fonctionnement normal, offre un chemin au courant de la bobine à l’ouverture : la tension reste limitée à environ −$V_0$.'],
       ['Rien : le courant s’annulerait instantanément, sans conséquence.',0,'Une inductance ne tolère pas qu’on interrompe son courant ; c’est d$i$/d$t$ qui fixe sa tension.'],
       ['La tension de la bobine resterait égale à $E$.',0,'Une fois $K$ ouvert, la source n’impose plus rien à la bobine ; seule $L$ d$i$/d$t$ compte.'],
       ['La bobine se déchargerait lentement dans la source.',0,'Le circuit est ouvert par $K$ : sans diode, aucun chemin ne permet cette décharge.']] }),
  fixe({ id:'3-14', t:'A', c:1, l:[L('c3-sec-roue-libre','§ 3.5.5 Diode de roue libre')],
    fig:S.rouelibre({Ev:'12 V',rv:'10 Ω',Lv:'10 mH'}),
    q:'$E$ = 12 V, $r_L$ = 10 Ω, $L$ = 10 mH, $V_0$ = 0,7 V. Après l’ouverture de $K$, comment évolue le courant de la bobine ?',
    o:[['Il part de $I_0$ = $E/r_L$ = 1,2 A et décroît avec la constante de temps τ = $L/r_L$ = 1 ms, jusqu’à s’annuler vers 2,9 ms.',1,'Dans la maille bobine-diode, $v_L$ = −$V_0$ − $r_L i$ : le courant décroît vers −$V_0/r_L$ et s’arrête à zéro, car la diode se bloque.'],
       ['Il s’annule instantanément à l’ouverture.',0,'Le courant d’une inductance ne peut pas sauter : c’est toute la raison d’être de la diode.'],
       ['Il décroît avec τ = $r_L/L$ = 1000 s.',0,'Rapport inversé : la constante de temps d’un circuit $L$, $r$ est $L/r$.'],
       ['Il décroît avec τ = $L r_L$ = 0,1 s.',0,'Le produit $L r$ n’a pas la dimension d’un temps ; c’est $L/r$.']] }),

  /* ---------- 3.5.6 Écrêteurs ---------- */
  tpl({ id:'3-15', t:'E', c:1, l:[L('c3-sec-ecreteurs','§ 3.5.6 Écrêteurs')],
    gen:function(R){
      var Vm = R.pick([5,8,10]), Vp = R.pick([1,2,3,4]), V0 = 0.7; if(Vp+V0 >= Vm) Vp = 1;
      return { fig:S.ecreteur({ev:R.f(Vm,'V'),Rv:'1 kΩ',Vpv:R.f(Vp,'V')}),
        q:'$v_e$ est une sinusoïde de '+R.f(Vm,'V')+' crête ; $V_p$ = '+R.f(Vp,'V')+', $V_0$ = 0,7 V ; sortie à vide. À quel niveau le haut de $v_s$ est-il écrêté ?', o:[
        [R.f(Vp+V0,'V'),1,'La diode conduit dès que $v_e$ dépasse $V_p + V_0$ et fixe alors $v_s$ à ce niveau ; l’excès tombe dans $R$.'],
        [R.f(Vp,'V'),0,'On a oublié le seuil de la diode en série avec $V_p$.'],
        [R.f(Vp-V0,'V'),0,'Erreur de signe : la diode est en série avec $V_p$, ses tensions s’additionnent.'],
        [R.f(V0,'V'),0,'On a oublié la source $V_p$, qui déplace le niveau d’écrêtage.']] };
    }}),
  fixe({ id:'3-16', t:'A', c:1, l:[L('c3-sec-ecreteurs','§ 3.5.6 Écrêteurs')],
    fig:S.ecreteur({ev:'',Rv:'1 kΩ',Vpv:'2 V'}),
    q:'Écrêteur parallèle à vide, $V_p$ = 2 V, $V_0$ = 0,7 V. À un instant où $v_e$ = 1,5 V, que vaut $v_s$ ?',
    o:[['1,5 V : la diode est bloquée ($v_e − V_p$ < $V_0$), aucun courant ne traverse $R$, et la sortie recopie l’entrée.',1,'Un écrêteur se lit instant par instant : il n’a pas de mémoire, la sortie ne dépend que de la valeur instantanée de $v_e$.'],
       ['2,7 V, le niveau d’écrêtage.',0,'Ce niveau n’est imposé que lorsque la diode conduit, c’est-à-dire pour $v_e$ > 2,7 V.'],
       ['0 V : la diode bloquée coupe le signal.',0,'La diode est en parallèle : bloquée, elle n’intervient pas, et la sortie suit l’entrée.'],
       ['0,8 V, soit $v_e − V_0$.',0,'La diode n’est pas en série avec la sortie ; c’est le cas du redresseur, pas de l’écrêteur parallèle.']] }),

  /* ---------- 3.5.7 Zener ---------- */
  fixe({ id:'3-17', t:'E', c:1, l:[L('c3-sec-zener','§ 3.5.7 Régulateur à diode Zener')],
    fig:S.zener({Ev:'',Rv:'',Zv:'',Lv:''}),
    q:'La diode est en claquage et $V_L$ ≃ $V_Z$. La tension d’entrée $E$ augmente un peu. Que se passe-t-il ?',
    o:[['Le courant de $R_S$, ($E − V_Z$)/$R_S$, augmente ; la charge prend toujours $V_Z/R_L$, et la diode absorbe le surplus : $V_L$ ne bouge pas.',1,'$R_S$ prend la différence de tension, la diode le surplus de courant. C’est elle qui sert d’amortisseur, tant que $I_Z$ reste dans sa plage.'],
       ['$V_L$ augmente en proportion de $E$, comme dans un diviseur.',0,'C’est le comportement quand la diode est bloquée ; en claquage, elle fixe $V_L$ ≃ $V_Z$.'],
       ['Le courant de la charge augmente.',0,'La charge voit toujours $V_Z$ : son courant $V_Z/R_L$ ne change pas.'],
       ['Le courant de la diode diminue.',0,'C’est l’inverse : le courant supplémentaire de $R_S$ passe dans la diode.']] }),
  tpl({ id:'3-18', t:'E', c:1, l:[L('c3-sec-zener','§ 3.5.7 L’état de la diode')],
    gen:function(R){
      var E = R.pick([8,9,12,15,18]), rs = R.pick([100,220,470]), rl = R.pick([220,470,1000,2200]), VZ = R.pick([5.1,6.2]), V = E*rl/(rs+rl), on = V >= VZ;
      return { fig:S.zener({Ev:R.f(E,'V'),Rv:R.f(rs,'Ω'),Zv:R.f(VZ,'V'),Lv:R.f(rl,'Ω')}),
        q:'Diode Zener idéale de tension $V_Z$ = '+R.f(VZ,'V')+'. Que vaut la tension $V_L$ aux bornes de $R_L$ ?', o:[
        [R.f(on?VZ:V,'V'),1,'Sans la diode, la sortie vaudrait $E R_L$/($R_S + R_L$) = '+R.f(V,'V')+(on?' ≥ $V_Z$ : la diode est en claquage et fixe $V_L$ = $V_Z$.':' < $V_Z$ : la diode reste bloquée, et $V_L$ est simplement ce diviseur.')],
        [R.f(on?V:VZ,'V'),0,on?'C’est la tension sans la diode : elle dépasse $V_Z$, donc la diode entre en claquage et la limite.':'Une Zener ne régule que si la tension atteint $V_Z$ : on a supposé la régulation sans la vérifier.'],
        [R.f(E,'V'),0,'Le courant de $R_L$ traverse $R_S$ : une partie de $E$ tombe dans $R_S$.'],
        [R.f(E-VZ,'V'),0,'C’est la tension aux bornes de $R_S$ quand la diode régule, pas celle de la charge.']] };
    }}),
  tpl({ id:'3-19', t:'A', c:1, l:[L('c3-sec-zener','§ 3.5.7 Les deux contraintes de conception')],
    gen:function(R){
      for(var k=0;k<60;k++){
        var VZ = R.pick([5.1,6.2,9.1,10,12]), Emin = VZ + R.pick([4,5,6,8]), Emax = Emin + R.pick([2,3,5]), P = R.pick([0.5,1,1.3]), ILm = R.pick([10,20,30])*1e-3, IZm = 2e-3, IZM = P/VZ;
        var a = (Emax-VZ)/IZM, b = (Emin-VZ)/(ILm+IZm); if(a < 0.9*b) break; }
      function iv(x,y){ return R.f(x,'Ω')+' ≤ $R_S$ ≤ '+R.f(y,'Ω'); }
      return { fig:S.zener({Ev:'',Rv:'?',Zv:R.f(VZ,'V'),Lv:''}),
        q:'$E$ varie de '+R.f(Emin,'V')+' à '+R.f(Emax,'V')+' ; $V_Z$ = '+R.f(VZ,'V')+', $P_ZM$ = '+R.f(P,'W')+', $I_Z,min$ = 2 mA ; la charge prend de 0 à '+R.f(ILm,'A')+'. Dans quelle plage choisir $R_S$ ?', o:[
        [iv(a,b),1,'Courant minimal (entrée basse, charge maximale) : $R_S$ ≤ ($E_min − V_Z$)/($I_L,max + I_Z,min$). Puissance maximale (entrée haute, charge débranchée) : $R_S$ ≥ ($E_max − V_Z$)/$I_ZM$, avec $I_ZM = P_ZM/V_Z$ = '+R.f(IZM,'A')+'.'],
        [iv(a,(Emin-VZ)/ILm),0,'On a oublié $I_Z,min$ : sous ce courant, la diode n’est plus dans le coude et ne régule plus.'],
        [iv((Emin-VZ)/IZM,(Emax-VZ)/(ILm+IZm)),0,'Les pires cas sont inversés : le courant de la diode est le plus faible quand l’entrée est minimale, sa puissance la plus forte quand l’entrée est maximale.'],
        [iv(Emax/IZM,Emin/(ILm+IZm)),0,'$R_S$ ne reçoit pas $E$ mais $E − V_Z$ : la diode garde $V_Z$ à ses bornes.']] };
    }}),

  /* ---------- 3.6 Étude de cas : la LED ---------- */
  tpl({ id:'3-20', t:'E', c:1, l:[L('c3-sec-cas1','§ 3.6 Une LED qui transmet de la musique')],
    gen:function(R){
      var IQ = R.pick([5,10,20])*1e-3, nVT = 0.05, E0 = 5, VQ = 1.9 + nVT*Math.log(IQ/0.01), r = (E0-VQ)/IQ, rd = nVT/IQ, es = R.pick([20,50,100])*1e-3;
      return { fig:S.boucle({load:'D',es:'e_s',esv:R.f(es,'V'),e:'E_0',ev:'5 V',R:'R',Rv:R.f(r,'Ω'),v:'v',i:'i',L:'LED'}),
        q:'La LED ($nV_T$ = 50 mV) est polarisée en $I_Q$ = '+R.f(IQ,'A')+', $V_Q$ = '+R.f(VQ,'V')+'. Le signal $e_s$ a une amplitude de '+R.f(es,'V')+'. Quelle est l’amplitude $δi$ de la variation du courant ?', o:[
        [R.f(es/(r+rd),'A'),1,'Problème alternatif : $E_0$ éteinte, la LED devient $r_d = nV_T/I_Q$ = '+R.f(rd,'Ω')+' ; $δi = e_s$/($R + r_d$). $δi$ ≪ $I_Q$ : le petit signal est justifié.'],
        [R.f(es/rd,'A'),0,'On a oublié $R$, en série avec la LED dans le problème alternatif.'],
        [R.f(es/(r+VQ/IQ),'A'),0,'On a pris la résistance statique $V_Q/I_Q$ = '+R.f(VQ/IQ,'Ω')+' au lieu de la résistance dynamique.'],
        [R.f((E0-VQ)/r,'A'),0,'C’est le courant de polarisation $I_Q$, solution du problème continu, pas la variation due au signal.']] };
    }}),
  fixe({ id:'3-21', t:'A', l:[L('c3-sec-couplage','§ 3.6.3 Défi : isoler l’entrée de la polarisation')],
    q:'La source audio a sa propre masse et son propre niveau continu. Comment appliquer son signal à la LED polarisée sans perturber la polarisation ?',
    o:[['Par un condensateur de liaison : il bloque le continu et laisse passer le signal au-dessus de $f_c$ = 1/(2π$R_eq C$). Un transformateur ferait aussi l’affaire, avec un isolement galvanique, sur une bande de fréquences limitée.',1,'Pour chaque solution, la question est : que bloque-t-elle, que laisse-t-elle passer, et à quelles fréquences ?'],
       ['En reliant directement la source à la LED : la polarisation corrige la non-linéarité.',0,'La polarisation ne « corrige » rien : elle place le signal là où la LED se comporte comme une résistance. Et le continu de la source la déplacerait.'],
       ['Par une résistance de liaison, qui bloque le continu.',0,'Une résistance laisse passer le continu comme l’alternatif.'],
       ['Par une diode en série, qui ne laisse passer que le signal.',0,'Une diode redresse : elle déformerait le signal au lieu de l’isoler.']] }),

  /* ---------- 3.7 Graetz, précision, détection synchrone ---------- */
  fixe({ id:'3-22', t:'E', c:1, l:[L('c3-sec-graetz','§ 3.7.1 Le pont de Graetz')],
    fig:S.graetz({ev:'10 V',Lv:''}),
    q:'$v_e$ = 10 sin $ωt$ (V), $V_0$ = 0,7 V par diode. Pendant l’alternance positive, quelles diodes conduisent, et que vaut la crête de $v_s$ ?',
    o:[['$D_1$ et $D_4$ ; crête de 8,6 V.',1,'Le courant traverse la charge toujours dans le même sens, avec deux diodes en série dans le chemin : $v_s = |v_e| − 2V_0$. À l’alternance négative, ce sont $D_2$ et $D_3$.'],
       ['$D_1$ et $D_4$ ; crête de 9,3 V.',0,'Un seul seuil compté : il y a deux diodes en série dans le chemin du courant.'],
       ['$D_1$ et $D_2$ ; crête de 8,6 V.',0,'$D_1$ et $D_2$ ont leurs cathodes au même nœud : elles ne forment pas un chemin de la source à la charge et retour.'],
       ['Les quatre diodes ; crête de 10 V.',0,'Si les quatre conduisaient, la source serait court-circuitée. Deux diodes conduisent à chaque alternance.']] }),
  fixe({ id:'3-23', t:'E', c:1, l:[L('sec-3-7-2','§ 3.7.2 Une question'),L('c3-sec-precision','§ 3.7.3')],
    fig:S.graetz({ev:'100 mV',Lv:''}),
    q:'Un capteur délivre 100 mV crête. On veut son redressé $|v|$. Que donne ce pont de diodes au silicium, et que faut-il faire ?',
    o:[['Rien ne sort ($|v|$ < 2$V_0$ en permanence) ; il faut rendre le seuil effectif très petit, en plaçant la diode dans la boucle d’un amplificateur opérationnel.',1,'C’est le redresseur de précision : le seuil est divisé par le gain de l’amplificateur.'],
       ['Un signal redressé de 100 mV crête.',0,'C’est la diode idéale ; avec deux seuils de 0,7 V en série, le pont ne conduit jamais.'],
       ['Rien ne sort, mais des diodes Schottky résolvent le problème.',0,'Idée fausse fréquente : deux seuils de 0,3 V font encore 0,6 V, bien plus que 100 mV.'],
       ['Un signal redressé de 100 mV − 1,4 V = −1,3 V.',0,'Une sortie négative n’a pas de sens : les diodes bloquent, et la sortie reste nulle.']] }),
  fixe({ id:'3-24', t:'E', c:1, l:[L('c3-sec-precision','§ 3.7.3 Le redresseur de précision')],
    fig:S.precision({ev:'',Lv:''}),
    q:'L’AOP a un gain en boucle ouverte $A$ = 10<sup>5</sup> et sature à ±10 V ; la diode a $V_0$ = 0,7 V. À partir de quelle tension $v_e$ la diode conduit-elle ?',
    o:[['Environ 7 µV, soit $V_0/A$ : le seuil est divisé par le gain.',1,'Boucle fermée par la diode, $v_s = v_e − (v_s + V_0)/A$ ≃ $v_e$ ; la diode conduit dès que $A v_e$ atteint $V_0$.'],
       ['0,7 V, le seuil de la diode.',0,'C’est le cas sans amplificateur. Ici, l’AOP fournit à la diode la tension nécessaire.'],
       ['1,4 V, comme un pont de Graetz.',0,'Il n’y a qu’une diode, et son seuil est divisé par le gain.'],
       ['100 µV, soit $V_sat/A$.',0,'C’est l’écart d’entrée qui suffit à saturer la sortie, pas le seuil de conduction de la diode.']] }),
  fixe({ id:'3-25', t:'A', c:1, l:[L('c3-sec-precision','§ 3.7.3 Le redresseur de précision')],
    fig:S.precision({ev:'',Lv:''}),
    q:'Dans ce redresseur de précision, que se passe-t-il quand $v_e$ < 0 ?',
    o:[['La diode bloque, $v_s$ = 0 ; la boucle est ouverte et l’AOP fonctionne en comparateur : sa sortie part vers −$V_sat$.',1,'C’est seulement pour $v_e$ > 0, boucle fermée par la diode, que $u_+$ ≃ $u_−$ devient vrai.'],
       ['$v_s$ = $v_e$, car on a toujours $u_+$ = $u_−$.',0,'$u_+$ ≃ $u_−$ n’est pas une règle : sans rétroaction (diode bloquée), l’AOP compare.'],
       ['$v_s$ = −$V_sat$.',0,'C’est la sortie de l’AOP qui sature ; la diode bloquée l’isole de la charge.'],
       ['La diode conduit en inverse.',0,'La sortie de l’AOP est négative : la diode est polarisée en inverse et bloque.']] }),
  fixe({ id:'3-26', t:'A', l:[L('c3-sec-synchrone','§ 3.7.4 La détection synchrone')],
    q:'Un signal de quelques microvolts à la fréquence connue $f_0$ est noyé dans un bruit dix fois plus grand. Pourquoi la détection synchrone (multiplication par une référence à $f_0$, puis passe-bas $RC$) le retrouve-t-elle ?',
    o:[['Le signal en phase avec la référence devient une composante continue ; le bruit, non corrélé à la référence, a une moyenne nulle. Le filtre ne garde qu’une bande étroite, Δ$f$ ≈ 1/(4$RC$).',1,'On contourne la non-linéarité en mesurant une moyenne plutôt qu’une valeur instantanée.'],
       ['Le redresseur de précision suffit : il redresse le signal sans seuil.',0,'Il redresse aussi le bruit, qui masque tout à ce niveau.'],
       ['La multiplication amplifie le signal, mais pas le bruit.',0,'Elle agit sur les deux ; c’est la moyenne qui sépare le signal corrélé du bruit non corrélé.'],
       ['Le passe-bas supprime le bruit, quelle que soit la référence.',0,'Sans multiplication par la référence, le signal à $f_0$ serait filtré lui aussi.']] }),
  fixe({ id:'3-27', t:'A', l:[L('c3-sec-synchrone','§ 3.7.4 La détection synchrone')],
    q:'Détection synchrone avec une référence carrée : signal utile d’amplitude $A$ = 10 µV, filtre de sortie $RC$ = 0,1 s. Que valent la sortie continue et la bande de bruit conservée ?',
    o:[['≈ 6,4 µV (2$A$/π) ; Δ$f$ ≈ 2,5 Hz (1/(4$RC$)).',1,'Le bruit de plusieurs kilohertz de large est réduit à 2,5 Hz de bande.'],
       ['10 µV ; Δ$f$ ≈ 2,5 Hz.',0,'Le produit par une référence carrée donne la valeur moyenne d’une sinusoïde redressée : 2$A$/π, pas $A$.'],
       ['≈ 6,4 µV ; Δ$f$ ≈ 1,6 Hz (1/(2π$RC$)).',0,'1/(2π$RC$) est la fréquence de coupure ; la bande équivalente de bruit vaut 1/(4$RC$).'],
       ['0 : la moyenne d’une sinusoïde est nulle.',0,'C’est vrai du bruit et du signal seul ; après multiplication par une référence synchrone, le signal a une moyenne non nulle.']] }),
  tpl({ id:'3-28', t:'A', l:[L('c3-sec-bruit','§ 3.7.5 Offset et réjection du mode commun')],
    gen:function(R){
      var Vcm = R.pick([0.5,1,2.5,5]), dB = R.pick([60,80,100]), cm = Math.pow(10,dB/20);
      return { q:'Un pont de jauges délivre un petit signal différentiel sur un mode commun $V_cm$ = '+R.f(Vcm,'V')+'. L’amplificateur a un CMRR de '+dB+' dB. Quelle erreur équivalente à l’entrée le mode commun produit-il ?', o:[
        [R.f(Vcm/cm,'V'),1,'Erreur = $V_cm$/CMRR, avec CMRR = 10<sup>'+dB+'/20</sup> = '+nb(cm)+'. À ces niveaux de signal, le CMRR décide de ce qui est mesurable.'],
        [R.f(Vcm/dB,'V'),0,'On a divisé par le nombre de décibels : il faut d’abord convertir, 10<sup>dB/20</sup>.'],
        [R.f(Vcm/Math.pow(10,dB/10),'V'),0,'Pour un rapport de tensions, les décibels valent 20 log, pas 10 log.'],
        ['0 V : un amplificateur différentiel ignore le mode commun.',0,'Idéalement oui ; réellement, il en laisse passer une fraction 1/CMRR.']] };
    }}),
  fixe({ id:'3-29', t:'A', l:[L('c3-sec-bruit','§ 3.7.5 Offset et réjection du mode commun')],
    q:'Un AOP a une tension d’offset de 1 mV. Pourquoi est-ce acceptable pour redresser 100 mV, mais pas pour un signal de 10 µV ?',
    o:[['L’offset s’ajoute au signal et devient, après redressement, une erreur continue indiscernable du résultat : 1 % de 100 mV, mais cent fois 10 µV.',1,'Choisir un AOP ne se résume plus au gain et à la bande passante : l’offset et le CMRR décident de ce qui est mesurable.'],
       ['L’offset est filtré par le redresseur.',0,'Au contraire, c’est une erreur continue, que rien ne distingue du résultat.'],
       ['L’offset ne compte que pour les grands signaux.',0,'C’est l’inverse : son poids relatif croît quand le signal diminue.'],
       ['Un offset de 1 mV n’existe pas sur un AOP réel.',0,'C’est un ordre de grandeur courant pour un AOP généraliste.']] })
  ];

  EA1.banque(3, {
    titre:'La diode',
    idee:'La diode suit une loi exponentielle, raide (environ 60 mV par décade de courant) : le « seuil de 0,7 V » est une commodité, pas une constante. On choisit le modèle le plus simple qui répond à la question (idéale, avec seuil, avec seuil et résistance, petit signal), puis on suppose un état, on calcule, on vérifie. Sept applications en découlent, du redresseur au régulateur Zener. La polarisation place le signal là où la diode se comporte comme <span class="qf"><i>r</i><sub>d</sub></span>. Sous le seuil, on met la diode dans la boucle d’un AOP ; noyé dans le bruit, on passe à la détection synchrone.',
    minutes:25, tirage:10, items:items });
})();
