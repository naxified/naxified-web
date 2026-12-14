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
    const quicken = (target: EventTarget | null) => {
      if (!(target instanceof Element) || target.closest(SKIP)) return;
      for (const animation of target.getAnimations({ subtree: true })) {
        if (animation.playbackRate === 1 && (animation instanceof CSSAnimation || animation instanceof CSSTransition)) {
          animation.playbackRate = RATE;
        }
      }
    };
    const onStart = (event: Event) => quicken(event.target);
    for (const animation of document.getAnimations()) quicken((animation.effect as KeyframeEffect | null)?.target ?? null);
    document.addEventListener("animationstart", onStart, true);
    document.addEventListener("transitionrun", onStart, true);
    return () => {
      document.removeEventListener("animationstart", onStart, true);
      document.removeEventListener("transitionrun", onStart, true);
    };
  }, []);

  return null;
}
