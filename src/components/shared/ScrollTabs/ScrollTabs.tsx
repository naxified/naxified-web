"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { bookPage, bookProgressFor, stickyProgress, tabProgress } from "@/lib/scrollProgress";
import { glide, onScrollFrame } from "@/lib/scrollFrame";

type ScrollTabsProps = {
  // the toggle group whose tabs the scroll turns (the tabs carry data-tt="<group>:<index>")
  group: string;
  // the wrapper's class (it pins its first child), and an element that gets "back" while turning backwards
  className: string;
  back?: string;
  // ids a link can name (#platform-webflow), one per tab in order: each marks its tab's place in the pinned scroll, by
  // CSS alone (.st-at, --at), so a link from another page lands there before any script has measured the page
  anchors?: string[];
  children: ReactNode;
};

// Tabs turned by the scroll (asked by the client: the Brand Identity guidelines book, the Website Development
// platforms): on a laptop or larger the block pins while the page scrolls, opens each tab in turn, and the page
// moves on after the last one. It turns a tab by pressing it, so ServiceToggles keeps doing the showing and the tabs
// stay in step; a click on a tab scrolls to that tab's place. The `back` element gets "back" while turning backwards,
// so a page can turn the other way, and the wrapper gets how far through the open tab the scroll is (--tp, 0 to 1). Below 1024px, and with reduced motion, the tabs work as the artboard draws them.
export function ScrollTabs({ group, className, back, anchors, children }: ScrollTabsProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const run = root.current;
    const pin = run?.firstElementChild as HTMLElement | null;
    if (!run || !pin || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const turning = back ? run.querySelector<HTMLElement>(back) : null;
    const wide = window.matchMedia("(min-width: 1024px)");
    const tabs = [...run.querySelectorAll<HTMLButtonElement>(`button[data-tt^="${group}:"]`)];
    const count = tabs.length;
    if (count < 2) return;

    let open = 0;
    const turnTo = (index: number) => {
      if (index === open) return;
      turning?.classList.toggle("back", index < open);
      open = index;
      tabs[index]?.click();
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
      const progress = stickyProgress(top, stickyTop, travel);
      run.style.setProperty("--tp", tabProgress(progress, count).toFixed(4));
      turnTo(bookPage(progress, count));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    // a click on a tab (by a person, not by turnTo) scrolls to that tab's place
    const onTab = (event: MouseEvent) => {
      if (!event.isTrusted || !wide.matches) return;
      const tab = (event.target as Element).closest<HTMLButtonElement>(`button[data-tt^="${group}:"]`);
      const index = tab ? tabs.indexOf(tab) : -1;
      if (index < 0) return;
      turning?.classList.toggle("back", index < open);
      open = index;
      const { top, stickyTop, travel } = place();
      const wanted = stickyTop - bookProgressFor(index, count) * travel;
      window.scrollTo({ top: window.scrollY + top - wanted, behavior: glide() });
    };

    run.classList.toggle("live", wide.matches);
    // the first reading waits a frame: ServiceToggles, a parent, starts listening for presses after this runs, and a
    // page opened further down (a link to one platform) has a tab to turn to straight away
    schedule();
    run.addEventListener("click", onTab, true);
    const offScroll = onScrollFrame(measure);
    window.addEventListener("resize", schedule);
    return () => {
      run.removeEventListener("click", onTab, true);
      offScroll();
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      run.classList.remove("live");
    };
  }, [group, back]);

  return (
    <div className={className} ref={root}>
      <div className="st-pin">{children}</div>
      {anchors?.map((id, index) => (
        <span className="st-at" id={id} key={id} style={{ "--at": bookProgressFor(index, anchors.length) } as CSSProperties} />
      ))}
    </div>
  );
}
