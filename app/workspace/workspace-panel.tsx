import { Ellipsis, Maximize2, Minimize2, Plus, X } from "lucide-react";
import { useEffect, useRef, type DragEvent, type KeyboardEvent } from "react";
import {
  widgetRegistry,
  isWidgetId,
  widgetIds,
  type WidgetId,
} from "./widget-registry";
import type { PanelId } from "./workspace-layout";
import { usePanelMotion } from "./panel-motion";

const tabMime = "application/x-popbatman-tab";

export function tabId(id: WidgetId) {
  return `workspace-tab-${id}`;
}

export function WorkspacePanel({
  index,
  ready,
  tabs,
  active,
  opened,
  expanded,
  destinations,
  onActivate,
  onOpen,
  onClose,
  onExpand,
  onMove,
  onReorder,
}: {
  index: number;
  ready: boolean;
  tabs: WidgetId[];
  active?: WidgetId;
  opened: WidgetId[];
  expanded: boolean;
  destinations: PanelId[];
  onActivate: (id: WidgetId) => void;
  onOpen: (id: WidgetId) => void;
  onClose: (id: WidgetId) => void;
  onExpand: () => void;
  onMove: (id: WidgetId, before?: WidgetId, destination?: PanelId) => void;
  onReorder: (id: WidgetId, step: -1 | 1) => void;
}) {
  const available = widgetIds.filter((id) => !opened.includes(id));
  const ExpandIcon = expanded ? Minimize2 : Maximize2;
  const scope = useRef<HTMLElement>(null);
  const tabOrder = tabs.join(",");
  usePanelMotion(scope, ready, active, tabOrder);
  useEffect(() => {
    scope.current
      ?.querySelector('.tab-frame[data-active="true"]')
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [active, tabOrder]);

  function receive(event: DragEvent, before?: WidgetId) {
    if (!event.dataTransfer.types.includes(tabMime)) return;
    event.preventDefault();
    event.stopPropagation();
    const id = event.dataTransfer.getData(tabMime);
    if (isWidgetId(id)) onMove(id, before);
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, id: WidgetId) {
    const current = tabs.indexOf(id);
    const target = {
      ArrowLeft: (current + tabs.length - 1) % tabs.length,
      ArrowRight: (current + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (target !== undefined) {
      event.preventDefault();
      const next = tabs[target];
      onActivate(next);
      document.getElementById(tabId(next))?.focus({ preventScroll: true });
    } else if (event.key === "Delete") {
      event.preventDefault();
      onClose(id);
    }
  }

  return (
    <section
      ref={scope}
      data-flip-id={active ? `panel-${active}` : `panel-empty-${index}`}
      className="workspace-panel flex min-h-0 min-w-0 flex-col rounded-xl border border-line bg-panel"
      aria-label={`Panneau ${index + 1}`}
      onDragOver={(event) => {
        if (event.dataTransfer.types.includes(tabMime)) event.preventDefault();
      }}
      onDrop={(event) => receive(event)}
    >
      <header className="relative flex min-w-0 items-center gap-1 border-b border-line px-2 pt-1.5">
        <div
          className="tab-scroll flex min-w-0 max-w-full gap-1.5 overflow-x-auto"
          role="tablist"
          aria-label={`Onglets du panneau ${index + 1}`}
        >
          {tabs.map((id) => {
            const { title, Icon } = widgetRegistry[id];
            return (
              <div
                key={id}
                role="presentation"
                className="tab-frame group flex shrink-0 items-center rounded-t-lg border border-transparent border-b-[3px] data-[active=true]:border-line data-[active=true]:border-b-accent data-[active=true]:bg-selected"
                data-active={active === id}
                onFocus={(event) =>
                  event.currentTarget.scrollIntoView({
                    block: "nearest",
                    inline: "nearest",
                  })
                }
                draggable
                onDragStart={(event) => {
                  event.dataTransfer.effectAllowed = "move";
                  event.dataTransfer.setData(tabMime, id);
                }}
                onDrop={(event) => receive(event, id)}
              >
                <button
                  id={tabId(id)}
                  role="tab"
                  type="button"
                  aria-selected={active === id}
                  aria-controls={`workspace-module-${id}`}
                  tabIndex={active === id ? 0 : -1}
                  className="flex min-h-9 items-center gap-2 px-2 py-1.5 text-sm md:text-base group-data-[active=true]:font-bold"
                  onKeyDown={(event) => navigate(event, id)}
                  onClick={() => onActivate(id)}
                >
                  <Icon size={19} aria-hidden="true" />
                  {title}
                </button>
                <button
                  className="tab-close grid size-5 shrink-0 place-items-center rounded-md text-muted hover:bg-raised hover:text-ink"
                  type="button"
                  aria-label={`Fermer ${widgetRegistry[id].title}`}
                  onClick={() => onClose(id)}
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
        <details
          name={`panel-actions-${index}`}
          className="panel-menu"
          key={available.length}
        >
          <summary
            className="icon-button"
            id={`add-module-${index}`}
            aria-label="Ajouter un module"
            title="Ajouter un module"
          >
            <Plus size={18} aria-hidden="true" />
          </summary>
          <div className="panel-popover">
            {available.length ? (
              available.map((id) => (
                <button type="button" key={id} onClick={() => onOpen(id)}>
                  {widgetRegistry[id].title}
                </button>
              ))
            ) : (
              <p className="px-2 py-1 text-sm text-muted">
                Tous les modules sont ouverts.
              </p>
            )}
          </div>
        </details>
        <div className="ml-auto flex shrink-0 items-center gap-1">
          {active && (
            <details name={`panel-actions-${index}`} className="panel-menu">
              <summary
                className="icon-button"
                aria-label="Organiser les onglets"
                title="Organiser les onglets"
              >
                <Ellipsis size={17} aria-hidden="true" />
              </summary>
              <div className="panel-popover">
                <button
                  type="button"
                  disabled={tabs[0] === active}
                  onClick={(event) => {
                    event.currentTarget
                      .closest("details")
                      ?.removeAttribute("open");
                    onReorder(active, -1);
                  }}
                >
                  Déplacer à gauche
                </button>
                <button
                  type="button"
                  disabled={tabs.at(-1) === active}
                  onClick={(event) => {
                    event.currentTarget
                      .closest("details")
                      ?.removeAttribute("open");
                    onReorder(active, 1);
                  }}
                >
                  Déplacer à droite
                </button>
                {destinations
                  .filter((destination) => destination !== index)
                  .map((destination) => (
                    <button
                      type="button"
                      key={destination}
                      onClick={(event) => {
                        event.currentTarget
                          .closest("details")
                          ?.removeAttribute("open");
                        onMove(active, undefined, destination);
                      }}
                    >
                      Déplacer vers le panneau {destination + 1}
                    </button>
                  ))}
              </div>
            </details>
          )}
          <button
            type="button"
            className="icon-button"
            aria-label={
              expanded
                ? "Rétablir les panneaux"
                : `Agrandir le panneau ${index + 1}`
            }
            onClick={onExpand}
          >
            <ExpandIcon size={16} aria-hidden="true" />
          </button>
        </div>
      </header>
      {tabs.length ? (
        tabs.map((id) => {
          const { Content } = widgetRegistry[id];
          return (
            <div
              key={id}
              id={`workspace-module-${id}`}
              role="tabpanel"
              aria-labelledby={tabId(id)}
              hidden={active !== id}
              data-widget={id}
              tabIndex={active === id ? 0 : -1}
              className="panel-content min-h-0 flex-1 overflow-auto overscroll-contain"
            >
              {active === id && <Content />}
            </div>
          );
        })
      ) : (
        <p className="px-5 py-6 text-sm text-muted">
          Ajoutez un module avec le bouton +.
        </p>
      )}
    </section>
  );
}
