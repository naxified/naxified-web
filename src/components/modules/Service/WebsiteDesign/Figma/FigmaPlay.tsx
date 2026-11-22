"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cursorAt, deskClock, deskStep, deskStroke } from "@/lib/scrollProgress";

// How many steps the board plays, how long each takes, and how long the empty file and the finished one rest (ms).
const STEPS = 8;
const STEP_MS = 2800;
const HOLD_START = 700;
const HOLD_END = 5000;

// Where the designer's cursor goes, in the window's units (1280 × 760), `at` being the step plus how far into it.
const PATH = [
  { at: 0, x: 104, y: 24 },
  { at: 0.1, x: 280, y: 112 },
  { at: 0.28, x: 800, y: 672 },
  { at: 0.36, x: 280, y: 112 },
  { at: 0.45, x: 800, y: 156 },
  { at: 0.52, x: 304, y: 208 },
  { at: 0.62, x: 504, y: 292 },
  { at: 0.66, x: 550, y: 176 },
  { at: 0.76, x: 780, y: 402 },
  { at: 0.8, x: 304, y: 456 },
  { at: 0.95, x: 776, y: 652 },
  { at: 1.1, x: 1180, y: 160 },
  { at: 1.4, x: 1180, y: 160 },
  { at: 1.62, x: 482, y: 418 },
  { at: 1.9, x: 300, y: 300 },
  { at: 2.05, x: 196, y: 24 },
  { at: 2.15, x: 304, y: 210 },
  { at: 2.65, x: 520, y: 290 },
  { at: 2.8, x: 304, y: 434 },
  { at: 2.95, x: 1150, y: 200 },
  { at: 3.12, x: 1110, y: 170 },
  { at: 3.3, x: 370, y: 380 },
  { at: 3.45, x: 1110, y: 230 },
  { at: 3.6, x: 660, y: 290 },
  { at: 3.75, x: 1110, y: 290 },
  { at: 3.9, x: 700, y: 140 },
  { at: 4.1, x: 370, y: 380 },
  { at: 4.3, x: 1150, y: 150 },
  { at: 4.5, x: 352, y: 631 },
  { at: 4.63, x: 516, y: 631 },
  { at: 4.76, x: 680, y: 631 },
  { at: 4.95, x: 760, y: 560 },
  { at: 5.12, x: 660, y: 290 },
  { at: 5.45, x: 376, y: 519 },
  { at: 5.65, x: 540, y: 519 },
  { at: 5.85, x: 704, y: 519 },
  { at: 6.05, x: 840, y: 112 },
  { at: 6.25, x: 1010, y: 472 },
  { at: 6.9, x: 930, y: 320 },
  { at: 7.08, x: 420, y: 371 },
  { at: 7.45, x: 838, y: 264 },
  { at: 7.65, x: 1140, y: 24 },
  { at: 8, x: 1140, y: 24 },
];

type Drawn = { el: HTMLElement | SVGElement; step: number; from: number; to: number; prop: "--u" | "--o" | "on" };

const parse = (el: HTMLElement | SVGElement, attr: string, prop: Drawn["prop"]): Drawn => {
  const [step = 0, from = 0, to = 1] = (el.getAttribute(attr) ?? "").split(":").map(Number);
  return { el, step, from, to, prop };
};

// The Website Design Figma board, playing on its own (asked by the client): once the window is on screen the steps play
// through, the finished file rests, then it clears and starts again; it pauses while off screen. Each frame it writes,
// on everything marked data-k, how far it has come in (--u), on everything marked data-x how far it has gone again
// (--o), and marks "on" what is only shown meanwhile (data-on); it puts the step on the board (data-step), which the
// CSS reads for the tool in hand and the panel on the right, marks the page and caption of the step, and moves the
// cursor (--cx / --cy). At the end the guides fade (--end) and the design is presented (--hl). Without JavaScript, or
// with reduced motion, none of this runs and the board shows the finished file.
export function FigmaPlay({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const board = root.current;
    const win = board?.querySelector<HTMLElement>(".fg-win");
    if (!board || !win || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pages = [...board.querySelectorAll<HTMLLIElement>(".fg-pages > li")];
    const captions = [...board.querySelectorAll<HTMLLIElement>(".fg-cap > li")];
    const drawn: Drawn[] = [
      ...[...board.querySelectorAll<HTMLElement>("[data-k]")].map((el) => parse(el, "data-k", "--u")),
      ...[...board.querySelectorAll<HTMLElement>("[data-x]")].map((el) => parse(el, "data-x", "--o")),
      ...[...board.querySelectorAll<HTMLElement>("[data-on]")].map((el) => parse(el, "data-on", "on")),
    ];

    const draw = (position: number) => {
      const current = deskStep(position, STEPS);
      for (const item of drawn) {
        const u = deskStroke(position, item.step, item.from, item.to);
        if (item.prop === "on") item.el.classList.toggle("on", u > 0 && u < 1);
        else item.el.style.setProperty(item.prop, u.toFixed(4));
      }
      board.dataset.step = String(current);
      pages.forEach((page, index) => {
        page.classList.toggle("cur", index === current);
        page.classList.toggle("done", index < current);
      });
      captions.forEach((caption, index) => caption.classList.toggle("cur", index === current));
      board.style.setProperty("--end", deskStroke(position, 7, 0, 0.3).toFixed(4));
      board.style.setProperty("--hl", deskStroke(position, 7, 0.55, 0.85).toFixed(4));
      const cursor = cursorAt(position, PATH);
      board.style.setProperty("--cx", cursor.x.toFixed(1));
      board.style.setProperty("--cy", cursor.y.toFixed(1));
    };

    board.classList.add("live");
    draw(0);

    // the clock only runs while the window is on screen
    let elapsed = 0;
    let last = 0;
    let cycle = 0;
    let wipeUntil = 0;
    let frame = 0;
    const tick = (now: number) => {
      elapsed += last ? Math.min(100, now - last) : 0;
      last = now;
      const clock = deskClock(elapsed, STEPS, STEP_MS, HOLD_START, HOLD_END);
      if (clock.cycle !== cycle) wipeUntil = elapsed + 600;
      board.classList.toggle("wipe", elapsed < wipeUntil);
      cycle = clock.cycle;
      draw(clock.position);
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !frame) {
          last = 0;
          frame = requestAnimationFrame(tick);
        } else if (!entry?.isIntersecting && frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { threshold: 0.35 },
    );
    seen.observe(win);

    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      board.classList.remove("live", "wipe");
    };
  }, []);

  return (
    <div className="fg-run" data-step="7" ref={root}>
      {children}
    </div>
  );
}
