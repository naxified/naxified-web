import type { CSSProperties } from "react";
import Image from "next/image";
import { SEO_PLAN_EXAMPLE as EX, SEO_PLANS } from "@/content/services/seoPlans";
import { PLAN_LOGOS } from "./logos";

const QUERY = SEO_PLANS[0]?.look[0] ?? "";

// the map's streets, in its 300 × 200 units
const STREETS = [
  "M-10 150 C 60 140, 120 90, 310 70",
  "M40 -10 C 60 60, 90 140, 120 210",
  "M180 -10 C 190 70, 230 130, 310 160",
  "M-10 60 C 80 70, 160 40, 310 20",
];

// The SEO example: a search for an emergency plumber. The query types itself, the map pack comes in with the
// example business third, then it rises to first and its result shows under the map. Decoration: the panel says
// the same in words. `compact` (the SEO & AEO example) keeps the search and the map pack only.
export function SearchMock({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "sm sm-c" : "sm"}>
      <div className="sm-bar">
        <span className="sm-g">
          <Image src={PLAN_LOGOS.google.src} alt="" />
        </span>
        <span className="sm-q">
          <span className="ty">
            {QUERY}
            <i />
          </span>
        </span>
        <svg aria-hidden="true">
          <use href="#i-search" />
        </svg>
      </div>
      <div className="sm-pack">
        <div className="sm-map">
          <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect className="pk" x="196" y="96" width="70" height="46" rx="10" />
            <path className="rv" d="M-10 196 C 70 170, 120 186, 160 210" />
            {STREETS.map((d) => (
              <path key={d} d={d} />
            ))}
          </svg>
          <span className="pin me" style={{ "--x": "58%", "--y": "38%" } as CSSProperties}>
            <Image src={PLAN_LOGOS.gmaps.src} alt="" />
          </span>
          <span className="pin" style={{ "--x": "24%", "--y": "62%", "--i": 1 } as CSSProperties} />
          <span className="pin" style={{ "--x": "82%", "--y": "70%", "--i": 2 } as CSSProperties} />
          <span className="sm-you" />
        </div>
        <div className="sm-places">
          <small>Places</small>
          <div className="sm-rank">
            <span className="sm-ix">
              <i>1</i>
              <i>2</i>
              <i>3</i>
            </span>
            <ul className="sm-list">
              <li className="me">
                <span className="tx">
                  <b>{EX.name}</b>
                  <span className="rt">
                    {EX.rating}
                    <span className="st" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <svg key={star}>
                          <use href="#i-star-f" />
                        </svg>
                      ))}
                    </span>
                    ({EX.reviews})
                  </span>
                  <span className="hr">Plumber · {EX.hours}</span>
                </span>
                <span className="up">
                  <svg aria-hidden="true">
                    <use href="#i-arrow-up-right" />
                  </svg>
                  No. 1
                </span>
              </li>
              {[2, 3].map((place) => (
                <li key={place} className="ot">
                  <span className="tx">
                    <i />
                    <i />
                    <i />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {compact ? null : (
        <div className="sm-org">
          <span className="fv">{EX.initial}</span>
          <span className="tx">
            <small>
              {EX.site} <span>› emergency-plumber</span>
            </small>
            <b>{EX.resultTitle}</b>
            <span>{EX.resultText}</span>
          </span>
        </div>
      )}
    </div>
  );
}
