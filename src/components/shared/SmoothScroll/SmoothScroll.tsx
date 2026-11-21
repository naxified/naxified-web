"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Smooth, eased wheel scrolling for the whole site (asked by the client, like outcrowd.io; made a little softer
// on request). Lenis drives the
// real window scroll, so sticky sections, scroll listeners and scroll-linked CSS keep working. Touch screens
// keep their native scrolling, and visitors who ask for reduced motion get the browser's own scroll.
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.075, wheelMultiplier: 0.9, anchors: { offset: -112 }, allowNestedScroll: true });
    // A menu that locks the page (body overflow: hidden) locks the smooth scroll too.
    const sync = () => (document.body.style.overflow === "hidden" ? lenis.stop() : lenis.start());
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
    return () => {
      observer.disconnect();
      lenis.destroy();
    };
  }, []);
  return null;
}
