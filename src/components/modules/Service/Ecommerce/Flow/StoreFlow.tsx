import type { CSSProperties } from "react";
import { ECOM_RECOVERY, ECOM_STAGES, ECOM_TEST_ORDER } from "@/content/services/ecomProcess";
import { checkAt } from "@/lib/scrollProgress";
import { StoreScroll } from "./StoreScroll";

function Icon({ name }: { name: string }) {
  return (
    <svg className="ico" aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

// the test orders tick through the Build stage, the cart recovery last
const CHECKS = [...ECOM_TEST_ORDER, ECOM_RECOVERY];
const at = (index: number) => checkAt(index, CHECKS.length, 0.5, 0.76).toFixed(4);

// E-commerce, "Four Steps To Your First Order" (asked by the client, in place of the artboard's long list beside the
// checklist): one pinned scroll story. On the left a stepper: the stage on show opens with its parts and the decision
// that is yours, the line filling as you scroll. On the right the staging store's test orders: waiting through Plan and
// Design, ticking one by one through Build, and at Launch the store goes live. Without JavaScript, or with reduced
// motion, every stage stands open and every check passed.
export function StoreFlow() {
  return (
    <StoreScroll stages={ECOM_STAGES.length}>
      <div className="sf-card">
        <ol className="sf-steps">
          {ECOM_STAGES.map((stage, index) => (
            <li key={stage.name} className={`s${index}`}>
              <span className="nd" aria-hidden="true">
                <b>{String(index + 1).padStart(2, "0")}</b>
                <Tick />
              </span>
              <div className="bx">
                <small className="sn">Step {String(index + 1).padStart(2, "0")}</small>
                <h3>{stage.name}</h3>
                <div className="more">
                  <div>
                    <p>{stage.text}</p>
                    <div className="pt">
                      {stage.parts.map((part) => (
                        <span key={part}>{part}</span>
                      ))}
                    </div>
                    <div className="gt">
                      <Icon name="badge-check" />
                      <small>{stage.gate}</small>
                      <b>{stage.gateValue}</b>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <aside className="sf-store">
          <div className="hd">
            <span className="url" aria-hidden="true">
              <span className="stg">staging.yourstore.com</span>
              <span className="lv">yourstore.com</span>
            </span>
            <span className="state" aria-hidden="true">
              <span className="s0">Planning</span>
              <span className="s1">Designing</span>
              <span className="s2">Testing</span>
              <span className="s3">Live</span>
            </span>
          </div>
          <small className="lb">Before Launch</small>
          <h3>Test Orders, Start To Finish.</h3>
          <p>We place test orders on the staging store and check every step your customer goes through.</p>
          <ol className="chk">
            {CHECKS.map((check, index) => (
              <li key={check.name} className={index === CHECKS.length - 1 ? "rc" : undefined} style={{ "--t": at(index) } as CSSProperties}>
                <span className="ti" aria-hidden="true">
                  <Icon name={check.icon} />
                </span>
                <span className="nm">
                  {index === CHECKS.length - 1 ? <small>If a shopper leaves</small> : null}
                  {check.name}
                </span>
                <em>
                  <span className="wt" aria-hidden="true">
                    Waiting
                  </span>
                  <span className="ok">
                    <Tick />
                    Checked
                  </span>
                </em>
              </li>
            ))}
          </ol>
          <p className="ft">
            <span className="go" aria-hidden="true">
              <Icon name="rocket" />
            </span>
            The store goes live only when every test order goes through.
          </p>
        </aside>
      </div>
    </StoreScroll>
  );
}
