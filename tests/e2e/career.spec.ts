import { expect, test } from "@playwright/test";

test("renders five chronological experiences and their approved missions in place", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1672, height: 941 });
  await page.goto("./bureau/");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const panel = page.locator('[data-widget="experiences"]');
  const timeline = panel.getByRole("list", {
    name: "Chronologie des expériences",
  });
  await expect(timeline.getByRole("heading", { level: 3 })).toHaveText([
    "Gendarmerie nationale",
    "Armée de l’air et de l’espace",
    "Elée",
    "VITIS",
    "LeasePlan",
  ]);
  const experience = timeline.getByRole("article");
  await expect(
    experience.first().getByText("2025 – Aujourd’hui"),
  ).toBeVisible();
  await expect(
    experience.nth(1).getByText("Ingénieur R&D / Officier sous contrat"),
  ).toBeVisible();
  await expect(experience.nth(1).getByRole("heading")).toBeInViewport();
  await expect(
    timeline.getByRole("group", { name: "Missions et contributions" }),
  ).toHaveCount(0);
  await expect(
    experience.nth(1).getByText("Django REST Framework", { exact: true }),
  ).toBeVisible();
  const eleeContribution = experience
    .nth(2)
    .getByText(/rôle informel de référent sur les problématiques frontend/);
  await expect(
    experience
      .nth(2)
      .getByText(/Participation au développement d'une solution SaaS/),
  ).toBeVisible();
  await expect(eleeContribution).toBeHidden();
  await expect(
    experience.nth(3).getByText("Alternance puis CDD"),
  ).toBeVisible();
  await expect(
    experience.last().getByText("Stage puis alternance"),
  ).toBeVisible();
  await expect(
    experience.last().getByText("JHipster", { exact: true }),
  ).toBeVisible();
  await expect(timeline.getByRole("button")).toHaveCount(0);

  await page.getByRole("button", { name: "Solo", exact: true }).click();
  await page.getByRole("tab", { name: "Expériences", exact: true }).click();
  const intro = panel.locator(".career-intro").getByRole("heading");
  await expect(intro).toBeInViewport();
  expect(await intro.evaluate((element) => element.scrollWidth)).toBe(
    await intro.evaluate((element) => element.clientWidth),
  );
  await expect(
    experience
      .first()
      .getByRole("group", { name: "Missions et contributions" })
      .getByText("Contribution informelle au pilotage technique."),
  ).toBeVisible();
  await expect(
    experience
      .nth(1)
      .getByText("Rédaction des spécifications fonctionnelles et techniques."),
  ).toBeVisible();
  await expect(
    experience
      .nth(1)
      .getByText("Conception complète de l’application à partir de zéro."),
  ).toBeVisible();
  await expect(eleeContribution).toBeVisible();
  await expect(
    experience.nth(3).getByText("Équipe de deux personnes."),
  ).toBeVisible();
  await expect(
    panel.getByRole("group", { name: "Missions et contributions" }),
  ).toHaveCount(3);
});

test("shows the four education entries and lets visitors scroll to every experience at 390px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./bureau/");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  await page.getByRole("tab", { name: "Expériences", exact: true }).click();
  const experience = page.locator('[data-widget="experiences"]');
  await experience
    .getByRole("heading", { name: "LeasePlan" })
    .scrollIntoViewIfNeeded();
  await expect(
    experience.getByRole("heading", { name: "LeasePlan" }),
  ).toBeInViewport();
  expect(await experience.evaluate((panel) => panel.scrollTop)).toBeGreaterThan(
    0,
  );
  await page.getByRole("tab", { name: "Formations", exact: true }).click();
  const education = page.locator('[data-widget="formations"]');
  await expect(education.getByRole("article")).toHaveCount(4);
  await expect(education.getByRole("heading", { level: 3 })).toHaveText([
    "Mastère Expert Digital Marketing",
    "Mastère Chef de projet digital",
    "BTS SIO",
    "Apprentissage autodidacte",
  ]);
  await expect(
    education.getByText("Digital School of Paris", { exact: true }),
  ).toHaveCount(2);
  await expect(education.getByText("IMCP", { exact: true })).toBeVisible();
  await expect(
    education.getByText("2015 – 2017", { exact: true }),
  ).toBeVisible();
  await expect(education.getByRole("button")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});
