# Design system — Workspace à onglets

La maquette UX-003B (#51) est la référence graphique de la composition à onglets introduite dans UX-002 (#47). La palette industrielle et les polices locales restent communes aux modules. Les textes, intitulés, logos et portraits de la planche servent de repères visuels. Les contenus affichés proviennent du catalogue validé.

## Surfaces et typographie

| Token | Sombre | Clair |
|---|---|---|
| Fond workspace | #0D0E0F | #EDEEF0 |
| Surface panneau | #101112 | #FCFCFD |
| Surface secondaire | #191B1D | #F1F2F4 |
| Bordure | #3B3D40 | #D5D6DA |
| Texte principal | #F5F5F5 | #191A1C |
| Texte secondaire | #B7B8BA | #555860 |
| Accent | #FFD600 | #FFD600 |

Les surfaces sont pleines et les bordures fines. Les titres utilisent Space Grotesk, les commandes et textes utilisent Inter. IBM Plex Mono sert au libellé de version. Le jaune signale la disposition choisie, le trait sous l’onglet actif et les actions principales. Le fond des onglets sélectionnés reste neutre. Les raccourcis actifs ajoutent un contour et les onglets ajoutent un soulignement. Les modules s’adaptent à la largeur de leur panneau. La présentation associe les initiales décalées et les angles jaunes au titre validé. La stack présente quatre colonnes sur panneau large et deux sur panneau étroit, avec des logos de 44 px. La frise donne accès aux cinq expériences. Botty associe une illustration conceptuelle à une synthèse et au lien vers le diagramme accessible. La provenance des ressources et les visuels en attente figurent dans [l’inventaire des visuels](design/ASSETS.md).

## Composition et interactions

| Panneau | Onglets par défaut |
|---|---|
| Haut gauche | Présentation, Disponibilité, Contact |
| Haut droit | Stack technique, Expertises |
| Bas gauche | Expériences, Formations |
| Bas droit | Botty, Architecture |

- La barre supérieure regroupe Solo, Deux colonnes, Deux lignes, Quatre zones et le thème. La barre latérale compacte offre des raccourcis vers les modules.
- Chaque panneau permet d’ajouter, fermer et organiser ses onglets, puis d’agrandir sa surface et de rétablir la composition. Le menu d’organisation offre une alternative au glisser-déposer.
- Les flèches, Début et Fin déplacent le focus dans la barre d’onglets. Suppr ferme l’onglet. Un module ouvert apparaît une seule fois.
- Sous 901 px, un panneau regroupe les onglets et la navigation latérale s’ouvre sur demande. La barre d’onglets peut défiler horizontalement et le contenu du panneau verticalement.
- Les fiches s’affichent dans le panneau. À partir de 820 px de largeur de panneau, un module à collection présente liste et fiche côte à côte. Le bouton Retour à la liste restitue les filtres, la position et le focus. Les cartes sont des boutons natifs. Le diagramme de Botty garde son alternative textuelle.

Les cinq originaux et leurs captures de contrôle sont réunis dans la [revue UX-004](design/ux-004/README.md). Voir aussi la [revue UX-003B](design/UX-003B.md) et les captures `ux-003b-*` dans `docs/screenshots/`.
