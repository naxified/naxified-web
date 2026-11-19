"use client";

import { useEffect, useRef } from "react";
import { oneWayStack, pileOffset, stackAmount } from "@/lib/scrollProgress";

type ScrollPileProps = {
  // The lists inside this component's section whose items pile up, and the items themselves.
  list: string;
  item: string;
};

// Lists whose items arrive as one pile and spread into place as the page scrolls them up (asked by the client,
// like the video reviews). Each list gets --s (1 one pile, 0 laid out); each item the way up to the first one
// (--dy), its place in the pile (--sc, --dim, --hide) and its stacking order. The CSS mixes them by --s. Once
// a list has opened it stays open while the visitor scrolls back up. Reduced motion: always laid out.
export function ScrollPile({ list, item }: ScrollPileProps) {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = marker.current?.closest("section");
    if (!section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lists = [...section.querySelectorAll<HTMLElement>(list)].map((el) => ({ el, opened: false }));
    let frame = 0;

    const measure = () => {
      frame = 0;
      for (const entry of lists) {
        const top = entry.el.getBoundingClientRect().top;
        const stack = oneWayStack(reduce ? 0 : stackAmount(top, window.innerHeight), entry.opened, top, window.innerHeight);
        entry.opened = stack.opened;
        entry.el.style.setProperty("--s", stack.amount.toFixed(4));
        const items = [...entry.el.querySelectorAll<HTMLElement>(item)];
        const home = items[0]?.offsetTop ?? 0;
        items.forEach((el, k) => {
          const pile = pileOffset(k);
          // up to the first item, then a little lower for each card behind it, so their edges show below
          el.style.setProperty("--dy", `${home - el.offsetTop - pile.dy}px`);
          el.style.setProperty("--sc", String(pile.scale));
          el.style.setProperty("--dim", String(pile.dim));
          el.style.setProperty("--hide", pile.hidden ? "1" : "0");
          el.style.zIndex = String(items.length - k);
        });
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [list, item]);

  return <span ref={marker} hidden />;
}
