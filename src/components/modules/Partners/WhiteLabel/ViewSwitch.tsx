"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

const TABS = [
  { label: "What Your Client Sees", icon: "eye" },
  { label: "Behind The Scenes", icon: "users" },
] as const;

// The white label switch from the artboard: two tabs over one card, the client's view (the card in white) and
// behind the scenes (the card in mint). Both views are server-rendered; this only holds which one shows. The
// arrow keys move between the two tabs, as in any tab list.
// The card's arrival is played once it is seen: RevealOnView gives it "in". React writes the card's whole class on
// every switch, which wiped that "in" and left the client's view blank after a visit to Behind The Scenes; the switch
// now notices the "in" and keeps it in the class it writes.
export function ViewSwitch({ client, behind }: { client: ReactNode; behind: ReactNode }) {
  const [tab, setTab] = useState(0);
  const [seen, setSeen] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const el = card.current;
    if (!el || seen) return;
    if (el.classList.contains("in")) return setSeen(true);
    const watch = new MutationObserver(() => {
      if (el.classList.contains("in")) setSeen(true);
    });
    watch.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => watch.disconnect();
  }, [seen]);
  const views = [client, behind];

  const onKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next = tab === 0 ? 1 : 0;
    setTab(next);
    document.getElementById(`${id}-t${next}`)?.focus();
  };

  return (
    <div ref={card} className={seen ? (tab === 0 ? "pt-sw n-r cl in" : "pt-sw n-r bs in") : tab === 0 ? "pt-sw n-r cl" : "pt-sw n-r bs"}>
      <div className="pt-seg" role="tablist" aria-label="Switch view">
        {TABS.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            id={`${id}-t${i}`}
            className={tab === i ? "on" : undefined}
            aria-selected={tab === i}
            aria-controls={`${id}-p${i}`}
            tabIndex={tab === i ? 0 : -1}
            onClick={() => setTab(i)}
            onKeyDown={onKey}
          >
            <svg aria-hidden="true">
              <use href={`#i-${t.icon}`} />
            </svg>
            {t.label}
          </button>
        ))}
      </div>
      {views.map((view, i) => (
        <div key={i} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={tab !== i}>
          {view}
        </div>
      ))}
    </div>
  );
}
