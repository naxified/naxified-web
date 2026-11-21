"use client";

import { useEffect, useRef } from "react";

// How long each decision stays lit while the review plays itself (ms); the CSS progress line uses it too.
const STEP_MS = 3600;
// From the moment the stage is seen to the first lit decision: the boxes draw themselves in first (ms).
const DRAW_MS = 2200;
// After the visitor's pointer or focus leaves, how long before the review picks up again (ms).
const RESUME_MS = 1200;

// The design review plays itself (asked by the client): when the stage first comes into view the boxes draw
// themselves in, one after another, then the decisions light up in turn (01, 02, 03, again), each with a
// progress line on its card. The visitor's own hover or focus takes over at once and the review waits while
// they look. It only runs on screen, and not at all with reduced motion. It writes classes and data-on on the
// section; the CSS does the rest.
export function DecisionPlayer({ count }: { count: number }) {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = anchor.current?.closest<HTMLElement>(".gd");
    const stage = section?.querySelector<HTMLElement>(".gd-st");
    if (!section || !stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    section.classList.add("auto");
    section.style.setProperty("--gd-step", `${STEP_MS}ms`);
    let on = 0;
    let timer = 0;
    let visible = false;
    let held = false;
    let drawn = false;

    const light = (k: number) => {
      on = k;
      if (k) section.dataset.on = String(k);
      else delete section.dataset.on;
    };
    const stop = () => {
      window.clearTimeout(timer);
      light(0);
    };
    const play = (delay: number) => {
      window.clearTimeout(timer);
      if (!visible || held) return;
      timer = window.setTimeout(function next() {
        light((on % count) + 1);
        timer = window.setTimeout(next, STEP_MS);
      }, delay);
    };

    const seen = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (!visible) return stop();
        if (!drawn) {
          drawn = true;
          section.classList.add("drawn");
          play(DRAW_MS);
        } else play(RESUME_MS);
      },
      { threshold: 0.35 },
    );
    seen.observe(stage);

    // the visitor's pointer or keyboard takes over
    const hold = () => {
      held = true;
      stop();
    };
    const release = () => {
      held = false;
      play(RESUME_MS);
    };
    stage.addEventListener("pointerenter", hold);
    stage.addEventListener("pointerleave", release);
    stage.addEventListener("focusin", hold);
    stage.addEventListener("focusout", release);

    return () => {
      seen.disconnect();
      window.clearTimeout(timer);
      stage.removeEventListener("pointerenter", hold);
      stage.removeEventListener("pointerleave", release);
      stage.removeEventListener("focusin", hold);
      stage.removeEventListener("focusout", release);
      section.classList.remove("auto", "drawn");
      delete section.dataset.on;
    };
  }, [count]);

  return <span ref={anchor} hidden />;
}
