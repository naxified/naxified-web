"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { missionStory, storyProgress } from "@/lib/scrollProgress";
import { onScrollFrame } from "@/lib/scrollFrame";
import { unlessMedia } from "@/lib/unlessMedia";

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
    // phones and tablets get the still layout too: no pinned stretch (asked by the client, 15 Dec)
    return unlessMedia("(prefers-reduced-motion: reduce), (max-width: 1023px)", () => {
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
      const offScroll = onScrollFrame(measure);
      window.addEventListener("resize", schedule);
      return () => {
        offScroll();
        window.removeEventListener("resize", schedule);
        cancelAnimationFrame(frame);
        story.classList.remove("live", "v");
        for (const row of [mission, vision]) {
          row.classList.remove("cur");
          row.removeAttribute("inert");
        }
      };
    });
  }, []);

  return (
    <div className="xm-sty" ref={root}>
      <div className="xm-pin">{children}</div>
    </div>
  );
}
