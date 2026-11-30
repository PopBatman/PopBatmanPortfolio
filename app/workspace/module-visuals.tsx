import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { EntityId } from "../content/professional-content";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const editorialSizes = {
  "air-espace-illustration": [347, 119],
  "botty-hero-concept": [1536, 1024],
  "developpement-saas": [324, 117],
  "developpement-web": [302, 117],
  "formation-etudes": [332, 93],
  "gendarmerie-illustration": [308, 120],
  "montagne-sidebar": [209, 246],
  "parcours-montagne": [429, 328],
  "stack-clavier": [227, 162],
} as const;

export type EditorialImageId = keyof typeof editorialSizes;

export function EditorialImage({
  id,
  className,
}: {
  id: EditorialImageId;
  className?: string;
}) {
  const [width, height] = editorialSizes[id];
  return (
    <Image
      src={`${basePath}/assets/editorial/ux-004b/${id}.webp`}
      width={width}
      height={height}
      alt=""
      style={{ maxWidth: width, maxHeight: height }}
      className={className}
      data-editorial={id}
      data-motion="image"
    />
  );
}

const logos: Partial<Record<EntityId<"technology">, string>> = {
  "technology:python": "python",
  "technology:react": "react",
  "technology:django": "django",
  "technology:fastapi": "fastapi",
  "technology:postgresql": "postgresql",
  "technology:docker": "docker",
  "technology:gitlab-ci-cd": "gitlab",
  "technology:github-actions": "githubactions",
  "technology:claude": "claude",
  "technology:n8n": "n8n",
};

export function TechnologyMark({ id }: { id: EntityId<"technology"> }) {
  const logo = logos[id];
  return logo ? (
    <Image
      src={`${basePath}/assets/technologies/${logo}.svg`}
      width={44}
      height={44}
      alt=""
      className="technology-mark"
    />
  ) : null;
}

export function ModuleHeading({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="module-heading" data-motion="title">
      <h2>
        <Icon size={22} aria-hidden="true" />
        {title}
      </h2>
      {children}
    </header>
  );
}

export function PortfolioMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 46 32"
      className="h-8 w-11 shrink-0 text-accent-ink"
    >
      <path
        fill="currentColor"
        d="M1 17 7 4l9 13 4-3 3 5 3-5 4 3L39 4l6 13-6 1-5 7-4-3-7 9-7-9-4 3-5-7z"
      />
    </svg>
  );
}
