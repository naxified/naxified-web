"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { stickyProgress } from "@/lib/scrollProgress";
import { JOURNEY_STAGE, feedSlot, journeyAt, journeyProgressFor, labelSide, loopPoint, seenCount, stageMarks, type JourneyState } from "@/lib/journey";
import { glide, onScrollFrame } from "@/lib/scrollFrame";

// The AI Automation journey played with the scroll (asked by the client): on a laptop or larger the card pins while
// the page scrolls through the room after it, and the example lead travels the loop. It only marks the
// server-rendered markup: the run gets "live", "started", "back" while she comes back round and "home" once she is,
// "fresh" until her form is in, how far round she is (--fill) and "vis" while on screen (the beams only pulse then);
// each stage "on" while open, "fired" once what starts it has, "done" once run, and each of its workflows "lit" as it
// runs; each station's button aria-current="step" on the open one and data-done on those run; the feed's moments
// "in" with their place (--slot, the newest on top); and the lead herself her place (--tx, --ty) and status. A click
// on a station scrolls to where its stage has run. Below 1024px, and with reduced motion, the stages stand as a
// timeline and none of this runs.
export function JourneyRun({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const run = root.current;
    const pin = run?.firstElementChild as HTMLElement | null;
    if (!run || !pin || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const stages = [...run.querySelectorAll<HTMLElement>(".aj-st > li")];
    const flows = stages.map((stage) => [...stage.querySelectorAll<HTMLElement>(".wo > li")]);
    const stations = [...run.querySelectorAll<HTMLButtonElement>(".aj-nav button[data-s]")];
    const moments = [...run.querySelectorAll<HTMLElement>(".aj-feed li")];
    const token = run.querySelector<HTMLElement>(".aj-tok");
    const statuses = [...run.querySelectorAll<HTMLElement>(".aj-tok .st em")];
    const count = stages.length;
    if (count < 2 || !token) return;

    const show = (state: JourneyState) => {
      stages.forEach((stage, k) => {
        const marks = stageMarks(state, k, flows[k]!.length);
        stage.classList.toggle("on", marks.on);
        stage.classList.toggle("fired", marks.fired);
        stage.classList.toggle("done", marks.done);
        flows[k]!.forEach((flow, i) => flow.classList.toggle("lit", i < marks.lit));
        const station = stations[k];
        if (station) {
          if (marks.on) station.setAttribute("aria-current", "step");
          else station.removeAttribute("aria-current");
          station.toggleAttribute("data-done", marks.done);
        }
      });
      const seen = seenCount(state, count);
      moments.forEach((moment, k) => {
        const place = feedSlot(k, seen);
        moment.classList.toggle("in", place.in);
        moment.style.setProperty("--slot", String(Math.max(0, place.slot)));
      });
      statuses.forEach((status, k) => status.classList.toggle("on", k === Math.min(seen, statuses.length - 1)));
      const point = loopPoint(state.travel);
      token.dataset.side = labelSide(point);
      token.style.setProperty("--tx", `${((point.x / JOURNEY_STAGE.w) * 100).toFixed(3)}%`);
      token.style.setProperty("--ty", `${((point.y / JOURNEY_STAGE.h) * 100).toFixed(3)}%`);
      run.style.setProperty("--fill", state.travel.toFixed(4));
      run.classList.toggle("started", state.started);
      run.classList.toggle("fresh", seen === 0);
      run.classList.toggle("back", state.back > 0);
      run.classList.toggle("home", state.home);
    };

    // where the pinned stretch is now: its top, and how far it can travel while pinned
    const place = () => {
      const box = run.getBoundingClientRect();
      const stickyTop = parseFloat(getComputedStyle(pin).top) || 0;
      return { box, stickyTop, travel: box.height - pin.offsetHeight };
    };

    let frame = 0;
    const measure = () => {
      frame = 0;
      run.classList.toggle("live", wide.matches);
      if (!wide.matches) return;
      const { box, stickyTop, travel } = place();
      run.classList.toggle("vis", box.top < window.innerHeight && box.bottom > 0);
      show(journeyAt(stickyProgress(box.top, stickyTop, travel), count));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    // a click on a station scrolls to where its stage has run
    const onStation = (event: MouseEvent) => {
      const station = (event.target as Element).closest<HTMLButtonElement>(".aj-nav button[data-s]");
      if (!station || !wide.matches) return;
      const { box, stickyTop, travel } = place();
      window.scrollTo({ top: window.scrollY + box.top - stickyTop + journeyProgressFor(Number(station.dataset.s), count) * travel, behavior: glide() });
    };

    measure();
    run.addEventListener("click", onStation);
    const offScroll = onScrollFrame(measure);
    window.addEventListener("resize", schedule);
    return () => {
      run.removeEventListener("click", onStation);
      offScroll();
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      run.classList.remove("live", "vis", "started", "fresh", "back", "home");
    };
  }, []);

  return (
    <div className="aj-run" ref={root} data-no-reveal>
      {children}
    </div>
  );
}
