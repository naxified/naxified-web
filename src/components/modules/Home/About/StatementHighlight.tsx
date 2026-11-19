"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { litWindow, litWord, pinProgress } from "@/lib/scrollProgress";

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
    if (!section) return;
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
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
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
