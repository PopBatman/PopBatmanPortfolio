# DEV-006G · Positionnement et preuves professionnelles

Branche `feature/DEV-006G` basée sur `main` au commit `24f0af8e7b9d56d236a9afb3ce33e44d338bc042`, après l’intégration UX-006. Le titre, le sous-titre, les deux présentations, les cinq récits et les six piliers reprennent la validation éditoriale du 30 novembre 2026. [Issue #60](https://github.com/PopBatman/PopBatmanPortfolio/issues/60) · [Référence UX-006](../ux-006/REVUE.md)

## Avant et après

Le positionnement passe de « Développeur polyvalent » et « Concevoir, développer, industrialiser. » à « Ingénieur logiciel » et « Architecture logicielle · Pilotage technique · IA agentique ». La présentation compacte comporte les deux paragraphes approuvés. La version complète comporte cinq paragraphes sur le parcours, les domaines d’intervention, la démarche agentique et l’évolution souhaitée. [Présentations intégrales](../../../app/content/professional-content.ts)

| Expérience | Synthèse publiée avant DEV-006G | Nouvelle phrase d’ouverture validée |
| --- | --- | --- |
| Gendarmerie nationale | Application de gestion de données de masse en React.js et Python. | Développement d'une application de gestion de données de masse dans un environnement institutionnel exigeant. |
| Armée de l’air et de l’espace | Conception complète d’une application à partir de zéro en tant qu’unique développeur. | Conception et réalisation d'une application métier en partant d'un besoin utilisateur, en tant qu'unique développeur du projet. |
| Elée | SaaS de calcul des licences pour TPE et PME, architecture existante, équipe de quatre et rôle informel de référent frontend. | Participation au développement d'une solution SaaS dédiée au calcul des licences logicielles pour les TPE et PME. |
| VITIS | Maintenance du site web télécom en équipe de deux personnes, avec le marketing. | Maintenance et développement du site web dans le secteur des télécommunications. |
| LeasePlan | Développement applicatif. | Première expérience professionnelle dans le développement applicatif, en stage puis en alternance. |

Les récits complets gardent les formulations et les domaines d’intervention approuvés. Les ouvertures servent de résumés sur ordinateur dans les panneaux courts. Le récit et les missions historiques se lisent dans leurs cartes en lecture complète. Le rôle, les dates, les contrats et les technologies restent dans les champs déjà utilisés par la frise. La conception à partir de zéro pour l’Armée de l’air et de l’espace et l’équipe de deux personnes chez VITIS figurent dans les preuves, avec les références déjà approuvées. [Cinq récits et preuves](../../../app/content/career-content.ts)

Le module Expertises ouvre sur six piliers dans l’ordre validé. Chaque pilier présente sa valeur apportée et rattache, en lecture complète, le niveau et les preuves de l’expertise existante. Data Engineering et Sécurité applicative restent distinctes dans la section complémentaire. Le catalogue garde ses huit expertises, dix-sept compétences transversales et quarante-quatre technologies, avec les mêmes identifiants, niveaux et relations. [Piliers et catalogue](../../../app/content/technical-content.ts)

Botty présente désormais dès le bandeau la livraison du produit complet, la CI/CD, la configuration du serveur et l’arrêt prévu. Le récit et le schéma occupent deux espaces de lecture. Le développement solo, les durées approuvées, le statut observé à l’atelier éditorial, la difficulté méthodologique et l’abandon de la commercialisation figurent dans ces espaces. Les données du schéma gardent leur qualification de travail conceptuel. [Étude de cas](../../../app/content/botty-content.ts)

## Adaptation de la lecture

En compact, le profil place les deux paragraphes courts dans le bandeau. Sur mobile, ils précèdent l’illustration, puis le récit complet se lit en défilant. À partir de 600 px de largeur et 520 px de hauteur de panneau, la présentation complète prend le relais sous le bandeau. Les récits, les missions et les preuves des piliers se lisent dans le flux vertical en Solo, en panneau agrandi, sur mobile et dans les autres panneaux d’au moins 520 px de haut. Ces adaptations utilisent les conteneurs CSS du workspace et ses repères d’animation existants.

## Captures Playwright

Les 24 PNG proviennent de l’export `/PopBatmanPortfolio/` sous Chromium. Les captures compactes cadrent le panneau actif en disposition Quatre zones sur un viewport de 1672 × 941. Les captures Solo utilisent 1920 × 1080 et les captures mobiles 390 × 844. Le navigateur a chargé les polices et les images visibles, puis les animations se sont stabilisées avant la prise de vue. Le cadrage et le débordement horizontal ont été contrôlés dans les deux thèmes.

| Module | Compact | Solo | Mobile |
| --- | --- | --- | --- |
| Présentation | [Sombre](../../screenshots/dev-006g/compact-presentation-dark.png) · [Clair](../../screenshots/dev-006g/compact-presentation-light.png) | [Sombre](../../screenshots/dev-006g/solo-presentation-dark.png) · [Clair](../../screenshots/dev-006g/solo-presentation-light.png) | [Sombre](../../screenshots/dev-006g/mobile-presentation-dark.png) · [Clair](../../screenshots/dev-006g/mobile-presentation-light.png) |
| Expériences | [Sombre](../../screenshots/dev-006g/compact-experiences-dark.png) · [Clair](../../screenshots/dev-006g/compact-experiences-light.png) | [Sombre](../../screenshots/dev-006g/solo-experiences-dark.png) · [Clair](../../screenshots/dev-006g/solo-experiences-light.png) | [Sombre](../../screenshots/dev-006g/mobile-experiences-dark.png) · [Clair](../../screenshots/dev-006g/mobile-experiences-light.png) |
| Expertises | [Sombre](../../screenshots/dev-006g/compact-expertises-dark.png) · [Clair](../../screenshots/dev-006g/compact-expertises-light.png) | [Sombre](../../screenshots/dev-006g/solo-expertises-dark.png) · [Clair](../../screenshots/dev-006g/solo-expertises-light.png) | [Sombre](../../screenshots/dev-006g/mobile-expertises-dark.png) · [Clair](../../screenshots/dev-006g/mobile-expertises-light.png) |
| Botty | [Sombre](../../screenshots/dev-006g/compact-botty-dark.png) · [Clair](../../screenshots/dev-006g/compact-botty-light.png) | [Sombre](../../screenshots/dev-006g/solo-botty-dark.png) · [Clair](../../screenshots/dev-006g/solo-botty-light.png) | [Sombre](../../screenshots/dev-006g/mobile-botty-dark.png) · [Clair](../../screenshots/dev-006g/mobile-botty-light.png) |

## Validation

| Contrôle | Résultat |
| --- | --- |
| `npm ci` avec Node 24.22.3 | Réussi avec le lockfile existant |
| `npm run format:check`, `npm run lint`, `npm run typecheck` | Réussis |
| `npm test` | 15 tests Vitest réussis |
| Export `/` et Playwright | Build réussi, 32 tests réussis |
| Export `/PopBatmanPortfolio/` et Playwright | Build de prévisualisation Pages réussi, 32 tests réussis |
| Textes et faits | Comparaison mot à mot avec #60. Champs structurés, références et missions historiques vérifiés avec `main`. |
| Identité et interactions | Neuf illustrations vérifiées par empreinte, logos locaux testés, navigation, isolation des modules, persistance, React Flow, GSAP et mouvement réduit testés sur les deux exports. |

Les contrôles ont été exécutés localement dans Codex Cloud. Le workflow de validation GitHub démarre à l’ouverture de la PR, réservée au propriétaire dans #60.
