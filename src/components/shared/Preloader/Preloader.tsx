"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { markPageReady, PRELOAD_SEEN_KEY } from "@/lib/pageReady";
import { BrandMark } from "@/components/shared/PageCurtain/BrandMark";

// The sheet stays at least this long from the start of the page load (one turn of the mark's loader), and lifts by
// the longer time even if a picture is still loading (ms).
const MIN = 1100;
const MAX = 2600;

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, Math.max(0, ms)));

// The preloader (client, 15 Dec, after musemind.com): the first time the site opens in a visit, the page change
// curtain's near-black sheet already covers the screen with the Naxified mark lighting piece by piece; once the page
// and its fonts are in, the mark fades and the sheet lifts away like the curtain, and the page's heading rises as it
// goes. The page underneath is served and drawn as usual (search engines and the first paint see it), its CSS motion
// waits under the sheet (globals.css). Later loads in the same visit, reduced motion and browsers without JavaScript
// never show it.
export function Preloader() {
  const [done, setDone] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sheet.current;
    const logo = mark.current;
    const seen = document.documentElement.dataset.pre === "seen";
    if (!el || seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      markPageReady();
      setDone(true);
      return;
    }
    try {
      sessionStorage.setItem(PRELOAD_SEEN_KEY, "1");
    } catch {
      // private mode: the sheet simply shows on every load
    }

    let gone = false;
    const loaded =
      document.readyState === "complete" ? Promise.resolve() : new Promise<void>((resolve) => window.addEventListener("load", () => resolve(), { once: true }));
    const ready = Promise.all([loaded, document.fonts.ready, wait(MIN - performance.now())]);
    void Promise.race([ready, wait(MAX - performance.now())]).then(() => {
      if (gone) return;
      markPageReady();
      if (logo) gsap.to(logo, { opacity: 0, y: -24, duration: 0.4, ease: "power2.in" });
      gsap.to(el, { yPercent: -100, duration: 0.9, delay: 0.15, ease: "expo.inOut", onComplete: () => setDone(true) });
    });
    return () => {
      gone = true;
      gsap.killTweensOf(el);
      if (logo) gsap.killTweensOf(logo);
      markPageReady();
    };
  }, []);

  if (done) return null;
  return (
    <div ref={sheet} className="pg-pre" aria-hidden="true">
      <div ref={mark} className="pg-logo">
        <BrandMark />
      </div>
    </div>
  );
}
