"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { BrandMark } from "./BrandMark";

// How far the pointer may travel between press and release for a click still to count as a click, not a drag (px).
const DRAG = 6;
// The curtain covers in 0.42s and lifts in 0.6s: the client found changing pages slow (15 Dec; it was 0.6s, then
// 0.1s and 0.8s), so a page change spends half a second less on it.
// Longest the curtain waits for the next page before it lifts anyway (ms).
const PATIENCE = 4000;

// The page change curtain (client request, after musemind.com): a click on a link to another page of the site draws a
// near-black curtain up over the screen with the Naxified mark (the favicon's symbol, client request) rising into its middle (client request, 14 Dec), the next page loads under it, and the curtain carries on up and away, the new
// page's heading rising as it goes. The browser's back and forward, links that open elsewhere, links to the same page
// (its anchors) and a click at the end of a drag are left alone, and nothing runs with reduced motion. The click's own
// handlers still run (a menu closes); only the router's jump waits for the curtain.
export function PageCurtain() {
  const curtain = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const logo = useRef<HTMLDivElement>(null);
  const going = useRef<string | null>(null);
  const timer = useRef<number>(0);

  const lift = () => {
    const el = curtain.current;
    window.clearTimeout(timer.current);
    if (!el || !going.current) return;
    going.current = null;
    if (logo.current) gsap.to(logo.current, { opacity: 0, y: -24, duration: 0.3, ease: "power2.in", overwrite: true });
    gsap.to(el, {
      yPercent: -100,
      duration: 0.6,
      ease: "expo.inOut",
      overwrite: true,
      onComplete: () => {
        gsap.set(el, { yPercent: 100, visibility: "hidden" });
        el.classList.remove("on");
      },
    });
  };

  useEffect(() => {
    const el = curtain.current;
    const mark = logo.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.set(el, { yPercent: 100, visibility: "hidden" });

    let downX = 0;
    let downY = 0;
    const onDown = (event: PointerEvent) => {
      downX = event.clientX;
      downY = event.clientY;
      // start fetching the next page on the press, a beat before the click
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (link instanceof HTMLAnchorElement && link.origin === location.origin && link.pathname !== location.pathname) {
        router.prefetch(link.pathname + link.search);
      }
    };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      // a click handed on by the page itself (a project screen opening its link) has no press of its own to measure
      if (event.isTrusted && Math.hypot(event.clientX - downX, event.clientY - downY) > DRAG) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.hasAttribute("download") || link.closest("[data-no-curtain]")) return;
      if (link.target && link.target !== "_self") return;
      // a finger's first tap on a service in the desktop menu only shows it: the menu decides (ServicesMenu)
      if (link.matches("[data-tap-first]") && (event as PointerEvent).pointerType === "touch") return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (/\.[a-z0-9]{2,5}$/i.test(url.pathname) || url.pathname.startsWith("/api/")) return;
      // the router waits for the curtain; everything else about the click (a menu closing) still happens
      event.preventDefault();
      if (going.current) return;
      const href = url.pathname + url.search + url.hash;
      going.current = href;
      router.prefetch(href);
      gsap.set(el, { visibility: "visible" });
      // the mark's loader runs only while the curtain is up (.pg-cur.on in globals.css)
      el.classList.add("on");
      if (logo.current) gsap.fromTo(logo.current, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.2, ease: "expo.out", overwrite: true });
      gsap.fromTo(
        el,
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 0.42,
          ease: "expo.inOut",
          overwrite: true,
          onComplete: () => {
            router.push(href);
            timer.current = window.setTimeout(lift, PATIENCE);
          },
        },
      );
    };
    window.addEventListener("pointerdown", onDown, { capture: true, passive: true });
    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("pointerdown", onDown, true);
      window.removeEventListener("click", onClick, true);
      window.clearTimeout(timer.current);
      gsap.killTweensOf(el);
      if (mark) gsap.killTweensOf(mark);
    };
  }, [router]);

  // the next page is in: lift the curtain off it
  useEffect(() => {
    lift();
  }, [pathname]);

  return (
    <div ref={curtain} className="pg-cur" aria-hidden="true">
      <div ref={logo} className="pg-logo">
        <BrandMark />
      </div>
    </div>
  );
}
