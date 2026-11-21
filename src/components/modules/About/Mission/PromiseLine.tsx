"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { lineProgress, readProgress } from "@/lib/scrollProgress";

// The four promises on a line that fills as it is read (asked by the client): a light runs along the line as
// the page scrolls, and each promise lights up when it reaches its point. Without JavaScript, or with reduced
// motion, the line is full and every promise lit.
export function PromiseLine({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = root.current;
    const items = line ? [...line.querySelectorAll<HTMLElement>(".xm-pi")] : [];
    if (!line || items.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    line.classList.add("live");
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = line.getBoundingClientRect();
      const { fill, lit } = lineProgress(readProgress(box.top, box.height, window.innerHeight), items.length);
      line.style.setProperty("--fill", fill.toFixed(4));
      items.forEach((item, i) => item.classList.toggle("on", i < lit));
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
      line.classList.remove("live");
      items.forEach((item) => item.classList.remove("on"));
    };
  }, []);

  return (
    <div className="xm-pr" ref={root}>
      <span className="xm-tk" aria-hidden="true">
        <i />
      </span>
      {children}
    </div>
  );
}
