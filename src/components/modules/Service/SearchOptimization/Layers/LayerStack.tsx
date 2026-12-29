"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { layerProgressFor, layerStack, stickyProgress } from "@/lib/scrollProgress";
import { glide, onScrollFrame } from "@/lib/scrollFrame";

// The SEO & AEO layer stack built with the scroll (asked by the client): on a laptop or larger the stack pins while
// the page scrolls and the layers are laid from the base up, each one landing on the one before; beside the stack,
// the open layer's details, and once all three stand the two results on top light up. It only marks the
// server-rendered markup: the run gets "live" (and how far through the open layer the page is, --tp) and "built" once
// the stack is, each laid layer "laid" and the open one "on"; layers that land or lift together go one after another
// (--g1, --g2… on the run). The tabs show the open layer, and a click on one scrolls to that layer's place. Below
// 1024px, and with reduced motion, the layers stand as drawn and the tabs are not shown. `anchors` are ids a link can
// name (the header's Services menu: #layer-content), one per layer from the base up; each marks its layer's place in
// the pinned scroll by CSS alone (.ly-at, --at), so a link from another page lands there.
export function LayerStack({ anchors, children }: { anchors: string[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const run = root.current;
    const pin = run?.firstElementChild as HTMLElement | null;
    if (!run || !pin || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const layers = [...run.querySelectorAll<HTMLElement>(".ly-l[data-l]")].sort((a, b) => Number(a.dataset.l) - Number(b.dataset.l));
    const tabs = [...run.querySelectorAll<HTMLButtonElement>(".ly-tabs button[data-l]")];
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
      tabs.forEach((tab, k) => {
        tab.setAttribute("aria-pressed", String(k === next.open));
        tab.toggleAttribute("data-done", k < next.open);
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
    // a click on a tab scrolls to the middle of that layer's stretch, where it has landed and is open
    const onTab = (event: MouseEvent) => {
      const tab = (event.target as Element).closest<HTMLButtonElement>(".ly-tabs button[data-l]");
      if (!tab || !wide.matches) return;
      const box = run.getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(pin).top) || 0;
      const travel = box.height - pin.offsetHeight;
      window.scrollTo({ top: window.scrollY + box.top - stickyTop + layerProgressFor(Number(tab.dataset.l), count) * travel, behavior: glide() });
    };

    measure();
    run.addEventListener("click", onTab);
    const offScroll = onScrollFrame(measure);
    window.addEventListener("resize", schedule);
    return () => {
      run.removeEventListener("click", onTab);
      offScroll();
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      run.classList.remove("live", "built");
      layers.forEach((layer) => layer.classList.remove("laid", "on"));
    };
  }, []);

  return (
    <div className="ly-run" ref={root}>
      {children}
      {anchors.map((id, index) => (
        <span className="ly-at" id={id} key={id} style={{ "--at": layerProgressFor(index, anchors.length) } as CSSProperties} />
      ))}
    </div>
  );
}
