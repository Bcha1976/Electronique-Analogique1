/* Banque de questions EA1, chapitre 5. Format : voir assets/eval.js (en-tête). */
EA1.banque(5, {
 "titre": "Les trois montages amplificateurs de base",
 "idee": "Trois bornes, deux ports : une borne est commune, d’où trois montages. L’émetteur commun amplifie la puissance, le collecteur commun le courant, la base commune la tension. Une seule méthode : superposition, circuit alternatif, quadripôle. Un étage devient trois nombres, <span class=\"qf\"><i>A</i><sub>v0</sub></span>, <span class=\"qf\"><i>R</i><sub>in</sub></span> et <span class=\"qf\"><i>R</i><sub>out</sub></span>, et le gain à vide n’est jamais celui que l’on obtient.",
 "minutes": 25,
 "tirage": 10,
 "items": [
  {
   "id": "q5-1",
   "t": "E",
   "q": "Les trois montages (figure 5.1). Lequel amplifie la tension sans amplifier le courant ?",
   "o": [
    {
     "tx": "La base commune.",
     "ok": 1,
     "x": "Courant d’entrée <span class=\"qf\"><i>i</i><sub>E</sub></span>, courant de sortie <span class=\"qf\"><i>i</i><sub>C</sub> = α<i>i</i><sub>E</sub></span> : pas de gain en courant. Mais l’entrée voit une très faible résistance et la sortie <span class=\"qf\"><i>R</i><sub>C</sub></span> : la tension est amplifiée, sans inversion."
    },
    {
     "tx": "L’émetteur commun.",
     "ok": 0,
     "x": "Il amplifie la tension et le courant, donc la puissance, avec inversion."
    },
    {
     "tx": "Le collecteur commun.",
     "ok": 0,
     "x": "C’est l’inverse : il amplifie le courant (<span class=\"qf\">β + 1</span>), avec un gain en tension voisin de 1."
    },
    {
     "tx": "Aucun : un transistor amplifie toujours les deux.",
     "ok": 0,
     "x": "Le tableau 5.1 montre que chaque montage amplifie une grandeur différente."
    }
   ],
   "l": [
    {
     "h": "ch5.html#c5-sec-trois",
     "s": "§ 5.1 Trois façons de brancher un transistor"
    },
    {
     "h": "ch5.html#c5-fig-trois",
     "s": "Figure 5.1"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q5-2",
   "t": "E",
   "q": "Condensateur de couplage (figure 5.2). Comment isole-t-il la polarisation du signal ?",
   "o": [
    {
     "tx": "Circuit ouvert pour le continu, court-circuit pour le signal : la polarisation de la base reste celle du pont, et le signal s’y ajoute.",
     "ok": 1,
     "x": "Son impédance <span class=\"qf\">1/(<i>jC</i>ω)</span> est infinie en continu et négligeable à la fréquence du signal. On dimensionne <span class=\"qf\"><i>C</i></span> pour que sa coupure soit bien plus basse que le signal utile."
    },
    {
     "tx": "Court-circuit pour le continu, circuit ouvert pour le signal.",
     "ok": 0,
     "x": "C’est le comportement inverse, celui d’une inductance."
    },
    {
     "tx": "Il supprime le continu partout, y compris sur la base.",
     "ok": 0,
     "x": "Il bloque seulement le continu de la source ; la base garde la tension imposée par le pont."
    },
    {
     "tx": "Il amplifie le signal avant la base.",
     "ok": 0,
     "x": "Un condensateur est passif : il n’amplifie pas."
    }
   ],
   "l": [
    {
     "h": "ch5.html#c5-sec-couplage",
     "s": "§ 5.2 Couplage et découplage"
    },
    {
     "h": "ch5.html#c5-fig-couplage",
     "s": "Figure 5.2"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q5-3",
   "t": "A",
   "q": "Pourquoi le condensateur de découplage <span class=\"qf\"><i>C</i><sub>E</sub></span> (≈ 100 µF) est-il bien plus gros que le condensateur de couplage <span class=\"qf\"><i>C</i><sub>1</sub></span> (10 µF) ?",
   "o": [
    {
     "tx": "Parce que la résistance vue depuis l’émetteur est très faible, de l’ordre de <span class=\"qf\"><i>r</i><sub>e</sub></span> : il faut une grande capacité pour la même fréquence de coupure.",
     "ok": 1,
     "x": "<span class=\"qf\"><i>f</i><sub>L</sub> = 1/(2π<i>RC</i>)</span>. Vue de l’émetteur, la résistance de la source est divisée par β + 1 ; pour <span class=\"qf\"><i>C</i><sub>1</sub></span>, elle est de l’ordre de 2,6 kΩ."
    },
    {
     "tx": "Parce qu’il supporte une tension plus élevée.",
     "ok": 0,
     "x": "La tension continue sur <span class=\"qf\"><i>R</i><sub>E</sub></span> est faible ; ce n’est pas ce qui fixe la capacité."
    },
    {
     "tx": "Parce qu’il laisse passer le continu.",
     "ok": 0,
     "x": "Comme tout condensateur, il bloque le continu ; c’est pourquoi <span class=\"qf\"><i>R</i><sub>E</sub></span> agit encore pour la polarisation."
    },
    {
     "tx": "Par habitude : un condensateur de 10 µF suffirait.",
     "ok": 0,
     "x": "Avec 10 µF, la coupure basse monterait d’un facteur 10, vers 570 Hz."
    }
   ],
   "l": [
    {
     "h": "ch5.html#c5-sec-dimC",
     "s": "§ 5.2.6 Dimensionner un condensateur"
    }
   ]
  },
  {
   "id": "q5-4",
   "t": "E",
   "q": "Quadripôle d’un émetteur commun (figure 5.3) : <span class=\"qf\"><i>A</i><sub>v0</sub></span> = −106, <span class=\"qf\"><i>R</i><sub>in</sub></span> = 1,62 kΩ, <span class=\"qf\"><i>R</i><sub>out</sub></span> = 2,14 kΩ, avec <span class=\"qf\"><i>R</i><sub>s</sub> = <i>R</i><sub>L</sub></span> = 1 kΩ. Quel est le gain global <span class=\"qf\"><i>v</i><sub>o</sub>/<i>v</i><sub>s</sub></span> ?",
   "o": [
    {
     "tx": "Environ −21",
     "ok": 1,
     "x": "<span class=\"qf\"><i>v</i><sub>o</sub>/<i>v</i><sub>s</sub> = <i>R</i><sub>in</sub>/(<i>R</i><sub>s</sub> + <i>R</i><sub>in</sub>) <i>A</i><sub>v0</sub> <i>R</i><sub>L</sub>/(<i>R</i><sub>L</sub> + <i>R</i><sub>out</sub>)</span> = 0,618 × (−106) × 0,318 ≈ −21."
    },
    {
     "tx": "−106",
     "ok": 0,
     "x": "C’est le gain à vide. Le gain à vide n’est jamais celui que l’on obtient : la source et la charge le diminuent."
    },
    {
     "tx": "Environ −34",
     "ok": 0,
     "x": "C’est le gain en charge <span class=\"qf\"><i>A</i><sub>vL</sub></span> ; il manque le diviseur d’entrée."
    },
    {
     "tx": "Environ −66",
     "ok": 0,
     "x": "On n’a appliqué que le diviseur d’entrée ; il manque celui de la sortie."
    }
   ],
   "l": [
    {
     "h": "ch5.html#c5-sec-methode",
     "s": "§ 5.3 La méthode commune"
    },
    {
     "h": "ch5.html#c5-fig-quadripole",
     "s": "Figure 5.3"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q5-5",
   "t": "E",
   "q": "Émetteur commun (figure 5.4), pont <span class=\"qf\"><i>R</i><sub>B</sub> = <i>R</i><sub>1</sub> ‖ <i>R</i><sub>2</sub></span> ≈ 8,25 kΩ et <span class=\"qf\"><i>r</i><sub>π</sub></span> ≈ 2,01 kΩ. Que vaut sa résistance d’entrée ?",
   "o": [
    {
     "tx": "<span class=\"qf\"><i>R</i><sub>B</sub> ‖ <i>r</i><sub>π</sub></span> ≈ 1,62 kΩ",
     "ok": 1,
     "x": "Dans le circuit alternatif, <span class=\"qf\"><i>R</i><sub>1</sub></span> et <span class=\"qf\"><i>R</i><sub>2</sub></span> vont à la masse et se retrouvent en parallèle avec <span class=\"qf\"><i>r</i><sub>π</sub></span>. Le pont, utile pour la polarisation, abaisse <span class=\"qf\"><i>R</i><sub>in</sub></span>."
    },
    {
     "tx": "<span class=\"qf\"><i>r</i><sub>π</sub></span> ≈ 2,01 kΩ",
     "ok": 0,
     "x": "On a oublié le pont diviseur, qui est en parallèle à l’entrée pour le signal."
    },
    {
     "tx": "<span class=\"qf\"><i>R</i><sub>B</sub></span> ≈ 8,25 kΩ",
     "ok": 0,
     "x": "On a oublié le transistor, vu de la base comme <span class=\"qf\"><i>r</i><sub>π</sub></span>."
    },
    {
     "tx": "<span class=\"qf\">(β + 1)<i>R</i><sub>E</sub></span> ≈ 100 kΩ",
     "ok": 0,
     "x": "<span class=\"qf\"><i>R</i><sub>E</sub></span> est découplée : pour le signal, l’émetteur est à la masse."
    }
   ],
   "l": [
    {
     "h": "ch5.html#c5-sec-ce",
     "s": "§ 5.4 Émetteur commun"
    },
    {
     "h": "ch5.html#c5-fig-ce",
     "s": "Figure 5.4"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q5-6",
   "t": "E",
   "q": "On supprime le condensateur <span class=\"qf\"><i>C</i><sub>E</sub></span> de l’émetteur commun (<span class=\"qf\"><i>R</i><sub>E</sub></span> = 1 kΩ non découplée). Que se passe-t-il ?",
   "o": [
    {
     "tx": "Le gain tombe vers <span class=\"qf\">−<i>R</i><sub>C</sub>/<i>R</i><sub>E</sub></span> ≈ −2,1 et <span class=\"qf\"><i>R</i><sub>in</sub></span> monte à 7,6 kΩ : on échange du gain contre de la stabilité et de la linéarité.",
     "ok": 1,
     "x": "C’est une rétroaction locale : le gain est fixé par deux résistances, plus par <span class=\"qf\"><i>g</i><sub>m</sub></span>, donc plus par <span class=\"qf\"><i>I</i><sub>C</sub></span> ni par la température."
    },
    {
     "tx": "Le gain augmente, puisque <span class=\"qf\"><i>R</i><sub>E</sub></span> s’ajoute à <span class=\"qf\"><i>R</i><sub>C</sub></span>.",
     "ok": 0,
     "x": "<span class=\"qf\"><i>R</i><sub>E</sub></span> s’oppose à la variation de <span class=\"qf\"><i>v</i><sub>BE</sub></span> : elle réduit le gain."
    },
    {
     "tx": "Rien ne change pour le signal.",
     "ok": 0,
     "x": "Sans <span class=\"qf\"><i>C</i><sub>E</sub></span>, <span class=\"qf\"><i>R</i><sub>E</sub></span> reste dans le circuit alternatif."
    },
    {
     "tx": "Le point de repos <span class=\"qf\"><i>Q</i></span> change.",
     "ok": 0,
     "x": "<span class=\"qf\"><i>C</i><sub>E</sub></span> est ouvert en continu : sa suppression ne change pas la polarisation."
    }
   ],
   "l": [
    {
     "h": "ch5.html#c5-sec-RE",
     "s": "§ 5.4.3 Quand <span class=\"qf\"><i>R</i><sub>E</sub></span> n’est pas découplée"
    }
   ],
   "c": 1
  },
  {
   "id": "q5-7",
   "t": "E",
   "q": "Excursion du signal (figure 5.5). Dans le plan <span class=\"qf\">(<i>v</i><sub>CE</sub>, <i>i</i><sub>C</sub>)</span>, quelle droite le point de fonctionnement instantané parcourt-il ?",
   "o": [
    {
     "tx": "La droite de charge dynamique, de pente <span class=\"qf\">−1/(<i>R</i><sub>C</sub> ‖ <i>R</i><sub>L</sub>)</span>, qui passe par <span class=\"qf\"><i>Q</i></span>.",
     "ok": 1,
     "x": "Pour le signal, <span class=\"qf\"><i>C</i><sub>E</sub></span> court-circuite <span class=\"qf\"><i>R</i><sub>E</sub></span> et <span class=\"qf\"><i>C</i><sub>2</sub></span> met <span class=\"qf\"><i>R</i><sub>L</sub></span> en parallèle avec <span class=\"qf\"><i>R</i><sub>C</sub></span> : 687,5 Ω au lieu de 3,2 kΩ. La droite dynamique est presque cinq fois plus raide."
    },
    {
     "tx": "La droite de charge statique, de pente <span class=\"qf\">−1/(<i>R</i><sub>C</sub> + <i>R</i><sub>E</sub>)</span>.",
     "ok": 0,
     "x": "C’est la droite du continu. Elle n’est parcourue par le signal que si celui-ci voit la même résistance que la polarisation."
    },
    {
     "tx": "Une droite horizontale à <span class=\"qf\"><i>I</i><sub>CQ</sub></span>.",
     "ok": 0,
     "x": "Le courant de collecteur varie avec le signal : c’est ce qui produit la sortie."
    },
    {
     "tx": "Une droite verticale à <span class=\"qf\"><i>V</i><sub>CEQ</sub></span>.",
     "ok": 0,
     "x": "La tension de sortie varie aussi ; le point se déplace le long d’une droite inclinée."
    }
   ],
   "l": [
    {
     "h": "ch5.html#c5-sec-excursion",
     "s": "§ 5.5 La droite de charge dynamique"
    },
    {
     "h": "ch5.html#c5-fig-excursion",
     "s": "Figure 5.5"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q5-8",
   "t": "E",
   "q": "Émetteur commun sans résistance d’émetteur (figure 5.6). Qu’est-ce qui limite d’abord l’amplitude utile de la sortie ?",
   "o": [
    {
     "tx": "La distorsion : atteindre le blocage demanderait <span class=\"qf\"><i>v̂</i><sub>be</sub> ≈ <i>V</i><sub>T</sub></span>, alors que le modèle linéaire exige <span class=\"qf\"><i>v̂</i><sub>be</sub> ≪ <i>V</i><sub>T</sub></span>.",
     "ok": 1,
     "x": "À 12 mV en entrée, la sortie est déjà déformée de 5 % ; à 42 mV, elle est très asymétrique. Le palier franc du blocage n’apparaît que vers 0,3 V."
    },
    {
     "tx": "L’écrêtage, qui arrive avant toute distorsion.",
     "ok": 0,
     "x": "C’est l’idée intuitive, et elle est fausse ici : l’exponentielle déforme la sortie bien avant que le transistor ne se bloque."
    },
    {
     "tx": "La saturation, toujours atteinte la première.",
     "ok": 0,
     "x": "Dans cet exemple, la marge vers la saturation (7,7 V) est bien plus grande que celle vers le blocage (0,88 V)."
    },
    {
     "tx": "Rien : le modèle petit signal ne connaît pas de limite.",
     "ok": 0,
     "x": "Le modèle n’en connaît pas, mais le transistor, si. Le quadripôle dit « combien », pas « jusqu’où »."
    }
   ],
   "l": [
    {
     "h": "ch5.html#sec-5-5-3",
     "s": "§ 5.5.3 La distorsion arrive avant l’écrêtage"
    },
    {
     "h": "ch5.html#c5-fig-excursion-temps",
     "s": "Figure 5.6"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q5-9",
   "t": "A",
   "q": "Placer <span class=\"qf\"><i>Q</i></span> au milieu de la droite de charge statique égalise-t-il toujours les marges vers le blocage et la saturation ?",
   "o": [
    {
     "tx": "Non : seulement si le signal voit la même résistance que le continu (<span class=\"qf\"><i>R</i><sub>ac</sub> = <i>R</i><sub>C</sub> + <i>R</i><sub>E</sub></span>), comme dans le montage générique.",
     "ok": 1,
     "x": "Avec une charge couplée par condensateur ou une <span class=\"qf\"><i>R</i><sub>E</sub></span> découplée, le signal parcourt la droite dynamique ; au milieu <span class=\"qf\"><i>M</i></span> de la droite statique, les marges seraient 1,29 V et 5,8 V."
    },
    {
     "tx": "Oui, c’est la règle générale.",
     "ok": 0,
     "x": "C’est une règle du chapitre 4 valable dans un seul cas ; le chapitre 5 en montre la limite."
    },
    {
     "tx": "Oui, à condition de découpler <span class=\"qf\"><i>R</i><sub>E</sub></span>.",
     "ok": 0,
     "x": "Découpler <span class=\"qf\"><i>R</i><sub>E</sub></span> fait justement différer les deux droites."
    },
    {
     "tx": "Non, il faut toujours placer <span class=\"qf\"><i>Q</i></span> près de la saturation.",
     "ok": 0,
     "x": "Le choix de <span class=\"qf\"><i>Q</i></span> est un compromis entre dynamique, consommation, gain et stabilité, pas une règle fixe."
    }
   ],
   "l": [
    {
     "h": "ch5.html#sec-5-5-4",
     "s": "§ 5.5.4 Où placer <span class=\"qf\"><i>Q</i></span> ?"
    },
    {
     "h": "ch5.html#c5-fig-excursion",
     "s": "Figure 5.5"
    }
   ]
  },
  {
   "id": "q5-10",
   "t": "E",
   "q": "Collecteur commun (figure 5.7). Son gain en tension vaut environ 1. Est-il pour autant inutile ?",
   "o": [
    {
     "tx": "Non : c’est un transformateur d’impédance. Vue de l’entrée, la charge est multipliée par β + 1 ; vue de la sortie, la source est divisée par β + 1.",
     "ok": 1,
     "x": "Chargé par 100 Ω, il présente encore 4,7 kΩ et garde un gain de 0,82, là où un émetteur commun s’écroulerait."
    },
    {
     "tx": "Oui : un gain de 1 ne sert à rien.",
     "ok": 0,
     "x": "C’est une idée fausse répandue. Il ne gagne pas en tension, mais il évite de perdre le gain des autres étages."
    },
    {
     "tx": "Il sert seulement à inverser le signal.",
     "ok": 0,
     "x": "Le collecteur commun n’inverse pas ; c’est l’émetteur commun qui inverse."
    },
    {
     "tx": "Il sert à amplifier la tension aux hautes fréquences.",
     "ok": 0,
     "x": "Ce rôle revient à la base commune."
    }
   ],
   "l": [
    {
     "h": "ch5.html#c5-sec-cc",
     "s": "§ 5.6 Collecteur commun"
    },
    {
     "h": "ch5.html#c5-fig-cc",
     "s": "Figure 5.7"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q5-11",
   "t": "E",
   "q": "Base commune (figure 5.8) : <span class=\"qf\"><i>A</i><sub>v0</sub></span> = +106, comme l’émetteur commun en valeur. Pourquoi son gain global <span class=\"qf\"><i>v</i><sub>o</sub>/<i>v</i><sub>s</sub></span> n’est-il que de 0,65 avec une source de 1 kΩ ?",
   "o": [
    {
     "tx": "Sa résistance d’entrée, ≈ 20 Ω, est très faible : seuls 2 % du signal de la source arrivent à l’étage.",
     "ok": 1,
     "x": "La base commune convient aux sources de faible résistance (antenne de 50 Ω, capteur de courant) et aux hautes fréquences."
    },
    {
     "tx": "Parce que la base commune bat l’émetteur commun en gain, mais seulement à vide.",
     "ok": 0,
     "x": "Les deux ont le même gain à vide ; en pratique, avec une source résistive, la base commune perd presque tout."
    },
    {
     "tx": "Parce que son gain est négatif.",
     "ok": 0,
     "x": "Il est positif : la sortie est en phase avec l’entrée."
    },
    {
     "tx": "À cause de <span class=\"qf\"><i>r</i><sub>o</sub></span>.",
     "ok": 0,
     "x": "<span class=\"qf\"><i>r</i><sub>o</sub></span> ne change le gain que de quelques pour cent ; c’est le diviseur d’entrée qui écrase le signal."
    }
   ],
   "l": [
    {
     "h": "ch5.html#c5-sec-cb",
     "s": "§ 5.7 Base commune"
    },
    {
     "h": "ch5.html#c5-fig-cb",
     "s": "Figure 5.8"
    },
    {
     "h": "ch5.html#c5-sec-synthese",
     "s": "§ 5.8"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q5-12",
   "t": "E",
   "q": "Cascade (figure 5.9) : un émetteur commun seul, chargé par 100 Ω, donne <span class=\"qf\"><i>v</i><sub>o</sub>/<i>v</i><sub>s</sub></span> ≈ −2,9. En intercalant un collecteur commun, on obtient ≈ −37. Pourquoi ?",
   "o": [
    {
     "tx": "Le collecteur commun présente 4,7 kΩ à l’émetteur commun au lieu de 100 Ω : celui-ci retrouve un gain de −73, et le suiveur transmet 0,82.",
     "ok": 1,
     "x": "Le gain global est le produit des gains, corrigés des diviseurs aux interfaces : 0,618 × (−73) × 0,82 ≈ −37. Chaque étage fait ce qu’il sait faire."
    },
    {
     "tx": "Parce que le collecteur commun ajoute un gain en tension d’environ 13.",
     "ok": 0,
     "x": "Son gain en tension est inférieur à 1. Il améliore le gain de l’étage précédent en le déchargeant."
    },
    {
     "tx": "Parce que les gains des étages s’additionnent.",
     "ok": 0,
     "x": "Les gains se multiplient (ils s’additionnent seulement en décibels)."
    },
    {
     "tx": "Il faut refaire l’analyse complète des deux transistors pour l’expliquer.",
     "ok": 0,
     "x": "C’est justement ce que le quadripôle évite : trois nombres par étage suffisent."
    }
   ],
   "l": [
    {
     "h": "ch5.html#c5-sec-cascade",
     "s": "§ 5.9 Étages en cascade"
    },
    {
     "h": "ch5.html#c5-fig-cascade",
     "s": "Figure 5.9"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q5-13",
   "t": "A",
   "q": "Modèle de Giacoletto (figures 5.10 et 5.11). Le transistor a <span class=\"qf\"><i>f</i><sub>T</sub></span> = 300 MHz, mais l’émetteur commun coupe vers 2,7 MHz. Pourquoi ?",
   "o": [
    {
     "tx": "Effet Miller : <span class=\"qf\"><i>C</i><sub>μ</sub></span> relie l’entrée et la sortie inverseuse, et compte pour <span class=\"qf\"><i>C</i><sub>μ</sub>(1 + |<i>A</i><sub>v</sub>|)</span> vu de l’entrée (≈ 94 pF au total).",
     "ok": 1,
     "x": "Le gain se paie en bande passante. C’est pourquoi la base commune, sans effet Miller, est l’étage des hautes fréquences, et pourquoi le cascode est rapide."
    },
    {
     "tx": "À cause des condensateurs de couplage et de découplage.",
     "ok": 0,
     "x": "Ils fixent la coupure basse <span class=\"qf\"><i>f</i><sub>L</sub></span> (≈ 57 Hz), pas la coupure haute."
    },
    {
     "tx": "Parce que <span class=\"qf\"><i>r</i><sub>o</sub></span> décroît avec la fréquence.",
     "ok": 0,
     "x": "Le modèle ne fait pas dépendre <span class=\"qf\"><i>r</i><sub>o</sub></span> de la fréquence ; ce sont les capacités <span class=\"qf\"><i>C</i><sub>π</sub></span> et <span class=\"qf\"><i>C</i><sub>μ</sub></span> qui comptent."
    },
    {
     "tx": "Parce que <span class=\"qf\"><i>f</i><sub>T</sub></span> est la fréquence de coupure de tout étage.",
     "ok": 0,
     "x": "<span class=\"qf\"><i>f</i><sub>T</sub></span> est la fréquence où le gain en courant du transistor vaut 1 ; un étage à gain élevé coupe bien plus bas."
    }
   ],
   "l": [
    {
     "h": "ch5.html#c5-sec-hf",
     "s": "§ 5.10 Hautes fréquences"
    },
    {
     "h": "ch5.html#c5-fig-giacoletto",
     "s": "Figure 5.10"
    },
    {
     "h": "ch5.html#c5-fig-bode",
     "s": "Figure 5.11"
    }
   ],
   "c": 1,
   "ext": 1
  }
 ]
});
