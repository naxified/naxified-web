"use client";

import { useEffect, useRef } from "react";

// The monthly report's player. It marks the report "armed" (so the CSS can hold back what is still to come), then
// "run" once the paper is well into view, which starts the CSS timeline the server markup carries in its --r* times.
// A paper the page has already scrolled past runs too, so nothing ever stays hidden. Without JavaScript, or with
// reduced motion, it never arms and the report simply stands.
export function ReportWires() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = anchor.current?.closest<HTMLElement>(".s6-rp");
    const paper = root?.querySelector<HTMLElement>(".qs");
    if (!root || !paper || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("armed");

    let frame = 0;
    const run = () => {
      root.classList.add("run");
      seen.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
    const seen = new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && run(), { rootMargin: "0px 0px -30% 0px" });
    seen.observe(paper);
    const catchUp = () => {
      frame = 0;
      if (paper.getBoundingClientRect().top < window.innerHeight * 0.7) run();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(catchUp);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      seen.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      root.classList.remove("armed", "run");
    };
  }, []);

  return <span ref={anchor} hidden />;
}
