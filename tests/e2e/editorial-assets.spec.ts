import { expect, test } from "@playwright/test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const manifest = JSON.parse(
  readFileSync(
    new URL("../../docs/design/ux-004b/ASSETS.json", import.meta.url),
    "utf8",
  ),
) as { file: string; width: number; height: number; sha256: string }[];

const placements = [
  ["montagne-sidebar", ".workspace-sidebar", null],
  ["parcours-montagne", '[data-widget="presentation"]', "Présentation"],
  [
    "parcours-montagne",
    '[data-widget="experiences"] .career-intro',
    "Expériences",
  ],
  [
    "gendarmerie-illustration",
    '[data-experience="experience:gendarmerie-nationale"]',
    "Expériences",
  ],
  [
    "air-espace-illustration",
    '[data-experience="experience:armee-air-espace"]',
    "Expériences",
  ],
  ["developpement-saas", '[data-experience="experience:elee"]', "Expériences"],
  ["developpement-web", '[data-experience="experience:vitis"]', "Expériences"],
  ["formation-etudes", '[data-widget="formations"]', "Formations"],
  ["stack-clavier", '[data-widget="stack"]', "Stack technique"],
  ["botty-hero-concept", '[data-widget="botty"]', "Botty"],
] as const;

test("uses the exact nine kit images in visible module positions on the static export", async ({
  page,
  request,
  baseURL,
}) => {
  await page.setViewportSize({ width: 1672, height: 941 });
  await page.goto("./bureau/");
  await expect(page.locator(".workspace")).toHaveAttribute(
    "data-ready",
    "true",
  );
  await page.getByRole("button", { name: "Solo", exact: true }).click();

  for (const [id, container, module] of placements) {
    const asset = manifest.find(({ file }) => file.endsWith(`/${id}.webp`));
    expect(asset).toBeDefined();
    if (!asset) throw new Error(`Missing manifest entry for ${id}`);
    if (module)
      await page.getByRole("tab", { name: module, exact: true }).click();
    const image = page
      .locator(container)
      .locator(`img[data-editorial="${id}"]`);
    await image.scrollIntoViewIfNeeded();
    await expect(image).toBeInViewport();
    const url = new URL(asset.file.replace(/^public\//, ""), baseURL).href;
    await expect
      .poll(() =>
        image.evaluate((node: HTMLImageElement) => ({
          complete: node.complete,
          width: node.naturalWidth,
          height: node.naturalHeight,
          url: node.currentSrc,
        })),
      )
      .toEqual({
        complete: true,
        width: asset.width,
        height: asset.height,
        url,
      });
    const response = await request.get(url);
    await expect(response).toBeOK();
    expect(response.headers()["content-type"]).toBe("image/webp");
    expect(
      createHash("sha256")
        .update(await response.body())
        .digest("hex"),
    ).toBe(asset.sha256);
    const bounds = await image.boundingBox();
    expect(bounds?.width).toBeGreaterThan(60);
    expect(bounds?.height).toBeGreaterThan(55);
  }
  await expect(page.locator('[data-widget="botty"] figcaption')).toHaveText(
    "Illustration conceptuelle",
  );
  expect(new Set(placements.map(([id]) => id)).size).toBe(manifest.length);
});
