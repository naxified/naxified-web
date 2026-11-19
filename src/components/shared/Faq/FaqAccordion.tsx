"use client";

import { useState } from "react";
import type { FaqItem } from "@/content/home/faq";

type FaqAccordionProps = { items: FaqItem[] };

// One answer open at a time; the first is open on load, like the design. Clicking the open
// question closes it. Every answer stays in the page so it can slide open and shut (CSS); a closed one is
// inert, so it is out of the tab order and hidden from screen readers.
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
              {/* a plus whose upright bar turns away to leave a minus */}
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="aw" id={`faq-a-${i}`} inert={!isOpen}>
              <div>
                <p className="a">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
