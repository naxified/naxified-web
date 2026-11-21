"use client";

import { useState } from "react";
import type { FaqItem } from "@/content/home/faq";

// The contact page's questions, one open at a time, the first open to start (the artboard's accordion). Each
// answer stays in the page while closed, so search engines and the FAQ markup still read it.
export function ContactFaq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="xc-acc">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <div key={item.question} className={on ? "qi on" : "qi"}>
            <h3>
              <button type="button" className="qb" aria-expanded={on} aria-controls={`xc-qa${i}`} onClick={() => setOpen(on ? -1 : i)}>
                {item.question}
                <span className="pm">
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-plus" />
                  </svg>
                </span>
              </button>
            </h3>
            <p className="qa" id={`xc-qa${i}`} hidden={!on}>
              {item.answer}
            </p>
          </div>
        );
      })}
    </div>
  );
}
