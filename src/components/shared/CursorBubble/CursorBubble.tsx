"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";

// What a bubble says over a project or case study picture; anything can ask for its own word with data-cursor.
const VIEW = "a[href^='/projects/']:has(img), a.pj-c, .nw-stage .nw-card, [data-cursor]";

// A "View" bubble that follows the pointer over the project pictures only (client request, after musemind.com; the
// small dot that trailed the pointer everywhere was removed on the client's word, 14 Dec). The real cursor stays. Mouse and trackpad only, never with reduced motion. GSAP eases it
// (quickTo), and it is only moved with transforms, so it costs nothing to the page.
export function CursorBubble() {
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = dot.current;
    const text = label.current;
    if (!el || !text) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });
    const toX = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const toY = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    let over: Element | null = null;
    let placed = false;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (!placed) {
        placed = true;
        gsap.set(el, { x: event.clientX, y: event.clientY });
      }
      toX(event.clientX);
      toY(event.clientY);
      const found = (event.target as Element | null)?.closest?.(VIEW) ?? null;
      // no bubble over the project cards of the service pages and Projects (client, 17 Dec: "aie card gulay view lagbe na", "project er sov category and card ... view bad diba")
      const target = found && !(found as HTMLElement).dataset.cursor && found.closest(".svp, .pj-site") ? null : found;
      if (target === over) return;
      over = target;
      if (target) {
        text.textContent = (target as HTMLElement).dataset.cursor || "View";
        el.classList.add("big");
        gsap.to(el, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.8)", overwrite: "auto" });
      } else {
        el.classList.remove("big");
        gsap.to(el, { scale: 0, opacity: 0, duration: 0.25, ease: "power2.in", overwrite: "auto" });
      }
    };
    const onLeave = () => {
      over = null;
      el.classList.remove("big");
      gsap.to(el, { scale: 0, opacity: 0, duration: 0.25, ease: "power2.in", overwrite: "auto" });
    };
    const onDown = () => over && gsap.to(el, { scale: 0.9, duration: 0.15, ease: "power2.out" });
    const onUp = () => over && gsap.to(el, { scale: 1, duration: 0.4, ease: "back.out(1.8)" });

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      gsap.killTweensOf(el);
      el.classList.remove("big");
    };
  }, [pathname]);

  return (
    <div className="cur-b" ref={dot} aria-hidden="true">
      <span ref={label}>View</span>
    </div>
  );
}
