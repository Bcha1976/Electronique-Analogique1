/* Banque de questions EA1, chapitre 4 : Le transistor bipolaire.
 * Chaque question est autonome : valeurs et circuit dans l’énoncé. Format : voir assets/eval.js et assets/bank/ch1.js.
 * Exemple du cours : V_CC = 12 V, R_1 = 47 kΩ, R_2 = 10 kΩ, R_C = 2,2 kΩ, R_E = 1 kΩ, β = 100, V_A = 100 V
 * → I_C = 1,29 mA, V_CE = 7,9 V, g_m = 49,8 mS, r_π = 2,0 kΩ, r_o ≈ 78 kΩ. V_T = 25,85 mV. */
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
  function L(h, s){ return { h:'ch4.html#'+h, s:s }; }
  function nb(x){ var v = +(+x).toPrecision(3), a = Math.abs(v), e = Math.floor(a), d = String(+(a-e).toFixed(6)).slice(2);
    var s = String(e).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (d ? ',' + d.slice(0, Math.max(0, 3 - String(e).replace(/^0$/,'').length)) : '');
    return (v < 0 ? '−' : '') + s.replace(/,$/, ''); }
  var VT = 0.02585;

  var items = [

  /* ---------- 4.1 Présentation ---------- */
  fixe({ id:'4-01', t:'E', l:[L('sec-4-1-1','§ 4.1.1 Deux fonctions, une idée commune')],
    q:'Un amplificateur audio reçoit 1 mW d’un lecteur et fournit 1 W au haut-parleur. D’où vient la puissance de sortie ?',
    o:[['De l’alimentation : le transistor utilise le petit signal pour moduler la puissance que lui fournit l’alimentation, à travers son circuit de polarisation.',1,'Le transistor copie la forme du signal faible ; il ne fabrique pas de puissance et ne convertit pas celle de l’entrée.'],
       ['Du transistor, qui crée de la puissance.',0,'Idée fausse fréquente : rien ne crée de puissance. Le bilan se ferme par l’alimentation.'],
       ['De l’entrée, que le transistor transforme comme un transformateur.',0,'Un transformateur restitue au secondaire ce qu’il prélève au primaire ; le transistor, lui, ne prend presque rien à l’entrée.'],
       ['Du haut-parleur, qui renvoie de l’énergie.',0,'Le haut-parleur reçoit la puissance, il ne la fournit pas.']] }),
  fixe({ id:'4-02', t:'A', l:[L('sec-4-1-2','§ 4.1.2 Le bipolaire et l’effet de champ')],
    q:'Pourquoi le transistor MOS a-t-il été une révolution pour l’électronique numérique, alors que le bipolaire reste très utilisé en amplification ?',
    o:[['La commande du MOS est un champ électrique qui n’absorbe pratiquement aucun courant, idéal pour commuter ; le bipolaire absorbe un courant de base, mais une faible tension d’entrée y commande un grand courant.',1,'La propriété du MOS est inhérente au composant. Pour le bipolaire, l’entrée qui « avale » du courant est un défaut en logique TTL et un atout en radiofréquence.'],
       ['Le MOS amplifie davantage que le bipolaire.',0,'Ce n’est pas la raison donnée : c’est la commande sans courant qui compte en numérique.'],
       ['Le bipolaire ne sait pas commuter.',0,'Il commute très bien (blocage, saturation) ; sa commande consomme simplement un courant.'],
       ['Le MOS n’a que deux bornes.',0,'Il en a trois (grille, drain, source), comme tout transistor.']] }),
  fixe({ id:'4-03', t:'A', l:[L('sec-4-1-3','§ 4.1.3 Le transistor générique')],
    q:'Quel modèle de pensée le cours propose-t-il pour tous les transistors ?',
    o:[['Une résistance entre deux bornes, commandée par un signal appliqué à la troisième : très grande au blocage, faible en conduction, variant avec le signal en amplification.',1,'Blocage et conduction servent à commuter ; l’amplification utilise une valeur moyenne fixée par la polarisation.'],
       ['Un transformateur dont le rapport est réglé par la base.',0,'Le transistor ne transfère pas la puissance de l’entrée vers la sortie.'],
       ['Deux diodes tête-bêche, sans autre propriété.',0,'Deux diodes séparées ne produisent pas d’effet transistor : la commande d’un courant par l’autre jonction manque.'],
       ['Une source de tension commandée par le courant de sortie.',0,'C’est l’entrée qui commande la sortie, pas l’inverse.']] }),

  /* ---------- 4.2 Caractéristiques ---------- */
  tpl({ id:'4-04', t:'E', l:[L('sec-4-2-1','§ 4.2.1 Identification des bornes et relations')],
    gen:function(R){
      var b = R.pick([50,100,150,200,300]), IB = R.pick([10,20,25,40])*1e-6, IE = (b+1)*IB, a = b/(b+1);
      return { q:'Un npn en régime actif a $β$ = '+b+' et un courant de base $I_B$ = '+R.f(IB,'A')+'. Que valent $I_E$ et $α = I_C/I_E$ ?', o:[
        ['$I_E$ = '+R.f(IE,'A')+' ; $α$ = '+nb(a),1,'$I_C = βI_B$, $I_E = (β + 1)I_B$ et $α = β/(β + 1)$ : presque tout le courant d’émetteur arrive au collecteur.'],
        ['$I_E$ = '+R.f(b*IB,'A')+' ; $α$ = '+nb(a),0,'C’est $I_C$ : l’émetteur reçoit aussi le courant de base, $I_E = I_C + I_B$.'],
        ['$I_E$ = '+R.f(IE,'A')+' ; $α$ = '+nb(1/a),0,'Rapport inversé : $α$ = $I_C/I_E$ est un peu inférieur à 1.'],
        ['$I_E$ = '+R.f(IE,'A')+' ; $α$ = '+nb(1/b),0,'1/$β$ est le rapport $I_B/I_C$, pas $α$.']] };
    }}),
  fixe({ id:'4-05', t:'E', l:[L('sec-4-2-1','§ 4.2.1 Attention : β n’est pas une constante')],
    q:'La fiche technique d’un transistor indique $β$ « de 100 à 300 ». Comment en tenir compte dans un circuit ?',
    o:[['Concevoir le circuit pour qu’il fonctionne quel que soit $β$ : il varie avec le courant, la température, et d’un exemplaire à l’autre (un facteur 2 ou 3 n’a rien d’exceptionnel).',1,'C’est l’enjeu des circuits de polarisation : fixer $I_C$ et $V_CE$ sans dépendre de $β$.'],
       ['Prendre $β$ = 200, la valeur moyenne, et calculer avec.',0,'Idée fausse fréquente : « $β$ est une constante ». Un circuit calculé pour une valeur de $β$ peut être saturé avec un autre exemplaire.'],
       ['Mesurer $β$ de chaque transistor et ajuster les résistances.',0,'Impossible en série, et $β$ change encore avec la température.'],
       ['Ignorer $β$ : il n’intervient jamais.',0,'Il intervient dans le courant de base, et dans $I_C$ si le circuit est mal polarisé.']] }),
  fixe({ id:'4-06', t:'A', l:[L('sec-4-2-3','§ 4.2.3 Le graphe à quatre quadrants')],
    q:'Le graphe à quatre quadrants d’un npn en émetteur commun regroupe trois caractéristiques. Lesquelles ?',
    o:[['L’entrée $v_BE$($i_B$), une exponentielle ; le transfert $i_C = βi_B$, une droite par l’origine ; la sortie $i_C$($v_CE$), une famille de courbes, une par valeur de $i_B$.',1,'On suit un signal de $v_BE$ à $i_B$, puis à $i_C$, puis, avec la droite de charge, à $v_CE$. Le quatrième quadrant est peu utilisé.'],
       ['Trois droites : le transistor est linéaire dans chaque quadrant.',0,'La caractéristique d’entrée est celle d’une diode, exponentielle.'],
       ['Trois exponentielles.',0,'Le transfert $i_C = βi_B$ est une droite, et la sortie une famille de paliers presque plats.'],
       ['Une seule courbe $i_C$($v_CE$), valable pour tout $i_B$.',0,'La sortie dépend de $i_B$ : c’est une famille de courbes.']] }),
  fixe({ id:'4-07', t:'E', l:[L('sec-4-2-4','§ 4.2.4 Comment on comprend les caractéristiques')],
    q:'Pourquoi les caractéristiques de sortie $i_C$($v_CE$) d’un npn en régime actif sont-elles presque plates ?',
    o:[['Parce que la jonction base-collecteur est polarisée en inverse : comme le courant inverse d’une diode, son courant ne dépend presque pas de la tension, mais son niveau est commandé par $v_BE$.',1,'Le bipolaire est une diode d’entrée qui commande une source de courant de sortie. Le coude près de $v_CE$ ≈ 0 marque la fin de la polarisation inverse.'],
       ['Parce que la résistance de collecteur limite le courant.',0,'Les caractéristiques de sortie sont celles du transistor seul, sans $R_C$ ; la résistance donne la droite de charge.'],
       ['Parce que le transistor est saturé.',0,'En saturation, on est au contraire dans le coude, près de $v_CE$ ≈ 0,2 V.'],
       ['Parce que $β$ diminue quand $v_CE$ augmente.',0,'Le courant augmente même légèrement avec $v_CE$ : c’est l’effet Early.']] }),
  tpl({ id:'4-08', t:'E', l:[L('c4-sec-early','§ 4.2.5 L’effet Early')],
    gen:function(R){
      var VA = R.pick([50,100,150,200]), IC = R.pick([0.5,1,2,5])*1e-3, b = 100;
      return { q:'Un npn ($β$ = 100, tension d’Early $V_A$ = '+R.f(VA,'V')+') est polarisé à $I_C$ = '+R.f(IC,'A')+'. Que vaut sa résistance de sortie $r_o$ ?', o:[
        [R.f(VA/IC,'Ω'),1,'$r_o = V_A/I_C$ : les caractéristiques de sortie, légèrement inclinées, se coupent en $v_CE$ = −$V_A$. Grande mais finie, elle limite la qualité d’une source de courant et le gain d’un étage.'],
        [R.f(b*VT/IC,'Ω'),0,'C’est $r_π = β/g_m$, la résistance d’entrée vue de la base, pas la résistance de sortie.'],
        [R.f(VT/IC,'Ω'),0,'C’est $1/g_m$ (≈ $r_e$), liée à $V_T$, pas à l’effet Early.'],
        [R.f(VA*IC,'Ω'),0,'Le produit $V_A I_C$ est une puissance, pas une résistance : $r_o = V_A/I_C$.']] };
    }}),

  /* ---------- 4.3–4.4 Montage générique, commutation ---------- */
  tpl({ id:'4-09', t:'E', c:1, l:[L('c4-sec-generique','§ 4.3 Le montage générique'),L('c4-sec-commutation','§ 4.4 Les états du transistor')],
    gen:function(R){
      var VCC = R.pick([10,12]), rc = R.pick([1000,1250,2200]), rb = R.pick([47000,50000,100000]), b = R.pick([100,150]), VBB = R.pick([1,1.5,2,3,4,5]);
      var IB = (VBB-0.7)/rb, IC = b*IB, VCE = VCC-rc*IC, sat = VCE < 0.2, ICs = (VCC-0.2)/rc;
      function st(ic,vce,s){ return '$I_C$ = '+R.f(ic,'A')+', $V_CE$ = '+R.f(vce,'V')+' : '+s; }
      var good = sat ? st(ICs,0.2,'saturé') : st(IC,VCE,'régime actif');
      var o2 = sat ? [st(IC,VCE,'régime actif'),0,'C’est l’hypothèse « active » gardée sans vérification : $V_CE$ < $V_CE,sat$ montre que le circuit ne peut pas fournir $βI_B$.']
                   : [st(ICs,0.2,'saturé'),0,'Le transistor n’est saturé que si $βI_B$ dépasse ce que le circuit peut fournir, ($V_CC$ − 0,2 V)/$R_C$ ; ici ce n’est pas le cas.'];
      var IC3 = b*VBB/rb, VCE3 = VCC-rc*IC3;
      return { fig:S.generique({VBBv:R.f(VBB,'V'),RBv:R.f(rb,'Ω'),RCv:R.f(rc,'Ω'),VCCv:R.f(VCC,'V'),vce:1}),
        q:'npn avec $β$ = '+b+', $V_BE$ ≈ 0,7 V en conduction, $V_CE,sat$ ≈ 0,2 V. Que valent $I_C$ et $V_CE$, et dans quel état est le transistor ?', o:[
        [good,1,'Supposons le régime actif : $I_B$ = ($V_BB$ − 0,7)/$R_B$ = '+R.f(IB,'A')+', $βI_B$ = '+R.f(IC,'A')+', $V_CE$ = $V_CC − R_C βI_B$ = '+R.f(VCE,'V')+(sat?' < 0,2 V : hypothèse rejetée, le transistor est saturé et $I_C$ = ($V_CC$ − 0,2)/$R_C$.':' > 0,2 V : hypothèse vérifiée.')],
        o2,
        [VCE3 > 0.2 ? st(IC3,VCE3,'régime actif') : st(ICs,0.2,'saturé')+' (avec $I_B$ = $V_BB/R_B$)',0,'On a oublié $V_BE$ : la jonction base-émetteur prend environ 0,7 V de $V_BB$.'],
        [st(IB,VCC-rc*IB,'régime actif'),0,'On a pris $I_B$ pour $I_C$ : il manque le gain $β$.']] };
    }}),
  fixe({ id:'4-10', t:'A', c:1, l:[L('sec-4-3-0-4','§ 4.3 La courbe de transfert')],
    fig:S.generique({VBBv:'',RBv:'50 kΩ',RCv:'1,25 kΩ',VCCv:'10 V'}),
    q:'$β$ = 100. On trace $V_CE$ en fonction de $V_BB$ : deux paliers et une zone raide entre eux. Quelle est la pente de la zone active ?',
    o:[['Environ −2,5, soit −$βR_C/R_B$ : $R_B$ convertit la variation de $V_BB$ en courant de base, $β$ la multiplie, $R_C$ la reconvertit en tension.',1,'Aux paliers, le transistor commute (inverseur logique) ; sur la pente, il amplifie (amplificateur inverseur). Tout est dans la polarisation.'],
       ['Environ −230, soit −$g_m R_C$.',0,'Ce serait la pente si l’on imposait directement $v_BE$ ; ici $R_B$ « dilue » la commande.'],
       ['−100, soit −$β$.',0,'$β$ est un gain en courant ; le gain en tension dépend aussi de $R_C$ et de $R_B$.'],
       ['Environ −0,025, soit −$R_C/R_B$.',0,'Il manque $β$, qui multiplie la variation du courant de base.']] }),
  tpl({ id:'4-11', t:'E', c:1, l:[L('c4-sec-commutation','§ 4.4 Commuter : la surcommande')],
    gen:function(R){
      var rl = R.pick([100,200,400]), bm = R.pick([50,80,100]), ks = 2, ICs = (12-0.2)/rl, IB = ks*ICs/bm;
      return { fig:S.generique({VBBv:'5 V',RBv:'?',RCv:R.f(rl,'Ω'),VCCv:'12 V'}),
        q:'Le transistor commande une charge $R_C$ = '+R.f(rl,'Ω')+' sous 12 V, depuis une sortie logique de 5 V. Fiche technique : $β_min$ = '+bm+'. Avec une surcommande $k_s$ = 2, quelle résistance $R_B$ faut-il ?', o:[
        [R.f((5-0.7)/IB,'Ω'),1,'$I_C,sat$ = (12 − 0,2)/$R_C$ = '+R.f(ICs,'A')+' ; $I_B$ = $k_s I_C,sat/β_min$ = '+R.f(IB,'A')+' ; $R_B$ = (5 − 0,7)/$I_B$. On prend la valeur normalisée juste en dessous.'],
        [R.f((5-0.7)/(IB/2),'Ω'),0,'Sans surcommande : la saturation n’est plus garantie pour le transistor au $β$ le plus faible.'],
        [R.f(5/IB,'Ω'),0,'On a oublié les 0,7 V de la jonction base-émetteur.'],
        [R.f((5-0.7)/ICs,'Ω'),0,'C’est le courant de collecteur qui a été utilisé, comme si la base devait le fournir : $β$ divise le courant de commande.']] };
    }}),
  fixe({ id:'4-12', t:'E', l:[L('c4-sec-commutation','§ 4.4 La commutation'),L('c4-sec-generique','§ 4.3')],
    q:'Quelle différence y a-t-il entre faire commuter un transistor et le faire amplifier ?',
    o:[['Pour commuter, on n’utilise que les deux extrémités de la droite de charge (bloqué, saturé) ; pour amplifier, on place $Q$ dans le régime actif, avec une marge des deux côtés.',1,'Le même circuit est un interrupteur ou un amplificateur selon l’endroit où on le polarise.'],
       ['Il faut deux transistors différents : l’un sait commuter, l’autre amplifier.',0,'C’est le même composant ; seule la polarisation change.'],
       ['Pour amplifier, on le sature ; pour commuter, on le laisse en régime actif.',0,'C’est l’inverse : un transistor saturé n’amplifie plus.'],
       ['Aucune : dans les deux cas, $Q$ est au milieu de la droite de charge.',0,'Au milieu, le transistor ne coupe ni ne conduit franchement : il ne commute pas.']] }),
  tpl({ id:'4-13', t:'A', c:1, l:[L('c4-sec-commutation','§ 4.4 Les limites d’exploitation')],
    gen:function(R){
      var V = R.pick([12,15,24,30]), rc = R.pick([100,220,470]);
      return { fig:S.generique({VBBv:'',RBv:'',RCv:R.f(rc,'Ω'),VCCv:R.f(V,'V')}),
        q:'Le point de fonctionnement peut se trouver n’importe où sur la droite de charge. Où la puissance dissipée dans le transistor, $P ≈ V_CE I_C$, est-elle maximale, et combien vaut-elle ?', o:[
        ['À $V_CE = V_CC$/2 : '+R.f(V*V/(4*rc),'W'),1,'$P = v_CE$($V_CC − v_CE$)/$R_C$ est maximale au milieu : $P_max = V_CC²$/(4$R_C$). Toute la droite parcourue doit rester dans l’aire de fonctionnement sûre.'],
        ['À la saturation, où le courant est maximal : '+R.f(V*V/rc,'W'),0,'Le courant est maximal, mais $V_CE$ ≈ 0,2 V : la dissipation y est faible. $V_CC²/R_C$ est la puissance que fournirait l’alimentation dans $R_C$ seule.'],
        ['Au blocage, où la tension est maximale : '+R.f(V*V/rc,'W'),0,'Bloqué, le transistor ne conduit pas : $P$ ≈ 0.'],
        ['À $V_CE = V_CC$/2 : '+R.f(V*V/(2*rc),'W'),0,'Facteur 2 : au milieu, $V_CE = V_CC$/2 et $I_C = V_CC$/(2$R_C$), d’où $V_CC²$/(4$R_C$).']] };
    }}),

  /* ---------- 4.5 Petit signal ---------- */
  tpl({ id:'4-14', t:'E', l:[L('sec-4-5-3','§ 4.5.3 Extraire les paramètres'),L('sec-4-5-4','§ 4.5.4 Le modèle en π')],
    gen:function(R){
      var IC = R.pick([0.5,1,1.29,2,4.8])*1e-3, b = R.pick([100,150,200]), gm = IC/VT;
      function pr(g,r){ return '$g_m$ = '+R.f(g,'S')+' ; $r_π$ = '+R.f(r,'Ω'); }
      return { fig:S.pi({}),
        q:'Un npn ($β$ = '+b+', $V_T$ = 25,85 mV) est polarisé à $I_C$ = '+R.f(IC,'A')+'. Que valent les paramètres $g_m$ et $r_π$ de son modèle en π ?', o:[
        [pr(gm,b/gm),1,'$g_m = I_C/V_T$ (une transconductance) et $r_π = β/g_m = βV_T/I_C$. Le modèle ne dépend que de $I_C$, $β$ et $V_A$.'],
        [pr(gm,1/gm),0,'1/$g_m$ ≈ $r_e$ est la résistance vue de l’émetteur ; vue de la base, elle est multipliée par $β$.'],
        [pr(IC/0.7,b*0.7/IC),0,'On a pris $V_BE$ ≈ 0,7 V au lieu de $V_T$ : la pente de l’exponentielle dépend de la tension thermique.'],
        [pr(gm,0.7*b/IC),0,'$r_π$ a été calculée comme $V_BE/I_B$ : c’est la résistance statique, pas la pente en $Q$.']] };
    }}),
  fixe({ id:'4-15', t:'E', l:[L('sec-4-5-1','§ 4.5.1 Pourquoi la polarisation est nécessaire'),L('sec-4-5-3','§ 4.5.3')],
    q:'Pourquoi la tension $v_be$ du signal aux bornes de la jonction base-émetteur doit-elle rester de l’ordre de quelques millivolts ?',
    o:[['Parce que la caractéristique est exponentielle : le second harmonique vaut environ <span class="qf"><i>v̂</i><sub>be</sub></span>/(4$V_T$), soit 1 % pour 1 mV et 5 % pour 5 mV.',1,'Il s’agit de la tension aux bornes de la jonction, non de celle de la source : une grande $R_B$ permet une source de plusieurs centaines de millivolts.'],
       ['Pour ne pas détruire le transistor.',0,'Quelques dizaines de millivolts ne détruisent rien ; ils déforment le signal.'],
       ['Parce que la source ne peut pas fournir davantage.',0,'La limite vient du transistor, pas de la source.'],
       ['Pour ne pas dépasser les 0,7 V de la polarisation.',0,'La limite est bien plus petite que 0,7 V : elle se compare à $V_T$ ≈ 26 mV.']] }),
  fixe({ id:'4-16', t:'A', l:[L('c4-sec-algorithme','§ 4.5.6 L’algorithme d’extraction')],
    q:'Le produit $g_m r_o$ vaut $V_A/V_T$ (≈ 3 900 pour $V_A$ = 100 V). Que représente-t-il ?',
    o:[['Le gain en tension maximal que peut donner un seul transistor, quel que soit le circuit ; il ne dépend pas du courant de polarisation.',1,'$g_m$ croît comme $I_C$, $r_o$ décroît comme 1/$I_C$ : le produit reste constant.'],
       ['Le gain en courant $β$.',0,'$β = g_m r_π$, avec la résistance d’entrée, pas celle de sortie.'],
       ['Un gain qui augmente avec $I_C$.',0,'Les deux dépendances en $I_C$ se compensent exactement.'],
       ['La résistance de sortie du transistor.',0,'C’est $r_o$ seule ; le produit $g_m r_o$ est sans dimension.']] }),

  /* ---------- 4.6 Polarisation ---------- */
  fixe({ id:'4-17', t:'E', l:[L('c4-sec-classes','§ 4.6.1 Les classes d’amplification')],
    q:'Classe A, AB, B, C : comment ces classes se distinguent-elles ?',
    o:[['Par la position de $Q$ : au milieu du régime actif (A, conduction sur 360°), juste au-dessus du blocage (AB, entre 180° et 360°), sur le blocage (B, 180°), sous le blocage (C, moins de 180°).',1,'On échange de la linéarité contre du rendement. Hors classe A, le signal n’est plus petit : le modèle petit signal ne s’applique plus.'],
       ['Par la valeur de $β$ du transistor.',0,'La classe dépend du point de fonctionnement choisi, pas du composant.'],
       ['Par le nombre de transistors : un en A, deux en B, trois en C.',0,'Le push-pull associe deux transistors en classe B, mais la classe se définit par la position de $Q$.'],
       ['Par la fréquence du signal amplifié.',0,'La classe C sert souvent en radiofréquence, mais elle se définit par l’angle de conduction.']] }),
  tpl({ id:'4-18', t:'E', c:1, l:[L('sec-4-6-3','§ 4.6.3 La polarisation fixe')],
    gen:function(R){
      var rb = R.pick([470e3,560e3,680e3]), rc = 2200, V = 12, IB = (V-0.7)/rb;
      function pr(a,b){ return '$β$ = 50 : '+R.f(a,'A')+' ; $β$ = 150 : '+R.f(b,'A'); }
      return { fig:S.polar({type:'fixe',VCCv:'12 V',R1v:R.f(rb,'Ω'),RCv:'2,2 kΩ',vce:1}),
        q:'On monte successivement deux transistors de la même référence, l’un avec $β$ = 50, l’autre avec $β$ = 150. Que vaut $I_C$ dans chaque cas ?', o:[
        [pr(50*IB,150*IB),1,'$I_B$ = ($V_CC$ − 0,7)/$R_B$ = '+R.f(IB,'A')+' ne dépend pas de $β$, donc $I_C = βI_B$ varie exactement comme $β$. Bonne pour commuter, cette polarisation ne convient pas pour amplifier.'],
        [pr(100*IB,100*IB),0,'Idée fausse : « $β$ ne compte pas ». Ici, $I_C$ est directement proportionnel à $β$.'],
        [pr(50*V/rb,150*V/rb),0,'On a oublié $V_BE$ ≈ 0,7 V dans la maille d’entrée.'],
        [pr((V-0.7)/rc,(V-0.7)/rc),0,'$R_C$ ne fixe pas le courant en régime actif : c’est la base qui commande, et $R_C$ fixe seulement $V_CE$.']] };
    }}),
  fixe({ id:'4-19', t:'E', c:1, l:[L('sec-4-6-3','§ 4.6.3 La polarisation fixe'),L('sec-4-6-7','§ 4.6.7 Comparaison')],
    fig:S.polar({type:'fixe',VCCv:'12 V',R1v:'240 kΩ',RCv:'2,2 kΩ',vce:1}),
    q:'Avec $β$ = 50, ce montage donne $I_C$ = 2,4 mA et $V_CE$ = 6,8 V ; avec $β$ = 100, $V_CE$ = 1,6 V ; avec $β$ = 150, le transistor sature. Convient-il pour amplifier ?',
    o:[['Non : sa sensibilité à $β$ vaut 1 ($I_C$ varie comme $β$). Un changement de transistor fait traverser tout le régime actif.',1,'Idée fausse : « la polarisation fixe suffit pour amplifier ». Elle convient à la commutation, où l’on veut seulement bloquer ou saturer.'],
       ['Oui : avec $β$ = 50, le point est au milieu de la droite de charge.',0,'Avec un autre exemplaire, il ne l’est plus : on ne choisit pas le $β$ du transistor monté.'],
       ['Oui, à condition de découpler $R_C$.',0,'Découpler $R_C$ n’a pas de sens pour la polarisation, et ne réduit pas la dépendance en $β$.'],
       ['Non, parce que $R_B$ est trop petite.',0,'Une $R_B$ plus grande réduit $I_C$, mais sa dépendance en $β$ reste totale.']] }),
  tpl({ id:'4-20', t:'E', c:1, l:[L('c4-sec-pont','§ 4.6.5 Le pont diviseur avec <i>R</i><sub>E</sub>')],
    gen:function(R){
      var r1 = R.pick([33e3,39e3,47e3]), r2 = R.pick([4.7e3,6.8e3,10e3]), re = R.pick([1000,1200,1500]), rc = R.pick([1500,2200]), V = 12;
      var VB = V*r2/(r1+r2), IE = (VB-0.7)/re, VCE = V-IE*(rc+re), VB2 = V*r1/(r1+r2);
      function pr(i,v){ return '$I_C$ ≈ '+R.f(i,'A')+' ; $V_CE$ ≈ '+R.f(v,'V'); }
      return { fig:S.polar({type:'pont',VCCv:'12 V',R1v:R.f(r1,'Ω'),R2v:R.f(r2,'Ω'),RCv:R.f(rc,'Ω'),REv:R.f(re,'Ω'),vce:1}),
        q:'$β$ = 100, et $βR_E$ ≥ 10 $R_2$ : le pont impose la tension de base. Par la méthode approchée, que valent $I_C$ et $V_CE$ ?', o:[
        [pr(IE,VCE),1,'$V_B$ ≃ $V_CC R_2$/($R_1 + R_2$) = '+R.f(VB,'V')+', $V_E = V_B$ − 0,7 V, $I_C ≃ I_E = V_E/R_E$, puis $V_CE = V_CC − I_C$($R_C + R_E$). $β$ n’apparaît pas.'],
        [pr(VB/re,V-VB/re*(rc+re)),0,'On a oublié les 0,7 V de la jonction base-émetteur : l’émetteur est 0,7 V sous la base.'],
        [pr(IE,V-IE*rc),0,'$V_CE$ oublie la chute dans $R_E$ : le courant traverse $R_C$, le transistor et $R_E$.'],
        [pr((VB2-0.7)/re,V-(VB2-0.7)/re*(rc+re)),0,'Diviseur inversé : la base est aux bornes de $R_2$, donc $V_B = V_CC R_2$/($R_1 + R_2$).']] };
    }}),
  fixe({ id:'4-21', t:'E', c:1, l:[L('c4-sec-re','§ 4.6.4 La résistance d’émetteur et la contre-réaction'),L('c4-sec-pont','§ 4.6.5')],
    fig:S.polar({type:'pont',VCCv:'12 V',R1v:'47 kΩ',R2v:'10 kΩ',RCv:'2,2 kΩ',REv:'1 kΩ'}),
    q:'Pourquoi le courant $I_C$ de ce montage est-il presque insensible à $β$ (10 % sur $β$ ne donnent qu’environ 1 % sur $I_C$) ?',
    o:[['Vue de la base, $R_E$ apparaît multipliée par ($β$ + 1), grande devant $R_1 ∥ R_2$ ; et $R_E$ fait une contre-réaction : si $I_C$ augmente, $V_E$ monte, $V_BE$ diminue et s’oppose à l’augmentation.',1,'Il faut réduire la résistance qui attaque la base (le pont) et augmenter ($β$ + 1)$R_E$ : c’est ce que fait ce montage.'],
       ['Parce que $R_C$ limite le courant.',0,'$R_C$ fixe $V_CE$, pas $I_C$, tant que le transistor est actif.'],
       ['Parce que le pont diviseur impose directement $I_C$.',0,'Le pont impose une tension de base ; c’est $R_E$ qui convertit $V_E$ en courant.'],
       ['Parce que $R_E$ augmente le gain du transistor.',0,'La contre-réaction réduit le gain du signal si $R_E$ n’est pas découplée.']] }),
  tpl({ id:'4-22', t:'A', c:1, l:[L('sec-4-6-7','§ 4.6.7 Dérive thermique')],
    gen:function(R){
      var re = R.pick([470,680,1000]), dT = R.pick([25,40,50]), dI = 2e-3*dT/re;
      return { fig:S.polar({type:'pont',VCCv:'12 V',R1v:'',R2v:'',RCv:'',REv:R.f(re,'Ω')}),
        q:'$V_BE$ diminue d’environ 2 mV par degré. Le transistor s’échauffe de '+dT+' °C ; la tension de base est fixée par le pont. De combien $I_C$ augmente-t-il ?', o:[
        [R.f(dI,'A'),1,'Δ$V_BE$ = −2 mV × '+dT+' = '+R.f(-2e-3*dT,'V')+' ; avec $R_E$, Δ$I_E$ ≈ −Δ$V_BE/R_E$. Sans $R_E$, la même dérive multiplierait le courant : c’est l’emballement thermique que $R_E$ évite.'],
        [R.f(2e-3/re,'A'),0,'C’est la variation pour un seul degré.'],
        [R.f(100*dI,'A'),0,'On a multiplié par $β$ : la variation de $V_BE$ agit sur la tension aux bornes de $R_E$, donc directement sur $I_E$.'],
        ['0 A : le pont fixe la base, rien ne change.',0,'Le pont fixe $V_B$, mais $V_E = V_B − V_BE$ monte quand $V_BE$ baisse.']] };
    }}),

  /* ---------- 4.7 Source de courant, miroir ---------- */
  tpl({ id:'4-23', t:'E', c:1, l:[L('c4-sec-zener','§ 4.7 Une source de courant avec une diode Zener')],
    gen:function(R){
      var VZ = R.pick([3.3,4.7,5.1,6.2]), re = R.pick([470,680,910,1000]), rl = R.pick([470,1000]), V = 15, I = (VZ-0.7)/re;
      return { fig:S.polar({type:'zener',VCCv:'15 V',R1v:'2 kΩ',Zv:R.f(VZ,'V'),RCv:R.f(rl,'Ω'),REv:R.f(re,'Ω')}),
        q:'$V_Z$ = '+R.f(VZ,'V')+', $V_BE$ ≈ 0,7 V. Quel courant traverse la charge $R_L$, tant que le transistor reste en régime actif ?', o:[
        [R.f(I,'A'),1,'L’émetteur suit la base à $V_BE$ près : $V_E = V_Z$ − 0,7 V, et $I ≈ (V_Z − V_BE)/R_E$. Il ne dépend ni de $R_L$, ni de $V_CC$, ni de $β$ : c’est une source de courant.'],
        [R.f(VZ/re,'A'),0,'On a oublié $V_BE$ : l’émetteur est 0,7 V sous la base.'],
        [R.f((V-VZ)/2000,'A'),0,'C’est le courant de la branche Zener ($R_Z$), qui ne traverse pas la charge.'],
        [R.f(V/(rl+re),'A'),0,'Ce serait vrai si le transistor était un fil ; il impose son courant quelle que soit $R_L$.']] };
    }}),
  fixe({ id:'4-24', t:'A', c:1, l:[L('sec-4-7-1','§ 4.7.1 Le principe')],
    fig:S.polar({type:'zener',VCCv:'15 V',R1v:'2 kΩ',Zv:'5,1 V',RCv:'',REv:'910 Ω'}),
    q:'Avec ces valeurs, la source donne $I_C$ ≈ 4,8 mA ($V_E$ = 4,4 V). Jusqu’à quelle valeur de $R_L$ fonctionne-t-elle ($V_CE,sat$ ≈ 0,2 V) ?',
    o:[['Environ 2,2 kΩ : ($V_CC − V_E − V_CE,sat$)/$I_C$. Au-delà, le transistor sature et le courant n’est plus imposé.',1,'Une source de courant réelle a une plage de tension de sortie ; le transistor doit rester en régime actif.'],
       ['Environ 3,1 kΩ, soit $V_CC/I_C$.',0,'La charge ne dispose pas de toute la tension $V_CC$ : il faut retirer $V_E$ et la tension minimale du transistor.'],
       ['Aucune limite : le courant ne dépend pas de la charge.',0,'Seulement tant que le transistor est actif ; une charge trop grande le sature.'],
       ['910 Ω, la valeur de $R_E$.',0,'$R_E$ fixe le courant, pas la charge maximale.']] }),
  fixe({ id:'4-25', t:'E', c:1, l:[L('sec-4-7-4','§ 4.7.4 Le miroir de courant')],
    fig:S.miroir({Rv:'10 kΩ'}),
    q:'$V_CC$ = 12 V, $R$ = 10 kΩ, deux transistors identiques à $β$ grand. Quel courant $I_o$ le miroir fournit-il à la charge ?',
    o:[['Environ 1,13 mA : $Q_1$, monté en diode, fixe $I_ref$ = ($V_CC − V_BE$)/$R$ ; $Q_2$, qui a le même $V_BE$, recopie ce courant.',1,'Deux transistors voisins et identiques partagent $V_BE$, donc le même courant de collecteur. Très utilisé en circuit intégré.'],
       ['1,2 mA, soit $V_CC/R$.',0,'On a oublié la tension $V_BE$ de $Q_1$ monté en diode.'],
       ['113 mA, soit $β I_ref$.',0,'$Q_2$ ne multiplie pas $I_ref$ par $β$ : sa base est commandée en tension, comme celle de $Q_1$.'],
       ['11,3 µA, soit $I_ref/β$.',0,'C’est l’ordre de grandeur du courant de base, pas celui du collecteur de $Q_2$.']] }),

  /* ---------- 4.8 Cascode ---------- */
  fixe({ id:'4-26', t:'A', l:[L('c4-sec-cascode','§ 4.8 Le cascode')],
    q:'Pour une source de courant ($r_o$ = 20 kΩ, $β$ = 100), on empile sur le transistor un second transistor dont la base est tenue fixe (cascode). Que gagne-t-on, et que paie-t-on ?',
    o:[['Une résistance de sortie d’environ ($β$ + 1)$r_o$ ≈ 2 MΩ, atteinte avec environ un volt aux bornes du premier transistor ; on paie environ 1 V de dynamique de sortie.',1,'Le second transistor fixe $v_CE$ du premier : son effet Early disparaît. On échange de l’excursion contre de la résistance de sortie.'],
       ['Un gain en courant de $β²$, sans contrepartie.',0,'Le cascode ne vise pas le gain en courant ; et il coûte de la tension.'],
       ['Une résistance de sortie infinie.',0,'Elle est plafonnée à ($β$ + 1)$r_o$ : la variation de $v_BE$ est limitée par le courant de base.'],
       ['Une résistance de sortie divisée par $β$.',0,'C’est l’inverse : elle est multipliée.']] }),

  /* ---------- Points de vigilance ---------- */
  fixe({ id:'4-27', t:'A', l:[L('c4-sec-generique','§ 4.3 La discipline du régime actif')],
    q:'Dans la littérature du MOSFET, on parle de « discipline de saturation » pour un amplificateur. « Saturation » y veut-il dire la même chose que pour un bipolaire ?',
    o:[['Non : pour le MOSFET, la « saturation » est la région où le courant est plat, l’équivalent du régime actif du bipolaire. Pour le bipolaire, saturé veut dire interrupteur fermé.',1,'Même mot, deux régions différentes : vérifiez toujours de quel composant parle le texte.'],
       ['Oui : dans les deux cas, le transistor est un interrupteur fermé.',0,'Idée fausse fréquente. Un MOSFET « saturé » amplifie ; un bipolaire saturé n’amplifie plus.'],
       ['Oui : dans les deux cas, le transistor est bloqué.',0,'Le blocage est un troisième état, distinct des deux.'],
       ['Le mot n’existe pas pour le MOSFET.',0,'Il existe, et c’est précisément ce qui crée la confusion.']] }),
  fixe({ id:'4-28', t:'E', l:[L('c4-sec-commutation','§ 4.4 Amplifier : un point Q dans le régime actif'),L('c4-sec-classes','§ 4.6.1')],
    q:'Placer $Q$ au milieu de la droite de charge statique donne-t-il toujours des marges égales vers le blocage et vers la saturation ?',
    o:[['Non : seulement quand le signal parcourt la même droite que la polarisation (montage générique). Avec une charge couplée par condensateur ou une $R_E$ découplée, le signal suit une autre droite.',1,'Le choix de $Q$ dépend alors de la droite de charge dynamique, étudiée au chapitre 5.'],
       ['Oui, quel que soit le circuit.',0,'Idée fausse fréquente : « le milieu de la droite statique égalise toujours les marges ».'],
       ['Oui, si $β$ est grand.',0,'$β$ n’y change rien : c’est la résistance vue par le signal qui compte.'],
       ['Non, il faut toujours placer $Q$ près de la saturation.',0,'Près d’un bord, le signal est écrêté de ce côté.']] }),
  fixe({ id:'4-29', t:'A', c:1, l:[L('c4-sec-commutation','§ 4.4 Lire un point de fonctionnement pour dépanner')],
    fig:S.polar({type:'pont',VCCv:'12 V',R1v:'',R2v:'',RCv:'',REv:'',vce:1}),
    q:'Sur un amplificateur en panne, on mesure $V_BE$ ≈ 0,7 V et $V_CE$ ≈ 0,2 V. Quel diagnostic ?',
    o:[['Le transistor est saturé : la base est trop alimentée ou $R_C$ trop grande (ou $β$ plus fort que prévu).',1,'Actif plausible : $V_BE$ ≈ 0,6–0,7 V et $V_CE$ entre 0,2 V et $V_CC$. Bloqué : $V_BE$ < 0,5 V et $V_CE$ ≈ $V_CC$. $V_CE$ ≈ 0 : suspectez un court-circuit.'],
       ['Le transistor est bloqué.',0,'Bloqué, $V_CE$ serait proche de $V_CC$ et $V_BE$ nettement sous 0,5 V.'],
       ['Le transistor est en régime actif, tout va bien.',0,'0,2 V est la tension de saturation : il n’y a plus de marge pour le signal.'],
       ['La jonction base-émetteur est coupée.',0,'Elle conduit normalement : $V_BE$ ≈ 0,7 V.']] })
  ];

  EA1.banque(4, {
    titre:'Le transistor bipolaire',
    idee:'Un transistor est une résistance commandée : une commande faible module la puissance de l’alimentation, il ne crée ni ne transforme de puissance. Le bipolaire est une diode d’entrée qui commande une source de courant de sortie ; <span class="qf"><i>β</i></span> n’est pas une constante. Deux droites de charge placent le point <span class="qf"><i>Q</i></span> : aux extrémités, on commute ; dans le régime actif, on amplifie, et le modèle en π (<span class="qf"><i>g</i><sub>m</sub> = <i>I</i><sub>C</sub>/<i>V</i><sub>T</sub></span>) s’applique. La polarisation doit rendre <span class="qf"><i>Q</i></span> indépendant de <span class="qf"><i>β</i></span> : pont diviseur et <span class="qf"><i>R</i><sub>E</sub></span>. Source Zener, miroir et cascode prolongent l’idée.',
    minutes:25, tirage:10, items:items });
})();
