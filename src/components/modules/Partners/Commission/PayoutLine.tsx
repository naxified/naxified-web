"use client";

import { useEffect, useRef } from "react";
import { lineProgress, lineScroll } from "@/lib/scrollProgress";

// The journey from introduction to payout, played along its line (asked by the client: every page moves a
// little). As the page scrolls, the line fills from the introduction to the payout (--fill on the list) and each
// stop comes up as the line reaches it ("reach"). Once the journey is well on screen the line is full and every
// stop up, exactly as the artboard draws it; without JavaScript, or with reduced motion, it is that from the start.
export function PayoutLine() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = anchor.current?.closest(".pt-jr")?.querySelector<HTMLElement>("ol");
    const stops = list ? [...list.querySelectorAll<HTMLElement>(":scope > li")] : [];
    if (!list || stops.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    list.classList.add("live");
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = list.getBoundingClientRect();
      const { fill, lit } = lineProgress(lineScroll(box.top, box.height, window.innerHeight), stops.length);
      list.style.setProperty("--fill", fill.toFixed(4));
      stops.forEach((stop, i) => stop.classList.toggle("reach", i < lit));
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
      list.classList.remove("live");
      list.style.removeProperty("--fill");
      stops.forEach((stop) => stop.classList.remove("reach"));
    };
  }, []);

  return <span ref={anchor} hidden />;
}
