# UX-006 · Finitions graphiques

Branche `feature/UX-006`, depuis `main` au commit `c8209ba72a07e1a0863ea25fe4aa880608b1dcdb`. Le comparatif prend pour références le kit UX-004B et les rendus UX-005. [Issue #59](https://github.com/PopBatman/PopBatmanPortfolio/issues/59) · [Revue UX-004B](../ux-004b/REVUE.md) · [Revue UX-005](../ux-005/REVUE.md)

## Ressources

Le catalogue comporte 44 emplacements de même composition. Les 37 visuels sourcés comprennent les dix fichiers déjà présents et 27 fichiers ajoutés. Les sept autres entrées ont un repère et gardent leur libellé. Les marques existantes et les neuf illustrations UX-004B ont été conservées à l’identique dans Git. Les 37 visuels et l’avis MIT sont servis localement sur les deux exports. [Couverture, versions, couleurs et sources par ID](../ASSETS.md#couverture-ux-006)

Les accès au kit OpenAI et aux sites institutionnels ont reçu un refus CONNECT 403 du proxy Cloud. ChatGPT et Codex gardent des repères textuels. Le logo officiel Docker Compose est accessible dans le dépôt du produit. La vérification de ses conditions d’usage reste bloquée par le proxy et la carte utilise un pictogramme de conteneurs. Les cinq employeurs et les deux établissements gardent leur nom approuvé en texte. Le monogramme PW et l’illustration de parcours restent en place en attendant un portrait authentique expressément approuvé pour publication. [Inventaire des ressources en attente](../ASSETS.md#employeurs-et-établissements)

## Comparaison visuelle

| UX-005, 1672 × 941, clair | UX-006, 1672 × 941, clair |
| --- | --- |
| ![Quatre zones, capture UX-005](../../screenshots/ux-005/quatre-zones-1672-light.png) | ![Quatre zones, capture UX-006](../../screenshots/ux-006/quatre-zones-1672-light.png) |

- **Stack.** Les douze technologies principales tiennent dans la grille courte de référence. Sur petit panneau, le catalogue complet s’ouvre dans le même module et les filtres couvrent directement les 44 entrées. En Solo, la galerie complète est visible par défaut. L’état de la galerie, la recherche et les filtres traversent les changements de disposition pendant la session de page. Un aplat local améliore le contraste des tracés sensibles dans les deux thèmes. [Stack UX-004B sur mobile](../../screenshots/ux-004b/stack-390-dark.png) · [Stack Solo UX-006](../../screenshots/ux-006/stack-solo-1920-dark.png)
- **Expériences et formations.** Les missions et expertises suivent le poste correspondant dans la même carte. La chronologie gagne en longueur et les cinq postes restent accessibles par le défilement du panneau. Les quatre formations ont des repères académiques génériques et une hiérarchie plus nette entre intitulé, établissement et période. La grille de formation occupe deux colonnes en panneau de taille intermédiaire et en Solo haut, ainsi qu’une colonne sur mobile. [Deux colonnes UX-004B](../../screenshots/ux-004b/02-experiences-formations-1672-dark.png) · [Deux colonnes UX-006](../../screenshots/ux-006/deux-colonnes-1672-dark.png)
- **Botty et thèmes.** Le recadrage écarte le mot-symbole à gauche du WebP approuvé. La composition conserve les smartphones, leur interface et la légende « Illustration conceptuelle ». Les fondus d’image occupent une zone plus courte en clair. L’illustration latérale mesure au plus 180 px de large et 20 % de la hauteur du viewport, avec un plafond de 205 px. [Botty mobile UX-005](../../screenshots/ux-005/botty-390-light.png) · [Botty mobile UX-006](../../screenshots/ux-006/botty-390-light.png)
- **Solo.** Les onglets gardent leur libellé sur une ligne, la fermeture occupe une cible de 24 px et le défilement horizontal révèle l’onglet actif ou ciblé au clavier. L’onglet actif est également révélé au retour sur la disposition. [Capture Solo](../../screenshots/ux-006/formations-solo-1920-light.png)

## Captures Playwright

Seize PNG sont issus de Chromium sur l’export `/PopBatmanPortfolio/`. Les captures suivent la fin des animations et le chargement des images visibles. Chaque configuration a été comparée à une capture de la base à taille et thème identiques et contrôlée pour le débordement horizontal. Le tableau donne accès aux fichiers en taille native.

| Configuration | Sombre | Clair |
| --- | --- | --- |
| Quatre zones, 1672 × 941 | [PNG](../../screenshots/ux-006/quatre-zones-1672-dark.png) | [PNG](../../screenshots/ux-006/quatre-zones-1672-light.png) |
| Quatre zones, 1440 × 900 | [PNG](../../screenshots/ux-006/quatre-zones-1440-dark.png) | [PNG](../../screenshots/ux-006/quatre-zones-1440-light.png) |
| Expériences et Formations, deux colonnes, 1672 × 941 | [PNG](../../screenshots/ux-006/deux-colonnes-1672-dark.png) | [PNG](../../screenshots/ux-006/deux-colonnes-1672-light.png) |
| Stack, Solo, 1920 × 1080 | [PNG](../../screenshots/ux-006/stack-solo-1920-dark.png) | [PNG](../../screenshots/ux-006/stack-solo-1920-light.png) |
| Formations, Solo, 1920 × 1080 | [PNG](../../screenshots/ux-006/formations-solo-1920-dark.png) | [PNG](../../screenshots/ux-006/formations-solo-1920-light.png) |
| Botty, Solo, 1440 × 900 | [PNG](../../screenshots/ux-006/botty-solo-1440-dark.png) | [PNG](../../screenshots/ux-006/botty-solo-1440-light.png) |
| Stack, mobile, 390 × 844 | [PNG](../../screenshots/ux-006/stack-390-dark.png) | [PNG](../../screenshots/ux-006/stack-390-light.png) |
| Botty, mobile, 390 × 844 | [PNG](../../screenshots/ux-006/botty-390-dark.png) | [PNG](../../screenshots/ux-006/botty-390-light.png) |

## Validation

| Contrôle | Résultat |
| --- | --- |
| `npm ci` avec Node 24.22.3 | Réussi avec le lockfile existant |
| `npm run format:check`, `npm run lint`, `npm run typecheck` | Réussis |
| `npm test` | 14 tests Vitest réussis |
| Export à la racine `/` | Build réussi, 31 tests Playwright réussis |
| Export `/PopBatmanPortfolio/` | Build de prévisualisation Pages réussi, 31 tests Playwright réussis |
| Ressources | 37 visuels décodés par Chromium et URLs locales vérifiées sur chaque export. 9 WebP contrôlés par SHA-256, dimensions, rendu et réponse HTTP |
| Workspace et mouvement | Dispositions, déplacements, focus, persistance, isolation des modules, React Flow, Flip et mouvement réduit testés sur les deux exports |

La PR, la revue graphique et la fusion restent à la main du propriétaire.
