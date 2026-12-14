"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cursorAt, deskClock, deskStep, deskStroke, stepPhase } from "@/lib/scrollProgress";

type Waypoint = { at: number; x: number; y: number };
type Drawn = { el: HTMLElement | SVGElement; step: number; from: number; to: number; prop: "--u" | "--o" | "on" };

const parse = (el: HTMLElement | SVGElement, attr: string, prop: Drawn["prop"]): Drawn => {
  const [step = 0, from = 0, to = 1] = (el.getAttribute(attr) ?? "").split(":").map(Number);
  return { el, step, from, to, prop };
};

// How much faster than its written timings a story plays: the client found the service pages' motion a little
// too slow (14 Dec).
const PACE = 1.25;

type AutoStoryProps = {
  className: string;
  // how many steps it plays, how long each takes, and how long the start and the finished state rest (ms)
  steps: number;
  stepMs: number;
  holdStart?: number;
  holdEnd?: number;
  // the element that has to be on screen for it to play (default the whole story)
  watch?: string;
  // a pointer's path, in the units the CSS reads from --cx / --cy
  path?: Waypoint[];
  children: ReactNode;
};

// A story that plays on its own while it is on screen (the Website Design Figma board, the Website Development code
// build): the steps play through, the finished state rests, then it clears and starts again; it pauses while off
// screen. Each frame it writes, on everything marked data-k="step:from:to", how far it has come in (--u, 0 to 1), on
// everything marked data-x how far it has gone again (--o), and marks "on" what is only shown meanwhile (data-on). It
// puts the step on the story (data-step, and --step as a number, with --sp for how far through it, 0 to 1, for
// a story that repeats one motion every step) for the CSS, marks the children of every [data-steps] list "cur" or "done"
// and of every [data-caps] list "cur", and moves the pointer along `path` (--cx / --cy). At the end, --end runs over
// the first 30% of the last step and --hl over 55% to 85% of it. Without JavaScript, or with reduced motion, none of
// this runs: data-step starts on the last step and every value defaults to the finished state in the CSS.
export function AutoStory({ className, steps, stepMs, holdStart = 700, holdEnd = 5000, watch, path, children }: AutoStoryProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const story = root.current;
    const seenEl = watch ? story?.querySelector<HTMLElement>(watch) : story;
    if (!story || !seenEl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const marked = [...story.querySelectorAll<HTMLElement>("[data-steps] > li")].map((el) => ({ el, list: el.parentElement! }));
    const lists = [...new Set(marked.map((item) => item.list))].map((list) => [...list.children] as HTMLElement[]);
    const captions = [...story.querySelectorAll<HTMLElement>("[data-caps] > li")];
    const drawn: Drawn[] = [
      ...[...story.querySelectorAll<HTMLElement>("[data-k]")].map((el) => parse(el, "data-k", "--u")),
      ...[...story.querySelectorAll<HTMLElement>("[data-x]")].map((el) => parse(el, "data-x", "--o")),
      ...[...story.querySelectorAll<HTMLElement>("[data-on]")].map((el) => parse(el, "data-on", "on")),
    ];
    const last = steps - 1;

    const draw = (position: number) => {
      const current = deskStep(position, steps);
      for (const item of drawn) {
        const u = deskStroke(position, item.step, item.from, item.to);
        if (item.prop === "on") item.el.classList.toggle("on", u > 0 && u < 1);
        else item.el.style.setProperty(item.prop, u.toFixed(4));
      }
      story.dataset.step = String(current);
      story.style.setProperty("--step", String(current));
      story.style.setProperty("--sp", stepPhase(position, steps).toFixed(4));
      for (const items of lists) {
        items.forEach((item, index) => {
          item.classList.toggle("cur", index === current);
          item.classList.toggle("done", index < current);
        });
      }
      captions.forEach((caption, index) => caption.classList.toggle("cur", index === current));
      story.style.setProperty("--end", deskStroke(position, last, 0, 0.3).toFixed(4));
      story.style.setProperty("--hl", deskStroke(position, last, 0.55, 0.85).toFixed(4));
      if (path) {
        const point = cursorAt(position, path);
        story.style.setProperty("--cx", point.x.toFixed(1));
        story.style.setProperty("--cy", point.y.toFixed(1));
      }
    };

    story.classList.add("live");
    draw(0);

    // the clock only runs while it is on screen
    let elapsed = 0;
    let lastNow = 0;
    let cycle = 0;
    let wipeUntil = 0;
    let frame = 0;
    const tick = (now: number) => {
      elapsed += lastNow ? Math.min(100, now - lastNow) : 0;
      lastNow = now;
      const clock = deskClock(elapsed * PACE, steps, stepMs, holdStart, holdEnd);
      if (clock.cycle !== cycle) wipeUntil = elapsed + 600;
      story.classList.toggle("wipe", elapsed < wipeUntil);
      cycle = clock.cycle;
      draw(clock.position);
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !frame) {
          lastNow = 0;
          frame = requestAnimationFrame(tick);
        } else if (!entry?.isIntersecting && frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { threshold: 0.35 },
    );
    seen.observe(seenEl);

    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      story.classList.remove("live", "wipe");
    };
  }, [steps, stepMs, holdStart, holdEnd, watch, path]);

  return (
    <div className={className} data-step={steps - 1} ref={root}>
      {children}
    </div>
  );
}
