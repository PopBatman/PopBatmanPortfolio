import {
  Activity,
  BarChart3,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CodeXml,
  Database,
  GraduationCap,
  Layers,
  Network,
  Plane,
  Search,
  Settings,
  Shield,
  Smartphone,
  Sparkles,
  Target,
  type LucideProps,
} from "lucide-react";
import type { ReactNode } from "react";
import {
  availability,
  formatYears,
  getPublishedDetail,
  publishedEntries,
  relatedDetails,
  type Entity,
  type EntityId,
} from "../content/professional-content";
import { BOTTY_ARCHITECTURE_ID } from "../content/botty-content";
import { featuredTechnologyIds } from "../content/technical-content";
import {
  autonomyLevels,
  technologyCategories,
  technologyUsage,
  type TechnologyCategory,
  type TechnologyUsage,
} from "../content/technical-classification";
import { InteractiveArchitecture } from "./architecture-diagram";
import {
  Consultation,
  DetailsButton,
  useContentNavigation,
} from "./content-navigation";
import { BottyIllustration, TechnologyMark } from "./module-visuals";
import type { WidgetId } from "./widget-registry";

type Published = NonNullable<ReturnType<typeof getPublishedDetail>>;

export function ExperienceMark({
  id,
  ...props
}: LucideProps & { id: EntityId }) {
  if (id === "experience:gendarmerie-nationale") return <Shield {...props} />;
  if (id === "experience:armee-air-espace") return <Plane {...props} />;
  return <BriefcaseBusiness {...props} />;
}

const technologies = publishedEntries("technology", "fr");
const technologyById = new Map(
  technologies.map((entry) => [entry.entity.id, entry]),
);
const featured = new Set<EntityId>(featuredTechnologyIds);
const orderedTechnologies = [
  ...featuredTechnologyIds.flatMap((id) => technologyById.get(id) ?? []),
  ...technologies.filter(({ entity }) => !featured.has(entity.id)),
];
const experiences = publishedEntries("experience", "fr").sort(
  (a, b) => b.entity.period.start - a.entity.period.start,
);

function Block({
  title,
  icon: Icon,
  children,
  sectionId,
}: {
  title: string;
  icon: typeof Layers;
  children: ReactNode;
  sectionId?: string;
}) {
  return (
    <section className="detail-block" id={sectionId}>
      <h3>
        <Icon size={20} aria-hidden="true" />
        {title}
      </h3>
      {children}
    </section>
  );
}

function RelatedCards({
  entries,
  label,
}: {
  entries: Published[];
  label: string;
}) {
  return (
    <ul className="related-cards" aria-label={label}>
      {entries.map(({ entity, copy }) => (
        <li key={entity.id}>
          <DetailsButton
            id={entity.id}
            className="consultation-card"
            label={copy.title}
          >
            <span className="min-w-0">
              <strong>{copy.title}</strong>
              {entity.kind === "experience" && (
                <small>
                  {entity.role.fr} · {formatYears(entity.period, "fr")}
                </small>
              )}
              {entity.kind === "experience" && copy.paragraphs?.[0] && (
                <small className="mt-2 leading-relaxed">
                  {copy.paragraphs[0]}
                </small>
              )}
            </span>
          </DetailsButton>
        </li>
      ))}
    </ul>
  );
}

function TechnologyCatalogue({ grid }: { grid: boolean }) {
  const { filters, setFilters, setCatalogue, catalogue, selections } =
    useContentNavigation();
  const query = filters.query.trim().toLocaleLowerCase("fr");
  const results = orderedTechnologies.filter(
    ({ entity, copy }) =>
      (!filters.category || entity.category === filters.category) &&
      (!filters.usage || entity.usage === filters.usage) &&
      (!query ||
        `${copy.title} ${technologyCategories[entity.category]}`
          .toLocaleLowerCase("fr")
          .includes(query)),
  );
  return (
    <div className="catalogue">
      <header className="catalogue-heading">
        <div>
          <h2>
            <Layers aria-hidden="true" /> Stack technique
          </h2>
          <p>Langages, environnements et outils</p>
        </div>
        {grid && (
          <dl className="catalogue-counts">
            <div>
              <CodeXml aria-hidden="true" />
              <dt>Technologies</dt>
              <dd>{technologies.length}</dd>
            </div>
            <div>
              <Layers aria-hidden="true" />
              <dt>Mises en avant</dt>
              <dd>{featuredTechnologyIds.length}</dd>
            </div>
            <div>
              <Sparkles aria-hidden="true" />
              <dt>Expertises</dt>
              <dd>{publishedEntries("expertise", "fr").length}</dd>
            </div>
          </dl>
        )}
      </header>
      <div className="catalogue-filters">
        <label className="catalogue-search">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            aria-label="Rechercher une technologie"
            placeholder="Rechercher une technologie…"
            value={filters.query}
            onChange={(event) =>
              setFilters({ ...filters, query: event.target.value })
            }
          />
        </label>
        <label>
          <span className="sr-only">Catégorie</span>
          <select
            value={filters.category}
            onChange={(event) =>
              setFilters({
                ...filters,
                category: event.target.value as TechnologyCategory | "",
              })
            }
          >
            <option value="">Toutes les catégories</option>
            {Object.entries(technologyCategories).map(([id, title]) => (
              <option key={id} value={id}>
                {title}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Statut d’usage</span>
          <select
            value={filters.usage}
            onChange={(event) =>
              setFilters({
                ...filters,
                usage: event.target.value as TechnologyUsage | "",
              })
            }
          >
            <option value="">Tous les usages</option>
            {Object.entries(technologyUsage).map(([id, title]) => (
              <option key={id} value={id}>
                {title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div
        className="catalogue-categories"
        role="group"
        aria-label="Catégories rapides"
      >
        <button
          type="button"
          aria-pressed={!filters.category}
          onClick={() => setFilters({ ...filters, category: "" })}
        >
          Toutes ({technologies.length})
        </button>
        {Object.entries(technologyCategories).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={filters.category === id}
            onClick={() =>
              setFilters({ ...filters, category: id as TechnologyCategory })
            }
          >
            {label}
          </button>
        ))}
      </div>
      <p className="my-2 text-xs text-muted" role="status">
        {results.length} {results.length === 1 ? "technologie" : "technologies"}
      </p>
      <ul
        className={grid ? "catalogue-grid" : "catalogue-list"}
        aria-label="Technologies du catalogue"
      >
        {results.map(({ entity, copy }) => (
          <li key={entity.id}>
            <DetailsButton
              id={entity.id}
              className="consultation-card technology-card"
              label={copy.title}
              arrow={!grid}
            >
              <TechnologyMark id={entity.id} />
              <span className="min-w-0">
                <strong>{copy.title}</strong>
                <small>{technologyCategories[entity.category]}</small>
              </span>
            </DetailsButton>
          </li>
        ))}
      </ul>
      {catalogue && !selections.stack && (
        <button
          type="button"
          className="detail-link mt-3"
          onClick={() => setCatalogue(false)}
        >
          Technologies à la une
        </button>
      )}
    </div>
  );
}

function TechnologyDetail({
  entity,
  copy,
}: {
  entity: Entity<"technology">;
  copy: Published["copy"];
}) {
  const related = relatedDetails(entity, "fr");
  const career = related.filter(({ entity }) => entity.kind === "experience");
  const other = related.filter(({ entity }) => entity.kind !== "experience");
  const careerIds = new Set<EntityId>(career.map(({ entity }) => entity.id));
  const peers = technologies.filter(
    ({ entity: technology }) =>
      technology.id !== entity.id &&
      technology.related.some((id) => careerIds.has(id)),
  );
  return (
    <>
      <header className="entity-hero technology-hero">
        <TechnologyMark id={entity.id} />
        <div className="min-w-0">
          <h2 tabIndex={-1}>{copy.title}</h2>
          <span className="editorial-chip mt-2">
            {technologyCategories[entity.category]}
          </span>
          {copy.paragraphs?.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </header>
      <dl className="detail-metadata">
        <div>
          <dt>Statut d’usage</dt>
          <dd>{technologyUsage[entity.usage]}</dd>
        </div>
        <div>
          <dt>Catégorie</dt>
          <dd>{technologyCategories[entity.category]}</dd>
        </div>
      </dl>
      {copy.sections?.map((section) => (
        <Section key={section.title} {...section} />
      ))}
      {career.length > 0 && (
        <Block title="Expériences associées" icon={BriefcaseBusiness}>
          <RelatedCards entries={career} label="Expériences associées" />
        </Block>
      )}
      {peers.length > 0 && (
        <Block title="Technologies du même parcours" icon={CodeXml}>
          <ul className="career-tech-grid">
            {peers.map(({ entity, copy }) => (
              <li key={entity.id}>
                <DetailsButton
                  id={entity.id}
                  arrow={false}
                  className="consultation-card technology-card"
                >
                  <TechnologyMark id={entity.id} />
                  {copy.title}
                </DetailsButton>
              </li>
            ))}
          </ul>
        </Block>
      )}
      {other.length > 0 && (
        <Block title="Fiches liées" icon={Layers}>
          <RelatedCards entries={other} label="Fiches liées" />
        </Block>
      )}
    </>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <Block title={title} icon={Target}>
      <ul className="editorial-bullets">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Block>
  );
}

function CareerTechnologies({ entity }: { entity: Entity<"experience"> }) {
  if (!entity.technologies.length) return null;
  const catalog = technologies.filter(({ entity: technology }) =>
    technology.related.includes(entity.id),
  );
  return (
    <Block title="Technologies utilisées" icon={CodeXml}>
      <ul className="career-tech-grid">
        {entity.technologies.map((label) => {
          const linked = catalog.find(
            ({ copy }) =>
              copy.title === label ||
              (label === "React" && copy.title === "React.js"),
          );
          return (
            <li key={label}>
              {linked ? (
                <DetailsButton
                  id={linked.entity.id}
                  className="consultation-card technology-card"
                  label={label}
                  arrow={false}
                >
                  <TechnologyMark id={linked.entity.id} />
                  <span>{label}</span>
                </DetailsButton>
              ) : (
                <span className="consultation-card technology-card">
                  {label}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </Block>
  );
}

function ExperienceDetail({
  entity,
  copy,
}: {
  entity: Entity<"experience">;
  copy: Published["copy"];
}) {
  const related = relatedDetails(entity, "fr").filter(
    ({ entity }) => entity.kind !== "technology",
  );
  return (
    <>
      <header className="entity-hero experience-hero">
        <span className="hero-emblem">
          <ExperienceMark
            id={entity.id}
            size={55}
            strokeWidth={1.4}
            aria-hidden="true"
          />
        </span>
        <div className="min-w-0">
          <h2 tabIndex={-1}>{copy.title}</h2>
          <p>{entity.role.fr}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
            <CalendarDays size={16} aria-hidden="true" />
            {formatYears(entity.period, "fr")}
            {entity.contract && (
              <span className="editorial-chip">{entity.contract.fr}</span>
            )}
          </div>
          {copy.paragraphs?.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <ExperienceMark
          id={entity.id}
          className="hero-watermark"
          aria-hidden="true"
        />
      </header>
      <div className="detail-columns">
        {copy.sections?.map((section) => (
          <Section key={section.title} {...section} />
        ))}
      </div>
      <CareerTechnologies entity={entity} />
      {related.length > 0 && (
        <Block title="Fiches liées" icon={Layers}>
          <RelatedCards entries={related} label="Fiches liées" />
        </Block>
      )}
    </>
  );
}

function ProfileDetail({
  entity,
  copy,
}: {
  entity: Entity<"profile">;
  copy: Published["copy"];
}) {
  const expertise = relatedDetails(entity, "fr").filter(
    ({ entity }) => entity.kind === "expertise",
  );
  const { contracts, regions, modes, targets } = availability.terms.fr;
  const icons = [CodeXml, Layers, Target, Sparkles];
  return (
    <div className="profile-detail">
      <nav className="profile-index" aria-label="Sections du profil">
        {(
          [
            [Layers, "Vue d’ensemble", "profil-overview"],
            [BriefcaseBusiness, "Parcours", "profil-career"],
            [Sparkles, "Expertises", "profil-expertise"],
            [Target, "Postes ciblés", "profil-targets"],
            [BarChart3, "En bref", "profil-summary"],
          ] as const
        ).map(([Icon, label, id]) => (
          <button
            type="button"
            key={id}
            onClick={() =>
              document.getElementById(id)?.scrollIntoView({ block: "nearest" })
            }
          >
            <Icon size={16} aria-hidden="true" />
            {label}
          </button>
        ))}
      </nav>
      <div className="min-w-0">
        <header className="entity-hero profile-hero" id="profil-overview">
          <div className="editorial-monogram" aria-hidden="true">
            <span>{entity.initials[0]}</span>
            <span>{entity.initials[1]}</span>
          </div>
          <div>
            <p className="detail-kicker">Profil</p>
            <h2 tabIndex={-1}>{copy.title}</h2>
            <p>{expertise.map(({ copy }) => copy.title).join(" · ")}</p>
            {copy.paragraphs?.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <DetailsButton
              id={experiences[0].entity.id}
              className="detail-primary"
            >
              Mon parcours
            </DetailsButton>
          </div>
          <div className="profile-facts">
            <p>
              <BriefcaseBusiness aria-hidden="true" size={18} />
              {contracts.join(" · ")}
            </p>
            <p>
              <Target aria-hidden="true" size={18} />
              {regions.join(" · ")}
            </p>
            <p>
              <Layers aria-hidden="true" size={18} />
              {modes.join(" · ")}
            </p>
            <DetailsButton id={availability.id}>Disponibilité</DetailsButton>
          </div>
        </header>
        <div className="profile-sections">
          <Block
            title="Domaines d’expertise"
            icon={Layers}
            sectionId="profil-expertise"
          >
            <ul className="profile-expertise">
              {expertise.map(({ entity, copy }, index) => {
                const Icon = icons[index % icons.length];
                return (
                  <li key={entity.id}>
                    <DetailsButton
                      id={entity.id}
                      className="consultation-card technology-card"
                      arrow={false}
                    >
                      <Icon aria-hidden="true" />
                      {copy.title}
                    </DetailsButton>
                  </li>
                );
              })}
            </ul>
          </Block>
          <Block title="Postes ciblés" icon={Target} sectionId="profil-targets">
            <ul className="editorial-bullets">
              {targets.map((target) => (
                <li key={target}>{target}</li>
              ))}
            </ul>
          </Block>
          <Block
            title="Parcours professionnel"
            icon={Network}
            sectionId="profil-career"
          >
            <ol className="profile-career">
              {experiences.map(({ entity, copy }) => {
                return (
                  <li key={entity.id}>
                    <DetailsButton
                      id={entity.id}
                      label={copy.title}
                      className="consultation-card"
                      arrow={false}
                    >
                      <ExperienceMark
                        id={entity.id}
                        size={19}
                        aria-hidden="true"
                      />
                      <span>
                        <strong>{copy.title}</strong>
                        <small>{formatYears(entity.period, "fr")}</small>
                      </span>
                    </DetailsButton>
                  </li>
                );
              })}
            </ol>
          </Block>
          <Block title="En bref" icon={BarChart3} sectionId="profil-summary">
            <dl className="detail-metadata">
              <div>
                <dt>Expériences</dt>
                <dd>{experiences.length}</dd>
              </div>
              <div>
                <dt>Expertises</dt>
                <dd>{publishedEntries("expertise", "fr").length}</dd>
              </div>
            </dl>
          </Block>
        </div>
      </div>
    </div>
  );
}

function ProjectDetail({
  entity,
  copy,
}: {
  entity: Entity<"project">;
  copy: Published["copy"];
}) {
  const architecture = getPublishedDetail(BOTTY_ARCHITECTURE_ID, "fr");
  const stack = architecture
    ? relatedDetails(architecture.entity, "fr").filter(
        ({ entity }) => entity.kind === "technology",
      )
    : [];
  return (
    <>
      <div className="project-detail">
        <header className="entity-hero project-hero">
          <div>
            <p className="detail-kicker">Étude de cas</p>
            <h2 tabIndex={-1}>{copy.title}</h2>
            <p className="font-semibold">Signaux d’achat et de vente</p>
            {copy.paragraphs?.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <ul className="mt-3 flex flex-wrap gap-2">
              <li className="editorial-chip">
                <BarChart3 aria-hidden="true" />
                Indicateurs
              </li>
              <li className="editorial-chip">
                <Bell aria-hidden="true" />
                Signaux
              </li>
              <li className="editorial-chip">
                <Layers aria-hidden="true" />
                Backtests
              </li>
            </ul>
          </div>
          <BottyIllustration caseStudy />
        </header>
        <div className="project-notes">
          {copy.sections?.map((section) => (
            <Section key={section.title} {...section} />
          ))}
          <Block title="Expertises liées" icon={Activity}>
            <RelatedCards
              entries={relatedDetails(entity, "fr").filter(
                ({ entity }) => entity.kind === "expertise",
              )}
              label="Expertises liées à Botty"
            />
          </Block>
        </div>
      </div>
      <div className="project-detail">
        <Block title="Solution et architecture" icon={Layers}>
          <p className="text-sm text-muted">Schéma de travail à valider</p>
          <ol className="project-flow" aria-label="Flux conceptuel de Botty">
            {(
              [
                [Database, "Données de marché"],
                [Settings, "Traitement Python"],
                [Database, "PostgreSQL"],
                [CodeXml, "API Flask"],
                [Smartphone, "Application mobile"],
              ] as const
            ).map(([Icon, label]) => (
              <li key={label}>
                <Icon size={23} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ol>
          <DetailsButton id={BOTTY_ARCHITECTURE_ID}>
            Architecture de Botty
          </DetailsButton>
        </Block>
        <Block title="Stack technique conceptuelle" icon={CodeXml}>
          <ul className="career-tech-grid">
            {stack.map(({ entity, copy }) => (
              <li key={entity.id}>
                <DetailsButton
                  id={entity.id}
                  className="consultation-card technology-card"
                  arrow={false}
                >
                  {entity.kind === "technology" && (
                    <TechnologyMark id={entity.id} />
                  )}
                  {copy.title}
                </DetailsButton>
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </>
  );
}

function StandardDetail({ entity, copy }: Published) {
  const related = relatedDetails(entity, "fr");
  return (
    <>
      <header className="entity-hero">
        <div>
          <h2 tabIndex={-1}>{copy.title}</h2>
          {copy.paragraphs?.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </header>
      {entity.kind === "education" && (
        <dl className="detail-metadata">
          {entity.institution && (
            <div>
              <dt>Organisme</dt>
              <dd>{entity.institution.fr}</dd>
            </div>
          )}
          {entity.period && (
            <div>
              <dt>Période</dt>
              <dd>{formatYears(entity.period, "fr")}</dd>
            </div>
          )}
        </dl>
      )}
      {(entity.kind === "expertise" || entity.kind === "skill") && (
        <dl className="detail-metadata">
          <div>
            <dt>Niveau d’autonomie</dt>
            <dd>{autonomyLevels[entity.level]}</dd>
          </div>
        </dl>
      )}
      {entity.kind === "availability" && (
        <dl className="detail-metadata">
          <div>
            <dt>Contrats</dt>
            <dd>{entity.terms.fr.contracts.join(" · ")}</dd>
          </div>
          <div>
            <dt>Périmètre</dt>
            <dd>{entity.terms.fr.regions.join(" · ")}</dd>
          </div>
          <div>
            <dt>Modalités</dt>
            <dd>{entity.terms.fr.modes.join(" · ")}</dd>
          </div>
          <div>
            <dt>Postes ciblés</dt>
            <dd>{entity.terms.fr.targets.join(" · ")}</dd>
          </div>
        </dl>
      )}
      {copy.sections?.map((section) => (
        <Section key={section.title} {...section} />
      ))}
      {entity.kind === "architecture" && entity.diagram && (
        <InteractiveArchitecture diagram={entity.diagram} />
      )}
      {entity.kind === "collection" &&
        entity.members === "skill" &&
        Object.entries(autonomyLevels).map(([level, title]) => (
          <Block title={title} icon={GraduationCap} key={level}>
            <RelatedCards
              entries={publishedEntries("skill", "fr").filter(
                ({ entity }) => entity.level === level,
              )}
              label={title}
            />
          </Block>
        ))}
      {related.length > 0 && (
        <Block title="Fiches liées" icon={Layers}>
          <RelatedCards entries={related} label="Fiches liées" />
        </Block>
      )}
    </>
  );
}

function EntityDetail({ detail }: { detail: Published }) {
  const { entity, copy } = detail;
  switch (entity.kind) {
    case "experience":
      return <ExperienceDetail entity={entity} copy={copy} />;
    case "technology":
      return <TechnologyDetail entity={entity} copy={copy} />;
    case "profile":
      return <ProfileDetail entity={entity} copy={copy} />;
    case "project":
      return <ProjectDetail entity={entity} copy={copy} />;
    default:
      return <StandardDetail {...detail} />;
  }
}

export function ModuleConsultation({
  module,
  children,
}: {
  module: WidgetId;
  children: ReactNode;
}) {
  const { selections, catalogue } = useContentNavigation();
  const selection = selections[module];
  const detail = selection && getPublishedDetail(selection.id, "fr");
  const browse = module === "stack" && (catalogue || detail);
  const split =
    module === "stack" ||
    module === "experiences" ||
    module === "expertises" ||
    module === "formations" ||
    module === "interets";
  return (
    <Consultation
      widget={module}
      split={split}
      listKey={
        module === "stack"
          ? catalogue
            ? "catalogue"
            : detail
              ? "technology-list"
              : "featured"
          : module
      }
      cards={module === "stack" && catalogue}
      master={browse ? <TechnologyCatalogue grid={catalogue} /> : children}
      detail={detail ? <EntityDetail detail={detail} /> : undefined}
    />
  );
}
