"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { reportBusWire, reportWire, roundedPath, type ReportTrace } from "@/lib/reportFlow";

type Wires = { width: number; height: number; fade: { x1: number; y1: number; x2: number; y2: number }; paths: { d: string; at: number }[] };

// Where an element sits inside the report, from the layout alone: the cards' own rise (a transform) never moves it.
function within(element: HTMLElement, root: HTMLElement): { x: number; y: number; w: number; h: number } | null {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = element;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return node === root ? { x, y, w: element.offsetWidth, h: element.offsetHeight } : null;
}

// Each wire, from its tool's logo to its question's raw figure: across the gutter while the two cards stand side by
// side, down the margin they share once they are stacked. The colour fades from the tools card's mint to the paper's
// green between the two cards (`fade`).
function measure(root: HTMLElement, traces: ReportTrace[]): Wires | null {
  const tools = root.querySelector<HTMLElement>(".tl");
  const paper = root.querySelector<HTMLElement>(".qs");
  if (!tools || !paper) return null;
  const side = paper.offsetLeft >= tools.offsetLeft + tools.offsetWidth;
  const toolRows = [...tools.querySelectorAll<HTMLElement>("li")];
  const questionRows = [...paper.querySelectorAll<HTMLElement>("ol > li")];
  const cardEdge = tools.offsetLeft + tools.offsetWidth;
  const cardFoot = tools.offsetTop + tools.offsetHeight;
  const gutterX = (cardEdge + paper.offsetLeft) / 2;
  const paths: Wires["paths"] = [];
  for (const trace of traces) {
    const toolRow = toolRows[trace.tool];
    const logo = toolRow?.querySelector<HTMLElement>(".lo");
    const row = questionRows[trace.row];
    const chip = row?.querySelector<HTMLElement>(".rw");
    if (!toolRow || !logo || !row || !chip) continue;
    const [at, box, line, figure] = [within(toolRow, root), within(logo, root), within(row, root), within(chip, root)];
    if (!at || !box || !line || !figure) continue;
    const answer = { left: figure.x, centerY: figure.y + figure.h / 2 };
    const dropX = figure.x - (parseFloat(getComputedStyle(row).columnGap) || 0) / 2;
    const busX = (Math.min(tools.offsetLeft, paper.offsetLeft) + box.x) / 2;
    const points = side
      ? reportWire({ right: box.x + box.w, centerY: box.y + box.h / 2 }, at.y + 0.5, gutterX, line.y + 0.5, answer, dropX)
      : reportBusWire({ left: box.x, centerY: box.y + box.h / 2 }, busX, line.y + 0.5, answer, dropX);
    paths.push({ d: roundedPath(points, 8), at: trace.at });
  }
  const fade = side ? { x1: cardEdge, y1: 0, x2: paper.offsetLeft, y2: 0 } : { x1: 0, y1: cardFoot, x2: 0, y2: paper.offsetTop };
  return { width: root.offsetWidth, height: root.offsetHeight, fade, paths };
}

// The monthly report's player. It marks the report "armed" (so the CSS can hold back what is still to come), then
// "run" once the paper is well into view, which starts the CSS timeline the server markup carries in its --r* times.
// A paper the page has already scrolled past runs too, so nothing ever stays hidden. It also draws the wires each
// tool's data travels along to the report (decoration, hidden from assistive
// technology), and once the report is written it marks it "on" while on screen, where the data keeps flowing gently. Without JavaScript, or with reduced motion, it never arms and the report simply stands.
export function ReportWires({ traces, travel, end }: { traces: ReportTrace[]; travel: number; end: number }) {
  const anchor = useRef<HTMLSpanElement>(null);
  const [wires, setWires] = useState<Wires | null>(null);
  const gradient = `s6r-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    const root = anchor.current?.closest<HTMLElement>(".s6-rp");
    const paper = root?.querySelector<HTMLElement>(".qs");
    if (!root || !paper || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("armed");

    const redraw = () => setWires(measure(root, traces));
    const resized = new ResizeObserver(redraw);
    resized.observe(root);
    void document.fonts?.ready.then(redraw);

    let frame = 0;
    const run = () => {
      redraw();
      root.classList.add("run");
      seen.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
    const seen = new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && run(), { rootMargin: "0px 0px -42% 0px" });
    seen.observe(paper);
    const catchUp = () => {
      frame = 0;
      if (paper.getBoundingClientRect().top < window.innerHeight * 0.58) run();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(catchUp);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // once played, the data keeps flowing gently, but only while the report is on screen
    const onScreen = new IntersectionObserver(([entry]) => root.classList.toggle("on", Boolean(entry?.isIntersecting)));
    onScreen.observe(root);

    return () => {
      resized.disconnect();
      seen.disconnect();
      onScreen.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      root.classList.remove("armed", "run", "on");
    };
  }, [traces]);

  return (
    <>
      <span ref={anchor} hidden />
      {wires && (
        <svg
          className="s6r-w"
          width={wires.width}
          height={wires.height}
          aria-hidden="true"
          style={{ "--rv": `${travel}s`, "--re": `${end}s` } as CSSProperties}
        >
          <defs>
            <linearGradient id={gradient} gradientUnits="userSpaceOnUse" {...wires.fade}>
              <stop offset="0" className="a" />
              <stop offset="1" className="b" />
            </linearGradient>
          </defs>
          {wires.paths.map((path, index) => (
            <g key={index} stroke={`url(#${gradient})`} style={{ "--rt": `${path.at}s` } as CSSProperties}>
              <path className="tr" d={path.d} pathLength={1} />
              <path className="pu" d={path.d} pathLength={1} />
              <path className="lp" d={path.d} pathLength={1} />
            </g>
          ))}
        </svg>
      )}
    </>
  );
}
