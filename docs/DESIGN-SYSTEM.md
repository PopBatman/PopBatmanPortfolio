# Design system — Workspace à onglets

Les trois maquettes UX-004B (#55) définissent les compositions éditoriales des modules à onglets. Le système d’onglets conserve les bases de UX-002 (#47) et UX-003B (#51). La palette industrielle et les polices locales restent communes aux modules. Les textes, intitulés, logos et portraits de la planche servent de repères visuels. Les contenus affichés proviennent du catalogue validé.

## Surfaces et typographie

| Token | Sombre | Clair |
|---|---|---|
| Fond workspace | #101112 | #EDEEF0 |
| Surface panneau | #151617 | #FCFCFD |
| Surface secondaire | #202123 | #F1F2F4 |
| Bordure | #333436 | #D5D6DA |
| Texte principal | #F5F5F5 | #191A1C |
| Texte secondaire | #B7B8BA | #555860 |
| Accent | #FFD600 | #FFD600 |

Les titres utilisent Space Grotesk, les commandes et les textes utilisent Inter. IBM Plex Mono sert au libellé de version. L’accent jaune signale la disposition choisie, le trait sous l’onglet actif, les repères éditoriaux et le focus. Les illustrations ont un cadre indépendant, un recadrage selon la place disponible et une légende lorsqu’elles peuvent être prises pour une photographie. Les marques sont issues de l’[inventaire des visuels](design/ASSETS.md).

## Composition et interactions

| Panneau | Onglets par défaut |
|---|---|
| Haut gauche | Présentation, Disponibilité, Contact |
| Haut droit | Stack technique, Expertises |
| Bas gauche | Expériences, Formations |
| Bas droit | Botty, Architecture |

- La barre supérieure regroupe Solo, Deux colonnes, Deux lignes, Quatre zones et le thème. La barre latérale compacte offre des raccourcis vers les modules.
- Chaque panneau permet d’ajouter, fermer et organiser ses onglets, puis d’agrandir sa surface et de rétablir la composition. Le menu d’organisation offre une alternative au glisser-déposer.
- Les flèches, Début et Fin déplacent le focus dans la barre d’onglets et font défiler l’onglet ciblé. Suppr ferme l’onglet. En Solo, les libellés restent sur une ligne et la cible de fermeture fait 24 px. Un module ouvert apparaît une seule fois.
- Sous 901 px, un panneau regroupe les onglets et la navigation latérale s’ouvre sur demande. La barre d’onglets peut défiler horizontalement et le contenu du panneau verticalement.
- Les contenus se lisent dans le flux du panneau. La synthèse s’adapte à la hauteur et à la largeur mesurées par les container queries. Les séries de cartes et les missions restent accessibles par défilement. Les cartes éditoriales sont statiques.
- La stack présente les douze technologies à la une en vue compacte. Les filtres et l’action « Voir les 44 technologies » ouvrent l’accès au catalogue complet dans le panneau. Les marques et repères occupent la même zone dans chaque carte. En vue haute, le bandeau illustré et les contextes approuvés complètent la galerie.
- Le monogramme PW identifie le profil. L’illustration de montagne est une scène de parcours anonyme. La frise garde ses cinq expériences en vis-à-vis des illustrations, avec les missions dans chaque carte concernée. Les formations associent repères académiques, intitulés, établissements et périodes. Le bandeau Botty recadre l’illustration pour donner la priorité aux smartphones et au titre du module.
- Le module Architecture expose le diagramme React Flow et son alternative textuelle. Les interactions se limitent à ce panneau.

Les trois originaux et leur comparaison avec le rendu sont réunis dans la [revue UX-004B](design/ux-004b/REVUE.md). Les itérations précédentes sont documentées dans les [archives UX-004](design/ux-004/README.md) et la [revue UX-003B](design/UX-003B.md).


## Mouvement UX-005

Les durées réutilisées, les amplitudes et les courbes sont regroupées dans `motion.ts`. Les déplacements éditoriaux accompagnent une activation de panneau et restent limités aux éléments déjà visibles. Les illustrations se stabilisent dans leur cadre UX-004B.

| Mouvement | Durée | Effet |
| --- | ---: | --- |
| Première ouverture | 300 ms par panneau | 8 px et fondu, avec 45 ms entre panneaux. 435 ms pour quatre panneaux. |
| Dispositions, agrandissement et restauration | 320 ms | Transformations Flip des panneaux conservés et fondu bref des entrants. |
| Sidebar | 220 ms | Rail et panneaux sur ordinateur. Translation de 18 px et fondu sur mobile. |
| Changement et édition d’onglets | 150 ms | Contenu entrant à 5 px de sa position finale. Fondu du bandeau à l’ajout, au déplacement ou à la fermeture. |
| Titres, cartes, logos et badges | 235 ms par élément | Translation de 7 px et fondu. Jusqu’à 12 cartes visibles avec un pas de 18 ms, pour 448 ms au maximum. |
| Illustrations, frise et flux | 280, 320 et 290 ms | Stabilisation de l’image depuis un agrandissement de 2,5 %, tracé de la frise et opacité des connexions. |
| Couleurs des contrôles et surfaces | 150 ms | Transition CSS des couleurs. Le contour de focus s’affiche immédiatement. |

Les transitions utilisent principalement `power2.out`. Les transformations de disposition utilisent `power2.inOut`. En mode mouvement réduit, la disposition et le contenu finaux sont visibles immédiatement. Les [enregistrements Playwright et la comparaison finale](design/ux-005/REVUE.md) documentent le résultat.
