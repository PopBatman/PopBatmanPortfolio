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
      className="grid size-11 shrink-0 place-items-center text-accent-ink"
    >
      {logo ? (
        <Image
          alt=""
          width={44}
          height={44}
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/assets/technologies/${logo}.svg`}
        />
      ) : (
        <Fallback size={40} strokeWidth={1.5} />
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

export function BottyIllustration({
  caseStudy = false,
}: {
  caseStudy?: boolean;
}) {
  return (
    <figure className="botty-illustration">
      <svg aria-hidden="true" viewBox="0 0 270 322" className="block w-full">
        <path fill="#FFD600" d="M77 66h186l-56 202H6z" />
        {caseStudy && (
          <g transform="rotate(11 215 171)">
            <rect
              x="163"
              y="47"
              width="96"
              height="232"
              rx="20"
              fill="#101215"
              stroke="#7b7d80"
              strokeWidth="3"
            />
            <rect
              x="169"
              y="54"
              width="84"
              height="216"
              rx="15"
              fill="#1c1f21"
            />
            <path
              d="M188 64h38"
              stroke="#5d6064"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <text
              x="177"
              y="95"
              fill="#f5f5f5"
              fontFamily="system-ui,sans-serif"
              fontSize="13"
              fontWeight="700"
            >
              Signaux
            </text>
            {[110, 143, 176, 209, 242].map((y) => (
              <g key={y}>
                <rect
                  x="176"
                  y={y}
                  width="70"
                  height="22"
                  rx="4"
                  fill="#26292d"
                />
                <path
                  d={`M182 ${y + 8}h19m-19 6h12`}
                  stroke="#73777b"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d={`M222 ${y + 13}l5-5 4 2 6-4`}
                  stroke="#FFD600"
                  strokeWidth="1.5"
                  fill="none"
                />
              </g>
            ))}
          </g>
        )}
        <g
          transform={
            caseStudy
              ? "translate(-28 0) rotate(6 132 148)"
              : "rotate(6 132 148)"
          }
        >
          <rect
            x="51"
            y="7"
            width="166"
            height="300"
            rx="28"
            fill="#111315"
            stroke="#838588"
            strokeWidth="3"
          />
          <rect
            x="56"
            y="12"
            width="156"
            height="290"
            rx="24"
            fill="#090A0B"
            stroke="#47494B"
            strokeWidth="2"
          />
          <rect x="62" y="18" width="144" height="278" rx="20" fill="#151719" />
          <path
            fill="#090A0B"
            d="M92 18h84v7a8 8 0 0 1-8 8H100a8 8 0 0 1-8-8z"
          />
          <path
            stroke="#484C50"
            strokeWidth="2"
            strokeLinecap="round"
            d="M124 25h19"
          />
          <path
            stroke="#FFD600"
            strokeWidth="2"
            fill="none"
            d="M76 58h4v7h-4zM83 54h4v11h-4zM90 49h4v16h-4z"
          />
          <text
            x="101"
            y="65"
            fill="#f5f5f5"
            fontFamily="system-ui,sans-serif"
            fontSize="18"
            fontWeight="700"
          >
            Botty
          </text>
          <path
            stroke="#777C81"
            strokeWidth="1.5"
            d="M177 54h13m-13 5h13m-13 5h13"
          />
          <rect x="72" y="83" width="124" height="97" rx="8" fill="#202326" />
          <path
            d="m72 155 14-11 11 7 10-13 12 5 17-20 14 4 17-24 13 6 16-17v88H72z"
            fill="#FFD600"
            opacity=".1"
          />
          <path
            d="m72 155 14-11 11 7 10-13 12 5 17-20 14 4 17-24 13 6 16-17"
            fill="none"
            stroke="#FFD600"
            strokeWidth="2"
          />
          <g fill="#202326">
            <rect x="72" y="190" width="124" height="28" rx="8" />
            <rect x="72" y="224" width="124" height="28" rx="8" />
            <rect x="72" y="258" width="124" height="28" rx="8" />
          </g>
          <path
            stroke="#E8E9EA"
            strokeWidth="1.5"
            fill="none"
            d="M81 208h3v-5h-3zm5 0h3v-9h-3zm5 0h3v-13h-3zm-9 32v-3a5 5 0 0 1 10 0v3l2 2H80zm3 4h4m-4 28h4m-2-2v4m0-8a6 6 0 1 0 0 12 6 6 0 0 0 0-12z"
          />
          <path
            stroke="#5C6267"
            strokeWidth="3"
            strokeLinecap="round"
            d="M105 201h57m-57 7h31m-31 27h54m-54 7h37m-37 27h51m-51 7h28"
          />
        </g>
      </svg>
      <figcaption className="text-center text-xs text-muted italic">
        Illustration conceptuelle
      </figcaption>
    </figure>
  );
}
