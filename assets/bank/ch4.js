/* Banque de questions EA1, chapitre 4. Format : voir assets/eval.js (en-tête). */
EA1.banque(4, {
 "titre": "Le transistor bipolaire et sa polarisation",
 "idee": "Un transistor commute ou amplifie : une commande faible module la puissance de l’alimentation. Le bipolaire est un cas d’étude ; la feuille de route vaut pour tout transistor : caractéristique, point Q et polarisation, modèle petit signal, quadripôle. La question nouvelle : comment garder Q en place quand β et la température changent ? La réponse est une rétroaction négative, par la résistance d’émetteur.",
 "minutes": 25,
 "tirage": 10,
 "items": [
  {
   "id": "q4-1",
   "t": "E",
   "q": "Un transistor amplifie un signal. D’où vient la puissance du signal de sortie ?",
   "o": [
    {
     "tx": "De l’alimentation : le transistor utilise le petit signal pour moduler la puissance qu’elle fournit, à travers le circuit de polarisation.",
     "ok": 1,
     "x": "Le transistor ne fabrique pas de puissance et ne convertit pas celle de l’entrée ; il copie seulement la forme du signal faible."
    },
    {
     "tx": "Le transistor crée de la puissance.",
     "ok": 0,
     "x": "Rien ne crée d’énergie. L’énergie vient de l’alimentation continue."
    },
    {
     "tx": "De la puissance d’entrée, transformée comme dans un transformateur.",
     "ok": 0,
     "x": "C’est la confusion que le cours signale : un transformateur restitue ce qu’il prélève ; un transistor ne prélève presque rien à l’entrée."
    },
    {
     "tx": "Du signal d’entrée, amplifié par la base.",
     "ok": 0,
     "x": "La commande est faible. La puissance de sortie dépasse de loin celle de l’entrée : elle vient forcément d’ailleurs."
    }
   ],
   "l": [
    {
     "h": "ch4.html#sec-4-1-1",
     "s": "§ 4.1.1 Deux fonctions, une idée commune"
    }
   ]
  },
  {
   "id": "q4-2",
   "t": "E",
   "q": "Le transistor bipolaire est-il le sujet de ce chapitre ?",
   "o": [
    {
     "tx": "C’est un cas d’étude : la feuille de route (caractéristique, point <span class=\"qf\"><i>Q</i></span> et polarisation, petit signal, quadripôle) vaut pour tout transistor.",
     "ok": 1,
     "x": "Une fois à l’aise avec la démarche, on peut comprendre les autres transistors par soi-même (figure 4.2)."
    },
    {
     "tx": "Oui : les autres transistors demandent une méthode entièrement différente.",
     "ok": 0,
     "x": "Le cours dit l’inverse : l’enchaînement est presque automatique d’un transistor à l’autre."
    },
    {
     "tx": "Oui, parce que c’est le transistor le plus utilisé aujourd’hui.",
     "ok": 0,
     "x": "Le MOS l’est davantage dans les circuits numériques ; ce n’est pas la raison du choix."
    },
    {
     "tx": "Non : le sujet est la physique des semi-conducteurs.",
     "ok": 0,
     "x": "Le chapitre la laisse volontairement de côté et comprend le transistor par ses caractéristiques."
    }
   ],
   "l": [
    {
     "h": "ch4.html#sec-4-1-7",
     "s": "§ 4.1.7 Le choix de ce cours"
    },
    {
     "h": "ch4.html#c4-fig-feuille",
     "s": "Figure 4.2"
    }
   ]
  },
  {
   "id": "q4-3",
   "t": "E",
   "q": "β est-il une constante du transistor ?",
   "o": [
    {
     "tx": "Non : il varie avec le courant, la température, et surtout d’un exemplaire à l’autre, d’un facteur 2 ou 3.",
     "ok": 1,
     "x": "Il faut donc concevoir des circuits qui fonctionnent quel que soit β : c’est l’enjeu de la polarisation."
    },
    {
     "tx": "Oui : la fiche technique en donne la valeur exacte.",
     "ok": 0,
     "x": "La fiche donne une plage (par exemple de 100 à 300), précisément parce que β varie."
    },
    {
     "tx": "Oui, tant que la température est fixée.",
     "ok": 0,
     "x": "Même à température fixée, deux exemplaires de la même référence diffèrent."
    },
    {
     "tx": "Non, mais ses variations sont négligeables.",
     "ok": 0,
     "x": "Un facteur 2 ou 3 n’a rien de négligeable : la polarisation fixe en souffre directement."
    }
   ],
   "l": [
    {
     "h": "ch4.html#sec-4-2-1-1",
     "s": "§ 4.2.1, le gain en courant"
    }
   ]
  },
  {
   "id": "q4-4",
   "t": "A",
   "q": "Le mot « saturation » désigne-t-il la même chose pour un bipolaire et pour un transistor à effet de champ ?",
   "o": [
    {
     "tx": "Non : pour le bipolaire, c’est le régime où le courant n’est plus commandé ; pour le FET, c’est la zone de courant constant, celle de l’amplification.",
     "ok": 1,
     "x": "Même mot, deux régimes opposés. Vérifiez toujours de quel composant on parle."
    },
    {
     "tx": "Oui : dans les deux cas, le transistor est un interrupteur fermé.",
     "ok": 0,
     "x": "C’est vrai du bipolaire seulement. Le FET « saturé » amplifie."
    },
    {
     "tx": "Oui : dans les deux cas, c’est la zone d’amplification.",
     "ok": 0,
     "x": "Pour le bipolaire, l’amplification se fait dans le régime actif, pas en saturation."
    },
    {
     "tx": "Le FET n’a pas de saturation.",
     "ok": 0,
     "x": "Il en a une, mais elle désigne sa zone de courant constant."
    }
   ],
   "l": [
    {
     "h": "ch4.html#c4-sec-types",
     "s": "§ 4.1.4, encadré sur le mot « saturation »"
    }
   ]
  },
  {
   "id": "q4-5",
   "t": "E",
   "q": "Montage générique (figures 4.7 à 4.9). Le même circuit est tantôt un inverseur logique, tantôt un amplificateur. Qu’est-ce qui décide ?",
   "o": [
    {
     "tx": "La polarisation : l’endroit de la courbe de transfert où l’on se place (paliers ou zone raide).",
     "ok": 1,
     "x": "Aux deux paliers, la sortie ne dépend plus de l’entrée : c’est un inverseur. Dans la zone active, la sortie suit l’entrée avec une pente : c’est un amplificateur."
    },
    {
     "tx": "La valeur de β.",
     "ok": 0,
     "x": "β fixe la pente de la zone active, pas le choix entre commuter et amplifier."
    },
    {
     "tx": "Le type de transistor, npn ou pnp.",
     "ok": 0,
     "x": "Les deux types se comportent de la même façon, polarités inversées."
    },
    {
     "tx": "La valeur de <span class=\"qf\"><i>V</i><sub>CC</sub></span>.",
     "ok": 0,
     "x": "<span class=\"qf\"><i>V</i><sub>CC</sub></span> fixe le niveau haut ; c’est le point d’attaque <span class=\"qf\"><i>V</i><sub>BB</sub></span> qui décide du régime."
    }
   ],
   "l": [
    {
     "h": "ch4.html#c4-sec-generique",
     "s": "§ 4.3 Le montage générique"
    },
    {
     "h": "ch4.html#c4-fig-transfert",
     "s": "Figure 4.9"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q4-6",
   "t": "A",
   "q": "Montage générique : <span class=\"qf\"><i>V</i><sub>CC</sub></span> = 10 V, <span class=\"qf\"><i>R</i><sub>C</sub></span> = 1,25 kΩ, <span class=\"qf\"><i>R</i><sub>B</sub></span> = 50 kΩ, β = 100 (figures 4.8 et 4.9). Quelle est la pente de la zone active de la courbe de transfert <span class=\"qf\"><i>V</i><sub>CE</sub>(<i>V</i><sub>BB</sub>)</span> ?",
   "o": [
    {
     "tx": "Environ −2,5, soit <span class=\"qf\">−β<i>R</i><sub>C</sub>/<i>R</i><sub>B</sub></span>",
     "ok": 1,
     "x": "<span class=\"qf\"><i>R</i><sub>B</sub></span> convertit la variation de <span class=\"qf\"><i>V</i><sub>BB</sub></span> en courant de base, β la multiplie, <span class=\"qf\"><i>R</i><sub>C</sub></span> la reconvertit en tension."
    },
    {
     "tx": "Environ −230, soit <span class=\"qf\">−<i>g</i><sub>m</sub> <i>R</i><sub>C</sub></span>",
     "ok": 0,
     "x": "C’est la pente si l’on imposait directement <span class=\"qf\"><i>v</i><sub>BE</sub></span>. Ici <span class=\"qf\"><i>R</i><sub>B</sub></span> sépare la source de la jonction et « dilue » la commande."
    },
    {
     "tx": "Environ −100, soit −β",
     "ok": 0,
     "x": "β est un rapport de courants, pas de tensions."
    },
    {
     "tx": "Environ +2,5",
     "ok": 0,
     "x": "Le montage est inverseur : quand <span class=\"qf\"><i>V</i><sub>BB</sub></span> monte, <span class=\"qf\"><i>I</i><sub>C</sub></span> monte et <span class=\"qf\"><i>V</i><sub>CE</sub></span> descend."
    }
   ],
   "l": [
    {
     "h": "ch4.html#sec-4-3-0-4",
     "s": "§ 4.3, la courbe de transfert"
    },
    {
     "h": "ch4.html#c4-fig-droites",
     "s": "Figure 4.8"
    },
    {
     "h": "ch4.html#c4-fig-transfert",
     "s": "Figure 4.9"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q4-7",
   "t": "E",
   "q": "Commutation (figure 4.10) : charge de 400 Ω sous 12 V, <span class=\"qf\"><i>V</i><sub>CE,sat</sub></span> ≈ 0,2 V, <span class=\"qf\">β<sub>min</sub></span> = 50, surcommande <span class=\"qf\"><i>k</i><sub>s</sub></span> = 2. Quel courant de base faut-il ?",
   "o": [
    {
     "tx": "Environ 1,2 mA",
     "ok": 1,
     "x": "<span class=\"qf\"><i>I</i><sub>C,sat</sub></span> = 11,8 V / 400 Ω = 29,5 mA ; <span class=\"qf\"><i>I</i><sub>B</sub> ≥ <i>k</i><sub>s</sub> <i>I</i><sub>C,sat</sub>/β<sub>min</sub></span> = 2 × 29,5 / 50 ≈ 1,2 mA."
    },
    {
     "tx": "Environ 0,59 mA",
     "ok": 0,
     "x": "C’est le strict minimum, sans surcommande : la saturation ne serait pas garantie pour un exemplaire à β faible."
    },
    {
     "tx": "Environ 29,5 mA",
     "ok": 0,
     "x": "C’est le courant de collecteur ; la base n’en demande qu’une fraction."
    },
    {
     "tx": "Environ 12 mA",
     "ok": 0,
     "x": "Trop de surcommande : l’excès de porteurs ralentit le blocage."
    }
   ],
   "l": [
    {
     "h": "ch4.html#c4-sec-commutation",
     "s": "§ 4.4 La commutation"
    },
    {
     "h": "ch4.html#c4-fig-modeles",
     "s": "Figure 4.10"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q4-8",
   "t": "A",
   "q": "Aire de fonctionnement sûre (figure 4.11 : 40 V, 200 mA, 0,5 W). Charge résistive <span class=\"qf\"><i>R</i><sub>C</sub></span> = 100 Ω sous <span class=\"qf\"><i>V</i><sub>CC</sub></span> = 30 V. Le montage est-il sûr ?",
   "o": [
    {
     "tx": "Non : au milieu de la droite (<span class=\"qf\"><i>V</i><sub>CE</sub> = <i>V</i><sub>CC</sub>/2</span>) la puissance atteint <span class=\"qf\"><i>V</i><sub>CC</sub><sup>2</sup>/4<i>R</i><sub>C</sub></span> = 2,25 W, au-delà de 0,5 W.",
     "ok": 1,
     "x": "Sous 12 V, la même résistance donne 0,36 W et reste dans l’aire. C’est toute la droite parcourue qui doit rester dans l’aire sûre."
    },
    {
     "tx": "Oui : 30 V reste sous la limite de 40 V.",
     "ok": 0,
     "x": "La tension n’est qu’une des trois limites ; la puissance est ici dépassée."
    },
    {
     "tx": "Oui, si le point <span class=\"qf\"><i>Q</i></span> est placé au milieu de la droite.",
     "ok": 0,
     "x": "C’est justement au milieu que la puissance dissipée est maximale."
    },
    {
     "tx": "Non, car la puissance est maximale en saturation.",
     "ok": 0,
     "x": "En saturation, <span class=\"qf\"><i>V</i><sub>CE</sub></span> est presque nul et la puissance aussi ; le maximum est au milieu de la droite."
    }
   ],
   "l": [
    {
     "h": "ch4.html#sec-4-4-0-4",
     "s": "§ 4.4, les limites d’exploitation"
    },
    {
     "h": "ch4.html#c4-fig-soa",
     "s": "Figure 4.11"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q4-9",
   "t": "E",
   "q": "Modèle en π (figure 4.15). Pour <span class=\"qf\"><i>I</i><sub>C</sub></span> = 1 mA et β = 100, que valent <span class=\"qf\"><i>g</i><sub>m</sub></span> et <span class=\"qf\"><i>r</i><sub>π</sub></span> ?",
   "o": [
    {
     "tx": "<span class=\"qf\"><i>g</i><sub>m</sub></span> ≈ 39 mS et <span class=\"qf\"><i>r</i><sub>π</sub></span> ≈ 2,6 kΩ",
     "ok": 1,
     "x": "<span class=\"qf\"><i>g</i><sub>m</sub> = <i>I</i><sub>C</sub>/<i>V</i><sub>T</sub></span> = 1 mA / 25,85 mV ≈ 39 mS ; <span class=\"qf\"><i>r</i><sub>π</sub> = β/<i>g</i><sub>m</sub></span> ≈ 2,6 kΩ. Le modèle ne dépend que de <span class=\"qf\"><i>I</i><sub>C</sub></span>, β et <span class=\"qf\"><i>V</i><sub>A</sub></span>."
    },
    {
     "tx": "<span class=\"qf\"><i>g</i><sub>m</sub></span> ≈ 39 mS et <span class=\"qf\"><i>r</i><sub>π</sub></span> ≈ 26 Ω",
     "ok": 0,
     "x": "26 Ω est <span class=\"qf\"><i>r</i><sub>e</sub> ≈ 1/<i>g</i><sub>m</sub></span>. <span class=\"qf\"><i>r</i><sub>π</sub></span> est β fois plus grand : <span class=\"qf\"><i>r</i><sub>π</sub> = β<i>r</i><sub>e</sub></span>."
    },
    {
     "tx": "<span class=\"qf\"><i>g</i><sub>m</sub></span> ≈ 1 mS et <span class=\"qf\"><i>r</i><sub>π</sub></span> ≈ 100 kΩ",
     "ok": 0,
     "x": "On a divisé <span class=\"qf\"><i>I</i><sub>C</sub></span> par 1 V au lieu de <span class=\"qf\"><i>V</i><sub>T</sub></span>."
    },
    {
     "tx": "<span class=\"qf\"><i>g</i><sub>m</sub></span> ≈ 100 mS et <span class=\"qf\"><i>r</i><sub>π</sub></span> ≈ 1 kΩ",
     "ok": 0,
     "x": "<span class=\"qf\"><i>g</i><sub>m</sub></span> ne dépend pas de β : c’est <span class=\"qf\"><i>I</i><sub>C</sub>/<i>V</i><sub>T</sub></span>."
    }
   ],
   "l": [
    {
     "h": "ch4.html#c4-sec-petit-signal",
     "s": "§ 4.5 Le modèle petit signal"
    },
    {
     "h": "ch4.html#c4-fig-pi",
     "s": "Figure 4.15"
    },
    {
     "h": "ch4.html#c4-sec-algorithme",
     "s": "§ 4.5.6"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q4-10",
   "t": "A",
   "q": "Pour rester linéaire, le signal doit être « petit ». Petit où ?",
   "o": [
    {
     "tx": "Aux bornes de la jonction base-émetteur (<span class=\"qf\"><i>v</i><sub>be</sub></span> de quelques millivolts), pas forcément à la source.",
     "ok": 1,
     "x": "Dans le montage générique, <span class=\"qf\"><i>R</i><sub>B</sub></span> impose le courant de base : la source peut fournir des centaines de millivolts pendant que la jonction ne voit que quelques millivolts."
    },
    {
     "tx": "À la source du signal, toujours sous quelques millivolts.",
     "ok": 0,
     "x": "C’est la tension de la jonction qui compte. Attaquer la base en courant réduit fortement la distorsion."
    },
    {
     "tx": "Au collecteur.",
     "ok": 0,
     "x": "La sortie peut varier de plusieurs volts ; la non-linéarité vient de l’exponentielle de la jonction d’entrée."
    },
    {
     "tx": "Nulle part : le modèle en π vaut pour toute amplitude.",
     "ok": 0,
     "x": "Le second harmonique vaut déjà <span class=\"qf\"><i>v̂</i><sub>be</sub>/4<i>V</i><sub>T</sub></span> : 1 % pour 1 mV, 5 % pour 5 mV."
    }
   ],
   "l": [
    {
     "h": "ch4.html#sec-4-5-1",
     "s": "§ 4.5.1, encadré « Le domaine de validité »"
    },
    {
     "h": "ch4.html#c4-fig-necessite",
     "s": "Figure 4.12"
    }
   ]
  },
  {
   "id": "q4-11",
   "t": "E",
   "q": "Classes d’amplification (figure 4.16). Que caractérise la classe A ?",
   "o": [
    {
     "tx": "<span class=\"qf\"><i>Q</i></span> au milieu du régime actif : le transistor conduit pendant toute la période ; c’est la classe la plus linéaire, mais le rendement est faible.",
     "ok": 1,
     "x": "Le courant de repos circule même sans signal. Les classes B, AB et C gagnent en rendement en sacrifiant la linéarité ; elles sont étudiées dans le module suivant."
    },
    {
     "tx": "<span class=\"qf\"><i>Q</i></span> sur le blocage : chaque transistor conduit une demi-période.",
     "ok": 0,
     "x": "C’est la classe B, qui demande deux transistors en push-pull."
    },
    {
     "tx": "<span class=\"qf\"><i>Q</i></span> sous le blocage, avec une charge accordée.",
     "ok": 0,
     "x": "C’est la classe C, utilisée en radiofréquence."
    },
    {
     "tx": "Le meilleur rendement de toutes les classes.",
     "ok": 0,
     "x": "C’est l’inverse : la classe A paie sa linéarité par un rendement faible."
    }
   ],
   "l": [
    {
     "h": "ch4.html#c4-sec-classes",
     "s": "§ 4.6.1 Les classes d’amplification"
    },
    {
     "h": "ch4.html#c4-fig-classes",
     "s": "Figure 4.16"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q4-12",
   "t": "E",
   "q": "Polarisation fixe (figure 4.17a) : <span class=\"qf\"><i>V</i><sub>CC</sub></span> = 12 V, <span class=\"qf\"><i>R</i><sub>B</sub></span> = 240 kΩ, <span class=\"qf\"><i>R</i><sub>C</sub></span> = 2,2 kΩ. Avec β = 50, <span class=\"qf\"><i>V</i><sub>CE</sub></span> = 6,8 V ; avec β = 100, <span class=\"qf\"><i>V</i><sub>CE</sub></span> = 1,6 V. Qu’en conclure ?",
   "o": [
    {
     "tx": "<span class=\"qf\"><i>I</i><sub>C</sub></span> est proportionnel à β : un changement de β fait traverser tout le régime actif. Ce circuit convient à la commutation, pas à l’amplification.",
     "ok": 1,
     "x": "Avec β = 150, le transistor serait saturé. Il faut un circuit dont le point <span class=\"qf\"><i>Q</i></span> ne dépend presque plus de β."
    },
    {
     "tx": "Que β = 100 est le bon choix.",
     "ok": 0,
     "x": "On ne choisit pas β : il est fixé par l’exemplaire monté, et varie d’un facteur 2 ou 3."
    },
    {
     "tx": "Que la polarisation fixe est la meilleure, puisqu’elle est la plus simple.",
     "ok": 0,
     "x": "La simplicité ne compense pas une sensibilité totale à β (<span class=\"qf\"><i>S</i><sub>β</sub></span> = 1)."
    },
    {
     "tx": "Qu’il suffit de mesurer β et d’ajuster <span class=\"qf\"><i>R</i><sub>B</sub></span>.",
     "ok": 0,
     "x": "Possible pour un exemplaire, impossible en série ; et β dérive aussi avec la température."
    }
   ],
   "l": [
    {
     "h": "ch4.html#sec-4-6-3",
     "s": "§ 4.6.3 La polarisation fixe"
    },
    {
     "h": "ch4.html#c4-fig-polar",
     "s": "Figure 4.17"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q4-13",
   "t": "E",
   "q": "Pont diviseur avec <span class=\"qf\"><i>R</i><sub>E</sub></span> (figure 4.17c). Pourquoi <span class=\"qf\"><i>I</i><sub>C</sub></span> devient-il presque indépendant de β ?",
   "o": [
    {
     "tx": "Le pont impose la tension de base (si <span class=\"qf\">β<i>R</i><sub>E</sub> ≥ 10<i>R</i><sub>2</sub></span>), et <span class=\"qf\"><i>R</i><sub>E</sub></span> convertit <span class=\"qf\"><i>V</i><sub>B</sub> − <i>V</i><sub>BE</sub></span> en courant : une rétroaction négative s’oppose à toute variation de <span class=\"qf\"><i>I</i><sub>C</sub></span>.",
     "ok": 1,
     "x": "Si <span class=\"qf\"><i>I</i><sub>C</sub></span> augmente, la chute dans <span class=\"qf\"><i>R</i><sub>E</sub></span> augmente, <span class=\"qf\"><i>V</i><sub>BE</sub></span> diminue et ramène le courant. C’est la rétroaction du chapitre 2."
    },
    {
     "tx": "Parce que le pont diviseur fournit un courant de base constant.",
     "ok": 0,
     "x": "Le pont fixe une tension, pas un courant ; c’est précisément ce qui supprime la dépendance en β."
    },
    {
     "tx": "Parce que <span class=\"qf\"><i>R</i><sub>E</sub></span> augmente le gain.",
     "ok": 0,
     "x": "Non découplée, <span class=\"qf\"><i>R</i><sub>E</sub></span> diminue le gain ; on la découple pour le signal."
    },
    {
     "tx": "Parce que <span class=\"qf\"><i>R</i><sub>C</sub></span> absorbe les variations de β.",
     "ok": 0,
     "x": "<span class=\"qf\"><i>R</i><sub>C</sub></span> n’intervient pas dans le calcul de <span class=\"qf\"><i>I</i><sub>C</sub></span> ; elle fixe seulement <span class=\"qf\"><i>V</i><sub>CE</sub></span>."
    }
   ],
   "l": [
    {
     "h": "ch4.html#c4-sec-pont",
     "s": "§ 4.6.5 Le pont diviseur avec <span class=\"qf\"><i>R</i><sub>E</sub></span>"
    },
    {
     "h": "ch4.html#c4-sec-re",
     "s": "§ 4.6.4"
    },
    {
     "h": "ch4.html#c4-fig-polar",
     "s": "Figure 4.17"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q4-14",
   "t": "A",
   "q": "Sensibilité relative à β (figure 4.18) : <span class=\"qf\"><i>S</i><sub>β</sub></span> vaut 1, 0,82 et 0,085 pour les trois polarisations. Avec le pont diviseur, β varie de 10 %. De combien varie <span class=\"qf\"><i>I</i><sub>C</sub></span> ?",
   "o": [
    {
     "tx": "D’environ 0,9 %",
     "ok": 1,
     "x": "<span class=\"qf\">Δ<i>I</i><sub>C</sub>/<i>I</i><sub>C</sub> ≈ <i>S</i><sub>β</sub> Δβ/β</span> = 0,085 × 10 % ≈ 0,9 %."
    },
    {
     "tx": "De 10 %",
     "ok": 0,
     "x": "C’est le cas de la polarisation fixe, où <span class=\"qf\"><i>S</i><sub>β</sub></span> = 1."
    },
    {
     "tx": "D’environ 8 %",
     "ok": 0,
     "x": "C’est à peu près le cas du circuit à résistance d’émetteur seule (<span class=\"qf\"><i>S</i><sub>β</sub></span> = 0,82)."
    },
    {
     "tx": "De 0 % : le pont rend <span class=\"qf\"><i>I</i><sub>C</sub></span> totalement indépendant de β.",
     "ok": 0,
     "x": "Presque, mais pas totalement : le courant de base charge encore un peu le pont."
    }
   ],
   "l": [
    {
     "h": "ch4.html#sec-4-6-7",
     "s": "§ 4.6.7 Comparaison"
    },
    {
     "h": "ch4.html#c4-fig-sensibilite",
     "s": "Figure 4.18"
    }
   ],
   "ext": 1
  },
  {
   "id": "q4-15",
   "t": "E",
   "q": "Source de courant à Zener (figures 4.19 et 4.20) : <span class=\"qf\"><i>V</i><sub>Z</sub></span> = 5,1 V, <span class=\"qf\"><i>R</i><sub>E</sub></span> = 910 Ω, <span class=\"qf\"><i>V</i><sub>CC</sub></span> = 15 V. On remplace une charge de 1 kΩ par 2 kΩ. Que devient <span class=\"qf\"><i>I</i><sub>C</sub></span> ?",
   "o": [
    {
     "tx": "Il reste ≈ 4,8 mA : il ne dépend pas de la charge tant que le transistor reste actif (jusqu’à ≈ 2,2 kΩ ici).",
     "ok": 1,
     "x": "<span class=\"qf\"><i>I</i><sub>C</sub> ≈ (<i>V</i><sub>Z</sub> − <i>V</i><sub>BE</sub>)/<i>R</i><sub>E</sub></span> = 4,4 V / 910 Ω. La base est tenue par la Zener, <span class=\"qf\"><i>R</i><sub>E</sub></span> convertit la tension en courant."
    },
    {
     "tx": "Il est divisé par deux.",
     "ok": 0,
     "x": "Ce serait le cas d’une simple résistance alimentée en tension, pas d’une source de courant."
    },
    {
     "tx": "Il double.",
     "ok": 0,
     "x": "Rien dans le circuit ne fait croître le courant avec la charge."
    },
    {
     "tx": "Il dépend de β.",
     "ok": 0,
     "x": "Comme pour le pont diviseur, <span class=\"qf\"><i>I</i><sub>C</sub> ≈ <i>I</i><sub>E</sub></span> est fixé par <span class=\"qf\"><i>V</i><sub>Z</sub></span> et <span class=\"qf\"><i>R</i><sub>E</sub></span>, pas par β."
    }
   ],
   "l": [
    {
     "h": "ch4.html#c4-sec-zener",
     "s": "§ 4.7 Étude de cas 1"
    },
    {
     "h": "ch4.html#c4-fig-zener",
     "s": "Figure 4.19"
    },
    {
     "h": "ch4.html#c4-fig-source-courant",
     "s": "Figure 4.20"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q4-16",
   "t": "A",
   "q": "Miroir de courant (figure 4.21). Pourquoi <span class=\"qf\"><i>I</i><sub>out</sub></span> recopie-t-il presque exactement <span class=\"qf\"><i>I</i><sub>ref</sub></span> ?",
   "o": [
    {
     "tx": "Les deux transistors, identiques, ont la même tension <span class=\"qf\"><i>V</i><sub>BE</sub></span> (imposée par <span class=\"qf\"><i>Q</i><sub>1</sub></span> monté en diode), donc le même courant de collecteur.",
     "ok": 1,
     "x": "<span class=\"qf\"><i>I</i><sub>out</sub> = <i>I</i><sub>ref</sub>/(1 + 2/β)</span>, presque <span class=\"qf\"><i>I</i><sub>ref</sub></span> pour β grand. En circuit intégré, on garantit que deux transistors voisins sont identiques."
    },
    {
     "tx": "Parce que <span class=\"qf\"><i>Q</i><sub>2</sub></span> est saturé.",
     "ok": 0,
     "x": "Un transistor saturé ne commande plus son courant ; <span class=\"qf\"><i>Q</i><sub>2</sub></span> doit rester actif pour recopier."
    },
    {
     "tx": "Grâce à une résistance d’émetteur.",
     "ok": 0,
     "x": "Le miroir de base n’en a pas besoin : c’est l’égalité des <span class=\"qf\"><i>V</i><sub>BE</sub></span> qui fait tout."
    },
    {
     "tx": "Parce que les courants de base sont égaux à <span class=\"qf\"><i>I</i><sub>ref</sub></span>.",
     "ok": 0,
     "x": "Les courants de base sont β fois plus petits ; ils expliquent le faible écart entre <span class=\"qf\"><i>I</i><sub>out</sub></span> et <span class=\"qf\"><i>I</i><sub>ref</sub></span>."
    }
   ],
   "l": [
    {
     "h": "ch4.html#sec-4-7-4",
     "s": "§ 4.7.4 Le miroir de courant"
    },
    {
     "h": "ch4.html#c4-fig-miroir",
     "s": "Figure 4.21"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q4-17",
   "t": "A",
   "q": "Cascode (figures 4.22 et 4.23). Que fait le transistor <span class=\"qf\"><i>Q</i><sub>2</sub></span>, monté en base commune au-dessus de <span class=\"qf\"><i>Q</i><sub>1</sub></span> ?",
   "o": [
    {
     "tx": "Il tient constante la tension <span class=\"qf\"><i>v</i><sub>CE1</sub></span> de <span class=\"qf\"><i>Q</i><sub>1</sub></span> : l’effet Early de <span class=\"qf\"><i>Q</i><sub>1</sub></span> disparaît et la résistance de sortie atteint ≈ <span class=\"qf\">(β + 1)<i>r</i><sub>o</sub></span>.",
     "ok": 1,
     "x": "Avec <span class=\"qf\"><i>r</i><sub>o</sub></span> = 20 kΩ et β = 100, <span class=\"qf\"><i>R</i><sub>out</sub></span> ≈ 2 MΩ. Son vrai intérêt : atteindre ce plafond avec environ un volt aux bornes de <span class=\"qf\"><i>Q</i><sub>1</sub></span>."
    },
    {
     "tx": "Il double le courant de sortie.",
     "ok": 0,
     "x": "Le courant est fixé par <span class=\"qf\"><i>Q</i><sub>1</sub></span> ; <span class=\"qf\"><i>Q</i><sub>2</sub></span> le laisse passer presque entièrement."
    },
    {
     "tx": "Il réduit la résistance de sortie.",
     "ok": 0,
     "x": "C’est l’inverse : il la multiplie par environ β + 1."
    },
    {
     "tx": "Il supprime la tension perdue aux bornes de la source.",
     "ok": 0,
     "x": "Le cascode a un prix : empiler deux transistors coûte environ un volt de dynamique."
    }
   ],
   "l": [
    {
     "h": "ch4.html#c4-sec-cascode",
     "s": "§ 4.8 Étude de cas 2 : le cascode"
    },
    {
     "h": "ch4.html#c4-fig-cascode",
     "s": "Figure 4.22"
    },
    {
     "h": "ch4.html#c4-fig-cascode-courbe",
     "s": "Figure 4.23"
    }
   ],
   "c": 1,
   "ext": 1
  }
 ]
});
