import {
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  Layers,
  Network,
  Target,
} from "lucide-react";
import {
  BOTTY_ARCHITECTURE_ID,
  BOTTY_ID,
  type ArchitectureDiagram,
} from "../content/botty-content";
import {
  getPublishedDetail,
  relatedDetails,
} from "../content/professional-content";
import { InteractiveArchitecture } from "./architecture-diagram";
import {
  EditorialImage,
  ModuleHeading,
  TechnologyMark,
} from "./module-visuals";

const architecture = getPublishedDetail(BOTTY_ARCHITECTURE_ID, "fr");
const project = getPublishedDetail(BOTTY_ID, "fr");
const diagram =
  architecture?.entity.kind === "architecture"
    ? architecture.entity.diagram
    : undefined;

function ConceptualFlow({ diagram }: { diagram: ArchitectureDiagram }) {
  return (
    <ol
      className="botty-flow"
      data-motion="flow"
      aria-label="Schéma conceptuel de Botty"
    >
      {diagram.nodes.map(({ id, label }) => {
        const outgoing = diagram.connections.find(({ from }) => from === id);
        const Arrow = outgoing?.bidirectional ? ArrowLeftRight : ArrowRight;
        return (
          <li key={id}>
            <span>{label}</span>
            {outgoing && (
              <Arrow
                className="botty-flow-arrow"
                size={15}
                aria-hidden="true"
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function Botty() {
  if (!project) return null;
  const stack = architecture
    ? relatedDetails(architecture.entity, "fr").filter(
        ({ entity }) => entity.kind === "technology",
      )
    : [];
  return (
    <section aria-label="Botty">
      <header className="botty-hero">
        <figure className="botty-illustration">
          <EditorialImage id="botty-hero-concept" />
          <figcaption>Illustration conceptuelle</figcaption>
        </figure>
        <div className="botty-hero-copy">
          <p className="editorial-eyebrow">
            <BarChart3 size={18} aria-hidden="true" />
            Étude de cas
          </p>
          <h2 className="editorial-title" data-motion="title">
            {project.copy.title} <span aria-hidden="true">{"//"}</span>
          </h2>
          <p className="botty-subtitle">{project.copy.subtitle}</p>
          <ul className="botty-summary" aria-label="Réalisation et statut">
            {project.copy.summary?.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
          <ul className="botty-highlights" aria-label="Fonctions présentées">
            <li>
              <Target size={16} aria-hidden="true" />
              Signaux d’achat et de vente
            </li>
            <li>
              <BarChart3 size={16} aria-hidden="true" />
              Indicateurs techniques
            </li>
            <li>
              <Layers size={16} aria-hidden="true" />
              Backtests
            </li>
          </ul>
        </div>
      </header>
      <div className="botty-content">
        <section className="editorial-card" data-motion="item">
          <h3>
            <BriefcaseBusiness size={18} aria-hidden="true" />
            Le projet
          </h3>
          {project.copy.paragraphs?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {project.copy.sections?.map(({ title, items }) => (
            <section key={title} className="mt-4 border-t border-line pt-3">
              <h4 className="text-sm">{title}</h4>
              <ul className="editorial-bullets">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </section>
        {diagram && (
          <section className="editorial-card" data-motion="item">
            <h3>
              <Network size={18} aria-hidden="true" />
              Architecture
            </h3>
            <p className="text-xs text-muted">Schéma de travail à valider</p>
            <ConceptualFlow diagram={diagram} />
            <ul
              className="technology-badges mt-3"
              aria-label="Technologies de l’architecture conceptuelle"
            >
              {stack.map(({ entity, copy }) => (
                <li key={entity.id}>
                  {entity.kind === "technology" && (
                    <TechnologyMark id={entity.id} />
                  )}
                  {copy.title}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </section>
  );
}

export function Architecture() {
  if (!architecture || !diagram) return null;
  return (
    <section aria-label="Architecture de Botty">
      <ModuleHeading icon={Network} title={architecture.copy.title} />
      {architecture.copy.paragraphs?.map((paragraph) => (
        <p key={paragraph} className="mb-4 text-sm text-muted">
          {paragraph}
        </p>
      ))}
      <InteractiveArchitecture diagram={diagram} />
      {architecture.copy.sections?.map(({ title, items }) => (
        <section key={title} className="editorial-card mt-4">
          <h3>{title}</h3>
          <ul className="editorial-bullets">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
