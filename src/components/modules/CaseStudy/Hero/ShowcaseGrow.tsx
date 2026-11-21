"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { growScale, stickyProgress } from "@/lib/scrollProgress";

// The screen's size when it first sticks, as a share of the column.
const FROM = 0.6;

// The showcase grows as the page scrolls (asked by the client): the framed site sticks under the header small,
// grows to the full column over the next stretch of scroll (the run below it, 60vh in CSS), then the page
// scrolls on. Each frame writes the scale as --g; the CSS scales from the top centre. Without JavaScript, or
// with reduced motion, it simply shows at full size.
export function ShowcaseGrow({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grow = root.current;
    const pin = grow?.querySelector<HTMLElement>(".cs-pin");
    const run = grow?.querySelector<HTMLElement>(".cs-run");
    if (!grow || !pin || !run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    grow.classList.add("live");
    let frame = 0;
    const measure = () => {
      frame = 0;
      const stickyTop = Number.parseFloat(getComputedStyle(pin).top) || 0;
      const progress = stickyProgress(grow.getBoundingClientRect().top, stickyTop, run.offsetHeight);
      grow.style.setProperty("--g", growScale(progress, FROM).toFixed(4));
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
      grow.classList.remove("live");
    };
  }, []);

  return (
    <div className="cs-grow" ref={root}>
      <div className="cs-pin">{children}</div>
      <div className="cs-run" aria-hidden="true" />
    </div>
  );
}
