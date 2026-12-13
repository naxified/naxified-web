"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { onScrollFrame } from "@/lib/scrollFrame";

// Past this many pixels the full-width glass bar becomes the centred sticky pill.
const STUCK_AFTER = 120;
// The pill sits around this far from the top of the viewport; we read what is behind it there.
const PILL_Y = 46;

// Whether an element's own ground (or, when it has none, its nearest painted ancestor's) is dark. Grounds do not
// change while the page scrolls, so each answer is kept.
const darkness = new WeakMap<Element, boolean>();
function isDark(start: Element): boolean {
  const known = darkness.get(start);
  if (known !== undefined) return known;
  let node: Element | null = start;
  let dark = false;
  while (node) {
    const channels = getComputedStyle(node)
      .backgroundColor.match(/[\d.]+/g)
      ?.map(Number);
    if (channels && (channels.length < 4 || (channels[3] ?? 0) > 0.5)) {
      const [r = 0, g = 0, b = 0] = channels;
      dark = 0.2126 * r + 0.7152 * g + 0.0722 * b < 90;
      break;
    }
    node = node.parentElement;
  }
  darkness.set(start, dark);
  return dark;
}

// Whether the pill sits on a dark section. It reads the ground of the whole section under the pill, never the
// pictures, cards or buttons inside it: those made the pill flip back and forth while a phone bezel, a play
// button or the services showcase passed beneath it. So the colour changes once, where one section meets the next.
//
// Which section is under the pill comes from an IntersectionObserver watching a one-pixel line at the pill's
// height, so scrolling costs nothing here. It used to hit-test the page on every scrolled frame
// (elementsFromPoint and a walk of computed styles), the most expensive thing the site did while scrolling.
export function useStickyHeader() {
  const pathname = usePathname();
  const [state, setState] = useState({ stuck: false, onDark: false });

  useEffect(() => {
    const under = new Set<Element>();
    let stuck = window.scrollY > STUCK_AFTER;
    const publish = () => {
      let onDark = false;
      if (stuck && under.size) {
        // the innermost section on the line: the one that holds no other section on it
        const list = [...under];
        const inner = list.find((a) => !list.some((b) => b !== a && a.contains(b)));
        onDark = inner ? isDark(inner) : false;
      }
      setState((prev) => (prev.stuck === stuck && prev.onDark === onDark ? prev : { stuck, onDark }));
    };

    let line: IntersectionObserver | null = null;
    const watch = () => {
      line?.disconnect();
      under.clear();
      line = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) under.add(entry.target);
            else under.delete(entry.target);
          }
          publish();
        },
        { rootMargin: `-${PILL_Y}px 0px -${Math.max(0, window.innerHeight - PILL_Y - 1)}px 0px` },
      );
      for (const el of document.querySelectorAll(".hp section, .hp footer")) line.observe(el);
    };
    watch();

    const offScroll = onScrollFrame(() => {
      const now = window.scrollY > STUCK_AFTER;
      if (now === stuck) return;
      stuck = now;
      publish();
    });
    window.addEventListener("resize", watch);
    publish();
    return () => {
      offScroll();
      window.removeEventListener("resize", watch);
      line?.disconnect();
    };
  }, [pathname]);

  return state;
}
