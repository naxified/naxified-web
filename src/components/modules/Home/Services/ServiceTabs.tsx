"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { HOME_SERVICE_TABS } from "@/content/home/services";
import { cycle } from "@/lib/cycle";
import { tabAtScroll } from "@/lib/scrollProgress";
import { onScrollFrame } from "@/lib/scrollFrame";

const SHOWCASE_WIDTH = 880;
// Where the showcase opens under its own tab instead of below the list (08-responsive.css).
const PHONE = "(max-width: 640px)";

type ServiceTabsProps = {
  // One server-rendered panel per tab, in HOME_SERVICE_TABS order.
  panels: ReactNode[];
};

// The tab list and the stage. Only the selected panel is in the DOM, like the design.
// Arrow keys move between tabs (WAI-ARIA tabs pattern).
// Autoplay: once the section is in view it gets "n-play"; the CSS then scrolls the selected preview and fills the
// progress line under its tab, and when the line is full the next service is selected (05 loops back to 01).
// Hover or keyboard focus pauses it (CSS), a service the visitor picked stays until the page scrolls on to another; with reduced motion there is no animation, so nothing advances.
export function ServiceTabs({ panels }: ServiceTabsProps) {
  const [selected, setSelected] = useState(0);
  const [scale, setScale] = useState<number>();
  const stage = useRef<HTMLDivElement>(null);
  const count = HOME_SERVICE_TABS.length;
  // the visitor picked a service: it stays, the autoplay no longer moves on from it (audit, 29 Dec)
  const held = useRef(false);
  // On a phone the showcase opens under the tapped service (CSS order), so the rows below it move. The tapped
  // row's place on screen before the change, to keep it there once the other showcase has closed above it.
  const anchor = useRef<{ index: number; top: number } | null>(null);

  useLayoutEffect(() => {
    const kept = anchor.current;
    anchor.current = null;
    if (!kept || kept.index !== selected) return;
    const row = document.getElementById(`svc-tab-${kept.index}`);
    if (!row) return;
    const moved = row.getBoundingClientRect().top - kept.top;
    // phones scroll natively (Lenis leaves touch alone), so a plain instant scroll keeps the row still
    if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: "instant" });
  }, [selected]);

  const choose = (i: number, row: HTMLElement) => {
    held.current = true;
    if (i === selected) return;
    if (window.matchMedia(PHONE).matches) anchor.current = { index: i, top: row.getBoundingClientRect().top };
    setSelected(i);
  };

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
        // the first look only notes the place, unless the page opened part way through (Back, or a quick scroll
        // before the scripts had loaded): then the service of that place shows, not the first
        if (last !== -1 || pinned > 0) {
          held.current = false;
          setSelected(tab);
        }
        last = tab;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    schedule();
    const offScroll = onScrollFrame(measure);
    window.addEventListener("resize", schedule);
    return () => {
      offScroll();
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = cycle(selected, step, count);
    held.current = true;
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
                style={{ "--i": i } as CSSProperties}
                onClick={(event) => choose(i, event.currentTarget)}
              >
                {/* Fills while this service plays; when it is full the next one is selected. */}
                <span
                  className="n-pr"
                  aria-hidden="true"
                  onAnimationEnd={() => !held.current && setSelected((current) => (current === i ? cycle(i, 1, count) : current))}
                />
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
        style={{ "--sel": selected, ...(scale ? { "--sv-scale": scale } : {}) } as CSSProperties}
      >
        {panels[selected]}
      </div>
    </div>
  );
}
