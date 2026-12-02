"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";

const NAV_OFFSET = 96;

/**
 * Page-wide scroll behaviour:
 * - recalculates every ScrollTrigger once images and fonts have loaded, so
 *   start/end points (and the pinned Our Story section) line up correctly
 * - smooth-scrolls any same-page `#anchor` link with GSAP, which plays nicely
 *   with pinned sections (CSS `scroll-behavior: smooth` does not)
 */
export default function ScrollEffects() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();

    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh);

    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;

      const link = (e.target as Element | null)?.closest?.(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      const id = link?.getAttribute("href")?.slice(1);
      if (!id) return;

      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      gsap.to(window, {
        duration: prefersReducedMotion() ? 0 : 1.1,
        ease: "power3.inOut",
        scrollTo: { y: target, offsetY: id === "home" ? 0 : NAV_OFFSET, autoKill: true },
        overwrite: true,
      });
      history.pushState(null, "", `#${id}`);
    };

    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("load", refresh);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
