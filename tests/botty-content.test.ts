import { expect, it } from "vitest";
import { BOTTY_ARCHITECTURE_ID, BOTTY_ID } from "../app/content/botty-content";
import {
  professionalContent,
  publishedEntries,
  relatedDetails,
  validateContent,
} from "../app/content/professional-content";

it("keeps Botty as the sole published project and marks the conceptual architecture", () => {
  expect(validateContent(professionalContent)).toEqual([]);
  const projects = publishedEntries("project", "fr");
  expect(projects.map(({ entity }) => entity.id)).toEqual([BOTTY_ID]);
  expect(projects[0].entity.stage).toBe("operational");
  expect(projects[0].copy.paragraphs?.[0]).toContain(
    "au moment de l’atelier éditorial",
  );
  expect(
    relatedDetails(projects[0].entity, "fr").map(({ entity }) => entity.id),
  ).toContain(BOTTY_ARCHITECTURE_ID);
  const architecture = publishedEntries("architecture", "fr")[0];
  expect(architecture.copy.paragraphs?.[0]).toContain("à valider");
  expect(
    architecture.entity.diagram?.connections.map(
      ({ from, to, bidirectional }) => [from, to, !!bidirectional],
    ),
  ).toEqual([
    ["market", "processing", false],
    ["processing", "database", false],
    ["database", "api", true],
    ["api", "mobile", true],
  ]);
});
