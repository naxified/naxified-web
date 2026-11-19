"use client";

import { useState } from "react";
import type { FaqItem } from "@/content/home/faq";

type FaqAccordionProps = { items: FaqItem[] };

// One answer open at a time; the first is open on load, like the design. Clicking the open
// question closes it.
export function FaqAccordion({ items }: FaqAccordionProps) {
  const [open, setOpen] = useState(0);

  return (
    <div className="g-acc" style={{ position: "absolute", left: "434px", top: "-12px", width: "784px", margin: "0px", gridArea: "auto" }}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question} className={isOpen ? "g-q on" : "g-q"}>
            <button type="button" aria-expanded={isOpen} aria-controls={`faq-a-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span className="qt">
                <span className="qn">{String(i + 1).padStart(2, "0")}</span>
                {item.question}
              </span>
              <i>
                <svg className="ico" aria-hidden="true">
                  <use href={isOpen ? "#i-minus" : "#i-plus"} />
                </svg>
              </i>
            </button>
            {isOpen && (
              <p className="a" id={`faq-a-${i}`}>
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
