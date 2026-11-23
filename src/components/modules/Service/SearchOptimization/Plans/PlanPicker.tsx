"use client";

import { Fragment, useState, type KeyboardEvent, type ReactNode } from "react";
import { tabForKey } from "@/lib/cycle";

type PlanPickerProps = {
  // one per plan, in order: its id (for the tab and panel ids), its server-rendered tab face and panel
  ids: string[];
  tabs: ReactNode[];
  panels: ReactNode[];
};

// The SEO & AEO plan picker's tabs: SEO + AEO = SEO & AEO, then the chosen plan's panel. All panels are in the
// page; the CSS shows the chosen one (.on). Without JavaScript every panel shows, one under the other.
export function PlanPicker({ ids, tabs, panels }: PlanPickerProps) {
  const [current, setCurrent] = useState(0);
  const count = ids.length;

  const choose = (index: number) => {
    setCurrent(index);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = tabForKey(current, event.key, count);
    if (next === null) return;
    event.preventDefault();
    choose(next);
    document.getElementById(`sp-tab-${ids[next]}`)?.focus();
  };

  return (
    <div className="sp">
      <div className="sp-tabs" role="tablist" aria-label="SEO, AEO or both" onKeyDown={onKeyDown}>
        {ids.map((id, index) => {
          const on = index === current;
          return (
            <Fragment key={id}>
              {index > 0 && (
                <span className="op" aria-hidden="true">
                  {index === count - 1 ? "=" : "+"}
                </span>
              )}
              <button
                type="button"
                role="tab"
                id={`sp-tab-${id}`}
                className={on ? "sp-tab on" : "sp-tab"}
                aria-selected={on}
                aria-controls={`sp-pn-${id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => choose(index)}
              >
                {tabs[index]}
              </button>
            </Fragment>
          );
        })}
      </div>
      <div className="sp-pns">
        {ids.map((id, index) => (
          <div key={id} id={`sp-pn-${id}`} className={index === current ? "sp-pn on" : "sp-pn"} role="tabpanel" aria-labelledby={`sp-tab-${id}`}>
            {panels[index]}
          </div>
        ))}
      </div>
    </div>
  );
}
