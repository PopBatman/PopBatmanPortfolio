import { expect, test } from "@playwright/test";

test("presents the Botty case directly with conceptual imagery and the approved architecture", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./bureau/");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const botty = page.locator('[data-widget="botty"]');
  await expect(
    botty.getByRole("heading", { name: "Botty", exact: true }),
  ).toBeVisible();
  await expect(
    botty.getByText("Illustration conceptuelle", { exact: true }),
  ).toBeInViewport();
  await expect(
    botty.getByText(
      /Une année de développement sans IA, suivie de six mois avec IA/,
    ),
  ).toBeVisible();
  await expect(
    botty.getByText("Arrêt du produit prévu.", { exact: true }),
  ).toBeVisible();
  await expect(
    botty
      .getByRole("list", { name: "Réalisation et statut" })
      .getByRole("listitem"),
  ).toHaveText([
    "Livraison d’un produit complet en production, avec CI/CD et configuration du serveur.",
    "Arrêt du produit prévu.",
  ]);
  await expect(
    botty.getByText(/au moment de l’atelier éditorial/),
  ).toBeVisible();
  await expect(
    botty
      .getByRole("list", { name: "Schéma conceptuel de Botty" })
      .getByRole("listitem"),
  ).toHaveText([
    "Données de marché",
    "Traitement Python",
    "PostgreSQL",
    "API Python / Flask",
    "Mobile React Native / Expo",
  ]);
  await expect(botty.getByRole("link")).toHaveCount(0);
  await expect(botty.getByRole("button")).toHaveCount(0);
});

test("interacts with the graph on its own tab at 390px, including the keyboard alternative", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./bureau/");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  await page.getByRole("tab", { name: "Architecture", exact: true }).click();
  const architecture = page.locator('[data-widget="architecture"]');
  await expect(
    architecture.getByRole("heading", { name: "Architecture de Botty" }),
  ).toBeVisible();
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
  const processing = text.getByRole("button", { name: "Traitement Python" });
  await processing.press("Enter");
  await expect(processing).toBeFocused();
  await expect(text.getByText(/effectuer des backtests/)).toBeVisible();
  await expect(page.getByRole("tab", { name: "Architecture" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});
