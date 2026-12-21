import type { CSSProperties } from "react";
import Link from "next/link";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { PARTNER_PROGRAMS, PARTNER_SERVICES } from "@/content/partners/programs";
import { Icon } from "../Icon";

// Pick The Way That Fits How You Work: the two programs as cards (white label on Ink, affiliate on Mist), and
// the six services both programs cover. Each card's button scrolls to the application with its program
// chosen (ApplyForm reads data-program). Once seen (RevealOnView), each card fills in and the services follow.
export function ProgramPaths() {
  return (
    <section className="n-sec wh" aria-label="Choose your partnership" id="paths">
      <div className="n-w">
        <div className="n-hd n-r">
          <div>
            <span className="s-tag">
              <i />
              Two Ways To Partner
            </span>
            <h2 className="n-h2">
              Pick The Way
              <br />
              <span className="n-mu" data-two="">
                That Fits How You Work.
              </span>
            </h2>
          </div>
          <div className="rt">
            <p className="n-lead">
              Sell our work as your own and keep the margin, or simply introduce a client and get paid when they pay. Both are free to join.
            </p>
          </div>
        </div>
        <RevealOnView items=".pt-ph, .pt-ck, .pt-earn, .pt-best, .pt-path > .btn, .pt-svcs" margin="-12%" />
        <div className="pt-paths">
          {PARTNER_PROGRAMS.map((program, i) => {
            const dark = program.key === "white-label";
            return (
              <article key={program.key} className={`pt-path ${dark ? "ink" : "lt"} n-r`} style={{ "--d": i } as CSSProperties}>
                <div className="pt-ph">
                  <span className={`n-ic lg ${dark ? "dk" : "gl"}`}>
                    <Icon name={program.icon} />
                  </span>
                  <span className="pt-no">{program.number}</span>
                </div>
                <span className="n-k">{program.name}</span>
                <h3>
                  {program.title[0]}
                  <br />
                  {program.title[1]}
                </h3>
                <p className="ds">{program.description}</p>
                <ul className="pt-ck">
                  {program.checks.map((check) => (
                    <li key={check}>
                      <Icon name="check" />
                      {check}
                    </li>
                  ))}
                </ul>
                <div className="pt-earn">
                  <small>You Earn</small>
                  <b>{program.earn}</b>
                </div>
                <div className="pt-best">
                  <span>Best For</span>
                  {program.bestFor.map((who) => (
                    <em key={who}>{who}</em>
                  ))}
                </div>
                <a className={`btn ${dark ? "btn-glow" : "btn-forest"}`} href="#apply" data-program={program.key}>
                  {program.cta}
                  <span className="ic">
                    <Icon name="arrow-up-right" />
                  </span>
                </a>
              </article>
            );
          })}
        </div>
        <div className="pt-svcs n-r">
          <div className="pt-svcs-t">
            <span className="n-k">Ready To Resell Or Refer</span>
            <p>All six services are open to both programs.</p>
          </div>
          <div className="pt-sl">
            {PARTNER_SERVICES.map((service) => (
              <Link prefetch={false} key={service.name} href={service.href}>
                <span className="n-ic sm">
                  <Icon name={service.icon} />
                </span>
                {service.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
