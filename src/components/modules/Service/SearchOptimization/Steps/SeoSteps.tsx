import type { CSSProperties } from "react";
import Image from "next/image";
import { AutoStory } from "@/components/shared/AutoStory/AutoStory";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { SEO_BUILD_ADDS, SEO_REPORT_MONTHS, SEO_STEPS } from "@/content/services/seoSteps";

const MONTHS = Array.from({ length: SEO_REPORT_MONTHS }, (_, index) => String(index + 1).padStart(2, "0"));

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
        {/* the staircase plays as a whole (the list), two by two and on a phone card by card; then the spans */}
        <RevealOnView items=".s6-sc > ol, .s6-sc > ol > li, .s6-sc .bk" margin="-10%" />
        {/* then, while Report is on screen, the monthly loop: a month at a time, Build's work runs along the span to
            Report, Report's month and bar come in, and the report's next priorities run back to Build */}
        <AutoStory className="s6-sc" steps={SEO_REPORT_MONTHS} stepMs={3600} holdStart={2400} holdEnd={6000} watch=".c4">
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
                {index === 2 && (
                  <div className="ad">
                    <small>Added Monthly</small>
                    <ul>
                      {SEO_BUILD_ADDS.map((add) => (
                        <li key={add}>{add}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {index === 3 && (
                  // a year of monthly reports, a bar a month (the approval above already says it in words)
                  <div className="mo" aria-hidden="true">
                    <small>Month</small>
                    <b>
                      {MONTHS.map((month) => (
                        <i key={month}>{month}</i>
                      ))}
                    </b>
                    <span className="pp">
                      {MONTHS.map((month, at) => (
                        <i key={month} style={{ "--k": String(at) } as CSSProperties} />
                      ))}
                    </span>
                  </div>
                )}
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
              <i className="lt" aria-hidden="true">
                <b className="go" />
                <b className="bc" />
              </i>
            </span>
          </div>
        </AutoStory>
      </div>
    </section>
  );
}
