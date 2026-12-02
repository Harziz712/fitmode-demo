"use client";

import { RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "./gsap";

/**
 * Fades + slides up every `[data-reveal]` element inside `scope` the first
 * time it scrolls into view. Elements that enter together are staggered.
 *
 * The hidden starting state lives in globals.css, so nothing flashes before
 * hydration. Pass `dependencies` when the list of items can change (filters,
 * "load more") and only the new items will animate.
 */
export function useReveal(
  scope: RefObject<HTMLElement | null>,
  dependencies: unknown[] = []
) {
  useGSAP(
    () => {
      if (!scope.current) return;
      const items = gsap.utils.toArray<HTMLElement>(
        "[data-reveal]:not([data-revealed])",
        scope.current
      );
      if (!items.length) return;

      const markRevealed = (els: Element[]) =>
        els.forEach((el) => el.setAttribute("data-revealed", ""));

      if (prefersReducedMotion()) {
        markRevealed(items);
        return;
      }

      ScrollTrigger.batch(items, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          markRevealed(batch);
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12,
            overwrite: true,
          });
        },
      });
    },
    { scope, dependencies }
  );
}
