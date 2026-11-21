"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { pinProgress, stackPose, stackPosition } from "@/lib/scrollProgress";

// The team as a stack of cards (asked by the client, after a sketch): the stretch pins with the whole team
// stacked, each card cascading back and to the right of the one in front, and as the page scrolls the front
// card slides away, one after another, bringing the next to the front. Each frame writes every card's pose;
// the counter shows whose card is in front. Without JavaScript, or with reduced motion, the portraits stand
// in their two columns.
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
    // the first card in front, the rest behind it in order, whichever column each sits in without the stack
    cards.forEach((card, i) => {
      card.style.zIndex = String(cards.length - i);
    });
    let frame = 0;
    let top = -1;
    const measure = () => {
      frame = 0;
      const box = deck.getBoundingClientRect();
      const position = stackPosition(pinProgress(box.top, box.height, window.innerHeight), cards.length);
      const spread = window.innerWidth <= 640 ? 0.45 : 1;
      cards.forEach((card, i) => {
        const pose = stackPose(position, i, spread);
        card.style.transform = `translate(${pose.x.toFixed(1)}px, ${pose.y.toFixed(1)}px) rotate(${pose.rotate.toFixed(2)}deg) scale(${pose.scale.toFixed(4)})`;
        card.style.setProperty("--dim", pose.dim.toFixed(3));
        card.style.opacity = pose.opacity.toFixed(3);
        // out of sight but still in the list for screen readers
        card.style.pointerEvents = pose.opacity > 0.5 ? "" : "none";
      });
      const onTop = Math.min(cards.length, Math.floor(position + 0.5) + 1);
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
        card.style.removeProperty("pointer-events");
        card.style.removeProperty("opacity");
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
