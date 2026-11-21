"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { litWord, readProgress } from "@/lib/scrollProgress";

// Lights the statement's words one after another as it is read down the screen (asked by the client): each
// word up to the one the scroll has reached gets .on. Without JavaScript, or with reduced motion, every word
// shows as it is.
export function ReadLight({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = root.current;
    const words = box ? [...box.querySelectorAll<HTMLElement>(".w")] : [];
    if (!box || !words.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    box.classList.add("live");
    let frame = 0;
    let lit = -1;
    const measure = () => {
      frame = 0;
      const rect = box.getBoundingClientRect();
      const progress = readProgress(rect.top, rect.height, window.innerHeight);
      const next = progress <= 0 ? -1 : litWord(progress, words.length);
      if (next === lit) return;
      lit = next;
      words.forEach((word, i) => word.classList.toggle("on", i <= lit));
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
      box.classList.remove("live");
      words.forEach((word) => word.classList.remove("on"));
    };
  }, []);

  return (
    <div className="xa-rd" ref={root}>
      {children}
    </div>
  );
}
