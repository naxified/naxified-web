"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { nearness, sweepPoint } from "@/lib/glow";

// How far past a cell's edge the light still reaches its icon (px), and how long the first pass takes (ms).
const REACH = 220;
const SWEEP_MS = 2200;

// A dark grid whose lines and cells catch a light (asked by the client, after Aceternity's glowing grid and card
// spotlight): when the grid comes into view a light passes across it once. It no longer follows the mouse (the
// client asked for that to go). The grid lines glow near the light, the cell under it brightens and its icon lights up. Each cell gets
// the light's position in its own coordinates (--x / --y) and how close it is (--n, 0..1); the CSS draws the rest.
// The list itself stays server-rendered; nothing moves with reduced motion.
export function CellLight({ className, children }: { className: string; children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const grid = list.current;
    if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cells = [...grid.children] as HTMLElement[];

    // the light at (x, y) in the grid's coordinates
    const shine = (x: number, y: number) => {
      const box = grid.getBoundingClientRect();
      for (const cell of cells) {
        const own = cell.getBoundingClientRect();
        const left = own.left - box.left;
        const top = own.top - box.top;
        cell.style.setProperty("--x", `${(x - left).toFixed(1)}px`);
        cell.style.setProperty("--y", `${(y - top).toFixed(1)}px`);
        cell.style.setProperty("--n", nearness(x, y, { left, top, width: own.width, height: own.height }, REACH).toFixed(3));
      }
    };

    // the one pass
    let sweepFrame = 0;
    const sweep = () => {
      grid.classList.add("lit");
      let start = 0;
      const step = (now: number) => {
        start ||= now;
        const t = (now - start) / SWEEP_MS;
        const { x, y } = sweepPoint(t, grid.clientWidth, grid.clientHeight);
        shine(x, y);
        if (t < 1) sweepFrame = requestAnimationFrame(step);
        else {
          sweepFrame = 0;
          grid.classList.remove("lit");
        }
      };
      sweepFrame = requestAnimationFrame(step);
    };

    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        seen.disconnect();
        sweep();
      },
      { threshold: 0.45 },
    );
    seen.observe(grid);

    const stopSweep = () => {
      cancelAnimationFrame(sweepFrame);
      sweepFrame = 0;
    };
    return () => {
      seen.disconnect();
      stopSweep();
    };
  }, []);

  return (
    <ul className={className} ref={list}>
      {children}
    </ul>
  );
}
