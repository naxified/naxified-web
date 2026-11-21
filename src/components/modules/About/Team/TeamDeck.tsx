"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { dealProgress, dealt, fanPose, lerp } from "@/lib/scrollProgress";

// The team dealt from a fan into its two columns (asked by the client, after a card collection): the whole team
// starts as a hand of cards fanned out over the columns, the fan stays in view as the page scrolls, and the cards
// leave it one after another to settle into their places, until every member stands in place together. Each
// frame writes every card's offset from its place. Without JavaScript, or with reduced motion, the columns
// simply show.
export function TeamDeck({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = root.current?.querySelector<HTMLElement>(".xt-r");
    // dealt in the team's order, whichever column each card sits in
    const cards = grid ? [...grid.querySelectorAll<HTMLElement>(".m")].sort((a, b) => Number(a.dataset.n) - Number(b.dataset.n)) : [];
    if (!grid || cards.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    grid.classList.add("live");
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = grid.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = dealProgress(box.top, box.height, vh);
      const height = cards[0]?.offsetHeight ?? 0;
      // the fan: centred across the columns, held near the middle of the screen while the grid scrolls by, but
      // never above the grid's top or below its bottom
      const fanX = box.width / 2;
      const fanY = Math.min(Math.max(vh * 0.5 - box.top, height / 2 + 20), box.height - height / 2);
      const spread = window.innerWidth <= 640 ? 0.35 : window.innerWidth <= 1023 ? 0.6 : 1;
      cards.forEach((card, i) => {
        const t = dealt(progress, i, cards.length);
        const fan = fanPose(i, cards.length, spread);
        const fromX = fanX + fan.x - (card.offsetLeft + card.offsetWidth / 2);
        const fromY = fanY + fan.y - (card.offsetTop + card.offsetHeight / 2);
        card.style.transform = `translate(${lerp(fromX, 0, t).toFixed(1)}px, ${lerp(fromY, 0, t).toFixed(1)}px) rotate(${lerp(fan.rotate, 0, t).toFixed(2)}deg)`;
        // the middle of the fan in front; a card on its way above the fan; settled cards under it
        card.style.zIndex = String(t >= 1 ? 1 : t > 0 ? 30 : 20 - Math.abs(i - (cards.length - 1) / 2) * 2);
      });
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
      grid.classList.remove("live");
      for (const card of cards) {
        card.style.removeProperty("transform");
        card.style.removeProperty("z-index");
      }
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
