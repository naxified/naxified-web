"use client";

import { useEffect, useState } from "react";
import { markPageReady, PRELOAD_OUT_EVENT } from "@/lib/pageReady";
import { BrandMark } from "@/components/shared/PageCurtain/BrandMark";

// How long the sheet takes to lift (its CSS animation, with its delay), after which it leaves the page (ms).
const LIFT = 1200;

// The preloader (client, 15 Dec, after musemind.com): the first time the site opens in a visit, the page change
// curtain's near-black sheet already covers the screen with the Naxified mark lighting piece by piece; once the page
// is in, the mark fades and the sheet lifts away like the curtain, and the page's heading rises as it goes. The inline
// script in the root layout (PRELOAD_SCRIPT) decides when, and the CSS lifts it (globals.css), so it never waits for
// the page's JavaScript; this component only tells the page when the sheet has gone and then takes it out. The page
// underneath is served and drawn as usual; its CSS motion waits under the sheet. Later loads in the same visit,
// reduced motion and browsers without JavaScript never show it.
export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    let timer = 0;
    // the page is told at once; the sheet leaves the page once it has lifted (at once if it never showed)
    const out = (after: number) => {
      markPageReady();
      timer = window.setTimeout(() => setDone(true), after);
    };
    const lifted = () => out(LIFT);
    const state = document.documentElement.dataset.pre;
    if (state === "out") lifted();
    else if (state || window.matchMedia("(prefers-reduced-motion: reduce)").matches) out(0);
    else window.addEventListener(PRELOAD_OUT_EVENT, lifted, { once: true });
    return () => {
      window.removeEventListener(PRELOAD_OUT_EVENT, lifted);
      window.clearTimeout(timer);
      markPageReady();
    };
  }, []);

  if (done) return null;
  return (
    <div className="pg-pre" aria-hidden="true">
      <div className="pg-logo">
        <BrandMark />
      </div>
    </div>
  );
}
