"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { onScrollFrame } from "@/lib/scrollFrame";
import { riseOffset } from "@/lib/scrollProgress";

// How far below its place each layer starts, as a share of the scene's width: the name comes up from behind the
// hills, and the hills themselves follow a little, so the two read as near and far.
const NAME = 0.17;
const HILLS = 0.035;

// The footer's landscape: raises the wordmark from behind the hills as the page's end scrolls in. The layers are in
// their final place at the bottom of the page, without JavaScript and with reduced motion.
export function HillsMotion({ children }: { children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scene.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const name = el.querySelector<HTMLElement>(".fname");
    const hills = el.querySelector<HTMLElement>(".fhill");
    if (!name || !hills) return;

    const stop = onScrollFrame(() => {
      const box = el.getBoundingClientRect();
      // still well below the screen: nothing to draw
      if (box.top > window.innerHeight + 200) return;
      const left = riseOffset(box.top, box.height, window.innerHeight);
      return () => {
        name.style.translate = `0 ${(left * NAME * box.width).toFixed(1)}px`;
        hills.style.translate = `0 ${(left * HILLS * box.width).toFixed(1)}px`;
      };
    });
    return () => {
      stop();
      name.style.removeProperty("translate");
      hills.style.removeProperty("translate");
    };
  }, []);

  return (
    <div className="fscene" ref={scene} aria-hidden="true">
      {children}
    </div>
  );
}
