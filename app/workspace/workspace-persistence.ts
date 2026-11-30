import type { PersistStorage } from "zustand/middleware";
import { isWidgetId, type WidgetId } from "./widget-registry";
import {
  homePanel,
  presets,
  type Panels,
  type Preset,
} from "./workspace-layout";

export const WORKSPACE_STORAGE_KEY = "popbatman-workspace";
export const WORKSPACE_STORAGE_VERSION = 2;
const retired = new Set(["workflow", "lestudio", "portfolio"]);

export type Preferences = {
  theme: "dark" | "light";
  sidebarCollapsed: boolean;
  language: "fr" | "en";
};
export type WorkspaceSnapshot = {
  panels: Panels;
  preset: Preset;
  preferences: Preferences;
};

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function decodePreferences(value: unknown): Preferences | null {
  if (!record(value)) return null;
  const { theme, sidebarCollapsed, language } = value;
  return (theme === "dark" || theme === "light") &&
    typeof sidebarCollapsed === "boolean" &&
    (language === "fr" || language === "en")
    ? { theme, sidebarCollapsed, language }
    : null;
}

function decodeTabs(value: unknown, legacy = false): WidgetId[] | null {
  if (!Array.isArray(value)) return null;
  const tabs: WidgetId[] = [];
  for (const id of value) {
    if (typeof id !== "string") return null;
    if (legacy && retired.has(id)) continue;
    if (!isWidgetId(id) || tabs.includes(id)) return null;
    tabs.push(id);
  }
  return tabs;
}

export function decodeSnapshot(
  value: unknown,
  version: number,
): WorkspaceSnapshot | null {
  if (!record(value)) return null;
  const preferences = decodePreferences(value.preferences);
  if (!preferences) return null;

  if (version === 1) {
    if (!record(value.layout) || !record(value.layout.rects)) return null;
    const ids = decodeTabs(Object.keys(value.layout.rects), true);
    const layers = decodeTabs(value.layout.layers, true);
    const order = decodeTabs(value.layout.mobileOrder, true);
    if (
      !ids ||
      !layers ||
      !order ||
      ids.length !== layers.length ||
      ids.length !== order.length ||
      !ids.every((id) => layers.includes(id) && order.includes(id))
    )
      return null;
    const panels: Panels = [[], [], [], []];
    for (const id of order) panels[homePanel(id)].push(id);
    return { panels, preset: "four", preferences };
  }

  const { panels, preset } = value;
  if (
    version !== WORKSPACE_STORAGE_VERSION ||
    typeof preset !== "string" ||
    !Object.hasOwn(presets, preset) ||
    !Array.isArray(panels) ||
    panels.length !== 4
  )
    return null;
  const parsed = panels.map((tabs) => decodeTabs(tabs));
  if (!parsed.every((tabs) => tabs !== null)) return null;
  const tabs = parsed.flat();
  if (new Set(tabs).size !== tabs.length) return null;
  return { panels: parsed as Panels, preset: preset as Preset, preferences };
}

export const workspaceStorage: PersistStorage<WorkspaceSnapshot> = {
  getItem(name) {
    try {
      const raw = window.localStorage.getItem(name);
      if (!raw) return null;
      const saved: unknown = JSON.parse(raw);
      if (!record(saved) || typeof saved.version !== "number") return null;
      const state = decodeSnapshot(saved.state, saved.version);
      if (!state) return null;
      const result = { state, version: WORKSPACE_STORAGE_VERSION };
      if (saved.version === 1) workspaceStorage.setItem(name, result);
      return result;
    } catch {
      return null;
    }
  },
  setItem(name, value) {
    try {
      window.localStorage.setItem(name, JSON.stringify(value));
    } catch {
      /* Use in-memory state. */
    }
  },
  removeItem(name) {
    try {
      window.localStorage.removeItem(name);
    } catch {
      /* Storage can be unavailable. */
    }
  },
};
