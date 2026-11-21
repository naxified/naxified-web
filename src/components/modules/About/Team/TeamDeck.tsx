"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { dealPose, deckPosition, pinProgress } from "@/lib/scrollProgress";

// The team as a deck of cards (asked by the client, like a hand of cards being dealt): the stretch pins, and as
// the page scrolls each portrait flies in and lands on the pile, a little turned, pushing the ones under it
// back. Each frame writes every card's pose; the counter shows whose card is on top. Without JavaScript, or
// with reduced motion, the portraits stand in their two columns.
export function TeamDeck({ count, names, children }: { count: number; names: string[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const deck = root.current;
    const cards = deck ? [...deck.querySelectorAll<HTMLElement>(".m")].sort((a, b) => Number(a.dataset.n) - Number(b.dataset.n)) : [];
    const number = deck?.querySelector<HTMLElement>(".xt-ct b");
    const name = deck?.querySelector<HTMLElement>(".xt-ct span");
    if (!deck || cards.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    deck.classList.add("live");
    // each card lands on top of the ones dealt before it, whichever column it sits in without the deck
    cards.forEach((card, i) => {
      card.style.zIndex = String(i + 1);
    });
    let frame = 0;
    let top = -1;
    const measure = () => {
      frame = 0;
      const box = deck.getBoundingClientRect();
      const position = deckPosition(pinProgress(box.top, box.height, window.innerHeight), cards.length);
      cards.forEach((card, i) => {
        const pose = dealPose(position, i, window.innerHeight);
        card.style.transform = `translate(${pose.x.toFixed(1)}px, ${pose.y.toFixed(1)}px) rotate(${pose.rotate.toFixed(2)}deg) scale(${pose.scale.toFixed(4)})`;
        card.style.setProperty("--dim", pose.dim.toFixed(3));
        card.style.visibility = pose.shown ? "visible" : "hidden";
      });
      const onTop = Math.min(cards.length, Math.max(1, Math.round(position)));
      if (onTop !== top) {
        top = onTop;
        if (number) number.textContent = String(onTop).padStart(2, "0");
        if (name) name.textContent = names[onTop - 1] ?? "";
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
      deck.classList.remove("live");
      for (const card of cards) {
        card.style.removeProperty("transform");
        card.style.removeProperty("visibility");
        card.style.removeProperty("--dim");
        card.style.removeProperty("z-index");
      }
    };
  }, [names]);

  return (
    <div className="xt-dk" ref={root}>
      <div className="xt-pin">
        {children}
        <div className="xt-ct" aria-hidden="true">
          <b>01</b>
          <small>/{String(count).padStart(2, "0")}</small>
          <span>{names[0]}</span>
        </div>
      </div>
    </div>
  );
}
