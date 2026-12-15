"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { magnetPull, shiftedBox, type Box } from "@/lib/magnet";

// Every pill button, and anything marked data-magnetic, is magnetic (client, 15 Dec, after musemind.com): under the
// pointer the pill leans a little towards it and its round icon a little further, and on leaving both spring back.
// Mouse and trackpad on a laptop only (1024px up), never with reduced motion. The lean is written to --mx/--my and
// --ix/--iy, which the CSS turns into the `translate` property (14-buttons.css), so it never fights the transforms
// the scroll reveal pops the buttons in with. The button is measured once on entering.
const MAGNETIC = ".btn, [data-magnetic]";
const WHEN = "(hover: hover) and (pointer: fine) and (min-width: 1024px)";
const STILL = "(prefers-reduced-motion: reduce)";
const PILL = { strength: 0.28, max: 10 };
const ICON = { strength: 0.16, max: 6 };

type Active = {
  el: HTMLElement;
  box: Box;
  scrollY: number;
  to: Record<"mx" | "my" | "ix" | "iy", (value: number) => void>;
};

export function MagneticButtons() {
  useEffect(() => {
    const fits = window.matchMedia(WHEN);
    const still = window.matchMedia(STILL);
    let active: Active | null = null;

    const release = () => {
      if (!active) return;
      const { el } = active;
      active = null;
      gsap.to(el, { "--mx": 0, "--my": 0, "--ix": 0, "--iy": 0, duration: 0.9, ease: "elastic.out(1, 0.45)", overwrite: true });
    };

    const lean = (event: PointerEvent) => {
      if (!active) return;
      const box = shiftedBox(active.box, window.scrollY - active.scrollY);
      const pill = magnetPull(event.clientX, event.clientY, box, PILL.strength, PILL.max);
      const icon = magnetPull(event.clientX, event.clientY, box, ICON.strength, ICON.max);
      active.to.mx(pill.x);
      active.to.my(pill.y);
      active.to.ix(icon.x);
      active.to.iy(icon.y);
    };

    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !fits.matches || still.matches) return;
      const el = (event.target as Element | null)?.closest?.<HTMLElement>(MAGNETIC) ?? null;
      if (el === active?.el) return;
      release();
      if (!el) return;
      gsap.killTweensOf(el);
      const r = el.getBoundingClientRect();
      const quick = (name: string) => gsap.quickTo(el, name, { duration: 0.5, ease: "power3.out" });
      active = {
        el,
        box: { left: r.left, top: r.top, width: r.width, height: r.height },
        scrollY: window.scrollY,
        to: { mx: quick("--mx"), my: quick("--my"), ix: quick("--ix"), iy: quick("--iy") },
      };
      lean(event);
    };

    const onOut = (event: PointerEvent) => {
      if (!active) return;
      const to = event.relatedTarget as Node | null;
      if (to && active.el.contains(to)) return;
      release();
    };

    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    window.addEventListener("pointermove", lean, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("pointermove", lean);
      release();
    };
  }, []);

  return null;
}
