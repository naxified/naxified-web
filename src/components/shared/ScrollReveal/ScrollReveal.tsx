"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";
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
const SKIP = ".nw-stage, .eco, .dk, .vf-view, .rw-rows, .rv-rows, .g-state, .cs-grow, .gd-st, [data-no-reveal]";
// Section headings get the text reveal too (the page's h1 rises in on load, in CSS).
const HEADINGS = "main h2";
// Gap between the members of a group, and the most a group waits for its last member (ms).
const STEP = 80;
const MAX_DELAY = 560;

// Fades and lifts each target into place as it first scrolls into view, once, and brings each section heading
// in out of a blur, its accent line a beat later (the text reveal). Anything already on screen when the page
// loads is left alone (no flash), and with reduced motion, or without JavaScript, nothing is hidden.
//
// GSAP plays it (client request: the site's motion runs on GSAP): an IntersectionObserver brings in together the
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
      // one reveal per element: a heading that is also a member of a group (the FAQ's side column) only rises by its
      // lines, or it was pushed down 56px and never brought back
      if (el.closest(SKIP) || el.classList.contains("rv") || el.classList.contains("txr")) return;
      // not what is already in view
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      el.classList.add(kind);
      delays.set(el, Math.min(delay, MAX_DELAY) / 1000);
      (kind === "rv" ? blocks : headings).push(el);
    };
    // headings first, so a heading that also sits in a group rises by its lines only
    root.querySelectorAll<HTMLElement>(HEADINGS).forEach((el) => take(el, 120, "txr"));
    root.querySelectorAll<HTMLElement>(GROUPS).forEach((group) => {
      [...group.children].forEach((child, i) => {
        if (child instanceof HTMLElement) take(child, i * STEP);
      });
    });
    root.querySelectorAll<HTMLElement>(BLOCKS).forEach((el) => {
      // a block inside a group that already reveals moves with it
      if (!el.closest(".rv")) take(el, 0);
    });

    // The motion follows musemind.com (client request): headings rise line by line out of their masks, cards and
    // section heads are pushed up 56px and fade in, one after another, and the small parts of a head (its label pill,
    // its buttons) pop into place with a little overshoot once it is in.
    const cards = new Set(blocks.filter((el) => el.parentElement?.matches(GROUPS)));
    const POP = ".g-label, .s-tag, .btn";
    const pops = new Map<HTMLElement, HTMLElement[]>(
      blocks.filter((el) => !cards.has(el)).map((el) => [el, [...el.querySelectorAll<HTMLElement>(POP)].filter((pop) => !pop.closest(SKIP))]),
    );
    // the hidden start, set at once so nothing below the fold shows before its turn
    // (an empty list is skipped: GSAP warns "target not found" for it, as on Projects)
    if (blocks.length) gsap.set(blocks, { opacity: 0, translate: "0 56px" });
    if (headings.length) gsap.set(headings, { opacity: 0 });
    for (const list of pops.values()) list.forEach((pop) => (pop.style.scale = "0"));

    // headings are split once the fonts are in, so the lines break where they will at rest
    const splits = new Map<HTMLElement, SplitHeading>();
    const ready = document.fonts.ready.then(() => {
      for (const heading of headings) {
        if (heading.classList.contains("in")) continue;
        const split = splitHeading(heading, "lines");
        splits.set(heading, split);
        gsap.set(split.units, { yPercent: 110 });
        gsap.set(heading, { opacity: 1 });
      }
    });
    const rise = (heading: HTMLElement, delay: number) =>
      ready.then(() => {
        const split = splits.get(heading);
        if (!split) return gsap.set(heading, { clearProps: "opacity" });
        gsap.to(split.units, {
          yPercent: 0,
          duration: 0.9,
          delay,
          ease: "expo.out",
          stagger: 0.08,
          onComplete: () => {
            split.revert();
            splits.delete(heading);
            gsap.set(heading, { clearProps: "opacity" });
          },
        });
      });
    // the individual scale property, written by hand, so GSAP never touches a part's own transform
    const pop = (el: HTMLElement, delay: number) => {
      const size = { s: 0 };
      gsap.to(size, {
        s: 1,
        duration: 0.55,
        delay,
        ease: "back.out(1.8)",
        onUpdate: () => void (el.style.scale = size.s.toFixed(4)),
        onComplete: () => el.style.removeProperty("scale"),
      });
    };

    const enter = (batch: Element[]) => {
      batch.forEach((target, i) => {
        const el = target as HTMLElement;
        el.classList.add("in");
        const delay = (delays.get(el) ?? 0) * 0.875 + i * 0.07;
        if (el.classList.contains("txr")) {
          void rise(el, delay);
          return;
        }
        gsap.to(el, { opacity: 1, translate: "0 0px", duration: 0.7, delay, ease: "power3.out", clearProps: "opacity,translate" });
        pops.get(el)?.forEach((part, k) => pop(part, delay + 0.3 + k * 0.07));
      });
    };
    // An IntersectionObserver, not ScrollTrigger.batch: the batch measured where each target sat when the page
    // loaded, and once pictures and pinned sections above had grown the page, targets further down (the FAQ cards)
    // stayed pushed down 56px over the next section (client report, 14 Dec). The observer always sees where a target
    // is now; the targets that come in within one callback enter together, one after another.
    const seen = new IntersectionObserver(
      (entries) => {
        const batch = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
        if (!batch.length) return;
        batch.forEach((target) => seen.unobserve(target));
        batch.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
        enter(batch);
      },
      // the target's top has come 12% up from the bottom of the screen (was ScrollTrigger's "top 88%")
      { rootMargin: "0px 0px -12% 0px" },
    );
    [...blocks, ...headings].forEach((el) => seen.observe(el));

    // The page's title rises letter by letter as the page opens; the CSS holds it back a moment in case this never
    // runs.
    // If the fonts arrive late (the CSS has shown the title by then) or the tab is in the background, the title is
    // left as it stands: splitting it then made it vanish and rise again, or wait unseen under its masks (client,
    // 15 Dec: an empty banner on AI Automation). Whatever happens, the rise is finished after 3s.
    const title = document.querySelector<HTMLElement>("main h1");
    let titleSplit: SplitHeading | null = null;
    let titleGuard = 0;
    const opened = performance.now();
    if (title && !title.closest(SKIP)) {
      void document.fonts.ready.then(() => {
        if (!title.isConnected || document.hidden || performance.now() - opened > 700) return;
        for (const el of [title, ...title.querySelectorAll<HTMLElement>(".it, .n-ac")]) el.style.animation = "none";
        titleSplit = splitHeading(title, "chars");
        const rise = gsap.fromTo(
          titleSplit.units,
          { yPercent: 115 },
          {
            yPercent: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: { amount: 0.6 },
            onComplete: () => {
              window.clearTimeout(titleGuard);
              titleSplit?.revert();
              titleSplit = null;
            },
          },
        );
        titleGuard = window.setTimeout(() => rise.progress(1), 3000);
      });
    }

    return () => {
      seen.disconnect();
      const all = [...blocks, ...headings];
      if (all.length) gsap.killTweensOf(all);
      for (const split of splits.values()) {
        gsap.killTweensOf(split.units);
        split.revert();
      }
      window.clearTimeout(titleGuard);
      if (titleSplit) {
        gsap.killTweensOf(titleSplit.units);
        titleSplit.revert();
      }
      if (all.length) gsap.set(all, { clearProps: "opacity,translate" });
      for (const list of pops.values()) list.forEach((part) => part.style.removeProperty("scale"));
      all.forEach((el) => el.classList.remove("rv", "txr", "in"));
    };
  }, [pathname]);

  return null;
}
