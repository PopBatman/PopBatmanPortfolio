import {
  Activity,
  BarChart3,
  BriefcaseBusiness,
  CalendarDays,
  CodeXml,
  FileText,
  GitFork,
  GraduationCap,
  Heart,
  House,
  Layers,
  List,
  Mail,
  MapPin,
  Monitor,
  Network,
  Share2,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType } from "react";
import {
  approvedCopy,
  availability,
  profile,
  publishedEntries,
  relatedDetails,
} from "../content/professional-content";
import { autonomyLevels } from "../content/technical-classification";
import { Education, Experience } from "./career-modules";
import { EditorialImage, ModuleHeading } from "./module-visuals";
import { Architecture, Botty } from "./project-modules";
import { Stack } from "./stack-module";

const positioning = relatedDetails(profile, "fr").filter(
  ({ entity }) => entity.kind === "expertise",
);
const { contracts, regions, modes, targets } = availability.terms.fr;
const availabilityFacts = [
  { title: "Contrats", values: contracts, Icon: BriefcaseBusiness },
  { title: "Périmètre", values: regions, Icon: MapPin },
  { title: "Modalités", values: modes, Icon: Monitor },
];
const profileIcons = [CodeXml, Layers, Target, Sparkles];

function Presentation() {
  const copy = approvedCopy(profile, "fr");
  if (!copy) return null;
  return (
    <section aria-label="Présentation">
      <header className="profile-hero">
        <figure className="profile-scene">
          <EditorialImage id="parcours-montagne" />
          <span
            className="profile-monogram"
            data-motion="item"
            aria-hidden="true"
          >
            {profile.initials}
            <span>.</span>
          </span>
          <figcaption>Illustration de parcours</figcaption>
        </figure>
        <div className="profile-copy">
          <p className="editorial-eyebrow">Profil</p>
          <h1 className="editorial-title" data-motion="title">
            {copy.title} <span aria-hidden="true">/</span>
          </h1>
          <p className="profile-positioning">
            {positioning.map(({ copy }) => copy.title).join(" · ")}
          </p>
          {copy.paragraphs?.map((text) => (
            <p key={text} className="text-sm text-muted">
              {text}
            </p>
          ))}
        </div>
        <ul className="profile-facts" aria-label="Modalités de disponibilité">
          {availabilityFacts.map(({ title, values, Icon }) => (
            <li key={title}>
              <Icon size={17} aria-hidden="true" />
              <span>{values.join(" / ")}</span>
            </li>
          ))}
        </ul>
        <ul className="profile-chips" aria-label="Domaines d’expertise">
          {positioning.map(({ entity, copy }, index) => {
            const Icon = profileIcons[index];
            return (
              <li key={entity.id} data-motion="item">
                {Icon && <Icon size={15} aria-hidden="true" />}
                {copy.title}
              </li>
            );
          })}
        </ul>
      </header>
      <div className="profile-editorial">
        <section className="editorial-card">
          <h2 className="section-title">Domaines d’expertise</h2>
          <ul className="profile-expertise">
            {positioning.map(({ entity, copy }) => (
              <li key={entity.id}>
                <h3>{copy.title}</h3>
                {copy.paragraphs?.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </li>
            ))}
          </ul>
        </section>
        <section className="editorial-card">
          <h2 className="section-title">Postes ciblés</h2>
          <ul className="editorial-bullets">
            {targets.map((target) => (
              <li key={target}>{target}</li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

function Availability() {
  const copy = approvedCopy(availability, "fr");
  if (!copy) return null;
  return (
    <section aria-label="Disponibilité">
      <ModuleHeading icon={CalendarDays} title={copy.title} />
      <dl className="editorial-facts">
        {availabilityFacts.map(({ title, values, Icon }) => (
          <div key={title} className="editorial-card" data-motion="item">
            <dt>
              <Icon size={20} aria-hidden="true" />
              {title}
            </dt>
            <dd className="mt-2 text-sm text-muted">{values.join(" · ")}</dd>
          </div>
        ))}
      </dl>
      <section className="editorial-card mt-4">
        <h3 className="section-title">Postes ciblés</h3>
        <ul className="technology-badges">
          {targets.map((target) => (
            <li key={target}>{target}</li>
          ))}
        </ul>
      </section>
    </section>
  );
}

function Contact() {
  return (
    <section aria-label="Contact">
      <ModuleHeading icon={Mail} title="Contact" />
      <a className="contact-link" href="https://github.com/PopBatman">
        <GitFork size={20} aria-hidden="true" /> Profil GitHub
      </a>
    </section>
  );
}

function Interests() {
  return (
    <section aria-label="Centres d’intérêt">
      <ModuleHeading icon={Heart} title="Centres d’intérêt" />
      <ul className="editorial-facts" aria-label="Centres d’intérêt">
        {publishedEntries("interest", "fr").map(({ entity, copy }) => (
          <li key={entity.id} className="editorial-card" data-motion="item">
            <h3>{copy.title}</h3>
            {copy.paragraphs?.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Expertise() {
  const skills = publishedEntries("skill", "fr");
  return (
    <section aria-label="Expertises">
      <ModuleHeading icon={Target} title="Expertises" />
      <ul className="editorial-facts" aria-label="Expertises professionnelles">
        {publishedEntries("expertise", "fr").map(({ entity, copy }) => (
          <li key={entity.id} className="editorial-card" data-motion="item">
            <h3>{copy.title}</h3>
            <p className="editorial-count">{autonomyLevels[entity.level]}</p>
            {copy.paragraphs?.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <ul
              className="technology-badges"
              aria-label="Références du catalogue"
            >
              {relatedDetails(entity, "fr")
                .filter(({ entity }) => entity.kind !== "profile")
                .map(({ entity, copy }) => (
                  <li key={entity.id}>{copy.title}</li>
                ))}
            </ul>
          </li>
        ))}
      </ul>
      <section className="mt-5" aria-label="Compétences transversales">
        <h3 className="section-title">Compétences transversales</h3>
        <div className="editorial-facts">
          {Object.entries(autonomyLevels).map(([level, title]) => (
            <section key={level} className="editorial-card">
              <h4 className="font-semibold">{title}</h4>
              <ul className="technology-badges">
                {skills
                  .filter(({ entity }) => entity.level === level)
                  .map(({ entity, copy }) => (
                    <li key={entity.id}>{copy.title}</li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </section>
  );
}

function PendingContent() {
  return (
    <p className="max-w-lg rounded-lg border border-line px-4 py-3 text-sm text-muted">
      Module indisponible · Contenu à venir
    </p>
  );
}

function widget(
  title: string,
  Icon: LucideIcon,
  Content: ComponentType = PendingContent,
) {
  return { title, Icon, Content };
}

export const widgetRegistry = {
  presentation: widget("Présentation", House, Presentation),
  disponibilite: widget("Disponibilité", CalendarDays, Availability),
  contact: widget("Contact", Mail, Contact),
  experiences: widget("Expériences", BriefcaseBusiness, Experience),
  stack: widget("Stack technique", Layers, Stack),
  botty: widget("Botty", BarChart3, Botty),
  cv: widget("CV", FileText),
  formations: widget("Formations", GraduationCap, Education),
  expertises: widget("Expertises", Target, Expertise),
  architecture: widget("Architecture", Network, Architecture),
  activite: widget("Activité GitHub", Activity),
  changelog: widget("Changelog", List),
  interets: widget("Centres d’intérêt", Heart, Interests),
  reseaux: widget("Réseaux", Share2),
};

export type WidgetId = keyof typeof widgetRegistry;
export const widgetIds = Object.keys(widgetRegistry) as WidgetId[];

export function isWidgetId(value: string): value is WidgetId {
  return Object.hasOwn(widgetRegistry, value);
}
