/* Banque de questions EA1, chapitre 3. Format : voir assets/eval.js (en-tête). */
EA1.banque(3, {
 "titre": "La diode et ses applications",
 "idee": "Un seul composant non linéaire, plusieurs modèles : le bon modèle est le plus simple qui répond à la question. Une seule méthode du début à la fin : supposer un état, calculer, vérifier. Sept applications et deux études de cas l’appliquent. La seconde montre la limite du seuil : un signal de 100 mV demande un amplificateur opérationnel, et quelques microvolts, la détection synchrone.",
 "minutes": 25,
 "tirage": 10,
 "items": [
  {
   "id": "q3-1",
   "t": "E",
   "q": "Le « seuil de 0,7 V » est-il une constante de la diode ?",
   "o": [
    {
     "tx": "Non : c’est une commodité de modélisation ; à 10 µA la même diode est vers 0,54 V, à 100 mA vers 0,8 V ou plus.",
     "ok": 1,
     "x": "Le seuil vient de ce que, sur une échelle linéaire, le courant devient perceptible vers 0,7 V pour des courants de l’ordre du milliampère. Il n’est pas écrit dans la loi exponentielle."
    },
    {
     "tx": "Oui : c’est une constante du silicium, comme <span class=\"qf\"><i>V</i><sub>T</sub></span>.",
     "ok": 0,
     "x": "La loi <span class=\"qf\"><i>i</i> = <i>I</i><sub>S</sub>(<i>e</i><sup><i>v</i>/<i>nV</i><sub>T</sub></sup> − 1)</span> ne contient aucun seuil. La tension dépend du courant, d’environ 60 mV par décade."
    },
    {
     "tx": "Oui, à température fixée.",
     "ok": 0,
     "x": "Même à température fixée, la tension dépend du courant qui traverse la diode."
    },
    {
     "tx": "Non : c’est la tension de claquage de la diode.",
     "ok": 0,
     "x": "Le claquage concerne la polarisation inverse ; 0,7 V est une tension directe typique."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-exponentiel",
     "s": "§ 3.2 Le modèle exponentiel"
    },
    {
     "h": "ch3.html#c3-fig-exp",
     "s": "Figure 3.2"
    }
   ]
  },
  {
   "id": "q3-2",
   "t": "A",
   "q": "Diode du cours en direct, loin du blocage. De combien faut-il augmenter <span class=\"qf\"><i>v</i></span> pour multiplier le courant par dix ?",
   "o": [
    {
     "tx": "D’environ 60 mV (exactement <span class=\"qf\"><i>nV</i><sub>T</sub> ln 10</span>).",
     "ok": 1,
     "x": "En échelle logarithmique, la caractéristique est une droite : une décade tous les ≈ 60 mV (figure 3.2)."
    },
    {
     "tx": "De 0,7 V",
     "ok": 0,
     "x": "0,7 V est une tension typique de diode passante, pas un écart par décade."
    },
    {
     "tx": "De 25,85 mV",
     "ok": 0,
     "x": "C’est <span class=\"qf\"><i>V</i><sub>T</sub></span> : une augmentation de <span class=\"qf\"><i>V</i><sub>T</sub></span> multiplie le courant par e ≈ 2,7, pas par dix."
    },
    {
     "tx": "Il faut doubler <span class=\"qf\"><i>v</i></span>.",
     "ok": 0,
     "x": "La loi est exponentielle, pas linéaire : doubler la tension multiplierait le courant par un facteur énorme."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-exponentiel",
     "s": "§ 3.2"
    },
    {
     "h": "ch3.html#c3-fig-exp",
     "s": "Figure 3.2"
    }
   ],
   "ext": 1
  },
  {
   "id": "q3-3",
   "t": "E",
   "q": "On suppose une diode passante et l’on calcule un courant négatif. Que conclure ?",
   "o": [
    {
     "tx": "L’hypothèse est fausse : la diode est bloquée ; on refait le calcul avec ce modèle et on vérifie de nouveau.",
     "ok": 1,
     "x": "Supposer un état, calculer, vérifier : si l’on suppose la diode passante, le courant doit être positif ; bloquée, sa tension doit rester sous <span class=\"qf\"><i>V</i><sub>0</sub></span>."
    },
    {
     "tx": "La diode conduit en sens inverse.",
     "ok": 0,
     "x": "Dans les modèles par morceaux, une diode ne conduit pas en inverse (hors claquage Zener)."
    },
    {
     "tx": "Il suffit de changer le signe du courant.",
     "ok": 0,
     "x": "Le signe n’est pas une convention à corriger : il dit que l’hypothèse d’état est incohérente."
    },
    {
     "tx": "Le modèle à seuil ne convient pas ; il faut la loi exponentielle.",
     "ok": 0,
     "x": "Le modèle convient : c’est l’état supposé qui est faux."
    }
   ],
   "l": [
    {
     "h": "ch3.html#sec-3-3-0-4",
     "s": "§ 3.3, « Comment s’en servir »"
    },
    {
     "h": "ch3.html#c3-fig-modeles",
     "s": "Figure 3.3"
    }
   ]
  },
  {
   "id": "q3-4",
   "t": "E",
   "q": "Les tensions du circuit sont grandes devant 0,7 V et l’on veut seulement comprendre le principe du montage. Quel modèle de diode choisir ?",
   "o": [
    {
     "tx": "La diode idéale.",
     "ok": 1,
     "x": "Le modèle le plus simple qui répond à la question : un interrupteur commandé par le signe du courant (tableau 3.2)."
    },
    {
     "tx": "La loi exponentielle complète.",
     "ok": 0,
     "x": "Elle est la plus précise, mais transcendante : beaucoup de calcul pour une question de principe."
    },
    {
     "tx": "Le modèle à seuil et résistance.",
     "ok": 0,
     "x": "Il sert quand le courant est notable et qu’on veut plus de précision, pas pour comprendre un principe."
    },
    {
     "tx": "Le modèle petit signal.",
     "ok": 0,
     "x": "Il décrit un petit signal superposé à une polarisation, pas le fonctionnement d’ensemble d’un montage."
    }
   ],
   "l": [
    {
     "h": "ch3.html#sec-3-3-0-4",
     "s": "§ 3.3, tableau 3.2"
    },
    {
     "h": "ch3.html#c3-sec-grand-signal",
     "s": "§ 3.3"
    }
   ]
  },
  {
   "id": "q3-5",
   "t": "E",
   "q": "La résistance dynamique <span class=\"qf\"><i>r</i><sub>d</sub></span> est-elle une propriété du composant ?",
   "o": [
    {
     "tx": "Non : <span class=\"qf\"><i>r</i><sub>d</sub> = <i>nV</i><sub>T</sub>/<i>I</i><sub>Q</sub></span> dépend du courant de polarisation, donc du point choisi (26 Ω à 1 mA, 2,6 Ω à 10 mA).",
     "ok": 1,
     "x": "C’est la pente de la caractéristique en <span class=\"qf\"><i>Q</i></span>. Un autre point de fonctionnement donne une autre pente."
    },
    {
     "tx": "Oui : on la lit sur la fiche technique.",
     "ok": 0,
     "x": "La fiche donne la caractéristique ; <span class=\"qf\"><i>r</i><sub>d</sub></span> s’en déduit en un point donné."
    },
    {
     "tx": "Oui : elle vaut toujours environ 6 Ω.",
     "ok": 0,
     "x": "6 Ω est la valeur de l’exemple de référence, à 4,30 mA seulement."
    },
    {
     "tx": "Non : elle dépend seulement de la résistance série <span class=\"qf\"><i>R</i></span> du circuit.",
     "ok": 0,
     "x": "<span class=\"qf\"><i>R</i></span> fixe le point <span class=\"qf\"><i>Q</i></span> ; c’est le courant <span class=\"qf\"><i>I</i><sub>Q</sub></span> qui fixe <span class=\"qf\"><i>r</i><sub>d</sub></span>."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-petit-signal",
     "s": "§ 3.4 Le modèle petit signal"
    },
    {
     "h": "ch3.html#sec-3-4-0-1",
     "s": "§ 3.4, expression de <span class=\"qf\"><i>r</i><sub>d</sub></span>"
    }
   ]
  },
  {
   "id": "q3-6",
   "t": "E",
   "q": "Redressement simple alternance, <span class=\"qf\"><i>V</i><sub>m</sub></span> = 5 V, <span class=\"qf\"><i>V</i><sub>0</sub></span> = 0,7 V (figure 3.5, sans condensateur). Quelle est la crête de la tension de sortie ?",
   "o": [
    {
     "tx": "4,3 V",
     "ok": 1,
     "x": "La diode ne laisse passer que l’alternance positive, diminuée du seuil : <span class=\"qf\"><i>V</i><sub>m</sub> − <i>V</i><sub>0</sub></span>."
    },
    {
     "tx": "5 V",
     "ok": 0,
     "x": "Ce serait une diode idéale. Avec <span class=\"qf\"><i>V</i><sub>m</sub></span> = 5 V, le seuil n’est pas négligeable."
    },
    {
     "tx": "3,6 V",
     "ok": 0,
     "x": "C’est <span class=\"qf\"><i>V</i><sub>m</sub> − 2<i>V</i><sub>0</sub></span>, la perte d’un pont de Graetz, qui a deux diodes en série."
    },
    {
     "tx": "2,5 V",
     "ok": 0,
     "x": "On confond la crête avec une valeur moyenne approximative."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-redressement",
     "s": "§ 3.5.1 Redressement simple alternance"
    },
    {
     "h": "ch3.html#c3-fig-redressement",
     "s": "Figure 3.5"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q3-7",
   "t": "E",
   "q": "Détecteur de crête (figure 3.5, à droite). Ondulation crête à crête <span class=\"qf\">Δ<i>V</i> ≃ (<i>V</i><sub>m</sub> − <i>V</i><sub>0</sub>) <i>T</i>/<i>RC</i></span>. Que devient-elle si l’on double <span class=\"qf\"><i>RC</i></span> ?",
   "o": [
    {
     "tx": "Elle est divisée par deux.",
     "ok": 1,
     "x": "Le condensateur se décharge moins entre deux crêtes. Attention : si <span class=\"qf\"><i>RC</i></span> est trop grand, la sortie ne suit plus une enveloppe qui varie (détection AM)."
    },
    {
     "tx": "Elle double.",
     "ok": 0,
     "x": "<span class=\"qf\"><i>RC</i></span> est au dénominateur : une décharge plus lente donne moins d’ondulation."
    },
    {
     "tx": "Elle ne change pas : l’ondulation ne dépend que de <span class=\"qf\"><i>V</i><sub>m</sub></span>.",
     "ok": 0,
     "x": "C’est une idée fausse fréquente : la décharge entre deux crêtes dépend directement de <span class=\"qf\"><i>RC</i></span>."
    },
    {
     "tx": "Elle disparaît complètement.",
     "ok": 0,
     "x": "Elle diminue, mais reste tant que la charge <span class=\"qf\"><i>R</i></span> prélève du courant."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-crete",
     "s": "§ 3.5.2 Détection de crête"
    },
    {
     "h": "ch3.html#c3-fig-redressement",
     "s": "Figure 3.5"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q3-8",
   "t": "E",
   "q": "Doubleur de tension, <span class=\"qf\"><i>V</i><sub>m</sub></span> = 5 V, <span class=\"qf\"><i>V</i><sub>0</sub></span> = 0,7 V (figure 3.6). Vers quelle tension la sortie converge-t-elle ?",
   "o": [
    {
     "tx": "8,6 V, soit <span class=\"qf\">2(<i>V</i><sub>m</sub> − <i>V</i><sub>0</sub>)</span>",
     "ok": 1,
     "x": "Un clamper (ici <span class=\"qf\"><i>D</i><sub>1</sub></span>, <span class=\"qf\"><i>C</i><sub>1</sub></span>) suivi d’un détecteur de crête (<span class=\"qf\"><i>D</i><sub>2</sub></span>, <span class=\"qf\"><i>C</i><sub>2</sub></span>) : chaque diode coûte un seuil."
    },
    {
     "tx": "10 V",
     "ok": 0,
     "x": "C’est <span class=\"qf\">2<i>V</i><sub>m</sub></span> : on a oublié les deux seuils."
    },
    {
     "tx": "9,3 V",
     "ok": 0,
     "x": "C’est <span class=\"qf\">2<i>V</i><sub>m</sub> − <i>V</i><sub>0</sub></span>, la crête du nœud intermédiaire ; la seconde diode coûte encore un seuil."
    },
    {
     "tx": "4,3 V",
     "ok": 0,
     "x": "C’est la sortie d’un simple détecteur de crête, sans l’étage de clamper."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-doubleur",
     "s": "§ 3.5.3 Doubleur de tension"
    },
    {
     "h": "ch3.html#c3-fig-doubleur",
     "s": "Figure 3.6"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q3-9",
   "t": "E",
   "q": "Restituteur de niveau, ou clamper (figure 3.7). En régime établi, que délivre-t-il ?",
   "o": [
    {
     "tx": "Le signal d’entrée décalé, <span class=\"qf\"><i>v</i><sub>e</sub> + <i>V</i><sub>m</sub> − <i>V</i><sub>0</sub></span> : sa forme est gardée, son point le plus bas est calé à <span class=\"qf\">−<i>V</i><sub>0</sub></span>.",
     "ok": 1,
     "x": "<span class=\"qf\"><i>C</i></span> se charge à <span class=\"qf\"><i>V</i><sub>m</sub> − <i>V</i><sub>0</sub></span> à la première alternance négative, puis reste chargé. Seul le niveau continu change."
    },
    {
     "tx": "Un signal redressé simple alternance.",
     "ok": 0,
     "x": "Un redresseur supprime une alternance ; le clamper garde tout le signal."
    },
    {
     "tx": "Une tension continue égale à <span class=\"qf\"><i>V</i><sub>m</sub> − <i>V</i><sub>0</sub></span>.",
     "ok": 0,
     "x": "C’est la tension du condensateur, ou la sortie d’un détecteur de crête ; ici on prend la sortie aux bornes de la diode."
    },
    {
     "tx": "Le signal écrêté à <span class=\"qf\">−<i>V</i><sub>0</sub></span>.",
     "ok": 0,
     "x": "Rien n’est coupé : la forme d’onde est entière, seulement déplacée vers le haut."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-clamper",
     "s": "§ 3.5.4 Le restituteur de niveau"
    },
    {
     "h": "ch3.html#c3-fig-clamper",
     "s": "Figure 3.7"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q3-10",
   "t": "E",
   "q": "Relais commandé par un interrupteur (figure 3.8). Que se passe-t-il à l’ouverture de <span class=\"qf\"><i>S</i></span> s’il n’y a pas de diode de roue libre ?",
   "o": [
    {
     "tx": "<span class=\"qf\"><i>L</i> <i>di</i>/<i>dt</i></span> devient énorme : la tension atteint plusieurs centaines de volts (arc, claquage). La diode offre un chemin au courant.",
     "ok": 1,
     "x": "Avec la diode, la tension au point <span class=\"qf\"><i>A</i></span> reste vers <span class=\"qf\">−<i>V</i><sub>0</sub></span> et le courant décroît avec <span class=\"qf\">τ = <i>L</i>/<i>r</i><sub>L</sub></span> ; il s’annule en ≈ 2,9 ms dans l’exemple."
    },
    {
     "tx": "Rien de particulier : la diode de roue libre est une option de confort.",
     "ok": 0,
     "x": "C’est une erreur fréquente. Sans chemin pour le courant, l’inductance produit une surtension destructrice."
    },
    {
     "tx": "Le courant continue de circuler par l’interrupteur ouvert, sans dommage.",
     "ok": 0,
     "x": "Un interrupteur ouvert ne laisse pas passer le courant ; c’est précisément ce que l’inductance refuse."
    },
    {
     "tx": "La tension reste égale à <span class=\"qf\"><i>E</i></span> = 12 V.",
     "ok": 0,
     "x": "C’est la tension en fonctionnement normal. À l’ouverture, <span class=\"qf\"><i>L</i> <i>di</i>/<i>dt</i></span> s’ajoute, avec un <span class=\"qf\"><i>di</i>/<i>dt</i></span> très grand."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-roue-libre",
     "s": "§ 3.5.5 Diode de roue libre"
    },
    {
     "h": "ch3.html#c3-fig-roue-libre",
     "s": "Figure 3.8"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q3-11",
   "t": "E",
   "q": "Écrêteur parallèle polarisé, <span class=\"qf\"><i>V</i><sub>m</sub></span> = 5 V, <span class=\"qf\"><i>V</i><sub>p</sub></span> = 2 V, <span class=\"qf\"><i>V</i><sub>0</sub></span> = 0,7 V (figure 3.9). À quel niveau la sortie est-elle coupée ?",
   "o": [
    {
     "tx": "2,7 V, soit <span class=\"qf\"><i>V</i><sub>p</sub> + <i>V</i><sub>0</sub></span>",
     "ok": 1,
     "x": "Diode bloquée, la sortie recopie l’entrée ; dès que <span class=\"qf\"><i>v</i><sub>e</sub></span> dépasse <span class=\"qf\"><i>V</i><sub>p</sub> + <i>V</i><sub>0</sub></span>, la diode conduit et fixe la sortie. L’excès tombe dans <span class=\"qf\"><i>R</i></span>."
    },
    {
     "tx": "2 V",
     "ok": 0,
     "x": "On a oublié le seuil de la diode, qui s’ajoute à <span class=\"qf\"><i>V</i><sub>p</sub></span>."
    },
    {
     "tx": "0,7 V",
     "ok": 0,
     "x": "Ce serait un écrêteur sans source <span class=\"qf\"><i>V</i><sub>p</sub></span>."
    },
    {
     "tx": "5 V : rien n’est coupé.",
     "ok": 0,
     "x": "Comme <span class=\"qf\"><i>V</i><sub>m</sub></span> = 5 V dépasse 2,7 V, la diode conduit pendant 32 % de la période."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-ecreteurs",
     "s": "§ 3.5.6 Écrêteurs"
    },
    {
     "h": "ch3.html#c3-fig-ecreteur",
     "s": "Figure 3.9"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q3-12",
   "t": "E",
   "q": "Régulateur à diode Zener (figure 3.10). Dans quel pire cas le courant de la Zener est-il le plus faible, ce qui fixe la valeur maximale de <span class=\"qf\"><i>R</i><sub>S</sub></span> ?",
   "o": [
    {
     "tx": "Entrée minimale et charge maximale.",
     "ok": 1,
     "x": "<span class=\"qf\"><i>I</i><sub>Z</sub> = (<i>V</i><sub>e</sub> − <i>V</i><sub>Z</sub>)/<i>R</i><sub>S</sub> − <i>I</i><sub>L</sub></span> : il est le plus petit quand <span class=\"qf\"><i>V</i><sub>e</sub></span> est faible et <span class=\"qf\"><i>I</i><sub>L</sub></span> grand. Il doit rester au-dessus de <span class=\"qf\"><i>I</i><sub>Z,min</sub></span>."
    },
    {
     "tx": "Entrée maximale et charge débranchée.",
     "ok": 0,
     "x": "C’est l’autre pire cas, celui de la puissance maximale, qui fixe la valeur minimale de <span class=\"qf\"><i>R</i><sub>S</sub></span>."
    },
    {
     "tx": "Toujours au point nominal.",
     "ok": 0,
     "x": "Une conception sûre regarde les extrêmes, pas le point nominal."
    },
    {
     "tx": "Le courant de la Zener ne dépend pas de la charge.",
     "ok": 0,
     "x": "Si : la diode absorbe ce que la charge ne prend pas. Plus la charge demande, moins il reste pour elle."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-zener",
     "s": "§ 3.5.7 Régulateur à diode Zener"
    },
    {
     "h": "ch3.html#c3-fig-zener",
     "s": "Figure 3.10"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q3-13",
   "t": "A",
   "q": "Régulateur de la figure 3.10 (<span class=\"qf\"><i>V</i><sub>Z</sub></span> = 10 V, <span class=\"qf\"><i>R</i><sub>S</sub></span> = 220 Ω, <span class=\"qf\"><i>R</i><sub>L</sub></span> = 1 kΩ). L’entrée tombe à 11 V. Que se passe-t-il ?",
   "o": [
    {
     "tx": "La Zener est bloquée : la sortie n’est qu’un diviseur, ≈ 9 V, et il n’y a plus de régulation.",
     "ok": 1,
     "x": "Sans la diode, la sortie vaudrait <span class=\"qf\"><i>V</i><sub>e</sub> <i>R</i><sub>L</sub>/(<i>R</i><sub>S</sub> + <i>R</i><sub>L</sub>)</span> ≈ 9,0 V < <span class=\"qf\"><i>V</i><sub>Z</sub></span>. La régulation ne commence qu’au-dessus de 12,2 V."
    },
    {
     "tx": "La sortie reste à 10 V.",
     "ok": 0,
     "x": "La Zener ne peut fixer <span class=\"qf\"><i>V</i><sub>Z</sub></span> que si le circuit est capable de lui amener cette tension."
    },
    {
     "tx": "La sortie vaut 11 V.",
     "ok": 0,
     "x": "<span class=\"qf\"><i>R</i><sub>S</sub></span> et <span class=\"qf\"><i>R</i><sub>L</sub></span> forment un diviseur : une partie de la tension tombe dans <span class=\"qf\"><i>R</i><sub>S</sub></span>."
    },
    {
     "tx": "La Zener conduit en direct.",
     "ok": 0,
     "x": "Elle est polarisée en inverse, simplement en dessous de sa tension de claquage."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-zener",
     "s": "§ 3.5.7, l’état de la diode"
    },
    {
     "h": "ch3.html#c3-fig-zener",
     "s": "Figure 3.10"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q3-14",
   "t": "E",
   "q": "LED qui transmet de la musique (figures 3.11 et 3.12) : <span class=\"qf\"><i>E</i><sub>0</sub></span> = 5 V, <span class=\"qf\"><i>V</i><sub>Q</sub></span> = 1,9 V, <span class=\"qf\"><i>I</i><sub>Q</sub></span> = 10 mA, <span class=\"qf\"><i>nV</i><sub>T</sub></span> = 50 mV, <span class=\"qf\"><i>R</i></span> = 310 Ω. Quelle variation de courant donne un signal de 50 mV ?",
   "o": [
    {
     "tx": "Environ 0,16 mA",
     "ok": 1,
     "x": "<span class=\"qf\"><i>r</i><sub>d</sub> = <i>nV</i><sub>T</sub>/<i>I</i><sub>Q</sub></span> = 5 Ω ; <span class=\"qf\">δ<i>i</i> = <i>e</i><sub>s</sub>/(<i>R</i> + <i>r</i><sub>d</sub>)</span> = 50 mV / 315 Ω ≈ 0,16 mA, petite devant 10 mA."
    },
    {
     "tx": "Environ 10 mA",
     "ok": 0,
     "x": "C’est le courant de polarisation <span class=\"qf\"><i>I</i><sub>Q</sub></span>, fixé par le problème continu, pas la variation."
    },
    {
     "tx": "Zéro : 50 mV est bien en dessous du seuil de la LED.",
     "ok": 0,
     "x": "C’est vrai sans polarisation. Avec <span class=\"qf\"><i>E</i><sub>0</sub></span>, la LED est déjà au point <span class=\"qf\"><i>Q</i></span> et répond au moindre signal."
    },
    {
     "tx": "Environ 1 mA",
     "ok": 0,
     "x": "On a divisé 50 mV par <span class=\"qf\"><i>nV</i><sub>T</sub></span> ou oublié <span class=\"qf\"><i>R</i></span> ; le signal voit <span class=\"qf\"><i>R</i> + <i>r</i><sub>d</sub></span> en série."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-cas1",
     "s": "§ 3.6 Étude de cas 1"
    },
    {
     "h": "ch3.html#c3-fig-led-dcac",
     "s": "Figure 3.11"
    },
    {
     "h": "ch3.html#c3-fig-led",
     "s": "Figure 3.12"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q3-15",
   "t": "A",
   "q": "Isoler l’entrée de la polarisation (figure 3.13). Que fait un condensateur de couplage <span class=\"qf\"><i>C</i><sub>c</sub></span> ?",
   "o": [
    {
     "tx": "Il bloque le continu et laisse passer le signal au-dessus de <span class=\"qf\"><i>f</i><sub>c</sub> = 1/(2π<i>R</i><sub>eq</sub><i>C</i>)</span>.",
     "ok": 1,
     "x": "Circuit ouvert en continu, court-circuit au-dessus de sa fréquence de coupure. Le transformateur, lui, ajoute l’isolement galvanique mais ne transmet pas le continu."
    },
    {
     "tx": "Il laisse passer le continu et bloque le signal.",
     "ok": 0,
     "x": "C’est le comportement inverse, celui d’une inductance en série."
    },
    {
     "tx": "Il amplifie le signal.",
     "ok": 0,
     "x": "Un condensateur est passif : il ne peut pas amplifier."
    },
    {
     "tx": "Il assure l’isolement galvanique, comme un transformateur.",
     "ok": 0,
     "x": "Il bloque le continu, mais les deux côtés restent reliés électriquement ; seul le transformateur isole galvaniquement."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-couplage",
     "s": "§ 3.6.3 Défi"
    },
    {
     "h": "ch3.html#c3-fig-couplage",
     "s": "Figure 3.13"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q3-16",
   "t": "E",
   "q": "Pont de Graetz (figure 3.14) attaqué par un signal de 100 mV crête. Que donne-t-il ?",
   "o": [
    {
     "tx": "Rien : <span class=\"qf\">|<i>v</i>|</span> reste toujours inférieur à <span class=\"qf\">2<i>V</i><sub>0</sub></span> ≈ 1,4 V.",
     "ok": 1,
     "x": "Le pont fonctionne pour de grandes tensions et donne <span class=\"qf\">|<i>v</i><sub>e</sub>| − 2<i>V</i><sub>0</sub></span>. Le modèle à seuil prédit que rien ne sort, et la mesure le confirme."
    },
    {
     "tx": "Un signal redressé de 100 mV crête.",
     "ok": 0,
     "x": "Ce serait vrai de diodes idéales. Avec deux seuils en série, rien ne passe."
    },
    {
     "tx": "Un signal redressé de 100 mV − 0,7 V.",
     "ok": 0,
     "x": "Le résultat serait négatif : la diode reste bloquée."
    },
    {
     "tx": "Un bon résultat avec des diodes Schottky.",
     "ok": 0,
     "x": "Une Schottky à 0,3 V ne suffit pas non plus à 100 mV. Il faut changer de principe."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-graetz",
     "s": "§ 3.7.1 Pont de Graetz"
    },
    {
     "h": "ch3.html#c3-fig-graetz",
     "s": "Figure 3.14"
    },
    {
     "h": "ch3.html#sec-3-7-2",
     "s": "§ 3.7.2"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q3-17",
   "t": "A",
   "q": "Redresseur de précision (figures 3.15 et 3.16). Comment parvient-il à redresser 100 mV ?",
   "o": [
    {
     "tx": "La diode est dans la boucle de rétroaction de l’amplificateur : son seuil est divisé par le gain, <span class=\"qf\"><i>V</i><sub>0</sub>/<i>A</i></span> ≈ 7 µV.",
     "ok": 1,
     "x": "Diode bloquée, l’amplificateur est en comparateur ; dès qu’elle conduit, la boucle se ferme et <span class=\"qf\"><i>v</i><sub>s</sub> ≃ <i>v</i><sub>e</sub></span>. Le seuil est toujours là, mais divisé par le gain."
    },
    {
     "tx": "Il utilise une diode Schottky à faible seuil.",
     "ok": 0,
     "x": "Même 0,3 V reste plus grand que 100 mV : changer de diode ne suffit pas."
    },
    {
     "tx": "L’amplificateur multiplie le signal par <span class=\"qf\"><i>A</i></span> avant la diode, et la sortie vaut <span class=\"qf\"><i>A</i> <i>v</i><sub>e</sub></span>.",
     "ok": 0,
     "x": "La sortie suit <span class=\"qf\"><i>v</i><sub>e</sub></span> (<span class=\"qf\"><i>v</i><sub>s</sub> ≃ <i>v</i><sub>e</sub></span>) : c’est la rétroaction négative qui fixe le résultat, pas le gain <span class=\"qf\"><i>A</i></span>."
    },
    {
     "tx": "Il supprime la diode.",
     "ok": 0,
     "x": "La diode est indispensable : c’est elle qui ne laisse passer qu’une alternance."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-precision",
     "s": "§ 3.7.3 Le redresseur de précision"
    },
    {
     "h": "ch3.html#c3-fig-precision",
     "s": "Figure 3.15"
    },
    {
     "h": "ch3.html#c3-fig-precision-sim",
     "s": "Figure 3.16"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q3-18",
   "t": "A",
   "q": "Détection synchrone (figures 3.17 et 3.18). Pourquoi retrouve-t-elle un signal de 10 µV noyé dans un bruit dix fois plus grand ?",
   "o": [
    {
     "tx": "On multiplie par une référence à la fréquence du signal, puis on filtre : le signal en phase devient une composante continue, le bruit non corrélé se moyenne à zéro.",
     "ok": 1,
     "x": "Le filtre ne garde qu’une bande équivalente <span class=\"qf\">Δ<i>f</i> ≈ 1/(4<i>RC</i>)</span> : 2,5 Hz pour <span class=\"qf\"><i>RC</i></span> = 0,1 s, au lieu de plusieurs kilohertz."
    },
    {
     "tx": "Un redresseur de précision suffit, il est assez sensible.",
     "ok": 0,
     "x": "Il redresserait aussi le bruit, qui masquerait tout."
    },
    {
     "tx": "On amplifie beaucoup plus le signal que le bruit.",
     "ok": 0,
     "x": "Un amplificateur amplifie signal et bruit de la même façon."
    },
    {
     "tx": "Le filtre supprime la fréquence du signal et ne garde que le bruit.",
     "ok": 0,
     "x": "C’est l’inverse : après multiplication, le signal est devenu du continu, que le passe-bas conserve."
    }
   ],
   "l": [
    {
     "h": "ch3.html#c3-sec-synchrone",
     "s": "§ 3.7.4"
    },
    {
     "h": "ch3.html#c3-fig-lockin",
     "s": "Figure 3.17"
    },
    {
     "h": "ch3.html#c3-fig-lockin-sim",
     "s": "Figure 3.18"
    }
   ],
   "c": 1,
   "ext": 1
  }
 ]
});
