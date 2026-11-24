"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { traceFill, traceReached } from "@/lib/automationMotion";

// How far down the screen the line's tip rides (0 to 1).
const READ_AT = 0.62;

// The "How it works" timeline's moving part (asked by the client, after Aceternity's timeline and tracing beam): a
// line drawn down the steps with the scroll, its tip following a reading line on the screen. Each stop it reaches
// (a step's dot, an approval, the Live flag: everything marked data-stop) gets "in" and builds its part once; the
// line itself follows the scroll both ways. It writes --p (0 to 1) on the timeline for the CSS. It marks the
// timeline "js" first, so the CSS holds the parts back; with reduced motion, or without JavaScript, the line is
// drawn and every part stands complete.
export function TraceLine({ className, children }: { className: string; children: ReactNode }) {
  const root = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const line = root.current;
    if (!line || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stops = [...line.querySelectorAll<HTMLElement>("[data-stop]")];
    line.classList.add("js");

    let frame = 0;
    const draw = () => {
      frame = 0;
      const box = line.getBoundingClientRect();
      const fill = traceFill(box.top, box.height, window.innerHeight, READ_AT);
      // each stop's place along the line: the middle of its marker (data-mark), or of the stop itself
      const places = stops.map((stop) => {
        const own = (stop.querySelector("[data-mark]") ?? stop).getBoundingClientRect();
        return (own.top + own.height / 2 - box.top) / Math.max(1, box.height);
      });
      const reached = traceReached(fill, places);
      line.style.setProperty("--p", fill.toFixed(4));
      stops.forEach((stop, index) => {
        if (reached[index]) stop.classList.add("in");
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      line.classList.remove("js");
      line.style.removeProperty("--p");
      stops.forEach((stop) => stop.classList.remove("in"));
    };
  }, []);

  return (
    <ol className={className} ref={root}>
      {children}
    </ol>
  );
}
