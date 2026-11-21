import type { CSSProperties } from "react";
import Image from "next/image";
import aboutStockPlanning from "@/assets/about/stock-planning.webp";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { MISSION, PROMISES, VISION, type Statement } from "@/content/about/mission";
import { SITE } from "@/content/site";

// One statement, word by word: each word rises in after the one before (--i) once its row scrolls into view.
function StatementRow({ statement }: { statement: Statement }) {
  const lead = statement.lead.split(" ");
  const rest = statement.rest.split(" ");
  return (
    <div className="xm-row">
      <div className="xm-lb">
        <b>{statement.number}</b>
        <span>{statement.label}</span>
      </div>
      <p className="xm-st">
        {[...lead, ...rest].map((word, i) => (
          <span key={i}>
            {i > 0 && " "}
            <span className={i < lead.length ? "w" : "w mu"} style={{ "--i": i } as CSSProperties}>
              {word}
            </span>
          </span>
        ))}
      </p>
    </div>
  );
}

// 4 Mission and vision, on the Ink ground: the two statements around a wide photo, then the four promises.
export function Mission() {
  return (
    <section className="xm" id="mission" aria-labelledby="xm-h">
      <div className="ax-w">
        <div className="xm-hd">
          <div>
            <span className="xa-lb">
              <i className="g-dia" />
              Mission And Vision
            </span>
            <h2 id="xm-h">
              What Drives Us,
              <br />
              <span className="mu">And Where We’re Headed.</span>
            </h2>
          </div>
          <p>
            We bring brand, design, development, search and automation together, so growing businesses can stop juggling five vendors and follow a single plan.
          </p>
        </div>
        <StatementRow statement={MISSION} />
      </div>
      <figure className="xm-ph">
        <Image src={aboutStockPlanning} alt="A team planning a project together at a wall of sticky notes" sizes="100vw" />
        <figcaption>Plan, design, build, grow.</figcaption>
      </figure>
      <div className="ax-w">
        <StatementRow statement={VISION} />
        <div className="xm-pt">
          <strong>
            What You Can <span className="mu">Count On.</span>
          </strong>
          <a className="btn btn-glow" href={SITE.links.bookCall} target="_blank" rel="noopener noreferrer">
            Book A Free Call
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-arrow-up-right" />
              </svg>
            </span>
          </a>
        </div>
        <div className="xm-pr">
          {PROMISES.map((promise) => (
            <div key={promise.title}>
              <h3>{promise.title}</h3>
              <p>{promise.text}</p>
            </div>
          ))}
        </div>
      </div>
      <RevealOnView items=".xm-row" margin="-12%" />
    </section>
  );
}
