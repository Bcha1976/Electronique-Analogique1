/* Banque de questions EA1, chapitre 2. Format : voir assets/eval.js (en-tête). */
EA1.banque(2, {
 "titre": "Analyse temporelle des circuits linéaires",
 "idee": "Que se passe-t-il quand les grandeurs varient dans le temps ? Sur un simple RC, le chapitre montre quatre méthodes (mesurer, équation différentielle, calcul pas à pas, Fourier et phaseurs), prolongées par Laplace. Aucune n’est toujours la meilleure. Avec des seuils, l’analyse n’est plus systématique : on suit le circuit état par état. Le chapitre 2 donne une carte ; Fourier et Laplace sont approfondis dans d’autres modules.",
 "minutes": 15,
 "tirage": 8,
 "items": [
  {
   "id": "q2-1",
   "t": "E",
   "q": "RC excité par un échelon <span class=\"qf\"><i>U</i></span> (figure 2.3). Que vaut <span class=\"qf\"><i>u</i><sub>C</sub></span> à l’instant <span class=\"qf\"><i>t</i> = τ = <i>RC</i></span> ?",
   "o": [
    {
     "tx": "Environ 63 % de <span class=\"qf\"><i>U</i></span>",
     "ok": 1,
     "x": "<span class=\"qf\"><i>u</i><sub>C</sub> = <i>U</i>(1 − <i>e</i><sup>−1</sup>)</span> ≈ 0,63 <span class=\"qf\"><i>U</i></span>. La tangente à l’origine atteint <span class=\"qf\"><i>U</i></span> exactement en <span class=\"qf\"><i>t</i> = τ</span> : <span class=\"qf\">τ</span> mesure la rapidité de l’évolution."
    },
    {
     "tx": "50 % de <span class=\"qf\"><i>U</i></span>",
     "ok": 0,
     "x": "La moitié est atteinte plus tôt, vers 0,69 <span class=\"qf\">τ</span>. Le nombre à retenir pour <span class=\"qf\">τ</span> est 63 %."
    },
    {
     "tx": "99,3 % de <span class=\"qf\"><i>U</i></span>",
     "ok": 0,
     "x": "C’est la valeur à 5 <span class=\"qf\">τ</span>, quand la charge est pratiquement terminée."
    },
    {
     "tx": "37 % de <span class=\"qf\"><i>U</i></span>",
     "ok": 0,
     "x": "37 %, c’est ce qui reste à parcourir à <span class=\"qf\"><i>t</i> = τ</span>, pas ce qui est atteint."
    }
   ],
   "l": [
    {
     "h": "ch2.html#c2-sec-methodes12",
     "s": "§ 2.3 Méthodes 1 et 2"
    },
    {
     "h": "ch2.html#c2-fig-echelon",
     "s": "Figure 2.3"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q2-2",
   "t": "E",
   "q": "Le RC de la figure 2.2 reçoit un signal carré de période <span class=\"qf\"><i>T</i> = τ</span>. À quoi ressemble <span class=\"qf\"><i>u</i><sub>C</sub></span> ?",
   "o": [
    {
     "tx": "À une onde presque triangulaire, de faible amplitude, autour de la valeur moyenne : le condensateur n’a pas le temps de se charger.",
     "ok": 1,
     "x": "À chaque front, <span class=\"qf\"><i>u</i><sub>C</sub></span> repart vers la nouvelle valeur avec la même constante <span class=\"qf\">τ</span>, mais le front suivant arrive avant. Le même circuit change de comportement selon la fréquence (figure 2.4)."
    },
    {
     "tx": "À un carré aux fronts à peine arrondis.",
     "ok": 0,
     "x": "C’est le cas <span class=\"qf\"><i>T</i> = 20τ</span> : le condensateur a le temps de suivre."
    },
    {
     "tx": "À une copie exacte du signal d’entrée.",
     "ok": 0,
     "x": "Un condensateur ne peut pas changer de tension brutalement : les fronts raides ne passent jamais tels quels."
    },
    {
     "tx": "À une tension nulle.",
     "ok": 0,
     "x": "Le signal est atténué et arrondi, mais pas supprimé : sa valeur moyenne et une ondulation restent."
    }
   ],
   "l": [
    {
     "h": "ch2.html#c2-sec-question",
     "s": "§ 2.2 Le RC et le signal carré"
    },
    {
     "h": "ch2.html#c2-fig-carre",
     "s": "Figure 2.4"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q2-3",
   "t": "E",
   "q": "Méthode d’Euler sur le RC (figure 2.5). Avec un pas <span class=\"qf\">Δ<i>t</i> = τ/2</span>, le premier point vaut 0,50 <span class=\"qf\"><i>U</i></span> au lieu de 0,39 <span class=\"qf\"><i>U</i></span>. Comment réduire l’erreur ?",
   "o": [
    {
     "tx": "Prendre un pas plus petit, au prix de plus de calcul.",
     "ok": 1,
     "x": "Avec <span class=\"qf\">Δ<i>t</i> = τ/10</span>, l’erreur devient presque invisible. Petit pas : précision et calcul ; grand pas : rapidité et erreur. C’est ce compromis que gère tout simulateur."
    },
    {
     "tx": "Prendre un pas plus grand, pour aller plus vite vers la solution.",
     "ok": 0,
     "x": "Un grand pas est rapide mais s’éloigne de la réalité."
    },
    {
     "tx": "Ce n’est pas possible : Euler donne la solution exacte, l’écart vient de la figure.",
     "ok": 0,
     "x": "Euler remplace la dérivée par une différence finie : c’est une approximation, jamais exacte."
    },
    {
     "tx": "Changer de méthode : Euler ne s’applique qu’aux circuits non linéaires.",
     "ok": 0,
     "x": "Euler s’applique à tout circuit décrit par une équation différentielle ; le cours le montre sur un RC linéaire."
    }
   ],
   "l": [
    {
     "h": "ch2.html#c2-sec-euler",
     "s": "§ 2.4 Méthode 3, le calcul numérique"
    },
    {
     "h": "ch2.html#c2-fig-euler",
     "s": "Figure 2.5"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q2-4",
   "t": "E",
   "q": "Aux hautes fréquences, comment se comporte un condensateur (figure 2.6) ?",
   "o": [
    {
     "tx": "Comme un court-circuit : <span class=\"qf\">|<i>Z</i><sub>C</sub>| = 1/(<i>C</i>ω)</span> devient très petit.",
     "ok": 1,
     "x": "Le condensateur laisse passer les hautes fréquences, l’inductance les basses. C’est ce qui rend la sortie du RC passe-bas."
    },
    {
     "tx": "Comme un circuit ouvert.",
     "ok": 0,
     "x": "C’est son comportement en continu (<span class=\"qf\">ω</span> = 0), là où <span class=\"qf\">|<i>Z</i><sub>C</sub>|</span> est infini."
    },
    {
     "tx": "Comme une résistance fixe égale à <span class=\"qf\"><i>R</i></span>.",
     "ok": 0,
     "x": "Son impédance dépend de la fréquence ; seule celle de la résistance n’en dépend pas."
    },
    {
     "tx": "Comme une inductance.",
     "ok": 0,
     "x": "<span class=\"qf\">|<i>Z</i><sub>L</sub>| = <i>L</i>ω</span> croît avec la fréquence ; <span class=\"qf\">|<i>Z</i><sub>C</sub>|</span> décroît : c’est le comportement inverse."
    }
   ],
   "l": [
    {
     "h": "ch2.html#c2-sec-phaseurs",
     "s": "§ 2.5 Méthode 4"
    },
    {
     "h": "ch2.html#c2-fig-impedances",
     "s": "Figure 2.6"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q2-5",
   "t": "E",
   "q": "Diagramme de Bode du RC, sortie sur <span class=\"qf\"><i>C</i></span> (figure 2.7). À la pulsation de coupure <span class=\"qf\">ω<sub>c</sub> = 1/<i>RC</i></span>, que valent le gain et la phase ?",
   "o": [
    {
     "tx": "−3 dB et −45°",
     "ok": 1,
     "x": "<span class=\"qf\">|<i>H</i>| = 1/√2</span>, soit −3 dB, et <span class=\"qf\">φ = −arctan 1</span> = −45°. Au-delà, la pente est de −20 dB par décade."
    },
    {
     "tx": "−6 dB et −90°",
     "ok": 0,
     "x": "−90° est l’asymptote de phase très au-delà de <span class=\"qf\">ω<sub>c</sub></span> ; −6 dB correspondrait à un gain de 1/2."
    },
    {
     "tx": "0 dB et 0°",
     "ok": 0,
     "x": "C’est le comportement en basse fréquence, loin sous <span class=\"qf\">ω<sub>c</sub></span>."
    },
    {
     "tx": "−20 dB et −45°",
     "ok": 0,
     "x": "−20 dB est la pente par décade de l’asymptote, pas le gain à la coupure."
    }
   ],
   "l": [
    {
     "h": "ch2.html#c2-sec-phaseurs",
     "s": "§ 2.5, la fonction de transfert"
    },
    {
     "h": "ch2.html#c2-fig-bode",
     "s": "Figure 2.7"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q2-6",
   "t": "E",
   "q": "La méthode de Fourier et des phaseurs s’applique-t-elle à n’importe quel circuit ?",
   "o": [
    {
     "tx": "Non : seulement aux circuits linéaires, car elle repose sur la superposition des réponses aux sinusoïdes.",
     "ok": 1,
     "x": "On traite chaque sinusoïde séparément, puis on additionne. Avec un seuil ou un composant non linéaire, l’addition n’est plus permise."
    },
    {
     "tx": "Oui, puisque tout signal périodique se décompose en sinusoïdes.",
     "ok": 0,
     "x": "Le signal se décompose toujours ; c’est le circuit qui doit être linéaire pour que les réponses s’additionnent."
    },
    {
     "tx": "Seulement aux circuits RC.",
     "ok": 0,
     "x": "Le RC n’est qu’un cas d’étude : la méthode vaut pour tout réseau linéaire."
    },
    {
     "tx": "Seulement en régime transitoire.",
     "ok": 0,
     "x": "C’est l’inverse : les phaseurs décrivent le régime permanent sinusoïdal."
    }
   ],
   "l": [
    {
     "h": "ch2.html#c2-sec-phaseurs",
     "s": "§ 2.5 Méthode 4"
    },
    {
     "h": "ch2.html#c2-sec-panorama",
     "s": "Tableau 2.1"
    }
   ]
  },
  {
   "id": "q2-7",
   "t": "E",
   "q": "« Analyse fréquentielle » veut-elle dire « régime permanent » ?",
   "o": [
    {
     "tx": "Non : la représentation (temps ou fréquence) et le régime (transitoire ou permanent) sont deux distinctions indépendantes.",
     "ok": 1,
     "x": "Les deux axes forment quatre cases (figure 2.9). Une sinusoïde établie décrite en fonction du temps est du permanent vu dans le temps ; Laplace occupe la case fréquence-transitoire."
    },
    {
     "tx": "Oui : une étude en fréquence ne décrit que le régime établi.",
     "ok": 0,
     "x": "C’est vrai des phaseurs, pas de toute analyse en fréquence : la transformée de Laplace traite aussi le transitoire."
    },
    {
     "tx": "Oui, et l’analyse temporelle veut dire régime transitoire.",
     "ok": 0,
     "x": "Le cours cite cette confusion comme fréquente : une sinusoïde établie s’écrit aussi en fonction du temps."
    },
    {
     "tx": "Non, car le régime permanent n’existe qu’en continu.",
     "ok": 0,
     "x": "Le régime permanent peut être continu ou sinusoïdal."
    }
   ],
   "l": [
    {
     "h": "ch2.html#c2-sec-laplace",
     "s": "§ 2.6 Temps, fréquence, transitoire, permanent"
    },
    {
     "h": "ch2.html#c2-fig-carte",
     "s": "Figure 2.9"
    }
   ]
  },
  {
   "id": "q2-8",
   "t": "E",
   "q": "À quoi sert la transformée de Laplace dans ce cours ?",
   "o": [
    {
     "tx": "À traiter le transitoire et le permanent dans une même algèbre, conditions initiales comprises ; les phaseurs en sont le cas <span class=\"qf\"><i>s</i> = <i>j</i>ω</span>.",
     "ok": 1,
     "x": "Elle s’impose pour les commutations, les circuits d’ordre deux ou plus, la stabilité et les systèmes bouclés. Elle suppose un circuit linéaire."
    },
    {
     "tx": "Seulement au régime transitoire.",
     "ok": 0,
     "x": "Elle donne aussi le régime permanent : dans l’exemple de l’échelon, le pôle <span class=\"qf\"><i>s</i></span> = 0 de la source produit le terme permanent."
    },
    {
     "tx": "À remplacer les phaseurs, devenus inutiles.",
     "ok": 0,
     "x": "Les phaseurs restent l’outil le plus simple du régime permanent sinusoïdal."
    },
    {
     "tx": "À analyser l’oscillateur à relaxation d’un seul coup.",
     "ok": 0,
     "x": "Ses commutations sortent du cadre linéaire : Laplace traite chaque état, pas le passage d’un état à l’autre."
    }
   ],
   "l": [
    {
     "h": "ch2.html#c2-sec-laplace",
     "s": "§ 2.6, encadré « Où et quand utiliser Laplace »"
    }
   ]
  },
  {
   "id": "q2-9",
   "t": "A",
   "q": "Échelon sur le RC : <span class=\"qf\"><i>U</i><sub>C</sub>(<i>s</i>) = <i>U</i>/[<i>s</i>(1 + <i>s</i>τ)]</span> (figure 2.10). Que produit le pôle <span class=\"qf\"><i>s</i> = −1/τ</span> ?",
   "o": [
    {
     "tx": "L’exponentielle qui s’éteint, c’est-à-dire le transitoire ; ce pôle appartient au circuit.",
     "ok": 1,
     "x": "Le pôle <span class=\"qf\"><i>s</i></span> = 0 appartient à la source et donne le terme constant, le permanent. Plus un pôle est à gauche, plus l’exponentielle s’éteint vite."
    },
    {
     "tx": "Le terme constant du régime permanent.",
     "ok": 0,
     "x": "C’est le rôle du pôle <span class=\"qf\"><i>s</i></span> = 0, celui de l’échelon."
    },
    {
     "tx": "Une oscillation entretenue.",
     "ok": 0,
     "x": "Il faudrait des pôles sur l’axe imaginaire. Un pôle réel négatif donne une exponentielle décroissante."
    },
    {
     "tx": "Une exponentielle qui diverge.",
     "ok": 0,
     "x": "Ce serait un pôle à droite (<span class=\"qf\">σ</span> > 0) : le circuit serait instable."
    }
   ],
   "l": [
    {
     "h": "ch2.html#c2-sec-laplace",
     "s": "§ 2.6, la transformée de Laplace"
    },
    {
     "h": "ch2.html#c2-fig-poles",
     "s": "Figure 2.10"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q2-10",
   "t": "E",
   "q": "Entre mesure, équation différentielle, calcul numérique et phaseurs, quelle méthode faut-il choisir ?",
   "o": [
    {
     "tx": "Celle qui convient au besoin : c’est un compromis entre précision, coût, temps disponible et ce que l’on veut savoir.",
     "ok": 1,
     "x": "Le tableau 2.1 place les méthodes côte à côte, avec ce qu’elles donnent, ce qu’elles exigent et leurs limites."
    },
    {
     "tx": "Toujours la plus précise.",
     "ok": 0,
     "x": "La plus précise n’est pas toujours disponible ni utile : une mesure exige le circuit, une équation exacte exige une solution connue."
    },
    {
     "tx": "Toujours la mesure, car elle seule est réelle.",
     "ok": 0,
     "x": "La mesure répond pour un cas, sans donner de loi générale, et suppose que le circuit existe déjà."
    },
    {
     "tx": "Toujours la simulation, qui remplace les trois autres.",
     "ok": 0,
     "x": "La simulation est approximative et ne donne pas de forme analytique ; elle complète les autres méthodes."
    }
   ],
   "l": [
    {
     "h": "ch2.html#c2-sec-panorama",
     "s": "§ 2.7 Le panorama"
    }
   ]
  },
  {
   "id": "q2-11",
   "t": "E",
   "q": "Oscillateur à relaxation (figures 2.11 à 2.13). Pourquoi ne peut-on pas écrire une seule équation valable pour tout instant ?",
   "o": [
    {
     "tx": "Parce que le comparateur bascule à chaque seuil : la règle change d’un état à l’autre, et l’on suit le circuit état par état.",
     "ok": 1,
     "x": "C’est la méthode par morceaux du chapitre 1 appliquée au temps : choisir un état, le résoudre, détecter le seuil, changer d’état."
    },
    {
     "tx": "Parce que le circuit est trop grand pour être mis en équation.",
     "ok": 0,
     "x": "Le circuit est petit. Ce sont les seuils, pas la taille, qui empêchent une équation unique."
    },
    {
     "tx": "On le peut : <span class=\"qf\"><i>T</i> = 2<i>RC</i>ln[(1 + <i>k</i>)/(1 − <i>k</i>)]</span> est cette équation.",
     "ok": 0,
     "x": "C’est la période, obtenue justement en raisonnant demi-cycle par demi-cycle, pas une équation de <span class=\"qf\"><i>u</i><sub>C</sub>(<i>t</i>)</span> valable partout."
    },
    {
     "tx": "Parce que <span class=\"qf\"><i>u</i><sub>+</sub> = <i>u</i><sub>−</sub></span> en permanence dans ce montage.",
     "ok": 0,
     "x": "C’est l’inverse : l’amplificateur est en butée, en comparateur ; <span class=\"qf\"><i>u</i><sub>+</sub> ≃ <i>u</i><sub>−</sub></span> n’y est jamais vérifié."
    }
   ],
   "l": [
    {
     "h": "ch2.html#c2-sec-oscillateur",
     "s": "§ 2.8 L’oscillateur à relaxation"
    },
    {
     "h": "ch2.html#c2-fig-oscillateur",
     "s": "Figure 2.11"
    },
    {
     "h": "ch2.html#c2-fig-cycle",
     "s": "Figure 2.12"
    }
   ],
   "c": 1,
   "ext": 1
  },
  {
   "id": "q2-12",
   "t": "A",
   "q": "Rétroaction négative (figure 2.14) : <span class=\"qf\"><i>H</i><sub>f</sub> = <i>A</i>/(1 + <i>Ak</i>)</span>. Si <span class=\"qf\">|<i>Ak</i>| ≫ 1</span>, que vaut <span class=\"qf\"><i>H</i><sub>f</sub></span> ?",
   "o": [
    {
     "tx": "Environ <span class=\"qf\">1/<i>k</i></span> : le comportement est fixé par le réseau de rétroaction, non par l’amplificateur.",
     "ok": 1,
     "x": "C’est tout l’intérêt de la rétroaction : <span class=\"qf\"><i>A</i></span> varie d’un exemplaire à l’autre, <span class=\"qf\"><i>k</i></span> est fait de résistances stables."
    },
    {
     "tx": "Environ <span class=\"qf\"><i>A</i></span>",
     "ok": 0,
     "x": "Ce serait le gain sans boucle. La boucle divise le gain par <span class=\"qf\">1 + <i>Ak</i></span>."
    },
    {
     "tx": "Environ <span class=\"qf\"><i>A</i>/<i>k</i></span>",
     "ok": 0,
     "x": "Aucune simplification ne donne ce résultat ; diviser par <span class=\"qf\">1 + <i>Ak</i> ≈ <i>Ak</i></span> donne <span class=\"qf\">1/<i>k</i></span>."
    },
    {
     "tx": "Environ <span class=\"qf\">1 + <i>Ak</i></span>",
     "ok": 0,
     "x": "C’est le facteur par lequel le gain est divisé, et la bande passante multipliée."
    }
   ],
   "l": [
    {
     "h": "ch2.html#c2-sec-retroaction",
     "s": "§ 2.9 Abstraire par la rétroaction"
    },
    {
     "h": "ch2.html#c2-fig-boucles",
     "s": "Figure 2.14"
    }
   ],
   "c": 1,
   "ext": 1
  }
 ]
});
