"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { arrival, columnLag, easeToward } from "@/lib/scrollProgress";

type Tag = "div" | "ol" | "ul";

// A grid whose cards gather into place as they scroll in (asked by the client). Each direct child gets how far it
// has arrived as --g (0 to 1, from its own place in the viewport, the cards further right a little later); every
// element inside marked data-seq numbers its own children (--i, of --n) so they can come in one after another. The
// stylesheet says where each card comes from and what moves inside it; at --g = 1 everything stands exactly where
// the design puts it. The cards follow the scroll softly rather than step for step, and once a card has arrived it
// stays in place while the visitor scrolls back up, until its grid has gone below the screen again. The grid
// itself stays server-rendered; nothing moves with reduced motion.
// How much of the viewport a card takes to arrive, and how fast it catches up with the scroll: shorter and quicker
// since the client found the gathering too slow (14 Dec: was half the viewport and 0.16; 15 Dec, on Brand Identity
// and SEO & AEO "ektu besi slow": was 0.3, 0.24 and a 0.6 lag for the cards further right).
const SPAN = 0.18;
const CATCH_UP = 0.34;
const LAG = 0.35;

export function ScrollAssemble({ as: Element = "div", className, children }: { as?: Tag; className: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const grid = root.current;
    if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...grid.children].map((el) => ({ el: el as HTMLElement, now: 0, arrived: false }));
    for (const list of grid.querySelectorAll<HTMLElement>("[data-seq]")) {
      const items = [...list.children] as HTMLElement[];
      items.forEach((item, index) => {
        item.style.setProperty("--i", String(index));
        item.style.setProperty("--n", String(items.length));
      });
    }

    grid.classList.add("sa-live");
    let frame = 0;
    const step = () => {
      frame = 0;
      const box = grid.getBoundingClientRect();
      const below = box.top > window.innerHeight;
      let moving = false;
      for (const card of cards) {
        const own = card.el.getBoundingClientRect();
        if (below) card.arrived = false;
        const target = card.arrived ? 1 : arrival(own.top, window.innerHeight, columnLag(own.left, box.left, box.width) * LAG, SPAN);
        card.now = easeToward(card.now, target, CATCH_UP);
        if (card.now >= 0.999) card.arrived = true;
        else moving = true;
        card.el.style.setProperty("--g", card.now.toFixed(4));
      }
      // keep easing until every card has caught up with the scroll
      if (moving) frame = requestAnimationFrame(step);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    // where the cards start: already in place if the page opened below them
    for (const card of cards) {
      const own = card.el.getBoundingClientRect();
      card.now = arrival(own.top, window.innerHeight, 0, SPAN);
      card.el.style.setProperty("--g", card.now.toFixed(4));
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      grid.classList.remove("sa-live");
    };
  }, []);

  return (
    <Element className={className} ref={root as never}>
      {children}
    </Element>
  );
}
