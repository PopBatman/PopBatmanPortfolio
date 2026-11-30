import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

gsap.registerPlugin(useGSAP);

export const motion = {
  arrival: { duration: 0.3, stagger: 0.045, offset: 8 },
  layout: { duration: 0.32 },
  sidebar: { duration: 0.22, offset: 18 },
  tab: { duration: 0.15, offset: 5 },
  editorial: { duration: 0.235, stagger: 0.018, offset: 7, limit: 12 },
  easeOut: "power2.out",
  easeLayout: "power2.inOut",
} as const;

const reducedMotion = "(prefers-reduced-motion: reduce)";

export function allowsMotion() {
  return !window.matchMedia(reducedMotion).matches;
}

// useGSAP owns this media context and reverts it on updates and unmount.
export function playWithMotion(
  scope: HTMLElement,
  play: (context: gsap.Context) => void | (() => void),
) {
  if (!allowsMotion()) return;
  let played = false;
  gsap
    .matchMedia(scope)
    .add("(prefers-reduced-motion: no-preference)", (context) => {
      if (played) return;
      played = true;
      return play(context);
    });
}
