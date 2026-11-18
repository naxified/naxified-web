"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { HOME_SERVICE_TABS } from "@/content/home/services";
import { cycle } from "@/lib/cycle";

const SHOWCASE_WIDTH = 880;

type ServiceTabsProps = {
  // One server-rendered panel per tab, in HOME_SERVICE_TABS order.
  panels: ReactNode[];
};

// The tab list and the stage. Only the selected panel is in the DOM, like the design.
// Arrow keys move between tabs (WAI-ARIA tabs pattern).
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
                className={isSelected ? "sl-row on" : "sl-row"}
                role="tab"
                aria-selected={isSelected}
                aria-controls="svc-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelected(i)}
              >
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
