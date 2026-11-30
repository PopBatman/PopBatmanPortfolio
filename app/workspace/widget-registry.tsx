import { BarChart3, Circle, GitFork, Mail } from "lucide-react";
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
      <h2 className="module-heading">Expériences professionnelles</h2>
      <ol className="timeline career-list">
        {entries.map(({ entity, copy }) => (
          <li key={entity.id}>
            <strong>
              <DetailsButton id={entity.id}>{copy.title}</DetailsButton>
            </strong>
            <p>
              {entity.role.fr} · {formatYears(entity.period, "fr")}
            </p>
            {entity.technologies.length > 0 && (
              <p className="timeline-technologies">
                {entity.technologies.join(" · ")}
              </p>
            )}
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
        <li key={entity.id}>
          <strong>
            <DetailsButton id={entity.id}>{copy.title}</DetailsButton>
          </strong>
          {entity.period && (
            <p>
              {entity.institution?.fr} · {formatYears(entity.period, "fr")}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

function Interests() {
  return (
    <ul className="stack">
      {publishedEntries("interest", "fr").map(({ entity, copy }) => (
        <li key={entity.id}>{copy.title}</li>
      ))}
    </ul>
  );
}

function Stack() {
  return (
    <>
      <h2 className="module-heading">Stack technique</h2>
      <ul className="stack technology-grid" aria-label="Technologies à la une">
        {featuredTechnologyIds.map((id) => {
          const detail = getPublishedDetail(id, "fr");
          return (
            detail && (
              <li key={id}>
                <div>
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
      <DetailsButton id={STACK_ID}>Toutes les technologies</DetailsButton>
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
  if (!project) return null;
  return (
    <>
      <div className="project mb-4">
        <BarChart3 size={26} aria-hidden="true" />
        <div>
          <h3>{project.copy.title}</h3>
          <p>Signaux d’achat et de vente</p>
        </div>
      </div>
      <div className="botty-overview grid gap-3">
        <div className="rounded-lg border border-line bg-raised p-3">
          {project.copy.paragraphs?.map((paragraph) => (
            <p className="text-xs leading-relaxed text-muted" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <p className="mt-2 text-xs font-semibold">Arrêt du produit prévu</p>
          <DetailsButton id={BOTTY_ID}>Consulter l’étude de cas</DetailsButton>
        </div>
        {architecture?.entity.kind === "architecture" &&
          architecture.entity.diagram && (
            <div className="rounded-lg border border-line p-3">
              <h4 className="text-sm font-semibold">Architecture</h4>
              <ol className="architecture-preview my-2 flex flex-wrap gap-1">
                {architecture.entity.diagram.nodes.map(({ id, label }) => (
                  <li
                    key={id}
                    className="rounded-md border border-line bg-raised px-2 py-1 text-xs"
                  >
                    {label}
                  </li>
                ))}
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
