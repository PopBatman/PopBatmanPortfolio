"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  defaultPanels,
  moveTab,
  normalizePanels,
  type PanelId,
  type Preset,
} from "./workspace-layout";
import {
  WORKSPACE_STORAGE_KEY,
  WORKSPACE_STORAGE_VERSION,
  workspaceStorage,
  type WorkspaceSnapshot,
} from "./workspace-persistence";
import type { WidgetId } from "./widget-registry";

type WorkspaceStore = WorkspaceSnapshot & {
  setPreset: (preset: Preset) => void;
  open: (id: WidgetId, panel: PanelId) => void;
  close: (id: WidgetId) => void;
  move: (id: WidgetId, panel: PanelId, before?: WidgetId) => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
};

export const useWorkspaceStore = create<WorkspaceStore>()(
  persist(
    (set, get) => ({
      panels: defaultPanels,
      preset: "four",
      preferences: { theme: "dark", sidebarCollapsed: false, language: "fr" },
      setPreset: (preset) => set({ preset }),
      open(id, panel) {
        const { panels } = get();
        if (panels.some((tabs) => tabs.includes(id))) return;
        const next = normalizePanels(panels, (tabs) => [...tabs]);
        next[panel].push(id);
        set({ panels: next });
      },
      close(id) {
        set({
          panels: normalizePanels(get().panels, (tabs) =>
            tabs.filter((tab) => tab !== id),
          ),
        });
      },
      move(id, panel, before) {
        set({ panels: moveTab(get().panels, id, panel, before) });
      },
      toggleTheme() {
        const { preferences } = get();
        set({
          preferences: {
            ...preferences,
            theme: preferences.theme === "dark" ? "light" : "dark",
          },
        });
      },
      toggleSidebar() {
        const { preferences } = get();
        set({
          preferences: {
            ...preferences,
            sidebarCollapsed: !preferences.sidebarCollapsed,
          },
        });
      },
    }),
    {
      name: WORKSPACE_STORAGE_KEY,
      version: WORKSPACE_STORAGE_VERSION,
      storage: workspaceStorage,
      skipHydration: true,
      partialize: ({ panels, preset, preferences }) => ({
        panels,
        preset,
        preferences,
      }),
    },
  ),
);
