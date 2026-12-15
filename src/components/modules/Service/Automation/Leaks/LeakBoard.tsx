"use client";

import { useEffect, useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { formatWait, glide, glideMs, leadWait, leakFrame, leakKey, leakStops, lineAt, positionAt, revealAt, type RowBox } from "@/lib/leakFlow";

type LeakBoardProps = {
  // how many leads the board holds
  rows: number;
  // the server-rendered header and list of leads (.lk-hd, .lk-rows)
  children: ReactNode;
};

type Controls = {
  pick: (side: 0 | 1) => void;
  key: (key: string) => boolean;
  grab: (clientY: number) => void;
  drag: (clientY: number) => void;
  drop: () => void;
};

const SPARKS = 7;
// how many events the feed keeps (the last one fades out under the others), and the least time between two (ms):
// events that come closer wait their turn, so each one is seen
const FEED = 5;
const FEED_GAP = 360;

type FeedKind = "in" | "lost" | "got";
const FEED_ICON: Record<FeedKind, string> = { in: "bell", lost: "arrow-up-right", got: "check" };
const SVG = "http://www.w3.org/2000/svg";

// One event in the scoreboard's feed: a lead came in, was lost, or was answered.
function feedItem(kind: FeedKind, title: string, sub: string): HTMLLIElement {
  const item = document.createElement("li");
  item.className = kind;
  const icon = document.createElement("span");
  const svg = document.createElementNS(SVG, "svg");
  const use = document.createElementNS(SVG, "use");
  use.setAttribute("href", `#i-${FEED_ICON[kind]}`);
  svg.append(use);
  icon.append(svg);
  const text = document.createElement("span");
  const head = document.createElement("b");
  head.textContent = title;
  const small = document.createElement("small");
  small.textContent = sub;
  text.append(head, small);
  item.append(icon, text);
  return item;
}

// The lead board's moving part. It plays the week on its own while on screen: the leads arrive one after another,
// their clocks run and they are lost (the scoreboard counts them), then a line sweeps down the board like a scanner
// and answers each lead it passes (each row shows its answered version above the line, its waiting version below),
// the whole week answered holds, fades and starts again. The visitor takes over by picking a side (two toggle
// buttons), dragging the line or its handle, or with the arrow keys on the handle (a slider, one step per lead);
// from then on it stays where they put it. Everything per frame is written on the elements directly (the maths is
// in leakFlow), so React never re-renders. Without JavaScript, or with reduced motion, the board never gets "live"
// and each lead shows both versions side by side, the controls hidden.
export function LeakBoard({ rows, children }: LeakBoardProps) {
  const root = useRef<HTMLDivElement>(null);
  const controls = useRef<Controls | null>(null);

  useEffect(() => {
    const box = root.current;
    const board = box?.querySelector<HTMLElement>(".lk-board");
    if (!box || !board || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const rowEls = [...board.querySelectorAll<HTMLElement>(".lk-row")];
    const clocks = rowEls.map((row) => {
      const el = row.querySelector<HTMLElement>("[data-wait]");
      return { el, minutes: Number(el?.dataset.wait ?? 0), text: el?.textContent ?? "" };
    });
    const knob = box.querySelector<HTMLElement>(".lk-knob");
    const lineEls = [...board.querySelectorAll<HTMLElement>(".lk-rail, .lk-beam, .lk-knob")];
    const count = box.querySelector<HTMLElement>("[data-count]");
    const lostCount = box.querySelector<HTMLElement>("[data-gone]");
    const pips = [...box.querySelectorAll<HTMLElement>(".lk-pips > li")];
    const sides = [...box.querySelectorAll<HTMLButtonElement>(".lk-sw button")];
    const feed = box.querySelector<HTMLElement>(".lk-feed");
    // what each lead showed last frame, so each change goes into the feed once
    const was = rowEls.map(() => ({ in: false, lost: false, got: false }));

    // a new event goes in on top, the others slide down under it
    const enter = (kind: FeedKind, row: HTMLElement) => {
      if (!feed) return;
      const { who = "", lead = "", lost = "", won = "", reply = "", after = "" } = row.dataset;
      const item =
        kind === "in"
          ? feedItem(kind, lead, `${who} · waiting`)
          : kind === "lost"
            ? feedItem(kind, lost, `${who} · after ${after}`)
            : feedItem(kind, won, `${who} · ${reply}`);
      const below = [...feed.children];
      feed.prepend(item);
      const shift = item.offsetHeight + (parseFloat(getComputedStyle(feed).rowGap) || 0);
      const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
      for (const old of below) old.animate([{ translate: `0 ${-shift}px` }, { translate: "0 0" }], { duration: 380, easing: ease });
      item.animate(
        [
          { opacity: 0, translate: "0 -10px", scale: "0.96" },
          { opacity: 1, translate: "0 0", scale: "1" },
        ],
        { duration: 420, delay: 120, easing: ease, fill: "backwards" },
      );
      while (feed.children.length > FEED) feed.lastElementChild?.remove();
    };
    let queue: { kind: FeedKind; row: HTMLElement }[] = [];
    let posted = 0;
    const post = (kind: FeedKind, row: HTMLElement) => {
      queue = [...queue, { kind, row }].slice(-FEED);
    };
    const flush = (now: number) => {
      const next = queue[0];
      if (!next || now - posted < FEED_GAP) return;
      queue = queue.slice(1);
      posted = now;
      enter(next.kind, next.row);
    };
    const clearFeed = () => {
      queue = [];
      feed?.replaceChildren();
      for (const state of was) Object.assign(state, { in: false, lost: false, got: false });
    };

    box.classList.add("live");

    let boxes: RowBox[] = [];
    let stops = [0];
    const measure = () => {
      const top = board.getBoundingClientRect().top;
      boxes = rowEls.map((row) => {
        const rect = row.getBoundingClientRect();
        return { top: rect.top - top, height: rect.height };
      });
      stops = leakStops(boxes);
      board.style.setProperty("--y0", `${stops[0]!.toFixed(1)}px`);
      board.style.setProperty("--y1", `${stops.at(-1)!.toFixed(1)}px`);
    };

    // where the board is: the line (in rows), the waiting (0 to 1) and how much of the answered week shows
    let p = 0;
    let w = 0;
    let show = 1;
    let auto = true;
    let shown = -1;
    let side = -2;
    // where the board is heading: the side it shows once there (0 without automation, `rows` with it)
    let target = 0;
    let move: { from: number; to: number; t: number; ms: number } | null = null;
    let waiting: { from: number; t: number; ms: number } | null = null;
    let dragging = false;

    // Each value is written only when it has changed: a custom property set on the board restyles everything in it,
    // and writing them all every frame kept the page busy restyling while the board played (client, 15 Dec: the
    // page filled the memory and its animations stuck).
    const written = new Map<HTMLElement, Map<string, string>>();
    const put = (el: HTMLElement, name: string, value: string) => {
      let own = written.get(el);
      if (!own) written.set(el, (own = new Map()));
      if (own.get(name) === value) return;
      own.set(name, value);
      el.style.setProperty(name, value);
    };
    const draw = () => {
      const y = lineAt(p, stops);
      // only the rail, the line and its handle follow the line: set on them, not the board, so the rows are not
      // restyled with it
      for (const el of lineEls) put(el, "--y", `${y.toFixed(1)}px`);
      let answered = 0;
      let lost = 0;
      rowEls.forEach((row, index) => {
        const reveal = revealAt(y, boxes[index] ?? { top: 0, height: 0 });
        const lead = leadWait(w, index, rows);
        const got = reveal >= 0.999;
        put(row, "--c", reveal.toFixed(3));
        put(row, "--a", (auto ? Math.min(show, lead.arrive) : 1).toFixed(3));
        row.classList.toggle("got", got);
        row.classList.toggle("lost", lead.lost);
        const clock = clocks[index];
        if (clock?.el) {
          const text = formatWait(clock.minutes * lead.clock);
          if (text !== clock.text) {
            clock.el.textContent = text;
            clock.text = text;
          }
        }
        if (got) answered += 1;
        else if (lead.lost) lost += 1;
        // into the feed: a lead arriving (while it plays on its own), a lead lost, a lead answered
        const state = was[index]!;
        const now = { in: !auto || lead.arrive >= 0.6, lost: lead.lost && !got, got };
        if (auto && now.in && !state.in && !got) post("in", row);
        if (now.lost && !state.lost) post("lost", row);
        if (now.got && !state.got) post("got", row);
        Object.assign(state, now);
        pips[index]?.classList.toggle("got", got);
        pips[index]?.classList.toggle("lost", !got && lead.lost);
      });
      if (answered !== shown) {
        if (count) {
          count.textContent = String(answered);
          if (shown >= 0)
            count.animate(
              [
                { translate: "0 34%", opacity: 0 },
                { translate: "0 0", opacity: 1 },
              ],
              { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
            );
        }
        knob?.setAttribute("aria-valuenow", String(answered));
        knob?.setAttribute("aria-valuetext", `${answered} of ${rows} leads answered`);
        box.classList.toggle("all", answered === rows);
        shown = answered;
      }
      if (lostCount && lostCount.textContent !== String(lost)) lostCount.textContent = String(lost);
      // the side it is heading to is pressed; on the way to a lead in between, neither is
      const now = target >= rows ? 1 : target <= 0 ? 0 : -1;
      if (now !== side) {
        sides.forEach((button, index) => button.setAttribute("aria-pressed", String(index === now)));
        box.dataset.side = String(now);
        side = now;
      }
    };

    // the clock only runs while the board is on screen, and while a move by hand is under way
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    let inView = false;
    let cycle = 0;
    const tick = (now: number) => {
      // real time even at a low frame rate, but never a leap (a long pause is not played through)
      const step = last ? Math.min(250, now - last) : 0;
      last = now;
      if (auto) {
        elapsed += step;
        const at = leakFrame(elapsed, rows);
        // a new week starts on an empty feed
        if (at.cycle !== cycle) clearFeed();
        cycle = at.cycle;
        ({ p, w, show, target } = at);
      } else {
        if (move) {
          move.t += step;
          p = glide(move.from, move.to, move.t, move.ms);
          if (move.t >= move.ms) move = null;
        }
        if (waiting) {
          waiting.t += step;
          w = waiting.from + (1 - waiting.from) * Math.min(1, waiting.t / waiting.ms);
          if (waiting.t >= waiting.ms) waiting = null;
        }
      }
      draw();
      flush(now);
      const busy = auto ? inView : Boolean(move || waiting || dragging || queue.length);
      frame = busy ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };

    // the visitor takes over: the board stays where they put it from now on
    const takeOver = () => {
      if (!auto) return;
      auto = false;
      show = 1;
      box.classList.add("held");
      if (w < 1) waiting = { from: w, t: 0, ms: 1800 };
    };
    const glideTo = (to: number) => {
      target = to;
      move = { from: p, to, t: 0, ms: glideMs(p, to) };
    };
    const pointerAt = (clientY: number) => positionAt(clientY - board.getBoundingClientRect().top, stops);

    controls.current = {
      pick: (pick) => {
        takeOver();
        glideTo(pick ? rows : 0);
        // back to the week without automation: its clocks run again, and the leads are lost again
        if (!pick) waiting = { from: 0.3, t: 0, ms: 2800 };
        kick();
      },
      key: (key) => {
        // from where it is heading, so quick presses add up
        const to = leakKey(move ? move.to : p, key, rows);
        if (to === null) return false;
        takeOver();
        glideTo(to);
        kick();
        return true;
      },
      grab: (clientY) => {
        takeOver();
        dragging = true;
        move = null;
        box.classList.add("drag");
        p = pointerAt(clientY);
        target = p;
        kick();
      },
      drag: (clientY) => {
        if (!dragging) return;
        p = pointerAt(clientY);
        target = p;
      },
      drop: () => {
        if (!dragging) return;
        dragging = false;
        box.classList.remove("drag");
        // it settles between two leads, never across one
        glideTo(Math.round(p));
        kick();
      },
    };

    measure();
    draw();
    const resized = new ResizeObserver(() => {
      measure();
      draw();
    });
    resized.observe(board);
    const seen = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting);
        box.classList.toggle("run", inView);
        if (inView && auto) kick();
      },
      { threshold: 0.25 },
    );
    seen.observe(board);

    return () => {
      seen.disconnect();
      resized.disconnect();
      cancelAnimationFrame(frame);
      controls.current = null;
      box.classList.remove("live", "held", "run", "all", "drag");
    };
  }, [rows]);

  const onKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (controls.current?.key(event.key)) event.preventDefault();
  };
  const onGrab = (event: PointerEvent<HTMLSpanElement>) => {
    // the line itself is for a mouse or pen; on a touch screen only the handle drags, so the page still scrolls
    if (event.button !== 0 || (event.pointerType === "touch" && !event.currentTarget.classList.contains("lk-knob"))) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    controls.current?.grab(event.clientY);
  };
  const onDrag = (event: PointerEvent<HTMLSpanElement>) => controls.current?.drag(event.clientY);
  const onDrop = () => controls.current?.drop();
  const drag = { onPointerDown: onGrab, onPointerMove: onDrag, onPointerUp: onDrop, onPointerCancel: onDrop };

  return (
    <div className="leaks" ref={root} data-side="1" data-no-reveal>
      <div className="lk-score">
        <small className="lk-ex">Example Week · Kordal Plumbing</small>
        <div className="lk-sw" role="group" aria-label="Show the week">
          <span className="lk-pill" aria-hidden="true" />
          <button type="button" aria-pressed="false" onClick={() => controls.current?.pick(0)}>
            <svg aria-hidden="true">
              <use href="#i-x" />
            </svg>
            Without<span className="sr-only"> automation</span>
          </button>
          <button type="button" aria-pressed="true" onClick={() => controls.current?.pick(1)}>
            <svg aria-hidden="true">
              <use href="#i-check" />
            </svg>
            With<span className="sr-only"> automation</span>
          </button>
        </div>
        <p className="lk-hint">
          <svg aria-hidden="true">
            <use href="#i-mouse-pointer-2" />
          </svg>
          Drag the line, or pick a side.
        </p>
        <div className="lk-live" aria-hidden="true">
          <small>As It Happens</small>
          <ol className="lk-feed" />
        </div>
        <div className="lk-tally">
          <p className="lk-count">
            <b data-count>{rows}</b>
            <span>/ {rows}</span>
          </p>
          <p className="lk-cap">Leads answered this week</p>
          <ol className="lk-pips" aria-hidden="true">
            {Array.from({ length: rows }, (_, index) => (
              <li key={index} />
            ))}
          </ol>
          <p className="lk-gone">
            <b data-gone>0</b> lost to the next business
          </p>
        </div>
      </div>
      <div className="lk-board">
        <span className="lk-rail" aria-hidden="true" />
        <span className="lk-beam" aria-hidden="true" {...drag}>
          {Array.from({ length: SPARKS }, (_, index) => (
            <i key={index} />
          ))}
        </span>
        <span
          className="lk-knob"
          role="slider"
          tabIndex={0}
          aria-label="Leads answered by automation"
          aria-orientation="vertical"
          aria-valuemin={0}
          aria-valuemax={rows}
          aria-valuenow={rows}
          aria-valuetext={`${rows} of ${rows} leads answered`}
          onKeyDown={onKeyDown}
          {...drag}
        >
          <svg aria-hidden="true">
            <use href="#i-zap" />
          </svg>
        </span>
        {children}
      </div>
    </div>
  );
}
