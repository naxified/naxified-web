"use client";

import { useEffect, useRef } from "react";
import { oneWayStack, pileOffset, stackAmount } from "@/lib/scrollProgress";
import { onScrollFrame } from "@/lib/scrollFrame";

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

    // Where each card sits in its pile depends only on the layout, so it is worked out on load and on resize, never
    // while scrolling: writing five properties to every card on every scrolled frame (and reading each card's
    // offsets between the writes) restyled the whole list each frame.
    const layout = () => {
      for (const entry of lists) {
        const items = [...entry.el.querySelectorAll<HTMLElement>(item)];
        const front = anchor === "last" ? items[items.length - 1] : items[0];
        const homeLeft = front?.offsetLeft ?? 0;
        const homeTop = front?.offsetTop ?? 0;
        const places = items.map((el) => ({ left: el.offsetLeft, top: el.offsetTop }));
        items.forEach((el, i) => {
          const depth = anchor === "last" ? items.length - 1 - i : i;
          const pile = pileOffset(depth);
          const steps = Math.min(depth, 4);
          const place = places[i]!;
          // onto the front card, then a little further along for each card behind it, so their edges show
          el.style.setProperty("--dx", `${homeLeft - place.left + peekX * steps}px`);
          el.style.setProperty("--dy", `${homeTop - place.top + peekY * steps}px`);
          el.style.setProperty("--sc", String(pile.scale));
          el.style.setProperty("--dim", String(pile.dim));
          el.style.setProperty("--hide", pile.hidden ? "1" : "0");
          el.style.zIndex = String(items.length - depth);
        });
      }
    };
    // reads where each list is, then hands back the writes (onScrollFrame makes them once every section has read)
    const read = () => {
      const amounts = lists.map((entry) => {
        const top = entry.el.getBoundingClientRect().top;
        const stack = oneWayStack(reduce ? 0 : stackAmount(top, window.innerHeight), entry.opened, top, window.innerHeight);
        entry.opened = stack.opened;
        return stack.amount;
      });
      return () => lists.forEach((entry, i) => entry.el.style.setProperty("--s", amounts[i]!.toFixed(4)));
    };
    const measure = () => {
      frame = 0;
      read()();
    };
    const schedule = () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          layout();
          measure();
        });
    };

    layout();
    measure();
    const offScroll = onScrollFrame(read);
    window.addEventListener("resize", schedule);
    // a list that changes size (fonts, images arriving) lays its pile out again
    const sized = new ResizeObserver(schedule);
    for (const entry of lists) sized.observe(entry.el);
    return () => {
      sized.disconnect();
      offScroll();
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [list, item, anchor, peekX, peekY]);

  return <span ref={marker} hidden />;
}
