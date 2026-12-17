import { expect, test } from "@playwright/test";

test("filters all approved technologies locally and retains their relations as text", async ({
  page,
  baseURL,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./bureau/");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const stack = page.locator('[data-widget="stack"]');
  const gallery = stack.getByRole("list", {
    name: "Technologies du catalogue",
  });
  await expect(gallery.getByRole("listitem")).toHaveCount(12);
  const catalogue = stack.getByRole("button", {
    name: "Voir les 44 technologies",
  });
  await catalogue.press("Enter");
  await expect(
    stack.getByRole("button", { name: "Revenir à la sélection" }),
  ).toHaveAttribute("aria-expanded", "true");
  await expect(gallery.getByRole("listitem")).toHaveCount(44);
  const images = gallery.locator("img");
  await expect(images).toHaveCount(37);
  await expect(gallery.locator('[data-mark="fallback"]')).toHaveCount(7);
  const assetsPath = new URL("assets/technologies/", baseURL).href;
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (img: HTMLImageElement, path) =>
            img.complete &&
            img.naturalWidth > 0 &&
            img.currentSrc.startsWith(path),
          assetsPath,
        ),
      )
      .toBe(true);
  }
  const category = stack.getByRole("combobox", { name: "Catégorie" });
  await category.selectOption("featured");
  await expect(gallery.getByRole("heading")).toHaveText([
    "Python",
    "React.js",
    "Django",
    "FastAPI",
    "PostgreSQL",
    "Docker",
    "GitLab CI/CD",
    "GitHub Actions",
    "ChatGPT",
    "Codex",
    "Claude",
    "n8n",
  ]);
  await expect(images).toHaveCount(10);
  const python = gallery.locator('[data-technology="technology:python"]');
  await expect(
    python.getByText("Usage actuel", { exact: true }),
  ).toBeAttached();
  await expect(python.getByText(/Gendarmerie nationale/)).toBeAttached();
  await expect(python.getByRole("link")).toHaveCount(0);
  await category.selectOption("quality");
  await stack
    .getByRole("combobox", { name: "Usage" })
    .selectOption("exploration");
  const search = stack.getByRole("searchbox", {
    name: "Rechercher une technologie",
  });
  await search.fill("PLAY");
  await expect(gallery.getByRole("heading")).toHaveText(["Playwright"]);
  await expect(stack.getByRole("status")).toHaveText("1 technologie");
  await search.fill("ancien logo");
  await expect(
    stack.getByText("Aucune technologie ne correspond à ces filtres."),
  ).toBeVisible();
  await expect(stack.getByRole("status")).toHaveText("0 technologies");
});

test("preserves the Stack catalogue and filters across the four presets and a mobile resize", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./bureau/");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const stack = page.locator('[data-widget="stack"]');
  const gallery = stack.getByRole("list", {
    name: "Technologies du catalogue",
  });
  const tab = page.getByRole("tab", { name: "Stack technique", exact: true });
  const search = stack.getByRole("searchbox");
  await page.getByRole("button", { name: "Solo", exact: true }).click();
  await tab.click();
  await expect(gallery.getByRole("listitem")).toHaveCount(44);

  const category = stack.getByRole("combobox", { name: "Catégorie" });
  const usage = stack.getByRole("combobox", { name: "Usage" });
  await category.selectOption("quality");
  await usage.selectOption("exploration");
  await search.fill("VIT");
  for (const label of ["2 colonnes", "2 lignes", "4 zones", "Solo"]) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await tab.click();
    await expect(search).toHaveValue("VIT");
    await expect(category).toHaveValue("quality");
    await expect(usage).toHaveValue("exploration");
    await expect(gallery.getByRole("heading")).toHaveText(["Vitest"]);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(gallery.getByRole("heading")).toHaveText(["Vitest"]);
  await search.clear();
  await category.selectOption("all");
  await usage.selectOption("");
  await expect(gallery.getByRole("listitem")).toHaveCount(12);
  await stack.getByRole("button", { name: "Voir les 44 technologies" }).click();
  await expect(gallery.getByRole("listitem")).toHaveCount(44);
  await stack.getByRole("button", { name: "Revenir à la sélection" }).click();
  await expect(gallery.getByRole("listitem")).toHaveCount(12);
  await expect(page.getByRole("tab")).toHaveCount(9);
});

test("shows expertise, levels and all transversal skills without descriptive controls", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1672, height: 941 });
  await page.goto("./bureau/");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  await page.getByRole("tab", { name: "Expertises", exact: true }).click();
  const expertise = page.locator('[data-widget="expertises"]');
  const pillars = expertise.getByRole("list", { name: "Piliers éditoriaux" });
  await expect(pillars.getByRole("heading", { level: 3 })).toHaveText([
    "Pilotage technique",
    "Architecture logicielle",
    "Développement FullStack",
    "Industrialisation & DevOps",
    "IA & développement agentique",
    "Qualité logicielle",
  ]);
  for (const pillar of await pillars.getByRole("listitem").all()) {
    await expect(pillar).toBeInViewport({ ratio: 0.98 });
  }
  await expect(
    pillars.getByRole("list", { name: "Références du catalogue" }),
  ).toHaveCount(0);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("tab", { name: "Expertises", exact: true }).click();
  await expect(
    expertise
      .getByRole("region", { name: "Expertises complémentaires" })
      .getByRole("heading", { level: 4 }),
  ).toHaveText(["Data Engineering", "Sécurité applicative"]);
  await expect(
    expertise.getByRole("list", { name: "Références du catalogue" }),
  ).toHaveCount(8);
  await expect(
    expertise.getByText(
      "Conception et évolution d’architectures applicatives.",
      { exact: true },
    ),
  ).toBeVisible();
  const skills = expertise.getByRole("region", {
    name: "Compétences transversales",
  });
  await expect(skills.getByRole("listitem")).toHaveCount(17);
  await expect(skills.getByText("OWASP", { exact: true })).toBeVisible();
  await expect(
    skills.getByRole("heading", { name: "En développement", exact: true }),
  ).toBeVisible();
  await expect(expertise.getByRole("button")).toHaveCount(0);
});
