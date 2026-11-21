"use client";

import { useEffect, useState } from "react";

const format = (zone: string, now: number) => {
  const time = new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit" }).format(now);
  const name =
    new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "short" }).formatToParts(now).find((p) => p.type === "timeZoneName")?.value ?? "";
  return { time, name };
};

// An office's clock, live in the visitor's browser (the page is built ahead of time, so the server cannot know
// the time a visitor opens it). Empty until it has the time, so it never shows a wrong one.
export function LocalTime({ zone }: { zone: string }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const start = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 10000);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
  }, []);
  if (now === null) return <span className="tm" aria-hidden="true" />;
  const { time, name } = format(zone, now);
  return (
    <span className="tm">
      <i aria-hidden="true" />
      {time} <small>{name}</small>
    </span>
  );
}
