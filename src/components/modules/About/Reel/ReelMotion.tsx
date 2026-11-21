"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { pinProgress, reelProgress } from "@/lib/scrollProgress";

// The reel's motion: pins the stretch and, as the page scrolls, slides the screens in from the right and then
// past one after another; each screen scrolls through its homepage while it is in front, the one in front is
// clear and the rest dimmed, and the big number and the project's name follow it. Each frame writes the screens'
// offsets and marks the one in front (.on). Not on a phone or with reduced motion, where the list simply shows.
export function ReelMotion({ count, children }: { count: number; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reel = root.current;
    const cards = reel ? [...reel.querySelectorAll<HTMLElement>(".xp-c")] : [];
    const numbers = reel ? [...reel.querySelectorAll<HTMLElement>(".xp-n b")] : [];
    const captions = reel ? [...reel.querySelectorAll<HTMLElement>(".xp-cp > div")] : [];
    if (!reel || cards.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 640px)").matches) return;

    reel.classList.add("live");
    let frame = 0;
    let front = -1;
    const measure = () => {
      frame = 0;
      const box = reel.getBoundingClientRect();
      const { enter, position } = reelProgress(pinProgress(box.top, box.height, window.innerHeight), count);
      const step = (cards[0]?.offsetWidth ?? 0) + 28;
      // the screens start beyond the right edge and come in, then the row runs left one step per project, the one
      // in front at the start of the track
      const offset = (1 - enter) * window.innerWidth * 0.6 - position * step;
      reel.style.setProperty("--enter", enter.toFixed(4));
      cards.forEach((card, i) => {
        const d = i - position;
        card.style.transform = `translateX(${(offset + i * step).toFixed(1)}px)`;
        card.style.setProperty("--dim", Math.min(1, Math.abs(d)).toFixed(3));
        // the one in front clear, those to come dimmed, those gone by fading out as they slide away
        card.style.opacity = (d < 0 ? Math.max(0, 1 + d * 1.4) : 1 - Math.min(1, d) * 0.45).toFixed(3);
        // the page inside scrolls while its screen is in front: from its top as it arrives to further down as it
        // leaves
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
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      reel.classList.remove("live");
      for (const card of cards) {
        card.style.removeProperty("transform");
        card.style.removeProperty("--dim");
        card.style.removeProperty("--scroll");
        card.style.removeProperty("opacity");
      }
      for (const list of [numbers, captions, cards]) list.forEach((el) => el.classList.remove("on"));
    };
  }, [count]);

  return (
    <div className="xp-rl" ref={root}>
      <div className="xp-pin">{children}</div>
    </div>
  );
}
