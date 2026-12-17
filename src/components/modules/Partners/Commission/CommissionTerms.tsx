import type { CSSProperties } from "react";
import { CountUp } from "@/components/shared/CountUp/CountUp";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { COMMISSION_HEADLINE, COMMISSION_RATE, COMMISSION_TERMS, PAYOUT_JOURNEY } from "@/content/partners/affiliate";
import { Icon } from "../Icon";

// Clear Rules, No Surprises: the commission in five terms (the rate itself large, in Glow, counting up as it
// comes into view) and the referral's journey from introduction to payout, the last stop lit, standing still
// (its scroll-driven line was removed on the client's word, 17 Dec). Each term acts its rule out once seen (RevealOnView).
export function CommissionTerms() {
  const last = PAYOUT_JOURNEY.length - 1;
  const rate = Math.round(COMMISSION_RATE * 100);
  return (
    <section className="n-sec mi" aria-label="How commission works">
      <div className="n-w">
        <div className="n-hd n-r">
          <div>
            <span className="s-tag">
              <i />
              How Commission Works
            </span>
            <h2 className="n-h2">
              Clear Rules,
              <br />
              <span className="n-mu" data-two="">
                No Surprises.
              </span>
            </h2>
          </div>
          <div className="rt">
            <p className="n-lead">
              Everything below is in the short partner agreement you sign when you join, so you always know what you will be paid and when.
            </p>
          </div>
        </div>
        <RevealOnView items=".pt-t" margin="-12%" />
        <div className="pt-terms">
          <div className="pt-t hi n-r" style={{ "--d": 0 } as CSSProperties}>
            <span className="pt-tn">
              <span className="sr-only">{rate}%</span>
              <CountUp value={rate} />
              <sup aria-hidden="true">%</sup>
            </span>
            <div className="pt-eg">
              <span>{COMMISSION_HEADLINE.example.project}</span>
              <Icon name="arrow-right" />
              <b>{COMMISSION_HEADLINE.example.earned}</b>
            </div>
            <h3>{COMMISSION_HEADLINE.title}</h3>
            <p>{COMMISSION_HEADLINE.text}</p>
          </div>
          {COMMISSION_TERMS.map((term, i) => (
            <div key={term.title} className="pt-t n-r" style={{ "--d": i + 1 } as CSSProperties}>
              <span className="n-ic">
                <Icon name={term.icon} />
              </span>
              <h3>{term.title}</h3>
              <p>{term.text}</p>
            </div>
          ))}
        </div>
        {/* stands still with every stop shown (client, 17 Dec: "black scroll animation er dorkar nai") */}
        <div className="pt-jr n-r" data-no-reveal>
          <div className="pt-jr-t">
            <span className="n-k">From Introduction To Payout</span>
            <p>
              <Icon name="bell" />
              We email you at every step, so you always know where your referral is.
            </p>
          </div>
          <ol>
            {PAYOUT_JOURNEY.map((stop, i) => (
              <li key={stop.title} className={i === last ? "on" : undefined}>
                <span className="d">
                  <Icon name={stop.icon} />
                </span>
                <em>{stop.when}</em>
                <b>{stop.title}</b>
                <small>{stop.text}</small>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
