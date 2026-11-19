"use client";

import { useEffect, useRef, type ReactNode } from "react";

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
      const travel = Math.max(1, root.offsetHeight - stage.offsetHeight);
      const progress = Math.min(1, Math.max(0, -root.getBoundingClientRect().top / travel));
      // A short hold at both ends, so the first and the last project sit still for a moment.
      const p = Math.min(1, Math.max(0, progress * 1.12 - 0.06)) * (cards.length - 1);
      root.style.setProperty("--p", p.toFixed(4));
      cards.forEach((card, i) => card.style.setProperty("--io", Math.max(0, 1 - Math.abs(p - i) * 1.5).toFixed(3)));
      const box = stage.getBoundingClientRect();
      texts.forEach((text) => {
        const r = text.getBoundingClientRect();
        const y = (r.top + r.height / 2 - box.top) / box.height;
        let o = 1;
        if (y < 0.2) o = 0.12 + Math.max(0, (y - 0.04) / 0.16) * 0.88;
        else if (y > 0.6) o = 1 - Math.min(1, (y - 0.6) / 0.16) * 0.84;
        text.style.setProperty("--o", Math.max(0.12, Math.min(1, o)).toFixed(3));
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
