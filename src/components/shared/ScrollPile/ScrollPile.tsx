"use client";

import { useEffect, useRef } from "react";
import { oneWayStack, pileOffset, stackAmount } from "@/lib/scrollProgress";

type ScrollPileProps = {
  // The lists inside this component's section whose items pile up, and the items themselves.
  list: string;
  item: string;
  // Which item stays in front, the others piling onto it (default the first).
  anchor?: "first" | "last";
  // How far each card behind the front one shows past it, in px (default 18px lower).
  peek?: { x: number; y: number };
};

// Lists whose items arrive as one pile and spread into place as the page scrolls them up (asked by the client,
// like the video reviews). Each list gets --s (1 one pile, 0 laid out); each item the way to the front one
// (--dx, --dy), its place in the pile (--sc, --dim, --hide) and its stacking order. The CSS mixes them by --s. Once
// a list has opened it stays open while the visitor scrolls back up. Reduced motion: always laid out.
export function ScrollPile({ list, item, anchor = "first", peek }: ScrollPileProps) {
  const peekX = peek?.x ?? 0;
  const peekY = peek?.y ?? 18;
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
        const front = anchor === "last" ? items[items.length - 1] : items[0];
        const homeLeft = front?.offsetLeft ?? 0;
        const homeTop = front?.offsetTop ?? 0;
        items.forEach((el, i) => {
          const depth = anchor === "last" ? items.length - 1 - i : i;
          const pile = pileOffset(depth);
          const steps = Math.min(depth, 4);
          // onto the front card, then a little further along for each card behind it, so their edges show
          el.style.setProperty("--dx", `${homeLeft - el.offsetLeft + peekX * steps}px`);
          el.style.setProperty("--dy", `${homeTop - el.offsetTop + peekY * steps}px`);
          el.style.setProperty("--sc", String(pile.scale));
          el.style.setProperty("--dim", String(pile.dim));
          el.style.setProperty("--hide", pile.hidden ? "1" : "0");
          el.style.zIndex = String(items.length - depth);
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
  }, [list, item, anchor, peekX, peekY]);

  return <span ref={marker} hidden />;
}
