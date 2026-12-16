"use client";

import { useEffect, useState } from "react";
import { AUTO_RELOAD_KEY, CLIENT_ERROR_ENDPOINT, describeError, mayAutoReload } from "@/lib/clientError";

// Shared by src/app/error.tsx and global-error.tsx. When a page breaks in the browser it (1) reports the error to
// the server log and (2) reloads the page once by itself, which clears what usually causes it (scripts from an
// older deploy, a dropped connection, a browser extension's change to the page). Only if the page breaks again
// within 30 seconds of that reload does the visitor see the error screen, so a lasting fault never loops.
export function useErrorRecovery(error: unknown, boundary: "page" | "root"): boolean {
  const [showScreen, setShowScreen] = useState(false);

  useEffect(() => {
    // shown on the next task, not inside the effect itself
    const show = () => window.setTimeout(() => setShowScreen(true), 0);
    let last: number | null = null;
    try {
      const stored = window.sessionStorage.getItem(AUTO_RELOAD_KEY);
      last = stored === null ? null : Number(stored);
    } catch {
      // storage blocked: fall through and treat as no earlier reload
    }
    const now = Date.now();
    const reload = mayAutoReload(last, now);

    try {
      const report = JSON.stringify({
        boundary,
        ...describeError(error),
        path: window.location.pathname.slice(0, 300),
        reloaded: !reload,
      });
      const sent = navigator.sendBeacon?.(CLIENT_ERROR_ENDPOINT, new Blob([report], { type: "application/json" }));
      if (!sent) void fetch(CLIENT_ERROR_ENDPOINT, { method: "POST", body: report, keepalive: true }).catch(() => {});
    } catch {
      // reporting must never stand in the way of recovering
    }

    if (reload) {
      try {
        window.sessionStorage.setItem(AUTO_RELOAD_KEY, String(now));
      } catch {
        // without storage the page could loop: show the screen instead of reloading
        show();
        return;
      }
      window.location.reload();
    } else {
      show();
    }
  }, [error, boundary]);

  return showScreen;
}
