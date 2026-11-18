"use client";

import { useEffect, useState } from "react";

// Past this many pixels the full-width glass bar becomes the centred sticky pill.
const STUCK_AFTER = 120;
// The pill sits around this far from the top of the viewport; we sample what is behind it there.
const PILL_Y = 46;

// True when the colour behind the pill is dark enough that it should switch to its dark style.
function isDarkBehindPill(header: Element | null): boolean {
  const stack = document.elementsFromPoint(window.innerWidth / 2, PILL_Y);
  for (const el of stack) {
    if (header?.contains(el)) continue;
    if (el.closest(".g-mm,.g-scrim")) continue;
    let node: Element | null = el;
    while (node) {
      const channels = getComputedStyle(node)
        .backgroundColor.match(/[\d.]+/g)
        ?.map(Number);
      if (channels && (channels.length < 4 || (channels[3] ?? 0) > 0.5)) {
        const [r = 0, g = 0, b = 0] = channels;
        return 0.2126 * r + 0.7152 * g + 0.0722 * b < 90;
      }
      node = node.parentElement;
    }
  }
  return false;
}

export function useStickyHeader() {
  const [state, setState] = useState({ stuck: false, onDark: false });

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const stuck = window.scrollY > STUCK_AFTER;
      const onDark = stuck && isDarkBehindPill(document.querySelector("header.g-nav"));
      setState((prev) => (prev.stuck === stuck && prev.onDark === onDark ? prev : { stuck, onDark }));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    measure();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return state;
}
