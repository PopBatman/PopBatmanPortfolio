import { BriefcaseBusiness, CalendarDays, GraduationCap } from "lucide-react";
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
                      {copy.paragraphs?.map((text) => (
                        <p key={text} className="career-description">
                          {text}
                        </p>
                      ))}
                      <ExperienceTechnologies experience={entity} />
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <section
        className="career-depth"
        aria-labelledby="missions-professionnelles"
      >
        <h3 id="missions-professionnelles" className="section-title">
          Missions et contributions
        </h3>
        <div className="career-depth-grid">
          {experiences
            .filter(({ copy }) => copy.sections?.length)
            .map(({ entity, copy }) => (
              <article key={entity.id} className="editorial-card">
                <h4>{copy.title}</h4>
                {copy.sections?.map(({ title, items }) => (
                  <section key={title} className="mt-3">
                    <h5 className="text-sm font-semibold">{title}</h5>
                    <ul className="editorial-bullets">
                      {items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                ))}
                <ul
                  className="technology-badges"
                  aria-label="Expertises associées"
                >
                  {relatedDetails(entity, "fr")
                    .filter(({ entity }) => entity.kind === "expertise")
                    .map(({ entity, copy }) => (
                      <li key={entity.id}>{copy.title}</li>
                    ))}
                </ul>
              </article>
            ))}
        </div>
      </section>
    </section>
  );
}

export function Education() {
  return (
    <section aria-label="Formations">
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
        {formations.map(({ entity, copy }) => (
          <li key={entity.id}>
            <article className="academic-card" data-motion="item">
              {entity.institution && (
                <p className="academic-institution">{entity.institution.fr}</p>
              )}
              <h3>{copy.title}</h3>
              {entity.period && (
                <p className="career-date">
                  <CalendarDays size={15} aria-hidden="true" />
                  {formatYears(entity.period, "fr")}
                </p>
              )}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
