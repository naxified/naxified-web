"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { splitHeading, type SplitHeading } from "@/lib/splitHeading";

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

    // the hidden start, set at once so nothing below the fold shows before its turn: cards rise from further down
    // than the section heads, and headings wait to be split into words
    const cards = new Set(blocks.filter((el) => el.parentElement?.matches(GROUPS)));
    gsap.set(blocks, { opacity: 0, translate: (_: number, el: HTMLElement) => (cards.has(el) ? "0 72px" : "0 40px") });
    gsap.set(headings, { opacity: 0 });

    // Headings rise word by word out of their own masks (client request: GSAP text animation), split once the
    // fonts are in so the words are measured in the real face. Each heading is put back as it was once risen.
    const splits = new Map<HTMLElement, SplitHeading>();
    const ready = document.fonts.ready.then(() => {
      for (const heading of headings) {
        if (heading.classList.contains("in")) continue;
        const split = splitHeading(heading);
        splits.set(heading, split);
        gsap.set(split.words, { yPercent: 110 });
        gsap.set(heading, { opacity: 1 });
      }
    });
    const rise = (heading: HTMLElement, delay: number) =>
      ready.then(() => {
        const split = splits.get(heading);
        if (!split) return gsap.set(heading, { clearProps: "opacity" });
        gsap.to(split.words, {
          yPercent: 0,
          duration: 1.15,
          delay,
          ease: "expo.out",
          stagger: Math.min(0.06, 0.5 / Math.max(1, split.words.length)),
          onComplete: () => {
            split.revert();
            splits.delete(heading);
            gsap.set(heading, { clearProps: "opacity" });
          },
        });
      });

    const enter = (batch: Element[]) => {
      batch.forEach((target, i) => {
        const el = target as HTMLElement;
        el.classList.add("in");
        const delay = (delays.get(el) ?? 0) + i * 0.06;
        if (el.classList.contains("txr")) void rise(el, delay);
        else if (cards.has(el)) {
          // cards also grow into place from a little smaller (the individual scale property, written by hand so
          // GSAP never touches the card's own transform), one after another
          const grow = { s: 0.9 };
          el.style.scale = "0.9";
          gsap.to(el, { opacity: 1, translate: "0 0px", duration: 1.3, delay, ease: "expo.out", clearProps: "opacity,translate" });
          gsap.to(grow, {
            s: 1,
            duration: 1.3,
            delay,
            ease: "expo.out",
            onUpdate: () => void (el.style.scale = grow.s.toFixed(4)),
            onComplete: () => el.style.removeProperty("scale"),
          });
        } else gsap.to(el, { opacity: 1, translate: "0 0px", duration: 1.1, delay, ease: "expo.out", clearProps: "opacity,translate" });
      });
    };
    const triggers = ScrollTrigger.batch([...blocks, ...headings], { start: "top 92%", once: true, interval: 0.08, onEnter: enter });

    // The page's h1 rises word by word as the page opens; the CSS holds it back a moment in case this never runs.
    const title = document.querySelector<HTMLElement>("main h1");
    let titleSplit: SplitHeading | null = null;
    if (title && !title.closest(SKIP)) {
      void document.fonts.ready.then(() => {
        if (!title.isConnected) return;
        for (const el of [title, ...title.querySelectorAll<HTMLElement>(".it, .n-ac")]) el.style.animation = "none";
        titleSplit = splitHeading(title);
        gsap.fromTo(
          titleSplit.words,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 1.2,
            ease: "expo.out",
            stagger: 0.07,
            onComplete: () => {
              titleSplit?.revert();
              titleSplit = null;
            },
          },
        );
      });
    }

    return () => {
      triggers.forEach((trigger) => trigger.kill());
      const all = [...blocks, ...headings];
      gsap.killTweensOf(all);
      for (const split of splits.values()) {
        gsap.killTweensOf(split.words);
        split.revert();
      }
      if (titleSplit) {
        gsap.killTweensOf(titleSplit.words);
        titleSplit.revert();
      }
      gsap.set(all, { clearProps: "opacity,translate" });
      all.forEach((el) => el.style.removeProperty("scale"));
      all.forEach((el) => el.classList.remove("rv", "txr", "in"));
    };
  }, [pathname]);

  return null;
}
