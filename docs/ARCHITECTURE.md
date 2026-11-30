# Architecture V1

Socle validé par fusion de la PR #15. Évolution UX et choix des bibliothèques approuvés lors des ateliers (#10, #11).
Ce document cadre la solution ; il n'autorise aucun agent, déploiement ou changement de visibilité.

## 1. Produit

Objectif : portfolio professionnel public, présentant les expertises FullStack, architecture et IA agentique, avec Botty comme unique étude de cas personnelle en V1. Contact via Malt, LinkedIn, GitHub, e-mail et formulaire Formspree. Pas de vente en ligne, de comptes, de données métier ni d'API applicative personnelle en V1.

```text
Contenus versionnés + composants React
              ↓ next build
       HTML/CSS/JS (out/)
              ↓ GitHub Actions (déploiement)
       Hébergement statique
              ↓
           Visiteur
```

| Élément | Proposition | Justification |
|---|---|---|
| Framework | Next.js App Router + TypeScript | Compétences existantes, routes et métadonnées statiques |
| Design | Tailwind CSS | Styles et responsive cohérents |
| UI | shadcn/ui, Lucide au besoin | Ne copier/installer que les composants utilisés |
| Contenus | Markdown/MDX versionné | Études de cas révisables sans CMS ; MDX uniquement si utile |
| Animation | CSS, GSAP et Flip (#57) | Animer après l’hydratation et respecter la préférence de mouvement |
| Dépendances | npm + lockfile, Node LTS épinglé au bootstrap | Build reproductible |
| Tests | ESLint, TypeScript, Playwright ; Vitest pour logique testable | Tests utiles, pas de couverture artificielle |
| Publication | GitHub Pages si éligible | Pas de serveur à maintenir |
| Données | Aucun backend, aucune base, aucun compte | Hors périmètre |

Alternative : Astro ou HTML statique seraient plus légers ; Next.js est proposé pour rester dans l'écosystème React déjà maîtrisé. Ne pas ajouter de framework secondaire.

### Interface et contenus

UX-002 introduit un workspace unique à onglets. Chaque panneau possède sa barre d’onglets, un module actif et des commandes pour ajouter, fermer, agrandir et organiser. Le catalogue éditorial reste séparé de la disposition. Depuis UX-004B, chaque module présente ses contenus et ses illustrations directement dans son panneau. Le shell ne gère que le workspace.

```text
WorkspaceShell
├── Barre de dispositions et thème
├── Navigation latérale par module
└── WorkspacePanel × 1, 2 ou 4
    ├── Onglets, actions et contenu actif
    └── Contenu éditorial autonome
```

Quatre groupes canoniques sont conservés par Zustand. Les dispositions Solo, Deux colonnes, Deux lignes et Quatre zones projettent ces groupes. Le mobile projette tous les onglets dans un panneau et conserve la disposition choisie sur ordinateur. Le glisser-déposer et les actions d’organisation modifient l’affectation des onglets. L’agrandissement d’un panneau est temporaire.

Internationalisation : dictionnaires locaux par domaine, français comme fallback ; préférence explicite sauvegardée prioritaire sur langue du navigateur. Changement instantané sans navigation, ni perte de layout. Rendu statique initial FR, document lang mis à jour côté client. Une seule URL en V1 : référencement indépendant EN limité. Prévoir des textes réels relus, pas de traduction automatique à l'exécution.

Contact : modale accessible, nom/prénom, entreprise facultative, e-mail, nature de la prise de contact, objet, message. Validation TanStack Form/Zod ; état d'envoi, erreur et succès distincts. Formspree reçoit uniquement les champs du formulaire après action volontaire ; indiquer le destinataire/traitement, lien de confidentialité, antispam compatible. Aucun secret privé dans le navigateur, aucun compte ni endpoint créé par l'agent. L'endpoint Formspree est un identifiant public de formulaire fourni par le propriétaire (configuration de build ou fichier de configuration public), pas une clé secrète. Sans endpoint valide, désactiver l'envoi et proposer des liens de contact vérifiés ; jamais de faux succès. Tests automatisés avec requête simulée, aucune soumission réelle sans autorisation. Vérifier la rétention, les conditions, le quota et la conformité de Formspree avant la mise en ligne.

Police locale et assets optimisés pour éviter les dépendances réseau au runtime ; vérifier licences et disponibilités lors du bootstrap. Aucun token GitHub côté client. L'activité GitHub repose sur un snapshot statique de données publiques actualisé au build ; TanStack Query n'est pas obligatoire en V1.

### Modules autonomes UX-004B

Les composants lisent le même catalogue typé. Les relations donnent des références textuelles et des badges. Seuls les contrôles du workspace ouvrent, déplacent et activent les onglets. Les interactions de contenu restent locales au module monté. Stack gère sa recherche, sa catégorie et le statut d’usage. Architecture gère son nœud sélectionné dans React Flow et son équivalent textuel. Le store Zustand et son instantané v2 continuent de porter l’organisation du workspace et les préférences.

Les panneaux sont des conteneurs CSS interrogeables en largeur et en hauteur. Ils proposent une synthèse en espace réduit, une composition enrichie sur un panneau large et un flux vertical sur mobile. Les missions suivent l’expérience correspondante dans la frise. Les formations et développements de Botty restent accessibles par défilement interne. Les textes et les images n’ouvrent pas de fiche secondaire.

Depuis UX-006, Stack affiche par défaut ses douze mises en avant dans un panneau de moins de 500 px de large ou de 475 px de haut. Le même catalogue fournit les résultats des filtres et la vue complète. Les contrôles Stack sont gardés en mémoire dans un contexte dédié, au-dessus des panneaux, pour survivre à leur remontage lors d’un changement de disposition. Le contexte appartient à la session de page. [Revue UX-006](design/ux-006/REVUE.md)

Le dossier `public/assets/editorial/ux-004b/` est servi localement sous le préfixe de l’export. Les planches originales, le manifeste et la [revue graphique](design/ux-004b/REVUE.md) restent dans la documentation.

### Couche de mouvement UX-005

`workspace-motion.ts` relève les panneaux avec Flip avant une commande de disposition, d’agrandissement ou de sidebar. Après le commit React, les instances du panneau sont rapprochées par un `data-flip-id` dérivé du module actif. Le navigateur calcule la grille finale une fois et Flip interpole les transformations. Les panneaux entrants ont un fondu bref. Les commandes Zustand et les touches du workspace appliquent leurs mises à jour immédiatement.

`panel-motion.ts` observe l’activation et l’ordre des onglets du panneau courant. Il utilise les repères `data-motion` du contenu visible. Les données de la galerie, les nœuds de React Flow et les interactions des modules restent gérés localement. Le mouvement d’architecture s’applique à l’opacité du calque de connexions via une propriété CSS du conteneur.

`useGSAP` et `gsap.matchMedia` bornent la durée de vie des effets. Le relevé Flip des commandes utilise `contextSafe`. Le nettoyage ramène explicitement Flip à la géométrie cible avant de l’arrêter. Les contextes restaurent les styles des révélations au changement de cible et au démontage. Une nouvelle commande ou un resize peut terminer une transition en cours. Le passage à la préférence réduite termine immédiatement les transitions et les révélations déjà lancées. Réactiver le mouvement sur la même vue ne rejoue pas les effets précédents.

Sur mobile, la sidebar fermée est masquée et inerte. En fermeture, seul le calque déjà rendu reste brièvement visible. Les commandes et le focus restent disponibles sur le workspace. Le mouvement ne fait pas partie du store ni de l’instantané Zustand.

### Contenus et architectures interactives — atelier éditorial

Voir [CONTENT.md](CONTENT.md). Le contenu statique typé et versionné est partagé par les modules (références stables, bilinguisme préparé, validation humaine des faits et assets). React Flow est utilisé directement dans le module Architecture de Botty (#35). Le diagramme propose un équivalent textuel accessible dans le panneau Architecture. Le schéma de travail de Botty reste soumis à validation du propriétaire. CV : trois variantes FR/EN, PDFs approuvés et manifestes de fichiers ; génération automatique au build non arbitrée.

Activité GitHub : collecte quotidienne des seules données publiques lors d'un build statique déclenché par GitHub Actions. Pas de jeton client, pas d'accès à des données privées ni de push automatique sur main ; fixtures de CI, snapshot daté de repli ou état indisponible. Le workflow planifié de reconstruction/publication ne peut être activé qu'après validation de #14 et autorisation explicite. Cette extension reste du build/déploiement et ne déclenche pas d'agent. Le Changelog demeure versionné.

### Persistance du workspace à onglets

La clé locale `popbatman-workspace` emploie la version 2. Elle enregistre les quatre groupes d’onglets, la disposition et les préférences de thème, de langue et de barre latérale. L’hydratation a lieu après le montage. Une sauvegarde v1 valide est migrée en conservant les modules ouverts et leurs préférences. Les coordonnées historiques sont abandonnées. Les modules sont répartis selon le groupe de référence, avec l’ordre v1 dans chaque groupe. Les trois identifiants de projet retirés sont filtrés. Une sauvegarde vide reste valide et un instantané malformé laisse la composition initiale utilisable.

### Contraintes de publication

Utiliser output: 'export' et trailingSlash: true ; next build produit out/. Générer toutes les routes dynamiques au build (generateStaticParams). Pas de SSR à la demande, Server Actions ou optimisation d'images nécessitant un serveur. Préparer les images à l'avance ou utiliser un chargeur compatible.

Le dépôt actuel est PopBatman/PopBatmanPortfolio, privé. L'URL Pages par défaut serait https://popbatman.github.io/PopBatmanPortfolio/. Configurer basePath au build selon la destination ; vérifier liens, images, CSS et ressources publiques sous ce préfixe et à la racine pour un éventuel domaine personnalisé. Le pipeline publiera l'artefact out/ via Pages Actions, après autorisation. Le site n'est pas déployé à ce stade. Pages et protections sur un dépôt personnel privé exigent un plan GitHub éligible ; vérifier avant activation. Si nécessaire, envisager un dépôt public après audit du contenu et de l'historique, ou un hébergement alternatif. Pas de changement de visibilité automatique. Vérifier les conditions Pages pour un portfolio professionnel non transactionnel.

### Critères d'acceptation proposés

- Build statique reproductible ; toutes les routes et ressources accessibles, y compris sous le préfixe de publication.
- Responsive à 375, 768 et 1440 px ; navigation clavier, focus visible, contrastes et textes alternatifs ; objectif WCAG 2.2 AA sur les vues et interactions clés.
- Titres et descriptions uniques, métadonnées sociales, sitemap et URL canoniques cohérents avec l'URL finale ; pas de données confidentielles ni de statistiques inventées.
- Objectif Lighthouse mobile >= 90 en performance, accessibilité et SEO sur le dashboard et les modules pertinents (environnement de test documenté, résultats réels à relever ; score non équivalent à conformité WCAG).
- Contrôles CI : format/lint, typecheck, tests pertinents, build et smoke tests du rendu exporté. Validation visuelle humaine avant publication.

## 2. Chaîne agentique

GitHub est la source de vérité : Issues = contrats, Projects #4 = vue de pilotage, Git = code et documentation. ChatGPT cadre et rédige les tickets ; Codex implémente avec l'abonnement ChatGPT du propriétaire, dans la limite de ses quotas ; GitHub héberge le code, exécute les contrôles et déploie. Le propriétaire conserve la validation et la fusion.

Contrainte validée le 26 novembre 2026 : pas de clé API OpenAI, pas de facturation API distincte, pas de Notion, n8n, VM personnelle, runner auto-hébergé ou service d'autorité. Aucun jeton de session ChatGPT ne doit être exporté ou stocké dans GitHub Actions. Actions ne sert qu'à la CI/CD.

```text
ChatGPT → Issue GitHub → Projects (Backlog)
    → contrat Ready → autorisation explicite
    → Codex Cloud (compte ChatGPT)
    → diff, tests, branche/commit/PR selon capacités natives
    → GitHub Actions CI → revue et fusion humaines
    → GitHub Pages (après activation)
```

### Modes et validation expérimentale

| Mode | Décision | Limite |
|---|---|---|
| Déclenchement natif Codex par mention dans une Issue GitHub | Hypothèse à tester en priorité | Intégration Cloud Legacy annoncée en voie de dépréciation ; disponibilité et identité du déclencheur à vérifier |
| Codex Cloud actuel, environnement GitHub réutilisable, lancement explicite via l'interface | Socle durable V1 et repli immédiat | Démarrage et ouverture de PR éventuellement manuels, quotas selon compte |
| Codex CLI connecté au compte ChatGPT | Repli facultatif, hors V1 | Nécessite un poste disponible ; ne pas installer de runner |
| Action openai/codex-action | Exclue | La configuration CI officielle repose sur une clé API séparée |

Le lancement d'une tâche GitHub par mention a été annoncé par OpenAI le 22 octobre 2025. La documentation actuelle identifie l'intégration GitHub comme reposant sur les environnements Legacy dont la dépréciation est prévue. Ne pas en faire un prérequis durable. Le connecteur GitHub de cette conversation peut écrire les Issues et les PR, mais n'offre pas d'action directe de lancement Codex Cloud ; l'identité d'un commentaire créé par ce connecteur et sa reconnaissance par Codex doivent être testées séparément. Une mention publiée par le propriétaire est le premier test, pas une promesse de fonctionnement.

### Contrat et déroulement V1

- Issue : objectif, périmètre/hors périmètre, contraintes, critères d'acceptation, tests, dépendances et Definition of Done.
- Ready signifie spécifiée, pas autorisée à démarrer. Le propriétaire autorise explicitement le pilote depuis son compte. Une tâche à la fois ; pas de déclenchement automatique sur toute création d'Issue, pas de boucle de retry.
- Connecter uniquement le dépôt concerné à Codex ; préparer un environnement Cloud minimal et, si disponible, la configuration Legacy native nécessaire aux mentions. Aucun secret de production, aucun accès réseau inutile. Ne pas donner de jeton personnel supplémentaire à l'agent.
- Codex travaille sur une branche feature/PORT-XXX, fix/PORT-XXX ou chore/PORT-XXX. Plusieurs commits de tâche sont permis. Ne jamais pousser sur main, fusionner, modifier les protections, les workflows de sécurité ou les permissions. Le mode actuel éprouvé est un lancement manuel dans Codex Cloud, commit et push sur branche dédiée, puis création de la PR par ChatGPT via le connecteur GitHub (ou par le propriétaire). Le pilote #17/#20 a confirmé ce parcours : création native de PR refusée (Forbidden), mention GitHub en erreur de résolution d'environnement. Ne pas relancer l'intégration native sans hypothèse nouvelle (#7).
- La protection GitHub de main est nécessaire avant toute délégation en écriture. Le Ruleset Protect main (28176368) a été vérifié actif le 26/11/2026 : PR obligatoire, squash uniquement, conversations résolues, suppression et force-push interdits, aucun bypass. Le check Validation est obligatoire depuis la fusion #16 ; test négatif #19 échoué et non fusionné, pilote #20 réussi et fusionné. Aucun test négatif de push direct n'a été effectué. Ne pas imposer d'approbation formelle impossible en solo. Le propriétaire revoit le résultat et fusionne. Les instructions AGENTS.md ne remplacent pas la protection technique. Avec zéro approbation requise, ce Ruleset ne garantit pas à lui seul la restriction de fusion au propriétaire.
- CI indépendante : pull_request, lecture seule, sans secret API ni secret de production. Vérifier le déclenchement réel pour une PR issue de Codex et la présence des contrôles sur le commit de tête. Si un clic d'approbation est nécessaire, l'assumer et le documenter avant d'envisager une solution supplémentaire.
- Déploiement séparé depuis main uniquement, après activation et validation visuelle humaines. Pas de déploiement depuis Codex ou une PR.

### États

Backlog = identifié ; Ready = contrat complet et dépendances levées ; In Progress = exécution autorisée ; Review = PR et contrôles ; Done = acceptée et fusionnée si applicable ; Blocked = cause et action requise. Les statuts peuvent être mis à jour manuellement au départ. N'automatiser les transitions avancées que si une fonction native suffit.

### Pilote et preuves

1. Autoriser le dépôt dans Codex et vérifier l'environnement Cloud et les droits. Préparer main protégée, AGENTS.md et CI documentaire.
2. Créer une Issue pilote bénigne, avec un fichier Markdown distinct et un résultat attendu vérifiable.
3. Tester le déclenchement natif par le propriétaire si disponible. Observer réaction, lien de tâche Codex, modifications, tests et possibilité de créer une PR ; sinon démarrer la tâche depuis Codex Cloud avec le contrat exact.
4. Vérifier branche, commit, PR, CI, main inchangée jusqu'à fusion humaine. Mesurer les interventions manuelles, durée et éventuelle consommation de quota ; aucune dépense API.
5. Si le test natif réussit, tester ensuite sur une nouvelle tâche bénigne si un commentaire du connecteur ChatGPT peut déclencher Codex après autorisation explicite. En cas d'échec, garder le lancement humain. Ne pas chercher à contourner l'authentification.
6. Conclusion : distinguer chaîne intégrée prouvée avec lancement humain, déclenchement natif prouvé, déclenchement ChatGPT → Codex prouvé. Ne qualifier la dernière chaîne de bout en bout que si les preuves existent.

## Références

- Next.js : https://nextjs.org/docs/app/guides/static-exports
- Next.js basePath : https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath
- GitHub Pages : https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- Limites Pages : https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Protection : https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
- Déclenchements : https://docs.github.com/en/actions/concepts/security/github_token
- Codex avec ChatGPT : https://help.openai.com/fr-fr/articles/11369540-using-codex-with-your-chatgpt-plan
- Cloud actuel : https://learn.chatgpt.com/docs/cloud
- Environnements Cloud : https://learn.chatgpt.com/docs/environments/cloud-environments
- Cloud Legacy : https://learn.chatgpt.com/docs/environments/cloud-environment
- Annonce mentions GitHub (22/10/2025) : https://learn.chatgpt.com/docs/changelog
- Cas Issue vers PR : https://learn.chatgpt.com/use-cases/issue-to-tested-pr
- Action API exclue : https://learn.chatgpt.com/docs/github-action
