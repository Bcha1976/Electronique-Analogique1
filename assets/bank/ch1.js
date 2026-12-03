/* Banque de questions EA1, chapitre 1 : Des grandeurs électriques aux modèles linéaires.
 * Modèle pour les autres chapitres. Chaque question est autonome : valeurs et circuit dans l'énoncé.
 * Écriture : $R_L$ → R en italique, L en indice. Choix : [texte, 1 si juste, explication].
 * Données de la diode du cours : I_S = 8,7 fA, n = 1, V_T = 25,85 mV. */
(function(){
  var S = EA1.sch;
  function M(s){ return String(s).replace(/\$([^$]+)\$/g, function(_, t){
    t = t.replace(/(δ?[A-Za-z])(?:_([A-Za-z0-9]+))?/g, function(_, a, b){ return '<i>'+a+'</i>'+(b?'<sub>'+b+'</sub>':''); });
    return '<span class="qf">'+t+'</span>'; }); }
  function O(o){ return o.map(function(c){ return { tx:M(c[0]), ok:c[1], x:M(c[2]||'') }; }); }
  function fixe(it){ it.q = M(it.q); it.o = O(it.o); return it; }
  function tpl(it){ var g = it.gen; it.gen = function(R){
      for(var k=0;k<40;k++){ var r = g(R), tx = r.o.map(function(c){ return c[0]; });
        if(tx.every(function(t,i){ return tx.indexOf(t) === i; })) return { q:M(r.q), fig:r.fig||'', o:O(r.o) }; }
      var r2 = g(R); return { q:M(r2.q), fig:r2.fig||'', o:O(r2.o) }; };
    return it; }
  var VT = 0.02585, IS = 8.7e-15;
  function diodeQ(E0, R){ // résout E0 = R i + V_T ln(i/I_S + 1) par Newton
    var v = 0.65; for(var k=0;k<60;k++){ var i = IS*(Math.exp(v/VT)-1), fv = R*i + v - E0, d = R*IS*Math.exp(v/VT)/VT + 1; v -= fv/d; }
    return { v:v, i:IS*(Math.exp(v/VT)-1) }; }
  var RS = [470, 680, 1000, 1500, 2200, 3300, 4700, 6800, 10000];
  function L(h, s){ return { h:'ch1.html#'+h, s:s }; }

  var items = [

  /* ---------- 1.1 Grandeurs ---------- */
  fixe({ id:'1-01', t:'E', l:[L('sec-1-1-1','§ 1.1.1 La tension')],
    q:'On demande « la tension du point A ». Que manque-t-il pour que la question ait un sens ?',
    o:[['Le second point : une tension est toujours une différence de potentiel entre deux points, $u_AB = V_A − V_B$.',1,'Sans point de référence (souvent la masse), « la tension d’un point » n’est pas définie.'],
       ['Rien : chaque point d’un circuit a sa propre tension.',0,'Seul le potentiel d’un point peut être fixé, et seulement par rapport à une référence choisie.'],
       ['Le courant qui traverse le point A.',0,'Le courant est associé à une branche, pas à un point, et il ne définit pas une tension.'],
       ['La puissance reçue au point A.',0,'La puissance concerne un dipôle ($p = u i$), pas un point.']] }),
  fixe({ id:'1-02', t:'E', c:1, l:[L('sec-1-1-2','§ 1.1.1–1.1.2 Mesurer tension et courant')],
    fig:S.mesure(),
    q:'Dans les montages (a) et (b), quel appareil mesure correctement ce qu’il doit mesurer ?',
    o:[['Les deux : le voltmètre est en parallèle sur R en (a), l’ampèremètre est en série avec R en (b).',1,'Une tension se mesure entre deux points (en parallèle) ; un courant doit traverser l’appareil (en série).'],
       ['Seulement (a) : un ampèremètre se place toujours en parallèle.',0,'En parallèle, un ampèremètre (de résistance presque nulle) court-circuiterait le dipôle.'],
       ['Seulement (b) : un voltmètre se place toujours en série.',0,'En série, le voltmètre (de très grande résistance) couperait presque le courant du circuit.'],
       ['Aucun des deux : il faut inverser les deux appareils.',0,'C’est exactement l’erreur que les deux montages évitent.']] }),
  tpl({ id:'1-03', t:'E', l:[L('sec-1-1-3','§ 1.1.3 La puissance')],
    gen:function(R){
      var u = R.pick([-1,1])*R.pick([2,3,5,6,9,12]), i = R.pick([-1,1])*R.pick([0.5,1,2,4,5])*1e-3, p = u*i;
      var a = R.f(Math.abs(p),'W'), q = 'Un dipôle, en convention récepteur, a $u$ = '+R.f(u,'V')+' et $i$ = '+R.f(i,'A')+'. Que fait-il ?';
      return { q:q, o:[
        [(p>0?'Il absorbe ':'Il fournit ')+a+'.',1,'$p = u i$ = '+R.f(p,'W')+'. En convention récepteur, $p$ > 0 signifie que le dipôle reçoit de l’énergie, $p$ < 0 qu’il en fournit.'],
        [(p>0?'Il fournit ':'Il absorbe ')+a+'.',0,'Le signe est inversé : en convention récepteur, une puissance positive est reçue.'],
        ['Il absorbe '+R.f(Math.abs(u/i),'Ω')+'.',0,'C’est le rapport $u/i$, une résistance, pas une puissance.'],
        ['Rien : $u$ et $i$ ont des signes différents, donc $p$ = 0.',0,'Des signes différents donnent un produit négatif, pas nul : le dipôle fournit de l’énergie.']] };
    }}),

  /* ---------- 1.2 Relations et lois ---------- */
  fixe({ id:'1-04', t:'E', l:[L('sec-1-2-2','§ 1.2.2 Les lois de Kirchhoff')],
    q:'Un circuit contient une diode, composant non linéaire. Les lois de Kirchhoff s’y appliquent-elles ?',
    o:[['Oui : elles ne dépendent que de la topologie (conservation de la charge et de l’énergie), pas de la nature des composants.',1,'Ce qui change avec la diode, c’est la relation du composant, pas les lois du circuit.'],
       ['Non : elles ne valent que pour les circuits linéaires.',0,'Confusion avec la superposition, Thévenin et Norton, qui, eux, exigent un circuit linéaire.'],
       ['Seulement si la diode est bloquée.',0,'La loi des mailles $e = R i + v$ s’écrit quel que soit l’état de la diode.'],
       ['Seulement après avoir linéarisé la diode.',0,'On linéarise pour pouvoir résoudre, pas pour avoir le droit d’écrire les lois.']] }),
  fixe({ id:'1-05', t:'A', l:[L('sec-1-2-1','§ 1.2.1 Les relations des composants passifs')],
    q:'Le chapitre 1 mentionne le condensateur ($i = C$ d$u$/d$t$) et la bobine ($u = L$ d$i$/d$t$) sans les utiliser. Pourquoi ?',
    o:[['Leur relation contient une dérivée : le comportement dépend du temps, sujet du chapitre 2. Le chapitre 1 ne traite que des états constants.',1,'Avec une résistance, la relation est algébrique et immédiatement utilisable ; avec $C$ ou $L$, il faut une équation différentielle.'],
       ['Parce qu’ils ne respectent pas les lois de Kirchhoff.',0,'Kirchhoff s’applique à tout circuit à constantes localisées, condensateurs et bobines compris.'],
       ['Parce qu’ils sont non linéaires, comme la diode.',0,'Un condensateur et une bobine idéaux sont linéaires ; leur difficulté est le temps, pas la non-linéarité.'],
       ['Parce qu’on ne peut pas les mesurer.',0,'On les mesure très bien ; ce n’est pas la raison.']] }),

  /* ---------- 1.3 Circuit résistif ---------- */
  tpl({ id:'1-06', t:'E', c:1, l:[L('c1-sec-resistif','§ 1.3 Un circuit résistif')],
    gen:function(R){
      var e = R.pick([3,5,6,9,10,12,15]), r = R.pick(RS), rl = R.pick(RS), v = e*rl/(r+rl);
      return { fig:S.boucle({e:'e',ev:R.f(e,'V'),R:'R',Rv:R.f(r,'Ω'),L:'R_L',Lv:R.f(rl,'Ω'),v:'v',i:'i'}),
        q:'Que vaut la tension $v$ aux bornes de la charge ?', o:[
        [R.f(v,'V'),1,'Loi des mailles et loi d’Ohm : $i = e/(R + R_L)$, puis $v = R_L i = e R_L/(R + R_L)$. Le problème est algébrique.'],
        [R.f(e,'V'),0,'C’est oublier la résistance interne $R$, comme si la source était idéale.'],
        [R.f(e*r/(r+rl),'V'),0,'C’est la chute de tension dans $R$, pas la tension de la charge.'],
        [R.f(e/(r+rl)*1000,'V'),0,'C’est le courant $i$ exprimé en milliampères, recopié comme une tension.']] };
    }}),

  /* ---------- 1.4 Transcendance ---------- */
  fixe({ id:'1-07', t:'E', c:1, l:[L('c1-sec-transcendance','§ 1.4 La transcendance')],
    fig:S.boucle({load:'D',e:'E_0',ev:'5 V',R:'R',Rv:'1 kΩ',v:'v',i:'i',L:'D'}),
    q:'La diode suit $i = I_S$(e<sup><i>v</i>/(<i>nV</i><sub>T</sub>)</sup> − 1) et la maille impose $E_0 = R i + v$. Pourquoi ne peut-on pas écrire $v$ en une formule simple ?',
    o:[['Il faut combiner une relation linéaire et une relation exponentielle : l’équation est transcendante, sans solution en fonctions élémentaires.',1,'On peut alors résoudre numériquement, lire l’intersection sur un graphe, ou remplacer la diode par un modèle simplifié.'],
       ['Parce que la loi des mailles ne s’applique pas à une diode.',0,'La maille $E_0 = R i + v$ est écrite dans l’énoncé et reste vraie.'],
       ['Parce qu’il manque une équation.',0,'Il y a deux équations pour deux inconnues, $v$ et $i$.'],
       ['Parce que la caractéristique de la diode est inconnue.',0,'Elle est donnée : c’est le modèle exponentiel de Shockley.']] }),
  fixe({ id:'1-08', t:'E', l:[L('c1-sec-transcendance','§ 1.4 La transcendance')],
    q:'Face à l’équation transcendante d’un circuit à diode, que peut faire l’ingénieur ?',
    o:[['La résoudre numériquement, lire l’intersection des deux courbes sur un graphe, ou remplacer la diode par un modèle simplifié : les trois sont valables.',1,'Le choix dépend de la question posée et de la précision voulue. Le cours développe la troisième voie : les modèles linéaires.'],
       ['Rien : le circuit n’a pas de solution.',0,'La solution existe (le point $Q$) ; elle ne s’écrit simplement pas en fonctions élémentaires.'],
       ['Seulement simuler le circuit.',0,'La simulation est une voie parmi d’autres ; le graphe et les modèles simplifiés en sont deux autres.'],
       ['Remplacer la diode par un court-circuit, toujours.',0,'Ce serait un modèle très grossier, valable seulement si les tensions sont grandes devant le seuil.']] }),

  /* ---------- 1.5 Modèles linéaires, sources, point Q ---------- */
  tpl({ id:'1-09', t:'E', c:1, l:[L('sec-1-5-1','§ 1.5.1 La résistance, et les sources')],
    gen:function(R){
      var E = R.pick([5,9,12,15,24]), ri = R.pick([0.5,1,2,5]), I = R.pick([0.5,1,1.5,2]); if(ri*I >= E) ri = 0.5;
      return { fig:S.sourceV({E:'E',Ev:R.f(E,'V'),R:'R_i',Rv:R.f(ri,'Ω'),u:'u',i:'i'}),
        q:'Cette source réelle débite $i$ = '+R.f(I,'A')+'. Quelle tension $u$ présente-t-elle entre A et B ?', o:[
        [R.f(E-ri*I,'V'),1,'$u = E − R_i i$ : la résistance interne représente la limite de la source réelle.'],
        [R.f(E,'V'),0,'C’est le comportement d’une source idéale, qui impose sa tension quel que soit le courant.'],
        [R.f(E+ri*I,'V'),0,'Erreur de signe : quand la source débite, la chute dans $R_i$ se retranche de $E$.'],
        [R.f(ri*I,'V'),0,'C’est la chute dans $R_i$, pas la tension disponible aux bornes.']] };
    }}),
  fixe({ id:'1-10', t:'E', l:[L('sec-1-5-1','§ 1.5.1 La résistance, et les sources')],
    q:'Qu’impose une source idéale de courant $I_0$ branchée sur une charge quelconque ?',
    o:[['Son courant $I_0$, quelle que soit la tension à ses bornes, que fixe la charge.',1,'De même, une source idéale de tension impose sa tension quel que soit le courant.'],
       ['Sa tension, quel que soit le courant.',0,'C’est la définition d’une source idéale de tension.'],
       ['Un courant qui diminue quand la charge augmente.',0,'C’est le comportement d’une source réelle (avec résistance interne), pas idéale.'],
       ['Une puissance constante.',0,'La puissance $u I_0$ dépend de la charge, qui fixe $u$.']] }),
  tpl({ id:'1-11', t:'E', c:1, l:[L('c1-sec-Q','§ 1.5.2 Le point de fonctionnement')],
    gen:function(R){
      var E = R.pick([3,5,6,9,12]), r = R.pick(RS);
      return { fig:S.boucle({load:'X',L:'?',e:'E_0',ev:R.f(E,'V'),R:'R',Rv:R.f(r,'Ω'),v:'v',i:'i'}),
        q:'Le dipôle « ? » est inconnu. Où la droite de charge imposée par $E_0$ et $R$ coupe-t-elle les axes du plan ($v$, $i$) ?', o:[
        ['En $v$ = '+R.f(E,'V')+' (courant nul) et en $i$ = '+R.f(E/r,'A')+' (tension nulle) ; sa pente est −1/$R$.',1,'$i = (E_0 − v)/R$ ne dépend que de la source et de $R$. Le point $Q$ sera son intersection avec la caractéristique du dipôle.'],
        ['Elle passe par l’origine, avec la pente +1/$R$.',0,'C’est la caractéristique d’une résistance $R$ seule, pas la droite imposée par la source et sa résistance.'],
        ['En $v$ = 0,7 V et en $i$ = '+R.f((E-0.7)/r,'A')+'.',0,'0,7 V est une tension de diode. La droite de charge ne dépend pas du dipôle, inconnu ici.'],
        ['En $v$ = '+R.f(E,'V')+' et en $i$ = '+R.f(E*r/1e6,'A')+'.',0,'On a multiplié par $R$ au lieu de diviser : $i = E_0/R$ quand $v$ = 0.']] };
    }}),
  fixe({ id:'1-12', t:'A', l:[L('c1-sec-Q','§ 1.5.2 Le point de fonctionnement')],
    q:'Sur la droite de charge $i = (E_0 − v)/R$, pourquoi le courant diminue-t-il quand la tension $v$ du composant augmente ?',
    o:[['Parce que la chute dans $R$, égale à $E_0 − v$, diminue : à $E_0$ fixé, le reste de la tension est pris par le composant.',1,'D’où la pente négative −1/$R$.'],
       ['Parce que le composant devient plus résistant.',0,'La droite de charge ne dépend pas du composant ; elle décrit seulement la source et $R$.'],
       ['Parce que $E_0$ diminue.',0,'$E_0$ est constante ; c’est le partage de cette tension qui change.'],
       ['Il augmente : la pente est positive.',0,'La pente est −1/$R$, négative.']] }),

  /* ---------- 1.6 Outils linéaires (rappels) ---------- */
  fixe({ id:'1-13', t:'E', l:[L('c1-sec-superposition','§ 1.6.1 Superposition (rappel)')],
    q:'Rappel. Pour appliquer la superposition, on éteint les autres sources indépendantes. Que deviennent une source de tension et une source de courant éteintes ?',
    o:[['La source de tension devient un court-circuit ; la source de courant, un circuit ouvert.',1,'Une source de tension éteinte impose $u$ = 0 ; une source de courant éteinte impose $i$ = 0.'],
       ['La source de tension devient un circuit ouvert ; la source de courant, un court-circuit.',0,'C’est l’inverse : la confusion la plus fréquente.'],
       ['Les deux deviennent des courts-circuits.',0,'Une source de courant court-circuitée garderait un chemin pour le courant ; éteinte, elle n’en impose aucun.'],
       ['On les garde, mais avec la moitié de leur valeur.',0,'Aucune règle de ce genre : une source éteinte vaut zéro.']] }),
  tpl({ id:'1-14', t:'A', c:1, l:[L('c1-sec-superposition','§ 1.6.1 Superposition (rappel)')],
    gen:function(R){
      var e = R.pick([5,10,12]), r1 = R.pick([1000,2200,4700]), r2 = R.pick([1000,2200,4700]), I0 = R.pick([1,2,3])*1e-3;
      var a = e*r2/(r1+r2), p = r1*r2/(r1+r2), b = I0*p;
      return { fig:S.superpos({e:'e',ev:R.f(e,'V'),R1:'R_1',R1v:R.f(r1,'Ω'),R2:'R_2',R2v:R.f(r2,'Ω'),I:'I_0',Iv:R.f(I0,'A'),x:'x'}),
        q:'Rappel. Par superposition, que vaut la tension $x$ aux bornes de $R_2$ ?', o:[
        [R.f(a+b,'V'),1,'$e$ seule ($I_0$ ouverte) : $e R_2/(R_1 + R_2)$ = '+R.f(a,'V')+'. $I_0$ seule ($e$ en court-circuit) : $I_0 (R_1 ∥ R_2)$ = '+R.f(b,'V')+'. On additionne.'],
        [R.f(a,'V'),0,'Seule la contribution de $e$ : il manque celle de $I_0$.'],
        [R.f(b,'V'),0,'Seule la contribution de $I_0$ : il manque celle de $e$.'],
        [R.f(a+I0*r2,'V'),0,'Avec $e$ éteinte (court-circuit), $R_1$ se retrouve en parallèle sur $R_2$ : $I_0$ voit $R_1 ∥ R_2$, pas $R_2$ seule.']] };
    }}),
  tpl({ id:'1-15', t:'A', c:1, l:[L('sec-1-6-2','§ 1.6.2 Thévenin et Norton (rappel)')],
    gen:function(R){
      var In = R.pick([0.5,1,2,3,5])*1e-3, Rn = R.pick([1000,2200,4700,10000]);
      return { fig:S.norton({I:'I_N',Iv:R.f(In,'A'),R:'R_N',Rv:R.f(Rn,'Ω')}),
        q:'Rappel. Quel est le modèle de Thévenin équivalent, vu des bornes A et B ?', o:[
        ['$E_th$ = '+R.f(Rn*In,'V')+' en série avec $R_th$ = '+R.f(Rn,'Ω'),1,'$E_th = R_N I_N$ et $R_th = R_N$.'],
        ['$E_th$ = '+R.f(Rn*In,'V')+' en série avec une résistance nulle',0,'La résistance ne disparaît pas : $R_th = R_N$. Sans elle, on aurait une source idéale.'],
        ['$E_th$ = '+R.f(In/Rn,'V')+' en série avec $R_th$ = '+R.f(Rn,'Ω'),0,'Division au lieu de multiplication : $E_th = R_N I_N$.'],
        ['$E_th$ = '+R.f(In*1000,'V')+' en série avec $R_th$ = '+R.f(Rn,'Ω'),0,'On a recopié la valeur de $I_N$ en milliampères comme une tension en volts.']] };
    }}),
  fixe({ id:'1-16', t:'E', l:[L('c1-sec-outils','§ 1.6 Les outils linéaires')],
    q:'Parmi ces outils, lequel s’applique encore à un circuit contenant une diode exponentielle, sans aucune linéarisation ?',
    o:[['Les lois de Kirchhoff.',1,'Superposition, Thévenin et Norton exigent un circuit linéaire ; Kirchhoff, non.'],
       ['Le théorème de superposition.',0,'La réponse à deux sources n’est pas la somme des réponses quand un composant est non linéaire.'],
       ['Le théorème de Thévenin.',0,'Il suppose un réseau linéaire ; c’est pourquoi on linéarise d’abord la diode.'],
       ['Le théorème de Norton.',0,'Même condition que Thévenin : un réseau linéaire.']] }),

  /* ---------- 1.7 Grand signal par morceaux ---------- */
  tpl({ id:'1-17', t:'E', c:1, l:[L('c1-sec-grand-signal','§ 1.7 Le modèle par morceaux')],
    gen:function(R){
      var E = R.pick([2,3,5]), r = R.pick([47,68,100,150]), V0 = R.pick([0.6,0.65,0.7]), rD = R.pick([5,10,12,20]);
      var i = (E-V0)/(r+rD);
      return { fig:S.boucle({load:'D',e:'E_0',ev:R.f(E,'V'),R:'R',Rv:R.f(r,'Ω'),v:'v',i:'i',L:'D'}),
        q:'La diode est représentée par le modèle à seuil et résistance : $V_0$ = '+R.f(V0,'V')+', $r_D$ = '+R.f(rD,'Ω')+'. En la supposant passante, que vaut $i$ ?', o:[
        [R.f(i,'A'),1,'$i = (E_0 − V_0)/(R + r_D)$, puis $v = V_0 + r_D i$ = '+R.f(V0+rD*i,'V')+' ≥ $V_0$ : l’hypothèse « passante » est vérifiée.'],
        [R.f((E-V0)/r,'A'),0,'On a oublié $r_D$, en série avec $R$ dans le circuit linéaire.'],
        [R.f(E/(r+rD),'A'),0,'On a oublié le seuil $V_0$, qui se retranche de $E_0$.'],
        [R.f(E/r,'A'),0,'C’est le courant si la diode était un simple fil : ni seuil, ni résistance.']] };
    }}),
  fixe({ id:'1-18', t:'E', l:[L('c1-sec-grand-signal','§ 1.7 Le modèle par morceaux')],
    q:'Avec le modèle par morceaux, on suppose la diode passante, on résout le circuit linéaire et l’on trouve un courant $i$ négatif. Que faire ?',
    o:[['Rejeter l’hypothèse : supposer la diode bloquée ($i$ = 0), résoudre de nouveau, puis vérifier que $v$ < $V_0$.',1,'La démarche est toujours : choisir une région, résoudre, vérifier ; sinon, changer de région et recommencer.'],
       ['Garder le résultat : un courant négatif signifie que la diode conduit en inverse.',0,'Dans ce modèle, une diode passante a $i$ > 0. Un $i$ négatif contredit l’hypothèse.'],
       ['Prendre la valeur absolue de $i$.',0,'Le signe est l’information qui invalide l’hypothèse ; on ne peut pas l’effacer.'],
       ['Passer au modèle petit signal.',0,'Le petit signal répond à une autre question ; ici, il faut d’abord trouver le bon état de la diode.']] }),
  fixe({ id:'1-19', t:'E', l:[L('c1-sec-grand-signal','§ 1.7 Le modèle par morceaux')],
    q:'On a trouvé $i$ = 4,3 mA et $v$ = 0,70 V avec le modèle « passante » ($V_0$ = 0,65 V). Le calcul est-il terminé ?',
    o:[['Il reste à vérifier que la solution est dans la région supposée : $i$ > 0 et $v$ ≥ $V_0$. C’est le cas : l’hypothèse est confirmée.',1,'Sans cette vérification, rien ne garantit que la diode est bien passante.'],
       ['Oui : le calcul est terminé.',0,'L’étape oubliée le plus souvent est justement la vérification.'],
       ['Non : il faut refaire le calcul avec la loi exponentielle pour en être sûr.',0,'Pas nécessaire : l’hypothèse vérifiée suffit pour la précision voulue.'],
       ['Non : il faut passer au modèle petit signal.',0,'Le petit signal sert pour un signal superposé à une polarisation ; ici, on cherchait le point de fonctionnement.']] }),

  /* ---------- 1.8 Nécessité du petit signal ---------- */
  fixe({ id:'1-20', t:'E', c:1, l:[L('sec-1-8-1','§ 1.8.1 La LED d’un optocoupleur')],
    fig:S.boucle({load:'D',e:'e',ev:'',ac:true,R:'R',Rv:'1 kΩ',v:'v',i:'i',L:'LED'}),
    q:'La LED est attaquée directement par une sinusoïde $e$ d’amplitude 0,72 V, sans source continue. À quoi ressemble son courant ?',
    o:[['À un train d’impulsions : la LED ne conduit qu’au sommet des alternances positives ; la forme du signal est perdue.',1,'Au-dessous d’environ 0,6 V, le courant est presque nul ; la caractéristique exponentielle déforme le signal.'],
       ['À une sinusoïde de même forme, mais plus petite.',0,'Ce serait vrai pour une résistance ; la LED est non linéaire et presque bloquée la majeure partie du temps.'],
       ['À une sinusoïde redressée double alternance.',0,'Une seule LED ne conduit que dans un sens : rien pendant les alternances négatives.'],
       ['À un courant continu constant.',0,'Sans source continue, le courant moyen ne vient que des pointes de conduction.']] }),
  fixe({ id:'1-21', t:'E', c:1, l:[L('c1-sec-petit-signal','§ 1.8 La nécessité du petit signal')],
    fig:S.boucle({load:'D',es:'e_s',esv:'20 mV',e:'E_0',ev:'5 V',R:'R',Rv:'1 kΩ',v:'v',i:'i',L:'LED'}),
    q:'On ajoute une source continue $E_0$ = 5 V en série avec le petit signal $e_s$. La variation du courant reproduit alors fidèlement $e_s$. Pourquoi ?',
    o:[['$E_0$ place la LED en un point $Q$ où la caractéristique se confond avec sa tangente : pour un petit signal, la LED se comporte comme une résistance.',1,'Linéariser un composant revient à utiliser son modèle au point de fonctionnement.'],
       ['La polarisation corrige la non-linéarité de la LED.',0,'La LED reste exponentielle ; la polarisation place seulement le signal là où la courbe est presque droite.'],
       ['$E_0$ amplifie le signal avant qu’il n’atteigne la LED.',0,'Une source continue n’amplifie rien ; c’est le point de travail qui change.'],
       ['Au-dessus de son seuil, une LED est linéaire pour toute amplitude.',0,'La caractéristique reste exponentielle ; seule une petite variation autour de $Q$ est vue comme linéaire.']] }),

  /* ---------- 1.9 Procédure de linéarisation ---------- */
  tpl({ id:'1-22', t:'E', l:[L('sec-1-9-5','§ 1.9.5 Le composant vu du signal')],
    gen:function(R){
      var I = R.pick([0.5,1,2,2.5,4.3,5,10,20])*1e-3, Vq = VT*Math.log(I/IS+1), rd = VT/I;
      return { q:'Une diode ($n$ = 1, $V_T$ = 25,85 mV) est polarisée en $I_Q$ = '+R.f(I,'A')+', $V_Q$ = '+R.f(Vq,'V',3)+'. Quelle résistance voit un petit signal ?', o:[
        [R.f(rd,'Ω'),1,'La résistance dynamique $r_d = nV_T/I_Q$ : l’inverse de la pente de la tangente en $Q$.'],
        [R.f(Vq/I,'Ω'),0,'C’est la résistance statique $V_Q/I_Q$, la pente de la corde depuis l’origine, pas celle de la tangente.'],
        [R.f(rd*1000,'Ω'),0,'Erreur d’unités : des millivolts divisés par des milliampères donnent des ohms.'],
        [R.f(2*rd,'Ω'),0,'Facteur 2 en trop : $2nV_T$ est l’échelle de validité du modèle, pas sa résistance.']] };
    }}),
  fixe({ id:'1-23', t:'E', l:[L('sec-1-9-5','§ 1.9.5 Le composant vu du signal')],
    q:'On double le courant de polarisation $I_Q$ d’une diode. Que devient sa résistance dynamique $r_d$ ?',
    o:[['Elle est divisée par deux.',1,'$r_d = nV_T/I_Q$ : elle n’est pas une propriété du composant, mais du point de fonctionnement.'],
       ['Elle double.',0,'Plus de courant signifie une courbe plus raide, donc une résistance dynamique plus faible.'],
       ['Elle ne change pas : c’est une caractéristique de la diode.',0,'C’est l’idée fausse que la question vise : $r_d$ dépend de $I_Q$.'],
       ['Elle devient nulle.',0,'Elle diminue, mais reste finie : $nV_T/I_Q$.']] }),
  tpl({ id:'1-24', t:'E', c:1, l:[L('sec-1-9-4','§ 1.9.4 Résoudre DC et AC par superposition'),L('sec-1-9-5','§ 1.9.5')],
    gen:function(R){
      var E = R.pick([5,9,12]), r = R.pick([1000,2200,4700]), es = R.pick([5,10,20,50])*1e-3;
      var Q = diodeQ(E, r), rd = VT/Q.i, rs = Q.v/Q.i, dv = rd*es/(r+rd);
      return { fig:S.boucle({load:'D',es:'e_s',esv:R.f(es,'V'),e:'E_0',ev:R.f(E,'V'),R:'R',Rv:R.f(r,'Ω'),v:'v',i:'i',L:'D'}),
        q:'Le signal $e_s$ a une amplitude de '+R.f(es,'V')+'. La diode ($n$ = 1, $V_T$ = 25,85 mV) est polarisée en $I_Q$ = '+R.f(Q.i,'A')+', $V_Q$ = '+R.f(Q.v,'V')+'. Quelle est l’amplitude de la variation $δv$ de sa tension ?', o:[
        [R.f(dv,'V'),1,'Problème alternatif : $E_0$ éteinte, la diode devient $r_d = V_T/I_Q$ = '+R.f(rd,'Ω')+'. Diviseur : $δv = r_d e_s/(R + r_d)$.'],
        [R.f(es,'V'),0,'Tout le signal ne tombe pas sur la diode : $R$, bien plus grande que $r_d$, en prend presque tout.'],
        [R.f(rs*es/(r+rs),'V'),0,'On a pris la résistance statique $V_Q/I_Q$ = '+R.f(rs,'Ω')+' au lieu de la résistance dynamique.'],
        ['0 V : la source continue empêche le signal de passer.',0,'Une source continue est un court-circuit pour les variations ; le signal passe.']] };
    }}),
  fixe({ id:'1-25', t:'E', c:1, l:[L('sec-1-9-4','§ 1.9.4 Résoudre DC et AC par superposition')],
    fig:S.boucle({load:'D',es:'e_s',esv:'',e:'E_0',ev:'',R:'R',Rv:'',v:'v',i:'i',L:'D'}),
    q:'La diode est linéarisée en $Q$ : une source $V_0$ en série avec $r_d$. Dans le problème alternatif ($E_0$ éteinte), que devient-elle ?',
    o:[['La seule résistance dynamique $r_d$ : la source $V_0$, constante, disparaît.',1,'Dans le problème continu, la diode est la tangente complète ($V_0$ en série avec $r_d$) et redonne $Q$ ; dans le problème alternatif, il ne reste que $r_d$.'],
       ['$V_0$ en série avec $r_d$.',0,'C’est son modèle du problème continu ; une constante n’a pas de variation.'],
       ['Un circuit ouvert, puisque $E_0$ est éteinte.',0,'Éteindre $E_0$ dans le calcul ne bloque pas la diode : elle reste au point $Q$, et le signal voit sa pente.'],
       ['La résistance statique $V_Q/I_Q$.',0,'Le signal voit la pente de la courbe en $Q$, pas la corde.']] }),
  fixe({ id:'1-26', t:'A', l:[L('sec-1-9-4','§ 1.9.4 Résoudre DC et AC par superposition')],
    q:'Après linéarisation, on résout le problème continu (signal éteint) avec la diode remplacée par $V_0$ en série avec $r_d$. Qu’apprend-on ?',
    o:[['On retrouve le point $Q$ : ce calcul sert de vérification, car $V_0$ et $r_d$ ont été construits à partir de $Q$.',1,'Toute l’information nouvelle est dans le problème alternatif.'],
       ['On obtient la réponse au signal.',0,'La réponse au signal vient du problème alternatif, où seule $r_d$ reste.'],
       ['On trouve un nouveau point de fonctionnement, plus précis.',0,'La tangente passe par $Q$ : elle redonne exactement $Q$, rien de plus.'],
       ['Rien : ce calcul est impossible.',0,'C’est un circuit linéaire simple : $E_0 = R I_Q + V_0 + r_d I_Q$.']] }),
  fixe({ id:'1-27', t:'E', l:[L('sec-1-9-5','§ 1.9.5 Le domaine de validité')],
    q:'Le modèle petit signal d’une diode est-il valable pour n’importe quelle amplitude ?',
    o:[['Non : seulement si la variation $δv$ de la tension de la diode reste petite devant 2$nV_T$, soit quelques dizaines de millivolts.',1,'C’est la variation aux bornes de la diode qui compte, pas celle de la source.'],
       ['Oui : une fois linéarisée, la diode reste linéaire.',0,'La linéarisation n’est qu’une approximation locale ; loin de $Q$, la tangente s’écarte de la courbe.'],
       ['Oui, tant que la diode reste passante.',0,'Être passante ne suffit pas : une grande variation sort du voisinage où la tangente est fidèle.'],
       ['Seulement si le signal est sinusoïdal.',0,'La forme du signal ne compte pas ; seule son amplitude autour de $Q$ compte.']] }),
  tpl({ id:'1-28', t:'A', l:[L('sec-1-9-3','§ 1.9.3 L’équation du modèle linéaire')],
    gen:function(R){
      var I = R.pick([0.5,1,2,4.3,5,10])*1e-3, Vq = VT*Math.log(I/IS+1), V0 = Vq - VT;
      return { q:'Une diode ($n$ = 1, $V_T$ = 25,85 mV) est polarisée en $I_Q$ = '+R.f(I,'A')+', $V_Q$ = '+R.f(Vq,'V')+'. Où la tangente en $Q$ coupe-t-elle l’axe des tensions ?', o:[
        ['En $V_0$ = '+R.f(V0,'V'),1,'$V_0 = V_Q − r_d I_Q = V_Q − nV_T$. Ce n’est pas un seuil physique : il change avec $Q$.'],
        ['En $V_Q$ = '+R.f(Vq,'V'),0,'La tangente passe par $Q$, mais elle coupe l’axe des tensions plus bas, à $V_Q − nV_T$.'],
        ['En 0,7 V, le seuil de la diode',0,'0,7 V est une valeur de catalogue ; l’intersection de la tangente se calcule et dépend de $Q$.'],
        ['En '+R.f(Vq-2*VT,'V'),0,'Facteur 2 en trop : $r_d I_Q = nV_T$, pas 2$nV_T$.']] };
    }}),
  fixe({ id:'1-29', t:'A', l:[L('sec-1-9-3','§ 1.9.3 L’équation du modèle linéaire')],
    q:'La tangente en $Q$ coupe l’axe des tensions en $V_0 = V_Q − r_d I_Q$. Ce $V_0$ est-il un seuil physique de la diode ?',
    o:[['Non : c’est une constante géométrique de la tangente, qui change avec le point $Q$ choisi.',1,'Pour la diode du cours : 0,670 V à 4,30 mA, 0,632 V à 1 mA.'],
       ['Oui : c’est la tension à partir de laquelle la diode conduit.',0,'La diode exponentielle conduit déjà, faiblement, en dessous ; $V_0$ dépend de $Q$.'],
       ['Oui, et il vaut toujours 0,7 V.',0,'Le calcul donne des valeurs différentes selon $I_Q$.'],
       ['C’est la tension de claquage inverse.',0,'Le claquage concerne la diode en inverse, sans rapport avec la tangente en $Q$.']] }),

  /* ---------- 1.10 Quadripôle ---------- */
  fixe({ id:'1-30', t:'E', c:1, l:[L('c1-sec-quadripole','§ 1.10 Le quadripôle')],
    fig:S.quad(),
    q:'Un circuit est décrit comme un quadripôle par quatre grandeurs $u_1$, $i_1$, $u_2$, $i_2$. Qu’apporte cette abstraction ?',
    o:[['Elle permet de raisonner sur le bloc par deux relations entre ces grandeurs, sans ouvrir la boîte noire.',1,'C’est la même démarche que remplacer une diode par $r_d$ sans s’occuper de sa physique ; elle servira pour le transistor et les amplificateurs.'],
       ['Elle oblige à connaître chaque composant interne.',0,'C’est exactement ce qu’elle évite.'],
       ['Elle ne s’applique qu’aux circuits non linéaires.',0,'Dans le cas linéaire, les deux relations sont linéaires : c’est le cas utilisé dans le cours.'],
       ['Elle donne quatre grandeurs indépendantes, sans relation entre elles.',0,'Le quadripôle est défini justement par deux relations qui lient ces quatre grandeurs.']] })
  ];

  EA1.banque(1, {
    titre:'Des grandeurs électriques aux modèles linéaires',
    idee:'Les lois de Kirchhoff résolvent tout circuit résistif. Une diode rend pourtant l’équation transcendante : ce n’est pas Kirchhoff qui échoue, c’est le composant qui n’est pas linéaire. D’où la linéarisation : par morceaux en grand signal, par la tangente au point Q en petit signal, où la diode devient une simple résistance <span class="qf"><i>r</i><sub>d</sub></span>. Le quadripôle termine le chapitre : une boîte noire que l’on n’ouvre plus.',
    minutes:25, tirage:10, items:items });
})();
