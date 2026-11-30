"use client";

import {
  Activity,
  BriefcaseBusiness,
  CodeXml,
  GraduationCap,
  House,
  Layers,
  Mail,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  PanelsTopLeft,
  Columns2,
  Rows2,
  Grid2X2,
  Sun,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ProfessionalDetails } from "./professional-details";
import {
  homePanel,
  panelIds,
  presets,
  type PanelId,
  type Preset,
} from "./workspace-layout";
import { tabId, WorkspacePanel } from "./workspace-panel";
import type { WidgetId } from "./widget-registry";
import { useWorkspaceStore } from "./workspace-store";

const layoutOptions = [
  ["solo", "Solo", PanelsTopLeft],
  ["columns", "2 colonnes", Columns2],
  ["rows", "2 lignes", Rows2],
  ["four", "4 zones", Grid2X2],
] as const;

const shortcuts = [
  ["presentation", "Accueil", House],
  ["disponibilite", "Disponibilité", UserRound],
  ["experiences", "Expériences", BriefcaseBusiness],
  ["formations", "Formations", GraduationCap],
  ["stack", "Stack", Layers],
  ["expertises", "Expertises", Sparkles],
  ["botty", "Botty", CodeXml],
  ["activite", "Activité GitHub", Activity],
  ["contact", "Contact", Mail],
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
    useWorkspaceStore.getState().open(id, panel);
    activate(id, index);
    if (expanded !== null) setExpanded(index);
    setMobileMenu(false);
    revealTab(id);
  }

  function setLayout(next: Preset) {
    setExpanded(null);
    useWorkspaceStore.getState().setPreset(next);
  }

  return (
    <div
      className="workspace flex h-dvh min-w-0 flex-col overflow-hidden bg-workspace text-ink"
      data-theme={preferences.theme}
      data-ready={ready}
      data-layout={mode}
    >
      <header className="flex min-h-14 shrink-0 items-center gap-3 border-b border-line px-3 md:min-h-[60px] md:px-5">
        <button
          className={desktop ? "hidden" : "icon-button"}
          type="button"
          aria-label="Ouvrir la navigation"
          aria-expanded={mobileMenu}
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          <Menu size={19} aria-hidden="true" />
        </button>
        <span className="brand">
          PW<span>.</span>
        </span>
        <span className="hidden text-muted sm:inline">/</span>
        <span className="text-sm font-semibold">Mon portfolio</span>
        <div className="ml-auto flex items-center gap-3">
          {desktop && (
            <div
              className="flex gap-1 rounded-lg border border-line bg-panel p-0.5"
              role="group"
              aria-label="Disposition"
            >
              {layoutOptions.map(([id, label, Icon]) => (
                <button
                  type="button"
                  key={id}
                  aria-pressed={preset === id}
                  className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-semibold hover:bg-raised aria-pressed:bg-accent aria-pressed:text-[#141414]"
                  onClick={() => setLayout(id)}
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          )}
          <button
            type="button"
            className="icon-button rounded-full border border-line"
            aria-label="Changer le thème"
            aria-pressed={preferences.theme === "light"}
            onClick={useWorkspaceStore.getState().toggleTheme}
          >
            {preferences.theme === "dark" ? (
              <Moon size={17} aria-hidden="true" />
            ) : (
              <Sun size={17} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>
      <div className="relative flex min-h-0 flex-1">
        {(desktop || mobileMenu) && (
          <aside
            className={`workspace-sidebar flex shrink-0 flex-col border-r border-line bg-workspace p-2.5 ${desktop ? (preferences.sidebarCollapsed ? "w-14" : "w-[190px] xl:w-[208px]") : "absolute inset-y-0 left-0 z-30 w-[200px] shadow-xl"}`}
          >
            <nav
              className="flex flex-col gap-1 overflow-auto"
              aria-label="Modules du portfolio"
            >
              {shortcuts.map(([id, label, Icon]) => (
                <button
                  type="button"
                  key={id}
                  aria-label={label}
                  aria-current={selectedShortcut === id ? "true" : undefined}
                  title={label}
                  className="flex min-h-9 items-center gap-3 rounded-lg px-2.5 text-left text-sm font-medium hover:bg-raised aria-[current=true]:bg-selected aria-[current=true]:text-accent-ink"
                  onClick={() => openShortcut(id)}
                >
                  <Icon size={17} className="shrink-0" aria-hidden="true" />
                  {(!desktop || !preferences.sidebarCollapsed) && (
                    <span>{label}</span>
                  )}
                </button>
              ))}
            </nav>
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
                  onClick={useWorkspaceStore.getState().toggleSidebar}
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
        )}
        <ProfessionalDetails>
          <main
            className={`workspace-grid grid min-h-0 min-w-0 flex-1 gap-3 p-2.5 md:p-4 ${expandedPanel === null && desktop ? `layout-${mode}` : ""}`}
            aria-label="Vue d’ensemble du portfolio"
          >
            {groups.map((group, index) => {
              if (expandedPanel !== null && expandedPanel !== index)
                return null;
              const tabs = group.flatMap((panel) => panels[panel]);
              const chosen = active[keyFor(index)];
              const selected = tabs.includes(chosen) ? chosen : tabs[0];
              return (
                <WorkspacePanel
                  key={keyFor(index)}
                  index={index}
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
                  onExpand={() =>
                    setExpanded(expandedPanel === index ? null : index)
                  }
                  onMove={(id, before, destination = index as PanelId) => {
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
        </ProfessionalDetails>
      </div>
    </div>
  );
}
