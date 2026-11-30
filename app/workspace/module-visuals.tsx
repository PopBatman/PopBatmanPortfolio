import Image from "next/image";
import { Bot, CodeXml, type LucideIcon } from "lucide-react";
import type { EntityId } from "../content/professional-content";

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
  const Fallback = id === "technology:chatgpt" ? Bot : CodeXml;
  return (
    <span
      aria-hidden="true"
      className={`grid size-8 shrink-0 place-items-center rounded-md ${logo ? "bg-[#f5f5f4]" : "border border-line text-accent-ink"}`}
    >
      {logo ? (
        <Image
          alt=""
          width={19}
          height={19}
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/assets/technologies/${logo}.svg`}
        />
      ) : (
        <Fallback size={19} />
      )}
    </span>
  );
}

export function EditorialMark({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span
      aria-hidden="true"
      className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-panel text-accent-ink"
    >
      <Icon size={18} />
    </span>
  );
}
