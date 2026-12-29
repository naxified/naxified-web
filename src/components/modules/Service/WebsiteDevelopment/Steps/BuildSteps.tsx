import type { ReactNode } from "react";
import { AutoStory } from "@/components/shared/AutoStory/AutoStory";
import { BUILD_PROCESS } from "@/content/services/buildProcess";

// When something happens: during step `step` (0 to 3), from `from` to `to` of that step.
const k = (step: number, from: number, to: number) => `${step}:${from}:${to}`;

function Tick() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

// An item of a "you see" picture, arriving at its moment of the step.
function In({ at, className = "", children }: { at: string; className?: string; children?: ReactNode }) {
  return (
    <span className={`ms-in ${className}`} data-k={at}>
      {children}
    </span>
  );
}

// What you see at each step, drawn small.
function Picture({ index }: { index: number }) {
  if (index === 0)
    return (
      <span className="ms-doc">
        <In at={k(0, 0.08, 0.2)} className="hd">
          Build Plan · Kordal
        </In>
        {[
          ["Platform", "Next.js + Sanity"],
          ["Pages", "8 pages, 2 templates"],
          ["Integrations", "HubSpot, WhatsApp, GA4"],
          ["Launch", "In 6 weeks"],
        ].map(([label, value], row) => (
          <In key={label} at={k(0, 0.14 + row * 0.08, 0.24 + row * 0.08)} className="row">
            <small>{label}</small>
            <b>{value}</b>
          </In>
        ))}
        <In at={k(0, 0.5, 0.62)} className="quote">
          Fixed quote <b>Agreed upfront</b>
        </In>
      </span>
    );
  if (index === 1)
    return (
      <span className="ms-stg">
        <span className="url">staging.kordal.example</span>
        <In at={k(1, 0.06, 0.16)} className="blk b1" />
        <In at={k(1, 0.12, 0.22)} className="blk b2" />
        <In at={k(1, 0.18, 0.3)} className="blk b3" />
        <In at={k(1, 0.24, 0.36)} className="blk b4" />
        <In at={k(1, 0.28, 0.4)} className="blk b5" />
        <In at={k(1, 0.32, 0.44)} className="blk b6" />
        <In at={k(1, 0.46, 0.58)} className="pin">
          <i>1</i>
          <span>Can the logo be a little bigger?</span>
        </In>
      </span>
    );
  if (index === 2)
    return (
      <span className="ms-chk">
        <In at={k(2, 0.04, 0.12)} className="hd">
          Launch Checklist
        </In>
        {["Phones · 390 wide", "Tablets · 768 wide", "Desktops · 1440 wide", "Every form sends", "Speed score 100"].map((item, row) => (
          <In key={item} at={k(2, 0.1 + row * 0.08, 0.18 + row * 0.08)} className="it">
            <i>
              <Tick />
            </i>
            {item}
          </In>
        ))}
      </span>
    );
  return (
    <span className="ms-live">
      <In at={k(3, 0.05, 0.16)} className="hd">
        <i />
        kordal.example is live
      </In>
      {["Domain", "Hosting", "CMS", "Analytics"].map((item, row) => (
        <In key={item} at={k(3, 0.14 + row * 0.07, 0.24 + row * 0.07)} className="acc">
          <span>{item}</span>
          <b>Owner: You</b>
        </In>
      ))}
      <In at={k(3, 0.46, 0.58)} className="guide">
        Training call and a guide to keep
      </In>
    </span>
  );
}

// Website Development, "Built In The Open, Launched Without Surprises" (asked by the client, in place of the artboard's
// table): the four steps as a multi-step panel. A stepper runs along the top; the panel under it shows one step at a
// time: what we do, what you see (drawn as it arrives) and the decision that is yours, which is pressed and ticked
// before the stepper moves on. It plays on its own while on screen. Without JavaScript, or with reduced motion, the
// four steps stand one under another.
export function BuildSteps() {
  return (
    <AutoStory className="ms-run" steps={BUILD_PROCESS.length} stepMs={4200} holdStart={500} holdEnd={1500} watch=".ms-card">
      <div className="ms-card">
        <ol className="ms-bar" data-steps="">
          {BUILD_PROCESS.map((stage, index) => (
            <li key={stage.name}>
              <span className="dot">
                <b>{String(index + 1).padStart(2, "0")}</b>
                <Tick />
              </span>
              <span className="nm">
                <small>Step {index + 1}</small>
                {stage.name}
              </span>
              {index < BUILD_PROCESS.length - 1 && <i className="fill" data-k={k(index, 0.8, 0.98)} />}
            </li>
          ))}
        </ol>

        <div className="ms-panels">
          {BUILD_PROCESS.map((stage, index) => (
            <section key={stage.name} className={`ms-p p${index}`} aria-label={`Step ${index + 1}: ${stage.name}`}>
              <div className="tx">
                <span className="k">
                  Step {String(index + 1).padStart(2, "0")} of 04 · {stage.name}
                </span>
                <h3>{stage.weDo}</h3>
                <p>
                  <b>You see</b>
                  {stage.youSee}
                </p>
                <span className="dec">
                  <small>You decide</small>
                  <span className="go" data-on={k(index, 0.66, 0.74)} data-k={k(index, 0.72, 0.8)}>
                    <span className="lb">{stage.youDecide}</span>
                    <span className="ok">
                      <Tick />
                      Done
                    </span>
                  </span>
                </span>
              </div>
              <div className="vz" aria-hidden="true">
                <Picture index={index} />
              </div>
            </section>
          ))}
        </div>
      </div>
    </AutoStory>
  );
}
