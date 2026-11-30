import { expect, it } from "vitest";
import {
  defaultPanels,
  moveTab,
  presets,
} from "../app/workspace/workspace-layout";
import { decodeSnapshot } from "../app/workspace/workspace-persistence";

const preferences = { theme: "light", sidebarCollapsed: true, language: "en" };

it("reorders or moves a tab without duplicating or reopening it", () => {
  const reordered = moveTab(defaultPanels, "contact", 0, "presentation");
  expect(reordered[0]).toEqual(["contact", "presentation", "disponibilite"]);
  const moved = moveTab(reordered, "contact", 3, "architecture");
  expect(moved[0]).toEqual(["presentation", "disponibilite"]);
  expect(moved[3]).toEqual(["botty", "contact", "architecture"]);
  expect(moveTab(moved, "cv", 0)).toBe(moved);
  expect(defaultPanels[0]).toEqual([
    "presentation",
    "disponibilite",
    "contact",
  ]);
});

it("projects each preset with the same open modules", () => {
  for (const groups of Object.values(presets)) {
    const tabIds = groups.flatMap((group) =>
      group.flatMap((panel) => defaultPanels[panel]),
    );
    expect(tabIds.toSorted()).toEqual(defaultPanels.flat().toSorted());
  }
});

it("migrates opened v1 modules and preferences, omitting retired projects and coordinates", () => {
  const layout = {
    rects: {
      presentation: { x: 100 },
      contact: {},
      botty: {},
      portfolio: {},
      lestudio: {},
      workflow: {},
    },
    layers: [
      "workflow",
      "botty",
      "contact",
      "portfolio",
      "presentation",
      "lestudio",
    ],
    mobileOrder: [
      "contact",
      "workflow",
      "presentation",
      "lestudio",
      "portfolio",
      "botty",
    ],
  };
  expect(decodeSnapshot({ layout, preferences }, 1)).toEqual({
    panels: [["contact", "presentation"], [], [], ["botty"]],
    preset: "four",
    preferences,
  });
  expect(
    decodeSnapshot(
      {
        layout: { ...layout, layers: [...layout.layers, "unregistered"] },
        preferences,
      },
      1,
    ),
  ).toBeNull();
});

it("validates v2 snapshots, duplicate modules, malformed preferences and empty workspaces", () => {
  const saved = { panels: defaultPanels, preset: "columns", preferences };
  expect(decodeSnapshot(saved, 2)).toEqual(saved);
  expect(
    decodeSnapshot({ ...saved, panels: [["stack"], ["stack"], [], []] }, 2),
  ).toBeNull();
  expect(
    decodeSnapshot({ ...saved, panels: [["portfolio"], [], [], []] }, 2),
  ).toBeNull();
  expect(decodeSnapshot({ ...saved, preferences: {} }, 2)).toBeNull();
  expect(
    decodeSnapshot({ ...saved, panels: [[], [], [], []] }, 2)?.panels,
  ).toEqual([[], [], [], []]);
  expect(decodeSnapshot(saved, 3)).toBeNull();
});
