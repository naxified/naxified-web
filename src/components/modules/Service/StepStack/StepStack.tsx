"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { coverAmount } from "@/lib/scrollProgress";

// The process steps as a stack of cards (asked by the client in place of the artboard's four columns): on a laptop
// each step card pins near the top of the screen and the next one slides up over it. Each card gets how far the next
// one has covered it (--cover, 0 to 1), which the CSS turns into the card behind settling back, a little smaller and
// dimmer; and "in" once it has reached its place, which brings in its files and stamps its approval. The cards stay
// server-rendered; below 1024px, and with reduced motion, they stand one under another, all stamped.
export function StepStack({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = root.current;
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...box.querySelectorAll<HTMLElement>(".cs > .cd")];
    box.classList.add("live");

    let frame = 0;
    const measure = () => {
      frame = 0;
      const tops = cards.map((card) => card.getBoundingClientRect());
      cards.forEach((card, index) => {
        const own = tops[index];
        const next = tops[index + 1];
        if (!own) return;
        card.style.setProperty("--cover", next ? coverAmount(own.top, own.height, next.top).toFixed(4) : "0");
        // in place once it has risen past the lower third of the screen; it stays stamped after that
        if (own.top < window.innerHeight * 0.62) card.classList.add("in");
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
      box.classList.remove("live");
    };
  }, []);

  return (
    <div className={className} ref={root}>
      {children}
    </div>
  );
}
