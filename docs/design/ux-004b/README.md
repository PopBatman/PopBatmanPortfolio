# UX-004B — Kit de réalisation graphique

## Références (PNG 1672 × 941)

- `01-quatre-zones.png` : composition d’ensemble et densité graphique.
- `02-experiences-formations.png` : frise, images d’ambiance, cartes d’études.
- `03-stack-botty.png` : galerie de technologies, bannière, étude de cas.

Les PNG sont des références, jamais des fonds d’écran à afficher dans l’interface. Les compositions sont à adapter à la largeur ET à la hauteur du panneau. Les maquettes contiennent des éléments illustratifs non validés : portrait, années, chiffres financiers, technologies, contrats, logos approximatifs, actions ou modules. Ne pas les publier comme faits. Les expériences et formations restent deux modules distincts même si une planche les juxtapose ; Stack et Botty restent indépendants. Conserver les onglets et presets actuels (solo / 2 colonnes / 2 lignes / 4 zones), sans les fusionner.

## Assets de production

Copier `public/assets/editorial/ux-004b/` à l’identique dans le dépôt. Référencer les fichiers locaux via le mécanisme de basePath existant. Les WebP sont des illustrations générées, pas des photographies documentaires ; les visuels de parcours ne représentent pas PW. Les crops de maquette ne contiennent que les portions décoratives ; leur définition native est volontairement conservée. Ne pas les agrandir au-delà de leur qualité ; un remplacement haute définition fidèle et autorisé peut être proposé, mais pas substitué silencieusement. Le visuel Botty doit porter la légende visible « Illustration conceptuelle ». Aucun chiffre de performance ou cours inventé.

| Asset | Usage obligatoire |
| --- | --- |
| parcours-montagne.webp | Illustration de parcours en mode large (et en composition de profil si portrait absent, sans faire passer le personnage pour PW) |
| gendarmerie-illustration.webp | Carte Gendarmerie nationale, légende illustration |
| air-espace-illustration.webp | Carte Armée de l’air et de l’espace, légende illustration |
| developpement-saas.webp | Carte Elée, illustration générique |
| developpement-web.webp | Carte VITIS et éventuellement LeasePlan, illustration générique |
| formation-etudes.webp | Bandeau Formations et cartes académiques |
| stack-clavier.webp | Bandeau Stack technique en mode large |
| montagne-sidebar.webp | Décor de sidebar, facultatif en viewport étroit ou sidebar repliée |
| botty-hero-concept.webp | Visuel de projet Botty en solo et panneaux larges, recadrage propre en compact |

## Logos et données

Réutiliser les 10 marques technologiques couleur déjà présentes dans le dépôt (`public/assets/technologies/`). Obtenir et archiver les marques manquantes exactes (ChatGPT, Codex, employeurs, établissements) auprès de sources autorisées et vérifier leurs conditions d’usage. Ne pas extraire les logos dessinés par IA des PNG. Un logo manquant est un écart de livraison explicite ; ne pas le masquer sous un pictogramme générique. Les illustrations du kit ne sont pas les logos. Aucun portrait synthétique ne doit être présenté comme le propriétaire. Conserver les cinq expériences approuvées, dont LeasePlan, et les quatre entrées de formation approuvées. Ne pas ajouter de poste, diplôme, compétence, lien ou résultat non validé. Pour Botty, utiliser le catalogue validé et son diagramme existant ; les chiffres sur les maquettes sont fictifs.

## Contrat graphique

- Fond sombre neutre presque noir (#101112), surfaces #151617 / #202123, bordures sobres (#333436), texte #F5F5F5, accent #FFD600 ; thème clair adapté aux contrastes. Les couleurs exactes du design system existant sont la base, et non une raison de conserver des compositions visuellement vides.
- Conserver la toolbar et les onglets fins et les quatre zones indépendantes. Logo et titre existants. Cartes éditoriales illustrées, grands visuels, typographie hiérarchisée, espace négatif intentionnel ; pas d’empilement systématique de boîtes.
- Vues compactes : un aperçu utile complet, avec illustration recadrée et texte lisible ; vues larges : enrichissement direct sans bouton retour, fiche, modal ni navigation intermodule. Ne pas faire disparaître arbitrairement des contenus ou altérer le placement choisi par le visiteur. Utiliser container queries, scroll interne et contenu autonome.
- Liste des technologies et filtres propres au module ; relations du catalogue utilisées comme données, badges statiques et références informatives. Aucun routage entre modules à partir d'une carte ou d'une fiche. Pas de nouveau moteur.

## Revue avant PR

1. Vérifier les trois PNG et chaque WebP (empreintes dans ASSETS.json). Inventorier les logos authentiques ajoutés et les éléments encore manquants.
2. Capturer avec Playwright à 1672×941 (comparaison directe), 1440×900, 1920×1080 et 390 px ; clair/sombre et quatre dispositions. En solo, expériences et formations sont capturées séparément ; Stack et Botty peuvent aussi être comparés côte à côte en 2 colonnes.
3. Vérifier via les deux exports statiques que chaque fichier requis est effectivement chargé par le module approprié (visibilité, dimensions naturelles, HTTP OK, absence de placeholder/erreur), pas seulement présent dans Git.
4. Fournir dans la PR un tableau comparatif PNG/rendu et un inventaire de chaque image (nom, module, statut affiché, provenance, éventuel écart), avec liens aux captures.
5. Signaler toute différence substantielle ou ressource manquante : ne pas déclarer la conformité totale sans revue humaine. Aucun merge ni déploiement manuel ; GSAP hors périmètre.
