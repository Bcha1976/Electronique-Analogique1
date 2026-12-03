/* Banque de questions EA1, chapitre 5 : Les trois montages amplificateurs.
 * Chaque question est autonome : valeurs et circuit dans l’énoncé. Format : voir assets/eval.js et assets/bank/ch1.js.
 * Exemple du cours : V_CC = 12 V, R_1 = 47 kΩ, R_2 = 10 kΩ (R_B = 8,25 kΩ), R_C = 2,2 kΩ, R_E = 1 kΩ, β = 100, V_A = 100 V,
 * R_s = R_L = 1 kΩ → I_C = 1,29 mA, g_m = 49,8 mS, r_π = 2,0 kΩ, r_e ≈ 20 Ω.
 * EC découplé : A_v0 = −106, R_in = 1,6 kΩ, R_out = 2,14 kΩ, A_vL = −33,9, v_o/v_s = −21. CC : R_out ≈ 28 Ω. BC : R_in ≈ 20 Ω, v_o/v_s = 0,65. */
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
  function L(h, s){ return { h:'ch5.html#'+h, s:s }; }
  function nb(x){ var v = +(+x).toPrecision(3), a = Math.abs(v), e = Math.floor(a), d = String(+(a-e).toFixed(6)).slice(2);
    var s = String(e).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (d ? ',' + d.slice(0, Math.max(0, 3 - String(e).replace(/^0$/,'').length)) : '');
    return (v < 0 ? '−' : '') + s.replace(/,$/, ''); }
  function par(a, b){ return a*b/(a+b); }
  var VT = 0.02585, VB = '<span class="qf"><i>v̂</i><sub>be</sub></span>';

  var items = [

  /* ---------- 5.1 Trois façons de brancher un transistor ---------- */
  fixe({ id:'5-01', t:'E', l:[L('sec-5-1-1','§ 5.1.1 Ce que chacun amplifie')],
    q:'Parmi les trois montages (émetteur commun, collecteur commun, base commune), lequel amplifie à la fois la tension et le courant ?',
    o:[['L’émetteur commun : la tension (inversée) et le courant ($i_C = β i_B$), donc la puissance.',1,'Une petite variation de $v_BE$ fait varier fortement $i_C$, qui circule dans $R_C$ ; le courant de sortie vaut $β$ fois le courant d’entrée. Les deux étant amplifiés, leur produit l’est le plus.'],
       ['Le collecteur commun, puisque l’émetteur suit la base.',0,'Suivre la base, c’est justement un gain en tension voisin de 1 : il n’amplifie que le courant.'],
       ['La base commune, dont le gain en tension est aussi grand que celui de l’émetteur commun.',0,'Le gain en tension est bien grand, mais le courant de sortie (collecteur) vaut à peu près celui d’entrée (émetteur) : $A_i$ ≈ 1.'],
       ['Les trois également : seul le signe du gain change.',0,'Les trois montages diffèrent par ce qu’ils amplifient : la puissance, le courant seulement, ou la tension seulement.']] }),
  fixe({ id:'5-02', t:'A', c:1, l:[L('c5-sec-trois','§ 5.1 Trois façons de brancher un transistor')],
    fig:S.etageEC({type:'CC'}),
    q:'Dans ce montage, le signal entre sur la base et sort sur l’émetteur ; le collecteur est relié directement à $V_CC$. Pourquoi l’appelle-t-on « collecteur commun » ?',
    o:[['Parce que $V_CC$ est constante : pour les variations, le collecteur est à la masse, borne commune au port d’entrée et au port de sortie.',1,'« Commun » se lit sur le circuit alternatif : une source de tension continue y devient un court-circuit vers la masse.'],
       ['Parce que le collecteur reçoit le signal d’entrée.',0,'Le signal entre sur la base ; le collecteur ne porte aucune variation.'],
       ['Parce que le collecteur est relié à la masse en continu.',0,'En continu, il est à $V_CC$, pas à la masse : c’est pour les variations qu’il est à la masse.'],
       ['Parce qu’il partage son collecteur avec un autre transistor.',0,'Le mot désigne la borne commune à l’entrée et à la sortie d’un seul transistor, pas un montage à deux transistors.']] }),

  /* ---------- 5.2 Couplage et découplage ---------- */
  fixe({ id:'5-03', t:'E', c:1, l:[L('sec-5-2-2','§ 5.2.2 L’astuce du condensateur')],
    fig:S.etageEC({bypass:true}),
    q:'Dans cet étage émetteur commun, à quoi servent les condensateurs de liaison $C_1$ et $C_2$ ?',
    o:[['À bloquer le continu et laisser passer le signal : la source et la charge ne modifient pas la polarisation fixée par le pont, et le signal passe quand même.',1,'Sans $C_1$, la résistance de la source se mettrait en parallèle sur $R_2$ et déplacerait $Q$ ; sans $C_2$, $R_L$ serait en parallèle sur le transistor en continu.'],
       ['À filtrer les parasites de l’alimentation.',0,'Ce rôle est celui des condensateurs de découplage de l’alimentation, pas de condensateurs placés en série sur le chemin du signal.'],
       ['À stocker de l’énergie pour augmenter le gain.',0,'Dans la bande passante, un condensateur de liaison se comporte comme un fil : il ne change pas le gain.'],
       ['À fixer le point de polarisation $Q$.',0,'C’est le rôle du pont $R_1$, $R_2$ et de $R_E$ ; les condensateurs empêchent justement le reste du montage de le déplacer.']] }),
  fixe({ id:'5-04', t:'E', l:[L('sec-5-2-5','§ 5.2.5 Pour le continu, pour l’alternatif'),L('c5-sec-methode','§ 5.3 La méthode commune')],
    q:'Pour étudier un étage par superposition, nous traçons deux circuits. Que deviennent les condensateurs (supposés parfaits) et la source $V_CC$ dans chacun ?',
    o:[['Circuit continu : condensateurs ouverts, $V_CC$ conservée. Circuit alternatif (bande passante) : condensateurs en court-circuit, $V_CC$ remplacée par la masse.',1,'Un condensateur ne laisse pas passer le continu ; dans la bande passante, son impédance est négligeable. Une source constante ne varie pas : elle devient une masse pour le signal.'],
       ['Condensateurs en court-circuit dans les deux circuits.',0,'En continu, l’impédance d’un condensateur est infinie : c’est un circuit ouvert, sinon il ne bloquerait rien.'],
       ['$V_CC$ est conservée dans le circuit alternatif, puisqu’elle alimente le transistor.',0,'Elle alimente la polarisation, déjà traitée dans le circuit continu. Pour les variations, une tension constante équivaut à un court-circuit vers la masse.'],
       ['Circuit continu : condensateurs en court-circuit ; circuit alternatif : condensateurs ouverts.',0,'C’est l’inverse : ouverts en continu, en court-circuit aux fréquences du signal.']] }),
  tpl({ id:'5-05', t:'E', c:1, l:[L('c5-sec-dimC','§ 5.2.6 Dimensionner un condensateur')],
    gen:function(R){
      var Rs = R.pick([600,1000,2200]), Rin = R.pick([1600,2200,4700,10000]), C = R.pick([1,4.7,10,22])*1e-6;
      var f = 1/(2*Math.PI*(Rs+Rin)*C);
      return { fig:S.etageEC({bypass:true, Rsv:R.f(Rs,'Ω')}),
        q:'Le condensateur de liaison d’entrée $C_1$ = '+R.f(C,'F')+' relie une source de résistance $R_s$ = '+R.f(Rs,'Ω')+' à un étage de résistance d’entrée $R_in$ = '+R.f(Rin,'Ω')+'. Quelle fréquence de coupure basse $f_L$ impose-t-il ?', o:[
        [R.f(f,'Hz'),1,'$C_1$ forme un passe-haut avec la résistance qu’il voit, $R_s$ et $R_in$ en série : $f_L$ = 1/(2π($R_s + R_in$)$C_1$).'],
        [R.f(1/(2*Math.PI*Rin*C),'Hz'),0,'On a oublié $R_s$ : le courant qui traverse $C_1$ traverse aussi la source, les deux résistances sont en série.'],
        [R.f(1/((Rs+Rin)*C),'Hz'),0,'On a oublié le facteur 2π : 1/($RC$) est une pulsation, en rad/s, pas une fréquence.'],
        [R.f(1/(2*Math.PI*par(Rs,Rin)*C),'Hz'),0,'$R_s$ et $R_in$ ne sont pas en parallèle : vues de $C_1$, elles sont en série dans la même maille.']] };
    }}),
  fixe({ id:'5-06', t:'A', c:1, l:[L('c5-sec-dimC','§ 5.2.6 Dimensionner un condensateur')],
    fig:S.etageEC({bypass:true, Rsv:'1 kΩ', REv:'1 kΩ'}),
    q:'Dans l’étage de l’exemple ($R_s$ = 1 kΩ, $R_B$ = 8,25 kΩ, $R_E$ = 1 kΩ, $r_e$ ≈ 20 Ω, $β$ = 100), $C_1$ = 10 µF suffit pour $f_L$ ≈ 6 Hz, mais il faut $C_E$ ≈ 100 µF pour $f_L$ ≈ 57 Hz. Pourquoi le condensateur de découplage est-il si gros ?',
    o:[['Il voit la résistance présente à l’émetteur, $R_E$ ∥ [$r_e$ + ($R_s$ ∥ $R_B$)/($β$ + 1)] ≈ 28 Ω, près de cent fois plus faible que les 2,6 kΩ vus par $C_1$.',1,'Vue depuis l’émetteur, la résistance de la source est divisée par $β$ + 1 : il reste une résistance de l’ordre de $r_e$. Pour une même coupure, $C$ doit croître comme 1/$R$.'],
       ['Parce qu’il voit $R_E$ = 1 kΩ, plus faible que $R_s + R_in$.',0,'Avec 1 kΩ, 100 µF donnerait 1,6 Hz : la résistance réellement vue est bien plus faible, car le transistor est en parallèle sur $R_E$.'],
       ['Parce qu’il est traversé par le courant continu de polarisation.',0,'En continu, un condensateur est ouvert : aucun courant continu ne le traverse. Sa taille vient de la résistance qu’il voit.'],
       ['Parce qu’un condensateur électrolytique doit être surdimensionné à cause de sa polarité.',0,'La polarité impose le sens de branchement (borne + du côté le plus positif), pas la valeur de la capacité.']] }),

  /* ---------- 5.3 et 5.4 Méthode du quadripôle, émetteur commun ---------- */
  fixe({ id:'5-07', t:'E', c:1, l:[L('sec-5-3-3','§ 5.3.3 Extraire les trois grandeurs du quadripôle'),L('sec-5-4-2','§ 5.4.2 Le quadripôle : expressions')],
    fig:S.etage({Rsv:'1 kΩ', Rinv:'1,6 kΩ', Routv:'2,14 kΩ', RLv:'1 kΩ'}),
    q:'Un étage émetteur commun est décrit par son quadripôle : $A_v0$ = −106, $R_in$ = 1,6 kΩ, $R_out$ = 2,14 kΩ. Il est attaqué par une source de résistance $R_s$ = 1 kΩ et chargé par $R_L$ = 1 kΩ. Que vaut le gain global $v_o/v_s$ ?',
    o:[['≈ −21',1,'Deux diviseurs encadrent l’étage : $R_in$/($R_s + R_in$) ≈ 0,62 à l’entrée, $R_L$/($R_out + R_L$) ≈ 0,32 à la sortie, d’où −106 × 0,62 × 0,32 ≈ −21. Le gain à vide n’est jamais celui que l’on obtient.'],
       ['−106',0,'C’est le gain à vide, entre $v_in$ et $v_o$ sans charge : il ignore la source et la charge.'],
       ['≈ −34',0,'C’est le gain en charge $v_o/v_in$ : il manque le diviseur d’entrée, qui ne laisse arriver que 62 % de $v_s$.'],
       ['≈ −66',0,'Le diviseur d’entrée est compté, pas celui de sortie : avec $R_L$ = 1 kΩ, plus faible que $R_out$, il est loin d’être négligeable.']] }),
  tpl({ id:'5-08', t:'E', c:1, l:[L('sec-5-3-3','§ 5.3.3 Extraire les trois grandeurs du quadripôle')],
    gen:function(R){
      var Rs = R.pick([50,600,1000,2200]), Rin = R.pick([1000,2000,5000,10000]), Rout = R.pick([1000,2200,4700]), RL = R.pick([1000,4700,10000]), A = R.pick([-50,-100,-150,-200]);
      var ki = Rin/(Rs+Rin), ko = RL/(Rout+RL);
      return { fig:S.etage({Rsv:R.f(Rs,'Ω'), Rinv:R.f(Rin,'Ω'), Routv:R.f(Rout,'Ω'), RLv:R.f(RL,'Ω')}),
        q:'Un étage est décrit par $A_v0$ = '+nb(A)+', $R_in$ = '+R.f(Rin,'Ω')+', $R_out$ = '+R.f(Rout,'Ω')+'. Attaqué par une source de résistance $R_s$ = '+R.f(Rs,'Ω')+', il est chargé par $R_L$ = '+R.f(RL,'Ω')+'. Que vaut le gain global $v_o/v_s$ ?', o:[
        [nb(ki*A*ko),1,'$v_o/v_s$ = $R_in$/($R_s + R_in$) × $A_v0$ × $R_L$/($R_out + R_L$) = '+nb(ki)+' × ('+nb(A)+') × '+nb(ko)+'. Un diviseur à l’entrée, un à la sortie.'],
        [nb(A),0,'C’est le gain à vide : il ne tient compte ni de la source ni de la charge.'],
        [nb(A*ko),0,'Il manque le diviseur d’entrée : seule une fraction $R_in$/($R_s + R_in$) de $v_s$ arrive à l’entrée de l’étage.'],
        [nb(ki*A),0,'Il manque le diviseur de sortie : la source $A_v0 v_in$ débite dans $R_L$ à travers $R_out$.']] };
    }}),
  tpl({ id:'5-09', t:'E', c:1, l:[L('sec-5-4-2','§ 5.4.2 Le quadripôle : expressions')],
    gen:function(R){
      var IC = R.pick([0.5,1,1.29,2])*1e-3, RC = R.pick([2200,3300,4700]), RE = R.pick([470,1000]), RL = R.pick([1000,4700,10000]), gm = IC/VT;
      return { fig:S.etageEC({bypass:true, RCv:R.f(RC,'Ω'), REv:R.f(RE,'Ω'), RLv:R.f(RL,'Ω')}),
        q:'Un étage émetteur commun, $R_E$ = '+R.f(RE,'Ω')+' découplée par $C_E$, est polarisé à $I_C$ = '+R.f(IC,'A')+' avec $R_C$ = '+R.f(RC,'Ω')+' ; il alimentera une charge $R_L$ = '+R.f(RL,'Ω')+' ($V_T$ = 25,85 mV, $r_o$ négligée). Que vaut son gain à vide $A_v0$ ?', o:[
        [nb(-gm*RC),1,'$A_v0$ = −$g_m R_C$, avec $g_m = I_C/V_T$ = '+R.f(gm,'S')+'. « À vide » : sans la charge, qui n’interviendra qu’à travers le diviseur de sortie.'],
        [nb(gm*RC),0,'Le signe est perdu : quand $i_C$ augmente, la chute dans $R_C$ augmente et $v_C$ baisse. L’émetteur commun inverse.'],
        [nb(-RC/RE),0,'−$R_C/R_E$ est le gain quand $R_E$ n’est pas découplée. Ici $C_E$ met l’émetteur à la masse pour le signal.'],
        [nb(-gm*par(RC,RL)),0,'C’est le gain en charge, avec $R_C$ ∥ $R_L$. Le gain à vide se calcule sans $R_L$.']] };
    }}),
  tpl({ id:'5-10', t:'A', c:1, l:[L('sec-5-4-2','§ 5.4.2 Le quadripôle : expressions')],
    gen:function(R){
      var p = R.pick([[47000,10000],[33000,8200],[68000,15000],[100000,22000]]), b = R.pick([100,150,200]), IC = R.pick([1,1.29,2])*1e-3, RE = R.pick([470,1000]);
      var RB = par(p[0],p[1]), rp = b*VT/IC;
      return { fig:S.etageEC({bypass:true, R1v:R.f(p[0],'Ω'), R2v:R.f(p[1],'Ω'), REv:R.f(RE,'Ω')}),
        q:'Étage émetteur commun avec $R_E$ = '+R.f(RE,'Ω')+' découplée : pont $R_1$ = '+R.f(p[0],'Ω')+', $R_2$ = '+R.f(p[1],'Ω')+', transistor de $β$ = '+b+' polarisé à $I_C$ = '+R.f(IC,'A')+' ($V_T$ = 25,85 mV). Quelle est sa résistance d’entrée $R_in$ ?', o:[
        [R.f(par(RB,rp),'Ω'),1,'Le signal voit le pont, $R_B$ = $R_1$ ∥ $R_2$ = '+R.f(RB,'Ω')+', en parallèle avec la base, qui présente $r_π$ = $βV_T/I_C$ = '+R.f(rp,'Ω')+' puisque l’émetteur est à la masse pour le signal.'],
        [R.f(rp,'Ω'),0,'On a oublié le pont de polarisation : en alternatif, $R_1$ et $R_2$ vont toutes deux à la masse et sont en parallèle sur l’entrée.'],
        [R.f(RB,'Ω'),0,'On a oublié le transistor : la base absorbe un courant $v_be/r_π$, en parallèle sur le pont.'],
        [R.f(par(RB,rp+(b+1)*RE),'Ω'),0,'Ce serait vrai sans $C_E$ : découplée, $R_E$ est un court-circuit pour le signal et n’est pas ramenée à la base multipliée par $β$ + 1.']] };
    }}),
  fixe({ id:'5-11', t:'E', c:1, l:[L('c5-sec-RE','§ 5.4.3 Quand <i>R</i><sub>E</sub> n’est pas découplée')],
    fig:S.etageEC({R1v:'47 kΩ', R2v:'10 kΩ', RCv:'2,2 kΩ', REv:'1 kΩ'}),
    q:'On retire le condensateur $C_E$ de l’étage de l’exemple ($R_C$ = 2,2 kΩ, $R_E$ = 1 kΩ, $r_e$ ≈ 20 Ω, $r_π$ ≈ 2,0 kΩ, $R_B$ = 8,25 kΩ, $β$ = 100). Avec $C_E$, on avait $A_v0$ ≈ −106 et $R_in$ ≈ 1,6 kΩ. Que deviennent-ils ?',
    o:[['$A_v0$ ≈ −$R_C$/($r_e + R_E$) ≈ −2,1 et $R_in$ = $R_B$ ∥ [$r_π$ + ($β$ + 1)$R_E$] ≈ 7,6 kΩ : beaucoup moins de gain, mais un gain fixé par deux résistances, indépendant de $β$ et de $I_C$.',1,'$R_E$ non découplée apporte une contre-réaction : on échange du gain contre de la stabilité, de la linéarité et une résistance d’entrée plus grande.'],
       ['Rien ne change : $R_E$ ne sert qu’à la polarisation.',0,'Sans $C_E$, le courant de signal traverse $R_E$ : elle apparaît dans le circuit alternatif.'],
       ['$A_v0$ augmente, car le courant de signal traverse une résistance de plus.',0,'La tension du signal sur $R_E$ s’oppose à $v_be$ : c’est une contre-réaction, qui réduit le gain.'],
       ['Le point de repos $Q$ se déplace et le transistor se bloque.',0,'En continu, $C_E$ était déjà un circuit ouvert : le retirer ne change rien à la polarisation.']] }),

  /* ---------- 5.5 Excursion du signal ---------- */
  fixe({ id:'5-12', t:'E', c:1, l:[L('sec-5-5-1','§ 5.5.1 Le point de fonctionnement instantané')],
    fig:S.etageEC({bypass:true, VCCv:'12 V', RCv:'2,2 kΩ', REv:'1 kΩ', RLv:'1 kΩ'}),
    q:'Étage émetteur commun : $V_CC$ = 12 V, $R_C$ = 2,2 kΩ, $R_E$ = 1 kΩ découplée par $C_E$, charge $R_L$ = 1 kΩ couplée par $C_2$. Le point de repos est $Q$ = (7,87 V ; 1,29 mA). Sur quelle droite se déplace le point de fonctionnement instantané ($v_CE$, $i_C$) quand le signal est appliqué ?',
    o:[['Sur la droite de charge dynamique : elle passe par $Q$ avec une pente −1/($R_C$ ∥ $R_L$) = −1/(687,5 Ω).',1,'Pour le signal, $C_E$ court-circuite $R_E$ et $C_2$ met $R_L$ en parallèle sur $R_C$ : $v_ce$ = −$i_c$($R_C$ ∥ $R_L$). Cette droite est plus raide que la droite statique et coupe l’axe des $v_CE$ vers 8,75 V.'],
       ['Sur la droite de charge statique, de pente −1/($R_C + R_E$).',0,'C’est la droite de la polarisation, qui fixe $Q$. Le signal ne voit pas $R_E$, découplée, et voit $R_L$.'],
       ['Sur une droite passant par $Q$ de pente −1/$R_C$.',0,'On a oublié $R_L$ : couplée par $C_2$, elle est en parallèle sur $R_C$ pour le signal.'],
       ['Sur une droite de pente −1/($R_C$ ∥ $R_L$) issue du point ($V_CC$ ; 0).',0,'Sans signal, le point de fonctionnement est $Q$ : la droite dynamique passe par $Q$, pas par $V_CC$.']] }),
  tpl({ id:'5-13', t:'E', c:1, l:[L('sec-5-5-2','§ 5.5.2 Les deux limites : blocage et saturation')],
    gen:function(R){
      var IC = R.pick([1,1.29,2,2.5,3])*1e-3, RL = R.pick([1000,2200,4700]), RC = 2200, RE = 1000;
      var VCE = 12 - IC*(RC+RE), Rac = par(RC,RL), A = IC*Rac, B = VCE - 0.2, ok = Math.min(A,B);
      function a(x){ return '± '+R.f(x,'V'); }
      var pool = [[Math.max(A,B),'C’est la plus grande des deux marges : de l’autre côté, l’alternance serait écrêtée bien avant.'],
        [Math.min(IC*RC,B),'On a calculé la marge de blocage avec $R_C$ seule ('+R.f(IC*RC,'V')+') : pour le signal, $R_L$ est en parallèle sur $R_C$.'],
        [Math.min(IC*(RC+RE),B),'On a suivi la droite statique, avec $R_C + R_E$ : le signal ne voit pas $R_E$, découplée, et voit $R_L$.'],
        [Math.min(A,VCE),'On a oublié $V_CE,sat$ : le transistor sature avant que $v_CE$ n’atteigne zéro.'],
        [(A+B)/2,'On a partagé en deux la plage totale entre blocage et saturation ; mais le signal est centré sur $Q$, qui n’est pas au milieu de cette plage.'],
        [5.9,'La moitié de l’alimentation n’est atteignable que si $Q$ est placé pour cela ; les marges se mesurent depuis $Q$, sur la droite dynamique.']];
      var seen = [a(ok)], tr = [];
      pool.forEach(function(p){ var s = a(p[0]); if(tr.length < 3 && seen.indexOf(s) < 0){ seen.push(s); tr.push([s,0,p[1]]); } });
      return { fig:S.etageEC({bypass:true, VCCv:'12 V', RCv:'2,2 kΩ', REv:'1 kΩ', RLv:R.f(RL,'Ω')}),
        q:'Étage émetteur commun : $V_CC$ = 12 V, $R_C$ = 2,2 kΩ, $R_E$ = 1 kΩ découplée, $R_L$ = '+R.f(RL,'Ω')+' couplée par $C_2$. Le point de repos est $I_CQ$ = '+R.f(IC,'A')+', $V_CEQ$ = '+R.f(VCE,'V')+' ; $V_CE,sat$ ≈ 0,2 V. Quelle amplitude maximale la sortie peut-elle atteindre sans écrêtage, de façon symétrique ?',
        o:[[a(ok),1,'Deux marges sur la droite dynamique ($R_ac$ = $R_C$ ∥ $R_L$ = '+R.f(Rac,'Ω')+') : vers le blocage, $I_CQ R_ac$ = '+R.f(A,'V')+' ; vers la saturation, $V_CEQ − V_CE,sat$ = '+R.f(B,'V')+'. La sortie symétrique est limitée par la plus petite.']].concat(tr) };
    }}),
  fixe({ id:'5-14', t:'E', l:[L('sec-5-5-3','§ 5.5.3 La distorsion arrive avant l’écrêtage')],
    q:'Dans l’étage de l’exemple, le gain en charge vaut $v_o/v_be$ = −33,9 et la marge vers le blocage est de 0,884 V en sortie. Peut-on réellement atteindre cette marge avec une sinusoïde propre ?',
    o:[['Non : il faudrait '+VB+' ≈ 0,884/33,9 ≈ 26 mV, c’est-à-dire $V_T$. Le deuxième harmonique, ≈ '+VB+'/(4$V_T$), atteint alors 25 % : la distorsion limite bien avant l’écrêtage.',1,'Atteindre le blocage, c’est faire varier $i_C$ de toute sa valeur $I_CQ$ ; avec $i_c$ ≈ $g_m v_be$ = $I_CQ v_be/V_T$, il faut '+VB+' ≈ $V_T$, quel que soit $Q$. Le modèle linéaire suppose '+VB+' ≪ $V_T$.'],
       ['Oui : tant que le point reste sur la droite dynamique, entre blocage et saturation, la sortie est une sinusoïde fidèle.',0,'La droite dynamique donne les limites d’écrêtage, pas la linéarité. La loi exponentielle déforme le signal bien avant.'],
       ['Oui, à condition de placer $Q$ au milieu de la droite statique.',0,'Déplacer $Q$ change les marges, pas la non-linéarité : il faut toujours '+VB+' ≈ $V_T$ pour atteindre le blocage.'],
       ['Non, parce que $β$ diminue aux forts courants.',0,'L’effet existe, mais la limite est ici la loi exponentielle de $i_C$ en fonction de $v_BE$, déjà non linéaire pour quelques millivolts.']] }),
  fixe({ id:'5-15', t:'A', c:1, l:[L('sec-5-5-4','§ 5.5.4 Où placer <i>Q</i> ?')],
    fig:S.etageEC({bypass:true, VCCv:'12 V', RCv:'2,2 kΩ', REv:'1 kΩ', RLv:'1 kΩ'}),
    q:'Même étage ($V_CC$ = 12 V, $R_C$ = 2,2 kΩ, $R_E$ = 1 kΩ découplée, $R_L$ = 1 kΩ, $V_CE,sat$ ≈ 0,2 V). Un étudiant place $Q$ au milieu de la droite statique, $M$ = (6 V ; 1,875 mA), pour obtenir « l’excursion maximale ». A-t-il raison ?',
    o:[['Non : le signal parcourt la droite dynamique ($R_ac$ = 687,5 Ω). En $M$, les marges valent 1,875 mA × 687,5 Ω ≈ 1,29 V vers le blocage et 5,8 V vers la saturation : la sortie symétrique est limitée à ±1,29 V.',1,'Les marges ne sont égales sur la droite dynamique qu’en $Q$* ≈ (2,29 V ; 3,04 mA), pour ±2,09 V. Le milieu de la droite statique ne convient que si $R_ac = R_C + R_E$.'],
       ['Oui : au milieu de la droite statique, les marges sont égales, ±5,8 V environ.',0,'Ce serait vrai si le signal suivait la droite statique. Avec $R_E$ découplée et $R_L$ couplée, il suit une droite plus raide.'],
       ['Oui : la sortie peut alors varier de ±6 V, la moitié de l’alimentation.',0,'Même sur la droite statique, il faudrait retrancher $V_CE,sat$ ; et le signal ne suit pas cette droite.'],
       ['Non : il faut au contraire diminuer $I_CQ$ pour s’éloigner de la saturation.',0,'C’est la marge de blocage, $I_CQ R_ac$, qui est la plus petite : il faudrait augmenter $I_CQ$, pas le diminuer.']] }),
  tpl({ id:'5-16', t:'A', c:1, l:[L('sec-5-5-4','§ 5.5.4 Où placer <i>Q</i> ?')],
    gen:function(R){
      var VCC = R.pick([12,15]), RC = R.pick([2200,3300]), RE = R.pick([470,1000]), RL = R.pick([1000,2200,4700]), Rac = par(RC,RL);
      var I = (VCC-0.2)/(Rac+RC+RE);
      return { fig:S.etageEC({bypass:true, VCCv:VCC+' V', RCv:R.f(RC,'Ω'), REv:R.f(RE,'Ω'), RLv:R.f(RL,'Ω')}),
        q:'Étage émetteur commun : $V_CC$ = '+VCC+' V, $R_C$ = '+R.f(RC,'Ω')+', $R_E$ = '+R.f(RE,'Ω')+' découplée, $R_L$ = '+R.f(RL,'Ω')+' couplée par $C_2$, $V_CE,sat$ ≈ 0,2 V. Quel courant de repos $I_CQ$ donne la plus grande sortie symétrique (marges égales vers le blocage et vers la saturation) ?', o:[
        [R.f(I,'A'),1,'Deux conditions : $Q$ sur la droite statique, $V_CEQ = V_CC − I_CQ$($R_C + R_E$), et des marges égales sur la droite dynamique, $I_CQ R_ac = V_CEQ − V_CE,sat$, avec $R_ac$ = $R_C$ ∥ $R_L$ = '+R.f(Rac,'Ω')+'. D’où $I_CQ$ = ($V_CC − V_CE,sat$)/($R_ac + R_C + R_E$), pour ± '+R.f(I*Rac,'V')+'.'],
        [R.f(VCC/(2*(RC+RE)),'A'),0,'C’est le milieu de la droite statique ; il ne convient que si le signal suit cette droite ($R_ac = R_C + R_E$).'],
        [R.f((VCC-0.2)/(2*RC+RE),'A'),0,'On a oublié $R_L$ dans la droite dynamique : pour le signal, $R_L$ est en parallèle sur $R_C$.'],
        [R.f((VCC-0.2)/(2*Rac),'A'),0,'On a centré $Q$ sur une droite dynamique qui partirait de $V_CC$ ; or $Q$ doit aussi rester sur la droite statique, qui contient $R_C + R_E$.']] };
    }}),

  /* ---------- 5.6 Collecteur commun ---------- */
  fixe({ id:'5-17', t:'E', l:[L('c5-sec-cc','§ 5.6 Collecteur commun (suiveur d’émetteur)')],
    q:'Le collecteur commun a un gain en tension à vide d’environ 0,98. À quoi sert un étage qui n’amplifie pas la tension ?',
    o:[['À adapter les résistances : grande résistance d’entrée, très faible résistance de sortie (quelques dizaines d’ohms). Il amplifie le courant (≈ $β$ + 1), donc la puissance, et permet d’attaquer une charge faible sans perte.',1,'Placé entre une source de forte résistance et une charge faible, il évite le diviseur de tension qui écraserait le signal : c’est un tampon.'],
       ['À rien en amplification : il ne sert qu’à la polarisation.',0,'Un gain en tension voisin de 1 n’empêche pas un gain en courant élevé, donc un gain en puissance.'],
       ['À inverser le signal sans l’amplifier.',0,'L’émetteur suit la base : la sortie est en phase avec l’entrée.'],
       ['À atténuer volontairement le signal de 2 %.',0,'Les 2 % perdus sont un effet secondaire ; l’intérêt est l’adaptation de résistance.']] }),
  tpl({ id:'5-18', t:'E', c:1, l:[L('sec-5-6-2','§ 5.6.2 Le quadripôle : expressions')],
    gen:function(R){
      var p = R.pick([[47000,10000],[33000,22000],[100000,47000]]), b = R.pick([100,150,200]), RE = R.pick([1000,2200]), RL = R.pick([100,470,1000]);
      var RB = par(p[0],p[1]), Re = par(RE,RL);
      return { fig:S.etageEC({type:'CC', R1v:R.f(p[0],'Ω'), R2v:R.f(p[1],'Ω'), REv:R.f(RE,'Ω'), RLv:R.f(RL,'Ω')}),
        q:'Collecteur commun : pont $R_1$ = '+R.f(p[0],'Ω')+', $R_2$ = '+R.f(p[1],'Ω')+', $R_E$ = '+R.f(RE,'Ω')+', charge $R_L$ = '+R.f(RL,'Ω')+' couplée par $C_2$, $β$ = '+b+'. En négligeant $r_e$ devant $R_E$ ∥ $R_L$, quelle est la résistance d’entrée $R_in$ ?', o:[
        [R.f(par(RB,(b+1)*Re),'Ω'),1,'Vue de la base, la résistance d’émetteur est multipliée par $β$ + 1 ; pour le signal, l’émetteur voit $R_E$ ∥ $R_L$ = '+R.f(Re,'Ω')+'. Le pont, $R_B$ = '+R.f(RB,'Ω')+', est en parallèle. $R_in$ dépend donc de la charge.'],
        [R.f(par(RB,(b+1)*RE),'Ω'),0,'On a oublié $R_L$ : couplée par $C_2$, elle est en parallèle sur $R_E$ pour le signal.'],
        [R.f((b+1)*Re,'Ω'),0,'On a oublié le pont : en alternatif, $R_1$ et $R_2$ sont en parallèle sur l’entrée.'],
        [R.f(par(RB,Re),'Ω'),0,'On a oublié le facteur $β$ + 1 : le courant de base est $β$ + 1 fois plus petit que celui de l’émetteur.']] };
    }}),
  fixe({ id:'5-19', t:'A', c:1, l:[L('sec-5-6-2','§ 5.6.2 Le quadripôle : expressions')],
    fig:S.etageEC({type:'CC', Rsv:'1 kΩ', REv:'1 kΩ'}),
    q:'Collecteur commun de l’exemple : $R_s$ = 1 kΩ, $R_B$ = 8,25 kΩ, $R_E$ = 1 kΩ, $β$ = 100, $r_e$ ≈ 20 Ω. Quelle est sa résistance de sortie $R_out$ ?',
    o:[['≈ 28 Ω',1,'Vue de l’émetteur : $R_E$ ∥ [$r_e$ + ($R_s$ ∥ $R_B$)/($β$ + 1)] = 1 kΩ ∥ (20 Ω + 892 Ω/101) ≈ 1 kΩ ∥ 28,8 Ω ≈ 28 Ω. La résistance de la source, vue à travers la base, est divisée par $β$ + 1.'],
       ['1 kΩ',0,'C’est $R_E$ seule : le transistor, en parallèle, présente une résistance bien plus faible.'],
       ['≈ 9 Ω',0,'On a oublié $r_e$ : la jonction base-émetteur ajoute sa propre résistance en série.'],
       ['≈ 892 Ω',0,'On a pris $R_s$ ∥ $R_B$ sans la diviser par $β$ + 1 : depuis l’émetteur, les résistances côté base paraissent $β$ + 1 fois plus petites.']] }),
  fixe({ id:'5-20', t:'A', l:[L('sec-5-6-2','§ 5.6.2 Le quadripôle : expressions'),L('c5-sec-methode','§ 5.3 La méthode commune')],
    q:'Pour le collecteur commun, $R_in$ dépend de $R_L$ et $R_out$ dépend de $R_s$. Quelle conséquence pour l’emploi de son quadripôle ($A_v0$, $R_in$, $R_out$) ?',
    o:[['L’étage n’est pas unilatéral : ses trois nombres ne valent que pour la source et la charge avec lesquelles ils ont été calculés. Dans une cascade, on calcule $R_in$ avec l’étage suivant comme charge et $R_out$ avec l’étage précédent comme source.',1,'Pour l’émetteur commun, l’entrée ne « voit » pas la sortie et les trois nombres suffisent. Pour le suiveur, la charge se reflète à l’entrée à travers le transistor.'],
       ['Aucune : $R_in$ et $R_out$ sont des propriétés de l’étage seul.',0,'C’est vrai d’un étage unilatéral comme l’émetteur commun, pas du suiveur.'],
       ['Le quadripôle est inutilisable : il faut toujours recalculer le circuit complet, transistor par transistor.',0,'Le quadripôle reste utile ; il suffit de calculer $R_in$ et $R_out$ dans les conditions réelles.'],
       ['Il faut ajouter un condensateur de liaison pour isoler l’entrée de la sortie.',0,'Un condensateur bloque le continu, pas l’interaction du signal entre la sortie et l’entrée à travers le transistor.']] }),

  /* ---------- 5.7 Base commune ---------- */
  fixe({ id:'5-21', t:'E', c:1, l:[L('sec-5-7-2','§ 5.7.2 Le quadripôle : expressions')],
    fig:S.etageBC({Rsv:'1 kΩ', REv:'1 kΩ', RCv:'2,2 kΩ', RLv:'1 kΩ'}),
    q:'Même transistor, même polarisation, même source ($R_s$ = 1 kΩ) et même charge ($R_L$ = 1 kΩ) : l’émetteur commun donne $v_o/v_s$ ≈ −21, la base commune ci-dessus seulement ≈ +0,65, alors que son gain à vide vaut +106. Pourquoi ?',
    o:[['Sa résistance d’entrée, $R_E$ ∥ $r_e$ ≈ 20 Ω, est très faible : le diviseur d’entrée, 20/(1 000 + 20), ne laisse arriver que 2 % du signal.',1,'La base commune ne convient pas à une source de forte résistance. Sa place est avec les sources de faible résistance et en haute fréquence.'],
       ['Parce que la base commune n’amplifie pas la tension.',0,'Son gain à vide est aussi grand que celui de l’émetteur commun, et positif : c’est l’entrée qui perd le signal.'],
       ['Parce que sa résistance de sortie est beaucoup plus grande que celle de l’émetteur commun.',0,'Les deux ont $R_out$ ≈ $R_C$ : le diviseur de sortie est le même.'],
       ['Parce que le signal est inversé deux fois.',0,'La base commune n’inverse pas ; et le signe n’explique pas un module 30 fois plus faible.']] }),
  tpl({ id:'5-22', t:'A', c:1, l:[L('sec-5-7-2','§ 5.7.2 Le quadripôle : expressions')],
    gen:function(R){
      var IC = R.pick([0.5,1,2,5])*1e-3, RE = R.pick([1000,2200,4700]), b = R.pick([100,150,200]), re = VT/IC;
      return { fig:S.etageBC({REv:R.f(RE,'Ω')}),
        q:'Étage en base commune : transistor de $β$ = '+b+' polarisé à $I_C$ = '+R.f(IC,'A')+', résistance d’émetteur $R_E$ = '+R.f(RE,'Ω')+' ($V_T$ = 25,85 mV, $α$ ≈ 1). Quelle est sa résistance d’entrée $R_in$ ?', o:[
        [R.f(par(RE,re),'Ω'),1,'Le signal entre par l’émetteur, qui présente $r_e$ = $V_T/I_E$ ≈ 1/$g_m$ = '+R.f(re,'Ω')+', en parallèle avec $R_E$ : $R_in$ ≈ $r_e$, très faible.'],
        [R.f(b*re,'Ω'),0,'C’est $r_π$, la résistance vue de la base ; vue de l’émetteur, elle est divisée par $β$ + 1.'],
        [R.f(RE,'Ω'),0,'On a oublié le transistor : l’émetteur absorbe le courant de signal à travers $r_e$, en parallèle sur $R_E$.'],
        [R.f(RE+re,'Ω'),0,'$R_E$ et $r_e$ ne sont pas en série : pour le signal, toutes deux vont de l’émetteur à la masse.']] };
    }}),
  fixe({ id:'5-23', t:'A', l:[L('c5-sec-cb','§ 5.7 Base commune')],
    q:'En base commune, le courant de sortie (collecteur) vaut $α$ ≈ 0,99 fois le courant d’entrée (émetteur). Cet étage amplifie-t-il la puissance ?',
    o:[['Oui : le gain en courant est voisin de 1, mais le gain en tension est grand (+106 à vide dans l’exemple) ; le gain en puissance, produit des deux, est donc grand.',1,'La base commune amplifie la tension seulement ; le produit tension × courant reste bien supérieur à 1.'],
       ['Non : un gain en courant inférieur à 1 interdit tout gain en puissance.',0,'Il suffit que le gain en tension compense : la puissance est le produit des deux.'],
       ['Oui, car $α$ est supérieur à 1.',0,'$α = β$/($β$ + 1) est toujours légèrement inférieur à 1.'],
       ['Non : la base commune n’est qu’un tampon, comme le suiveur.',0,'Le tampon est le collecteur commun ($A_v$ ≈ 1) ; la base commune, elle, amplifie la tension.']] }),
  fixe({ id:'5-24', t:'A', l:[L('sec-5-7-2','§ 5.7.2 Le quadripôle : expressions'),L('c5-sec-synthese','§ 5.8 Tableau de synthèse')],
    q:'Une antenne de résistance interne 50 Ω attaque un préamplificateur à haute fréquence. Quel montage d’entrée convient le mieux ?',
    o:[['La base commune : sa faible résistance d’entrée, de l’ordre de $r_e$, peut être adaptée aux 50 Ω par le choix de $R_E$, et elle n’a pas d’effet Miller sur $C_μ$.',1,'C’est la place de la base commune : sources de faible résistance et hautes fréquences.'],
       ['Le collecteur commun, pour sa grande résistance d’entrée.',0,'Une grande résistance d’entrée n’apporte rien avec une source de 50 Ω, et le suiveur ne donne aucun gain en tension.'],
       ['L’émetteur commun, puisqu’il a le plus grand gain.',0,'Son gain multiplie $C_μ$ par effet Miller : sa bande passante est la plus réduite des trois.'],
       ['N’importe lequel : avec une source de 50 Ω, la résistance d’entrée ne compte pas.',0,'Elle compte toujours ; ici, c’est surtout la tenue en fréquence qui départage les montages.']] }),

  /* ---------- 5.9 Cascade ---------- */
  fixe({ id:'5-25', t:'E', l:[L('c5-sec-cascade','§ 5.9 Plusieurs étages en cascade')],
    q:'L’étage émetteur commun de l’exemple ($A_v0$ = −106, $R_in$ = 1,6 kΩ, $R_out$ = 2,14 kΩ, source $R_s$ = 1 kΩ) doit attaquer une charge de 100 Ω. Seul, il donne $v_o/v_s$ ≈ −2,9. Que faut-il faire ?',
    o:[['Intercaler un collecteur commun : sa résistance d’entrée (≈ 4,7 kΩ avec la charge de 100 Ω) charge peu l’émetteur commun, et sa faible résistance de sortie attaque les 100 Ω. Le gain global passe à ≈ −37.',1,'0,618 × (−73) × 0,82 ≈ −37 : chaque étage fait ce qu’il sait faire, l’émetteur commun le gain, le suiveur l’adaptation.'],
       ['Augmenter $R_C$ pour augmenter $A_v0$.',0,'$R_out$ ≈ $R_C$ augmente aussi : le diviseur de sortie empire et le gain global ne progresse presque pas.'],
       ['Supprimer $C_2$ pour brancher la charge directement au collecteur.',0,'Les 100 Ω seraient alors aussi en parallèle en continu : le point $Q$ serait déplacé, et le diviseur de sortie resterait le même pour le signal.'],
       ['Intercaler une base commune.',0,'Sa résistance d’entrée de quelques dizaines d’ohms chargerait l’émetteur commun, et sa résistance de sortie, ≈ $R_C$, reste grande devant 100 Ω.']] }),
  tpl({ id:'5-26', t:'E', c:1, l:[L('c5-sec-cascade','§ 5.9 Plusieurs étages en cascade')],
    gen:function(R){
      var Rs = R.pick([600,1000]), A1 = R.pick([-50,-100,-150]), Ri1 = R.pick([1600,2200,4700]), Ro1 = R.pick([2200,4700]),
          A2 = R.pick([0.97,0.98,0.99]), RL = R.pick([100,470,1000]), Ri2 = R.pick({100:[4700,10000],470:[10000,22000],1000:[22000,47000]}[RL]),
          Ro2 = R.pick(Ro1 === 2200 ? [30,40] : [50,60]);
      var k1 = Ri1/(Rs+Ri1), k2 = Ri2/(Ro1+Ri2), k3 = RL/(Ro2+RL);
      return { fig:S.cascade({Rsv:R.f(Rs,'Ω'), RLv:R.f(RL,'Ω'),
          p1:['A_v01 = '+nb(A1),'R_in1 = '+R.f(Ri1,'Ω'),'R_out1 = '+R.f(Ro1,'Ω')], p2:['A_v02 = '+nb(A2),'R_in2 = '+R.f(Ri2,'Ω'),'R_out2 = '+R.f(Ro2,'Ω')]}),
        q:'Deux étages en cascade : un émetteur commun ($A_v01$ = '+nb(A1)+', $R_in1$ = '+R.f(Ri1,'Ω')+', $R_out1$ = '+R.f(Ro1,'Ω')+') suivi d’un collecteur commun ($A_v02$ = '+nb(A2)+', $R_in2$ = '+R.f(Ri2,'Ω')+' calculée avec sa charge, $R_out2$ = '+R.f(Ro2,'Ω')+'). Source $R_s$ = '+R.f(Rs,'Ω')+', charge $R_L$ = '+R.f(RL,'Ω')+'. Que vaut le gain global $v_o/v_s$ ?', o:[
        [nb(k1*A1*k2*A2*k3),1,'Trois diviseurs et deux gains à vide : $R_in1$/($R_s + R_in1$) × $A_v01$ × $R_in2$/($R_out1 + R_in2$) × $A_v02$ × $R_L$/($R_out2 + R_L$) = '+nb(k1)+' × ('+nb(A1)+') × '+nb(k2)+' × '+nb(A2)+' × '+nb(k3)+'.'],
        [nb(A1*A2),0,'C’est le produit des gains à vide : on a ignoré la source, la charge et l’effet de chaque étage sur le précédent.'],
        [nb(k1*A1*A2*k3),0,'On a oublié le diviseur entre les étages : la sortie du premier ($R_out1$) débite dans l’entrée du second ($R_in2$).'],
        [nb(A1*k2*A2),0,'Seul le diviseur entre les étages est compté : il manque ceux de la source et de la charge.']] };
    }}),

  /* ---------- 5.10 Hautes fréquences ---------- */
  tpl({ id:'5-27', t:'E', c:1, l:[L('sec-5-10-1','§ 5.10.1 Le modèle de Giacoletto')],
    gen:function(R){
      var Cp = R.pick([10,15,20,25])*1e-12, Cm = R.pick([1,2,3])*1e-12, A = R.pick([10,34,50,100]);
      return { fig:S.pi({cap:true}),
        q:'Dans un étage émetteur commun, le gain entre base et collecteur vaut $A_v$ = −'+A+'. Le transistor présente $C_π$ = '+R.f(Cp,'F')+' et $C_μ$ = '+R.f(Cm,'F')+'. Quelle capacité d’entrée $C_in$ la source voit-elle ?', o:[
        [R.f(Cp+Cm*(1+A),'F'),1,'$C_μ$ relie la base au collecteur, où la tension vaut $A_v$ fois celle de la base : elle porte (1 + |$A_v$|) $v_be$ et paraît multipliée par 1 + |$A_v$| (effet Miller). Elle s’ajoute à $C_π$.'],
        [R.f(Cp+Cm,'F'),0,'On a oublié l’effet Miller : la tension aux bornes de $C_μ$ n’est pas $v_be$, mais (1 + |$A_v$|) $v_be$.'],
        [R.f(Cp*(1+A),'F'),0,'C’est $C_μ$, entre base et collecteur, qui est multipliée ; $C_π$ est entre base et émetteur, à la masse.'],
        [R.f(Cm*(1+A),'F'),0,'On a oublié $C_π$, qui est elle aussi branchée sur l’entrée.']] };
    }}),
  fixe({ id:'5-28', t:'A', l:[L('sec-5-10-2','§ 5.10.2 Un exemple chiffré')],
    q:'Le transistor de l’exemple a une fréquence de transition $f_T$ = 300 MHz, mais l’étage émetteur commun (gain en charge 33,9, $C_π$ ≈ 24 pF, $C_μ$ = 2 pF, $R_s$ ∥ $R_in$ ≈ 618 Ω) coupe vers $f_H$ ≈ 2,7 MHz. D’où vient cet écart d’un facteur 100 ?',
    o:[['De l’effet Miller : $C_μ$ ramenée à l’entrée vaut 2 pF × (1 + 33,9) ≈ 70 pF ; avec $C_π$, la source voit ≈ 94 pF à travers 618 Ω, d’où $f_H$ ≈ 1/(2π × 618 Ω × 94 pF) ≈ 2,7 MHz.',1,'$f_T$ est une propriété du transistor seul ; $f_H$ dépend du montage. Le collecteur commun et la base commune, sans effet Miller sur $C_μ$, sont beaucoup plus rapides.'],
       ['Des condensateurs de liaison et de découplage.',0,'Ils fixent la coupure basse $f_L$ ; aux hautes fréquences, ce sont des courts-circuits.'],
       ['De $C_π$ seule, la plus grande des deux capacités.',0,'Avec 24 pF et 618 Ω, la coupure serait vers 10 MHz : c’est $C_μ$, multipliée par le gain, qui domine.'],
       ['De $f_T$ divisée par le gain : 300 MHz/33,9.',0,'Ce calcul donne 8,9 MHz, pas 2,7 MHz : la coupure vient du circuit d’entrée, où $C_μ$ multipliée par le gain se charge à travers la résistance de la source.']] }),
  fixe({ id:'5-29', t:'A', l:[L('sec-5-10-2','§ 5.10.2 Un exemple chiffré'),L('c5-sec-routcb','§ 5.7.3 La résistance de sortie ≃ (<i>β</i> + 1) <i>r</i><sub>o</sub>')],
    q:'Pourquoi le cascode (émetteur commun surmonté d’une base commune) monte-t-il beaucoup plus haut en fréquence qu’un émetteur commun seul ?',
    o:[['Le transistor du bas a pour charge l’émetteur de la base commune, de l’ordre de $r_e$ : son gain tombe vers −1 et $C_μ$ n’est plus multipliée que par 2. Le gain en tension est fourni par la base commune, qui n’a pas d’effet Miller.',1,'Le même étage en base commune apporte aussi une résistance de sortie ≈ ($β$ + 1)$r_o$ : deux avantages pour un seul transistor ajouté.'],
       ['Parce que deux transistors empilés divisent les capacités par deux.',0,'Les capacités ne sont pas mises en série ; c’est le gain du transistor du bas, donc l’effet Miller, qui est réduit.'],
       ['Parce que son gain global est voisin de 1.',0,'Le gain global reste celui d’un émetteur commun ; seul le gain du transistor du bas est réduit.'],
       ['Parce que la base commune a une résistance d’entrée élevée.',0,'C’est l’inverse : sa résistance d’entrée, ≈ $r_e$, est très faible, et c’est justement ce qui réduit le gain du transistor du bas.']] })
  ];

  EA1.banque(5, {
    titre:'Les trois montages amplificateurs de base',
    idee:'Trois bornes, deux ports : une borne est commune, d’où trois montages. L’émetteur commun amplifie la puissance, le collecteur commun le courant, la base commune la tension. Une seule méthode : superposition, circuit alternatif, quadripôle. Un étage devient trois nombres, <span class="qf"><i>A</i><sub>v0</sub></span>, <span class="qf"><i>R</i><sub>in</sub></span> et <span class="qf"><i>R</i><sub>out</sub></span>, et le gain à vide n’est jamais celui que l’on obtient.',
    minutes:25, tirage:10, items:items });
})();
