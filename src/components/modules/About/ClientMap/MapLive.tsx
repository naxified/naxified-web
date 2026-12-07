"use client";

import { useEffect, useRef } from "react";
import { formatClock, zoneClock } from "@/lib/worldClock";

// How long the flights take to reach every country once the map is in view (ms), and how long the map then
// stays on each country while it shows them one after another by itself.
const ARRIVED_MS = 4600;
const TOUR_MS = 3000;
// After the visitor leaves the map, how long before the tour carries on (ms).
const RESUME_MS = 1500;

// Keeps the live map live: every card's local time, once a minute on the minute; and which country is lit
// (data-focus on the map, "hot" on its flight and pin). The pointer on a country's pin lights it; until the visitor
// does, once the flights have arrived, the map lights each country in turn while it is on screen. With reduced
// motion nothing is lit by itself.
export function MapLive() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = anchor.current?.closest<HTMLElement>(".ab-lm");
    const map = root?.querySelector<HTMLElement>(".ab-lm-map");
    if (!root || !map) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clocks = [...root.querySelectorAll<HTMLElement>("[data-time]")];
    const codes = [...root.querySelectorAll<HTMLElement>(".pin[data-c]")].map((p) => p.dataset.c!);
    const lit = [...root.querySelectorAll<HTMLElement>("[data-c]")];

    const tick = () => {
      const at = new Date();
      for (const el of clocks) {
        const { time, period } = formatClock(zoneClock(el.dataset.time!, at));
        const digits = el.querySelector("span");
        const suffix = el.querySelector("i");
        if (digits) digits.textContent = time;
        if (suffix) suffix.textContent = period;
      }
    };
    tick();
    root.classList.add("live");
    let minute = 0;
    const toMinute = window.setTimeout(
      () => {
        tick();
        minute = window.setInterval(tick, 60_000);
      },
      60_000 - (Date.now() % 60_000) + 50,
    );

    const light = (code: string | null) => {
      if (code) root.dataset.focus = code;
      else delete root.dataset.focus;
      for (const el of lit) el.classList.toggle("hot", el.dataset.c === code);
    };

    // the tour: one country after another while the map is on screen and the visitor has not picked one
    let visible = false;
    let picked = false;
    let tour = 0;
    let step = -1;
    let arrived = 0;
    const next = () => {
      step = (step + 1) % codes.length;
      light(codes[step] ?? null);
    };
    const play = (wait = ARRIVED_MS) => {
      if (reduce || picked || !visible || tour || arrived) return;
      if (!map.classList.contains("in")) return;
      arrived = window.setTimeout(() => {
        arrived = 0;
        if (picked || !visible) return;
        next();
        tour = window.setInterval(next, TOUR_MS);
      }, wait);
    };
    const pause = () => {
      window.clearTimeout(arrived);
      window.clearInterval(tour);
      arrived = 0;
      tour = 0;
    };
    // the map gets "in" from RevealOnView as it scrolls into view
    const watch = new MutationObserver(() => {
      if (map.classList.contains("in")) {
        watch.disconnect();
        play();
      }
    });
    watch.observe(map, { attributes: true, attributeFilter: ["class"] });
    const seen = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible) play();
      else pause();
    });
    seen.observe(map);

    // the visitor's own pick: the pointer on a country's pin
    const pick = (event: Event) => {
      const el = (event.target as Element | null)?.closest<HTMLElement>("[data-c]");
      if (!el || !root.contains(el)) return;
      picked = true;
      pause();
      step = codes.indexOf(el.dataset.c!);
      light(el.dataset.c!);
    };
    // leaving the map hands it back to the tour after a moment
    const leave = () => {
      picked = false;
      light(null);
      play(RESUME_MS);
    };
    root.addEventListener("pointerover", pick);
    root.addEventListener("click", pick);
    root.addEventListener("pointerleave", leave);
    play();

    return () => {
      window.clearTimeout(toMinute);
      window.clearInterval(minute);
      pause();
      watch.disconnect();
      seen.disconnect();
      root.removeEventListener("pointerover", pick);
      root.removeEventListener("click", pick);
      root.removeEventListener("pointerleave", leave);
      root.classList.remove("live");
    };
  }, []);

  return <span ref={anchor} hidden />;
}
