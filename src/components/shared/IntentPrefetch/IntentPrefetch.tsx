"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Fetches a page in advance once the visitor shows they may open it: the pointer rests on its link, the link gets
// keyboard focus, or a finger touches it. The site's links do not prefetch on sight (prefetch={false}): every link
// that scrolled into view used to download its page, 1 to 1.7 MB while reading one service page (speed audit, 21
// Dec). A hover comes a few hundred milliseconds before the click and the page curtain covers 0.42s more, so the
// next page is still ready when it is opened.
export function IntentPrefetch() {
  const router = useRouter();

  useEffect(() => {
    const asked = new Set<string>();
    const intent = (event: Event) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.origin !== location.origin || link.hasAttribute("download")) return;
      if (link.target && link.target !== "_self") return;
      const { pathname, search } = link;
      if (pathname === location.pathname || pathname.startsWith("/api/") || /\.[a-z0-9]{2,5}$/i.test(pathname)) return;
      const href = pathname + search;
      if (asked.has(href)) return;
      asked.add(href);
      router.prefetch(href);
    };
    const opts = { passive: true, capture: true } as const;
    document.addEventListener("pointerover", intent, opts);
    document.addEventListener("focusin", intent, opts);
    document.addEventListener("touchstart", intent, opts);
    return () => {
      document.removeEventListener("pointerover", intent, opts);
      document.removeEventListener("focusin", intent, opts);
      document.removeEventListener("touchstart", intent, opts);
    };
  }, [router]);

  return null;
}
