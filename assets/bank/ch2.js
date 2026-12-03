/* Banque de questions EA1, chapitre 2 : Analyse temporelle.
 * Chapitre enseigné comme une vue d’ensemble : reconnaître l’outil qui convient, comprendre le RC ; pas de calcul lourd.
 * Chaque question est autonome : valeurs et circuit dans l’énoncé. Format : voir assets/eval.js et assets/bank/ch1.js. */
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
  function L(h, s){ return { h:'ch2.html#'+h, s:s }; }
  var RR = [1000, 2200, 4700, 10000, 22000, 47000], CC = [10e-9, 22e-9, 47e-9, 100e-9, 220e-9, 470e-9, 1e-6];
  // nombre sans unité : 3 chiffres significatifs, virgule décimale, espaces fines entre milliers
  function nb(x){ var v = +(+x).toPrecision(3), a = Math.abs(v), e = Math.floor(a), d = String(+(a-e).toFixed(6)).slice(2);
    var s = String(e).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (d ? ',' + d.slice(0, Math.max(0, 3 - String(e).replace(/^0$/,'').length)) : '');
    return (v < 0 ? '−' : '') + s.replace(/,$/, ''); }

  var items = [

  /* ---------- 2.1 Signaux ---------- */
  fixe({ id:'2-01', t:'A', l:[L('c2-sec-signaux','§ 2.1 Des signaux qui varient dans le temps')],
    q:'Un signal carré symétrique, de fréquence $f$ et d’amplitude $U$, peut-il s’écrire comme une somme de sinusoïdes ? Si oui, lesquelles ?',
    o:[['Oui : des sinusoïdes de fréquences $f$, 3$f$, 5$f$… (harmoniques impairs), d’amplitudes 4$U$/π, 4$U$/(3π), 4$U$/(5π)…',1,'C’est l’idée de Fourier : un même signal se regarde dans le temps ou comme un ensemble de fréquences. Plus on ajoute d’harmoniques, plus on approche des fronts raides.'],
       ['Non : un carré n’a rien de sinusoïdal, il ne contient aucune sinusoïde.',0,'Tentant, car la forme ne ressemble à aucune sinusoïde. Pourtant la somme de quelques harmoniques impairs reproduit déjà bien le carré.'],
       ['Oui, mais une seule : la sinusoïde de fréquence $f$ et d’amplitude $U$.',0,'Une seule sinusoïde n’a pas de fronts raides ; ce sont les harmoniques de rang élevé qui les fabriquent.'],
       ['Oui : toutes les fréquences $f$, 2$f$, 3$f$, 4$f$…, de même amplitude.',0,'Un carré symétrique ne contient que des harmoniques impairs, et leur amplitude décroît en 1/$n$.']] }),

  /* ---------- 2.2–2.3 Le RC, l’équation, τ ---------- */
  fixe({ id:'2-02', t:'E', c:1, l:[L('c2-sec-methodes12','§ 2.3 Méthodes 1 et 2')],
    fig:S.rc({e:'u_e',ev:'0 → U',Rv:'',Cv:''}),
    q:'Le condensateur est déchargé. À l’instant $t$ = 0, $u_e$ passe brusquement de 0 à $U$. Que vaut $u_C$ juste après le front ?',
    o:[['0 : la tension d’un condensateur ne peut pas sauter ; elle part de sa valeur précédente et évolue ensuite vers $U$.',1,'$i = C$ d$u_C$/d$t$ : un saut de $u_C$ demanderait un courant infini. C’est la « mémoire » du condensateur : à chaque front, il repart de la valeur qu’il avait atteinte.'],
       ['$U$ : le condensateur suit immédiatement la source.',0,'C’est le comportement d’une résistance, sans mémoire. Le condensateur, lui, intègre le courant.'],
       ['$U$/2 : la tension se partage entre $R$ et $C$.',0,'Un partage fixe n’existe que pour deux résistances. Juste après le front, c’est $R$ qui reçoit toute la tension $U$.'],
       ['0,63 $U$.',0,'0,63 $U$ est atteint au bout d’une constante de temps τ, pas juste après le front.']] }),
  tpl({ id:'2-03', t:'E', c:1, l:[L('c2-sec-methodes12','§ 2.3 Méthode 2 : l’équation différentielle')],
    gen:function(R){
      var r = R.pick(RR), c = R.pick(CC), tau = r*c;
      return { fig:S.rc({e:'u_e',ev:'0 → U',Rv:R.f(r,'Ω'),Cv:R.f(c,'F')}),
        q:'À $t$ = 0, $u_e$ passe de 0 à $U$ ; le condensateur est déchargé. Au bout de combien de temps $u_C$ atteint-il 63 % de $U$ ?', o:[
        [R.f(tau,'s'),1,'La solution est $u_C = U$(1 − e<sup>−<i>t</i>/τ</sup>) avec τ = $RC$ ; à $t$ = τ, 1 − e<sup>−1</sup> ≈ 0,63.'],
        [R.f(5*tau,'s'),0,'5τ est la durée après laquelle la charge est pratiquement terminée (99,3 %), pas l’instant des 63 %.'],
        [R.f(tau*Math.LN2,'s'),0,'$RC$ ln 2 est l’instant où $u_C$ atteint la moitié de $U$, pas 63 %.'],
        [R.f(2*Math.PI*tau,'s'),0,'2π$RC$ = 1/$f_c$ : c’est la période à la fréquence de coupure, pas la constante de temps.']] };
    }}),
  tpl({ id:'2-04', t:'A', c:1, l:[L('c2-sec-methodes12','§ 2.3 Méthode 2 : l’équation différentielle')],
    gen:function(R){
      var r = R.pick(RR), c = R.pick(CC), tau = r*c, k = R.pick([0.5,2,3]), U = R.pick([5,10,12]), t = k*tau;
      return { fig:S.rc({e:'u_e',ev:'0 → '+R.f(U,'V'),Rv:R.f(r,'Ω'),Cv:R.f(c,'F')}),
        q:'À $t$ = 0, $u_e$ passe de 0 à '+R.f(U,'V')+' ; le condensateur est déchargé. Que vaut $u_C$ à $t$ = '+R.f(t,'s')+' ?', o:[
        [R.f(U*(1-Math.exp(-k)),'V'),1,'τ = $RC$ = '+R.f(tau,'s')+', donc $t$/τ = '+String(k).replace('.',',')+' et $u_C = U$(1 − e<sup>−<i>t</i>/τ</sup>).'],
        [R.f(U*Math.exp(-k),'V'),0,'C’est la forme de la décharge, $U$e<sup>−<i>t</i>/τ</sup>. Ici le condensateur se charge vers $U$.'],
        [R.f(U*(1-Math.exp(-1/k)),'V'),0,'Le rapport est inversé : l’exposant est −$t$/τ, pas −τ/$t$.'],
        [R.f(U*Math.min(k,1),'V'),0,'La charge n’est pas linéaire : la tangente à l’origine atteint $U$ en τ, mais la courbe ralentit et n’atteint $U$ qu’asymptotiquement.']] };
    }}),
  tpl({ id:'2-05', t:'E', c:1, l:[L('c2-sec-methodes12','§ 2.3 Le signal carré'),L('c2-sec-question','§ 2.2 Le RC et le signal carré')],
    gen:function(R){
      var r = R.pick(RR), c = R.pick(CC), tau = r*c, m = R.pick([20,40,0.2,0.1]), T = m*tau, lent = m > 1;
      var A = 'Un carré aux fronts arrondis : à chaque demi-période, $u_C$ a le temps d’atteindre ±$U$.',
          B = 'Un petit signal presque triangulaire autour de 0, d’amplitude bien plus faible que $U$.';
      return { fig:S.rc({e:'u_e',ev:'±U',Rv:R.f(r,'Ω'),Cv:R.f(c,'F')}),
        q:'$u_e$ est un signal carré symétrique ±$U$ de période $T$ = '+R.f(T,'s')+'. En régime établi, à quoi ressemble $u_C$ ?', o:[
        [lent?A:B,1,lent?'τ = $RC$ = '+R.f(tau,'s')+' et $T$/2 = '+String(m/2).replace('.',',')+' τ ≫ 5τ : à chaque front, le condensateur repart de ±$U$ et a le temps de rejoindre la nouvelle valeur.'
                       :'τ = $RC$ = '+R.f(tau,'s')+' et $T$ = '+String(m).replace('.',',')+' τ : la demi-période est bien plus courte que τ, le condensateur n’a le temps de suivre qu’un petit morceau d’exponentielle, presque une droite.'],
        [lent?B:A,0,lent?'Ce serait le cas pour $T$ ≪ τ. Ici la période est longue devant τ.':'Ce serait le cas pour $T$ ≫ τ. Ici la demi-période est trop courte pour que $u_C$ rejoigne ±$U$.'],
        ['Exactement le même carré que $u_e$, sans aucun arrondi.',0,'Ce serait oublier la mémoire du condensateur : sa tension ne peut pas sauter aux fronts.'],
        ['Une sinusoïde de fréquence 1/$T$ et d’amplitude $U$.',0,'Le circuit est linéaire, mais il ne garde pas seulement le fondamental, et sans perte : la réponse reste faite de morceaux d’exponentielle.']] };
    }}),

  /* ---------- 2.4 Euler ---------- */
  fixe({ id:'2-06', t:'E', l:[L('c2-sec-euler','§ 2.4 Méthode 3 : le calcul numérique')],
    q:'La méthode d’Euler remplace d$u_C$/d$t$ par ($u_C$($t$ + Δ$t$) − $u_C$($t$))/Δ$t$ et avance pas à pas. Que donne-t-elle ?',
    o:[['Une approximation, point par point, d’autant meilleure que le pas Δ$t$ est petit ; un petit pas coûte du calcul.',1,'C’est, en version minimale, la machinerie des simulateurs : elle s’applique à presque tout circuit, mais ne donne ni loi générale ni forme analytique.'],
       ['La solution exacte, quel que soit le pas.',0,'Idée fausse fréquente : « Euler est exact ». Remplacer une dérivée par un écart fini introduit une erreur, visible avec un grand pas.'],
       ['Une meilleure précision avec un grand pas, car il y a moins d’étapes où se tromper.',0,'C’est l’inverse : un grand pas suit mal la courbure de la solution.'],
       ['Une formule littérale de $u_C$($t$), comme l’équation différentielle.',0,'Le calcul numérique ne donne que des valeurs, pas d’expression en fonction de $R$ et $C$.']] }),
  tpl({ id:'2-07', t:'E', c:1, l:[L('c2-sec-euler','§ 2.4 Méthode 3 : le calcul numérique')],
    gen:function(R){
      var U = R.pick([5,10,12]), u0 = U*R.pick([0.25,0.5,0.75]), h = R.pick([0.5,0.1]), hs = h===0.5?'τ/2':'τ/10';
      return { fig:S.rc({e:'u_e',ev:R.f(U,'V'),Rv:'',Cv:''}),
        q:'$u_e$ vaut '+R.f(U,'V')+'. À l’instant $t$, $u_C$ = '+R.f(u0,'V')+'. Avec la méthode d’Euler, $u_C$($t$ + Δ$t$) ≃ $u_C$($t$) + Δ$t$ ($u_e$ − $u_C$($t$))/($RC$), et un pas Δ$t$ = '+hs+', que vaut $u_C$ un pas plus tard ?', o:[
        [R.f(u0+h*(U-u0),'V'),1,'Δ$t$/($RC$) = '+String(h).replace('.',',')+' : '+R.f(u0,'V')+' + '+String(h).replace('.',',')+' × ('+R.f(U,'V')+' − '+R.f(u0,'V')+').'],
        [R.f(U-(U-u0)*Math.exp(-h),'V'),0,'C’est la solution exacte de l’équation, pas le pas d’Euler. L’écart entre les deux est justement l’erreur de la méthode.'],
        [R.f(u0+h*U,'V'),0,'On a oublié de retrancher $u_C$($t$) : le courant de charge est proportionnel à $u_e$ − $u_C$, pas à $u_e$.'],
        [R.f(u0+(U-u0)/h,'V'),0,'Le rapport est inversé : on multiplie par Δ$t$/τ, pas par τ/Δ$t$. Le résultat dépasse même $u_e$, ce qui est impossible.']] };
    }}),
  fixe({ id:'2-08', t:'A', l:[L('c2-sec-euler','§ 2.4 Méthode 3 : le calcul numérique')],
    q:'RC soumis à un échelon $U$, pas Δ$t$ = τ/2. Euler donne 0,50 $U$, 0,75 $U$, 0,875 $U$ ; la solution exacte vaut 0,39 $U$, 0,63 $U$, 0,78 $U$ aux mêmes instants. Que conclure ?',
    o:[['Le pas est trop grand : avec Δ$t$ = τ/10, l’écart devient presque invisible, au prix de cinq fois plus de calculs.',1,'Le compromis précision / coût du calcul est le cœur de la méthode numérique.'],
       ['La solution exacte est fausse, puisque le calcul numérique est plus moderne.',0,'C’est la solution exacte qui sert de référence ; Euler l’approche.'],
       ['Il faut prendre un pas plus grand pour aller plus vite vers la valeur finale.',0,'Un pas plus grand augmente l’erreur ; il peut même rendre le calcul instable.'],
       ['Euler ne s’applique pas au RC.',0,'Il s’applique ; le cours le montre justement sur le RC pour voir l’outil « à nu ».']] }),

  /* ---------- 2.5 Fourier, phaseurs, Bode ---------- */
  fixe({ id:'2-09', t:'A', l:[L('c2-sec-phaseurs','§ 2.5 Méthode 4 : phaseurs et impédances')],
    q:'L’impédance d’un condensateur est $Z_C$ = 1/(j$Cω$). Comment se comporte-t-il en continu et à très haute fréquence ?',
    o:[['En continu, comme un circuit ouvert ($|Z_C|$ → ∞) ; à très haute fréquence, comme un court-circuit ($|Z_C|$ → 0).',1,'Le module 1/($Cω$) décroît quand la fréquence augmente. Pour la bobine, $Z_L$ = j$Lω$, c’est l’inverse.'],
       ['En continu, comme un court-circuit ; à haute fréquence, comme un circuit ouvert.',0,'C’est le comportement de la bobine ($Z_L$ = j$Lω$), confondu avec celui du condensateur.'],
       ['Comme une résistance fixe, quelle que soit la fréquence.',0,'C’est justement ce qui distingue $C$ et $L$ de $R$ : leur impédance dépend de ω.'],
       ['Comme un circuit ouvert dans les deux cas.',0,'Vrai en continu seulement : à haute fréquence, le condensateur laisse passer le signal.']] }),
  tpl({ id:'2-10', t:'E', c:1, l:[L('c2-sec-phaseurs','§ 2.5 Fonction de transfert et diagramme de Bode')],
    gen:function(R){
      var r = R.pick(RR), c = R.pick(CC), fc = 1/(2*Math.PI*r*c);
      return { fig:S.rc({ac:true,e:'u_e',ev:'',Rv:R.f(r,'Ω'),Cv:R.f(c,'F')}),
        q:'Sortie sur $C$, $H$(j$ω$) = 1/(1 + j$ωRC$). Quelle est la fréquence de coupure $f_c$ de ce filtre ?', o:[
        [R.f(fc,'Hz'),1,'$f_c$ = 1/(2π$RC$). En dessous, le RC laisse passer ; au-dessus, il atténue.'],
        [R.f(1/(r*c),'Hz'),0,'1/($RC$) est la pulsation de coupure $ω_c$ en rad/s, pas la fréquence en hertz : il manque la division par 2π.'],
        [R.f(2*Math.PI/(r*c),'Hz'),0,'On a multiplié par 2π au lieu de diviser : $ω$ = 2π$f$, donc $f$ = $ω$/(2π).'],
        [R.f(fc*1000,'Hz'),0,'Erreur de puissance de dix dans le produit $RC$ : attention aux préfixes (k, n, µ).']] };
    }}),
  tpl({ id:'2-11', t:'A', c:1, l:[L('c2-sec-phaseurs','§ 2.5 Fonction de transfert et diagramme de Bode')],
    gen:function(R){
      var r = R.pick(RR), c = R.pick(CC), fc = 1/(2*Math.PI*r*c), m = R.pick([0.5,2,3,5]), U = R.pick([1,2,5,10]), f = m*fc;
      return { fig:S.rc({ac:true,e:'u_e',ev:'',Rv:R.f(r,'Ω'),Cv:R.f(c,'F')}),
        q:'$u_e$ est une sinusoïde d’amplitude '+R.f(U,'V')+' et de fréquence '+R.f(f,'Hz')+'. Quelle est l’amplitude de $u_C$ en régime permanent ?', o:[
        [R.f(U/Math.sqrt(1+m*m),'V'),1,'$f_c$ = 1/(2π$RC$) = '+R.f(fc,'Hz')+', donc $f$/$f_c$ = '+String(m).replace('.',',')+' et $|H|$ = 1/√(1 + ($f$/$f_c$)²).'],
        [R.f(U/m,'V'),0,'C’est l’asymptote à −20 dB par décade, valable seulement loin au-dessus de $f_c$ ; près de $f_c$, elle se trompe nettement.'],
        [R.f(U/(1+m),'V'),0,'On a additionné les modules : $|1 + jx|$ = √(1 + $x$²), pas 1 + $x$.'],
        [R.f(U,'V'),0,'Le condensateur n’est pas transparent : à cette fréquence, son impédance est comparable à $R$ et le diviseur atténue.']] };
    }}),
  fixe({ id:'2-12', t:'E', l:[L('c2-sec-phaseurs','§ 2.5 Diagramme de Bode')],
    q:'Sur le diagramme de Bode du RC (sortie sur $C$), que lit-on à la fréquence de coupure $f_c$ = 1/(2π$RC$), puis au-delà ?',
    o:[['À $f_c$, le gain vaut −3 dB et la phase −45° ; au-delà, le gain décroît de 20 dB par décade.',1,'−3 dB correspond à $|H|$ = 1/√2 ≈ 0,707. Le RC est un filtre passe-bas.'],
       ['À $f_c$, le gain vaut −6 dB et la phase −90°.',0,'−6 dB serait $|H|$ = 1/2, et −90° la phase limite, atteinte seulement très loin au-dessus de $f_c$.'],
       ['À $f_c$, le gain tombe à zéro : le signal est coupé.',0,'« Coupure » ne veut pas dire suppression : le signal est atténué de 3 dB seulement, puis de plus en plus.'],
       ['Au-delà de $f_c$, le gain remonte de 20 dB par décade.',0,'Le condensateur court-circuite la sortie quand la fréquence augmente : le gain baisse.']] }),
  fixe({ id:'2-13', t:'E', l:[L('c2-sec-phaseurs','§ 2.5 Méthode 4 : Fourier et phaseurs')],
    q:'On veut prévoir la sortie d’un redresseur à diode attaqué par un signal carré de 10 V. Peut-on décomposer le carré en sinusoïdes, calculer la réponse à chacune par les phaseurs, puis additionner ?',
    o:[['Non : additionner les réponses suppose un circuit linéaire (superposition). La diode, en grand signal, ne l’est pas.',1,'Fourier décrit n’importe quel signal périodique, mais la méthode des phaseurs n’analyse que des circuits linéaires.'],
       ['Oui : Fourier s’applique à tous les circuits, puisqu’il s’applique à tous les signaux.',0,'Idée fausse fréquente. Décomposer le signal est toujours possible ; additionner les réponses ne l’est que si le circuit est linéaire.'],
       ['Oui, à condition de prendre assez d’harmoniques.',0,'Le nombre d’harmoniques n’y change rien : c’est la superposition qui est interdite.'],
       ['Oui, si l’on remplace la diode par sa résistance statique.',0,'La diode conduit ou bloque selon le signe : une seule résistance ne la décrit pas pour un signal de 10 V.']] }),

  /* ---------- 2.6 Représentation, régime, Laplace ---------- */
  fixe({ id:'2-14', t:'E', l:[L('c2-sec-laplace','§ 2.6 Temps, fréquence, transitoire, permanent')],
    q:'« Analyse fréquentielle » veut-il dire « régime permanent » ?',
    o:[['Non : temps / fréquence est le choix de la représentation ; transitoire / permanent est une phase de la vie du circuit. Ce sont deux questions distinctes.',1,'La carte du cours croise les deux : un permanent peut s’écrire dans le temps, et un transitoire peut se traiter en fréquence (Laplace).'],
       ['Oui : en fréquence, on ne décrit que le permanent.',0,'C’est vrai des phaseurs seulement ; la transformée de Laplace traite le transitoire dans une représentation fréquentielle.'],
       ['Oui, et analyse temporelle veut dire régime transitoire.',0,'Confusion fréquente : $u$($t$) = $U_m$ cos($ωt$ + $φ$) est une description temporelle d’un régime permanent.'],
       ['Non : l’analyse fréquentielle décrit seulement le transitoire.',0,'Les phaseurs, outil fréquentiel, ne décrivent justement que le permanent.']] }),
  fixe({ id:'2-15', t:'E', l:[L('c2-sec-laplace','§ 2.6 La transformée de Laplace')],
    q:'À quoi sert la transformée de Laplace dans ce cours ?',
    o:[['À traiter transitoire et permanent dans une même algèbre, pour un circuit linéaire ; avec $s$ = j$ω$, on retrouve les phaseurs.',1,'Les impédances deviennent $Z_C$ = 1/($sC$), $Z_L$ = $sL$ : même loi d’Ohm généralisée que les phaseurs, avec j$ω$ remplacé par $s$.'],
       ['Seulement au transitoire : le permanent relève des phaseurs.',0,'Idée fausse fréquente : « Laplace ne sert qu’aux transitoires ». La réponse de Laplace contient aussi le terme permanent.'],
       ['À analyser les circuits non linéaires, comme l’oscillateur à relaxation.',0,'Laplace suppose un circuit linéaire et invariant ; il ne s’applique pas tel quel aux seuils.'],
       ['À remplacer la mesure : elle donne le comportement réel, tous effets compris.',0,'C’est ce que donne la mesure. Laplace donne le comportement du modèle linéaire.']] }),
  fixe({ id:'2-16', t:'A', c:1, l:[L('c2-sec-laplace','§ 2.6 Pôles et réponse')],
    fig:S.rc({e:'u_e',ev:'0 → U',Rv:'10 kΩ',Cv:'100 nF'}),
    q:'Réponse de ce RC (τ = 1 ms) à un échelon $U$. En Laplace, elle a deux pôles. Lequel produit le transitoire, et où est-il ?',
    o:[['Le pôle du circuit, $s$ = −1/τ = −1000 s<sup>−1</sup> : il donne l’exponentielle e<sup>−<i>t</i>/τ</sup>, qui s’éteint.',1,'Le pôle $s$ = 0 appartient à la source (l’échelon) et donne la constante qui reste : le permanent. Plus un pôle est à gauche, plus son exponentielle s’éteint vite.'],
       ['Le pôle $s$ = 0 de la source.',0,'Un pôle en 0 donne une constante : c’est le régime permanent, pas le transitoire.'],
       ['Un pôle du circuit en $s$ = +1000 s<sup>−1</sup>.',0,'Erreur de signe : un pôle à droite donnerait une exponentielle qui diverge. Le RC est stable.'],
       ['Un pôle du circuit en $s$ = −159 s<sup>−1</sup>.',0,'159 = 1/(2π τ) en hertz : c’est $f_c$, confondue avec la position du pôle, qui est −1/τ en s<sup>−1</sup>.']] }),
  fixe({ id:'2-17', t:'A', l:[L('c2-sec-retroaction','§ 2.9 Stabilité et pôles'),L('c2-sec-laplace','§ 2.6')],
    q:'Un système bouclé a un pôle en $s$ = +200 s<sup>−1</sup>. Que fait sa réponse à une petite perturbation ?',
    o:[['Elle croît comme e<sup>200<i>t</i></sup> : le système est instable, et la croissance ne s’arrête qu’à la saturation.',1,'Un pôle à gauche donne une exponentielle qui s’éteint ; un pôle à droite, une exponentielle qui diverge. On lit la stabilité sans résoudre d’équation.'],
       ['Elle s’éteint très vite, en 1/200 s.',0,'Ce serait le cas d’un pôle en −200 s<sup>−1</sup> ; ici le signe est positif.'],
       ['Elle oscille à 200 Hz avec une amplitude constante.',0,'Une oscillation entretenue correspond à des pôles sur l’axe imaginaire, pas à un pôle réel positif.'],
       ['Rien de particulier : seule la valeur absolue du pôle compte.',0,'C’est le signe de la partie réelle qui décide de la stabilité.']] }),

  /* ---------- 2.7 Panorama ---------- */
  fixe({ id:'2-18', t:'E', l:[L('c2-sec-panorama','§ 2.7 Quelle méthode choisir ?')],
    q:'Entre mesure, équation différentielle, calcul numérique et Fourier-phaseurs, quelle méthode faut-il choisir ?',
    o:[['Celle qui convient au besoin : on arbitre entre précision, coût, temps disponible et ce que l’on veut savoir.',1,'Chaque méthode a ce qu’elle donne, ce qu’elle exige et sa limite. Tant que le circuit reste linéaire, on reste dans l’analyse systématique.'],
       ['Toujours la plus précise.',0,'La plus précise n’est pas toujours disponible ni utile : une estimation suffit souvent.'],
       ['Toujours le calcul numérique, puisqu’il marche presque partout.',0,'Il ne donne ni loi générale ni forme analytique : on ne voit pas l’influence de $R$ et $C$.'],
       ['Toujours l’équation différentielle, car elle est exacte.',0,'Elle devient vite difficile dès que les sources et le réseau se compliquent.']] }),
  fixe({ id:'2-19', t:'A', l:[L('c2-sec-methodes12','§ 2.3 Méthode 1 : mesurer'),L('c2-sec-panorama','§ 2.7')],
    q:'Pourquoi l’ingénieur ne peut-il pas s’en tenir à la mesure à l’oscilloscope ?',
    o:[['Une mesure répond pour un circuit, une fréquence et un jeu de valeurs ; elle ne fournit pas la loi, et elle suppose que le circuit existe déjà.',1,'D’où la nécessité de savoir aussi écrire l’équation (méthode 2).'],
       ['Parce que la mesure est toujours fausse.',0,'Au contraire, elle donne le comportement réel, tous effets compris ; sa limite est ailleurs.'],
       ['Parce qu’un oscilloscope ne voit pas les signaux carrés.',0,'Il les voit très bien, avec leurs temps de montée.'],
       ['Parce que la mesure ne s’applique qu’aux circuits non linéaires.',0,'Elle s’applique à tout circuit qui existe sur la paillasse.']] }),

  /* ---------- 2.8 Oscillateur à relaxation ---------- */
  fixe({ id:'2-20', t:'E', c:1, l:[L('c2-sec-oscillateur','§ 2.8 L’oscillateur à relaxation')],
    fig:S.relax({}),
    q:'Pourquoi ne peut-on pas décrire cet oscillateur par une seule équation différentielle valable à tout instant, comme le RC ?',
    o:[['Parce que la règle change à chaque seuil : il faut suivre le circuit état par état (sortie à +$V_sat$, puis à −$V_sat$), par inspection incrémentale.',1,'Dès qu’il y a mélange de linéaire (le RC) et de seuils (deux états), l’analyse n’est plus systématique.'],
       ['Parce que le condensateur n’obéit plus à $i = C$ d$u$/d$t$.',0,'Il y obéit toujours ; c’est la tension vers laquelle il se charge qui change à chaque commutation.'],
       ['Parce que l’amplificateur opérationnel est inconnu.',0,'Son comportement vu de l’extérieur suffit : un comparateur à deux états.'],
       ['On peut : c’est l’équation du RC avec $u_e = u_s$.',0,'$u_s$ n’est pas une source donnée : elle bascule selon $u_C$. L’équation n’est valable que par morceaux.']] }),
  fixe({ id:'2-21', t:'E', c:1, l:[L('c2-sec-oscillateur','§ 2.8 L’amplificateur opérationnel, boîte noire')],
    fig:S.relax({}),
    q:'L’AOP a un gain $A$ ≈ 10<sup>5</sup> et sature à ±$V_sat$. Dans cet oscillateur, peut-on écrire $u_+$ ≃ $u_−$ ?',
    o:[['Non : la rétroaction positive par $R_1$, $R_2$ l’emporte ; l’AOP fonctionne en comparateur, sa sortie est à +$V_sat$ ou à −$V_sat$.',1,'$u_+$ ≃ $u_−$ n’est pas une règle de l’AOP ; c’est une conséquence d’une rétroaction négative qui domine, sans saturation. C’est le montage qui fixe le régime.'],
       ['Oui : c’est toujours vrai pour un AOP.',0,'Idée fausse fréquente. Sans rétroaction négative dominante, rien ne ramène l’écart vers zéro.'],
       ['Oui, parce que $R$ et $C$ forment une rétroaction négative.',0,'Elle existe, mais elle est lente : au moment du seuil, la rétroaction positive, instantanée, l’emporte.'],
       ['Non, car les courants d’entrée de l’AOP ne sont pas nuls.',0,'Dans le modèle du cours, ils sont nuls ; la raison est le régime de comparateur.']] }),
  tpl({ id:'2-22', t:'A', c:1, l:[L('c2-sec-oscillateur','§ 2.8 L’oscillateur à relaxation')],
    gen:function(R){
      var pr = R.pick([[10e3,22e3],[10e3,47e3],[22e3,10e3],[47e3,10e3],[10e3,20e3],[20e3,10e3]]), r1 = pr[0], r2 = pr[1], Vs = R.pick([10,12,13.5]), k = r1/(r1+r2);
      return { fig:S.relax({R1v:R.f(r1,'Ω'),R2v:R.f(r2,'Ω')}),
        q:'La sortie sature à ±'+R.f(Vs,'V')+'. Entre quels seuils la tension $u_C$ oscille-t-elle ?', o:[
        ['±'+R.f(k*Vs,'V'),1,'$u_+ = k u_s$ avec $k = R_1$/($R_1 + R_2$) = '+String(+k.toFixed(3)).replace('.',',')+' : les seuils sont ±$kV_sat$, et le condensateur oscille entre eux.'],
        ['±'+R.f(Vs*r2/(r1+r2),'V'),0,'Diviseur inversé : $u_+$ est pris aux bornes de $R_1$, donc $k = R_1$/($R_1 + R_2$).'],
        ['±'+R.f(Vs,'V'),0,'Le condensateur se charge vers ±$V_sat$, mais il n’y arrive jamais : la sortie bascule dès que $u_C$ atteint ±$kV_sat$.'],
        ['±'+R.f(Vs*r1/r2,'V'),0,'Un diviseur de tension donne $R_1$/($R_1 + R_2$), pas le rapport $R_1$/$R_2$.']] };
    }}),
  tpl({ id:'2-23', t:'E', c:1, l:[L('c2-sec-oscillateur','§ 2.8 La période')],
    gen:function(R){
      var pr = R.pick([[10e3,10e3],[10e3,20e3],[20e3,10e3],[22e3,22e3],[47e3,47e3]]), r1 = pr[0], r2 = pr[1], r = R.pick([10e3,22e3,47e3]), c = R.pick([10e-9,22e-9,47e-9,100e-9]);
      var k = r1/(r1+r2), tau = r*c, l = Math.log((1+k)/(1-k));
      return { fig:S.relax({Rv:R.f(r,'Ω'),Cv:R.f(c,'F'),R1v:R.f(r1,'Ω'),R2v:R.f(r2,'Ω')}),
        q:'Quelle est la période $T$ du signal carré $u_s$ ? (Un demi-cycle : $u_C$ passe de −$kV_sat$ à +$kV_sat$ en se chargeant vers +$V_sat$.)', o:[
        [R.f(2*tau*l,'s'),1,'$k$ = '+String(+k.toFixed(3)).replace('.',',')+' ; $T$ = 2$RC$ ln((1 + $k$)/(1 − $k$)), deux demi-cycles identiques.'],
        [R.f(tau*l,'s'),0,'C’est un demi-cycle seulement : la période compte la charge et la décharge.'],
        [R.f(2*tau,'s'),0,'On a oublié le logarithme : la durée dépend des seuils, donc de $k$.'],
        [R.f(2*tau*Math.log(1/(1-k)),'s'),0,'Le condensateur ne part pas de 0 à chaque demi-cycle, mais de −$kV_sat$ : sa mémoire compte.']] };
    }}),

  /* ---------- 2.9 Rétroaction ---------- */
  fixe({ id:'2-24', t:'E', c:1, l:[L('c2-sec-retroaction','§ 2.9 Abstraire par la rétroaction')],
    fig:S.retro({}),
    q:'En rétroaction négative, $H_f$ = $A$/(1 + $Ak$). Si $|Ak|$ ≫ 1, $H_f$ ≃ 1/$k$. Pourquoi ce résultat est-il précieux ?',
    o:[['Le comportement est fixé par le réseau de rétroaction $k$ (des résistances), et non par $A$, dont la valeur varie d’un exemplaire à l’autre.',1,'C’est aussi une abstraction : pour écrire $H_f$, on n’a pas besoin de savoir ce qu’il y a dans le bloc $A$.'],
       ['Il montre que le gain $A$ de l’amplificateur est inutile.',0,'Sans $A$ grand, la condition $|Ak|$ ≫ 1 tombe et $H_f$ ≠ 1/$k$.'],
       ['Il donne un gain plus grand que $A$.',0,'$H_f$ ≃ 1/$k$ est bien plus petit que $A$ : on échange du gain contre de la précision.'],
       ['Il n’est valable qu’en continu.',0,'Avec Laplace, $A$($s$) et $k$($s$) peuvent dépendre de la fréquence ; la condition $|Ak|$ ≫ 1 se lit fréquence par fréquence.']] }),
  tpl({ id:'2-25', t:'E', c:1, l:[L('c2-sec-retroaction','§ 2.9 Abstraire par la rétroaction')],
    gen:function(R){
      var A = R.pick([1e5,2e5,5e5]), k = R.pick([0.01,0.02,0.05,0.1]);
      return { fig:S.retro({}),
        q:'Rétroaction négative : $A$ = '+nb(A)+', $k$ = '+String(k).replace('.',',')+'. Que vaut, à mieux que 1 % près, le gain en boucle fermée $u_s$/$u_e$ ?', o:[
        [nb(1/k),1,'$Ak$ = '+nb(A*k)+' ≫ 1, donc $H_f$ = $A$/(1 + $Ak$) ≃ 1/$k$.'],
        [nb(A),0,'C’est le gain en boucle ouverte : la boucle le divise par 1 + $Ak$.'],
        [nb(A*k),0,'C’est le gain de boucle $Ak$, qui sert à juger la précision, pas le gain du système bouclé.'],
        [nb(k),0,'Le gain bouclé est l’inverse de $k$, pas $k$ lui-même.']] };
    }}),
  tpl({ id:'2-26', t:'A', c:1, l:[L('c2-sec-retroaction','§ 2.9 Laplace rend la rétroaction praticable')],
    gen:function(R){
      var A = R.pick([20,50,100]), k = R.pick([0.1,0.2]);
      return { fig:S.retro({}),
        q:'Rétroaction négative avec un amplificateur de gain modeste : $A$ = '+A+', $k$ = '+String(k).replace('.',',')+'. Que vaut le gain en boucle fermée ?', o:[
        [nb(A/(1+A*k)),1,'$H_f$ = $A$/(1 + $Ak$) avec $Ak$ = '+String(A*k).replace('.',',')+'.'],
        [nb(1/k),0,'1/$k$ suppose $|Ak|$ ≫ 1 ; ici $Ak$ = '+String(A*k).replace('.',',')+', l’approximation n’est pas valable.'],
        [nb(A/(1-A*k)),0,'Erreur de signe : $A$/(1 − $Ak$) est la formule de la rétroaction positive.'],
        [nb(A),0,'C’est le gain sans boucle.']] };
    }}),
  fixe({ id:'2-27', t:'A', c:1, l:[L('c2-sec-retroaction','§ 2.9 Laplace rend la rétroaction praticable')],
    fig:S.retro({A:'A(s)'}),
    q:'Un amplificateur à un pôle, $A$($s$) = $A_0$/(1 + $s$/$ω_p$), est bouclé en rétroaction négative de fraction $k$. Que deviennent le gain et la bande passante ?',
    o:[['Le gain est divisé par 1 + $A_0k$, et le pôle est repoussé de −$ω_p$ à −$ω_p$(1 + $A_0k$) : la bande passante est multipliée par le même facteur.',1,'On échange du gain contre de la bande passante, et on le lit directement sur la position du pôle.'],
       ['Gain et bande passante sont tous deux multipliés par 1 + $A_0k$.',0,'Le gain bouclé ne peut pas dépasser $A_0$ : la rétroaction négative le réduit.'],
       ['Le gain baisse, la bande passante ne change pas.',0,'Le pôle bouge : $H_f$($s$) a son pôle en −$ω_p$(1 + $A_0k$).'],
       ['Rien ne change : la rétroaction ne modifie pas les pôles.',0,'Les pôles de $H_f$ sont les racines de 1 + $Ak$ = 0 : la boucle les déplace.']] }),
  fixe({ id:'2-28', t:'A', c:1, l:[L('c2-sec-retroaction','§ 2.9 Rétroaction positive')],
    fig:S.retro({signe:'+'}),
    q:'En rétroaction positive, $H_f$ = $A$/(1 − $Ak$). Avec $A$($s$) = $A_0$/(1 + $s$/$ω_p$) et $A_0k$ > 1, que se passe-t-il ?',
    o:[['Le pôle passe à droite, en $s$ = $ω_p$($A_0k$ − 1) : la moindre variation croît exponentiellement, jusqu’à la saturation.',1,'C’est l’emballement qui précède la commutation de l’oscillateur à relaxation ; à la saturation, le cadre linéaire de Laplace s’arrête aussi.'],
       ['Le gain devient très précis, égal à 1/$k$.',0,'Cette précision est celle de la rétroaction négative.'],
       ['Le système se stabilise plus vite.',0,'La rétroaction positive renforce les variations : elle crée des seuils et de la commutation.'],
       ['La sortie oscille indéfiniment en sinusoïde pure.',0,'Un pôle réel positif donne une divergence, pas une sinusoïde entretenue.']] }),

  /* ---------- 2.11 Feuille de route ---------- */
  fixe({ id:'2-29', t:'E', l:[L('c2-sec-feuille','§ 2.11 Feuille de route')],
    q:'Devant un circuit dont les signaux varient dans le temps, quelle est la première question à se poser ?',
    o:[['Suis-je dans le cas systématique ? Circuit linéaire : quatre méthodes au choix. Seuils ou non-linéarités : inspection état par état.',1,'La question n’est pas « quelle équation ? ». Un système réel complexe se comprend souvent par abstraction (rétroaction, quadripôles, blocs fonctionnels).'],
       ['Quelle équation différentielle écrire ?',0,'C’est commencer par calculer : pour l’oscillateur à relaxation, aucune équation unique n’existe.'],
       ['Quel est le pas de calcul numérique à utiliser ?',0,'Le calcul numérique est une méthode parmi d’autres ; il faut d’abord savoir dans quel cas on est.'],
       ['Quelle est la fréquence de coupure ?',0,'Elle n’a de sens que pour un circuit linéaire en régime sinusoïdal : c’est déjà un choix de méthode.']] })
  ];

  EA1.banque(2, {
    titre:'Analyse temporelle',
    idee:'Un chapitre de vue d’ensemble. Le RC attaqué par un signal carré sert de cas d’étude pour quatre méthodes : mesurer, écrire l’équation différentielle (τ = <span class="qf"><i>RC</i></span>), avancer pas à pas (Euler), passer en fréquence (Fourier, phaseurs, Bode). Laplace les prolonge : transitoire et permanent dans une même algèbre, pôles et stabilité. Quand des seuils apparaissent (l’oscillateur à relaxation), on suit le circuit état par état. La rétroaction est une abstraction : en boucle négative, le gain vaut environ <span class="qf">1/<i>k</i></span>.',
    minutes:15, tirage:8, items:items });
})();
