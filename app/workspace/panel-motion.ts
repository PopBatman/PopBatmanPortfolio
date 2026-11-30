import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef, type RefObject } from "react";
import { motion, playWithMotion } from "./motion";
import type { WidgetId } from "./widget-registry";

function visibleTargets(
  panel: HTMLElement,
  selector: string,
  viewport: DOMRect,
) {
  const top = Math.max(0, viewport.top);
  const bottom = Math.min(window.innerHeight, viewport.bottom);
  const targets: HTMLElement[] = [];
  for (const element of panel.querySelectorAll<HTMLElement>(selector)) {
    const box = element.getBoundingClientRect();
    if (
      box.width > 0 &&
      box.height > 0 &&
      Math.min(bottom, box.bottom) - Math.max(top, box.top) >=
        Math.min(12, box.height)
    )
      targets.push(element);
    if (targets.length === motion.editorial.limit) break;
  }
  return targets;
}

function revealContent(timeline: gsap.core.Timeline, panel: HTMLElement) {
  const viewport = panel.getBoundingClientRect();
  const headings = visibleTargets(panel, '[data-motion="title"]', viewport);
  const cards = visibleTargets(panel, '[data-motion="item"]', viewport);
  const images = visibleTargets(panel, '[data-motion="image"]', viewport);
  const line = visibleTargets(panel, '[data-motion="timeline"]', viewport);
  const flow = visibleTargets(panel, '[data-motion="flow"]', viewport);
  const { duration, offset, stagger } = motion.editorial;

  if (headings.length)
    timeline.fromTo(
      headings,
      { y: offset, opacity: 0.68 },
      { y: 0, opacity: 1, duration, clearProps: "transform,opacity" },
      0,
    );
  if (cards.length)
    timeline.fromTo(
      cards,
      { y: offset, opacity: 0.64 },
      { y: 0, opacity: 1, duration, stagger, clearProps: "transform,opacity" },
      0.015,
    );
  if (images.length)
    timeline.fromTo(
      images,
      { scale: 1.025, opacity: 0.45 },
      { scale: 1, opacity: 1, duration: 0.28, clearProps: "transform,opacity" },
      0,
    );
  if (line.length)
    timeline.fromTo(
      line,
      { "--motion-timeline-progress": 0.14 },
      {
        "--motion-timeline-progress": 1,
        duration: 0.32,
        clearProps: "--motion-timeline-progress",
      },
      0,
    );
  if (flow.length)
    timeline.fromTo(
      flow,
      { "--motion-flow-opacity": 0.35 },
      {
        "--motion-flow-opacity": 1,
        duration: 0.29,
        clearProps: "--motion-flow-opacity",
      },
      0,
    );
}

export function usePanelMotion(
  scope: RefObject<HTMLElement | null>,
  ready: boolean,
  active: WidgetId | undefined,
  tabOrder: string,
) {
  const previous = useRef({ ready, active, tabOrder });
  useGSAP(
    () => {
      const before = previous.current;
      previous.current = { ready, active, tabOrder };
      const panel = scope.current;
      if (!ready || !panel) return;
      const entering = !before.ready || before.active !== active;
      const edited = before.ready && before.tabOrder !== tabOrder;
      if (!entering && !edited) return;

      playWithMotion(panel, () => {
        const content = panel.querySelector<HTMLElement>(
          ".panel-content:not([hidden])",
        );
        const strip = panel.querySelector<HTMLElement>(".tab-scroll");
        const timeline = gsap.timeline({ defaults: { ease: motion.easeOut } });

        if (edited && strip)
          timeline.fromTo(
            strip,
            { opacity: 0.8 },
            {
              opacity: 1,
              duration: motion.tab.duration,
              clearProps: "opacity",
            },
            0,
          );
        if (entering && content) {
          revealContent(timeline, content);
          if (before.ready && !content.contains(document.activeElement))
            timeline.fromTo(
              content,
              { y: motion.tab.offset, opacity: 0.88 },
              {
                y: 0,
                opacity: 1,
                duration: motion.tab.duration,
                clearProps: "transform,opacity",
              },
              0,
            );
        }
      });
    },
    { scope, dependencies: [ready, active, tabOrder], revertOnUpdate: true },
  );
}
