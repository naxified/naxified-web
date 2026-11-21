"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { tiltToward } from "@/lib/tilt";

// The glass mark leans towards the pointer (a trial the client asked for, after Musemind's glass logo): over
// the mark it tilts in 3D; away from it, it drifts on its own (CSS). With reduced motion it stays flat and the
// shine on its edges stands still.
export function MarkTilt({ label, children }: { label: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mark = root.current;
    if (!mark) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      mark.querySelectorAll("svg").forEach((svg) => svg.pauseAnimations());
      return;
    }
    const move = (event: PointerEvent) => {
      const box = mark.getBoundingClientRect();
      const { rotateX, rotateY } = tiltToward(event.clientX - box.left, event.clientY - box.top, box.width, box.height, 12);
      mark.style.setProperty("--tx", `${rotateX.toFixed(2)}deg`);
      mark.style.setProperty("--ty", `${rotateY.toFixed(2)}deg`);
      mark.classList.add("held");
    };
    const leave = () => {
      mark.style.setProperty("--tx", "0deg");
      mark.style.setProperty("--ty", "0deg");
      mark.classList.remove("held");
    };
    mark.addEventListener("pointermove", move);
    mark.addEventListener("pointerleave", leave);
    return () => {
      mark.removeEventListener("pointermove", move);
      mark.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="xm-mk" ref={root} role="img" aria-label={label}>
      <div className="xm-fl">{children}</div>
    </div>
  );
}
