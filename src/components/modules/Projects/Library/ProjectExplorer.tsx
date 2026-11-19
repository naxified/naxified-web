"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { clampPage, pageCount, pageSlice } from "@/lib/pagination";
import { FolderIcon } from "./FolderIcon";

// Projects on one page of a folder (asked by the client: never more than six at once).
const PER_PAGE = 6;
const ALL = "all";

type Folder = { id: string; name: string; count: number };

type ProjectExplorerProps = {
  // "All Projects" first, then one folder per industry
  folders: Folder[];
  // the folder of each card, in card order
  cardFolders: string[];
  // the cards, rendered on the server
  cards: ReactNode[];
};

// The portfolio as a file system (asked by the client, instead of filter tabs): industry folders down the
// side, the open folder's projects as cards beside them, six to a page with numbered pages. Every card is in
// the HTML; the ones not on the open page are hidden.
export function ProjectExplorer({ folders, cardFolders, cards }: ProjectExplorerProps) {
  const [folder, setFolder] = useState(ALL);
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);

  const inFolder = cardFolders.map((f, i) => (folder === ALL || f === folder ? i : -1)).filter((i) => i >= 0);
  const pages = pageCount(inFolder.length, PER_PAGE);
  const current = clampPage(page, pages);
  const [start, end] = pageSlice(current, PER_PAGE, inFolder.length);
  const shown = new Set(inFolder.slice(start, end));
  const open = folders.find((f) => f.id === folder) ?? folders[0];

  // after a change, bring the top of the explorer back into view if the visitor had scrolled past it
  const show = (nextFolder: string, nextPage: number) => {
    setFolder(nextFolder);
    setPage(nextPage);
    const box = top.current?.getBoundingClientRect();
    if (box && box.top < 0) top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="pj-x" ref={top} data-reveal>
      <aside className="pj-side">
        <p className="pj-sh">Folders</p>
        <div className="pj-fl" role="group" aria-label="Project folders">
          {folders.map((f) => {
            const on = f.id === folder;
            return (
              <button key={f.id} type="button" className={on ? "pj-f on" : "pj-f"} aria-pressed={on} onClick={() => show(f.id, 1)}>
                <FolderIcon open={on} />
                <span className="nm">{f.name}</span>
                <span className="ct">{f.count}</span>
              </button>
            );
          })}
        </div>
      </aside>
      <div className="pj-main">
        <div className="pj-bar">
          <p className="pj-path">
            <FolderIcon open />
            <span>Projects</span>
            <i aria-hidden="true">/</i>
            <b>{open?.name}</b>
          </p>
          <p className="pj-meta" aria-live="polite">
            {inFolder.length} {inFolder.length === 1 ? "project" : "projects"}
            {pages > 1 && ` · Page ${current} of ${pages}`}
          </p>
        </div>
        <ul className="pj-grid" key={`${folder}-${current}`}>
          {cards.map((card, i) => (
            <li key={i} className="pj-it" hidden={!shown.has(i)} style={{ "--k": [...shown].indexOf(i) } as CSSProperties}>
              {card}
            </li>
          ))}
        </ul>
        {pages > 1 && (
          <nav className="pj-pg" aria-label="Project pages">
            <button type="button" className="pj-st" disabled={current === 1} onClick={() => show(folder, current - 1)} aria-label="Previous page">
              <svg aria-hidden="true">
                <use href="#i-arrow-left" />
              </svg>
              <span className="tx">Previous</span>
            </button>
            <span className="pj-nums">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  className={n === current ? "on" : undefined}
                  aria-current={n === current ? "page" : undefined}
                  aria-label={`Page ${n}`}
                  onClick={() => show(folder, n)}
                >
                  {n}
                </button>
              ))}
            </span>
            <button type="button" className="pj-st" disabled={current === pages} onClick={() => show(folder, current + 1)} aria-label="Next page">
              <span className="tx">Next</span>
              <svg aria-hidden="true">
                <use href="#i-arrow-right" />
              </svg>
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
