import { expect, test } from "@playwright/test";

test("orders all experiences and opens detailed and concise career records", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const timeline = page.locator('[data-widget="experiences"]');
  const career = timeline.getByRole("list", {
    name: "Expériences professionnelles",
  });
  await expect(career.getByRole("button")).toHaveCount(5);
  for (const [index, title] of [
    "Gendarmerie nationale",
    "Armée de l’air et de l’espace",
    "Elée",
    "VITIS",
    "LeasePlan",
  ].entries()) {
    await expect(career.getByRole("button").nth(index)).toHaveAccessibleName(
      title,
    );
  }

  const gendarmerie = timeline.getByRole("button", {
    name: "Gendarmerie nationale",
  });
  await gendarmerie.press("Enter");
  const detail = timeline.locator(".consultation-detail");
  await expect(
    detail.getByRole("heading", { name: "Gendarmerie nationale" }),
  ).toBeFocused();
  await expect(
    detail.getByText("Ingénieur logiciel", { exact: true }),
  ).toBeVisible();
  await expect(
    detail.getByText("2025 – Aujourd’hui", { exact: true }),
  ).toBeVisible();
  await expect(
    detail.getByText("Contribution informelle au pilotage technique."),
  ).toBeVisible();
  await expect(
    detail.getByRole("heading", { name: "Pratiques agentiques" }),
  ).toBeVisible();
  await detail.getByRole("button", { name: "IA agentique" }).click();
  const expertise = page.locator(
    '[data-widget="expertises"] .consultation-detail',
  );
  await expect(
    expertise.getByRole("heading", { name: "IA agentique" }),
  ).toBeFocused();
  await expect(
    detail.getByRole("heading", { name: "Gendarmerie nationale" }),
  ).toBeVisible();
  await detail.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(detail).toHaveCount(0);
  await expect(gendarmerie).toBeFocused();

  const army = timeline.getByRole("button", {
    name: "Armée de l’air et de l’espace",
  });
  await army.press("Enter");
  await expect(
    detail.getByRole("heading", { name: "Armée de l’air et de l’espace" }),
  ).toBeVisible();
  await expect(
    detail.getByText("Ingénieur R&D / Officier sous contrat"),
  ).toBeVisible();
  await expect(detail.getByText(/unique développeur/)).toBeVisible();
  await expect(
    detail.getByText("Django REST Framework", { exact: true }),
  ).toBeVisible();
  await detail.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(detail).toHaveCount(0);
  await expect(army).toBeFocused();

  const elee = timeline.getByRole("button", { name: "Elée" });
  await elee.press("Enter");
  await expect(detail.getByRole("heading", { name: "Elée" })).toBeVisible();
  await expect(detail.getByText("2021", { exact: true })).toBeVisible();
  await expect(
    detail.getByText(/rôle informel de référent frontend/),
  ).toBeVisible();
  await detail.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(detail).toHaveCount(0);
  await expect(elee).toBeFocused();
  const vitis = timeline.getByRole("button", { name: "VITIS" });
  await vitis.press("Enter");
  await expect(detail.getByRole("heading", { name: "VITIS" })).toBeVisible();
  await expect(detail.getByText("Alternance puis CDD")).toBeVisible();
  await detail.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(detail).toHaveCount(0);
  await expect(vitis).toBeFocused();
  const leaseplan = timeline.getByRole("button", { name: "LeasePlan" });
  await leaseplan.press("Enter");
  await expect(
    detail.getByRole("heading", { name: "LeasePlan" }),
  ).toBeVisible();
  await expect(detail.getByText("Stage puis alternance")).toBeVisible();
  await expect(detail.getByText("JHipster", { exact: true })).toBeVisible();
  await detail.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(detail).toHaveCount(0);
  await expect(leaseplan).toBeFocused();
});

test("adds the education and interests widgets on mobile without horizontal overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto("./");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const add = page
    .locator(".workspace-panel")
    .locator("summary[aria-label='Ajouter un module']");
  await page.getByRole("tab", { name: "Formations", exact: true }).click();
  const education = page.locator('[data-widget="formations"]');
  await expect(education.getByRole("listitem")).toHaveCount(4);
  await expect(education.getByText("Apprentissage autodidacte")).toBeVisible();
  const degree = education.getByRole("button", { name: "BTS SIO" });
  await degree.click();
  const detail = education.locator(".consultation-detail");
  await expect(detail.getByText("IMCP", { exact: true })).toBeVisible();
  await expect(detail.getByText("2015 – 2017")).toBeVisible();
  await detail.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(degree).toBeFocused();
  await add.click();
  await page
    .getByRole("button", { name: "Centres d’intérêt", exact: true })
    .click();
  const interests = page.locator('[data-widget="interets"]');
  await expect(interests.getByRole("listitem")).toHaveText([
    "Tennis et engagement associatif",
    "Finance",
    "Intelligence artificielle",
    "Nouvelles technologies",
    "Culture fantastique et Le Seigneur des anneaux",
  ]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
});
