"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cursorAt, deskClock, deskStep, deskStroke, stepPhase } from "@/lib/scrollProgress";
import { unlessMedia } from "@/lib/unlessMedia";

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
  // a pointer's path, in the units the CSS reads from --cx / --cy, and the pointer that reads them (written on it
  // alone, or on the story when none is named)
  path?: Waypoint[];
  pointer?: string;
  // whether the CSS reads --sp (how far through the step): only then is it written, as it changes every frame
  phase?: boolean;
  // a media query (such as "(max-width: 640px)") under which it stands still in its finished state, as with
  // reduced motion
  stillOn?: string;
  children: ReactNode;
};

// A story that plays on its own while it is on screen (the Website Design Figma board, the Website Development code
// build): the steps play through, the finished state rests, then it clears and starts again; it pauses while off
// screen. Each frame it writes, on everything marked data-k="step:from:to", how far it has come in (--u, 0 to 1), on
// everything marked data-x how far it has gone again (--o), and marks "on" what is only shown meanwhile (data-on). It
// puts the step on the story (data-step, and --step as a number, with --sp for how far through it, 0 to 1, for
// a story that repeats one motion every step, when it asks for it with `phase`) for the CSS, marks the children of every [data-steps] list "cur" or "done"
// and of every [data-caps] list "cur", and moves the pointer along `path` (--cx / --cy). At the end, --end runs over
// the first 30% of the last step and --hl over 55% to 85% of it. Without JavaScript, or with reduced motion, none of
// this runs: data-step starts on the last step and every value defaults to the finished state in the CSS.
export function AutoStory({
  className,
  steps,
  stepMs,
  holdStart = 700,
  holdEnd = 5000,
  watch,
  path,
  pointer,
  phase = false,
  stillOn,
  children,
}: AutoStoryProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const story = root.current;
    const seenEl = watch ? story?.querySelector<HTMLElement>(watch) : story;
    if (!story || !seenEl) return;
    const still = ["(prefers-reduced-motion: reduce)", stillOn].filter(Boolean).join(", ");
    const marked = [...story.querySelectorAll<HTMLElement>("[data-steps] > li")].map((el) => ({ el, list: el.parentElement! }));
    const lists = [...new Set(marked.map((item) => item.list))].map((list) => [...list.children] as HTMLElement[]);
    const captions = [...story.querySelectorAll<HTMLElement>("[data-caps] > li")];
    const drawn: Drawn[] = [
      ...[...story.querySelectorAll<HTMLElement>("[data-k]")].map((el) => parse(el, "data-k", "--u")),
      ...[...story.querySelectorAll<HTMLElement>("[data-x]")].map((el) => parse(el, "data-x", "--o")),
      ...[...story.querySelectorAll<HTMLElement>("[data-on]")].map((el) => parse(el, "data-on", "on")),
    ];
    const last = steps - 1;
    const cursor = (pointer ? story.querySelector<HTMLElement>(pointer) : null) ?? story;
    // Each frame only what changed is written: a custom property set on the story, even to the value it already
    // had, restyles everything inside it, and a story rests most of the time (the AI Automation and service pages
    // filled the RAM and froze, client, 15 Dec).
    let written = new Map<HTMLElement | SVGElement, Map<string, string>>();
    const put = (el: HTMLElement | SVGElement, name: string, value: string) => {
      let props = written.get(el);
      if (!props) written.set(el, (props = new Map()));
      if (props.get(name) === value) return;
      props.set(name, value);
      el.style.setProperty(name, value);
    };

    const draw = (position: number) => {
      const current = deskStep(position, steps);
      for (const item of drawn) {
        const u = deskStroke(position, item.step, item.from, item.to);
        if (item.prop === "on") item.el.classList.toggle("on", u > 0 && u < 1);
        else put(item.el, item.prop, u.toFixed(4));
      }
      if (story.dataset.step !== String(current)) story.dataset.step = String(current);
      put(story, "--step", String(current));
      if (phase) put(story, "--sp", stepPhase(position, steps).toFixed(4));
      for (const items of lists) {
        items.forEach((item, index) => {
          item.classList.toggle("cur", index === current);
          item.classList.toggle("done", index < current);
        });
      }
      captions.forEach((caption, index) => caption.classList.toggle("cur", index === current));
      put(story, "--end", deskStroke(position, last, 0, 0.3).toFixed(4));
      put(story, "--hl", deskStroke(position, last, 0.55, 0.85).toFixed(4));
      if (path) {
        const point = cursorAt(position, path);
        put(cursor, "--cx", point.x.toFixed(1));
        put(cursor, "--cy", point.y.toFixed(1));
      }
    };

    // back as the server sent it: the story finished
    const rest = () => {
      written.forEach((props, el) => props.forEach((_, name) => el.style.removeProperty(name)));
      written = new Map();
      for (const item of drawn) if (item.prop === "on") item.el.classList.remove("on");
      for (const item of [...lists.flat(), ...captions]) item.classList.remove("cur", "done");
      story.dataset.step = String(last);
    };

    return unlessMedia(still, () => {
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
      let seen: IntersectionObserver | undefined;
      let share = 0;
      const onSeen: IntersectionObserverCallback = (entries) => {
        const entry = entries.at(-1);
        if (entry?.isIntersecting && !frame) {
          lastNow = 0;
          frame = requestAnimationFrame(tick);
        } else if (!entry?.isIntersecting && frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      };
      // It starts once 35% of it shows, or as much as a low screen can show of it: on a phone held sideways a tall story
      // never reached 35% and stayed on its empty first frame (audit, 29 Dec).
      const watchScreen = () => {
        const next = Math.min(0.35, (window.innerHeight * 0.6) / Math.max(1, seenEl.offsetHeight));
        if (Math.abs(next - share) < 0.01) return;
        share = next;
        seen?.disconnect();
        seen = new IntersectionObserver(onSeen, { threshold: share });
        seen.observe(seenEl);
      };
      watchScreen();
      window.addEventListener("resize", watchScreen);

      return () => {
        window.removeEventListener("resize", watchScreen);
        seen?.disconnect();
        cancelAnimationFrame(frame);
        story.classList.remove("live", "wipe");
        rest();
      };
    });
  }, [steps, stepMs, holdStart, holdEnd, watch, path, pointer, phase, stillOn]);

  return (
    <div className={className} data-step={steps - 1} ref={root}>
      {children}
    </div>
  );
}
