import {
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  GraduationCap,
} from "lucide-react";
import {
  formatYears,
  publishedEntries,
  relatedDetails,
  type Entity,
} from "../content/professional-content";
import {
  EditorialImage,
  ModuleHeading,
  TechnologyMark,
  type EditorialImageId,
} from "./module-visuals";

const experiences = publishedEntries("experience", "fr").sort(
  (a, b) =>
    b.entity.period.start - a.entity.period.start ||
    (b.entity.period.end ?? Infinity) - (a.entity.period.end ?? Infinity),
);
const formations = publishedEntries("education", "fr");

const technologies = publishedEntries("technology", "fr");

const experienceImages: Partial<
  Record<Entity<"experience">["id"], EditorialImageId>
> = {
  "experience:gendarmerie-nationale": "gendarmerie-illustration",
  "experience:armee-air-espace": "air-espace-illustration",
  "experience:elee": "developpement-saas",
  "experience:vitis": "developpement-web",
  "experience:leaseplan": "developpement-web",
};

function ExperienceTechnologies({
  experience,
}: {
  experience: Entity<"experience">;
}) {
  const known = technologies.filter(({ entity }) =>
    entity.related.includes(experience.id),
  );
  return (
    <ul
      className="technology-badges"
      aria-label="Technologies de cette expérience"
    >
      {experience.technologies.map((label) => {
        const technology = known.find(
          ({ copy }) =>
            copy.title === label ||
            (label === "React" && copy.title === "React.js"),
        );
        return (
          <li key={label}>
            {technology && <TechnologyMark id={technology.entity.id} />}
            {label}
          </li>
        );
      })}
    </ul>
  );
}

function ExperienceMissions({
  experience,
  sections,
}: {
  experience: Entity<"experience">;
  sections: NonNullable<(typeof experiences)[number]["copy"]["sections"]>;
}) {
  const expertise = relatedDetails(experience, "fr").filter(
    ({ entity }) => entity.kind === "expertise",
  );
  return (
    <div
      className="career-missions editorial-extension"
      role="group"
      aria-label="Missions et contributions"
    >
      <div className="career-mission-grid">
        {sections.map(({ title, items }) => (
          <section key={title} className="min-w-0">
            <h4 className="text-xs font-semibold">{title}</h4>
            <ul className="editorial-bullets">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {expertise.length > 0 && (
        <ul className="technology-badges" aria-label="Expertises associées">
          {expertise.map(({ entity, copy }) => (
            <li key={entity.id}>{copy.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Experience() {
  return (
    <section aria-label="Expériences professionnelles">
      <div className="career-layout">
        <header className="career-intro">
          <p className="editorial-eyebrow">Parcours professionnel</p>
          <h2 className="editorial-title" data-motion="title">
            Expériences professionnelles <span aria-hidden="true">/</span>
          </h2>
          <p className="text-sm text-muted">
            Missions, contributions et technologies
          </p>
          <figure>
            <EditorialImage id="parcours-montagne" />
            <figcaption>Illustration de parcours</figcaption>
          </figure>
        </header>
        <div className="min-w-0">
          <div className="compact-career-heading">
            <ModuleHeading
              icon={BriefcaseBusiness}
              title="Expériences professionnelles"
            >
              <span className="editorial-count">
                {experiences.length} expériences
              </span>
            </ModuleHeading>
          </div>
          <ol
            className="career-timeline"
            data-motion="timeline"
            aria-label="Chronologie des expériences"
          >
            {experiences.map(({ entity, copy }) => {
              const image = experienceImages[entity.id];
              const [lead, ...details] = copy.paragraphs ?? [];
              return (
                <li key={entity.id}>
                  <article
                    className="career-entry"
                    data-motion="item"
                    data-experience={entity.id}
                  >
                    {image && (
                      <figure className="career-illustration">
                        <EditorialImage id={image} />
                        <figcaption>Illustration</figcaption>
                      </figure>
                    )}
                    <div className="career-entry-copy">
                      <div className="career-entry-heading">
                        <h3>{copy.title}</h3>
                        <p className="career-date">
                          <CalendarDays size={13} aria-hidden="true" />
                          {formatYears(entity.period, "fr")}
                        </p>
                      </div>
                      <p className="career-role">
                        {entity.role.fr}
                        {entity.contract && (
                          <span className="font-normal text-muted">
                            {" "}
                            · {entity.contract.fr}
                          </span>
                        )}
                      </p>
                      {lead && <p className="career-description">{lead}</p>}
                      <ExperienceTechnologies experience={entity} />
                    </div>
                    {details.length > 0 && (
                      <div className="career-narrative editorial-extension">
                        {details.map((text) => (
                          <p key={text} className="max-w-[72ch]">
                            {text}
                          </p>
                        ))}
                      </div>
                    )}
                    {copy.sections?.length ? (
                      <ExperienceMissions
                        experience={entity}
                        sections={copy.sections}
                      />
                    ) : null}
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section className="academic-layout" aria-label="Formations">
      <header className="academic-banner">
        <div>
          <p className="editorial-eyebrow">Parcours académique</p>
          <h2 className="editorial-title" data-motion="title">
            <GraduationCap aria-hidden="true" />
            Formations <span aria-hidden="true">/</span>
          </h2>
        </div>
        <EditorialImage id="formation-etudes" />
      </header>
      <ol className="academic-grid" aria-label="Parcours académique">
        {formations.map(({ entity, copy }) => {
          const Icon = entity.period ? GraduationCap : BookOpen;
          return (
            <li key={entity.id}>
              <article className="academic-card" data-motion="item">
                <span className="academic-marker" aria-hidden="true">
                  <Icon size={19} />
                </span>
                <div className="grid min-w-0 gap-2">
                  <h3>{copy.title}</h3>
                  {entity.institution && (
                    <p className="academic-institution">
                      {entity.institution.fr}
                    </p>
                  )}
                  {entity.period && (
                    <p className="career-date">
                      <CalendarDays size={14} aria-hidden="true" />
                      {formatYears(entity.period, "fr")}
                    </p>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
