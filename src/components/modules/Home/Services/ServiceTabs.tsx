"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { HOME_SERVICE_TABS } from "@/content/home/services";
import { cycle } from "@/lib/cycle";
import { tabAtScroll } from "@/lib/scrollProgress";

const SHOWCASE_WIDTH = 880;

type ServiceTabsProps = {
  // One server-rendered panel per tab, in HOME_SERVICE_TABS order.
  panels: ReactNode[];
};

// The tab list and the stage. Only the selected panel is in the DOM, like the design.
// Arrow keys move between tabs (WAI-ARIA tabs pattern).
// Autoplay: once the section is in view it gets "n-play"; the CSS then scrolls the selected preview and fills the
// progress line under its tab, and when the line is full the next service is selected (05 loops back to 01).
// Hover or keyboard focus pauses it (CSS); with reduced motion there is no animation, so nothing advances.
export function ServiceTabs({ panels }: ServiceTabsProps) {
  const [selected, setSelected] = useState(0);
  const [scale, setScale] = useState<number>();
  const stage = useRef<HTMLDivElement>(null);
  const count = HOME_SERVICE_TABS.length;

  // Each showcase is one 880px-wide composition. Scale it to the stage so it keeps its layout on any
  // screen; on the 1440 design the stage is 784px, which gives the artboard's own 0.8909.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setScale(entry.contentRect.width / SHOWCASE_WIDTH);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The play class sits on the server-rendered section, which the CSS keys on (.n-sv7.n-play).
  useEffect(() => {
    const section = stage.current?.closest<HTMLElement>(".n-sv7");
    if (!section) return;
    if (!("IntersectionObserver" in window)) {
      section.classList.add("n-play");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          section.classList.add("n-play");
          observer.disconnect();
        }
      },
      // once its top is a third of the way up the screen: the pinned section is taller than the screen, so a
      // share of its height could never all be in view
      { rootMargin: "0px 0px -35% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Page scroll moves through the services too (asked by the client), next to the autoplay. On screens where
  // the CSS pins the tabs (.body sticky, with room after it), each service gets an equal share of the pin;
  // crossing into a new share selects that service. Between crossings the autoplay carries on as before.
  useEffect(() => {
    const body = stage.current?.closest<HTMLElement>(".body");
    const space = body?.parentElement?.querySelector<HTMLElement>(".sv-pin-space");
    if (!body || !space) return;
    let last = -1;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const css = getComputedStyle(body);
      const travel = space.offsetHeight;
      if (css.position !== "sticky" || !travel) return;
      // how far the page has scrolled since the tabs pinned: the room after them that has gone by
      const pinned = parseFloat(css.top) + body.offsetHeight - space.getBoundingClientRect().top;
      const tab = tabAtScroll(pinned, travel, count);
      if (tab !== last) {
        if (last !== -1) setSelected(tab);
        last = tab;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = cycle(selected, step, count);
    setSelected(next);
    document.getElementById(`svc-tab-${next}`)?.focus();
  };

  return (
    <div className="body">
      <div className="sl-col">
        <div className="sl-list" role="tablist" aria-label="Services" onKeyDown={onKeyDown}>
          {HOME_SERVICE_TABS.map((tab, i) => {
            const isSelected = selected === i;
            return (
              <button
                key={tab.name}
                id={`svc-tab-${i}`}
                type="button"
                // The first two previews are long pages, so their turn lasts longer (n-long).
                className={["sl-row", isSelected && "on", i < 2 && "n-long"].filter(Boolean).join(" ")}
                role="tab"
                aria-selected={isSelected}
                aria-controls="svc-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelected(i)}
              >
                {/* Fills while this service plays; when it is full the next one is selected. */}
                <span className="n-pr" aria-hidden="true" onAnimationEnd={() => setSelected((current) => (current === i ? cycle(i, 1, count) : current))} />
                <span className="ix" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="nm">{tab.name}</span>
                <span className="pl" aria-hidden="true">
                  <svg aria-hidden="true">
                    <use href="#i-arrow-right" />
                  </svg>
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div
        ref={stage}
        className="g-stage sl-stage"
        id="svc-panel"
        role="tabpanel"
        aria-labelledby={`svc-tab-${selected}`}
        style={scale ? ({ "--sv-scale": scale } as CSSProperties) : undefined}
      >
        {panels[selected]}
      </div>
    </div>
  );
}
