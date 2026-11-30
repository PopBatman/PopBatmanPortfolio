import { ArrowLeft, ChevronRight } from "lucide-react";
import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  getPublishedDetail,
  type EntityId,
} from "../content/professional-content";
import { STACK_ID } from "../content/technical-content";
import type {
  TechnologyCategory,
  TechnologyUsage,
} from "../content/technical-classification";
import type { WidgetId } from "./widget-registry";

type Filters = {
  query: string;
  category: TechnologyCategory | "";
  usage: TechnologyUsage | "";
};
type Selection = { id: EntityId; trigger: string };

function destination(id: EntityId): WidgetId | undefined {
  if (id === STACK_ID) return "stack";
  switch (id.split(":")[0]) {
    case "profile":
      return "presentation";
    case "availability":
      return "disponibilite";
    case "experience":
      return "experiences";
    case "technology":
      return "stack";
    case "collection":
    case "expertise":
    case "skill":
      return "expertises";
    case "project":
      return "botty";
    case "architecture":
      return "architecture";
    case "education":
      return "formations";
    case "interest":
      return "interets";
  }
}

const Module = createContext<WidgetId>("presentation");
const Navigation = createContext<{
  selections: Partial<Record<WidgetId, Selection>>;
  lastSelected: Partial<Record<WidgetId, EntityId>>;
  filters: Filters;
  setFilters: (value: Filters) => void;
  catalogue: boolean;
  setCatalogue: (value: boolean) => void;
  open: (id: EntityId, trigger: string, source: WidgetId) => void;
  back: (widget: WidgetId) => void;
  focusRef: React.RefObject<{ widget: WidgetId; target: string } | null>;
  scrollRef: React.RefObject<Partial<Record<string, number>>>;
} | null>(null);

export function ContentNavigation({
  children,
  showModule,
}: {
  children: ReactNode;
  showModule: (id: WidgetId) => void;
}) {
  const [selections, setSelections] = useState<
    Partial<Record<WidgetId, Selection>>
  >({});
  const [lastSelected, setLastSelected] = useState<
    Partial<Record<WidgetId, EntityId>>
  >({});
  const [filters, setFilters] = useState<Filters>({
    query: "",
    category: "",
    usage: "",
  });
  const [catalogue, setCatalogue] = useState(false);
  const focusRef = useRef<{ widget: WidgetId; target: string } | null>(null);
  const scrollRef = useRef<Partial<Record<string, number>>>({});
  function open(id: EntityId, trigger: string, source: WidgetId) {
    const widget = destination(id);
    if (!widget || !getPublishedDetail(id, "fr")) return;
    if (widget !== source) showModule(widget);
    if (id === STACK_ID) setCatalogue(true);
    setSelections((current) => ({
      ...current,
      [widget]:
        id === STACK_ID
          ? undefined
          : { id, trigger: widget === source ? trigger : id },
    }));
    if (id !== STACK_ID)
      setLastSelected((current) => ({ ...current, [widget]: id }));
    focusRef.current = {
      widget,
      target: id === STACK_ID ? "master" : "detail",
    };
  }
  function back(widget: WidgetId) {
    focusRef.current = {
      widget,
      target: selections[widget]?.trigger ?? "master",
    };
    setSelections((current) => ({ ...current, [widget]: undefined }));
  }
  return (
    <Navigation.Provider
      value={{
        selections,
        lastSelected,
        filters,
        setFilters,
        catalogue,
        setCatalogue,
        open,
        back,
        focusRef,
        scrollRef,
      }}
    >
      {children}
    </Navigation.Provider>
  );
}

export function useContentNavigation() {
  const context = useContext(Navigation);
  if (!context) throw new Error("ContentNavigation is required");
  return context;
}

export function DetailsButton({
  id,
  children,
  className = "detail-link",
  label,
  arrow = true,
}: {
  id: EntityId;
  children: ReactNode;
  className?: string;
  label?: string;
  arrow?: boolean;
}) {
  const widget = useContext(Module);
  const { open, selections, lastSelected } = useContentNavigation();
  const selected = selections[widget]?.id === id || lastSelected[widget] === id;
  return (
    <button
      type="button"
      className={className}
      aria-label={label}
      data-detail-trigger={id}
      data-selected={selected || undefined}
      aria-current={selected ? "true" : undefined}
      onClick={() => open(id, id, widget)}
    >
      {children}
      {arrow && <ChevronRight size={14} aria-hidden="true" />}
    </button>
  );
}

export function Consultation({
  widget,
  master,
  detail,
  split,
  cards,
  listKey = widget,
}: {
  widget: WidgetId;
  master: ReactNode;
  detail?: ReactNode;
  split: boolean;
  cards?: boolean;
  listKey?: string;
}) {
  const { selections, back, focusRef, scrollRef } = useContentNavigation();
  const selection = selections[widget];
  const list = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const master = list.current;
    if (master?.getClientRects().length)
      master.scrollTop = scrollRef.current[listKey] ?? 0;
    const request = focusRef.current;
    if (request?.widget !== widget) return;
    focusRef.current = null;
    if (request.target === "detail") {
      if (content.current) content.current.scrollTop = 0;
      content.current
        ?.querySelector<HTMLElement>("h2")
        ?.focus({ preventScroll: true });
      return;
    }
    const button = Array.from(
      master?.querySelectorAll<HTMLButtonElement>("[data-detail-trigger]") ??
        [],
    ).find(
      (element) =>
        element.dataset.detailTrigger === request.target &&
        element.getClientRects().length > 0,
    );
    (button ?? master)?.focus({ preventScroll: true });
  }, [selection, widget, focusRef, scrollRef, listKey]);
  return (
    <Module.Provider value={widget}>
      <div
        className="consultation"
        data-detail={Boolean(detail)}
        data-split={split}
        data-cards={cards || undefined}
      >
        <div
          ref={list}
          className="consultation-master"
          tabIndex={-1}
          onScroll={(event) => {
            scrollRef.current[listKey] = event.currentTarget.scrollTop;
          }}
        >
          {master}
        </div>
        {detail && (
          <article
            ref={content}
            className="consultation-detail"
            aria-label="Fiche intégrée"
          >
            <button
              type="button"
              className="detail-back"
              onClick={() => back(widget)}
            >
              <ArrowLeft aria-hidden="true" size={16} /> Retour à la liste
            </button>
            {detail}
          </article>
        )}
      </div>
    </Module.Provider>
  );
}
