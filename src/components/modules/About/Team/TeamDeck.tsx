"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { dealProgress, dealt, deckPose, lerp } from "@/lib/scrollProgress";

// The team dealt from a deck into its two columns (asked by the client): the whole team starts as a squared-up
// deck of cards over the columns, the deck stays in view as the page scrolls, and the top card leaves it one
// after another to settle into its place, until every member stands in place together. Each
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
      // the deck: centred across the columns, held near the middle of the screen while the grid scrolls by, but
      // never above the grid's top or below its bottom
      const deckX = box.width / 2;
      const deckY = Math.min(Math.max(vh * 0.5 - box.top, height / 2 + 20), box.height - height / 2);
      cards.forEach((card, i) => {
        const t = dealt(progress, i, cards.length);
        const depth = i - progress * cards.length;
        const deck = deckPose(depth);
        const fromX = deckX - (card.offsetLeft + card.offsetWidth / 2);
        const fromY = deckY + deck.y - (card.offsetTop + card.offsetHeight / 2);
        card.style.transform = `translate(${lerp(fromX, 0, t).toFixed(1)}px, ${lerp(fromY, 0, t).toFixed(1)}px) scale(${lerp(deck.scale, 1, t).toFixed(4)})`;
        card.style.opacity = t > 0 ? "1" : String(deck.opacity);
        // the top of the deck in front; a card on its way above the deck; settled cards under it
        card.style.zIndex = String(t >= 1 ? 1 : t > 0 ? 30 : 20 - i);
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
        card.style.removeProperty("opacity");
      }
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
