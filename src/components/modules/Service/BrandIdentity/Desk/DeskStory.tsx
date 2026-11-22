"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { deskPosition, deskStep, deskStroke, storyProgress } from "@/lib/scrollProgress";

// How far ahead of pinning the story starts, as a share of the viewport, and how many parts it draws.
const LEAD = 0.15;
const STEPS = 8;

type Drawn = { el: SVGGeometryElement | HTMLElement; step: number; from: number; to: number; pen: boolean };

// The Brand Identity design desk as one pinned stretch of scroll (asked by the client). Each frame it works out how
// far the story has come and writes, on everything the pad draws (data-k="step:from:to"), how far that drawing has
// come (--u, 0 to 1); the CSS turns that into a stroke being drawn or a piece arriving. The pen's tip follows
// whichever stroke is being drawn (data-pen) and rests at the side otherwise. The part being drawn is marked in the
// list (.cur, with its own progress as --u), and at the end the construction fades (--end) and the logo lifts
// (--hl). Without JavaScript, or with reduced motion, none of this runs and the pad shows the finished sheet.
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

    story.classList.add("live");
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = story.getBoundingClientRect();
      const position = deskPosition(storyProgress(box.top, box.height, window.innerHeight, LEAD), STEPS);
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
      story.classList.remove("live");
    };
  }, []);

  return (
    <div className="k3-desk" ref={root}>
      <div className="dk-pin">{children}</div>
    </div>
  );
}
