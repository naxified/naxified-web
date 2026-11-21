"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { missionStory, storyProgress } from "@/lib/scrollProgress";

// How far ahead of pinning the story starts, as a share of the viewport.
const LEAD = 0.6;

// The mission and vision as one pinned stretch of scroll (asked by the client): the photo comes together in
// pieces into the Naxified mark beside the mission, then the vision takes the mission's place. Each frame
// writes how far the pieces have come (--a) and the progress (--p), and marks the statement on show (.cur).
// Without JavaScript, or with reduced motion, both statements simply stand one above the other beside the
// whole mark.
export function MissionStory({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const story = root.current;
    const rows = story?.querySelectorAll<HTMLElement>(".xm-row");
    const mission = rows?.[0];
    const vision = rows?.[1];
    if (!story || !mission || !vision) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    story.classList.add("live");
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = story.getBoundingClientRect();
      const progress = storyProgress(box.top, box.height, window.innerHeight, LEAD);
      const { assembled, vision: onVision } = missionStory(progress);
      story.style.setProperty("--a", assembled.toFixed(4));
      story.style.setProperty("--p", progress.toFixed(4));
      story.classList.toggle("v", onVision);
      mission.classList.toggle("cur", !onVision);
      vision.classList.toggle("cur", onVision);
      mission.toggleAttribute("inert", onVision);
      vision.toggleAttribute("inert", !onVision);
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
      story.classList.remove("live", "v");
      for (const row of [mission, vision]) {
        row.classList.remove("cur");
        row.removeAttribute("inert");
      }
    };
  }, []);

  return (
    <div className="xm-sty" ref={root}>
      <div className="xm-pin">{children}</div>
    </div>
  );
}
