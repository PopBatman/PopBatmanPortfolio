import {
  formatYears,
  professionalContent,
  publishedEntries,
  validateContent,
} from "./content/professional-content";
import { Retro, Guestbook, PrintCV } from "./retro/retro";
import "./retro/retro.css";

export const metadata = { title: "Paul sur le Web — Paul Wattellier" };

export default function HomePage() {
  const errors = validateContent(professionalContent);
  if (errors.length) throw new Error(errors.join("\n"));
  const profile = publishedEntries("profile", "fr")[0].copy;
  const experience = publishedEntries("experience", "fr");
  const skills = publishedEntries("expertise", "fr").filter(
    ({ copy }) =>
      copy.paragraphs?.length || copy.summary?.length || copy.sections?.length,
  );
  const projects = publishedEntries("project", "fr");
  const education = publishedEntries("education", "fr");
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <Retro
      pages={[
        {
          id: "paul",
          title: "Qui suis-je ?",
          body: (
            <>
              <h3>{profile.title}</h3>
              {profile.paragraphs?.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <a href="#contact">Me contacter</a>
            </>
          ),
        },
        {
          id: "parcours",
          title: "Mon parcours",
          body: (
            <>
              {experience.map(({ entity, copy }) => (
                <section key={entity.id}>
                  <b>
                    {formatYears(entity.period, "fr")} · {copy.title}
                  </b>
                  <h3>{entity.role.fr}</h3>
                  {copy.paragraphs?.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  <em>{entity.technologies.join(" · ")}</em>
                </section>
              ))}
            </>
          ),
        },
        {
          id: "competences",
          title: "Mes compétences",
          body: (
            <>
              {skills.map(({ entity, copy }, index) => (
                <details key={entity.id} open={index === 0}>
                  <summary>{copy.title}</summary>
                  {(copy.paragraphs ?? copy.summary)?.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {copy.sections?.map((s) => (
                    <section key={s.title}>
                      <b>{s.title}</b>
                      <p>{s.items.join(" · ")}</p>
                    </section>
                  ))}
                </details>
              ))}
              <a href={base + "/bureau/"}>Explorer ma stack dans le bureau</a>
            </>
          ),
        },
        {
          id: "projets",
          title: "Mes projets",
          body: (
            <>
              {projects.map(({ entity, copy }) => (
                <section key={entity.id}>
                  <h3>{copy.title}</h3>
                  {(copy.paragraphs ?? copy.summary)?.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </section>
              ))}
              <p>
                <a href={base + "/bureau/"}>
                  Explorer le dossier Botty dans le bureau
                </a>
              </p>
              <a href="https://github.com/PopBatman">Mes dépôts sur GitHub</a>
            </>
          ),
        },
        {
          id: "cv",
          title: "Mon CV",
          body: (
            <>
              <h3>Paul Wattellier · {profile.title}</h3>
              <p>{profile.subtitle}</p>
              {experience.map(({ entity, copy }) => (
                <section key={entity.id}>
                  <b>
                    {formatYears(entity.period, "fr")} · {copy.title}
                  </b>
                  <div>
                    {entity.role.fr} · {entity.technologies.join(", ")}
                  </div>
                  {copy.paragraphs?.[0]}
                </section>
              ))}
              <h3>Formation</h3>
              {education.map(({ entity, copy }) => (
                <div key={entity.id}>
                  {entity.period && formatYears(entity.period, "fr")}{" "}
                  {copy.title}
                </div>
              ))}
              <PrintCV />
            </>
          ),
        },
        { id: "livre", title: "Livre d’or", body: <Guestbook /> },
        {
          id: "contact",
          title: "Me contacter",
          body: (
            <>
              <p>
                Une question sur un projet ? Retrouve-moi sur{" "}
                <a href="https://github.com/PopBatman">GitHub</a>.
              </p>
              <p>
                Pour laisser un mot sur cet ordinateur, ouvre le{" "}
                <a href="#livre">livre d’or</a>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
