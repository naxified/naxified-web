"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// What rises into view on every page, with no per-page work (asked by the client): section heads, and the
// cards of the usual lists, one after another. A new section gets it by using these classes, or by marking an
// element data-reveal (one block) or data-reveal-stagger (its children one after another).
const BLOCKS = [".g-head", ".s-head", ".g-how .hd", ".rv-hd", ".p-grp .qside", ".g-cta2 .pn", ".g-foot .top", ".g-foot .legal", "[data-reveal]"].join(",");
const GROUPS = [".g-faq .side", ".g-acc", ".hw-grid", ".g-foot .lk", "[data-reveal-stagger]"].join(",");
// Parts that already move on their own (pinned stages, piles, marquees, the services story) never reveal.
const SKIP = ".nw-stage, .eco, .dk, .vf-view, .qlist, .p-fcards, .rw-rows, .rv-rows, .g-state, [data-no-reveal]";
// Gap between the members of a group, and the most a group waits for its last member (ms).
const STEP = 80;
const MAX_DELAY = 560;

// Fades and lifts each target into place as it first scrolls into view, once. Anything already on screen when
// the page loads is left alone (no flash), and with reduced motion, or without JavaScript, nothing is hidden.
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const root = document.querySelector(".hp");
    if (!root) return;

    const targets: HTMLElement[] = [];
    const take = (el: HTMLElement, delay: number) => {
      if (el.closest(SKIP) || el.classList.contains("rv")) return;
      // not what is already in view
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      el.classList.add("rv");
      el.style.setProperty("--rv-d", `${Math.min(delay, MAX_DELAY)}ms`);
      targets.push(el);
    };
    root.querySelectorAll<HTMLElement>(GROUPS).forEach((group) => {
      [...group.children].forEach((child, i) => {
        if (child instanceof HTMLElement) take(child, i * STEP);
      });
    });
    root.querySelectorAll<HTMLElement>(BLOCKS).forEach((el) => {
      // a block inside a group that already reveals moves with it
      if (!el.closest(".rv")) take(el, 0);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      targets.forEach((el) => el.classList.remove("rv", "in"));
    };
  }, [pathname]);

  return null;
}
