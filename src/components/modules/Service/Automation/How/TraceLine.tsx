"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { traceFill, traceReached } from "@/lib/automationMotion";
import { onScrollFrame } from "@/lib/scrollFrame";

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

    // each stop's place along the line: the middle of its marker (data-mark), or of the stop itself. They only
    // move with the layout, so they are measured on load and when the timeline changes size, not every frame.
    let places: number[] = [];
    const place = () => {
      const box = line.getBoundingClientRect();
      places = stops.map((stop) => {
        const own = (stop.querySelector("[data-mark]") ?? stop).getBoundingClientRect();
        return (own.top + own.height / 2 - box.top) / Math.max(1, box.height);
      });
    };
    // reads the scroll, then hands back the writes (onScrollFrame makes them once every section has read)
    const read = () => {
      const box = line.getBoundingClientRect();
      const fill = traceFill(box.top, box.height, window.innerHeight, READ_AT);
      const reached = traceReached(fill, places);
      return () => {
        line.style.setProperty("--p", fill.toFixed(4));
        stops.forEach((stop, index) => {
          if (reached[index]) stop.classList.add("in");
        });
      };
    };
    place();
    read()();
    const offScroll = onScrollFrame(read);
    const sized = new ResizeObserver(place);
    sized.observe(line);
    return () => {
      sized.disconnect();
      offScroll();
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
