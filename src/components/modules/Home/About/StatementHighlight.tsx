"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";

type StatementHighlightProps = {
  // The statement in order: words, and the photo pills (rendered on the server) between them.
  parts: ReadonlyArray<string | ReactNode>;
};

// The About statement pins while the page scrolls past it (CSS: the section is 1700px tall and its
// content is sticky); here the heading gradient moves from word to word with the scroll, line by line.
// After the last word the page scrolls on. The first word is lit before any scroll, as on the artboard.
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
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      // The last tenth of the travel holds the final word before the section scrolls away.
      setLit(Math.min(wordCount - 1, Math.floor(Math.min(0.9999, progress / 0.9) * wordCount)));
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
            <span className={wordIndex[i] === lit ? "n-w on" : "n-w"}>{part}</span>
            {space}
          </Fragment>
        );
      })}
    </p>
  );
}
