"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { ServiceClip } from "@/content/serviceClips";
import { gsap } from "@/lib/gsap";

// How far the picture drifts with the pointer, in px. It is drawn 4% larger than its frame, so no edge shows.
const DRIFT = 6;
// The object being left plays on until the next has faded in over it (the fade is 0.5s, 13-mega-menu.css).
const REST_AFTER_MS = 560;
// The still's width at its frame's height (13-mega-menu.css).
const SIZES = "376px";

// The right of the Services menu (client request, 22 Dec: 3D glass objects that move very smoothly, only on PC): the
// object of the service being shown turns slowly in a short loop, and the next one fades in over it. The loops are
// films, so they run as smoothly on a slow computer as on a fast one. The still under each film is its first frame:
// it shows at once while the film loads, and stays on a touch screen, with reduced motion and if a film can't play.
export function ServiceObject({ clips, shown }: { clips: ServiceClip[]; shown: number }) {
  const host = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const films = useRef<(HTMLVideoElement | null)[]>([]);
  // rendered only once the menu is open, so in the browser
  const [moves] = useState(() => window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches);
  // the other films are only downloaded once the first can play
  const [first] = useState(shown);
  const [rest, setRest] = useState(false);

  useEffect(() => {
    // a film the browser won't start leaves its still
    films.current[shown]?.play().catch(() => {});
    const timer = window.setTimeout(() => {
      films.current.forEach((other, index) => {
        if (index !== shown) other?.pause();
      });
    }, REST_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [shown, rest]);

  useEffect(() => {
    const box = host.current;
    const menu = box?.parentElement;
    const picture = stage.current;
    if (!moves || !box || !menu) return;
    const toX = gsap.quickTo(picture, "x", { duration: 1.1, ease: "power3.out" });
    const toY = gsap.quickTo(picture, "y", { duration: 1.1, ease: "power3.out" });
    const drift = (event: PointerEvent) => {
      const at = box.getBoundingClientRect();
      const reach = (offset: number, half: number) => Math.min(1, Math.max(-1, offset / half));
      toX(reach(event.clientX - at.left - at.width / 2, at.width) * DRIFT);
      toY(reach(event.clientY - at.top - at.height / 2, at.height / 2) * DRIFT);
    };
    menu.addEventListener("pointermove", drift);
    return () => {
      menu.removeEventListener("pointermove", drift);
      gsap.killTweensOf(picture);
    };
  }, [moves]);

  return (
    <div className="mm-gl" ref={host} aria-hidden="true">
      <div className="mm-gs" ref={stage}>
        {clips.map(({ still, film }, index) => (
          <div key={still.src} className={index === shown ? "mm-ob on" : "mm-ob"}>
            <Image src={still} alt="" loading="eager" sizes={SIZES} />
            {moves && (rest || index === first) && (
              <video
                src={film}
                ref={(element) => {
                  films.current[index] = element;
                }}
                muted
                loop
                playsInline
                preload="auto"
                disablePictureInPicture
                tabIndex={-1}
                onCanPlay={index === first ? () => setRest(true) : undefined}
                onError={index === first ? () => setRest(true) : undefined}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
