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

// Moves the keyboard to a section the page has just gone to, as the browser does for its own jumps, so the next Tab goes
// on from there. A section that takes no focus of its own is made to for as long as it holds it, without a ring
// (06-page-extra.css).
function landOn(section: HTMLElement) {
  if (section.tabIndex < 0 && !section.hasAttribute("tabindex")) {
    section.setAttribute("tabindex", "-1");
    section.dataset.landed = "";
    section.addEventListener(
      "blur",
      () => {
        section.removeAttribute("tabindex");
        delete section.dataset.landed;
      },
      { once: true },
    );
  }
  section.focus({ preventScroll: true });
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

    return () => {
      observer.disconnect();
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      instance.off("scroll", ScrollTrigger.update);
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  // Links to the page the visitor is already on. Caught before the page's own handlers, so the router leaves them alone;
  // the move itself waits for the next frame, when a menu the link closed has given the scroll back.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      // a finger's first tap on a service in the desktop menu only shows it (ServicesMenu)
      if (link.matches("[data-tap-first]") && (event as PointerEvent).pointerType === "touch") return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;
      const instance = lenis.current;
      if (!url.hash) {
        // the page itself: up to its top, or to what it is there for (the contact form). It used to do nothing (audit, 29 Dec)
        const same = url.search === location.search;
        // another view of the page is the router's to open; its plain address also goes back to the top
        if (!same && url.search) return;
        if (same) {
          event.preventDefault();
          if (location.hash) history.replaceState(history.state, "", url.pathname + url.search);
        }
        // "search": only for a link to the very view that is open (a folder on Projects)
        const goal = document.querySelector<HTMLElement>(same && url.search ? "[data-page-goal]" : "[data-page-goal='']");
        requestAnimationFrame(() => {
          if (instance) instance.scrollTo(goal ?? 0, { force: true });
          else if (goal) goal.scrollIntoView();
          else window.scrollTo(0, 0);
          if (goal) landOn(goal);
        });
        return;
      }
      const section = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      // without Lenis (reduced motion) the browser jumps there and moves the focus point itself
      if (!section || !instance) return;
      event.preventDefault();
      if (url.hash !== location.hash) history.pushState(history.state, "", url.hash);
      const straight = link.matches(".skip");
      // the skip link moves the keyboard at once: the next Tab may come before the next frame
      if (straight) landOn(section);
      requestAnimationFrame(() => {
        instance.scrollTo(section, {
          immediate: straight,
          force: true,
          onComplete: () => {
            const off = offPlace(section);
            if (Math.abs(off) > ANCHOR_SLACK) instance.scrollTo(window.scrollY + off, { immediate: true, force: true });
          },
        });
        if (!straight) landOn(section);
      });
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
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
