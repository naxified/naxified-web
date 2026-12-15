"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { litWindow, litWord, pinProgress } from "@/lib/scrollProgress";
import { onScrollFrame } from "@/lib/scrollFrame";

// Below the laptop layout the statement does not pin or move (the client did not want it on phones); the CSS
// drops the pin at the same width.
const STILL = "(max-width: 1023px)";

type StatementHighlightProps = {
  // The statement in order: words, and the photo pills (rendered on the server) between them.
  parts: ReadonlyArray<string | ReactNode>;
};

// The About statement pins while the page scrolls past it (CSS: the section is 2200px tall and its
// content is sticky); here the heading gradient moves through it a few words at a time with the scroll.
// After the last word the page scrolls on. The first words are lit before any scroll.
export function StatementHighlight({ parts }: StatementHighlightProps) {
  const para = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);
  const wordCount = parts.filter((part) => typeof part === "string").length;

  useEffect(() => {
    const section = para.current?.closest("section");
    // on phones and tablets the statement stands still, its first words lit (asked by the client, 15 Dec)
    if (!section || window.matchMedia(STILL).matches) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      setLit(litWord(pinProgress(rect.top, rect.height, window.innerHeight), wordCount));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    const offScroll = onScrollFrame(measure);
    window.addEventListener("resize", schedule);
    return () => {
      offScroll();
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [wordCount]);

  // A few words are lit at a time (asked by the client), moving on one word per step.
  const lit3 = litWindow(lit, wordCount);
  const isLit = (word: number) => word >= lit3.from && word <= lit3.to;

  // Each part's word number (for a pill, the number of the word before it).
  const wordIndex = parts.map((_, i) => parts.slice(0, i + 1).filter((part) => typeof part === "string").length - 1);

  return (
    <p className="big" ref={para}>
      {parts.map((part, i) => {
        const space = i < parts.length - 1 ? " " : null;
        if (typeof part !== "string") {
          return (
            <Fragment key={i}>
              {part}
              {space}
            </Fragment>
          );
        }
        return (
          <Fragment key={i}>
            <span className={isLit(wordIndex[i] ?? -1) ? "n-w on" : "n-w"}>{part}</span>
            {space}
          </Fragment>
        );
      })}
    </p>
  );
}
