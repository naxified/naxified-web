"use client";

import { useEffect, useRef } from "react";

// Time from one call to the next, and the steps inside a call (ms).
const EVERY = 3400;
const IN = 800;
const RING = 700;
const OUT = 800;
// How long the diagram takes to draw itself after the groups land, before the first call.
const REVEAL = 2200;

// The diagram's "call" (asked by the client): one at a time, a light runs from one group along its curve into
// the hub, the hub rings once, and the light runs out to one tool, which lights up. Groups take turns and the
// tools change each time. It only starts once the group cards have landed (the story adds "landed"), runs only
// while the diagram is on screen, and never with reduced motion or on a phone (client, 19 Dec: no animation there).
export function EcoCall() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const eco = marker.current?.closest<HTMLElement>(".eco");
    if (!eco || window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 760px)").matches) return;
    const story = eco.closest(".sv-story");
    const flowsIn = [...eco.querySelectorAll<SVGPathElement>(".fl.in")];
    const flowsOut = [...eco.querySelectorAll<SVGPathElement>(".fl.out")];
    const cards = [...eco.querySelectorAll<HTMLElement>(".eco-gc")];
    const tools = [...eco.querySelectorAll<HTMLElement>(".eco-tools li")];
    const ring = eco.querySelector<HTMLElement>(".eco-ring");
    if (!flowsIn.length || !flowsOut.length || !tools.length) return;

    let visible = false;
    // when the diagram finished landing; the first call waits for it to draw itself (see the CSS reveal)
    let landedAt = 0;
    let timer = 0;
    let call = 0;
    const flow = (path: SVGPathElement | undefined, delay: number, duration: number) =>
      path?.animate(
        [
          { strokeDashoffset: 18, opacity: 1 },
          { strokeDashoffset: -100, opacity: 1 },
        ],
        { duration, delay, easing: "cubic-bezier(.45,0,.55,1)" },
      );
    const lit = getComputedStyle(eco).getPropertyValue("--eco-lit");
    const glow = (el: HTMLElement | undefined, delay: number) => {
      if (!el) return;
      const rest = getComputedStyle(el).boxShadow;
      el.animate(
        [
          { boxShadow: rest, translate: "0 0" },
          { boxShadow: lit, translate: "0 -3px", offset: 0.3 },
          { boxShadow: rest, translate: "0 0" },
        ],
        { duration: 1100, delay, easing: "ease-out" },
      );
    };

    const ring1 = () => {
      const landed = !story?.classList.contains("live") || eco.classList.contains("landed");
      if (!landed) landedAt = 0;
      else if (!landedAt) landedAt = performance.now();
      const ready = visible && landed && performance.now() - landedAt > REVEAL;
      if (ready) {
        const group = call % cards.length;
        // walk the tools in a spread order, so consecutive calls land in different rows
        const tool = (call * 7) % tools.length;
        const row = Math.floor(tool / 3);
        glow(cards[group], 0);
        flow(flowsIn[group], 0, IN);
        ring?.animate(
          [
            { transform: "scale(1)", opacity: 0.85 },
            { transform: "scale(1.55)", opacity: 0 },
          ],
          { duration: 900, delay: IN - 60, easing: "ease-out" },
        );
        flow(flowsOut[row], IN + RING - 300, OUT);
        glow(tools[tool], IN + RING - 300 + OUT - 120);
        call += 1;
      }
      timer = window.setTimeout(ring1, ready ? EVERY : 600);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
    });
    observer.observe(eco);
    timer = window.setTimeout(ring1, 600);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return <span ref={marker} hidden />;
}
