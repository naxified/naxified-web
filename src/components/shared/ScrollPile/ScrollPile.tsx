"use client";

import { useEffect, useRef } from "react";

type ScrollPileProps = {
  // The lists inside this component's section whose items come in, and the items themselves.
  list: string;
  item: string;
  // Kept so the pages' markup did not have to change: the pile these used to spread out of is gone.
  anchor?: "first" | "last";
  peek?: { x: number; y: number };
};

// Lists whose items used to arrive as one pile and spread into place with the scroll. The client found that heavy
// and cheap-looking (15 Dec, "paltu"), so the list is now marked data-reveal-stagger and ScrollReveal pushes its
// items up 56px and fades them in one after another as they come into view, like every other list on the site
// (after musemind.com). Its effect runs before ScrollReveal's, which sits after the page in the root layout.
export function ScrollPile({ list, item }: ScrollPileProps) {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = marker.current?.closest("section");
    if (!section) return;
    for (const el of section.querySelectorAll<HTMLElement>(list)) {
      // only lists whose items are its own children can stagger; a deeper item selector reveals the items one by one
      const items = [...el.querySelectorAll<HTMLElement>(item)];
      if (items.every((one) => one.parentElement === el)) el.setAttribute("data-reveal-stagger", "");
      else items.forEach((one) => one.setAttribute("data-reveal", ""));
    }
  }, [list, item]);

  return <span ref={marker} hidden />;
}
