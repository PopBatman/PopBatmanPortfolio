import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { useRef, type RefObject } from "react";
import { allowsMotion, motion, playWithMotion } from "./motion";
import type { Preset } from "./workspace-layout";

gsap.registerPlugin(Flip);

type LayoutAction = "layout" | "sidebar";
type Snapshot = {
  panels: ReturnType<typeof Flip.getState>;
  action: LayoutAction;
  sidebarWidth: number;
};

function revealPanels(panels: Element[], stagger = 0) {
  return gsap.fromTo(
    panels,
    { y: motion.arrival.offset, opacity: 0.82 },
    {
      y: 0,
      opacity: 1,
      duration: motion.arrival.duration,
      stagger,
      ease: motion.easeOut,
      clearProps: "transform,opacity",
    },
  );
}

export function useWorkspaceMotion(
  scope: RefObject<HTMLDivElement | null>,
  {
    ready,
    mode,
    expandedPanel,
    desktop,
    sidebarCollapsed,
    mobileMenu,
  }: {
    ready: boolean;
    mode: Preset;
    expandedPanel: number | null;
    desktop: boolean;
    sidebarCollapsed: boolean;
    mobileMenu: boolean;
  },
) {
  const snapshot = useRef<Snapshot | null>(null);
  const interrupt = useRef<(() => void) | null>(null);
  const opened = useRef(false);
  const previousMobile = useRef(mobileMenu);

  const { contextSafe } = useGSAP(
    () => {
      const root = scope.current;
      if (!root || !ready) return;

      const first = !opened.current;
      opened.current = true;
      const mobileChanged = previousMobile.current !== mobileMenu && !desktop;
      previousMobile.current = mobileMenu;
      const before = snapshot.current;
      snapshot.current = null;
      if (!first && !before && !mobileChanged) return;

      playWithMotion(root, (context) => {
        const panels = [
          ...root.querySelectorAll<HTMLElement>(".workspace-panel"),
        ];
        const sidebar = root.querySelector<HTMLElement>(".workspace-sidebar");
        let flip: gsap.core.Timeline | undefined;

        if (before && panels.length > 0) {
          const fromIds = new Set(
            before.panels.elementStates.map(({ id }) => id),
          );
          const retained = panels.filter((panel) =>
            fromIds.has(panel.dataset.flipId ?? ""),
          );
          const entered = panels.filter(
            (panel) => !fromIds.has(panel.dataset.flipId ?? ""),
          );
          const duration = motion[before.action].duration;

          if (retained.length > 0) {
            // Finish this track explicitly. Reverting Flip's start styles into a
            // later React commit would restore the previous grid's transform.
            context.ignore(() => {
              flip = Flip.from(before.panels, {
                targets: retained,
                duration,
                ease: motion.easeLayout,
                scale: true,
                simple: true,
                prune: true,
              });
            });
          }
          if (entered.length > 0) revealPanels(entered);
          if (sidebar && before.action === "sidebar") {
            const offset =
              before.sidebarWidth - sidebar.getBoundingClientRect().width;
            gsap.fromTo(
              sidebar,
              { "--motion-sidebar-edge": `${offset}px` },
              {
                "--motion-sidebar-edge": "0px",
                duration,
                ease: motion.easeLayout,
                clearProps: "--motion-sidebar-edge",
              },
            );
          }
        } else if (first && panels.length > 0) {
          revealPanels(panels, motion.arrival.stagger);
        } else if (mobileChanged && sidebar) {
          gsap.fromTo(
            sidebar,
            {
              x: mobileMenu ? -motion.sidebar.offset : 0,
              opacity: mobileMenu ? 0.72 : 1,
              visibility: "visible",
            },
            {
              x: mobileMenu ? 0 : -motion.sidebar.offset,
              opacity: mobileMenu ? 1 : 0,
              visibility: "visible",
              duration: motion.sidebar.duration,
              ease: motion.easeOut,
              clearProps: "transform,opacity,visibility",
            },
          );
        }

        interrupt.current = () => context.revert();
        function onResize() {
          snapshot.current = null;
          interrupt.current?.();
        }
        window.addEventListener("resize", onResize);
        return () => {
          flip?.totalProgress(1).kill();
          window.removeEventListener("resize", onResize);
          interrupt.current = null;
        };
      });
    },
    {
      scope,
      dependencies: [
        ready,
        mode,
        expandedPanel,
        desktop,
        sidebarCollapsed,
        mobileMenu,
      ],
      revertOnUpdate: true,
    },
  );

  return function captureLayout(action: LayoutAction) {
    contextSafe(() => {
      const root = scope.current;
      if (!ready || !root || !allowsMotion()) return;
      interrupt.current?.();
      snapshot.current = {
        action,
        panels: Flip.getState([...root.querySelectorAll(".workspace-panel")], {
          simple: true,
        }),
        sidebarWidth:
          root.querySelector(".workspace-sidebar")?.getBoundingClientRect()
            .width ?? 0,
      };
    })();
  };
}
