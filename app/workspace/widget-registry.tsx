import {
  BarChart3,
  BriefcaseBusiness,
  Bell,
  CalendarDays,
  CodeXml,
  Database,
  House,
  Network,
  Settings,
  Sparkles,
  Target,
  TrendingUp,
  Activity,
  FileText,
  List,
  Share2,
  GitFork,
  GraduationCap,
  Heart,
  Layers,
  Mail,
  ArrowRight,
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
import { autonomyLevels } from "../content/technical-classification";
import { BOTTY_ID, BOTTY_ARCHITECTURE_ID } from "../content/botty-content";
import {
  BottyIllustration,
  EditorialMark,
  TechnologyMark,
} from "./module-visuals";
import { DetailsButton } from "./content-navigation";
import { ExperienceMark } from "./professional-details";
import type { ComponentType } from "react";
import type { LucideIcon } from "lucide-react";

function Presentation() {
  const copy = approvedCopy(profile, "fr");
  if (!copy) return null;
  const positioning = relatedDetails(profile, "fr")
    .filter(({ entity }) => entity.kind === "expertise")
    .map(({ copy }) => copy.title)
    .join(" · ");
  const disciplines = [
    ["expertise:fullstack", CodeXml],
    ["expertise:architecture-logicielle", Layers],
    ["expertise:ia-agentique", Sparkles],
  ] as const;
  return (
    <div className="profile">
      <div aria-hidden="true" className="editorial-monogram">
        <span>{profile.initials[0]}</span>
        <span>{profile.initials[1]}</span>
      </div>
      <div className="min-w-0">
        <h1 className="editorial-title">{copy.title}</h1>
        <p className="editorial-copy">{positioning}</p>
        {copy.paragraphs?.map((line) => (
          <p key={line} className="editorial-copy">
            {line}
          </p>
        ))}
        <ul className="mt-4 flex flex-wrap gap-2">
          {disciplines.map(([id, Icon]) => {
            const detail = getPublishedDetail(id, "fr");
            return (
              detail && (
                <li key={id} className="editorial-chip">
                  <Icon aria-hidden="true" />
                  <DetailsButton id={id}>{detail.copy.title}</DetailsButton>
                </li>
              )
            );
          })}
        </ul>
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
    <div className="editorial-module">
      <h2 className="editorial-title">{copy.title}</h2>
      <ul
        className="mt-5 flex flex-wrap gap-2"
        aria-label="Contrats, périmètre et modalités"
      >
        {[...contracts, ...regions, ...modes].map((label) => (
          <li key={label} className="editorial-chip">
            {label}
          </li>
        ))}
      </ul>
      <p className="editorial-copy">
        <strong className="block text-ink">Postes ciblés</strong>
        {targets.join(" · ")}
      </p>
      <DetailsButton id={AVAILABILITY_ID}>Détails</DetailsButton>
    </div>
  );
}

function Contact() {
  return (
    <div className="editorial-module">
      <h2 className="editorial-title">Contact</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        <a
          className="editorial-chip"
          href="https://github.com/PopBatman"
          aria-label="Profil GitHub"
        >
          <GitFork size={20} /> GitHub
        </a>
        <button
          className="editorial-chip"
          type="button"
          disabled
          aria-label="Contact par e-mail à venir"
        >
          <Mail size={20} /> Contact par e-mail à venir
        </button>
      </div>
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
    <section className="career-overview">
      <header className="career-heading">
        <BriefcaseBusiness size={27} aria-hidden="true" />
        <div>
          <h2>Expériences professionnelles</h2>
          <p>Parcours, missions et technologies</p>
        </div>
      </header>
      <ol className="career-list" aria-label="Expériences professionnelles">
        {entries.map(({ entity, copy }) => {
          return (
            <li key={entity.id}>
              <DetailsButton
                id={entity.id}
                className="career-card"
                label={copy.title}
              >
                <span className="career-symbol">
                  <ExperienceMark
                    id={entity.id}
                    aria-hidden="true"
                    strokeWidth={1.4}
                  />
                </span>
                <span className="min-w-0">
                  <strong>{copy.title}</strong>
                  <span className="block text-sm text-muted">
                    {entity.role.fr} · {formatYears(entity.period, "fr")}
                  </span>
                  {copy.paragraphs?.[0] && (
                    <span className="career-summary block text-muted">
                      {copy.paragraphs[0]}
                    </span>
                  )}
                </span>
              </DetailsButton>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Education() {
  return (
    <div className="editorial-module">
      <h2 className="editorial-title">Formations</h2>
      <ul className="module-list">
        {publishedEntries("education", "fr").map(({ entity, copy }) => (
          <li key={entity.id}>
            <DetailsButton
              id={entity.id}
              className="consultation-card"
              label={copy.title}
            >
              <EditorialMark icon={GraduationCap} />
              <span className="min-w-0 flex-1">
                <strong>{copy.title}</strong>
                {entity.period && (
                  <small>
                    {entity.institution?.fr} ·{" "}
                    {formatYears(entity.period, "fr")}
                  </small>
                )}
              </span>
            </DetailsButton>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Interests() {
  return (
    <div className="editorial-module">
      <h2 className="editorial-title">Centres d’intérêt</h2>
      <ul className="module-list">
        {publishedEntries("interest", "fr").map(({ entity, copy }) => (
          <li key={entity.id}>
            <DetailsButton
              id={entity.id}
              className="consultation-card"
              label={copy.title}
            >
              <EditorialMark icon={Heart} />
              <span className="flex-1">{copy.title}</span>
            </DetailsButton>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Stack() {
  return (
    <>
      <ul className="technology-grid" aria-label="Technologies à la une">
        {featuredTechnologyIds.map((id) => {
          const detail = getPublishedDetail(id, "fr");
          return (
            detail && (
              <li key={id}>
                <DetailsButton id={id}>
                  <TechnologyMark id={id} />
                  <span>{detail.copy.title}</span>
                </DetailsButton>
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
    <div className="editorial-module">
      <h2 className="editorial-title">Expertises</h2>
      <ul className="module-list" aria-label="Expertises professionnelles">
        {publishedEntries("expertise", "fr").map(({ entity, copy }) => (
          <li key={entity.id}>
            <DetailsButton
              id={entity.id}
              className="consultation-card"
              label={copy.title}
            >
              <span>
                <strong>{copy.title}</strong>
                <small>{autonomyLevels[entity.level]}</small>
              </span>
            </DetailsButton>
          </li>
        ))}
      </ul>
      <DetailsButton id={SKILLS_ID}>Compétences transversales</DetailsButton>
    </div>
  );
}

function BottyFlow() {
  return (
    <ol className="botty-flow" aria-label="Flux fonctionnel conceptuel">
      {(
        [
          ["Données de marché", Database],
          ["Traitement Python", Settings],
          ["Signaux", TrendingUp],
        ] as const
      ).map(([label, Icon], index) => (
        <li
          key={label}
          className="relative grid place-items-center gap-1.5 rounded-lg border border-line px-1 py-2 text-center text-xs text-muted"
        >
          {index > 0 && (
            <ArrowRight className="flow-arrow" aria-hidden="true" size={16} />
          )}
          <Icon aria-hidden="true" size={24} className="text-ink" />
          {label}
        </li>
      ))}
    </ol>
  );
}

function Botty() {
  const project = getPublishedDetail(BOTTY_ID, "fr");
  if (!project) return null;
  return (
    <div className="botty-overview">
      <BottyIllustration />
      <div className="min-w-0">
        <h2 className="editorial-title">{project.copy.title}</h2>
        {project.copy.paragraphs?.map((paragraph) => (
          <p className="editorial-copy" key={paragraph}>
            {paragraph}
          </p>
        ))}
        <ul className="my-3 flex flex-wrap gap-2">
          {(
            [
              ["Indicateurs", BarChart3],
              ["Signaux", Bell],
              ["Backtests", Layers],
            ] as const
          ).map(([label, Icon]) => (
            <li key={label} className="editorial-chip">
              <Icon aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
        <BottyFlow />
        <div className="flex flex-wrap gap-x-4">
          <DetailsButton id={BOTTY_ID}>Consulter l’étude de cas</DetailsButton>
          <DetailsButton id={BOTTY_ARCHITECTURE_ID}>
            Architecture de Botty
          </DetailsButton>
        </div>
      </div>
    </div>
  );
}

function Architecture() {
  const architecture = getPublishedDetail(BOTTY_ARCHITECTURE_ID, "fr");
  if (!architecture) return null;
  return (
    <div className="editorial-module">
      <h2 className="editorial-title">{architecture.copy.title}</h2>
      {architecture.copy.paragraphs?.map((line) => (
        <p key={line} className="editorial-copy">
          {line}
        </p>
      ))}
      <BottyFlow />
      <DetailsButton id={BOTTY_ARCHITECTURE_ID}>
        Architecture de Botty
      </DetailsButton>
    </div>
  );
}

function PendingContent() {
  return (
    <p className="max-w-lg rounded-lg border border-line px-4 py-3 text-sm text-muted">
      Module indisponible · Contenu à venir
    </p>
  );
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
  Icon: LucideIcon;
  Content: ComponentType;
};

function widget(
  title: string,
  category: Category,
  Icon: LucideIcon,
  Content: ComponentType = PendingContent,
): Definition {
  return { title, category, Icon, Content };
}

export const widgetRegistry = {
  presentation: widget("Présentation", "identity", House, Presentation),

  disponibilite: widget(
    "Disponibilité",
    "identity",
    CalendarDays,
    Availability,
  ),

  contact: widget("Contact", "contact", Mail, Contact),

  experiences: widget("Expériences", "career", BriefcaseBusiness, Experience),

  stack: widget("Stack technique", "engineering", Layers, Stack),

  botty: widget("Botty", "projects", BarChart3, Botty),
  cv: widget("CV", "identity", FileText),
  formations: widget("Formations", "career", GraduationCap, Education),
  expertises: widget("Expertises", "engineering", Target, Expertise),
  architecture: widget("Architecture", "engineering", Network, Architecture),
  activite: widget("Activité GitHub", "activity", Activity),
  changelog: widget("Changelog", "activity", List),
  interets: widget("Centres d’intérêt", "personal", Heart, Interests),
  reseaux: widget("Réseaux", "contact", Share2),
};

export type WidgetId = keyof typeof widgetRegistry;
export const widgetIds = Object.keys(widgetRegistry) as WidgetId[];

export function isWidgetId(value: string): value is WidgetId {
  return Object.hasOwn(widgetRegistry, value);
}
