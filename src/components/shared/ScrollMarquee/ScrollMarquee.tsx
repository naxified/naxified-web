"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { onScrollFrame } from "@/lib/scrollFrame";
import { marqueeRate } from "@/lib/scrollProgress";

// How quickly the rows settle back to their own pace once the scroll stops (share of the gap closed per frame).
const EASE = 0.08;

// The running rows follow the scroll (client request, after musemind.com's reviews): scrolling down speeds every
// marquee (the logos, the review rows, the keyword rows) up the way it runs, scrolling up turns it round and speeds it
// the other way, and when the page stops each keeps going in the last direction at its own pace. Each row keeps its own
// CSS animation; only its playback rate changes, so a dragged row and a paused (off screen) one carry on as they were.
export function ScrollMarquee() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tracks = [...document.querySelectorAll<HTMLElement>(".hp main .trk")];
    if (!tracks.length) return;
    let last = window.scrollY;
    let direction = 1;
    let target = 1;
    let rate = 1;
    let shown = 1;

    const offScroll = onScrollFrame(() => {
      const y = window.scrollY;
      const step = marqueeRate(y - last, direction);
      last = y;
      direction = step.direction;
      target = step.rate;
    });
    const tick = () => {
      // the boost fades back to the row's own pace in the last direction
      target += (direction - target) * EASE;
      rate += (target - rate) * 0.25;
      if (Math.abs(rate - shown) < 0.01) return;
      shown = rate;
      for (const track of tracks) {
        if (track.closest(".dragging")) continue;
        for (const animation of track.getAnimations()) animation.playbackRate = rate;
      }
    };
    gsap.ticker.add(tick);
    return () => {
      offScroll();
      gsap.ticker.remove(tick);
      for (const track of tracks) for (const animation of track.getAnimations()) animation.playbackRate = 1;
    };
  }, [pathname]);

  return null;
}
