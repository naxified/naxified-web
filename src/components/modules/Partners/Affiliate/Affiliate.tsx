import type { CSSProperties } from "react";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { AFFILIATE_STEPS } from "@/content/partners/affiliate";
import { Icon } from "../Icon";
import { EarningsCalculator } from "./EarningsCalculator";

// Refer A Client, Earn 20% Of The Project: the three affiliate steps beside the earnings calculator. Once seen
// (RevealOnView), a referral travels down the steps from joining to the wallet, where its commission drops in, and
// the calculator's sliders glide into place on their own (EarningsCalculator).
export function Affiliate() {
  return (
    <section className="n-sec wh" aria-label="Affiliate partner" id="affiliate">
      <div className="n-w">
        <div className="n-hd n-r">
          <div>
            <span className="s-tag">
              <i />
              Affiliate Partner
            </span>
            <h2 className="n-h2">
              Refer A Client.
              <br />
              <span className="n-mu" data-two="">
                Earn 20% Of The Project.
              </span>
            </h2>
          </div>
          <div className="rt">
            <p className="n-lead">
              Know a business that needs a new website, a brand or more leads? Introduce them. We handle the call, the work and the support, and pay you when
              they pay us.
            </p>
          </div>
        </div>
        <RevealOnView items=".pt-as, .pt-calc" margin="-25%" />
        <div className="pt-af">
          <ol className="pt-as">
            {AFFILIATE_STEPS.map((step, i) => (
              <li key={step.title} className="n-r" style={{ "--d": i } as CSSProperties}>
                <span className="n-ic gl">
                  <Icon name={step.icon} />
                </span>
                <div>
                  <em>Step {i + 1}</em>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <EarningsCalculator />
        </div>
      </div>
    </section>
  );
}
