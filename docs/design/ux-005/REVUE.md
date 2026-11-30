# UX-005 · Revue du mouvement

Référence graphique et technique `main` à `3fa4ea05fcecc8f66e8d126bd8bf986cff0a63e5` après UX-004B. [Issue #57](https://github.com/PopBatman/PopBatmanPortfolio/issues/57)

Les commandes du workspace continuent de déterminer la disposition et les onglets. Le mouvement intervient pendant leur rendu. Les contenus, le cadrage final des neuf WebP et l’autonomie des modules sont conservés.

## Enregistrements Playwright

| Parcours | MP4 | WebM original |
| --- | --- | --- |
| Arrivée quatre zones, deux colonnes, Solo, deux lignes, agrandissement et restauration, sidebar et thème | [Vidéo](../../screenshots/ux-005/01-workspace.mp4) | [WebM](../../screenshots/ux-005/01-workspace.webm) |
| Révélations de la frise, des formations, de Botty, des flux et de la galerie. Recherche, changements rapides d’onglets et glisser-déposer natif | [Vidéo](../../screenshots/ux-005/02-modules.mp4) | [WebM](../../screenshots/ux-005/02-modules.webm) |
| Mobile 390 px, ouverture et fermeture de la sidebar, activation de Botty et Expériences, thème clair | [Vidéo](../../screenshots/ux-005/03-mobile.mp4) | [WebM](../../screenshots/ux-005/03-mobile.webm) |
| Mouvement réduit dès le démarrage, réactivation puis bascule pendant Flip | [Vidéo](../../screenshots/ux-005/04-mouvement-reduit.mp4) | [WebM](../../screenshots/ux-005/04-mouvement-reduit.webm) |

Les WebM proviennent de `recordVideo` sur Chromium, sur l’export `/PopBatmanPortfolio/`. Les MP4 convertissent les mêmes images. Les quatre clips durent 9,52 s, 9,16 s, 6,76 s et 8,12 s, à 25 images/s. Les captures vidéo desktop font 1280 × 720 et la capture mobile 390 × 844. Les pauses du scénario séparent les gestes pour la revue. Aucun délai de ce scénario ne synchronise React ou Zustand dans le produit ou dans les tests. L’encodeur FFmpeg de Playwright était inaccessible depuis le CDN avec HTTP 403. L’encodeur système compatible a pris le relais pour l’enregistrement réel, sans dépendance de production supplémentaire.

## Captures stabilisées

Les captures ont été prises après le retour des styles d’animation à leur état initial et après chargement des polices et des images visibles. En deux colonnes, Stack et Botty sont juxtaposés par l’outil d’organisation existant. Les tailles de viewport et les gestes sont identiques pour les captures de référence et celles de la branche.

| Configuration | Sombre | Clair |
| --- | --- | --- |
| Quatre zones, 1672 × 941 | [Capture](../../screenshots/ux-005/quatre-zones-1672-dark.png) | [Capture](../../screenshots/ux-005/quatre-zones-1672-light.png) |
| Stack et Botty, deux colonnes, 1672 × 941 | [Capture](../../screenshots/ux-005/deux-colonnes-1672-dark.png) | [Capture](../../screenshots/ux-005/deux-colonnes-1672-light.png) |
| Présentation sur mobile, 390 × 844 | [Capture](../../screenshots/ux-005/presentation-390-dark.png) | [Capture](../../screenshots/ux-005/presentation-390-light.png) |
| Botty sur mobile, 390 × 844 | [Capture](../../screenshots/ux-005/botty-390-dark.png) | [Capture](../../screenshots/ux-005/botty-390-light.png) |

[Revue graphique UX-004B](../ux-004b/REVUE.md)

## Implémentation

Les [durées, décalages et courbes](../../DESIGN-SYSTEM.md#mouvement-ux-005) sont documentés dans le système graphique. Les valeurs réutilisées sont centralisées dans `motion.ts`. La [couche de mouvement](../../ARCHITECTURE.md#couche-de-mouvement-ux-005) emploie `useGSAP`, `contextSafe` et `gsap.matchMedia`. Les panneaux conservés sont rapprochés via le module actif. Flip mesure avant l’action puis applique des transformations après le commit. Les panneaux entrants apparaissent par fondu. Les sortants sont retirés par React. Une nouvelle commande termine d’abord le mouvement précédent. Ce choix permet d’utiliser immédiatement l’état réel lors de clics rapides et de changements de taille.

Les révélations éditoriales ont une seule vague sur les éléments initiaux visibles. Les filtres, la recherche, le thème et le redimensionnement n’en lancent aucune. L’opacité du flux de React Flow est pilotée par une propriété CSS du conteneur. Le mode réduit s’applique dès le chargement et termine une animation en cours au changement de préférence.

`gsap@3.15.1` et `@gsap/react@2.1.2` sont les versions stables du registre utilisées et épinglées. Les métadonnées de `@gsap/react` déclarent `gsap ^3.12.5` et React `>=17`, compatibles avec les versions du projet. Les deux distributions déclarent la licence standard GreenSock. Le portfolio emploie GSAP core et Flip pour ses propres surfaces. [Licence](https://gsap.com/standard-license/) · [Intégration React](https://github.com/greensock/react) · [Documentation Flip](https://gsap.com/docs/v3/Plugins/Flip/)

## Poids JavaScript

Mesure en octets sur deux exports de production `/PopBatmanPortfolio/`, avec la même version de Node.js. Le poids initial correspond aux six scripts chargés par Chromium à l’ouverture des quatre zones. Le total inclut les sept fichiers JavaScript de `_next/static/chunks`. Gzip est calculé par Node.js sur chaque fichier séparément, puis additionné. Cette mesure estime la taille compressée indépendamment de l’hébergement.

| JavaScript | UX-004B | UX-005 | Delta |
| --- | ---: | ---: | ---: |
| Initial brut | 716 205 | 817 458 | +101 253 |
| Initial gzip | 217 585 | 256 056 | +38 471 |
| Total brut | 828 799 | 930 052 | +101 253 |
| Total gzip | 257 212 | 295 683 | +38 471 |

Le surcoût initial mesuré est de 37,6 Kio gzip (+17,7 %). Il comprend GSAP core, Flip, l’intégration React et les animations du workspace et des modules.

## Validation

| Contrôle | Résultat |
| --- | --- |
| `npm ci` | Réussi avec le lockfile |
| `npm run format:check`, `npm run lint`, `npm run typecheck` | Réussis |
| `npm test` | 14 tests réussis |
| `npm run build` sur `/` et `/PopBatmanPortfolio/` | Deux exports statiques réussis, avec les réglages de prévisualisation Pages pour l’export préfixé |
| `npm run test:e2e` sur `/` et `/PopBatmanPortfolio/` | 29 tests réussis sur chaque export sous Chromium |
| Contrôle des neuf illustrations | Fichiers inchangés dans Git, réponses HTTP et dimensions vérifiées par les tests sur les deux exports |
| Vérification des preuves | Huit PNG ouverts et comparés, quatre WebM et quatre MP4 décodés jusqu’à la fin |

Les quatre nouveaux scénarios couvrent les changements de disposition rapprochés, l’agrandissement, la sidebar, la conservation du focus, les révélations visibles, l’absence de rejeu lors des filtres et des changements de thème, le démontage et les changements de préférence de mouvement. Ils vérifient que les styles temporaires disparaissent. La suite existante couvre aussi la navigation clavier, le glisser-déposer natif, la persistance et le diagramme de Botty.

La comparaison pixel par pixel des huit couples référence/résultat ne montre aucun changement de composition. Trois captures sont identiques, quatre diffèrent d’un niveau par canal au maximum, et Botty mobile sombre diffère sur 78 pixels sur 329 160, avec un écart maximal de 7 sur 255 par canal. L’écart maximal sur une capture représente 0,024 % de ses pixels. Aucun débordement horizontal n’a été observé dans les configurations capturées.

La revue humaine du mouvement reste à effectuer à partir des vidéos. La PR est réservée au propriétaire selon l’issue.
