import type { CSSProperties } from "react";
import { AUTO_LEAKS, type AutoLeak, type AutoLeakIcon } from "@/content/services/autoLeaks";
import { formatWait } from "@/lib/leakFlow";
import { LeakBoard } from "./LeakBoard";

function Sprite({ id }: { id: string }) {
  return (
    <svg aria-hidden="true">
      <use href={`#i-${id}`} />
    </svg>
  );
}

// The moment's icon: the sprite's, or the artboard's own phone with a cross for the missed call.
function MomentIcon({ icon }: { icon: AutoLeakIcon }) {
  if (icon !== "phone-missed") return <Sprite id={icon} />;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m16 2 6 6" />
      <path d="m22 2-6 6" />
      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
    </svg>
  );
}

// One lead, in its two versions of the week, one over the other: left waiting and lost, then answered. The answered
// version repeats the lead's name for the eye only (aria-hidden), so a screen reader hears the lead once, then what
// happens without automation and what happens with it.
function LeadRow({ leak, index }: { leak: AutoLeak; index: number }) {
  return (
    <li
      className="lk-row"
      style={{ "--i": index } as CSSProperties}
      data-who={leak.who}
      data-lead={leak.lead}
      data-lost={leak.lost}
      data-after={formatWait(leak.wait)}
      data-won={leak.won}
      data-reply={leak.reply}
    >
      <span className="lk-node" aria-hidden="true">
        <Sprite id="x" />
        <Sprite id="check" />
      </span>
      <div className="lk-card">
        <div className="lk-wo">
          <span className="lk-ic">
            <MomentIcon icon={leak.icon} />
          </span>
          <span className="lk-who">
            <b>{leak.moment}</b>
            <small>
              {leak.lead} · {leak.who}
            </small>
          </span>
          <p className="lk-ln">
            <span className="sr-only">Without automation: </span>
            {leak.without}
          </p>
          <span className="lk-st">
            <span className="lk-clock">
              <Sprite id="clock" />
              <span>
                {leak.waitLabel} · <span data-wait={leak.wait}>{formatWait(leak.wait)}</span>
              </span>
            </span>
            <span className="lk-lost">
              <Sprite id="arrow-up-right" />
              {leak.lost}
            </span>
          </span>
        </div>
        <div className="lk-wi">
          <span className="lk-ic" aria-hidden="true">
            <MomentIcon icon={leak.icon} />
          </span>
          <span className="lk-who" aria-hidden="true">
            <b>{leak.moment}</b>
            <small>
              {leak.lead} · {leak.who}
            </small>
          </span>
          <p className="lk-ln">
            <span className="sr-only">With automation: </span>
            {leak.with}
          </p>
          <span className="lk-st">
            <span className="lk-reply">
              <Sprite id="send" />
              {leak.reply}
            </span>
            <span className="lk-won">
              <Sprite id={leak.icon === "star" ? "star-f" : "check"} />
              {leak.won}
            </span>
          </span>
        </div>
      </div>
    </li>
  );
}

// AI Automation, "Most Leads Are Not Lost, They Are Left Waiting." (asked by the client, in place of the artboard's
// three-column table): the six moments as six example leads in one week, played twice. Without automation each lead
// arrives, waits while its clock runs and is lost; then a line sweeps down the board and every lead it passes is
// answered (LeakBoard plays it on its own while on screen; the visitor can drag the line or pick a side). Without
// JavaScript, or with reduced motion, each lead shows both versions side by side, like the artboard's table.
export function AutoLeaks() {
  return (
    <>
      <LeakBoard rows={AUTO_LEAKS.length}>
        <div className="lk-hd" aria-hidden="true">
          <small className="wo">
            <Sprite id="x" />
            Without Automation
          </small>
          <small className="wi">
            <Sprite id="check" />
            With Automation
          </small>
        </div>
        <ol className="lk-rows" aria-label="Six moments a lead is left waiting">
          {AUTO_LEAKS.map((leak, index) => (
            <LeadRow key={leak.id} leak={leak} index={index} />
          ))}
        </ol>
      </LeakBoard>
      <p className="lk-fn">An example week for a plumbing business. Your automations follow your own services and hours.</p>
    </>
  );
}
