import { expect, test, type Page } from "@playwright/test";

async function desktop(page: Page) {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./bureau/");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
}

function panel(page: Page, number: number) {
  return page.getByRole("region", { name: `Panneau ${number}`, exact: true });
}

test("projects the default composition through four presets and expands one panel", async ({
  page,
}) => {
  await desktop(page);
  for (const [number, tabs] of [
    [1, ["Présentation", "Disponibilité", "Contact"]],
    [2, ["Stack technique", "Expertises"]],
    [3, ["Expériences", "Formations"]],
    [4, ["Botty", "Architecture"]],
  ] as const) {
    await expect(panel(page, number).getByRole("tab")).toHaveText(tabs);
  }
  await panel(page, 4)
    .getByRole("button", { name: "Agrandir le panneau 4" })
    .click();
  await expect(page.locator(".workspace-panel")).toHaveCount(1);
  await expect(
    panel(page, 4).getByRole("tab", { name: "Botty" }),
  ).toHaveAttribute("aria-selected", "true");
  await page.getByRole("button", { name: "Rétablir les panneaux" }).click();
  for (const [preset, count] of [
    ["Solo", 1],
    ["2 colonnes", 2],
    ["2 lignes", 2],
    ["4 zones", 4],
  ] as const) {
    await page.getByRole("button", { name: preset, exact: true }).click();
    await expect(page.locator(".workspace-panel")).toHaveCount(count);
    await expect(page.getByRole("tab")).toHaveCount(9);
  }
});

test("reorders by keyboard, moves by drag and drop, prevents duplicates and closes a tab", async ({
  page,
}) => {
  await desktop(page);
  const first = panel(page, 1);
  const presentation = first.getByRole("tab", { name: "Présentation" });
  await presentation.press("ArrowRight");
  const availability = first.getByRole("tab", { name: "Disponibilité" });
  await expect(availability).toBeFocused();
  await expect(availability).toHaveAttribute("aria-selected", "true");
  await first.locator("summary[aria-label='Organiser les onglets']").click();
  await first.getByRole("button", { name: "Déplacer à gauche" }).click();
  await expect(first.getByRole("tab")).toHaveText([
    "Disponibilité",
    "Présentation",
    "Contact",
  ]);
  await availability.dragTo(
    panel(page, 2).getByRole("tab", { name: "Expertises" }),
  );
  await expect(panel(page, 2).getByRole("tab")).toHaveText([
    "Stack technique",
    "Disponibilité",
    "Expertises",
  ]);
  await expect(page.getByRole("tab", { name: "Disponibilité" })).toHaveCount(1);
  await first.locator("summary[aria-label='Ajouter un module']").click();
  await expect(
    first.getByRole("button", { name: "Expertises", exact: true }),
  ).toHaveCount(0);
  await first
    .getByRole("button", { name: "Centres d’intérêt", exact: true })
    .click();
  const interests = first.getByRole("tab", { name: "Centres d’intérêt" });
  await expect(interests).toBeFocused();
  await interests.press("Delete");
  await expect(interests).toHaveCount(0);
  await expect(first.getByRole("tab", { name: "Contact" })).toBeFocused();
});

test("collapses to accessible mobile tabs without changing the desktop preset", async ({
  page,
}) => {
  await desktop(page);
  await page.getByRole("button", { name: "2 lignes" }).click();
  await page.setViewportSize({ width: 375, height: 844 });
  await expect(page.locator(".workspace-panel")).toHaveCount(1);
  const first = page.getByRole("tab", { name: "Présentation" });
  await first.press("End");
  await expect(page.getByRole("tab", { name: "Architecture" })).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator(".workspace-panel")).toHaveCount(2);
  await expect(page.getByRole("button", { name: "2 lignes" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("scrolls the focused and restored Solo tabs into view on narrow desktop", async ({
  page,
}) => {
  await page.setViewportSize({ width: 960, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./bureau/");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const solo = page.getByRole("button", { name: "Solo", exact: true });
  await solo.click();
  const list = page.getByRole("tablist");
  const tabs = list.getByRole("tab");
  await expect(tabs).toHaveCount(9);
  expect(
    await list.evaluate((element) => element.scrollWidth > element.clientWidth),
  ).toBe(true);
  const first = tabs.first();
  const last = tabs.last();
  await first.press("End");
  await expect(last).toBeFocused();
  await expect(last).toBeInViewport({ ratio: 0.99 });
  expect(await list.evaluate((element) => element.scrollLeft)).toBeGreaterThan(
    0,
  );
  await page.getByRole("button", { name: "4 zones", exact: true }).click();
  await solo.click();
  await expect(last).toHaveAttribute("aria-selected", "true");
  await expect(last).toBeInViewport({ ratio: 0.99 });
  await last.press("Home");
  await expect(first).toBeFocused();
  await expect(first).toBeInViewport({ ratio: 0.99 });
  await expect(tabs).toHaveCount(9);
});
