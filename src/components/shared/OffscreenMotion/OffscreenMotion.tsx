"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// How far outside the screen a section still counts as near it (px), so its motion is running before it shows.
const MARGIN = 400;

// Pauses every CSS animation in the page's sections while they are well off screen (data-still on the section; the
// CSS in 10-additions does the pausing), so the marquees, rings and lights that loop forever cost nothing while no one
// can see them. A section that comes back resumes where it stopped. Phones feel the difference most: an iPhone reloads
// a page whose animated layers outgrow its memory (asked by the client after the site would not load there).
export function OffscreenMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    // the page's own sections; a wrapper around them (one that draws no box, display: contents, or a plain div that
    // holds sections, as on the service pages) is looked through to the sections inside it
    const sections: HTMLElement[] = [];
    const wraps = (el: HTMLElement) => getComputedStyle(el).display === "contents" || (el.tagName === "DIV" && el.querySelector(":scope > section") !== null);
    const collect = (el: HTMLElement, depth: number) => {
      if (depth < 3 && wraps(el)) {
        for (const child of el.children) collect(child as HTMLElement, depth + 1);
      } else sections.push(el);
    };
    for (const el of document.querySelectorAll<HTMLElement>(".hp main > *, .hp > footer")) collect(el, 0);
    if (!sections.length) return;
    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) delete el.dataset.still;
          else el.dataset.still = "";
        }
      },
      { rootMargin: `${MARGIN}px 0px` },
    );
    for (const section of sections) watch.observe(section);
    return () => {
      watch.disconnect();
      for (const section of sections) delete section.dataset.still;
    };
  }, [pathname]);

  return null;
}
