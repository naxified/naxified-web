// Local times for the About page's client countries, kept free of the DOM so they can be tested. Every clock is
// read from the browser's own time-zone data (Intl), so summer time changes by itself.

// A wall clock: the hour (0-23), the minute and the day of the week (0 Sunday to 6 Saturday).
export type Clock = { hour: number; minute: number; weekday: number };
// Business hours on a 24-hour clock: open at `open`, closed from `close`.
export type Hours = { open: number; close: number };

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const formats = new Map<string, Intl.DateTimeFormat>();

function format(zone: string): Intl.DateTimeFormat {
  let f = formats.get(zone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      weekday: "short",
    });
    formats.set(zone, f);
  }
  return f;
}

function parts(zone: string, at: Date): Record<string, string> {
  const out: Record<string, string> = {};
  for (const p of format(zone).formatToParts(at)) out[p.type] = p.value;
  return out;
}

// The time on the wall in `zone` at the moment `at`.
export function zoneClock(zone: string, at: Date): Clock {
  const p = parts(zone, at);
  return { hour: Number(p.hour) % 24, minute: Number(p.minute), weekday: Math.max(0, WEEKDAYS.indexOf(p.weekday ?? "")) };
}

// How far `zone` is ahead of UTC at the moment `at`, in minutes (Dhaka 360, New York -300 or -240).
export function zoneOffset(zone: string, at: Date): number {
  const p = parts(zone, at);
  const wall = Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day), Number(p.hour) % 24, Number(p.minute));
  const utc = Math.floor(at.getTime() / 60000) * 60000;
  return Math.round((wall - utc) / 60000);
}

// An offset as people write it: "UTC+6", "UTC−5", "UTC+5:30" (with a real minus sign).
export function formatOffset(minutes: number): string {
  if (minutes === 0) return "UTC";
  const sign = minutes > 0 ? "+" : "−";
  const abs = Math.abs(minutes);
  const m = abs % 60;
  return `UTC${sign}${Math.floor(abs / 60)}${m ? `:${String(m).padStart(2, "0")}` : ""}`;
}

// A clock on a 12-hour face: "9:05" and "am".
export function formatClock(clock: Pick<Clock, "hour" | "minute">): { time: string; period: "am" | "pm" } {
  const h = clock.hour % 12 || 12;
  return { time: `${h}:${String(clock.minute).padStart(2, "0")}`, period: clock.hour < 12 ? "am" : "pm" };
}

// An hour of the day as a short label: 0 "12 am", 9 "9 am", 12 "12 pm", 17 "5 pm".
export function formatHour(hour: number): string {
  const h = ((hour % 24) + 24) % 24;
  return `${h % 12 || 12} ${h < 12 ? "am" : "pm"}`;
}

export type Status = { state: "open" | "closed" | "weekend"; label: string };

// Whether it is business hours where the clock hangs, and when that changes. Saturday and Sunday are the weekend.
export function businessStatus(clock: Clock, hours: Hours): Status {
  const weekend = clock.weekday === 0 || clock.weekday === 6;
  const now = clock.hour + clock.minute / 60;
  if (weekend) return { state: "weekend", label: "Weekend, back Monday" };
  if (now >= hours.open && now < hours.close) return { state: "open", label: `Business hours, until ${formatHour(hours.close)}` };
  // after closing on a Friday, the next morning is Monday's
  if (now >= hours.close && clock.weekday === 5) return { state: "closed", label: "After hours, back Monday" };
  return { state: "closed", label: `After hours, opens ${formatHour(hours.open)}` };
}

// Where a country's business hours fall on another clock (the studio's): the hour they open there (0 to 24) and
// how long they last. An opening hour past `24 - length` runs on past midnight.
export function hoursOn(countryOffset: number, homeOffset: number, hours: Hours): { from: number; length: number } {
  const from = (((hours.open + (homeOffset - countryOffset) / 60) % 24) + 24) % 24;
  return { from: Math.round(from * 100) / 100, length: hours.close - hours.open };
}

// The time of day as a share of the day (0 at midnight, 0.5 at noon).
export function dayFraction(clock: Pick<Clock, "hour" | "minute">): number {
  return (clock.hour * 60 + clock.minute) / 1440;
}
