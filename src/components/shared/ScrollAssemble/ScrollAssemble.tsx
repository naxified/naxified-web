"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

type Tag = "div" | "ol" | "ul";

// A grid whose cards gather into place as they come into view (asked by the client). Each direct child gets how far
// it has arrived as --g (0 to 1); every element inside marked data-seq numbers its own children (--i, of --n) so they
// can come in one after another. The stylesheet says where each card comes from and what moves inside it; at --g = 1
// everything stands exactly where the design puts it. Since 15 Dec (client: too slow, and the scroll-driven cards
// felt heavy) a card plays its arrival once, on its own clock, as it comes into view: 0.9s, the cards that arrive
// together 80ms apart, on GSAP's ticker with the smooth scroll. Cards already on screen when the page opens stand in
// place. The grid itself stays server-rendered; nothing moves with reduced motion.
const DURATION = 0.9;
const STAGGER = 0.08;

export function ScrollAssemble({ as: Element = "div", className, children }: { as?: Tag; className: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const grid = root.current;
    if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const cards = [...grid.children] as HTMLElement[];
    for (const list of grid.querySelectorAll<HTMLElement>("[data-seq]")) {
      const items = [...list.children] as HTMLElement[];
      items.forEach((item, index) => {
        item.style.setProperty("--i", String(index));
        item.style.setProperty("--n", String(items.length));
      });
    }

    grid.classList.add("sa-live");
    const seen = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)
          .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left)
          .forEach((card, k) => {
            seen.unobserve(card);
            gsap.to(card, { "--g": 1, duration: DURATION, delay: k * STAGGER, ease: "power3.out" });
          });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const card of cards) {
      // what is already on screen when the page opens stands in place
      if (card.getBoundingClientRect().top < window.innerHeight * 0.9) {
        card.style.setProperty("--g", "1");
        continue;
      }
      card.style.setProperty("--g", "0");
      seen.observe(card);
    }
    return () => {
      seen.disconnect();
      gsap.killTweensOf(cards);
      grid.classList.remove("sa-live");
    };
  }, []);

  return (
    <Element className={className} ref={root as never}>
      {children}
    </Element>
  );
}
