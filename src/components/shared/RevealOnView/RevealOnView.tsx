"use client";

import { useEffect, useRef } from "react";

type RevealOnViewProps = {
  // the parts of the enclosing section that get "in" as each scrolls into view
  items: string;
  // how far above the bottom of the screen each part must reach, as a CSS margin ("-12%")
  margin?: string;
};

// The design's own reveal for a section that animates its parts in a way of its own (the About mission words,
// the team cards): it marks the enclosing section "js", so the CSS can hide the parts, and gives each part "in"
// once it scrolls into view. A part the page has already scrolled past gets "in" too: a jump (a link to #team,
// or the sections above settling their height) can carry a part past the screen between two frames, and it
// must never stay hidden. Without JavaScript the section never gets "js", so everything simply shows.
export function RevealOnView({ items, margin = "-8%" }: RevealOnViewProps) {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = anchor.current?.closest("section");
    if (!section || !("IntersectionObserver" in window)) return;
    section.classList.add("js");
    const parts = [...section.querySelectorAll<HTMLElement>(items)];
    const show = (part: Element) => {
      part.classList.add("in");
      observer.unobserve(part);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) show(entry.target);
      },
      { rootMargin: `0px 0px ${margin} 0px` },
    );
    parts.forEach((part) => observer.observe(part));

    // Only what a jump carried past (wholly above the screen), or what is on screen once the page has reached its
    // end (where a part may never get far enough up), is caught up here; everything else waits for the observer,
    // so a section starts playing when it is really in view, not as its first pixel peeks in at the bottom.
    // a few times a second is plenty for a catch-up, and it measures nothing on the frames between
    let timer = 0;
    const catchUp = () => {
      timer = 0;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      for (const part of parts) {
        if (part.classList.contains("in")) continue;
        const box = part.getBoundingClientRect();
        if (box.bottom < 0 || (atEnd && box.top < window.innerHeight)) show(part);
      }
    };
    const onScroll = () => {
      if (!timer) timer = window.setTimeout(catchUp, 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, [items, margin]);

  return <span ref={anchor} hidden />;
}
