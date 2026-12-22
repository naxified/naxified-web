"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/lib/gsap";

// How far a glide to a section may end from it (px) before it is put right.
const ANCHOR_SLACK = 2;
// How long a page opened at one of its sections (/services/seo#layer-content) is held on it while it settles (ms).
const LANDING_MS = 1500;

// How far a section is from its place under the fixed header (the html scroll-padding-top).
function offPlace(section: HTMLElement): number {
  return section.getBoundingClientRect().top - Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop || "0");
}

// Smooth, eased wheel scrolling for the whole site (asked by the client, like outcrowd.io; made a little softer
// on request). Lenis drives the real window scroll, so sticky sections, scroll listeners and scroll-linked CSS keep
// working. Lenis runs on GSAP's ticker (client request: the site's motion runs on GSAP), the one clock every
// animation and scroll-linked section shares, so the page and what follows it move in the same frame; GSAP never
// skips time to catch up while Lenis drives the scroll (lagSmoothing off). Touch screens keep their native scrolling, and visitors who ask for reduced motion get the browser's own
// scroll.
//
// Links to a section of the same page (#…) glide there and land it under the fixed header, by the html
// scroll-padding-top (06-page-extra.css), which Lenis takes off. Lenis's own anchor handling let the browser jump
// as well, and the two fought (landing far from the section); here the browser's jump is held back, and if the
// page grew or shrank under the glide (sections render as they near the screen) the landing is put right.
// A link to another page stops any glide still running, so the new page opens where the router puts it (the top,
// or, going back, where the visitor left it), and Lenis takes that position as its own.
// A link to a section of another page (the Services menu's items) opens that page at the section; the page then grows
// as its scroll-pinned sections take their room, so for a moment the section is put back in its place, until the
// visitor scrolls. Going back or reloading keeps the place the visitor left instead.
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();
  // the page was reached by back or forward, or reloaded: its scroll position is the browser's to restore
  const restored = useRef(false);
  const shown = useRef(pathname);

  useEffect(() => {
    const entry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    restored.current = !!entry && entry.type !== "navigate";
    const onPop = () => (restored.current = location.pathname !== shown.current);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({ autoRaf: false, lerp: 0.1, wheelMultiplier: 0.9, allowNestedScroll: true, stopInertiaOnNavigate: true });
    lenis.current = instance;
    // GSAP's ticker counts in seconds, Lenis in milliseconds; prioritised, so the page moves before anything reads it
    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf, false, true);
    gsap.ticker.lagSmoothing(0);
    instance.on("scroll", ScrollTrigger.update);

    // A menu that locks the page (body overflow: hidden) locks the smooth scroll too.
    const sync = () => (document.body.style.overflow === "hidden" ? instance.stop() : instance.start());
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });

    const glideTo = (section: HTMLElement) => {
      instance.scrollTo(section, {
        onComplete: () => {
          const off = offPlace(section);
          if (Math.abs(off) > ANCHOR_SLACK) instance.scrollTo(window.scrollY + off, { immediate: true, force: true });
        },
      });
    };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href*='#']");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const section = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!section) return;
      event.preventDefault();
      if (url.hash !== location.hash) history.pushState(history.state, "", url.hash);
      glideTo(section);
    };
    // after the page's own handlers (a menu closing first), before nothing else needs it
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      observer.disconnect();
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      instance.off("scroll", ScrollTrigger.update);
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  useEffect(() => {
    const instance = lenis.current;
    if (!instance) return;
    const hold = !restored.current && location.hash.length > 1;
    restored.current = false;
    shown.current = pathname;
    const until = performance.now() + LANDING_MS;
    let frame = 0;
    const land = () => {
      const section = hold ? document.getElementById(location.hash.slice(1)) : null;
      const off = section ? offPlace(section) : 0;
      if (Math.abs(off) > ANCHOR_SLACK) {
        instance.resize();
        instance.scrollTo(window.scrollY + off, { immediate: true, force: true });
      }
      if (section && performance.now() < until) frame = requestAnimationFrame(land);
    };
    const release = () => cancelAnimationFrame(frame);
    // once the router has put the new page where it belongs, take that position as Lenis's own
    frame = requestAnimationFrame(() => {
      instance.resize();
      instance.scrollTo(window.scrollY, { immediate: true, force: true });
      ScrollTrigger.refresh();
      land();
    });
    const INPUTS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    INPUTS.forEach((type) => window.addEventListener(type, release, { passive: true }));
    return () => {
      release();
      INPUTS.forEach((type) => window.removeEventListener(type, release));
    };
  }, [pathname]);

  return null;
}
