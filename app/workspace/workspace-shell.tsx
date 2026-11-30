"use client";

import {
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  PanelsTopLeft,
  Columns2,
  Rows2,
  Grid2X2,
  Sun,
} from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  homePanel,
  panelIds,
  presets,
  type PanelId,
  type Preset,
} from "./workspace-layout";
import { tabId, WorkspacePanel } from "./workspace-panel";
import { widgetRegistry, type WidgetId } from "./widget-registry";
import { EditorialImage, PortfolioMark } from "./module-visuals";
import { useWorkspaceStore } from "./workspace-store";
import { useWorkspaceMotion } from "./workspace-motion";

const layoutOptions = [
  ["solo", "Solo", PanelsTopLeft],
  ["columns", "2 colonnes", Columns2],
  ["rows", "2 lignes", Rows2],
  ["four", "4 zones", Grid2X2],
] as const;

const shortcutGroups = [
  ["presentation", "disponibilite", "contact"],
  ["stack", "expertises", "experiences", "formations"],
  ["interets", "botty", "architecture", "activite"],
] as const;

const desktopQuery = "(min-width: 901px)";
function subscribeViewport(notify: () => void) {
  const media = matchMedia(desktopQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

function subscribeHydration(notify: () => void) {
  return useWorkspaceStore.persist.onFinishHydration(notify);
}

export function WorkspaceShell() {
  const panels = useWorkspaceStore((state) => state.panels);
  const preset = useWorkspaceStore((state) => state.preset);
  const preferences = useWorkspaceStore((state) => state.preferences);
  const desktop = useSyncExternalStore(
    subscribeViewport,
    () => matchMedia(desktopQuery).matches,
    () => true,
  );
  const ready = useSyncExternalStore(
    subscribeHydration,
    useWorkspaceStore.persist.hasHydrated,
    () => false,
  );
  const [active, setActive] = useState<Record<string, WidgetId>>({});
  const [expanded, setExpanded] = useState<number | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedShortcut, setSelectedShortcut] =
    useState<WidgetId>("presentation");
  const mode = desktop ? preset : "solo";
  const groups: readonly (readonly PanelId[])[] = presets[mode];
  const opened = panels.flat();
  const expandedPanel = expanded !== null && groups[expanded] ? expanded : null;
  const scope = useRef<HTMLDivElement>(null);
  const captureLayout = useWorkspaceMotion(scope, {
    ready,
    mode,
    expandedPanel,
    desktop,
    sidebarCollapsed: preferences.sidebarCollapsed,
    mobileMenu,
  });

  useEffect(() => {
    if (!useWorkspaceStore.persist.hasHydrated())
      void useWorkspaceStore.persist.rehydrate();
  }, []);

  function panelFor(id: WidgetId): PanelId {
    return (
      panelIds.find((index) => panels[index].includes(id)) ?? homePanel(id)
    );
  }

  function keyFor(index: number) {
    return `${mode}-${index}`;
  }

  function activate(id: WidgetId, index: number) {
    setActive((current) => ({ ...current, [keyFor(index)]: id }));
    setSelectedShortcut(id);
  }

  function revealTab(id: WidgetId) {
    requestAnimationFrame(() => {
      const tab = document.getElementById(tabId(id));
      tab?.focus({ preventScroll: true });
      tab?.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  }

  function openShortcut(id: WidgetId) {
    const panel = panelFor(id);
    const index = groups.findIndex((group) => group.includes(panel));
    if (expanded !== null && expandedPanel !== index) captureLayout("layout");
    useWorkspaceStore.getState().open(id, panel);
    activate(id, index);
    if (expanded !== null) setExpanded(index);
    setMobileMenu(false);
    revealTab(id);
  }

  function setLayout(next: Preset) {
    if (next !== preset || expandedPanel !== null) captureLayout("layout");
    setExpanded(null);
    useWorkspaceStore.getState().setPreset(next);
  }

  return (
    <div
      ref={scope}
      className="workspace flex h-dvh min-w-0 flex-col overflow-hidden bg-workspace text-ink"
      data-theme={preferences.theme}
      data-ready={ready}
      data-layout={mode}
    >
      <header className="flex min-h-14 shrink-0 items-center gap-2 border-b border-line px-2 md:h-16 md:gap-6 md:px-7">
        <button
          className={desktop ? "hidden" : "icon-button"}
          type="button"
          aria-label="Ouvrir la navigation"
          aria-expanded={mobileMenu}
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          <Menu size={19} aria-hidden="true" />
        </button>
        <div className="flex min-w-0 items-center gap-2 md:gap-6">
          <PortfolioMark />
          <span className="truncate text-sm font-bold md:text-xl">
            PopBatmanPortfolio
          </span>
        </div>
        <span className="hidden border-l border-line pl-6 text-base text-muted xl:inline">
          Portfolio de développeur
        </span>
        <div className="ml-auto flex items-center gap-3">
          {desktop && (
            <div
              className="flex gap-2 lg:gap-3"
              role="group"
              aria-label="Disposition"
            >
              {layoutOptions.map(([id, label, Icon]) => (
                <button
                  type="button"
                  key={id}
                  aria-pressed={preset === id}
                  className="flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm font-semibold hover:bg-raised lg:px-4 aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-[#141414]"
                  onClick={() => setLayout(id)}
                >
                  <Icon size={20} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            className="icon-button md:ml-3"
            aria-label="Changer le thème"
            aria-pressed={preferences.theme === "light"}
            onClick={useWorkspaceStore.getState().toggleTheme}
          >
            {preferences.theme === "dark" ? (
              <Sun size={23} aria-hidden="true" />
            ) : (
              <Moon size={23} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>
      <div className="relative flex min-h-0 flex-1">
        <aside
          data-mobile={!desktop}
          inert={!desktop && !mobileMenu}
          aria-hidden={!desktop && !mobileMenu ? true : undefined}
          className={`workspace-sidebar flex shrink-0 flex-col border-r border-line bg-workspace p-2.5 ${desktop ? (preferences.sidebarCollapsed ? "w-14" : "w-[190px] xl:w-[220px]") : "absolute inset-y-0 left-0 z-30 w-[200px] shadow-xl"}`}
        >
          <nav
            className="flex flex-col gap-1 overflow-auto"
            aria-label="Modules du portfolio"
          >
            {shortcutGroups.map((group) => (
              <div key={group[0]} className="sidebar-group">
                {group.map((id) => {
                  const { title, Icon } = widgetRegistry[id];
                  return (
                    <button
                      type="button"
                      key={id}
                      aria-label={`Ouvrir : ${title}`}
                      aria-current={
                        selectedShortcut === id ? "true" : undefined
                      }
                      title={title}
                      className="sidebar-link"
                      onClick={() => openShortcut(id)}
                    >
                      <Icon size={20} className="shrink-0" aria-hidden="true" />
                      {(!desktop || !preferences.sidebarCollapsed) && (
                        <span>{title}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
          {desktop && !preferences.sidebarCollapsed && (
            <div className="sidebar-scene" aria-hidden="true">
              <EditorialImage id="montagne-sidebar" />
            </div>
          )}
          {desktop && (
            <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-2">
              {!preferences.sidebarCollapsed && (
                <p className="px-2 font-['IBM_Plex_Mono'] text-xs text-muted">
                  Portfolio V1
                </p>
              )}
              <button
                type="button"
                className="icon-button"
                aria-label={
                  preferences.sidebarCollapsed
                    ? "Déployer la barre latérale"
                    : "Réduire la barre latérale"
                }
                onClick={() => {
                  captureLayout("sidebar");
                  useWorkspaceStore.getState().toggleSidebar();
                }}
              >
                {preferences.sidebarCollapsed ? (
                  <PanelLeftOpen size={18} aria-hidden="true" />
                ) : (
                  <PanelLeftClose size={18} aria-hidden="true" />
                )}
              </button>
            </div>
          )}
        </aside>
        <main
          className={`workspace-grid grid min-h-0 min-w-0 flex-1 gap-3 p-2.5 md:p-4 ${expandedPanel === null && desktop ? `layout-${mode}` : ""}`}
          aria-label="Vue d’ensemble du portfolio"
        >
          {groups.map((group, index) => {
            if (expandedPanel !== null && expandedPanel !== index) return null;
            const tabs = group.flatMap((panel) => panels[panel]);
            const chosen = active[keyFor(index)];
            const selected = tabs.includes(chosen) ? chosen : tabs[0];
            return (
              <WorkspacePanel
                key={keyFor(index)}
                index={index}
                ready={ready}
                tabs={tabs}
                active={selected}
                opened={opened}
                expanded={expandedPanel === index}
                destinations={groups.map(
                  (_, destination) => destination as PanelId,
                )}
                onActivate={(id) => activate(id, index)}
                onOpen={(id) => {
                  useWorkspaceStore.getState().open(id, group.at(-1)!);
                  activate(id, index);
                  revealTab(id);
                }}
                onClose={(id) => {
                  const next =
                    tabs[tabs.indexOf(id) + 1] ?? tabs[tabs.indexOf(id) - 1];
                  useWorkspaceStore.getState().close(id);
                  if (id === selected && next) activate(next, index);
                  if (next)
                    revealTab(id === selected ? next : (selected ?? next));
                  else
                    requestAnimationFrame(() =>
                      document.getElementById(`add-module-${index}`)?.focus(),
                    );
                }}
                onExpand={() => {
                  captureLayout("layout");
                  setExpanded(expandedPanel === index ? null : index);
                }}
                onMove={(id, before, destination = index as PanelId) => {
                  if (expanded !== null && expandedPanel !== destination)
                    captureLayout("layout");
                  useWorkspaceStore
                    .getState()
                    .move(
                      id,
                      before ? panelFor(before) : groups[destination].at(-1)!,
                      before,
                    );
                  activate(id, destination);
                  if (expandedPanel !== null) setExpanded(destination);
                  revealTab(id);
                }}
                onReorder={(id, step) => {
                  const position = tabs.indexOf(id);
                  if (position + step < 0 || position + step >= tabs.length)
                    return;
                  const neighbor = tabs[position + step];
                  const before = step === -1 ? neighbor : tabs[position + 2];
                  useWorkspaceStore
                    .getState()
                    .move(id, panelFor(neighbor), before);
                  revealTab(id);
                }}
              />
            );
          })}
        </main>
      </div>
    </div>
  );
}
