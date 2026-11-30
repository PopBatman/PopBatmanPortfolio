import { expect, test } from "@playwright/test";

test("filters all approved technologies locally and retains their relations as text", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const stack = page.locator('[data-widget="stack"]');
  const gallery = stack.getByRole("list", {
    name: "Technologies du catalogue",
  });
  await expect(gallery.getByRole("listitem")).toHaveCount(44);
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
  const images = gallery.locator("img");
  await expect(images).toHaveCount(10);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (img: HTMLImageElement) =>
            img.complete &&
            img.naturalWidth > 0 &&
            new URL(img.currentSrc).pathname.includes("/assets/technologies/"),
        ),
      )
      .toBe(true);
  }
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

test("shows expertise, levels and all transversal skills without descriptive controls", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  await page.getByRole("tab", { name: "Expertises", exact: true }).click();
  const expertise = page.locator('[data-widget="expertises"]');
  await expect(
    expertise
      .getByRole("heading", { level: 3 })
      .filter({ hasNotText: "Compétences transversales" }),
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
