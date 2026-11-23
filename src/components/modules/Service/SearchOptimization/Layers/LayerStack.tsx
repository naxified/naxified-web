"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { layerStack, stickyProgress } from "@/lib/scrollProgress";

// The SEO & AEO layer stack built with the scroll (asked by the client): on a laptop or larger the stack pins while
// the page scrolls and the layers are laid from the base up, each one landing on the one before; beside the stack,
// the open layer's details, and once all three stand the two results on top light up. It only marks the
// server-rendered markup: the run gets "live" (and how far through the open layer the page is, --tp) and "built" once
// the stack is, each laid layer "laid" and the open one "on"; layers that land or lift together go one after another
// (--g1, --g2… on the run). Below 1024px, and with reduced motion, the layers stand as drawn.
export function LayerStack({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const run = root.current;
    const pin = run?.firstElementChild as HTMLElement | null;
    if (!run || !pin || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const layers = [...run.querySelectorAll<HTMLElement>(".ly-l[data-l]")].sort((a, b) => Number(a.dataset.l) - Number(b.dataset.l));
    const count = layers.length;
    if (count < 2) return;

    let laid = 0;
    const show = (next: { laid: number; open: number; built: boolean }) => {
      if (next.laid !== laid) {
        const from = Math.min(laid, next.laid);
        const to = Math.max(laid, next.laid);
        // landing, the lowest goes first; lifting, the highest
        for (let k = from; k < to; k++) {
          const order = next.laid > laid ? k - from : to - 1 - k;
          run.style.setProperty(`--g${k + 1}`, `${(order * 0.22).toFixed(2)}s`);
        }
        laid = next.laid;
      }
      layers.forEach((layer, k) => {
        layer.classList.toggle("laid", k < next.laid);
        layer.classList.toggle("on", k === next.open);
      });
      run.classList.toggle("built", next.built);
    };

    let frame = 0;
    const measure = () => {
      frame = 0;
      run.classList.toggle("live", wide.matches);
      if (!wide.matches) {
        show({ laid: 0, open: -1, built: false });
        return;
      }
      const box = run.getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(pin).top) || 0;
      const state = layerStack(stickyProgress(box.top, stickyTop, box.height - pin.offsetHeight), count);
      run.style.setProperty("--tp", state.within.toFixed(4));
      show(state);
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
      run.classList.remove("live", "built");
      layers.forEach((layer) => layer.classList.remove("laid", "on"));
    };
  }, []);

  return (
    <div className="ly-run" ref={root}>
      {children}
    </div>
  );
}
