"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { pinProgress, slidePose, slidePosition } from "@/lib/scrollProgress";

// The team as a pinned slider (asked by the client): the stretch pins, and as the page scrolls the row of
// portraits slides from right to left, the card in the middle full size and in colour, its neighbours smaller
// and faded. The counter and the bar show how far through the team the visitor is; clicking a card brings it
// to the middle. Without JavaScript, or with reduced motion, the row scrolls sideways on its own.
export function TeamSlider({ names, children }: { names: string[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const story = root.current;
    const track = story?.querySelector<HTMLElement>(".xs-tr");
    const cards = track ? [...track.querySelectorAll<HTMLElement>(".xs-c")] : [];
    const number = story?.querySelector<HTMLElement>(".xs-ct b");
    const name = story?.querySelector<HTMLElement>(".xs-ct span");
    if (!story || !track || cards.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    story.classList.add("live");
    let frame = 0;
    let shown = -1;
    const measure = () => {
      frame = 0;
      const box = story.getBoundingClientRect();
      const progress = pinProgress(box.top, box.height, window.innerHeight);
      const position = slidePosition(progress, cards.length);
      // one step: a card's width and the gap after it
      const step = (cards[0]?.offsetWidth ?? 0) * 0.86 + 24;
      story.style.setProperty("--p", (position / Math.max(1, cards.length - 1)).toFixed(4));
      cards.forEach((card, i) => {
        const offset = i - position;
        const pose = slidePose(offset);
        card.style.transform = `translateX(${(offset * step).toFixed(1)}px) scale(${pose.scale.toFixed(4)})`;
        card.style.setProperty("--f", pose.fade.toFixed(3));
        card.style.zIndex = String(pose.z);
      });
      const middle = Math.round(position);
      if (middle !== shown) {
        shown = middle;
        if (number) number.textContent = String(middle + 1).padStart(2, "0");
        if (name) name.textContent = names[middle] ?? "";
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    // a click on a card scrolls the page to the point where that card is in the middle
    const pick = (event: MouseEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>(".xs-c");
      const index = card ? cards.indexOf(card) : -1;
      if (index < 0) return;
      const travel = story.offsetHeight - window.innerHeight;
      const top = story.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + travel * 0.9 * (index / Math.max(1, cards.length - 1)), behavior: "smooth" });
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    track.addEventListener("click", pick);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      track.removeEventListener("click", pick);
      cancelAnimationFrame(frame);
      story.classList.remove("live");
      for (const card of cards) {
        card.style.removeProperty("transform");
        card.style.removeProperty("z-index");
        card.style.removeProperty("--f");
      }
    };
  }, [names]);

  return (
    <div className="xs" ref={root}>
      <div className="xs-pin">{children}</div>
    </div>
  );
}
