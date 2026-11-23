"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { sectionNumber } from "@/lib/legal";
import { activeSection, documentProgress } from "@/lib/scrollProgress";

// Where a section counts as being read: a little under the scrolled header, below where a contents link lands it
// (112px, the smooth scroll's anchor offset and the sections' scroll-margin-top).
const READING_LINE = 160;

type LegalContentsProps = {
  sections: readonly { id: string; title: string }[];
  related: { name: string; href: string };
};

// The contents beside the document: every section, numbered as in the text, the one being read marked, and a
// thin line along them that fills as the document is read. Below 1024px they fold into an "On This Page" menu
// above the text that names the section being read, and close again once a section is picked (or on Escape).
// The text itself stays server-rendered; this only measures where the sections are and writes the result.
export function LegalContents({ sections, related }: LegalContentsProps) {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const track = useRef<HTMLSpanElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const article = document.querySelector<HTMLElement>(".lg-art");
    const targets = sections.map((section) => document.getElementById(section.id)).filter((el): el is HTMLElement => el !== null);
    if (!article || targets.length === 0) return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const atEnd = window.scrollY + viewport >= document.documentElement.scrollHeight - 4;
      const box = article.getBoundingClientRect();
      // the end of the document, not of the page: the last section is current once the article's end is in view
      const articleDone = box.bottom <= viewport;
      setCurrent(
        activeSection(
          targets.map((el) => el.getBoundingClientRect().top),
          READING_LINE,
          atEnd || articleDone,
        ),
      );
      track.current?.style.setProperty("--p", documentProgress(box.top, box.height, READING_LINE, viewport).toFixed(4));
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
  }, [sections]);

  return (
    <nav
      className={open ? "lg-toc open" : "lg-toc"}
      aria-label="On this page"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        toggle.current?.focus();
      }}
    >
      <div className="hd">
        <span className="lb">On This Page</span>
        <span className="ct">{sections.length} Sections</span>
      </div>
      {/* below 1024px the contents fold into this menu, which says where the reader is */}
      <button type="button" className="tg" ref={toggle} aria-expanded={open} aria-controls="lg-toc-ls" onClick={() => setOpen((was) => !was)}>
        <span className="tx">
          <span className="lb">On This Page</span>
          <span className="cur">
            <span className="n">{sectionNumber(Math.max(0, current))}</span>
            {sections[current]?.title}
          </span>
        </span>
        <span className="ch" aria-hidden="true">
          <svg className="ico">
            <use href="#i-chevron-down" />
          </svg>
        </span>
      </button>
      <div className="ls" id="lg-toc-ls">
        <span className="tr" ref={track} aria-hidden="true">
          <i />
        </span>
        <ol>
          {sections.map((section, i) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={i === current ? "on" : undefined}
                aria-current={i === current ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="n">{sectionNumber(i)}</span>
                <span className="t">{section.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <Link className="rel" href={related.href}>
        Also Read: {related.name}
        <svg className="ico" aria-hidden="true">
          <use href="#i-arrow-right" />
        </svg>
      </Link>
    </nav>
  );
}
