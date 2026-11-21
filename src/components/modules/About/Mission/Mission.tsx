import type { CSSProperties } from "react";
import Image from "next/image";
import aboutStockPlanning from "@/assets/about/stock-planning.webp";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { MISSION, PROMISES, VISION, type Statement } from "@/content/about/mission";
import { MissionStory } from "./MissionStory";
import { SITE } from "@/content/site";

// One statement, word by word: each word rises in after the one before (--i) once its row scrolls into view.
function StatementRow({ statement, kind }: { statement: Statement; kind: "m" | "v" }) {
  const lead = statement.lead.split(" ");
  const rest = statement.rest.split(" ");
  return (
    <div className={`xm-row ${kind}`}>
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

// The Naxified mark's four pieces, as polygons on its box (from the logo's own paths), and where each one
// starts out before the pieces come together: a shift (share of the box) and a turn.
const PIECES = [
  { clip: "58.1% 61.86%, 86.02% 0%, 100% 31%, 72.1% 92.86%", dx: "34%", dy: "-22%", turn: "14deg" },
  { clip: "0% 69%, 27.9% 7.14%, 41.9% 38.14%, 13.99% 100%", dx: "-34%", dy: "22%", turn: "-14deg" },
  { clip: "58.7% 0.79%, 69.42% 24.55%, 55.35% 55.76%, 30.55% 0.79%", dx: "-8%", dy: "-40%", turn: "-10deg" },
  { clip: "30.58% 75.45%, 44.65% 44.24%, 69.45% 99.21%, 41.3% 99.21%", dx: "12%", dy: "40%", turn: "10deg" },
];

// 4 Mission and vision, on the Ink ground. Asked by the client: the photo comes together in pieces inside the
// Naxified mark, with the mission beside it, and as the page scrolls the vision takes the mission's place
// (MissionStory pins it); then the four promises.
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
      </div>
      <MissionStory>
        <div className="ax-w xm-sg">
          <div className="xm-tx">
            <StatementRow statement={MISSION} kind="m" />
            <StatementRow statement={VISION} kind="v" />
          </div>
          <div className="xm-mk" role="img" aria-label="A team planning a project together at a wall of sticky notes, cut into the Naxified mark">
            {PIECES.map((piece) => (
              <div
                key={piece.clip}
                className="xm-pc"
                style={{ "--clip": `polygon(${piece.clip})`, "--dx": piece.dx, "--dy": piece.dy, "--turn": piece.turn } as CSSProperties}
              >
                <Image src={aboutStockPlanning} alt="" sizes="(max-width: 1023px) 90vw, 600px" />
              </div>
            ))}
          </div>
        </div>
      </MissionStory>
      <div className="ax-w">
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
          {PROMISES.map((promise, i) => (
            <div key={promise.title}>
              <span className="pn" aria-hidden="true">
                <span className="ic">
                  <svg>
                    <use href={`#i-${promise.icon}`} />
                  </svg>
                </span>
                {String(i + 1).padStart(2, "0")}
              </span>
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
