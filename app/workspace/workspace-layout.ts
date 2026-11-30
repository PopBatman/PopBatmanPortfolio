import type { WidgetId } from "./widget-registry";

export const panelIds = [0, 1, 2, 3] as const;
export type PanelId = (typeof panelIds)[number];
export type Panels = [WidgetId[], WidgetId[], WidgetId[], WidgetId[]];

export const presets = {
  solo: [[0, 1, 2, 3]],
  columns: [
    [0, 2],
    [1, 3],
  ],
  rows: [
    [0, 1],
    [2, 3],
  ],
  four: [[0], [1], [2], [3]],
} as const satisfies Record<string, readonly (readonly PanelId[])[]>;

export type Preset = keyof typeof presets;
export const defaultPanels: Panels = [
  ["presentation", "disponibilite", "contact"],
  ["stack", "expertises"],
  ["experiences", "formations"],
  ["botty", "architecture"],
];

export function homePanel(id: WidgetId): PanelId {
  return panelIds.find((panel) => defaultPanels[panel].includes(id)) ?? 0;
}

export function moveTab(
  panels: Panels,
  id: WidgetId,
  destination: PanelId,
  before?: WidgetId,
): Panels {
  if (id === before || !panels.some((tabs) => tabs.includes(id))) return panels;
  const next = normalizePanels(panels, (tabs) =>
    tabs.filter((tab) => tab !== id),
  );
  const index = before ? next[destination].indexOf(before) : -1;
  next[destination].splice(index < 0 ? next[destination].length : index, 0, id);
  return next;
}

export function normalizePanels(
  panels: Panels,
  map: (tabs: WidgetId[]) => WidgetId[],
): Panels {
  return [map(panels[0]), map(panels[1]), map(panels[2]), map(panels[3])];
}
