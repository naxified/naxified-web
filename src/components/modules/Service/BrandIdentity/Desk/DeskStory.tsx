"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { deskClock, deskStep, deskStroke } from "@/lib/scrollProgress";

// How many parts the desk draws, how long each takes, and how long the empty pad and the finished logo rest (ms).
const STEPS = 8;
const STEP_MS = 2600;
const HOLD_START = 700;
const HOLD_END = 5000;

type Drawn = { el: SVGGeometryElement | HTMLElement; step: number; from: number; to: number; pen: boolean };

// The Brand Identity design desk, playing on its own (asked by the client): once it is on screen the pen works
// through the eight parts, rests on the finished logo, clears the pad and starts again. It pauses while the desk is
// off screen. Each frame writes, on everything the pad draws (data-k="step:from:to"), how far that drawing has come
// (--u, 0 to 1); the CSS turns that into a stroke being drawn or a piece arriving. The pen's tip follows whichever
// stroke is being drawn (data-pen) and rests at the side otherwise. The part being drawn is marked in the list
// (.cur, with its own progress as --u), and at the end the construction fades (--end) and the logo lifts (--hl).
// Without JavaScript, or with reduced motion, none of this runs and the pad shows the finished sheet.
export function DeskStory({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const story = root.current;
    if (!story || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mat = story.querySelector<HTMLElement>(".dk-mat");
    const pen = story.querySelector<HTMLElement>(".dk-pen");
    const items = [...story.querySelectorAll<HTMLLIElement>(".dk-steps > li")];
    if (!mat || !pen) return;

    const drawn: Drawn[] = [...story.querySelectorAll<HTMLElement>("[data-k]")].map((el) => {
      const [step = 0, from = 0, to = 1] = (el.dataset.k ?? "").split(":").map(Number);
      return { el, step, from, to, pen: el.hasAttribute("data-pen") };
    });

    const draw = (position: number) => {
      const current = deskStep(position, STEPS);
      let tip: DOMPoint | null = null;
      for (const item of drawn) {
        const u = deskStroke(position, item.step, item.from, item.to);
        item.el.style.setProperty("--u", u.toFixed(4));
        if (item.pen && !tip && u > 0 && u < 1 && "getPointAtLength" in item.el) {
          const path = item.el as SVGGeometryElement;
          const matrix = path.getScreenCTM();
          if (matrix) tip = path.getPointAtLength(u * path.getTotalLength()).matrixTransform(matrix);
        }
      }
      items.forEach((item, index) => {
        item.classList.toggle("cur", index === current);
        item.classList.toggle("done", index < current);
        item.style.setProperty("--u", deskStroke(position, index, 0, 1).toFixed(4));
      });
      story.style.setProperty("--end", deskStroke(position, 7, 0, 0.4).toFixed(4));
      story.style.setProperty("--hl", deskStroke(position, 7, 0.3, 0.8).toFixed(4));

      const area = mat.getBoundingClientRect();
      pen.classList.toggle("on", Boolean(tip));
      if (tip) pen.style.transform = `translate(${(tip.x - area.left).toFixed(1)}px, ${(tip.y - area.top).toFixed(1)}px)`;
      else pen.style.removeProperty("transform");
    };

    story.classList.add("live");
    draw(0);

    // the clock only runs while the desk is on screen
    let elapsed = 0;
    let last = 0;
    let cycle = 0;
    let wipeUntil = 0;
    let frame = 0;
    const tick = (now: number) => {
      elapsed += last ? Math.min(100, now - last) : 0;
      last = now;
      const clock = deskClock(elapsed, STEPS, STEP_MS, HOLD_START, HOLD_END);
      // starting over: the pad clears with a short fade rather than at once
      if (clock.cycle !== cycle) wipeUntil = elapsed + 600;
      story.classList.toggle("wipe", elapsed < wipeUntil);
      cycle = clock.cycle;
      draw(clock.position);
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !frame) {
          last = 0;
          frame = requestAnimationFrame(tick);
        } else if (!entry?.isIntersecting && frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { threshold: 0.35 },
    );
    seen.observe(mat);

    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      story.classList.remove("live", "wipe");
    };
  }, []);

  return (
    <div className="k3-desk" ref={root}>
      <div className="dk-pin">{children}</div>
    </div>
  );
}
