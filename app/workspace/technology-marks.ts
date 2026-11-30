import {
  Boxes,
  BrainCircuit,
  Database,
  FileSearch,
  ServerCog,
  type LucideIcon,
} from "lucide-react";
import type { EntityId } from "../content/professional-content";

type TechnologyMark =
  | { file: string; plate?: "light" | "dark" }
  | { icon: LucideIcon }
  | { text: string };

export const technologyMarks: Partial<
  Record<EntityId<"technology">, TechnologyMark>
> = {
  "technology:python": { file: "python.svg" },
  "technology:javascript": { file: "javascript.svg" },
  "technology:react": { file: "react.svg", plate: "dark" },
  "technology:nextjs": { file: "nextjs.svg", plate: "light" },
  "technology:htmx": { file: "htmx.svg", plate: "light" },
  "technology:tailwind-css": { file: "tailwindcss.svg", plate: "dark" },
  "technology:django": { file: "django.svg" },
  "technology:fastapi": { file: "fastapi.svg" },
  "technology:flask": { file: "flask.svg", plate: "light" },
  "technology:react-native": { file: "reactnative.svg", plate: "dark" },
  "technology:expo": { file: "expo.svg", plate: "light" },
  "technology:wagtail": { file: "wagtail.svg", plate: "dark" },
  "technology:postgresql": { file: "postgresql.svg" },
  "technology:elasticsearch": { file: "elasticsearch.svg", plate: "light" },
  "technology:sqlite": { file: "sqlite.svg", plate: "light" },
  "technology:xml": { file: "xml.svg", plate: "light" },
  "technology:json": { file: "json.svg" },
  "technology:sql": { icon: Database },
  "technology:pandas": { file: "pandas.svg", plate: "light" },
  "technology:docker": { file: "docker.svg" },
  "technology:docker-compose": { icon: Boxes },
  "technology:gitlab-ci-cd": { file: "gitlab.svg" },
  "technology:github-actions": { file: "githubactions.svg" },
  "technology:git": { file: "git.svg" },
  "technology:linux": { file: "linux.webp", plate: "light" },
  "technology:debian": { file: "debian.svg", plate: "light" },
  "technology:bash": { file: "bash.svg", plate: "light" },
  "technology:nginx": { file: "nginx.svg" },
  "technology:runners-auto-heberges": { icon: ServerCog },
  "technology:chatgpt": { text: "IA" },
  "technology:codex": { text: "Code" },
  "technology:claude": { file: "claude.svg" },
  "technology:n8n": { file: "n8n.svg" },
  "technology:notion": { file: "notion.svg" },
  "technology:pytest": { file: "pytest.svg" },
  "technology:eslint": { file: "eslint.svg", plate: "light" },
  "technology:prettier": { file: "prettier.svg", plate: "dark" },
  "technology:django-rest-framework": {
    file: "djangorest.svg",
    plate: "light",
  },
  "technology:ansible": { file: "ansible.svg", plate: "light" },
  "technology:llm-auto-heberges": { icon: BrainCircuit },
  "technology:rag": { icon: FileSearch },
  "technology:mcp": { file: "modelcontextprotocol.svg", plate: "light" },
  "technology:playwright": { file: "playwright.svg" },
  "technology:vitest": { file: "vitest.svg" },
};
