import type { CSSProperties, ReactNode } from "react";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { WHITE_LABEL_STEPS } from "@/content/partners/whiteLabel";
import { Icon } from "../Icon";

// The small picture on top of each step card, as the artboard draws it: the signed NDA, the partner quote,
// the unbranded staging site and the launch with its handover guide. Decoration: the card's text says it all.
const PICTURES: ReactNode[] = [
  <div key="nda" className="pt-nda">
    <div className="t">
      <span className="n-ic sm dk">
        <Icon name="lock" />
      </span>
      <b>Mutual NDA</b>
      <small>Confidential</small>
    </div>
    <span className="ln" />
    <span className="ln s" />
    <span className="ln" />
    <div className="sg y">
      <Icon name="check" />
      <span>Your Agency</span>
      <em>Signed</em>
    </div>
    <div className="sg n">
      <Icon name="check" />
      <span>Naxified</span>
      <em>Signed</em>
    </div>
  </div>,
  <div key="quote" className="pt-quo">
    <div className="t">
      <b>Partner Quote</b>
      <span className="pt-st pd">Fixed Price</span>
    </div>
    <div className="r">
      <span>Website Design</span>
      <i />
    </div>
    <div className="r">
      <span>Development</span>
      <i className="s" />
    </div>
    <div className="r">
      <span>Launch Support</span>
      <i className="xs" />
    </div>
    <div className="tm">
      <Icon name="clock" />
      Ready within 2 business days
    </div>
  </div>,
  <div key="staging" className="pt-stg">
    <div className="u">
      <i />
      <i />
      <i />
      <span>
        <Icon name="lock" />
        staging.youragency.com
      </span>
    </div>
    <div className="pg">
      <span className="pt-ylogo sm">
        <b />
        Your Agency
      </span>
      <span className="hl" />
      <span className="hl s" />
      <span className="bx" />
    </div>
    <span className="ch">
      <Icon name="eye-off" />
      No Naxified credits
    </span>
  </div>,
  <div key="launch" className="pt-lch">
    <div className="lv">
      <i />
      Live<small>youragency.com/client</small>
    </div>
    <div className="dc">
      <span className="n-ic sm">
        <Icon name="file-text" />
      </span>
      <span>
        <b>Handover Guide</b>
        <small>Prepared by Your Agency</small>
      </span>
    </div>
  </div>,
];

// From Brief To Launch, Under Your Name: four step cards, each with what the partner does (You) and what we do
// behind the scenes (We), joined by a dashed line; the last, launch, in Glow. Once seen (RevealOnView), the line
// draws itself from the first step to the last and each card's picture settles in after its card.
export function WhiteLabelSteps() {
  const last = WHITE_LABEL_STEPS.length - 1;
  return (
    <section className="n-sec mi" aria-label="How white label works">
      <RevealOnView items=".pt-hw4, .pt-s4" />
      <div className="n-w">
        <div className="n-hd n-r">
          <div>
            <span className="s-tag">
              <i />
              How White Label Works
            </span>
            <h2 className="n-h2">
              From Brief To Launch,
              <br />
              <span className="n-mu" data-two="">
                Under Your Name.
              </span>
            </h2>
          </div>
          <div className="rt">
            <p className="n-lead">Four steps from the first call to launch day. You stay the face of the project. We do the work quietly behind you.</p>
          </div>
        </div>
        <div className="pt-hw4">
          {WHITE_LABEL_STEPS.map((step, i) => (
            <article key={step.title} className={i === last ? "pt-s4 on n-r" : "pt-s4 n-r"} style={{ "--d": i } as CSSProperties}>
              <div className="pt-vz" aria-hidden="true">
                {PICTURES[i]}
              </div>
              <div className="bd">
                <span className="nn">Step {String(i + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <ul className="pt-who">
                  <li className="y">
                    <em>You</em>
                    {step.you}
                  </li>
                  <li className="n">
                    <em>We</em>
                    {step.we}
                  </li>
                </ul>
              </div>
            </article>
          ))}
        </div>
        <p className="pt-hw4-note n-r">
          <Icon name="eye-off" />
          <span>
            Your client only sees the <b className="y">You</b> side. Everything marked <b className="n">We</b> happens behind the scenes.
          </span>
        </p>
      </div>
    </section>
  );
}
