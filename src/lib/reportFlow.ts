// The SEO & AEO monthly report's animation: when each part plays, and the wires the data travels along. Times are in
// seconds from the moment the report comes into view.

export type Point = { x: number; y: number };

export const REPORT_TIMING = {
  // the six questions print in turn, from `heads`, `headGap` apart
  heads: 0.2,
  headGap: 0.09,
  // the tools send their data in turn, from `tools`, `toolGap` apart; it takes `travel` to reach the report
  tools: 1,
  toolGap: 0.9,
  travel: 0.75,
  // a raw figure stays at least `read` before it is put into words, and the answer waits `settle` after the last data
  read: 0.6,
  settle: 0.2,
  // the answers write in order, at least `rowGap` apart; the two the team writes come `ownGap` apart
  rowGap: 0.15,
  ownGap: 0.75,
  // the last answer takes `write` to finish, then the corner folds, and the stamp comes `stamp` after it
  write: 1,
  stamp: 0.35,
  tail: 0.6,
};

export type ReportTrace = { tool: number; row: number; at: number; arrive: number };
export type ReportRow = { head: number; chip: number | null; bump: number | null; write: number };
export type ReportSchedule = { tools: number[]; traces: ReportTrace[]; rows: ReportRow[]; fold: number; stamp: number; end: number };

const round = (value: number) => Math.round(value * 1000) / 1000;

// Every tool sends once, in order; a question's raw figure shows when its first data lands, bumps when the rest does,
// and turns into words once it has all of it and has been seen for a moment. The answers always write in order.
export function reportSchedule(rows: { from: number[] }[], toolCount: number, timing = REPORT_TIMING): ReportSchedule {
  const tools = Array.from({ length: toolCount }, (_, index) => round(timing.tools + index * timing.toolGap));
  const traces: ReportTrace[] = [];
  tools.forEach((at, tool) => {
    rows.forEach((row, index) => {
      if (row.from.includes(tool)) traces.push({ tool, row: index, at, arrive: round(at + timing.travel) });
    });
  });

  let previous = timing.tools;
  const scheduled = rows.map((row, index): ReportRow => {
    const head = round(timing.heads + index * timing.headGap);
    const arrivals = traces.filter((trace) => trace.row === index).map((trace) => trace.arrive);
    if (arrivals.length === 0) {
      previous = round(previous + timing.ownGap);
      return { head, chip: null, bump: null, write: previous };
    }
    const first = Math.min(...arrivals);
    const last = Math.max(...arrivals);
    previous = round(Math.max(last + timing.settle, first + timing.read, previous + timing.rowGap));
    return { head, chip: first, bump: last > first ? last : null, write: previous };
  });

  const fold = round(previous + timing.write);
  const stamp = round(fold + timing.stamp);
  return { tools, traces, rows: scheduled, fold, stamp, end: round(stamp + timing.tail) };
}

// An SVG path through `points` with its corners rounded, each radius held to half the shorter of its two segments so
// that short steps stay smooth. Points that do not turn are passed straight through.
export function roundedPath(points: Point[], radius: number): string {
  if (points.length === 0) return "";
  const fmt = (point: Point) => `${round(point.x)} ${round(point.y)}`;
  const parts = [`M${fmt(points[0]!)}`];
  for (let index = 1; index < points.length - 1; index++) {
    const before = points[index - 1]!;
    const corner = points[index]!;
    const after = points[index + 1]!;
    const inLength = Math.hypot(corner.x - before.x, corner.y - before.y);
    const outLength = Math.hypot(after.x - corner.x, after.y - corner.y);
    const r = Math.min(radius, inLength / 2, outLength / 2);
    if (r <= 0) {
      parts.push(`L${fmt(corner)}`);
      continue;
    }
    const enter = { x: corner.x + ((before.x - corner.x) / inLength) * r, y: corner.y + ((before.y - corner.y) / inLength) * r };
    const leave = { x: corner.x + ((after.x - corner.x) / outLength) * r, y: corner.y + ((after.y - corner.y) / outLength) * r };
    parts.push(`L${fmt(enter)}`, `Q${fmt(corner)} ${fmt(leave)}`);
  }
  if (points.length > 1) parts.push(`L${fmt(points[points.length - 1]!)}`);
  return parts.join(" ");
}

// The wire from a tool to a question when the two cards stand side by side: out of the logo's right edge, up into the
// rule above the tool, along it to the gutter between the cards, down (or up) the gutter to the rule above the
// question, along it to the gap before the answer (`dropX`) and down into the raw figure.
export function reportWire(
  logo: { right: number; centerY: number },
  toolTop: number,
  gutterX: number,
  rowTop: number,
  answer: { left: number; centerY: number },
  dropX: number,
): Point[] {
  const out = logo.right + 7;
  return [
    { x: logo.right, y: logo.centerY },
    { x: out, y: logo.centerY },
    { x: out, y: toolTop },
    { x: gutterX, y: toolTop },
    { x: gutterX, y: rowTop },
    { x: dropX, y: rowTop },
    { x: dropX, y: answer.centerY },
    { x: answer.left, y: answer.centerY },
  ];
}

// The same wire when the cards are stacked: out of the logo's left edge into the margin both cards share (`busX`),
// straight down it to the rule above the question, then along that rule and down into the raw figure as before.
export function reportBusWire(
  logo: { left: number; centerY: number },
  busX: number,
  rowTop: number,
  answer: { left: number; centerY: number },
  dropX: number,
): Point[] {
  return [
    { x: logo.left, y: logo.centerY },
    { x: busX, y: logo.centerY },
    { x: busX, y: rowTop },
    { x: dropX, y: rowTop },
    { x: dropX, y: answer.centerY },
    { x: answer.left, y: answer.centerY },
  ];
}
