# Contenus et stratégie éditoriale V1

Référence : douze ateliers éditoriaux approuvés par le propriétaire dans la conversation Portfolio (27/11/2026). Les faits et les formulations sont intégrés après validation explicite, notamment dans #60 pour le positionnement et les récits professionnels. Les dates, liens et PDF qui restent à renseigner suivent le même processus.

## 1. Présentation et positionnement

Cible : recruteurs, responsables techniques et décideurs. Le titre publié est « Ingénieur logiciel ». Le sous-titre validé est « Architecture logicielle · Pilotage technique · IA agentique ».

La présentation compacte expose le cycle projet et l’intérêt pour l’industrialisation et l’IA. La version complète développe le parcours, la démarche et l’évolution souhaitée. Les deux textes français validés figurent dans l’entrée `profile:positionnement`. [Catalogue professionnel](../app/content/professional-content.ts) · [Validation éditoriale #60](https://github.com/PopBatman/PopBatmanPortfolio/issues/60)

Portrait réel validé uniquement ; initiales en son absence. Pas de métrique d'ancienneté ou de responsabilité inventée.

## 2. Disponibilité

À l'écoute de nouvelles opportunités ; CDI et freelance ; France et international ; hybride et télétravail. Postes ciblés : FullStack, architecture logicielle, chef de projet technique, IA/automatisation, DevOps. Ne pas déduire une disponibilité immédiate, un lieu précis ou une mobilité effective non confirmée. Afficher des badges lisibles.

## 3. Expériences

Frise illustrée (entreprise, poste, période, technologies) complétée par les missions et les contributions dans le module Expériences. Données à établir à partir du CV et d'une validation explicite. Pour le parcours professionnel, notamment les missions liées à la Gendarmerie, limiter le contenu à des informations réellement publiables, anonymiser les projets, ne pas exposer systèmes internes, données, volumes, identifiants, documents ou détails sensibles. Ne pas assimiler une expérimentation à un déploiement.

Les cinq récits validés dans #60 s’appuient sur les mêmes intitulés, périodes, contrats, missions et technologies. La phrase d’ouverture de chaque récit sert de résumé compact. Le récit et les missions se lisent dans le flux de chaque expérience en mode Solo, en panneau agrandi, sur mobile et dans les autres panneaux hauts. [Catalogue du parcours](../app/content/career-content.ts)

## 4. Stack technique

Classification contextualisée ; pas de barres ou scores de maîtrise. Liste de travail à confirmer et relier à des usages réels :

| Domaine | Technologies candidates |
|---|---|
| Frontend | React, Next.js, TypeScript, Tailwind CSS, HTMX |
| Backend | Python, Django, Flask, FastAPI |
| Mobile | React Native, Expo |
| Données | PostgreSQL, SQLite |
| Data engineering | Elasticsearch, XML, pipelines Python |
| DevOps | Docker, Linux, GitLab CI/CD, GitHub Actions |
| Architecture | REST API, architectures modulaires |
| IA agentique | Codex, Claude, ChatGPT, n8n |
| CMS | Wagtail |
| Qualité | Playwright, Vitest, Pytest |

Fiche : domaine, usage professionnel/personnel/apprentissage, compétences concrètes, projets/expériences et outils associés. Distinguer les technologies réellement utilisées de celles étudiées. Les bibliothèques du portfolio ne sont pas automatiquement des preuves de maîtrise avancée.

## 5. Expertises

FullStack, architecture logicielle, IA agentique, industrialisation, data engineering, sécurité applicative, pilotage technique, qualité logicielle. Fiches : description, méthode, technologies, réalisations et preuves publiques. Lier aux projets et expériences plutôt que répéter les mêmes textes. Le widget Stack répond aux outils, Expertises aux capacités, Architecture aux choix de conception.

Six piliers ouvrent la lecture dans l’ordre approuvé par #60. Les preuves rejoignent le pilier associé en lecture complète. Data Engineering et Sécurité applicative restent visibles parmi les expertises complémentaires. Les huit expertises, leurs niveaux et les dix-sept compétences transversales restent issus des mêmes entités. [Piliers et catalogue technique](../app/content/technical-content.ts)

## 6. Architecture

React Flow affiche directement le schéma interactif dans le module Architecture. Nœuds cliquables (rôle, connexions), contexte, contraintes, alternatives, décisions, justifications, limites. Données statiques et typées, équivalent textuel accessible, intégration sans conflit de gestes avec le workspace. Vérifier la compatibilité avec export statique.

Le schéma de travail de Botty représente les flux de données entre collecte, traitement Python, PostgreSQL, API Flask et application React Native / Expo. Les composants et connexions conceptuelles restent soumis à validation du propriétaire. Docker est envisagé dans ce schéma et la mise en place de la CI/CD est confirmée. Les représentations de la maquette initiale illustrent le système de design.

## 7. Projets

Botty est l’unique étude de cas de projet personnel du Portfolio V1. LeStudio, Workflow agentique et Portfolio sont reportés comme études de cas. L’IA agentique reste une expertise professionnelle.

Créé en 2025 et développé en solo, Botty visait à générer des signaux d’achat et de vente de qualité. Une année de développement sans IA a précédé six mois avec IA. La réalisation principale est la mise en production du produit complet, avec CI/CD et configuration du serveur. Le produit était opérationnel et accessible au public au moment de l’atelier éditorial et son arrêt est prévu. Le développement agentique sans méthode structurée a été la principale difficulté. La commercialisation a été abandonnée, la valeur ajoutée ayant été jugée insuffisante. Tout lien de démonstration reste soumis à vérification et approbation.

Le bandeau présente la livraison du produit et l’arrêt prévu. L’étude de cas regroupe le contexte, le développement et la décision de commercialisation avec l’architecture conceptuelle en regard. [Catalogue Botty](../app/content/botty-content.ts)

## 8. Activité GitHub et Changelog

Deux widgets complémentaires :
- Activité GitHub : uniquement données réellement publiques (repositories, langages, activité ou contributions accessibles). Vérifier API et quotas ; ne pas assimiler événements publics à calendrier exhaustif.
- Changelog : faits livrés et dates vérifiées, projet, catégorie, description, liens publiables. Données Markdown/JSON statiques versionnées.

Actualisation quotidienne via GitHub Actions et snapshot JSON produit au build, sans serveur applicatif. Prévoir une date réelle de collecte, une validation des données et un repli vers snapshot public approuvé (ou état indisponible). Fixtures déterministes pour CI. Aucun jeton dans le navigateur, aucun accès/export de données de dépôts privés, aucun push automatique sur main. Le schedule est préparé dans DEV-006E mais activé uniquement lors de DEPLOY-001, après autorisation de publication et vérification de l'éligibilité. Il déclenche une reconstruction/publication statique, pas un agent. Cette extension explicite des usages de CI/CD n'autorise pas de nouveaux services ni de workflows d'agents.

## 9. Formations

Formation initiale, certifications/formations, apprentissage continu. Distinguer obtenu, en cours et autodidacte ; titre, organisme, date et preuve si vérifiés. Sujets d'apprentissage proposés : IA agentique, architecture, PostgreSQL, DevOps, sécurité. Aucun diplôme, organisme, certification, niveau ou date inventé.

## 10. Centres d'intérêt

Cartes thématiques avec description et liens lorsque pertinents : tennis et engagement associatif, finance et Botty, IA, nouvelles technologies, culture fantastique / Seigneur des Anneaux. Chiffres éventuels (durée de pratique, etc.) à confirmer ; pas de photo ou donnée privée non autorisée. Ton plus léger sans transformer chaque loisir en argument de recrutement.

## 11. CV et profil

Trois variantes, chacune en FR et EN :
- Généraliste : développeur polyvalent.
- Technique : FullStack, architecture logicielle, IA.
- Pilotage : chef de projet technique et industrialisation.

Consultation accessible dans une fiche, téléchargement PDF et choix de variante/langue. Date de mise à jour réelle. Données professionnelles communes au portfolio ; manifeste de PDF validés, aucun fichier inventé. Si un PDF manque, ne pas créer un faux téléchargement. Les six versions finales doivent être approuvées avant publication. Génération automatique de PDF au build : proposition à arbitrer séparément, aucune dépendance ajoutée par défaut.

## 12. Contact et réseaux

LinkedIn, GitHub, Malt, e-mail et Formspree. Liens exacts et adresse publiable à confirmer. Copie d'adresse et accès direct au CV. Formulaire TanStack Form/Zod : nom/prénom, e-mail, nature (recrutement, freelance, collaboration technique, autre), objet, message obligatoires ; entreprise facultative. Information sur le traitement, antispam, états d'envoi réels et prévention du double envoi. Endpoint Formspree et conditions à valider avant activation. Aucune soumission réelle sans accord, aucun secret exposé, aucun faux succès. Voir ARCHITECTURE.md.

## Modèle commun et règles éditoriales

Données statiques versionnées avec identifiants stables et références entre expériences, technologies, expertises, projets, architectures, formations, passions, documents et liens. Modèle exact proposé par DEV-006A, compatible FR/EN et react-i18next ultérieur. Les modules partagent ces données et affichent les relations sous forme de texte. Le moteur du workspace conserve l’organisation des panneaux et les préférences. Les contenus se consultent au clavier et par défilement interne. Les données non confirmées restent exclues des contenus publiés ; aucune information confidentielle dans le dépôt ou l'export. Le propriétaire valide les faits et les assets, y compris les traductions.

## Backlog

| Issue | Contrat |
|---|---|
| #25 | DEV-006 : ticket parent, intégration des contenus |
| #32 | DEV-006A : socle éditorial, présentation, disponibilité |
| #33 | DEV-006B : parcours, formations, centres d'intérêt |
| #34 | DEV-006C : stack et expertises |
| #35 | DEV-006D : études de cas, diagrammes React Flow |
| #36 | DEV-006E : activité GitHub, Changelog |
| #37 | DEV-006F : CV multiversions |
| #60 | DEV-006G : positionnement, parcours, piliers et étude de cas Botty |
| #61 | Développement agentique : contrat séparé |
| #26 | DEV-007 : FR/EN, tous contenus et interactions |
| #27 | DEV-008 : contact et réseaux |
| #28 | DEV-009 : qualité et validation globale |
| #14 | DEPLOY-001 : publication et actualisation quotidienne |

Le travail de DEV-005 reste indépendant. Les contrats DEV-006A à F s'exécutent après la fusion de #24 et du présent cadrage, selon dépendances. Les faits et documents manquants peuvent être fournis au fil des ateliers ; jamais inventés. Le ticket parent n'autorise aucune exécution agent.
