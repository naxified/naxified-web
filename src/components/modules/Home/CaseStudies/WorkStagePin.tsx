"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { bandOpacity, holdEase, pinProgress, screenOpacity, stagePosition } from "@/lib/scrollProgress";

type WorkStagePinProps = { children: ReactNode };

// The scroll part of the Selected Work stage. The pin is tall and the stage inside it sticky, so the
// stage holds still while the page scrolls through it. Progress through the pin becomes --p (0 at the first
// project, n-1 at the last): the CSS rolls the project list up and swings the screens round their wheel.
// Each screen fades in near its turn (--io), and the text is bright in the middle band of the stage and
// fades above and below it (--o). Styles are written straight to the elements, once per frame, so a scroll
// never re-renders React.
export function WorkStagePin({ children }: WorkStagePinProps) {
  const pin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = pin.current;
    const stage = root?.querySelector<HTMLElement>(".nw-stage");
    if (!root || !stage) return;
    const cards = [...root.querySelectorAll<HTMLElement>(".nw-card")];
    const texts = [...root.querySelectorAll<HTMLElement>(".nw-fx")];
    if (!cards.length) return;
    let frame = 0;

    const measure = () => {
      frame = 0;
      // rests on each project and moves on in the middle of its turn, so text and screen arrive together
      const p = holdEase(stagePosition(pinProgress(root.getBoundingClientRect().top, root.offsetHeight, stage.offsetHeight), cards.length));
      root.style.setProperty("--p", p.toFixed(4));
      cards.forEach((card, i) => card.style.setProperty("--io", screenOpacity(p, i).toFixed(3)));
      const box = stage.getBoundingClientRect();
      texts.forEach((text) => {
        const r = text.getBoundingClientRect();
        text.style.setProperty("--o", bandOpacity((r.top + r.height / 2 - box.top) / box.height).toFixed(3));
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
    };
  }, []);

  return (
    <div className="nw-pin" ref={pin}>
      {children}
    </div>
  );
}
