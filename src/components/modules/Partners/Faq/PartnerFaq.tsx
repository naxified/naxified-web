"use client";

import { useState } from "react";
import type { FaqItem } from "@/content/home/faq";

// The partnership questions, one open at a time, the first open to start (the artboard's accordion). Each
// answer stays in the page while closed, so search engines and the FAQ markup still read it.
export function PartnerFaq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="n-r">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <div key={item.question} className={on ? "n-fq on" : "n-fq"}>
            <h3 style={{ margin: 0 }}>
              <button type="button" aria-expanded={on} aria-controls={`pt-qa${i}`} onClick={() => setOpen(on ? -1 : i)}>
                {item.question}
                <span className="pm">
                  <svg aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </button>
            </h3>
            <div className="qa" id={`pt-qa${i}`} hidden={!on}>
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
