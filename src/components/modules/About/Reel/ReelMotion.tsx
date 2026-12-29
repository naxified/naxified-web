"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { pinProgress, reelProgress, reelProgressFor } from "@/lib/scrollProgress";
import { onScrollFrame } from "@/lib/scrollFrame";
import { unlessMedia } from "@/lib/unlessMedia";

// The reel's motion: pins the stretch and, as the page scrolls, shows the projects one at a time: each screen
// slides in from the right, scrolls through its homepage while it is in front and slides away to the left as the
// next comes in, and the category and the project's name follow it. Each frame writes the screens' offsets and
// marks the one in front (.on). Not on a phone or with reduced motion, where the list simply shows.
export function ReelMotion({ count, children }: { count: number; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reel = root.current;
    const cards = reel ? [...reel.querySelectorAll<HTMLElement>(".xp-c")] : [];
    const numbers = reel ? [...reel.querySelectorAll<HTMLElement>(".xp-n b")] : [];
    const captions = reel ? [...reel.querySelectorAll<HTMLElement>(".xp-cp > div")] : [];
    if (!reel || cards.length === 0) return;
    return unlessMedia("(prefers-reduced-motion: reduce), (max-width: 640px)", () => {
      reel.classList.add("live");
      let frame = 0;
      let front = -1;
      const measure = () => {
        frame = 0;
        const box = reel.getBoundingClientRect();
        const { enter, position } = reelProgress(pinProgress(box.top, box.height, window.innerHeight), count);
        // one project at a time: the one in front sits in place, the next waits to the right and the one before has
        // slid away to the left, both faded out; the first slides in from the right as the stretch pins
        const step = (cards[0]?.offsetWidth ?? 0) * 0.45;
        const arrive = (1 - enter) * window.innerWidth * 0.5;
        cards.forEach((card, i) => {
          const d = i - position;
          card.style.transform = `translateX(${(arrive + d * step).toFixed(1)}px) scale(${(1 - Math.min(1, Math.abs(d)) * 0.06).toFixed(4)})`;
          card.style.opacity = (Math.max(0, 1 - Math.abs(d) * 1.8) * (0.2 + 0.8 * enter)).toFixed(3);
          // only the one in front takes clicks; the rest stay in the list for screen readers
          card.style.pointerEvents = Math.abs(d) < 0.5 ? "" : "none";
          // the page inside scrolls down while its screen is in front
          card.style.setProperty("--scroll", Math.min(1, Math.max(0, 0.5 - d * 0.5)).toFixed(4));
        });
        const now = Math.round(position);
        if (now !== front) {
          front = now;
          for (const list of [numbers, captions, cards]) list.forEach((el, i) => el.classList.toggle("on", i === now));
        }
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(measure);
      };
      // the screens share one place, so a link reached with Tab may not be the one in front: the page goes to its turn
      const onFocus = (event: FocusEvent) => {
        const index = cards.findIndex((card) => card.contains(event.target as Node));
        if (index < 0 || !(event.target as Element).matches(":focus-visible")) return;
        const box = reel.getBoundingClientRect();
        window.scrollTo(0, window.scrollY + box.top + reelProgressFor(index, count) * (box.height - window.innerHeight));
      };
      measure();
      reel.addEventListener("focusin", onFocus);
      const offScroll = onScrollFrame(measure);
      window.addEventListener("resize", schedule);
      return () => {
        offScroll();
        reel.removeEventListener("focusin", onFocus);
        window.removeEventListener("resize", schedule);
        cancelAnimationFrame(frame);
        reel.classList.remove("live");
        for (const card of cards) {
          card.style.removeProperty("transform");
          card.style.removeProperty("pointer-events");
          card.style.removeProperty("--scroll");
          card.style.removeProperty("opacity");
        }
        for (const list of [numbers, captions, cards]) list.forEach((el) => el.classList.remove("on"));
      };
    });
  }, [count]);

  return (
    <div className="xp-rl" ref={root}>
      <div className="xp-pin">{children}</div>
    </div>
  );
}
