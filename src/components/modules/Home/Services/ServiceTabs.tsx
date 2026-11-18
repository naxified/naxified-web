"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { HOME_SERVICE_TABS } from "@/content/home/services";
import { cycle } from "@/lib/cycle";

type ServiceTabsProps = {
  // One server-rendered panel per tab, in HOME_SERVICE_TABS order.
  panels: ReactNode[];
};

// The tab list and the stage. Only the selected panel is in the DOM, like the design.
// Arrow keys move between tabs (WAI-ARIA tabs pattern).
export function ServiceTabs({ panels }: ServiceTabsProps) {
  const [selected, setSelected] = useState(0);
  const count = HOME_SERVICE_TABS.length;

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
      <div className="g-stage sl-stage" id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${selected}`}>
        {panels[selected]}
      </div>
    </div>
  );
}
