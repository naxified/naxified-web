"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";

// Parts that already move their pictures on their own.
const SKIP = ".nw-stage, .eco, .dk, .vf-view, .qlist, .rw-rows, .rv-rows, .cs-grow, .gd-st, header, footer, [data-no-reveal], [data-no-zoom]";
// Up to how much bigger a picture is drawn as it enters and leaves the screen.
const ZOOM = 0.12;

// The big pictures breathe with the scroll (client request, after musemind.com): a picture inside a frame that
// crops it is drawn a little larger as it comes up from the bottom, settles to its own size as it crosses the
// middle of the screen, and grows a little again as it leaves. Only the picture moves, inside its frame, so the
// layout never changes, and in the middle of the screen it is exactly as drawn. Laptops and up only; nothing with
// reduced motion. The individual scale property is written by hand, so a picture's own transform is untouched.
export function MediaZoom() {
  const pathname = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const triggers: ScrollTrigger[] = [];
      const zoomed: HTMLElement[] = [];
      for (const media of document.querySelectorAll<HTMLElement>(".hp main :is(img, video)")) {
        if (media.closest(SKIP) || media.closest("main section:first-of-type, .p-hero, .n-sh")) continue;
        const box = media.getBoundingClientRect();
        if (box.width < 420 || box.height < 240) continue;
        const style = getComputedStyle(media);
        if (style.scale !== "none" || style.animationName !== "none") continue;
        // the frame that crops it: an ancestor close by that clips and is no bigger than the picture
        let frame = media.parentElement;
        for (let up = 0; frame && up < 3; up++, frame = frame.parentElement) {
          const clip = getComputedStyle(frame);
          if (clip.overflow !== "visible" || clip.overflowX !== "visible") break;
        }
        if (!frame) continue;
        const f = frame.getBoundingClientRect();
        if (f.width > box.width + 2 || f.height > box.height + 2) continue;
        zoomed.push(media);
        triggers.push(
          ScrollTrigger.create({
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
            onUpdate: (self) => {
              media.style.scale = (1 + ZOOM * Math.abs(self.progress - 0.5) * 2).toFixed(4);
            },
          }),
        );
      }
      return () => {
        triggers.forEach((trigger) => trigger.kill());
        zoomed.forEach((media) => media.style.removeProperty("scale"));
      };
    });
    return () => mm.revert();
  }, [pathname]);

  return null;
}
