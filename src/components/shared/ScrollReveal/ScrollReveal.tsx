"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";

// What rises into view on every page, with no per-page work (asked by the client): section heads, and the
// cards of the usual lists, one after another. A new section gets it by using these classes, or by marking an
// element data-reveal (one block) or data-reveal-stagger (its children one after another).
const BLOCKS = [
  ".g-head",
  ".s-head",
  ".g-how .hd",
  ".rv-hd",
  ".p-grp .qside",
  ".g-cta2 .pn",
  ".g-foot .top",
  ".g-foot .legal",
  ".p-band",
  ".p-show",
  ".p-wide",
  "[data-reveal]",
].join(",");
const GROUPS = [".g-faq .side", ".g-acc", ".hw-grid", ".g-foot .lk", ".p-two", ".p-facts", "[data-reveal-stagger]"].join(",");
// Parts that already move on their own (pinned stages, piles, marquees, the services story, the growing
// showcase, the self-building design review) never reveal.
const SKIP = ".nw-stage, .eco, .dk, .vf-view, .qlist, .p-fcards, .rw-rows, .rv-rows, .g-state, .cs-grow, .gd-st, [data-no-reveal]";
// Section headings get the text reveal too (the page's h1 rises in on load, in CSS).
const HEADINGS = "main h2";
// Gap between the members of a group, and the most a group waits for its last member (ms).
const STEP = 80;
const MAX_DELAY = 560;

// Fades and lifts each target into place as it first scrolls into view, once, and brings each section heading
// in out of a blur, its accent line a beat later (the text reveal). Anything already on screen when the page
// loads is left alone (no flash), and with reduced motion, or without JavaScript, nothing is hidden.
//
// GSAP plays it (client request: the site's motion runs on GSAP): ScrollTrigger.batch brings in together the
// targets that enter in the same moment, one after another, on GSAP's one clock with the smooth scroll. Targets
// keep the .rv / .txr classes and get .in as they enter, because some sections start their own CSS from .rv.in.
// Only opacity, the individual translate property (a target's own transforms, hover lifts and piles, stay its
// own) and a blur that clears are moved; once done they are cleared, so every element is exactly as drawn.
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const root = document.querySelector(".hp");
    if (!root) return;

    const blocks: HTMLElement[] = [];
    const headings: HTMLElement[] = [];
    const delays = new Map<HTMLElement, number>();
    const take = (el: HTMLElement, delay: number, kind: "rv" | "txr" = "rv") => {
      if (el.closest(SKIP) || el.classList.contains(kind)) return;
      // not what is already in view
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      el.classList.add(kind);
      delays.set(el, Math.min(delay, MAX_DELAY) / 1000);
      (kind === "rv" ? blocks : headings).push(el);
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
    root.querySelectorAll<HTMLElement>(HEADINGS).forEach((el) => take(el, 120, "txr"));

    const accents = (el: HTMLElement) => [...el.querySelectorAll<HTMLElement>(".it, .n-ac")];
    // the hidden start, set at once so nothing below the fold shows before its turn
    gsap.set(blocks, { opacity: 0, translate: "0 32px" });
    gsap.set(headings, { opacity: 0, translate: "0 0.45em", filter: "blur(10px)" });
    gsap.set(headings.flatMap(accents), { translate: "0 0.35em", filter: "blur(8px)" });

    const enter = (batch: Element[]) => {
      batch.forEach((target, i) => {
        const el = target as HTMLElement;
        el.classList.add("in");
        const delay = (delays.get(el) ?? 0) + i * 0.06;
        if (el.classList.contains("txr")) {
          gsap.to(el, { opacity: 1, translate: "0 0em", filter: "blur(0px)", duration: 1.1, delay, clearProps: "opacity,translate,filter" });
          gsap.to(accents(el), { translate: "0 0em", filter: "blur(0px)", duration: 1.1, delay: delay + 0.22, clearProps: "translate,filter" });
        } else {
          gsap.to(el, { opacity: 1, translate: "0 0px", duration: 1.1, delay, clearProps: "opacity,translate" });
        }
      });
    };
    const triggers = ScrollTrigger.batch([...blocks, ...headings], { start: "top 92%", once: true, interval: 0.08, onEnter: enter });

    return () => {
      triggers.forEach((trigger) => trigger.kill());
      const all = [...blocks, ...headings];
      gsap.killTweensOf([...all, ...headings.flatMap(accents)]);
      gsap.set([...all, ...headings.flatMap(accents)], { clearProps: "opacity,translate,filter" });
      all.forEach((el) => el.classList.remove("rv", "txr", "in"));
    };
  }, [pathname]);

  return null;
}
