"use client";

import { useEffect } from "react";

// How much faster the service pages' own CSS motion plays than its stylesheets write it: the client found the
// service pages' animations a little too slow (14 Dec). Delays shrink with it, so a sequence also starts sooner.
const RATE = 1.4;
// What keeps its own pace: the running rows (ScrollMarquee sets their rate), buttons and rolling link labels
// (the same everywhere on the site), the header and the page curtain.
const SKIP = ".trk, .btn, .n-roll, header, .pg-cur";

// Plays every CSS animation and transition on a service page at RATE as it starts, so the stylesheets keep their
// timings as written and stay readable. With reduced motion nothing plays anyway, so nothing runs.
export function ServiceTempo() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Asking the browser for the running animations makes it bring the page's styles up to date, and hundreds start as a
    // page opens: asked once per animation, that froze AI Automation on a phone for seconds (audit, 29 Dec). So a frame's
    // starts are gathered and asked about once.
    const started = new Set<Element>();
    const known = new WeakSet<Animation>();
    let frame = 0;
    const within = (target: Element) => {
      for (let el: Element | null = target; el; el = el.parentElement) if (started.has(el)) return true;
      return false;
    };
    const quicken = () => {
      frame = 0;
      for (const animation of document.getAnimations()) {
        if (known.has(animation) || !(animation instanceof CSSAnimation || animation instanceof CSSTransition)) continue;
        const target = (animation.effect as KeyframeEffect | null)?.target;
        if (!target || !within(target)) continue;
        known.add(animation);
        if (animation.playbackRate === 1) animation.playbackRate = RATE;
      }
      started.clear();
    };
    const note = (target: EventTarget | null | undefined) => {
      if (target instanceof Element && !target.closest(SKIP)) started.add(target);
    };
    const onStart = (event: Event) => {
      note(event.target);
      if (!frame && started.size) frame = requestAnimationFrame(quicken);
    };
    // what already runs as the page opens
    for (const animation of document.getAnimations()) note((animation.effect as KeyframeEffect | null)?.target);
    quicken();
    document.addEventListener("animationstart", onStart, true);
    document.addEventListener("transitionrun", onStart, true);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("animationstart", onStart, true);
      document.removeEventListener("transitionrun", onStart, true);
    };
  }, []);

  return null;
}
