# Inventaire des visuels

Les 44 entrées du catalogue approuvé (#34) disposent d’un repère dans la même zone de carte. L’interface affiche chaque nom, les marques conservent leurs proportions et l’aplat de contraste reste extérieur au tracé. Les fichiers sont servis depuis `public/assets/` à la racine ou sous le préfixe GitHub Pages. Les SVG et WebP sont chargés localement.

## Couverture UX-006

| Périmètre | Fichiers utilisés | Autres repères ou ressources en attente |
| --- | ---: | --- |
| 44 technologies | 37 visuels sourcés, dont 10 conservés | 4 notions génériques et 3 marques en attente |
| 5 employeurs | 0 logos | 5 noms approuvés dans la frise |
| 2 établissements | 0 logos | 2 noms approuvés et repères académiques génériques |
| Portrait professionnel | 0 | Monogramme PW et illustration de parcours actuelle |
| Kit UX-004B | 9 WebP conservés | Recadrage de rendu pour Botty, fondus raccourcis en mode clair |

## Sources et conditions

- Devicon v2.17.0, commit `54cfe13ac10eaa1ef817a343ab0a9437eb3c2e08`. Les fichiers ajoutés proviennent de `icons/<nom>/<nom>-original.svg`. Les tracés et leur palette sont conservés. Pour Tux, le SVG source de 193 922 octets est rendu à 96 × 96 et encodé en WebP sans perte. Le fichier final pèse 4 610 octets. L’avis MIT est distribué avec l’export. [Devicon](https://github.com/devicons/devicon/tree/54cfe13ac10eaa1ef817a343ab0a9437eb3c2e08/icons) · [Avis MIT](../../public/assets/technologies/DEVICON-LICENSE.txt)
- Simple Icons 16.39.0. L’identifiant `4dea2dbc3c12b5773d4c8650226f0d99f91b306d` est celui du tag annoté. Le commit cible des fichiers est `bc45c48635e9d453cae891be6f68c1cd665a383b`. Les trois tracés ajoutés gardent leurs proportions et prennent la couleur documentée par l’entrée correspondante. [Fichiers](https://github.com/simple-icons/simple-icons/tree/bc45c48635e9d453cae891be6f68c1cd665a383b/icons) · [Couleurs et provenance](https://github.com/simple-icons/simple-icons/blob/bc45c48635e9d453cae891be6f68c1cd665a383b/data/simple-icons.json) · [CC0-1.0](https://github.com/simple-icons/simple-icons/blob/bc45c48635e9d453cae891be6f68c1cd665a383b/LICENSE.md) · [Conditions de la collection](https://github.com/simple-icons/simple-icons/blob/bc45c48635e9d453cae891be6f68c1cd665a383b/DISCLAIMER.md)
- L’usage est descriptif, à côté des noms du catalogue et dans les badges de contexte existants. Les licences des collections couvrent leur distribution sous réserve des droits des titulaires des marques. Les ressources liées à des conditions d’usage non vérifiables sont identifiées dans les tableaux.

### Technologies par identifiant

Les chemins de la deuxième colonne sont relatifs à `public/assets/technologies/`. Les IDs sont précédés de `technology:` dans le catalogue.

| ID | Fichier local ou repère | Source et statut |
| --- | --- | --- |
| `python` | `python.svg` | Devicon `python-original`, conservé. [Python Software Foundation](https://www.python.org/community/logos/) |
| `javascript` | `javascript.svg` | Devicon, jaune et gris de la source |
| `react` | `react.svg` | Devicon `react-original`, cyan conservé. [React](https://react.dev/) |
| `nextjs` | `nextjs.svg` | Devicon, noir et blanc |
| `htmx` | `htmx.svg` | Devicon, bleu et gris de la source |
| `tailwind-css` | `tailwindcss.svg` | Devicon, bleu de la source |
| `django` | `django.svg` | Devicon `django-plain`, variante verte UX-004B conservée. [Django Software Foundation](https://www.djangoproject.com/community/logos/) |
| `fastapi` | `fastapi.svg` | Devicon `fastapi-original`, turquoise conservé. [FastAPI](https://github.com/fastapi/fastapi/tree/master/docs/en/docs/img) |
| `flask` | `flask.svg` | Devicon, noir sur aplat clair |
| `react-native` | `reactnative.svg` | Devicon `reactnative-original`, fichier de l’entrée React Native |
| `expo` | `expo.svg` | Devicon, noir sur aplat clair |
| `wagtail` | `wagtail.svg` | Simple Icons `#43B1B0`. [Référence Wagtail](https://github.com/wagtail/wagtail/blob/e3e46e23b780aa2b1b521de081cb81872f77466d/wagtail/admin/static_src/wagtailadmin/images/wagtail-logo.svg) |
| `postgresql` | `postgresql.svg` | Devicon `postgresql-original`, conservé. [PostgreSQL](https://wiki.postgresql.org/wiki/Logo) |
| `elasticsearch` | `elasticsearch.svg` | Devicon, palette de la source |
| `sqlite` | `sqlite.svg` | Devicon, bleus sur aplat clair |
| `xml` | `xml.svg` | Devicon, visuel d’identification XML |
| `json` | `json.svg` | Devicon, visuel d’identification JSON |
| `sql` | Pictogramme de base de données | Notion générique, Lucide |
| `pandas` | `pandas.svg` | Devicon, palette de la source |
| `docker` | `docker.svg` | Devicon `docker-original`, bleu conservé. [Docker](https://www.docker.com/company/newsroom/media-resources/) |
| `docker-compose` | Pictogramme de conteneurs | Logo produit listé dans le dépôt officiel et téléchargeable. Les conditions Docker renvoient à un domaine refusé par le proxy (CONNECT 403). [Logo dans le README](https://github.com/docker/compose#docker-compose) · [Conditions de marque](https://www.docker.com/legal/trademark-guidelines/) |
| `gitlab-ci-cd` | `gitlab.svg` | Devicon `gitlab-original`, conservé. [GitLab](https://about.gitlab.com/press/press-kit/) |
| `github-actions` | `githubactions.svg` | Devicon `githubactions-original`, conservé. [GitHub Actions](https://github.com/features/actions) |
| `git` | `git.svg` | Devicon, orange de la source |
| `linux` | `linux.webp` | Devicon `linux-original`, Tux en WebP sans perte |
| `debian` | `debian.svg` | Devicon, rouge de la source |
| `bash` | `bash.svg` | Devicon, palette de la source |
| `nginx` | `nginx.svg` | Devicon, vert de la source |
| `runners-auto-heberges` | Pictogramme de serveur | Notion générique, Lucide |
| `chatgpt` | Texte « IA » et nom ChatGPT | Kit et conditions OpenAI inaccessibles (CONNECT 403). Entrée absente de Simple Icons 16.39.0. [OpenAI Brand](https://openai.com/brand/) |
| `codex` | Texte « Code » et nom Codex | Kit et conditions OpenAI inaccessibles (CONNECT 403). Entrée absente de Simple Icons 16.39.0. [OpenAI Brand](https://openai.com/brand/) |
| `claude` | `claude.svg` | Simple Icons, variante UX-004B `#D97757` conservée. [Claude](https://claude.ai/) |
| `n8n` | `n8n.svg` | Simple Icons, version UX-004B `#EA4B71` conservée. [Guide n8n](https://guidelines.n8n.design/logo) |
| `notion` | `notion.svg` | Devicon, noir et blanc |
| `pytest` | `pytest.svg` | Devicon, palette de la source |
| `eslint` | `eslint.svg` | Devicon, violets de la source |
| `prettier` | `prettier.svg` | Simple Icons `#F7B93E`. [Référence Prettier](https://github.com/prettier/prettier-logo/blob/06997b307e0608ebee2044dafa0b9429d6b5a103/images/prettier-icon-clean-centred.svg) |
| `django-rest-framework` | `djangorest.svg` | Devicon, palette de la source |
| `ansible` | `ansible.svg` | Devicon, noir et blanc |
| `llm-auto-heberges` | Pictogramme de circuit | Notion générique, Lucide |
| `rag` | Pictogramme de recherche documentaire | Notion générique, Lucide |
| `mcp` | `modelcontextprotocol.svg` | Simple Icons `#000000`. [Référence MCP](https://github.com/modelcontextprotocol/docs/blob/573dc60c2e7aab2605b29d0bf27194aa7b02e4fb/logo/light.svg) |
| `playwright` | `playwright.svg` | Devicon, palette de la source |
| `vitest` | `vitest.svg` | Devicon, vert et jaune de la source |

### Employeurs et établissements

Le réseau Cloud applique une liste de domaines. Les accès HTTPS ci-dessous ont reçu un refus 403 à l’établissement du tunnel CONNECT. Ce résultat indique un refus du proxy et laisse les fichiers et conditions à vérifier auprès de la source. Les noms sont ceux des entrées approuvées du catalogue.

| ID ou entrée | Ressource | Vérification et source |
| --- | --- | --- |
| `experience:gendarmerie-nationale` | En attente | Site et mentions légales bloqués. Profil GitHub consultable, avatar bloqué, conditions de réutilisation du logo non confirmées. [Institution](https://www.gendarmerie.interieur.gouv.fr/) · [Profil GitHub](https://github.com/GendarmerieNationale) |
| `experience:armee-air-espace` | En attente | Portail de l’Armée de l’air et de l’espace et site de recrutement bloqués. [Ministère des Armées](https://www.defense.gouv.fr/air) · [Recrutement](https://www.devenir-aviateur.fr/) |
| `experience:elee` | En attente | Sites candidats Elée bloqués. Titulaire et conditions du fichier à confirmer. [Domaine testé](https://www.elee.fr/) |
| `experience:vitis` | En attente | Domaine candidat bloqué. Identité du logo télécom et conditions à confirmer. [Domaine testé](https://www.vitis.fr/) |
| `experience:leaseplan` | En attente | Sites LeasePlan et Ayvens bloqués. La fiche conserve l’intitulé historique LeasePlan. [LeasePlan](https://www.leaseplan.com/fr-fr/) · [Presse Ayvens](https://www.ayvens.com/en-cp/media/) |
| `education:expert-digital-marketing`, `education:chef-projet-digital` | En attente | Site candidat Digital School of Paris bloqué. [Domaine testé](https://www.digitalschool.paris/) |
| `education:bts-sio` | En attente | Site candidat IMCP bloqué. [Domaine testé](https://www.imcp.fr/) |

## Kit UX-004B et portrait

Les neuf illustrations WebP proviennent du kit validé par le propriétaire. Le [manifeste d’origine](ux-004b/ASSETS.json) conserve leur provenance, leurs dimensions et leurs empreintes SHA-256. Les [comparaisons UX-004B](ux-004b/REVUE.md) indiquent leur emplacement dans le produit. Les planches de référence restent dans la documentation.

Le monogramme PW accompagne l’illustration anonyme de montagne dans Présentation. Un portrait réel reste en attente d’un fichier expressément approuvé pour publication. Les scènes professionnelles et académiques restent illustratives. La composition de Botty conserve les smartphones et la légende « Illustration conceptuelle ». Le flux présenté utilise le schéma de travail du catalogue et le module Architecture en donne la version interactive et textuelle. [Revue UX-006](ux-006/REVUE.md)
