"use client";

import { useEffect, useRef } from "react";
import { countValue } from "@/lib/countUp";

// How long a count runs (ms).
const DURATION = 1600;

type CountUpProps = { value: number; from?: number };

// A number that counts up the first time it comes into view (asked by the client). The final value is in the
// HTML from the start, so search engines, screen readers and visitors without JavaScript or with reduced
// motion read the real figure; only the digits shown are animated, and they always land on the value.
export function CountUp({ value, from = 0 }: CountUpProps) {
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = el.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let frame = 0;
    const run = () => {
      const start = performance.now();
      const step = (now: number) => {
        const progress = (now - start) / DURATION;
        node.textContent = String(countValue(from, value, progress));
        frame = progress < 1 ? requestAnimationFrame(step) : 0;
      };
      frame = requestAnimationFrame(step);
    };
    // start from the beginning of the count only if it is not on screen yet, so nothing visible jumps back
    const box = node.getBoundingClientRect();
    if (box.top > window.innerHeight || box.bottom < 0) node.textContent = String(from);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = String(value);
    };
  }, [value, from]);

  return (
    <span ref={el} aria-hidden="true">
      {value}
    </span>
  );
}
