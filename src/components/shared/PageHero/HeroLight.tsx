"use client";

import { useEffect, useRef } from "react";

// How far the light and the flutes lag behind the pointer each frame (0..1): low is soft and slow.
const EASE = 0.08;

// The hero's moving light (asked by the client): a soft Glow spot follows the pointer across the fluted
// ground, and the flutes drift a few pixels the other way. The pointer position, eased every frame, goes on
// the banner that holds it as --mx / --my (0..1); the CSS draws the rest. Used by PageHero and by the service
// pages' own banner (.n-sh). Only for a mouse or trackpad, never on touch, and not at all with reduced motion.
export function HeroLight() {
  const glow = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hero = glow.current?.parentElement;
    if (!hero || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { x: 0.5, y: 0.35 };
    const now = { ...target };
    let frame = 0;
    const step = () => {
      now.x += (target.x - now.x) * EASE;
      now.y += (target.y - now.y) * EASE;
      hero.style.setProperty("--mx", now.x.toFixed(4));
      hero.style.setProperty("--my", now.y.toFixed(4));
      frame = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.0005 ? requestAnimationFrame(step) : 0;
    };
    const onMove = (event: PointerEvent) => {
      const box = hero.getBoundingClientRect();
      target.x = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
      target.y = Math.min(1, Math.max(0, (event.clientY - box.top) / box.height));
      hero.classList.add("lit");
      if (!frame) frame = requestAnimationFrame(step);
    };
    const onLeave = () => hero.classList.remove("lit");

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <span className="p-light" ref={glow} aria-hidden="true" />;
}
