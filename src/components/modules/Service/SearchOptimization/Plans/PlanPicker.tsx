"use client";

import { Fragment, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cycle, tabForKey } from "@/lib/cycle";

type PlanPickerProps = {
  // one per plan, in order: its id (for the tab and panel ids), its server-rendered tab face and panel
  ids: string[];
  tabs: ReactNode[];
  panels: ReactNode[];
};

// The SEO & AEO plan picker's tabs: SEO + AEO = SEO & AEO, then the chosen plan's panel. All panels are in the
// page; the CSS shows the chosen one (.on). It plays on its own: once the picker is on screen it gets "run", the
// line under the chosen tab fills (CSS) and when it is full the next plan is chosen, SEO again after both. It
// pauses while off screen, and while the pointer is on the tabs or focus is inside. Choosing a plan stops it there
// (data-picked). With reduced motion nothing plays and every example shows finished; without JavaScript every panel
// shows, one under the other (the noscript rules in SeoPlans).
export function PlanPicker({ ids, tabs, panels }: PlanPickerProps) {
  const [current, setCurrent] = useState(0);
  const [picked, setPicked] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const count = ids.length;

  // "live" and "run" are set on the element directly: React never rewrites its class, which does not change.
  useEffect(() => {
    const box = root.current;
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    box.classList.add("live");
    if (!("IntersectionObserver" in window)) {
      box.classList.add("run");
      return;
    }
    const seen = new IntersectionObserver(([entry]) => box.classList.toggle("run", Boolean(entry?.isIntersecting)), { threshold: 0.12 });
    seen.observe(box);
    return () => {
      seen.disconnect();
      box.classList.remove("live", "run");
    };
  }, []);

  const choose = (index: number) => {
    setCurrent(index);
    setPicked(true);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = tabForKey(current, event.key, count);
    if (next === null) return;
    event.preventDefault();
    choose(next);
    document.getElementById(`sp-tab-${ids[next]}`)?.focus();
  };

  return (
    <div className="sp" ref={root} data-picked={picked || undefined}>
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
                {/* fills while this plan plays; when it is full the next one is chosen */}
                <span
                  className="sp-bar"
                  aria-hidden="true"
                  onAnimationEnd={(event) => {
                    if (event.animationName === "sp-fill" && !picked) setCurrent((now) => (now === index ? cycle(index, 1, count) : now));
                  }}
                />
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
