import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import { SEO_PLAN_EXAMPLE as EX, SEO_PLANS } from "@/content/services/seoPlans";
import { AI_TOOLS, PLAN_LOGOS } from "./logos";

const QUESTION = SEO_PLANS[1]?.look[0] ?? "";

// the answer, word by word, so it can stream in; the name is one piece, its sentence ending after it
const WORDS = [
  ...EX.answerLead.split(" ").map((text) => ({ text, name: false })),
  { text: EX.name, name: true },
  ...EX.answerRest.split(" ").map((text) => ({ text, name: false })),
];

// the assistant's mark: a plain four-point spark, no one product's
function Spark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5c.5 4.8 2.2 6.9 7.5 9.5-5.3 2.6-7 4.7-7.5 9.5-.5-4.8-2.2-6.9-7.5-9.5 5.3-2.6 7-4.7 7.5-9.5Z" />
    </svg>
  );
}

// The AEO example: an AI assistant (no one product's look) is asked for an emergency plumber. The question types
// itself into the box and is sent, the answer streams in naming the example business with the right details, the details tick, and the four
// AI tools it is checked in tick one by one. Decoration: the panel says the same in words. `compact` (the SEO & AEO
// example) keeps the question and the answer only.
export function AnswerMock({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "am am-c" : "am"}>
      <div className="am-top">
        <span className="am-ai">
          <Spark />
        </span>
        <b>AI Answer</b>
        <span className="am-chk">
          {compact ? null : <small>Checked In</small>}
          {AI_TOOLS.map((tool, index) => (
            <span key={tool} className="lo" style={{ "--i": index } as CSSProperties}>
              <Image src={PLAN_LOGOS[tool].src} alt="" />
              <svg aria-hidden="true">
                <use href="#i-check" />
              </svg>
            </span>
          ))}
        </span>
      </div>
      <div className="am-body">
        {compact ? null : (
          <span className="am-hi">
            <Spark />
            Ask anything
          </span>
        )}
        <p className="am-q">{QUESTION}</p>
        <div className="am-a">
          <span className="am-dots">
            <i />
            <i />
            <i />
          </span>
          <p className="am-txt">
            {WORDS.map((word, index) => (
              <Fragment key={index}>
                <span style={{ "--w": index } as CSSProperties}>
                  {word.name ? (
                    <>
                      <b className="nm">{word.text}</b>.
                    </>
                  ) : (
                    word.text
                  )}
                </span>{" "}
              </Fragment>
            ))}
          </p>
          {compact ? null : (
            <>
              <span className="am-src">
                <span className="fv">{EX.initial}</span>
                {EX.site}
              </span>
              <ul className="am-facts">
                {EX.facts.map((fact, index) => (
                  <li key={fact} style={{ "--i": index } as CSSProperties}>
                    <svg aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    {fact}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
      {compact ? null : (
        <div className="am-in">
          <span className="ph">Ask a follow-up</span>
          <span className="ty">
            {QUESTION}
            <i />
          </span>
          <span className="sd">
            <svg aria-hidden="true">
              <use href="#i-send" />
            </svg>
          </span>
        </div>
      )}
    </div>
  );
}
