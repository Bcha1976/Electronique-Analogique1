# Électronique Analogique 1

Site web d'un cours ouvert d'électronique analogique pour élèves ingénieurs : des grandeurs électriques aux montages amplificateurs à transistor bipolaire.

*An open course website on analog electronics for engineering students, in French and in English (English edition « Analog Electronics 1 » in [`en/`](https://bcha1976.github.io/Electronique-Analogique1/en/)). Licensed under CC BY 4.0.*

**Auteur :** Bassem CHAABANE, Département d'Électronique Industrielle, ENISO (École Nationale d'Ingénieurs de Sousse), 2026/2027
**Licence :** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.fr)

## Contenu

- **Cours, chapitres 0 à 5** : L'ingénierie d'abord · Des grandeurs électriques aux modèles linéaires · Analyse temporelle des circuits linéaires · La diode et ses applications · Le transistor bipolaire et sa polarisation · Les trois montages amplificateurs de base.
- **Annexes A à C** : Amplificateurs opérationnels et raisonnement dynamique · Énergie et puissance dans les circuits électroniques · Redressement de précision.
- **Travaux dirigés** : une série d'énoncés par chapitre, et les corrigés détaillés.
- **Explorateurs interactifs** : la diode instant par instant, le point de repos du pont diviseur, l'excursion du signal et la distorsion, entre autres.
- **Téléchargements** : le polycopié complet, les énoncés et les corrigés des travaux dirigés (PDF).
- **Bibliographie** commune.
- **Édition anglaise** (*Analog Electronics 1*) : le même site en anglais dans le dossier `en/`, avec ses PDF ; un bouton FR | EN sur chaque page mène à la même page dans l'autre langue.

Le site est entièrement statique (HTML, CSS et un peu de JavaScript, sans bibliothèque externe). Il ne demande ni serveur, ni compte, ni connexion une fois téléchargé. Les visites sont comptées avec [GoatCounter](https://www.goatcounter.com), un service de statistiques respectueux de la vie privée, sans cookies ni données personnelles ; le site fonctionne entièrement sans lui.

## Application installable (PWA)

Le site s'installe comme une application (Android, ordinateur, iPhone/iPad par « Sur l'écran d'accueil ») depuis le bouton « Installer l'application » de l'accueil, en français (`manifest.webmanifest`) ou en anglais (`en/manifest.webmanifest`). Le service worker `sw.js` garde en cache les pages déjà ouvertes. Dans l'application installée, tout le cours de la langue choisie (pages, quiz, interactifs, figures, PDF et diapositives, environ 30 Mo) est téléchargé une fois au premier lancement, pour un usage entièrement hors ligne ; sur Android, les PDF sont alors enregistrés depuis cette copie et s'ouvrent dans le lecteur PDF du téléphone. En ligne, les pages et les PDF sont toujours repris du site d'abord, donc une mise à jour publiée sur GitHub apparaît sans rien faire. Augmenter `VERSION` dans `sw.js` seulement si l'on change sa stratégie : cela vide le cache et fait tout retélécharger.

## Licence et attribution

Le contenu pédagogique original de ce site (textes, explications, progression, figures, exercices et corrigés, explorateurs interactifs) est © 2026 Bassem CHAABANE, sous licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr). Le texte officiel de la licence figure dans le fichier [LICENSE](LICENSE).

Chacun est libre d'utiliser, de partager, d'adapter et de réutiliser ce matériel, à toutes fins, y compris commerciales, à condition :

- de citer l'auteur,
- d'indiquer un lien vers la licence,
- de signaler les modifications éventuelles.

Attribution suggérée :

> *Électronique Analogique 1*, Bassem CHAABANE (ENISO), licence CC BY 4.0, https://creativecommons.org/licenses/by/4.0/

## Matériel de tiers

La licence CC BY 4.0 ne couvre que le travail de l'auteur. Elle ne s'applique pas :

- **à la note d'application SBOA068**, *Precision Absolute Value Circuits*, D. Jones et M. Stitt, © 1997 Burr-Brown Corporation, © 2000 Texas Instruments Incorporated, étudiée dans l'annexe C. Elle n'est pas hébergée sur ce site : les liens renvoient vers la copie publiée par Texas Instruments, https://www.ti.com/lit/an/sboa068/sboa068.pdf. Le schéma de l'annexe C redessiné d'après la figure 1 de cette note reste lié à ce document d'origine ;
- **aux ouvrages, articles et cours cités** dans la bibliographie, qui restent la propriété de leurs auteurs et éditeurs.

## Remarques et contributions

L'enseignement est un processus continu, et aucun cours n'est à l'abri d'amélioration. Si vous repérez une erreur, avez une suggestion, ou souhaitez discuter d'une explication ou d'une approche pédagogique, n'hésitez pas à contacter l'auteur. Vos remarques et contributions sont les bienvenues.

Contact : [bacem.chaabane@eniso.u-sousse.tn](mailto:bacem.chaabane@eniso.u-sousse.tn)

Chaque page du site propose aussi, en bas de page, les liens *Question*, *Suggestion* et *Signaler une erreur*.
