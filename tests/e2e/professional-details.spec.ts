import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
});

test("consults the profile and related modules without creating duplicate tabs", async ({
  page,
}) => {
  const profile = page.locator('[data-widget="presentation"]');
  const trigger = profile.getByRole("button", { name: "Consulter le profil" });
  await expect(
    profile.getByText(
      "FullStack · Architecture logicielle · Pilotage technique · IA agentique",
    ),
  ).toBeVisible();
  await trigger.press("Enter");
  const detail = profile.locator(".consultation-detail");
  await expect(
    detail.getByRole("heading", { name: "Développeur polyvalent" }),
  ).toBeFocused();
  await expect(
    detail.getByRole("heading", { name: "Parcours professionnel" }),
  ).toBeVisible();
  await detail
    .getByRole("button", { name: "Architecture logicielle" })
    .press("Enter");
  await expect(
    page
      .locator('[data-widget="expertises"] .consultation-detail')
      .getByRole("heading", { name: "Architecture logicielle" }),
  ).toBeFocused();
  await detail.getByRole("button", { name: "Disponibilité" }).click();
  const availability = page.locator(
    '[data-widget="disponibilite"] .consultation-detail',
  );
  await expect(
    availability.getByRole("heading", {
      name: "À l’écoute de nouvelles opportunités",
    }),
  ).toBeFocused();
  await expect(
    availability.getByText("CDI · Freelance", { exact: true }),
  ).toBeVisible();
  await expect(
    availability.getByText(/Chef de projet technique.*DevOps/),
  ).toBeVisible();
  await expect(page.getByRole("tab")).toHaveCount(9);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("shows availability badges and returns focus on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.getByRole("tab", { name: "Disponibilité", exact: true }).click();
  const widget = page.locator('[data-widget="disponibilite"]');
  await expect(widget.getByRole("listitem")).toHaveText([
    "CDI",
    "Freelance",
    "France",
    "International",
    "Hybride",
    "Télétravail",
  ]);
  const trigger = widget.getByRole("button", { name: "Détails" });
  await trigger.click();
  const detail = widget.locator(".consultation-detail");
  await expect(detail.getByText(/IA \/ automatisation/)).toBeVisible();
  await expect(widget.locator(".consultation-master")).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
  await detail.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(trigger).toBeFocused();
});

test("keeps selection when expanding a panel, switching presets and reopening a tab", async ({
  page,
}) => {
  const stack = page.locator('[data-widget="stack"]');
  const master = stack.locator(".consultation-master");
  const detail = stack.locator(".consultation-detail");
  await stack.getByRole("button", { name: "Python", exact: true }).click();
  await expect(master).toBeHidden();
  await expect(detail.getByRole("heading", { name: "Python" })).toBeFocused();
  await page.getByRole("button", { name: "Agrandir le panneau 2" }).click();
  await expect(master).toBeVisible();
  await expect(detail.getByRole("heading", { name: "Python" })).toBeVisible();
  await page.getByRole("button", { name: "Rétablir les panneaux" }).click();
  for (const mode of ["2 colonnes", "2 lignes", "Solo", "4 zones"]) {
    await page.getByRole("button", { name: mode, exact: true }).click();
    await page.getByRole("tab", { name: "Stack technique" }).click();
    await expect(detail.getByRole("heading", { name: "Python" })).toBeVisible();
  }
  await page.getByRole("button", { name: "Fermer Stack technique" }).click();
  await page.getByRole("button", { name: "Ouvrir : Stack technique" }).click();
  await expect(detail.getByRole("heading", { name: "Python" })).toBeVisible();
  await detail.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(
    stack.getByRole("button", { name: "Python", exact: true }),
  ).toBeFocused();
});

test("keeps independently opened details in their respective panels", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Consulter le profil" }).click();
  const profile = page.locator(
    '[data-widget="presentation"] .consultation-detail',
  );
  await expect(
    profile.getByRole("heading", { name: "Développeur polyvalent" }),
  ).toBeVisible();
  const stack = page.locator('[data-widget="stack"]');
  await stack.getByRole("button", { name: "Python", exact: true }).click();
  await expect(
    stack
      .locator(".consultation-detail")
      .getByRole("heading", { name: "Python" }),
  ).toBeVisible();
  await expect(
    profile.getByRole("heading", { name: "Développeur polyvalent" }),
  ).toBeVisible();
  await stack.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(profile).toBeVisible();
});

test("restores the mobile catalogue scroll position and card focus after return", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("tab", { name: "Stack technique", exact: true }).click();
  const stack = page.locator('[data-widget="stack"]');
  await stack.getByRole("button", { name: "Toutes les technologies" }).click();
  const master = stack.locator(".consultation-master");
  const technology = stack.getByRole("button", { name: "Vitest", exact: true });
  await technology.scrollIntoViewIfNeeded();
  await expect
    .poll(() => master.evaluate((element) => element.scrollTop))
    .toBeGreaterThan(0);
  const scroll = await master.evaluate((element) => element.scrollTop);
  await technology.press("Enter");
  await expect(master).toBeHidden();
  await expect(
    stack
      .locator(".consultation-detail")
      .getByRole("heading", { name: "Vitest" }),
  ).toBeFocused();
  await stack.getByRole("button", { name: "Retour à la liste" }).click();
  await expect(technology).toBeFocused();
  await expect
    .poll(() => master.evaluate((element) => element.scrollTop))
    .toBe(scroll);
});
