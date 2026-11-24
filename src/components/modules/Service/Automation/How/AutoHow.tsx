import { AUTO_HOW_LIVE, AUTO_HOW_NOTE, AUTO_HOW_STEPS } from "@/content/services/autoHow";
import { HowVisual } from "./HowVisuals";
import { TraceLine } from "./TraceLine";

// AI Automation page, "Mapped, Built And Tested, Before Anything Goes Live." (the artboard's .a7-hw, redesigned at
// the client's request): the four steps down a timeline, each beside its deliverable being made, with the
// approvals between them on the line and Live at its end. The line draws itself with the scroll and each part
// builds as it reaches it (TraceLine). The steps' words and approvals are the artboard's.
export function AutoHow() {
  return (
    <section className="n-sec mi sx7" aria-label="How it works">
      <div className="n-w">
        <div className="n-hd n-r">
          <div>
            <span className="s-tag">
              <i />
              How It Works
            </span>
            <h2 className="n-h2">
              Mapped, Built And Tested,
              <br />
              <span className="n-mu" data-two>
                Before Anything Goes Live.
              </span>
            </h2>
          </div>
          <div className="rt">
            <p className="n-lead">
              You approve the plan, the business brain and the wording of every message before a customer sees anything. After launch, we keep watching every
              workflow.
            </p>
          </div>
        </div>
        <TraceLine className="ah">
          {AUTO_HOW_STEPS.map((step) => (
            <li key={step.id} className={`ah-s ah-${step.id}`} data-stop>
              <span className="ah-dot" data-mark aria-hidden="true" />
              <div className="ah-tx">
                <em>{step.n}</em>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              <div className="ah-cd">
                <HowVisual id={step.id} />
                <div className="yg">
                  <small>You Get</small>
                  <b>{step.get}</b>
                </div>
              </div>
              {step.gate && (
                <div className="ah-gt" data-stop>
                  <span className="sh" data-mark aria-hidden="true">
                    <svg aria-hidden="true">
                      <use href="#i-shield-check" />
                    </svg>
                  </span>
                  <b>{step.gate}</b>
                </div>
              )}
            </li>
          ))}
          <li className="ah-live" data-stop>
            <span className="fl" data-mark>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                <line x1="4" x2="4" y1="22" y2="15" />
              </svg>
              {AUTO_HOW_LIVE}
            </span>
          </li>
        </TraceLine>
        <p className="ah-note">{AUTO_HOW_NOTE}</p>
      </div>
    </section>
  );
}
