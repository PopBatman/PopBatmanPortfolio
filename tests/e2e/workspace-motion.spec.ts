import { expect, test, type Page } from "@playwright/test";

type ProbeWindow = typeof window & { motionWrites: Set<string> };

async function observeMotion(page: Page) {
  await page.addInitScript(() => {
    const samples = new Set<string>();
    (window as ProbeWindow).motionWrites = samples;
    new MutationObserver((changes) => {
      for (const { target } of changes) {
        if (!(target instanceof HTMLElement)) continue;
        const { style, dataset } = target;
        const active =
          style.transform ||
          style.opacity ||
          style.getPropertyValue("--motion-sidebar-edge") ||
          style.getPropertyValue("--motion-flow-opacity") ||
          style.getPropertyValue("--motion-timeline-progress");
        if (!active) continue;
        if (dataset.flipId) samples.add(dataset.flipId);
        else if (target.matches(".workspace-sidebar")) samples.add("sidebar");
        else if (target.matches(".tab-scroll")) samples.add("tabs");
        else {
          const widget =
            target.closest<HTMLElement>("[data-widget]")?.dataset.widget;
          if (widget && dataset.motion)
            samples.add(`${widget}:${dataset.technology ?? dataset.motion}`);
          else if (widget && target.matches(".panel-content"))
            samples.add(`${widget}:tab`);
        }
      }
    }).observe(document, {
      attributes: true,
      subtree: true,
      attributeFilter: ["style"],
    });
  });
}

const samples = (page: Page) =>
  page.evaluate(() => [...(window as ProbeWindow).motionWrites]);
const clearSamples = (page: Page) =>
  page.evaluate(() => (window as ProbeWindow).motionWrites.clear());

async function settled(page: Page) {
  await expect
    .poll(() =>
      page.evaluate(() => {
        const nodes = document.querySelectorAll<HTMLElement>(
          ".workspace-panel, .workspace-sidebar, .panel-content, .tab-scroll, [data-motion]",
        );
        return [...nodes]
          .filter(({ style }) =>
            [
              "transform",
              "transform-origin",
              "translate",
              "scale",
              "rotate",
              "opacity",
              "visibility",
              "--motion-sidebar-edge",
              "--motion-flow-opacity",
              "--motion-timeline-progress",
            ].some((property) => style.getPropertyValue(property)),
          )
          .map((element) => element.className);
      }),
    )
    .toEqual([]);
}

async function open(page: Page, width = 1672) {
  await page.setViewportSize({ width, height: width === 390 ? 844 : 941 });
  await observeMotion(page);
  await page.goto("./bureau/");
  const workspace = page.locator(".workspace");
  await expect(workspace).toHaveAttribute("data-ready", "true");
  return workspace;
}

test("runs Flip through rapid layouts, expansion and repeated sidebar toggles, then clears all styles", async ({
  page,
}) => {
  const workspace = await open(page);
  await expect.poll(() => samples(page)).toContain("panel-presentation");
  await settled(page);
  await clearSamples(page);

  for (const [label, mode] of [
    ["2 colonnes", "columns"],
    ["Solo", "solo"],
    ["2 lignes", "rows"],
    ["4 zones", "four"],
  ] as const) {
    await page.getByRole("button", { name: label, exact: true }).press("Enter");
    await expect(workspace).toHaveAttribute("data-layout", mode);
  }
  await expect.poll(() => samples(page)).toContain("panel-presentation");
  await settled(page);
  await page
    .getByRole("button", { name: "Agrandir le panneau 3" })
    .press("Enter");
  await expect(page.locator(".workspace-panel")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Rétablir les panneaux" })
    .press("Enter");
  await expect(page.locator(".workspace-panel")).toHaveCount(4);

  for (const name of [
    "Réduire la barre latérale",
    "Déployer la barre latérale",
    "Réduire la barre latérale",
    "Déployer la barre latérale",
  ]) {
    await page.getByRole("button", { name }).press("Enter");
    await settled(page);
  }
  await expect.poll(() => samples(page)).toContain("sidebar");
  await expect(page.getByRole("tab")).toHaveCount(9);
});

test("reveals only the activated module and keeps the gallery bounded without replay on filters or theme", async ({
  page,
}) => {
  await open(page);
  await settled(page);
  await clearSamples(page);
  const experiences = page.getByRole("tab", {
    name: "Expériences",
    exact: true,
  });
  await experiences.press("ArrowRight");
  await expect(
    page.getByRole("tab", { name: "Formations", exact: true }),
  ).toBeFocused();
  await expect.poll(() => samples(page)).toContain("formations:tab");
  await expect.poll(() => samples(page)).toContain("formations:image");
  await settled(page);
  expect(
    (await samples(page)).every((sample) => sample.startsWith("formations:")),
  ).toBe(true);

  await page.getByRole("tab", { name: "Expertises", exact: true }).click();
  await settled(page);
  await clearSamples(page);
  await page
    .getByRole("tab", { name: "Stack technique", exact: true })
    .press("Enter");
  await expect.poll(() => samples(page)).toContain("stack:technology:python");
  await settled(page);
  const tiles = (await samples(page)).filter((sample) =>
    sample.startsWith("stack:technology:"),
  );
  expect(tiles.length).toBeLessThanOrEqual(12);
  await clearSamples(page);
  const search = page.getByRole("searchbox", {
    name: "Rechercher une technologie",
  });
  await search.fill("Python");
  await expect(search).toBeFocused();
  await expect(page.getByRole("status")).toHaveText("1 technologie");
  await page.getByRole("button", { name: "Changer le thème" }).click();
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-theme",
    "light",
  );
  await page.setViewportSize({ width: 1650, height: 935 });
  await settled(page);
  expect(await samples(page)).toEqual([]);
});

test("honors reduced motion on load and preference changes, without replaying skipped work", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const workspace = await open(page);
  await page
    .getByRole("button", { name: "2 colonnes", exact: true })
    .press("Enter");
  await expect(workspace).toHaveAttribute("data-layout", "columns");
  await page.getByRole("tab", { name: "Botty", exact: true }).press("Enter");
  await expect(
    page.getByRole("tab", { name: "Botty", exact: true }),
  ).toBeFocused();
  await expect(
    page.locator('[data-widget="botty"] img[data-editorial]'),
  ).toBeVisible();
  await settled(page);
  expect(await samples(page)).toEqual([]);

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await settled(page);
  expect(await samples(page)).toEqual([]);
  await page
    .getByRole("button", { name: "4 zones", exact: true })
    .press("Enter");
  await expect.poll(() => samples(page)).toContain("panel-presentation");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await settled(page);
  await expect(workspace).toHaveAttribute("data-layout", "four");
  await clearSamples(page);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await settled(page);
  expect(await samples(page)).toEqual([]);
});

test("moves the mobile sidebar while preserving immediate keyboard access and cancels cleanly on resize", async ({
  page,
}) => {
  const workspace = await open(page, 390);
  await settled(page);
  await clearSamples(page);
  const menu = page.getByRole("button", { name: "Ouvrir la navigation" });
  const nav = page.getByRole("navigation", { name: "Modules du portfolio" });
  await menu.press("Enter");
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(
    nav.getByRole("button", { name: "Ouvrir : Botty" }),
  ).toBeEnabled();
  await expect.poll(() => samples(page)).toContain("sidebar");
  await menu.press("Enter");
  await expect(menu).toBeFocused();
  await expect(nav).toHaveCount(0);
  await settled(page);

  await menu.press("Enter");
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(workspace).toHaveAttribute("data-layout", "four");
  await settled(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    1440,
  );
});
