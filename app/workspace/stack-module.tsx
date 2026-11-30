"use client";

import { Layers, Search } from "lucide-react";
import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { featuredTechnologyIds } from "../content/technical-content";
import {
  technologyCategories,
  technologyUsage,
  type TechnologyCategory,
  type TechnologyUsage,
} from "../content/technical-classification";
import {
  publishedEntries,
  relatedDetails,
} from "../content/professional-content";
import {
  EditorialImage,
  ModuleHeading,
  TechnologyMark,
} from "./module-visuals";

const featuredIds = new Set<string>(featuredTechnologyIds);
const allTechnologies = publishedEntries("technology", "fr").map(
  ({ entity, copy }) => ({
    entity,
    copy,
    featured: featuredIds.has(entity.id),
    career: relatedDetails(entity, "fr")
      .filter(({ entity }) => entity.kind === "experience")
      .map(({ copy }) => copy.title),
  }),
);
const byId = new Map(allTechnologies.map((entry) => [entry.entity.id, entry]));
const gallery = [
  ...featuredTechnologyIds.flatMap((id) => byId.get(id) ?? []),
  ...allTechnologies.filter(({ featured }) => !featured),
];
const categories = Object.entries(technologyCategories) as [
  TechnologyCategory,
  string,
][];

type StackControls = {
  category: TechnologyCategory | "all" | "featured";
  usage: TechnologyUsage | "";
  query: string;
  catalogueExpanded: boolean;
};

const StackControlsContext = createContext<
  [StackControls, Dispatch<SetStateAction<StackControls>>] | null
>(null);

export function StackControlsProvider({ children }: { children: ReactNode }) {
  const controls = useState<StackControls>({
    category: "all",
    usage: "",
    query: "",
    catalogueExpanded: false,
  });
  return (
    <StackControlsContext.Provider value={controls}>
      {children}
    </StackControlsContext.Provider>
  );
}

function searchable(text: string) {
  return text
    .toLocaleLowerCase("fr")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

export function Stack() {
  const controls = useContext(StackControlsContext);
  if (!controls) throw new Error("StackControlsProvider is missing");
  const [{ category, usage, query, catalogueExpanded }, setControls] = controls;
  const normalizedQuery = searchable(query.trim());
  const unfiltered = category === "all" && !usage && !normalizedQuery;
  const preview = unfiltered && !catalogueExpanded;
  const results = gallery.filter(
    ({ entity, copy, featured }) =>
      (category === "all" ||
        (category === "featured" ? featured : entity.category === category)) &&
      (!usage || entity.usage === usage) &&
      (!normalizedQuery ||
        searchable(
          `${copy.title} ${technologyCategories[entity.category]}`,
        ).includes(normalizedQuery)),
  );

  function updateControls(change: Partial<StackControls>) {
    setControls((current) => ({ ...current, ...change }));
  }

  return (
    <section aria-label="Stack technique" data-compact-preview={preview}>
      <div className="stack-compact-header">
        <ModuleHeading icon={Layers} title="Stack technique">
          {unfiltered && (
            <button
              type="button"
              className="rounded-md border border-line px-2 py-1.5 text-xs font-semibold text-accent-ink hover:bg-raised"
              aria-controls="technology-gallery"
              aria-expanded={catalogueExpanded}
              onClick={() =>
                updateControls({ catalogueExpanded: !catalogueExpanded })
              }
            >
              {catalogueExpanded
                ? "Revenir à la sélection"
                : `Voir les ${gallery.length} technologies`}
            </button>
          )}
        </ModuleHeading>
      </div>
      <header className="stack-hero">
        <EditorialImage id="stack-clavier" />
        <div>
          <p className="editorial-eyebrow">Stack technique</p>
          <h2 className="editorial-title" data-motion="title">
            Technologies <span aria-hidden="true">&amp;</span>
            <span className="sr-only">et</span> outils
          </h2>
          <p className="text-sm text-muted">
            Langages, environnements et outils
          </p>
        </div>
      </header>
      <div className="stack-filters">
        <label className="technology-search">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Rechercher une technologie</span>
          <input
            type="search"
            placeholder="Rechercher une technologie…"
            value={query}
            onChange={(event) => updateControls({ query: event.target.value })}
          />
        </label>
        <label>
          <span className="sr-only">Catégorie</span>
          <select
            value={category}
            onChange={(event) =>
              updateControls({
                category: event.target.value as typeof category,
              })
            }
          >
            <option value="all">Toutes ({gallery.length})</option>
            <option value="featured">
              À la une ({featuredTechnologyIds.length})
            </option>
            {categories.map(([id, title]) => (
              <option key={id} value={id}>
                {title} (
                {gallery.filter(({ entity }) => entity.category === id).length})
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Usage</span>
          <select
            value={usage}
            onChange={(event) =>
              updateControls({ usage: event.target.value as typeof usage })
            }
          >
            <option value="">Tous les usages</option>
            {Object.entries(technologyUsage).map(([id, title]) => (
              <option key={id} value={id}>
                {title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="technology-count" role="status">
        {preview && (
          <span className="technology-preview-count">
            {featuredTechnologyIds.length} technologies à la une
          </span>
        )}
        <span className={preview ? "technology-full-count" : undefined}>
          {results.length}{" "}
          {results.length === 1 ? "technologie" : "technologies"}
        </span>
      </p>
      <ul
        className="technology-gallery"
        id="technology-gallery"
        aria-label="Technologies du catalogue"
      >
        {results.map(({ entity, copy, career, featured }) => (
          <li
            key={entity.id}
            data-technology={entity.id}
            data-featured={featured}
            className="technology-tile"
            data-motion="item"
          >
            <TechnologyMark id={entity.id} />
            <div className="min-w-0">
              <h3>{copy.title}</h3>
              {copy.paragraphs?.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {career.length > 0 && <p>{career.join(" · ")}</p>}
              <div className="technology-tags">
                <span
                  className="technology-category"
                  data-category={entity.category}
                >
                  {technologyCategories[entity.category]}
                </span>
                <span>{technologyUsage[entity.usage]}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {results.length === 0 && (
        <p className="mt-4 text-sm text-muted">
          Aucune technologie ne correspond à ces filtres.
        </p>
      )}
    </section>
  );
}
