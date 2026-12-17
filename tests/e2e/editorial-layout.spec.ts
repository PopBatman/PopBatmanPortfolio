import { expect, test } from "@playwright/test";

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 1672, height: 941 },
  { width: 1920, height: 1080 },
  { width: 390, height: 844 },
]) {
  test(`keeps editorial modules within their panels at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("./bureau/");
    const workspace = page.locator(".workspace");
    await expect(workspace).toHaveAttribute("data-ready", "true");
    await page.evaluate(() => document.fonts.ready);

    const mobile = viewport.width < 901;
    await expect(page.getByRole("tablist")).toHaveCount(mobile ? 1 : 4);
    for (const theme of ["dark", "light"]) {
      await expect(workspace).toHaveAttribute("data-theme", theme);
      for (const [tab, module] of [
        ["Présentation", "presentation"],
        ["Stack technique", "stack"],
        ["Expériences", "experiences"],
        ["Botty", "botty"],
      ]) {
        if (mobile)
          await page.getByRole("tab", { name: tab, exact: true }).click();
        const panel = page.locator(`[data-widget="${module}"]`);
        await expect(panel).toBeVisible();
        expect(await panel.evaluate((element) => element.scrollWidth)).toBe(
          await panel.evaluate((element) => element.clientWidth),
        );
      }
      const illustration = page.locator(".botty-illustration");
      await expect(illustration.locator("figcaption")).toHaveText(
        "Illustration conceptuelle",
      );
      expect((await illustration.boundingBox())?.width).toBeGreaterThan(150);
      if (theme === "dark")
        await page.getByRole("button", { name: "Changer le thème" }).click();
    }
  });
}

test("fits the twelve featured cards into the reference four-zone stack panel", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1672, height: 941 });
  await page.goto("./bureau/");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  await page.evaluate(() => document.fonts.ready);
  const gallery = page
    .locator('[data-widget="stack"]')
    .getByRole("list", { name: "Technologies du catalogue" });
  await expect(gallery.getByRole("listitem")).toHaveCount(12);
  for (const card of await gallery.getByRole("listitem").all()) {
    await expect(card).toBeInViewport({ ratio: 0.98 });
  }
});
