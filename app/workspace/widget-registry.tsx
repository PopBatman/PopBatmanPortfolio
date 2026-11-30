import {
  BarChart3,
  BriefcaseBusiness,
  Circle,
  GitFork,
  GraduationCap,
  Heart,
  Layers,
  Mail,
  Smartphone,
  ArrowDown,
  ArrowDownUp,
} from "lucide-react";
import {
  AVAILABILITY_ID,
  PROFILE_ID,
  availability,
  approvedCopy,
  formatYears,
  getPublishedDetail,
  publishedEntries,
  profile,
  relatedDetails,
} from "../content/professional-content";
import {
  featuredTechnologyIds,
  SKILLS_ID,
  STACK_ID,
} from "../content/technical-content";
import {
  autonomyLevels,
  technologyCategories,
} from "../content/technical-classification";
import { BOTTY_ID, BOTTY_ARCHITECTURE_ID } from "../content/botty-content";
import { EditorialMark, TechnologyMark } from "./module-visuals";
import { DetailsButton } from "./professional-details";
import type { ComponentType } from "react";

function Presentation() {
  const copy = approvedCopy(profile, "fr");
  if (!copy) return null;
  const disciplines = relatedDetails(profile, "fr")
    .filter(({ entity }) => entity.kind === "expertise")
    .map(({ copy }) => copy.title);
  return (
    <div className="profile">
      <div
        aria-hidden="true"
        className="editorial-monogram grid min-h-36 place-items-center rounded-xl border border-line bg-raised"
      >
        <span>
          {profile.initials}
          <i>.</i>
        </span>
      </div>
      <div className="profile-copy">
        <h1>
          {copy.title} <span aria-hidden="true">/</span>
        </h1>
        <p className="profile-description">{disciplines.join(" · ")}</p>
        {copy.paragraphs?.map((line) => (
          <p key={line} className="profile-description">
            {line}
          </p>
        ))}
        <DetailsButton id={PROFILE_ID}>Consulter le profil</DetailsButton>
      </div>
    </div>
  );
}

function Availability() {
  const copy = approvedCopy(availability, "fr");
  if (!copy) return null;
  const { contracts, regions, modes, targets } = availability.terms.fr;
  return (
    <>
      <div className="availability-heading">
        <p className="availability">
          <Circle size={9} fill="currentColor" aria-hidden="true" />
          {copy.title}
        </p>
        <DetailsButton id={AVAILABILITY_ID}>Détails</DetailsButton>
      </div>
      <ul
        className="availability-badges"
        aria-label="Contrats, périmètre et modalités"
      >
        {[...contracts, ...regions, ...modes].map((label) => (
          <li key={label}>{label}</li>
        ))}
      </ul>
      <p className="widget-muted">
        <strong>Postes ciblés</strong> · {targets.join(" · ")}
      </p>
    </>
  );
}

function Contact() {
  return (
    <div className="contact-actions">
      <a
        className="icon-button outlined"
        href="https://github.com/PopBatman"
        aria-label="Profil GitHub"
      >
        <GitFork size={20} />
      </a>
      <button
        className="icon-button outlined"
        type="button"
        disabled
        aria-label="Contact par e-mail à venir"
      >
        <Mail size={20} />
      </button>
    </div>
  );
}

function Experience() {
  const entries = publishedEntries("experience", "fr").sort(
    (a, b) =>
      b.entity.period.start - a.entity.period.start ||
      (b.entity.period.end ?? Infinity) - (a.entity.period.end ?? Infinity),
  );
  return (
    <>
      <h2 className="module-heading flex items-center gap-3">
        <BriefcaseBusiness
          size={23}
          className="shrink-0 text-accent-ink"
          aria-hidden="true"
        />
        Expériences professionnelles
      </h2>
      <ol className="timeline career-list">
        {entries.map(({ entity, copy }) => (
          <li key={entity.id} className="relative flex items-start gap-3">
            <EditorialMark icon={BriefcaseBusiness} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-x-2">
                <strong>
                  <DetailsButton id={entity.id}>{copy.title}</DetailsButton>
                </strong>
                <span className="rounded-full border border-line bg-panel px-2 py-0.5 text-[11px] text-muted">
                  {formatYears(entity.period, "fr")}
                </span>
              </div>
              <p>{entity.role.fr}</p>
              {entity.technologies.length > 0 && (
                <div
                  className="mt-1 flex flex-wrap gap-1"
                  aria-label="Technologies"
                >
                  {entity.technologies.map((label) => (
                    <span
                      key={label}
                      className="rounded-full border border-line bg-panel px-2 py-0.5 text-[10px] text-muted"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

function Education() {
  return (
    <ul className="timeline">
      {publishedEntries("education", "fr").map(({ entity, copy }) => (
        <li key={entity.id} className="flex items-start gap-3">
          <EditorialMark icon={GraduationCap} />
          <div>
            <strong>
              <DetailsButton id={entity.id}>{copy.title}</DetailsButton>
            </strong>
            {entity.period && (
              <p>
                {entity.institution?.fr} · {formatYears(entity.period, "fr")}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Interests() {
  return (
    <ul className="stack">
      {publishedEntries("interest", "fr").map(({ entity, copy }) => (
        <li key={entity.id} className="flex items-center gap-2">
          <Heart size={13} className="text-accent-ink" aria-hidden="true" />
          {copy.title}
        </li>
      ))}
    </ul>
  );
}

function Stack() {
  return (
    <>
      <header className="mb-3 flex flex-wrap items-center justify-between gap-1">
        <h2 className="module-heading m-0 flex items-center gap-3">
          <Layers size={24} className="text-accent-ink" aria-hidden="true" />
          Stack technique
        </h2>
        <DetailsButton id={STACK_ID}>Toutes les technologies</DetailsButton>
      </header>
      <ul className="stack technology-grid" aria-label="Technologies à la une">
        {featuredTechnologyIds.map((id) => {
          const detail = getPublishedDetail(id, "fr");
          return (
            detail && (
              <li key={id} className="gap-2">
                <TechnologyMark id={id} />
                <div className="min-w-0">
                  <DetailsButton id={id}>{detail.copy.title}</DetailsButton>
                  {detail.entity.kind === "technology" && (
                    <p className="text-xs text-muted">
                      {technologyCategories[detail.entity.category]}
                    </p>
                  )}
                </div>
              </li>
            )
          );
        })}
      </ul>
    </>
  );
}

function Expertise() {
  return (
    <>
      <ul className="timeline" aria-label="Expertises professionnelles">
        {publishedEntries("expertise", "fr").map(({ entity, copy }) => (
          <li key={entity.id}>
            <strong>
              <DetailsButton id={entity.id}>{copy.title}</DetailsButton>
            </strong>
            <p>{autonomyLevels[entity.level]}</p>
          </li>
        ))}
      </ul>
      <DetailsButton id={SKILLS_ID}>Compétences transversales</DetailsButton>
    </>
  );
}

function Botty() {
  const project = getPublishedDetail(BOTTY_ID, "fr");
  const architecture = getPublishedDetail(BOTTY_ARCHITECTURE_ID, "fr");
  const diagram =
    architecture?.entity.kind === "architecture"
      ? architecture.entity.diagram
      : undefined;
  if (!project) return null;
  return (
    <>
      <div className="project mb-4">
        <EditorialMark icon={BarChart3} />
        <div>
          <h3>{project.copy.title}</h3>
          <p>Signaux d’achat et de vente</p>
        </div>
      </div>
      <div className="botty-overview grid gap-3">
        <div className="rounded-lg border border-line bg-raised p-3">
          <figure className="mb-3 flex items-center gap-3">
            <div
              aria-hidden="true"
              className="grid h-16 w-10 shrink-0 place-items-center rounded-lg border-2 border-line bg-panel text-accent-ink"
            >
              <Smartphone size={19} />
            </div>
            <figcaption className="text-xs font-medium text-muted">
              Illustration conceptuelle · Application mobile
            </figcaption>
          </figure>
          {project.copy.paragraphs?.map((paragraph) => (
            <p className="text-xs leading-relaxed text-muted" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <p className="mt-2 text-xs font-semibold">Arrêt du produit prévu</p>
          <DetailsButton id={BOTTY_ID}>Consulter l’étude de cas</DetailsButton>
        </div>
        {diagram && (
          <div className="rounded-lg border border-line p-3">
            <h4 className="text-sm font-semibold">Architecture</h4>
            <p className="my-1 text-xs text-muted">
              Schéma conceptuel à valider
            </p>
            <ol className="my-2 grid gap-1">
              {diagram.nodes.map(({ id, label }, index, nodes) => {
                const next = nodes[index + 1];
                const edge = diagram.connections.find(
                  ({ from, to }) => from === id && to === next?.id,
                );
                const Arrow = edge?.bidirectional ? ArrowDownUp : ArrowDown;
                return (
                  <li key={id}>
                    <span className="block rounded-md border border-line bg-raised px-2 py-1 text-xs">
                      {label}
                    </span>
                    {edge && (
                      <Arrow
                        aria-hidden="true"
                        size={13}
                        className="mx-auto my-1 text-accent-ink"
                      />
                    )}
                  </li>
                );
              })}
            </ol>
            <DetailsButton id={BOTTY_ARCHITECTURE_ID}>
              Architecture de Botty
            </DetailsButton>
          </div>
        )}
      </div>
    </>
  );
}

function Architecture() {
  return (
    <DetailsButton id={BOTTY_ARCHITECTURE_ID}>
      Architecture de Botty
    </DetailsButton>
  );
}

function PendingContent() {
  return <p className="widget-muted">Contenu à venir</p>;
}

type Category =
  | "identity"
  | "career"
  | "engineering"
  | "projects"
  | "activity"
  | "personal"
  | "contact";
type Definition = {
  title: string;
  category: Category;
  Content: ComponentType;
};

function widget(
  title: string,
  category: Category,
  Content: ComponentType = PendingContent,
): Definition {
  return { title, category, Content };
}

export const widgetRegistry = {
  presentation: widget("Présentation", "identity", Presentation),

  disponibilite: widget("Disponibilité", "identity", Availability),

  contact: widget("Contact", "contact", Contact),

  experiences: widget("Expériences", "career", Experience),

  stack: widget("Stack technique", "engineering", Stack),

  botty: widget("Botty", "projects", Botty),
  cv: widget("CV", "identity"),
  formations: widget("Formations", "career", Education),
  expertises: widget("Expertises", "engineering", Expertise),
  architecture: widget("Architecture", "engineering", Architecture),
  activite: widget("Activité GitHub", "activity"),
  changelog: widget("Changelog", "activity"),
  interets: widget("Centres d’intérêt", "personal", Interests),
  reseaux: widget("Réseaux", "contact"),
};

export type WidgetId = keyof typeof widgetRegistry;
export const widgetIds = Object.keys(widgetRegistry) as WidgetId[];

export function isWidgetId(value: string): value is WidgetId {
  return Object.hasOwn(widgetRegistry, value);
}
