# Design system — Workspace à onglets

La maquette UX-002 (#47) est la référence de composition. La palette industrielle et les polices locales restent communes aux modules. Les textes, intitulés, logos et portraits de la planche servent de repères visuels. Les contenus affichés proviennent du catalogue validé.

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

Les surfaces sont pleines et les bordures fines. Les titres utilisent Space Grotesk, les commandes et textes utilisent Inter. IBM Plex Mono sert au libellé de version. Le jaune signale la disposition choisie, le trait sous l’onglet actif et les actions principales. La présentation associe un cadre typographique PW au titre validé. UX-003 affine les cartes techniques, les jalons du parcours et la composition de Botty. La provenance des ressources et les visuels en attente figurent dans [l’inventaire des visuels](design/ASSETS.md).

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
- Les fiches de détail gardent leur dialogue accessible, la fermeture par Échap et le retour du focus. Le diagramme de Botty garde son alternative textuelle.

Les captures historiques documentent l’ancienne composition flottante. Les nouvelles captures sont nommées `ux-002-*` dans `docs/screenshots/`.
