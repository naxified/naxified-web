"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { stickyProgress, trackPosition } from "@/lib/scrollProgress";

// The e-commerce store build as one pinned stretch of scroll (asked by the client): on a laptop the block pins and the
// scroll walks sideways through the four stages. It writes how far it has come (--p, 0 to 1), where the track is (--x,
// 0 to 3, resting on each stage) and the stage in front (data-stage); the CSS slides the track and plays each stage. Below 1024px, and with reduced motion,
// nothing pins and the block stands complete.
export function StoreScroll({ stages, children }: { stages: number; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const run = root.current;
    const pin = run?.firstElementChild as HTMLElement | null;
    if (!run || !pin || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wide = window.matchMedia("(min-width: 1024px)");

    let frame = 0;
    const measure = () => {
      frame = 0;
      run.classList.toggle("live", wide.matches);
      if (!wide.matches) return;
      const box = run.getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(pin).top) || 0;
      const progress = stickyProgress(box.top, stickyTop, box.height - pin.offsetHeight);
      const position = trackPosition(progress, stages);
      run.style.setProperty("--p", progress.toFixed(4));
      run.style.setProperty("--x", position.toFixed(4));
      run.dataset.stage = String(Math.round(position));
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
      run.classList.remove("live");
    };
  }, [stages]);

  return (
    <div className="sf-run" data-stage={stages - 1} ref={root}>
      <div className="sf-pin">{children}</div>
    </div>
  );
}
