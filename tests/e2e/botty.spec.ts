import { expect, test } from "@playwright/test";

test("opens Botty’s case, explores the diagram and keeps the case in its tab", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 950 });
  await page.goto("./");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const trigger = page.getByRole("button", {
    name: "Consulter l’étude de cas",
  });
  await trigger.press("Enter");
  const detail = page.locator('[data-widget="botty"] .consultation-detail');
  await expect(
    detail.getByRole("heading", { name: "Botty", exact: true }),
  ).toBeFocused();
  await expect(
    detail.getByText(
      /Une année de développement sans IA, suivie de six mois avec IA/,
    ),
  ).toBeVisible();
  await expect(detail.getByText("Arrêt du produit prévu.")).toBeVisible();
  await expect(detail.getByRole("link")).toHaveCount(0);
  await detail
    .getByRole("button", { name: "Architecture de Botty" })
    .press("Enter");
  const architecture = page.locator(
    '[data-widget="architecture"] .consultation-detail',
  );
  await expect(
    architecture.getByRole("heading", { name: "Architecture de Botty" }),
  ).toBeFocused();
  await expect(
    architecture.getByText(/Schéma de travail à valider/),
  ).toBeVisible();
  const diagram = architecture.locator(".architecture-flow");
  await expect(diagram.locator(".react-flow__node")).toHaveCount(5);
  await expect(diagram.locator(".react-flow__edge")).toHaveCount(4);
  await diagram
    .locator(".react-flow__node")
    .filter({ hasText: "API Python / Flask" })
    .click();
  const text = architecture.getByRole("region", {
    name: "Description textuelle du schéma",
  });
  await expect(
    text.getByRole("button", { name: "API Python / Flask" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    text.getByText("PostgreSQL ↔ API Python / Flask", { exact: true }),
  ).toBeVisible();
  await text.getByRole("button", { name: "Traitement Python" }).press("Enter");
  await expect(text.getByText(/effectuer des backtests/)).toBeVisible();
  await page.getByRole("tab", { name: "Botty", exact: true }).click();
  await expect(
    detail.getByRole("heading", { name: "Botty", exact: true }),
  ).toBeVisible();
  await detail.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test("navigates from a career technology without changing its historical label", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto("./");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  await page.getByRole("tab", { name: "Expériences", exact: true }).click();
  await page
    .getByRole("button", { name: "Armée de l’air et de l’espace" })
    .click();
  const career = page.locator(
    '[data-widget="experiences"] .consultation-detail',
  );
  await expect(
    career.getByRole("heading", { name: "Armée de l’air et de l’espace" }),
  ).toBeVisible();
  await career
    .getByRole("button", { name: "React", exact: true })
    .press("Enter");
  const stack = page.locator('[data-widget="stack"] .consultation-detail');
  await expect(
    stack.getByRole("heading", { name: "React.js", exact: true }),
  ).toBeFocused();
  await page.getByRole("tab", { name: "Expériences", exact: true }).click();
  await expect(
    career.getByRole("button", { name: "React", exact: true }),
  ).toBeVisible();
  await career.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("tab", { name: "Botty", exact: true }).click();
  await page.getByRole("button", { name: "Consulter l’étude de cas" }).click();
  await page
    .locator('[data-widget="botty"] .consultation-detail')
    .getByRole("button", { name: "Architecture de Botty" })
    .click();
  await expect(
    page.getByRole("region", { name: "Description textuelle du schéma" }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
});
