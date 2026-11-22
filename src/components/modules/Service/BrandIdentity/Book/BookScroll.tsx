"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { bookPage, bookProgressFor, stickyProgress } from "@/lib/scrollProgress";

const PAGES = 4;

// The brand guidelines book, turned by the scroll (asked by the client): on a laptop or larger the book pins while
// the page scrolls, opens 2.1, 2.2, 2.3 and 2.4 in turn, and the page moves on after the last one. It turns a page by
// pressing that page's tab, so ServiceToggles keeps doing the showing and the tabs stay in step; a click on a tab
// scrolls to that page's place. .bk gets "back" while turning backwards, so the page turns the other way. Below 1024px
// (where the book is taller than the screen), and with reduced motion, it is the artboard's tabbed book.
export function BookScroll({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const run = root.current;
    const pin = run?.firstElementChild as HTMLElement | null;
    const book = run?.querySelector<HTMLElement>(".bk");
    if (!run || !pin || !book || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const tabs = [...run.querySelectorAll<HTMLButtonElement>('[data-tt^="bk:"]')];
    if (tabs.length !== PAGES) return;

    let open = 0;
    const turnTo = (page: number) => {
      if (page === open) return;
      book.classList.toggle("back", page < open);
      open = page;
      tabs[page]?.click();
    };
    // where the pinned stretch is now: its top, and how far it can travel while pinned
    const place = () => {
      const box = run.getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(pin).top) || 0;
      return { top: box.top, stickyTop, travel: box.height - pin.offsetHeight };
    };

    let frame = 0;
    const measure = () => {
      frame = 0;
      run.classList.toggle("live", wide.matches);
      if (!wide.matches) return;
      const { top, stickyTop, travel } = place();
      turnTo(bookPage(stickyProgress(top, stickyTop, travel), PAGES));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    // a click on a tab (by a person, not by turnTo) scrolls to that page's place
    const onTab = (event: MouseEvent) => {
      if (!event.isTrusted || !wide.matches) return;
      const tab = (event.target as Element).closest<HTMLButtonElement>('[data-tt^="bk:"]');
      const page = tab ? tabs.indexOf(tab) : -1;
      if (page < 0) return;
      book.classList.toggle("back", page < open);
      open = page;
      const { top, stickyTop, travel } = place();
      const wanted = stickyTop - bookProgressFor(page, PAGES) * travel;
      window.scrollTo(0, window.scrollY + top - wanted);
    };

    measure();
    run.addEventListener("click", onTab, true);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      run.removeEventListener("click", onTab, true);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      run.classList.remove("live");
    };
  }, []);

  return (
    <div className="gd-run" ref={root}>
      <div className="gd-pin">{children}</div>
    </div>
  );
}
