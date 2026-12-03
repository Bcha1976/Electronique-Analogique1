/* Banque de questions EA1, chapitre 0 : L’ingénierie d’abord.
 * Questions de concepts seulement (pas de calcul). Format : voir assets/eval.js et assets/bank/ch1.js. */
(function(){
  function M(s){ return String(s).replace(/\$([^$]+)\$/g, function(_, t){
    t = t.replace(/(δ?[A-Za-z])(?:_([A-Za-z0-9]+))?/g, function(_, a, b){ return '<i>'+a+'</i>'+(b?'<sub>'+b+'</sub>':''); });
    return '<span class="qf">'+t+'</span>'; }); }
  function O(o){ return o.map(function(c){ return { tx:M(c[0]), ok:c[1], x:M(c[2]||'') }; }); }
  function fixe(it){ it.q = M(it.q); it.o = O(it.o); return it; }
  function L(h, s){ return { h:'ch0.html#'+h, s:s }; }
  var CH = 'question, modèle et validité, régime, abstraction, outil, calcul, vérification';

  var items = [

  /* ---------- 0.1–0.2 Le métier ---------- */
  fixe({ id:'0-01', t:'E', l:[L('c0-sec-ecart','§ 0.2 L’écart entre les cours et la pratique')],
    q:'Selon le cours, qu’est-ce qu’apprendre l’ingénierie ?',
    o:[['Reconnaître un problème, trouver ce qui manque, combler l’écart, et vérifier le résultat.',1,'C’est la phrase que le cours demande de retenir ; elle revient dans chaque chapitre.'],
       ['Mémoriser la plus grande boîte à outils possible.',0,'Tentant, car un cours se présente souvent comme une liste d’outils. Le cours dit précisément le contraire : apprendre l’ingénierie, ce n’est pas mémoriser une boîte à outils.'],
       ['Savoir refaire tous les exercices du programme.',0,'Les exercices entraînent, mais les problèmes réels arrivent « sans numéro de chapitre » : refaire des exercices connus ne suffit pas.'],
       ['Choisir une fois pour toutes entre les rôles d’inventeur, de chercheur et de technicien.',0,'Ces trois rôles sont des facettes d’un même acte ; selon le problème, on passe de l’un à l’autre.']] }),
  fixe({ id:'0-02', t:'E', l:[L('c0-sec-metier','§ 0.1 Le métier de l’ingénieur')],
    q:'Une ingénieure passe sa semaine à mesurer, dépanner et remettre en marche une ligne de production. Quel rôle du métier exerce-t-elle surtout ?',
    o:[['Le technicien : faire fonctionner les systèmes réels, mesurer, réparer, maintenir en marche.',1,'Le cours décrit trois rôles : l’inventeur (une solution nouvelle à un besoin), le chercheur (étendre le connu, construire des modèles), le technicien (faire fonctionner le réel).'],
       ['L’inventeur.',0,'L’inventeur répond à un besoin par une solution nouvelle (brevet, prototype). Remettre en marche un système existant n’est pas inventer.'],
       ['Le chercheur.',0,'Le chercheur étend ce qui est connu et construit des modèles ; ici, on fait fonctionner un système existant.'],
       ['Aucun : ce travail n’est pas de l’ingénierie.',0,'Piège fréquent : croire que le « vrai » ingénieur ne fait que concevoir. Rencontrer un problème, le comprendre et produire quelque chose d’utile, c’est l’acte commun aux trois rôles.']] }),
  fixe({ id:'0-03', t:'A', l:[L('c0-sec-metier','§ 0.1 Le métier de l’ingénieur')],
    q:'Un étudiant dépose un brevet et construit un prototype qui marche. Le cours dit qu’il a joué l’inventeur. Que reste-t-il, selon le cours, pour que le produit existe ?',
    o:[['L’industrialisation, qui est un autre métier : à l’inventeur, un brevet et un prototype suffisent.',1,'Le cours sépare l’acte d’inventer de celui de produire en série.'],
       ['Rien : un prototype qui marche est un produit.',0,'Tentant, car « ça marche ». Mais passer d’un prototype à une production est un travail à part entière.'],
       ['Une publication scientifique.',0,'C’est la sortie du rôle de chercheur, pas une condition pour qu’un produit existe.'],
       ['Un cours spécialisé sur le composant utilisé.',0,'Sans rapport : le cours insiste au contraire sur l’apprentissage autonome.']] }),
  fixe({ id:'0-04', t:'E', l:[L('c0-sec-ecart','§ 0.2 L’écart entre les cours et la pratique')],
    q:'Un circuit à réparer contient un composant que vous n’avez jamais vu. Quelle réponse est la plus utile ?',
    o:[['Procéder par étapes : que fait-il, que sais-je déjà qui s’applique, quel modèle en tirer, que reste-t-il à apprendre et où, comment vérifier que j’ai compris.',1,'C’est la démarche du § 0.2 : apprendre un composant nouveau (fiche technique, livre, simulation, mesure, collègue…), puis vérifier qu’on l’a compris.'],
       ['« Ce n’était pas au programme. »',0,'Le cours cite cette phrase comme exemple de réponse inutile : la technologie change sans cesse.'],
       ['Le remplacer par un composant connu qui lui ressemble.',0,'Tentant pour aller vite ; mais sans savoir ce qu’il fait, rien ne dit que l’autre composant convient.'],
       ['Attendre qu’un cours spécialisé le traite.',0,'Après le diplôme, il n’y a pas de cours pour chaque composant nouveau.']] }),
  fixe({ id:'0-05', t:'A', l:[L('c0-sec-ecart','§ 0.2 L’écart entre les cours et la pratique')],
    q:'Pourquoi le cours dit-il que les problèmes réels arrivent « sans numéro de chapitre » ?',
    o:[['Parce que rien n’indique quel outil s’applique : il faut d’abord reconnaître le problème, avant de choisir la méthode.',1,'Dans un cours, le chapitre en cours suggère la méthode. Dans la pratique, ce repère disparaît ; c’est la chaîne de raisonnement qui le remplace.'],
       ['Parce que les problèmes réels sont toujours plus difficiles que les exercices.',0,'La difficulté n’est pas la question : un problème simple sans étiquette demande aussi de reconnaître de quoi il s’agit.'],
       ['Parce que les fondamentaux ne servent plus après le diplôme.',0,'Le cours dit l’inverse : les fondamentaux forment un langage commun dont aucun ingénieur ne peut se passer.'],
       ['Parce que les composants réels ne suivent pas les modèles.',0,'Les modèles restent valables dans leur domaine ; le sujet ici est l’absence d’étiquette, pas l’échec des modèles.']] }),

  /* ---------- 0.3 Pourquoi l’analogique ---------- */
  fixe({ id:'0-06', t:'E', l:[L('sec-0-3','§ 0.3 Pourquoi l’analogique compte encore')],
    q:'Le numérique est partout. Pourquoi l’électronique analogique reste-t-elle indispensable ?',
    o:[['Parce que le monde physique est analogique : capteurs, microphones, antennes et alimentations produisent des grandeurs qui varient de façon continue, traitées avant le moindre calcul numérique.',1,'Sans la partie analogique, la partie numérique n’a rien à traiter.'],
       ['Elle ne l’est plus : le numérique l’a rendue obsolète, on l’étudie pour l’histoire.',0,'Idée répandue, mais fausse. Le cours utilise la radio pour ses fonctions, pas pour son histoire.'],
       ['Parce que les circuits analogiques sont plus simples à concevoir que les circuits numériques.',0,'Le cours ne dit pas cela ; il dit même que la conception ressemble souvent à un art.'],
       ['Uniquement pour les applications audio.',0,'L’audio n’est qu’un exemple. Toute chaîne qui reçoit ou produit un signal physique a une partie analogique.']] }),
  fixe({ id:'0-07', t:'E', l:[L('sec-0-3','§ 0.3 Pourquoi l’analogique compte encore')],
    q:'Dans un récepteur radio, entre l’antenne et le convertisseur numérique, quelles fonctions trouve-t-on ?',
    o:[['Amplifier, filtrer, osciller, redresser, détecter, interfacer : toutes analogiques.',1,'Le cours utilise la radio comme carte des fonctions analogiques : tout ce qui précède le traitement numérique est analogique.'],
       ['Aucune : l’antenne est reliée directement au processeur.',0,'Le signal d’antenne est trop faible et trop mélangé pour être numérisé tel quel ; il faut l’amplifier et le filtrer d’abord.'],
       ['Seulement un convertisseur analogique-numérique.',0,'Le convertisseur est la frontière, pas toute la chaîne : avant lui, il faut un signal amplifié et filtré.'],
       ['Des fonctions logiques : portes, bascules, compteurs.',0,'Ce sont des fonctions numériques, qui viennent après la conversion.']] }),
  fixe({ id:'0-08', t:'A', l:[L('sec-0-3','§ 0.3 Pourquoi l’analogique compte encore')],
    q:'Le cours prend l’exemple d’un récepteur radio. Dans quel but ?',
    o:[['Pour ses fonctions : la chaîne radio montre, en un seul système, les fonctions analogiques étudiées ensuite.',1,'Le cours le dit : « nous l’utilisons ici pour ses fonctions, pas pour son histoire ».'],
       ['Pour son histoire : la radio est l’origine de l’électronique.',0,'Tentant, car la radio est ancienne ; mais le cours l’écarte explicitement.'],
       ['Parce que le cours forme des techniciens radio.',0,'La radio sert de carte ; le cours vise les fondamentaux de tout circuit analogique.'],
       ['Parce que la radio est le seul système qui contienne encore de l’analogique.',0,'Capteurs, alimentations, canaux de communication : l’analogique est partout où un signal physique entre ou sort.']] }),

  /* ---------- 0.4 Analyse et conception ---------- */
  fixe({ id:'0-09', t:'E', l:[L('c0-sec-faces','§ 0.4 Analyse et conception')],
    q:'Que vous apprend l’analyse d’un circuit ?',
    o:[['Ce que fait un circuit connu ; elle ne dit jamais quel circuit construire.',1,'L’analyse part d’un circuit et prédit son comportement. Choisir un circuit parmi plusieurs solutions valables, c’est la conception : un jugement sous contraintes.'],
       ['Quel circuit il faut construire pour obtenir un comportement voulu.',0,'Idée fausse fréquente : « l’analyse dit quel circuit construire ». C’est la définition de la conception ; l’analyse la prépare sans la remplacer.'],
       ['Rien d’utile : seule la conception compte en pratique.',0,'Le cours dit l’inverse : juger sans modèles revient à deviner. C’est pourquoi l’analyse vient en premier.'],
       ['La même chose que la conception, avec d’autres outils.',0,'Les deux démarches vont en sens contraire : d’un circuit vers son comportement, d’un comportement voulu vers un circuit.']] }),
  fixe({ id:'0-10', t:'E', l:[L('c0-sec-faces','§ 0.4 Analyse et conception')],
    q:'On cherche un circuit qui allume une LED quand la température dépasse 40 °C. Trois schémas différents conviennent. De quelle face du métier relève le choix entre eux ?',
    o:[['De la conception : choisir parmi plusieurs solutions valables est un jugement sous contraintes (coût, encombrement, fiabilité…).',1,'L’analyse dira ce que fait chacun des trois schémas ; elle ne dira pas lequel construire.'],
       ['De l’analyse : il suffit de calculer les trois schémas pour savoir lequel prendre.',0,'Tentant : le calcul semble trancher. Mais les trois fonctionnent ; le choix dépend de contraintes que le calcul ne classe pas seul.'],
       ['D’aucune des deux : c’est une question de goût.',0,'Le jugement de l’ingénieur s’appuie sur des contraintes et des modèles, pas sur le goût.'],
       ['Du rôle de chercheur.',0,'Le chercheur étend le connu ; ici on choisit parmi des solutions connues.']] }),
  fixe({ id:'0-11', t:'A', l:[L('c0-sec-faces','§ 0.4 Analyse et conception')],
    q:'Pourquoi ce cours entraîne-t-il l’analyse avant la conception ?',
    o:[['Parce que juger sans modèles revient à deviner : la conception s’appuie sur la capacité à prédire ce que fera un circuit.',1,'Les séances de cours font de l’analyse ; la conception appartient aux travaux pratiques et aux projets.'],
       ['Parce que la conception n’est pas une compétence d’ingénieur.',0,'Elle l’est pleinement ; c’est même la part du métier qui ressemble à un art.'],
       ['Parce que l’analyse est plus facile.',0,'La raison n’est pas la difficulté, mais la dépendance : la conception a besoin de l’analyse.'],
       ['Parce que la conception se fait uniquement par simulation.',0,'Fiches techniques, simulation, routage, mesure, essais et erreurs : la simulation n’est qu’un outil parmi d’autres.']] }),

  /* ---------- 0.5 La chaîne de raisonnement ---------- */
  fixe({ id:'0-12', t:'E', l:[L('c0-sec-chaine','§ 0.5 La chaîne de raisonnement')],
    q:'Devant un circuit que vous n’avez jamais vu, par quoi le cours demande-t-il de commencer ?',
    o:[['Décider ce qu’il faut savoir, et avec quelle précision : c’est l’étape « question ».',1,'Sans la question, on ne sait ni quel modèle choisir ni quand arrêter le calcul.'],
       ['Écrire tout de suite les lois de Kirchhoff et calculer.',0,'C’est le réflexe le plus fréquent, et le cours le refuse : « ne pas commencer par calculer ». Le calcul n’est que la sixième étape sur sept.'],
       ['Chercher la formule du cours qui ressemble le plus au circuit.',0,'Les problèmes réels arrivent sans numéro de chapitre ; une formule recopiée ne dit pas si elle s’applique.'],
       ['Lancer une simulation complète pour voir ce qui se passe.',0,'La simulation est un outil (cinquième étape). Avant, il faut savoir quelle grandeur on veut.']] }),
  fixe({ id:'0-13', t:'E', l:[L('c0-sec-chaine','§ 0.5 La chaîne de raisonnement')],
    q:'Dans quel ordre le cours enchaîne-t-il les sept étapes du raisonnement ?',
    o:[['Question, modèle et validité, régime, abstraction, outil, calcul, vérification.',1,'Le calcul arrive en sixième position : « seulement maintenant ».'],
       ['Calcul, vérification, question, modèle et validité, régime, abstraction, outil.',0,'C’est l’ordre du réflexe « calculer d’abord », que le cours refuse.'],
       ['Question, outil, calcul, modèle et validité, régime, abstraction, vérification.',0,'Choisir l’outil avant le modèle et le régime, c’est choisir une méthode sans savoir si elle s’applique.'],
       ['Modèle et validité, calcul, question, régime, outil, abstraction, vérification.',0,'Sans la question en tête, on ne sait pas quel modèle est assez précis.']] }),
  fixe({ id:'0-14', t:'E', l:[L('c0-sec-chaine','§ 0.5 La chaîne de raisonnement')],
    q:'Dans la chaîne de raisonnement, que demande l’étape « régime » ?',
    o:[['Dans quel régime travaille le circuit : continu, petit signal, grand signal, transitoire, permanent ?',1,'Le régime dit quel comportement on étudie ; il guide ensuite le choix de l’outil.'],
       ['Quelle loi ou quelle méthode utiliser : Kirchhoff, phaseurs, Laplace ?',0,'C’est l’étape « outil », qui vient après le régime et l’abstraction.'],
       ['Peut-on remplacer un bloc par une boîte noire ?',0,'C’est l’étape « abstraction » (Thévenin, quadripôle, rétroaction).'],
       ['Le résultat est-il plausible ?',0,'C’est la dernière étape, la vérification.']] }),
  fixe({ id:'0-15', t:'A', l:[L('c0-sec-chaine','§ 0.5 La chaîne de raisonnement')],
    q:'Dans la chaîne de raisonnement, que demande l’étape « abstraction » ?',
    o:[['Peut-on remplacer un bloc par une boîte noire : un modèle de Thévenin, un quadripôle, une boucle de rétroaction ?',1,'L’abstraction simplifie le problème avant de choisir l’outil de calcul.'],
       ['Peut-on négliger tous les composants difficiles ?',0,'Abstraire, ce n’est pas négliger : la boîte noire garde le comportement utile du bloc.'],
       ['Quelle représentation du composant, et dans quel domaine est-elle valable ?',0,'C’est l’étape « modèle et validité », la deuxième.'],
       ['Quelle précision faut-il ?',0,'Cela appartient à la première étape, la question.']] }),
  fixe({ id:'0-16', t:'E', l:[L('c0-sec-chaine','§ 0.5 La chaîne de raisonnement')],
    q:'Le calcul est fini, mais le résultat n’est pas plausible (par exemple un courant de 300 A dans un petit montage). Où la chaîne vous renvoie-t-elle ?',
    o:[['Au choix du modèle (étape 2) : la vérification peut montrer qu’une hypothèse du modèle n’est pas respectée.',1,'La chaîne n’est pas une ligne droite : si le résultat n’est pas plausible, on revient au modèle et à son domaine de validité.'],
       ['Nulle part : on garde le résultat, puisque le calcul est juste.',0,'Un calcul sans erreur d’algèbre peut reposer sur un modèle hors de son domaine.'],
       ['Au calcul seulement : il y a forcément une faute de signe.',0,'Tentant, et parfois vrai ; mais le cours fait revenir au modèle, car c’est souvent l’hypothèse qui est fausse.'],
       ['À la question : il faut changer de question.',0,'La question reste la même ; c’est la représentation choisie qu’il faut revoir.']] }),
  fixe({ id:'0-17', t:'E', l:[L('c0-sec-chaine','§ 0.5 La chaîne de raisonnement')],
    q:'Plusieurs modèles décrivent le même composant. Lequel choisir ?',
    o:[['Le modèle valide le plus simple qui donne la précision demandée, puis vérifier ses hypothèses.',1,'Un modèle n’est pas le circuit : c’est une représentation choisie dans un but précis.'],
       ['Toujours le plus précis, pour être sûr.',0,'Le plus précis coûte du temps et cache souvent l’essentiel. La précision se choisit selon la question.'],
       ['Celui du chapitre en cours, puisque c’est lui qui est au programme.',0,'Le modèle dépend de la question, pas du chapitre.'],
       ['Il n’y a qu’un seul bon modèle par composant.',0,'Un même circuit peut être vu à travers plusieurs modèles, du plus grossier au plus fin.']] }),

  /* ---------- 0.6 Pourquoi l’analogique entraîne ---------- */
  fixe({ id:'0-18', t:'A', l:[L('sec-0-6','§ 0.6 Un bon terrain d’entraînement')],
    q:'Pourquoi l’analogique est-il, selon le cours, un bon terrain pour former le jugement de l’ingénieur ?',
    o:[['Parce qu’un même circuit peut être vu à travers plusieurs modèles : on apprend à décider quoi calculer, quoi négliger, et si un résultat a un sens physique.',1,'Cette habitude se transfère à tous les domaines de l’ingénierie.'],
       ['Parce que les circuits analogiques n’ont qu’une seule solution exacte.',0,'C’est justement la pluralité des modèles qui entraîne le jugement.'],
       ['Parce qu’on y calcule plus que dans les autres domaines.',0,'L’entraînement porte sur le choix de ce qu’il faut calculer, pas sur la quantité de calcul.'],
       ['Parce que l’analogique ne sert que de préparation au numérique.',0,'Le cours le présente comme un domaine à part entière ; l’entraînement est un bénéfice en plus.']] })
  ];

  EA1.banque(0, {
    titre:'L’ingénierie d’abord',
    idee:'Quel est le métier d’un ingénieur, et pourquoi l’analogique ? L’ingénierie est un acte : reconnaître un problème, trouver ce qui manque, combler l’écart, vérifier. Le monde physique est analogique, et la radio en donne la carte des fonctions. L’analyse dit ce que fait un circuit, jamais lequel construire. Règle du cours : ne pas commencer par calculer, mais suivre la chaîne '+CH+'.',
    minutes:10, tirage:6, items:items });
})();
