/* Banque de questions EA1, chapitre 0. Format : voir assets/eval.js (en-tête). */
EA1.banque(0, {
 "titre": "L’ingénierie d’abord",
 "idee": "Quel est le métier d’un ingénieur, et pourquoi l’analogique ? Ce chapitre de contexte pose une règle pour tout le cours : ne pas commencer par calculer. Devant un circuit, on suit une chaîne : question, modèle et validité, régime, abstraction, outil, calcul, vérification. L’analyse vient avant la conception, parce que juger sans modèle revient à deviner.",
 "minutes": 10,
 "tirage": 6,
 "items": [
  {
   "id": "q0-1",
   "t": "E",
   "q": "Devant un circuit que vous n’avez jamais vu, quelle est la première étape demandée par le cours ?",
   "o": [
    {
     "tx": "Décider ce qu’il faut savoir, et avec quelle précision : c’est l’étape « question ».",
     "ok": 1,
     "x": "La chaîne du cours commence par la question. Sans elle, on ne sait ni quel modèle choisir ni quand s’arrêter de calculer."
    },
    {
     "tx": "Écrire tout de suite les lois de Kirchhoff et calculer.",
     "ok": 0,
     "x": "C’est le réflexe le plus fréquent, et le cours le refuse : « ne pas commencer par calculer ». Le calcul n’est que la sixième étape sur sept."
    },
    {
     "tx": "Chercher dans le cours la formule qui ressemble le plus au circuit.",
     "ok": 0,
     "x": "Les problèmes réels arrivent « sans numéro de chapitre ». Une formule recopiée sans savoir ce qu’on cherche ne dit pas si elle s’applique."
    },
    {
     "tx": "Lancer une simulation complète pour voir ce qui se passe.",
     "ok": 0,
     "x": "La simulation est un outil (cinquième étape). Avant de l’utiliser, il faut savoir quelle grandeur on veut, et avec quelle précision."
    }
   ],
   "l": [
    {
     "h": "ch0.html#c0-sec-chaine",
     "s": "§ 0.5 La chaîne de raisonnement"
    },
    {
     "h": "ch0.html#c0-fig-chaine",
     "s": "Figure 0.2"
    }
   ]
  },
  {
   "id": "q0-2",
   "t": "E",
   "q": "Que vous apprend l’analyse d’un circuit ?",
   "o": [
    {
     "tx": "Ce que fait un circuit connu ; elle ne dit jamais quel circuit construire.",
     "ok": 1,
     "x": "L’analyse part d’un circuit et prédit son comportement. Choisir un circuit parmi plusieurs solutions valables, c’est la conception : une affaire de jugement sous contraintes."
    },
    {
     "tx": "Quel circuit il faut construire pour obtenir un comportement voulu.",
     "ok": 0,
     "x": "C’est la définition de la conception, l’autre face du métier. L’analyse la prépare, mais ne la remplace pas."
    },
    {
     "tx": "Rien d’utile : seule la conception compte en pratique.",
     "ok": 0,
     "x": "Le cours dit l’inverse : sans modèles, juger revient à deviner. C’est pourquoi l’analyse vient en premier."
    },
    {
     "tx": "La même chose que la conception, avec d’autres outils.",
     "ok": 0,
     "x": "Les deux démarches vont en sens contraire : d’un circuit vers son comportement (analyse), d’un comportement voulu vers un circuit (conception)."
    }
   ],
   "l": [
    {
     "h": "ch0.html#c0-sec-faces",
     "s": "§ 0.4 Analyse et conception"
    }
   ]
  },
  {
   "id": "q0-3",
   "t": "E",
   "q": "Le numérique est partout. Pourquoi l’électronique analogique reste-t-elle indispensable ?",
   "o": [
    {
     "tx": "Parce que le monde physique est analogique : capteurs, antennes et alimentations produisent des grandeurs continues, traitées avant le moindre calcul numérique.",
     "ok": 1,
     "x": "Sur la chaîne radio de la figure 0.1, amplifier, filtrer, osciller, redresser, détecter et interfacer se font tous avant le traitement numérique. Sans cette partie, le numérique n’a rien à traiter."
    },
    {
     "tx": "Elle ne l’est plus : le numérique l’a rendue obsolète, on l’étudie pour l’histoire.",
     "ok": 0,
     "x": "C’est une idée répandue, mais fausse. Le cours utilise la radio pour ses fonctions, pas pour son histoire."
    },
    {
     "tx": "Parce que les circuits analogiques sont plus simples à concevoir que les circuits numériques.",
     "ok": 0,
     "x": "Le cours ne dit pas cela. Il dit même que la conception analogique ressemble souvent à un art."
    },
    {
     "tx": "Uniquement pour les applications audio.",
     "ok": 0,
     "x": "L’audio n’est qu’un exemple. Toute chaîne qui reçoit ou produit un signal physique a une partie analogique."
    }
   ],
   "l": [
    {
     "h": "ch0.html#sec-0-3",
     "s": "§ 0.3 Pourquoi l’analogique compte encore"
    },
    {
     "h": "ch0.html#c0-fig-radio",
     "s": "Figure 0.1"
    }
   ]
  },
  {
   "id": "q0-4",
   "t": "E",
   "q": "Selon le cours, qu’est-ce qu’apprendre l’ingénierie ?",
   "o": [
    {
     "tx": "Reconnaître un problème, trouver ce qui manque, combler l’écart et vérifier le résultat.",
     "ok": 1,
     "x": "C’est la phrase que le cours demande de retenir ; elle revient dans chaque chapitre."
    },
    {
     "tx": "Mémoriser la plus grande boîte à outils possible.",
     "ok": 0,
     "x": "Le cours dit précisément le contraire : apprendre l’ingénierie, ce n’est pas mémoriser une boîte à outils."
    },
    {
     "tx": "Savoir refaire tous les exercices du programme.",
     "ok": 0,
     "x": "Les problèmes réels arrivent sans numéro de chapitre ; refaire des exercices connus ne suffit pas."
    },
    {
     "tx": "Choisir entre les rôles d’inventeur, de chercheur et de technicien.",
     "ok": 0,
     "x": "Ces trois rôles sont des facettes d’un même acte ; selon le problème, on passe de l’un à l’autre."
    }
   ],
   "l": [
    {
     "h": "ch0.html#c0-sec-ecart",
     "s": "§ 0.2 L’écart entre les cours et la pratique"
    },
    {
     "h": "ch0.html#c0-sec-metier",
     "s": "§ 0.1"
    }
   ]
  },
  {
   "id": "q0-5",
   "t": "A",
   "q": "Un circuit contient un composant que vous ne connaissez pas. Quelle réponse est la plus utile ?",
   "o": [
    {
     "tx": "Procéder par étapes : que fait-il, que sais-je déjà, quel modèle en tirer, que reste-t-il à apprendre et où, comment vérifier que j’ai compris.",
     "ok": 1,
     "x": "C’est la démarche du § 0.2 : apprendre un composant nouveau, puis vérifier qu’on l’a compris."
    },
    {
     "tx": "« Ce n’était pas au programme. »",
     "ok": 0,
     "x": "Le cours cite cette phrase comme exemple de réponse inutile : la technologie change sans cesse."
    },
    {
     "tx": "Le remplacer par un composant connu qui lui ressemble.",
     "ok": 0,
     "x": "Sans savoir ce qu’il fait, rien ne dit que l’autre composant convient."
    },
    {
     "tx": "Attendre qu’un cours spécialisé le traite.",
     "ok": 0,
     "x": "Après le diplôme, il n’y aura pas de cours pour chaque composant nouveau. Fiche technique, livre, simulation, mesure, collègue : à vous de chercher."
    }
   ],
   "l": [
    {
     "h": "ch0.html#c0-sec-ecart",
     "s": "§ 0.2 L’écart entre les cours et la pratique"
    }
   ]
  },
  {
   "id": "q0-6",
   "t": "E",
   "q": "Plusieurs modèles décrivent le même composant. Lequel choisir ?",
   "o": [
    {
     "tx": "Le modèle valide le plus simple qui donne la précision demandée, puis vérifier ses hypothèses.",
     "ok": 1,
     "x": "Un modèle n’est pas le circuit : c’est une représentation choisie dans un but précis. Ses hypothèses doivent être connues avant de faire confiance à sa réponse."
    },
    {
     "tx": "Toujours le plus précis, pour être sûr.",
     "ok": 0,
     "x": "Le plus précis coûte du temps et cache souvent l’essentiel. La précision se choisit selon la question."
    },
    {
     "tx": "Celui du chapitre en cours, puisque c’est lui qui est au programme.",
     "ok": 0,
     "x": "Le modèle dépend de la question, pas du chapitre."
    },
    {
     "tx": "Il n’y a qu’un seul bon modèle par composant.",
     "ok": 0,
     "x": "Le cours répète le contraire : un même circuit peut être vu à travers plusieurs modèles, du plus grossier au plus fin."
    }
   ],
   "l": [
    {
     "h": "ch0.html#c0-sec-chaine",
     "s": "§ 0.5, encadré « À retenir »"
    },
    {
     "h": "ch0.html#sec-0-6",
     "s": "§ 0.6"
    }
   ]
  },
  {
   "id": "q0-7",
   "t": "A",
   "q": "Dans la chaîne de raisonnement, que demande l’étape « régime » ?",
   "o": [
    {
     "tx": "Dans quel régime travaille le circuit : continu, petit signal, grand signal, transitoire, permanent ?",
     "ok": 1,
     "x": "Le régime dit quel comportement on étudie. Il guide ensuite le choix de l’outil."
    },
    {
     "tx": "Quelle loi ou quelle méthode utiliser : Kirchhoff, phaseurs, Laplace ?",
     "ok": 0,
     "x": "C’est l’étape « outil », qui vient après le régime et l’abstraction."
    },
    {
     "tx": "Peut-on remplacer un bloc par une boîte noire ?",
     "ok": 0,
     "x": "C’est l’étape « abstraction » (Thévenin, quadripôle, rétroaction)."
    },
    {
     "tx": "Le résultat est-il plausible ?",
     "ok": 0,
     "x": "C’est la dernière étape, la vérification, qui peut renvoyer au choix du modèle."
    }
   ],
   "l": [
    {
     "h": "ch0.html#c0-sec-chaine",
     "s": "§ 0.5"
    },
    {
     "h": "ch0.html#c0-fig-chaine",
     "s": "Figure 0.2"
    }
   ]
  }
 ]
});
