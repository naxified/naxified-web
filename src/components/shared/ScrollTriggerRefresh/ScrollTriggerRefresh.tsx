"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

// ScrollTrigger measures where each trigger starts once; when the page grows or shrinks afterwards (sections
// rendering as they near the screen, pictures and fonts arriving, pinned sections settling) those places go stale
// and a reveal further down never fires (the FAQ heading stayed hidden: client report). This re-measures shortly
// after the page's height changes, and once the fonts are in.
export function ScrollTriggerRefresh() {
  useEffect(() => {
    let last = document.body.scrollHeight;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const sized = new ResizeObserver(() => {
      const height = document.body.scrollHeight;
      if (Math.abs(height - last) < 2) return;
      last = height;
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    sized.observe(document.body);
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => {
      sized.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return null;
}
