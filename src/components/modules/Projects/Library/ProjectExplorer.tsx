"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { clampPage, pageCount, pageSlice } from "@/lib/pagination";

// Projects on one page of an open folder (asked by the client: never more than six at once).
const PER_PAGE = 6;
// How long the folder bursts open before its projects take its place (ms); matches the CSS.
const BOOM_MS = 620;
// The grid the projects land in, three across, so each can fly out from the middle of it.
const COLUMNS = 3;
const ALL = "all";
// How far up the screen a folder must reach before it files its screens in, as a share of the screen's height.
const SEEN_AT = 0.8;

type Folder = { id: string; name: string; line: string; count: number; peeks: ReactNode[] };

type ProjectExplorerProps = {
  // "All Projects" first, then one folder per industry: six, three to a row
  folders: Folder[];
  // the folder of each card, in card order
  cardFolders: string[];
  // the cards, rendered on the server
  cards: ReactNode[];
};

// The portfolio as a file system (asked by the client): six glass folders, three to a row, with the first
// screens of their projects peeking out. A click bursts the folder open (the flap drops, the screens fly up,
// a ring of light) and its projects spring out from the middle into a grid, six to a page. "All Folders"
// goes back. Every card is in the HTML; the ones not on the open page are hidden.
export function ProjectExplorer({ folders, cardFolders, cards }: ProjectExplorerProps) {
  const [open, setOpen] = useState<string | null>(null);
  const [booming, setBooming] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const root = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const lastFolder = useRef<string | null>(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // The folders file their screens in once seen (04-anim2.css): until this runs they are hidden (the CSS, only
  // when scripts run), then each plays as it reaches the screen (data-in), a beat after the one to its left, the
  // ones already on screen at once. Coming back from an open folder, or with reduced motion, they all show with
  // their own entrance (data-back).
  useEffect(() => {
    const box = root.current;
    if (!box) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      box.dataset.back = "";
      return;
    }
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.in = "";
          seen.unobserve(entry.target);
        }
      },
      { rootMargin: `0px 0px -${Math.round((1 - SEEN_AT) * 100)}% 0px` },
    );
    box.querySelectorAll(".pj-fw").forEach((folder) => seen.observe(folder));
    return () => seen.disconnect();
  }, []);

  // keyboard and screen reader users land on "All Folders" when a folder opens, and back on its folder after
  useEffect(() => {
    if (open) back.current?.focus({ preventScroll: true });
    else if (lastFolder.current) root.current?.querySelector<HTMLElement>(`[data-folder="${lastFolder.current}"]`)?.focus({ preventScroll: true });
  }, [open]);

  const bringIntoView = () => {
    const box = root.current?.getBoundingClientRect();
    if (box && box.top < 0) root.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openFolder = (id: string) => {
    if (booming) return;
    lastFolder.current = id;
    setPage(1);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(id);
      return;
    }
    setBooming(id);
    timer.current = window.setTimeout(() => {
      setBooming(null);
      setOpen(id);
      bringIntoView();
    }, BOOM_MS);
  };

  const closeFolder = () => {
    // the folders come back with their own entrance, never waiting for a scroll
    if (root.current) root.current.dataset.back = "";
    setOpen(null);
    bringIntoView();
  };

  const turnTo = (n: number) => {
    setPage(n);
    bringIntoView();
  };

  const folder = folders.find((f) => f.id === open);
  const inFolder = cardFolders.map((f, i) => (open === ALL || f === open ? i : -1)).filter((i) => i >= 0);
  const pages = pageCount(inFolder.length, PER_PAGE);
  const current = clampPage(page, pages);
  const [start, end] = pageSlice(current, PER_PAGE, inFolder.length);
  const shown = inFolder.slice(start, end);
  const rows = Math.ceil(shown.length / COLUMNS);

  return (
    <div className="pj-x" ref={root}>
      {/* the folders' outlines, in the folder's own box (0..1), so they scale with it */}
      <svg className="pj-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <clipPath id="pj-back" clipPathUnits="objectBoundingBox">
          <path d="M0 .06Q0 0 .045 0H.27C.31 0 .32.085.37.085H.955Q1 .085 1 .145V.94Q1 1 .955 1H.045Q0 1 0 .94Z" />
        </clipPath>
        <clipPath id="pj-front" clipPathUnits="objectBoundingBox">
          <path d="M0 .21Q0 .15.045.15H.4C.455.15.465 0 .525 0H.955Q1 0 1 .07V.91Q1 1 .955 1H.045Q0 1 0 .91Z" />
        </clipPath>
      </svg>

      {!folder ? (
        <div className={booming ? "pj-folders booming" : "pj-folders"} role="list" aria-label="Project folders">
          {folders.map((f, i) => (
            <div key={f.id} role="listitem" className="pj-fw" style={{ "--k": i } as CSSProperties}>
              <button type="button" className={booming === f.id ? "pj-fd boom" : "pj-fd"} data-folder={f.id} onClick={() => openFolder(f.id)}>
                <span className="bk" aria-hidden="true" />
                <span className="pp" aria-hidden="true">
                  {f.peeks.map((peek, j) => (
                    <span key={j} className={`sh s${j}`}>
                      {peek}
                    </span>
                  ))}
                </span>
                <span className="fr">
                  <span className="tx">
                    <span className="nm">{f.name}</span>
                    <span className="ln">{f.line}</span>
                  </span>
                  <span className="ct">
                    {f.count} {f.count === 1 ? "Project" : "Projects"}
                    <svg aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
                <span className="burst" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="pj-open">
          <div className="pj-bar">
            <button type="button" className="pj-back" ref={back} onClick={closeFolder}>
              <svg aria-hidden="true">
                <use href="#i-arrow-left" />
              </svg>
              All Folders
            </button>
            <p className="pj-path">
              <span>Projects</span>
              <i aria-hidden="true">/</i>
              <b>{folder.name}</b>
            </p>
            <p className="pj-meta" aria-live="polite">
              {inFolder.length} {inFolder.length === 1 ? "project" : "projects"}
              {pages > 1 && ` · Page ${current} of ${pages}`}
            </p>
          </div>
          <ul className="pj-grid" key={`${open}-${current}`}>
            {cards.map((card, i) => {
              const k = shown.indexOf(i);
              // each card springs out from the middle of the grid towards its own place
              const style = {
                "--k": k,
                "--fx": `${(COLUMNS - 1) / 2 - (k % COLUMNS)}`,
                "--fy": `${(rows - 1) / 2 - Math.floor(k / COLUMNS)}`,
              } as CSSProperties;
              return (
                <li key={i} className="pj-it" hidden={k < 0} style={style}>
                  {card}
                </li>
              );
            })}
          </ul>
          {pages > 1 && (
            <nav className="pj-pg" aria-label="Project pages">
              <button type="button" className="pj-st" disabled={current === 1} onClick={() => turnTo(current - 1)} aria-label="Previous page">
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
                    onClick={() => turnTo(n)}
                  >
                    {n}
                  </button>
                ))}
              </span>
              <button type="button" className="pj-st" disabled={current === pages} onClick={() => turnTo(current + 1)} aria-label="Next page">
                <span className="tx">Next</span>
                <svg aria-hidden="true">
                  <use href="#i-arrow-right" />
                </svg>
              </button>
            </nav>
          )}
        </div>
      )}
    </div>
  );
}
