import { expect, test } from "@playwright/test";

test("keeps filtering and graph interactions independent of other panels and stored preferences", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1672, height: 941 });
  await page.goto("./bureau/");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  await page.getByRole("tab", { name: "Architecture", exact: true }).click();
  const tabs = page.getByRole("tab", { selected: true });
  const selected = await tabs.allTextContents();
  const stack = page.locator('[data-widget="stack"]');
  const architecture = page.locator('[data-widget="architecture"]');
  const storage = () =>
    page.evaluate(() => localStorage.getItem("popbatman-workspace"));
  const before = await storage();
  const graphChoice = architecture.getByRole("button", {
    name: "PostgreSQL",
    exact: true,
  });
  await graphChoice.press("Enter");
  await expect(graphChoice).toBeFocused();
  await expect(graphChoice).toHaveAttribute("aria-pressed", "true");
  await stack.getByRole("searchbox").fill("Python");
  await expect(
    stack
      .getByRole("list", { name: "Technologies du catalogue" })
      .getByRole("heading"),
  ).toHaveText(["Python"]);
  await expect(graphChoice).toHaveAttribute("aria-pressed", "true");
  await expect(tabs).toHaveText(selected);
  await expect(page.getByRole("tab")).toHaveCount(9);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(
    page.getByRole("button", {
      name: /Retour à la liste|Consulter le profil|Consulter l’étude de cas/,
    }),
  ).toHaveCount(0);
  expect(await storage()).toBe(before);
});

test("renders profile, availability, contact and interests as autonomous modules", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./bureau/");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const presentation = page.locator('[data-widget="presentation"]');
  await expect(
    presentation.getByRole("heading", {
      name: "Ingénieur logiciel",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    presentation.getByText(
      "Architecture logicielle · Pilotage technique · IA agentique",
    ),
  ).toBeVisible();
  await expect(presentation.getByRole("button")).toHaveCount(0);

  await page.getByRole("tab", { name: "Disponibilité", exact: true }).click();
  const availability = page.locator('[data-widget="disponibilite"]');
  await expect(
    availability.getByRole("heading", {
      name: "À l’écoute de nouvelles opportunités",
    }),
  ).toBeVisible();
  await expect(
    availability.getByText("CDI · Freelance", { exact: true }),
  ).toBeVisible();
  await expect(
    availability.getByText("IA / automatisation", { exact: true }),
  ).toBeVisible();

  await page.getByRole("tab", { name: "Contact", exact: true }).click();
  const contact = page.locator('[data-widget="contact"]');
  await expect(
    contact.getByRole("link", { name: "Profil GitHub" }),
  ).toHaveAttribute("href", "https://github.com/PopBatman");
  await expect(contact.getByRole("button")).toHaveCount(0);

  await page.getByRole("button", { name: "Ouvrir la navigation" }).click();
  await page
    .getByRole("button", { name: "Ouvrir : Centres d’intérêt" })
    .click();
  const interests = page.locator('[data-widget="interets"]');
  await expect(interests.getByRole("heading", { level: 3 })).toHaveText([
    "Tennis et engagement associatif",
    "Finance",
    "Intelligence artificielle",
    "Nouvelles technologies",
    "Culture fantastique et Le Seigneur des anneaux",
  ]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});

test("uses the compact profile summaries and gives the full story priority in Solo", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1672, height: 941 });
  await page.goto("./bureau/");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const presentation = page.locator('[data-widget="presentation"]');
  const summary = presentation.locator(".profile-summary");
  await expect(summary).toBeInViewport();
  await expect(summary.locator("p")).toHaveText([
    "Je conçois et développe des solutions logicielles en intervenant sur l'ensemble du cycle projet, du recueil des besoins à la mise en production.",
    "Aujourd'hui, je m'intéresse particulièrement à l'industrialisation du développement et à l'intégration de l'IA dans les méthodes de travail des équipes techniques.",
  ]);
  await page.getByRole("button", { name: "Solo", exact: true }).click();
  await expect(summary).toBeHidden();
  await expect(
    presentation.getByRole("heading", { name: "Parcours et démarche" }),
  ).toBeInViewport();
  await expect(
    presentation.getByText(/Mon parcours m'a progressivement amené/),
  ).toBeVisible();
  await expect(
    presentation.getByText(/Je souhaite poursuivre mon évolution/),
  ).toBeVisible();
  await expect(
    presentation.getByText("Chef de projet technique"),
  ).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(summary).toBeInViewport();
  const conclusion = presentation.getByText(
    /Je souhaite poursuivre mon évolution/,
  );
  await conclusion.scrollIntoViewIfNeeded();
  await expect(conclusion).toBeInViewport();
  await expect(page.getByRole("tab")).toHaveCount(9);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
