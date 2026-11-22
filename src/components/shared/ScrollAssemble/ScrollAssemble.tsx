"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { arrival, columnLag } from "@/lib/scrollProgress";

type Tag = "div" | "ol" | "ul";

// A grid whose cards gather into place as they scroll in (asked by the client). Each direct child gets how far it
// has arrived as --g (0 to 1, from its own place in the viewport, the cards further right a little later); every
// element inside marked data-seq numbers its own children (--i, of --n) so they can come in one after another. The
// stylesheet says where each card comes from and what moves inside it; at --g = 1 everything stands exactly where
// the design puts it. The grid itself stays server-rendered; nothing moves with reduced motion.
export function ScrollAssemble({ as: Element = "div", className, children }: { as?: Tag; className: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const grid = root.current;
    if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...grid.children] as HTMLElement[];
    for (const list of grid.querySelectorAll<HTMLElement>("[data-seq]")) {
      const items = [...list.children] as HTMLElement[];
      items.forEach((item, index) => {
        item.style.setProperty("--i", String(index));
        item.style.setProperty("--n", String(items.length));
      });
    }

    grid.classList.add("sa-live");
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = grid.getBoundingClientRect();
      for (const card of cards) {
        const own = card.getBoundingClientRect();
        const g = arrival(own.top, window.innerHeight, columnLag(own.left, box.left, box.width));
        card.style.setProperty("--g", g.toFixed(4));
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
      grid.classList.remove("sa-live");
    };
  }, []);

  return (
    <Element className={className} ref={root as never}>
      {children}
    </Element>
  );
}
