import { expect, test } from "@playwright/test";

const key = "popbatman-workspace";

test("migrates v1 tabs and preferences, then restores v2 after reload", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./bureau/");
  await page.evaluate(
    (key) =>
      localStorage.setItem(
        key,
        JSON.stringify({
          version: 1,
          state: {
            layout: {
              rects: {
                contact: { x: 99 },
                botty: {},
                portfolio: {},
                lestudio: {},
                workflow: {},
              },
              layers: ["contact", "portfolio", "workflow", "botty", "lestudio"],
              mobileOrder: [
                "lestudio",
                "botty",
                "portfolio",
                "contact",
                "workflow",
              ],
            },
            preferences: {
              theme: "light",
              sidebarCollapsed: true,
              language: "en",
            },
          },
        }),
      ),
    key,
  );
  await page.reload();
  const workspace = page.locator(".workspace");
  await expect(workspace).toHaveAttribute("data-ready", "true");
  await expect(workspace).toHaveAttribute("data-theme", "light");
  await expect(
    page.getByRole("button", { name: "Déployer la barre latérale" }),
  ).toBeVisible();
  await expect(page.getByRole("tab")).toHaveText(["Contact", "Botty"]);
  expect(
    await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!), key),
  ).toEqual({
    version: 2,
    state: {
      panels: [["contact"], [], [], ["botty"]],
      preset: "four",
      preferences: { theme: "light", sidebarCollapsed: true, language: "en" },
    },
  });
  await page.getByRole("button", { name: "Solo", exact: true }).click();
  await page
    .getByRole("button", { name: "Fermer Contact", exact: true })
    .click();
  await page.reload();
  await expect(workspace).toHaveAttribute("data-ready", "true");
  await expect(workspace).toHaveAttribute("data-layout", "solo");
  await expect(page.getByRole("tab")).toHaveText(["Botty"]);
});

test("preserves usable defaults for invalid storage and works without localStorage", async ({
  page,
}) => {
  await page.goto("./bureau/");
  await page.evaluate((key) => localStorage.setItem(key, "{broken"), key);
  await page.reload();
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  await expect(page.getByRole("tab")).toHaveCount(9);
  expect(await page.evaluate((key) => localStorage.getItem(key), key)).toBe(
    "{broken",
  );
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    });
  });
  await page.reload();
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  await page.getByRole("button", { name: "Changer le thème" }).click();
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-theme",
    "light",
  );
});
