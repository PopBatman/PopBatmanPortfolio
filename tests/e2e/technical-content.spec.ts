import { expect, test } from "@playwright/test";

test("navigates featured technologies, verified experience and the categorized stack by keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const stack = page.locator('[data-widget="stack"]');
  const featured = stack.getByRole("list", { name: "Technologies à la une" });
  await expect(featured.getByRole("listitem")).toHaveCount(12);
  await expect(featured.getByRole("button")).toHaveText([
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
  const logos = featured.locator("img");
  await expect(logos).toHaveCount(10);
  for (const logo of await logos.all()) {
    await logo.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        logo.evaluate((element, prefix) => {
          if (!(element instanceof HTMLImageElement)) return false;
          const source = new URL(element.currentSrc || element.src);
          return (
            element.complete &&
            element.naturalWidth > 0 &&
            source.pathname.startsWith(prefix + "/assets/technologies/")
          );
        }, process.env.NEXT_PUBLIC_BASE_PATH ?? ""),
      )
      .toBe(true);
    await expect(logo).toHaveAttribute("alt", "");
  }
  const python = featured.getByRole("button", { name: "Python", exact: true });
  await python.press("Enter");
  const detail = stack.locator(".consultation-detail");
  await expect(detail.getByRole("heading", { name: "Python" })).toBeFocused();
  await expect(detail.getByText("Usage actuel", { exact: true })).toBeVisible();
  await detail
    .getByRole("button", { name: "Gendarmerie nationale" })
    .press("Enter");
  await expect(
    page
      .locator('[data-widget="experiences"] .consultation-detail')
      .getByRole("heading", { name: "Gendarmerie nationale" }),
  ).toBeFocused();
  await detail.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(python).toBeFocused();

  await stack
    .getByRole("button", { name: "Toutes les technologies" })
    .press("Enter");
  const catalogue = stack.getByRole("list", {
    name: "Technologies du catalogue",
  });
  await expect(catalogue.getByRole("listitem")).toHaveCount(44);
  await stack
    .getByRole("combobox", { name: "Catégorie" })
    .selectOption("quality");
  await stack
    .getByRole("combobox", { name: "Statut d’usage" })
    .selectOption("exploration");
  const search = stack.getByRole("searchbox");
  await search.fill("play");
  const playwright = catalogue.getByRole("button", {
    name: "Playwright",
    exact: true,
  });
  await expect(catalogue.getByRole("listitem")).toHaveCount(1);
  await playwright.press("Enter");
  await expect(
    detail.getByRole("heading", { name: "Playwright" }),
  ).toBeFocused();
  await expect(detail.getByText("Exploration", { exact: true })).toBeVisible();
  await expect(detail.getByText("Niveau d’autonomie")).toHaveCount(0);
  await detail.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(search).toHaveValue("play");
  await expect(stack.getByRole("combobox", { name: "Catégorie" })).toHaveValue(
    "quality",
  );
  await expect(
    stack.getByRole("combobox", { name: "Statut d’usage" }),
  ).toHaveValue("exploration");
  await expect(playwright).toBeFocused();
  await expect(playwright).toHaveAttribute("data-selected", "true");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("lists expertise and transversal autonomy on a mobile workspace", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto("./");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  await page.getByRole("tab", { name: "Expertises", exact: true }).click();
  const widget = page.locator('[data-widget="expertises"]');
  await expect(widget.getByRole("listitem")).toHaveCount(8);
  const architecture = widget.getByRole("button", {
    name: "Architecture logicielle",
  });
  await architecture.click();
  const detail = widget.locator(".consultation-detail");
  await expect(detail.getByText("Autonome", { exact: true })).toBeVisible();
  await expect(
    detail.getByRole("button", { name: "Armée de l’air et de l’espace" }),
  ).toBeVisible();
  await detail.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(detail).toHaveCount(0);
  await expect(architecture).toBeFocused();

  await widget
    .getByRole("button", { name: "Compétences transversales" })
    .click();
  await expect(
    detail.getByRole("heading", { name: "Compétences transversales" }),
  ).toBeVisible();
  await expect(detail.getByRole("button")).toHaveCount(18);
  await detail.getByRole("button", { name: "OWASP" }).click();
  await expect(
    detail.getByText("En développement", { exact: true }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
});
