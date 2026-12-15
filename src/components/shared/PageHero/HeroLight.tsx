"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import type { HeroLightScene } from "@/lib/three/heroLightScene";

// The hero's moving light (asked by the client): a soft Glow spot follows the pointer across the fluted
// ground, and the flutes drift a few pixels the other way. Used by PageHero and by the service pages' own banner
// (.n-sh). Only for a mouse or trackpad, never on touch, and not at all with reduced motion.
//
// GSAP eases the pointer (quickTo, client request: smoother motion with GSAP), and Three.js draws the light on
// the graphics card (src/lib/three/heroLightScene.ts), loaded the first time the pointer comes over the banner.
// The eased position goes on the banner as --mx / --my (0..1) for the drift of the fluted ground; while the
// Three.js light is up the banner carries .gl, which turns the CSS light off. Without WebGL the CSS light stays.
export function HeroLight() {
  const glow = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const light = glow.current;
    const hero = light?.parentElement;
    if (!light || !hero || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let scene: HeroLightScene | null = null;
    let loading = false;
    let gone = false;
    const now = { x: 0.5, y: 0.35 };
    const draw = () => {
      hero.style.setProperty("--mx", now.x.toFixed(4));
      hero.style.setProperty("--my", now.y.toFixed(4));
      if (scene) {
        scene.point(now.x, now.y);
        scene.render();
      }
    };
    const toX = gsap.quickTo(now, "x", { duration: 0.9, ease: "power3.out", onUpdate: draw });
    const toY = gsap.quickTo(now, "y", { duration: 0.9, ease: "power3.out", onUpdate: draw });

    const load = () => {
      if (loading) return;
      loading = true;
      import("@/lib/three/heroLightScene")
        .then(({ createHeroLightScene }) => {
          if (gone) return;
          scene = createHeroLightScene(light);
          if (!scene) return;
          hero.classList.add("gl");
          draw();
        })
        .catch(() => {
          // no WebGL: the CSS light carries on
        });
    };

    const onMove = (event: PointerEvent) => {
      const box = hero.getBoundingClientRect();
      toX(Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)));
      toY(Math.min(1, Math.max(0, (event.clientY - box.top) / box.height)));
      hero.classList.add("lit");
      load();
    };
    const onLeave = () => hero.classList.remove("lit");
    const onResize = () => {
      scene?.resize();
      if (scene) draw();
    };

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    return () => {
      gone = true;
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      gsap.killTweensOf(now);
      scene?.dispose();
      hero.classList.remove("gl", "lit");
    };
  }, []);

  return <span className="p-light" ref={glow} aria-hidden="true" />;
}
