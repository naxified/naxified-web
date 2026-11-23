import type { CSSProperties } from "react";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { SEO_NON_PROMISES, SEO_PROMISES, SEO_PROMISE_SIGN_OFF } from "@/content/services/seoPromise";
import { promiseTimeline } from "@/lib/promiseTimeline";
import { Signature } from "./Signature";

const TIMELINE = promiseTimeline(SEO_PROMISES.length, SEO_NON_PROMISES.length);
const at = (seconds = 0) => ({ "--t": seconds }) as CSSProperties;

// The tick, as one stroke (the sprite's check is the outline of this same line), so it can be written in.
function Tick() {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true">
      <path d="M40 144l56 56L224 72" pathLength={1} fill="none" stroke="currentColor" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// SEO & AEO, "What We Promise, And What Nobody Can." The canvas's two cards, played once they scroll into view (asked
// by the client; RevealOnView marks each list "in"). The promise card is written like a contract: each promise in
// turn, its divider drawn, its tick written and its line inked left to right; then the card is signed at its foot
// and the "In Writing" seal comes down on it, its ring turning slowly afterwards. The other card makes each claim
// look like a promise, ticked, then strikes it through, turns the tick into a cross and brings up the truth under
// it. Each part's moment comes from promiseTimeline, written as --t. Without JavaScript, or with reduced motion,
// the cards stand as drawn.
export function SeoPromise() {
  return (
    <section className="n-sec mi sx6" aria-label="Straight answers">
      <div className="n-w">
        <div className="n-hd n-r">
          <div>
            <span className="s-tag">
              <i />
              Straight Answers
            </span>
            <h2 className="n-h2">
              What We Promise,
              <br />
              <span className="n-mu" data-two>
                And What Nobody Can.
              </span>
            </h2>
          </div>
          <div className="rt">
            <p className="n-lead">SEO and AI search attract big promises. Here is what you can hold us to, and what no honest agency should guarantee.</p>
          </div>
        </div>
        <RevealOnView items=".s6-pm ul" margin="-30%" />
        <div className="s6-pm">
          <article className="ys n-r" style={{ "--seal": TIMELINE.seal } as CSSProperties}>
            <span className="sl" aria-hidden="true">
              <span className="ink" />
              <svg className="rg" viewBox="0 0 132 132">
                <defs>
                  <path id="s6-sc" d="M66,66 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0" />
                </defs>
                <text fontSize="9.6" fontWeight="600" fill="currentColor">
                  <textPath href="#s6-sc" textLength="296" lengthAdjust="spacing">
                    NAXIFIED · OUR PROMISE · IN WRITING ·
                  </textPath>
                </text>
              </svg>
              <svg viewBox="0 0 132 132">
                <circle cx="66" cy="66" r="63" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="66" cy="66" r="35" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <path d="M53 66.5l9 9 18-19" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="hh">
              <small>You Can Hold Us To</small>
              <h3>What We Promise.</h3>
            </div>
            <ul>
              {SEO_PROMISES.map((promise, index) => (
                <li key={promise} style={at(TIMELINE.promises[index])}>
                  <i aria-hidden="true">
                    <Tick />
                  </i>
                  <b>
                    <span>{promise}</span>
                  </b>
                </li>
              ))}
            </ul>
            <div className="sg" style={at(TIMELINE.sign)}>
              <p className="fd">
                <small>{SEO_PROMISE_SIGN_OFF.signedBy}</small>
                <Signature />
              </p>
              <p className="fd dt">
                <small>{SEO_PROMISE_SIGN_OFF.dateLabel}</small>
                <b>
                  <span>{SEO_PROMISE_SIGN_OFF.date}</span>
                </b>
              </p>
            </div>
          </article>
          <article className="no n-r" style={{ "--d": "1" } as CSSProperties}>
            <div className="hh">
              <small>Nobody Honest Can Promise</small>
              <h3>What We Will Not Promise.</h3>
            </div>
            <ul>
              {SEO_NON_PROMISES.map(({ claim, truth }, index) => (
                <li key={claim} style={at(TIMELINE.claims[index])}>
                  <i aria-hidden="true">
                    <span className="was">
                      <Tick />
                    </span>
                    <svg aria-hidden="true">
                      <use href="#i-x" />
                    </svg>
                  </i>
                  <div>
                    <b>
                      <s>{claim}</s>
                    </b>
                    <span>{truth}</span>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
