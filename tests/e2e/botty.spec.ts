import { expect, test } from "@playwright/test";

test("opens Botty’s case, explores the diagram and restores dialog focus", async ({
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
  const dialog = page.getByRole("dialog");
  await expect(
    dialog.getByRole("heading", { name: "Botty", exact: true }),
  ).toBeFocused();
  await expect(
    dialog.getByText(
      /Une année de développement sans IA, suivie de six mois avec IA/,
    ),
  ).toBeVisible();
  await expect(dialog.getByText("Arrêt du produit prévu.")).toBeVisible();
  await expect(dialog.getByRole("link")).toHaveCount(0);
  await dialog
    .getByRole("button", { name: "Architecture de Botty" })
    .press("Enter");
  await expect(
    dialog.getByRole("heading", { name: "Architecture de Botty" }),
  ).toBeFocused();
  await expect(dialog.getByText(/Schéma de travail à valider/)).toBeVisible();
  const diagram = dialog.locator(".architecture-flow");
  await expect(diagram.locator(".react-flow__node")).toHaveCount(5);
  await expect(diagram.locator(".react-flow__edge")).toHaveCount(4);
  await diagram
    .locator(".react-flow__node")
    .filter({ hasText: "API Python / Flask" })
    .click();
  const text = dialog.getByRole("region", {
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
  await dialog.getByRole("button", { name: "Fiche précédente" }).click();
  await expect(
    dialog.getByRole("heading", { name: "Botty", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog.professional-dialog")).toHaveCount(0);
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
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveAccessibleName("Armée de l’air et de l’espace");
  await dialog
    .getByRole("button", { name: "React", exact: true })
    .press("Enter");
  await expect(
    dialog.getByRole("heading", { name: "React.js", exact: true }),
  ).toBeFocused();
  await dialog.getByRole("button", { name: "Fiche précédente" }).click();
  await expect(
    dialog.getByRole("button", { name: "React", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog.professional-dialog")).toHaveCount(0);
  await page.getByRole("tab", { name: "Botty", exact: true }).click();
  await page.getByRole("button", { name: "Consulter l’étude de cas" }).click();
  await dialog.getByRole("button", { name: "Architecture de Botty" }).click();
  await expect(
    dialog.getByRole("region", { name: "Description textuelle du schéma" }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
});
