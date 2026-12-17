import { expect, test } from "@playwright/test";
for (const width of [390, 1280]) {
  test("Retro navigation at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("./");
    await expect(page.locator("output")).toHaveText("000001");
    await expect
      .poll(() =>
        page
          .locator("canvas")
          .evaluate(
            (c) =>
              (c as HTMLCanvasElement)
                .getContext("2d")
                ?.getImageData(120, 120, 1, 1).data[3],
          ),
      )
      .toBe(255);
    await page
      .getByRole("button", { name: "Mettre les animations en pause" })
      .click();
    await expect(page.locator("main")).toHaveClass(/still/);
    const links = page.locator("nav a");
    await expect(links).toHaveCount(6);
    for (const label of await links.allTextContents()) {
      await page.getByText(label.trim(), { exact: true }).first().click();
      await expect(page.locator("article h1")).toHaveText(label.trim());
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      await page.getByText("◀ Accueil").click();
    }
    await page.locator("footer a").click();
    await expect(page.locator("article h1")).toHaveText("Me contacter");
    await page.locator('article a[href="#livre"]').first().click();
    await page.getByLabel("Pseudo").fill("Test");
    await page.getByLabel("Ton petit mot").fill("<b>Salut</b>");
    await page.getByText("Signer le livre").click();
    await page.reload();
    await expect(page.getByText("<b>Salut</b>")).toBeVisible();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator("main")).toHaveClass(/still/);
    await page.getByText("Version bureau").click();
    await expect(page.locator(".workspace")).toBeVisible();
  });
}
