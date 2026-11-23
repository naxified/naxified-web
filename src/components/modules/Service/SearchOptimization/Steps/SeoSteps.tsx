import type { CSSProperties } from "react";
import Image from "next/image";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { SEO_STEPS } from "@/content/services/seoSteps";

// SEO & AEO page, "Set Up Once, Then Better Every Month" (the artboard's .s6-sc): the four steps rising like a
// staircase, Audit and Fix once at the start, Build and Report every month, with the two spans under them.
export function SeoSteps() {
  return (
    <section className="n-sec mi sx6" aria-label="How it works">
      <div className="n-w">
        <div className="n-hd n-r">
          <div>
            <span className="s-tag">
              <i />
              How It Works
            </span>
            <h2 className="n-h2">
              Set Up Once,
              <br />
              <span className="n-mu" data-two>
                Then Better Every Month.
              </span>
            </h2>
          </div>
          <div className="rt">
            <p className="n-lead">SEO and AEO are steady work, not a one-time fix. The first two steps set the base. The last two repeat every month.</p>
          </div>
        </div>
        <RevealOnView items=".s6-sc .gt, .s6-sc .bk" margin="-10%" />
        <div className="s6-sc">
          <ol>
            {SEO_STEPS.map((step, index) => (
              <li key={step.title} className={`c${index + 1} n-r`} style={{ "--d": String(index) } as CSSProperties}>
                <div className="tx">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <div className="us">
                    <small>{step.with}</small>
                    <span>
                      {step.tools.map((tool) => (
                        <i key={tool.name}>
                          <Image src={tool.logo} alt={tool.name} />
                        </i>
                      ))}
                    </span>
                  </div>
                </div>
                <div className="gt">
                  <svg className="" aria-hidden="true">
                    <use href="#i-badge-check" />
                  </svg>
                  <span>
                    <small>{step.you.verb}</small>
                    {step.you.what}
                  </span>
                </div>
                <span className="nb" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ol>
          <div className="bk">
            <span className="o">
              <svg className="" aria-hidden="true">
                <use href="#i-rocket" />
              </svg>
              Once, At The Start
            </span>
            <span className="m">
              <svg className="" aria-hidden="true">
                <use href="#i-repeat" />
              </svg>
              Every Month, Each Report Sets The Next Priorities
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
