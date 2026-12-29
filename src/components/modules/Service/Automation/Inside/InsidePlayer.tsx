"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { WORKFLOW, WORKFLOW_PARTS, WORKFLOW_RUNS, type NodeId } from "@/content/services/autoInside";
import { cycle } from "@/lib/cycle";
import { edgePath, inspectedStep, runFrame, runSchedule, stepMoment } from "@/lib/workflowRun";

type InsidePlayerProps = {
  // the server-rendered parts: the workflow's name, the canvas, the run log, the four parts and the note
  title: ReactNode;
  canvas: ReactNode;
  log: ReactNode;
  parts: ReactNode;
  note: string;
};

const KIND = new Map(WORKFLOW.nodes.map((node) => [node.id, node.kind]));
const PLANS = WORKFLOW_RUNS.map((run) => runSchedule(run.steps.map((step) => KIND.get(step.node)!)));
const PART = new Map(WORKFLOW_PARTS.map((part) => [part.kind, part]));

const toggle = (el: Element, name: string, on: boolean) => {
  if (el.classList.contains(name) !== on) el.classList.toggle(name, on);
};

type Shown = { step: number; state: "Waiting" | "Running" | "Done" };

// The workflow canvas's clock, run buttons and inspector. Once on screen, the chosen run plays (runFrame says what
// shows when; this only writes it: .run and .done on the nodes, .lit on the connectors the data has passed, the
// data's path and how far along it is, the log lines ticked in, the part lit) and, when it has rested, the other run
// plays. Choosing a run plays it from the start and stops at its end. A node, or the step buttons, jumps the run to
// that step and pauses it there; Play carries on. It pauses off screen. With reduced motion nothing moves: the run
// shows whole and the buttons only change what the inspector shows.
export function InsidePlayer({ title, canvas, log, parts, note }: InsidePlayerProps) {
  const [run, setRun] = useState(0);
  const [paused, setPaused] = useState(false);
  const [shown, setShown] = useState<Shown>({ step: 0, state: "Done" });
  const root = useRef<HTMLDivElement>(null);
  const clock = useRef({ run: 0, picked: false, paused: false, elapsed: 0, live: false, restart: () => {} });

  useEffect(() => {
    const box = root.current;
    if (!box) return;
    const state = clock.current;
    const nodes = new Map([...box.querySelectorAll<HTMLElement>("[data-node]")].map((el) => [el.dataset.node as NodeId, el]));
    const lines = [...box.querySelectorAll<HTMLElement>(".ai-tree [data-to]")];
    const ends = [...box.querySelectorAll<HTMLElement>(".ai-tree [data-end]")];
    const logLines = [...box.querySelectorAll<HTMLElement>(".ai-log li")];
    const parts = [...box.querySelectorAll<HTMLElement>(".ai-parts [data-kind]")];
    const canvasEl = box.querySelector<HTMLElement>(".ai-canvas")!;
    const branches = box.querySelector<HTMLElement>(".ai-br")!;
    const packet = box.querySelector<SVGSVGElement>(".ai-pk")!;
    const [trail, head] = [...packet.querySelectorAll<SVGPathElement>("path")];
    const dot = packet.querySelector<SVGCircleElement>("circle")!;
    const live = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let edgeKey = "";
    let edgeLength = 0;
    let lastShown = "";

    const draw = (index: number, t: number) => {
      const current = WORKFLOW_RUNS[index]!;
      const plan = PLANS[index]!;
      const frame = runFrame(plan, Math.min(t, plan.finish));
      const path = current.steps.map((step) => step.node);
      const step = inspectedStep(frame);
      // with reduced motion the run shows whole, so every step is done
      const stepState: Shown["state"] =
        !live || frame.done > step || frame.finished ? "Done" : frame.step === step && frame.phase === "run" ? "Running" : "Waiting";
      const key = `${step}:${stepState}`;
      if (key !== lastShown) {
        lastShown = key;
        setShown({ step, state: stepState });
      }
      nodes.forEach((el, id) => toggle(el, "sel", id === path[step]));
      if (!live) return;

      // the nodes, the connectors and the flags
      const passed = new Set(path.filter((_, at) => at < frame.step || (at === frame.step && frame.phase !== "travel")));
      if (frame.step >= 0 && frame.phase === "travel") passed.delete(path[frame.step]!);
      nodes.forEach((el, id) => {
        const at = path.indexOf(id);
        toggle(el, "run", at === frame.step && frame.phase === "run");
        toggle(el, "done", at >= 0 && at < frame.done);
        el.style.setProperty("--r", at === frame.step ? String(frame.run) : at >= 0 && at < frame.done ? "1" : "0");
      });
      for (const line of lines)
        toggle(
          line,
          "lit",
          line.dataset.to!.split(" ").some((id) => passed.has(id as NodeId)),
        );
      for (const end of ends) toggle(end, "lit", frame.finished && end.dataset.end!.split(" ").includes(current.id));

      // the log: one line per step done, then the last
      let ticked = 0;
      for (const line of logLines) {
        if (line.dataset.run !== current.id) continue;
        const show = line.classList.contains("end") ? frame.finished : ticked++ < frame.done;
        toggle(line, "in", show);
      }
      const kind = frame.step >= 0 ? KIND.get(path[frame.step]!) : undefined;
      for (const part of parts) toggle(part, "on", part.dataset.kind === kind && !frame.finished);

      // the data on its way along the connector into the step playing
      const travelling = frame.step > 0 && frame.phase === "travel";
      const edge = travelling ? `${index}:${frame.step}` : "";
      if (edge && edge !== edgeKey) {
        const from = nodes.get(path[frame.step - 1]!)!.getBoundingClientRect();
        const to = nodes.get(path[frame.step]!)!.getBoundingClientRect();
        const base = canvasEl.getBoundingClientRect();
        const fork = branches.getBoundingClientRect().top - base.top + 1;
        const intoBranch = KIND.get(path[frame.step - 1]!) === "condition";
        const d = edgePath(
          { x: from.left + from.width / 2 - base.left, bottom: from.bottom - base.top },
          { x: to.left + to.width / 2 - base.left, top: to.top - base.top },
          intoBranch ? fork : null,
        );
        trail!.setAttribute("d", d);
        head!.setAttribute("d", d);
        edgeLength = trail!.getTotalLength();
      }
      edgeKey = edge;
      toggle(packet, "on", travelling);
      packet.style.setProperty("--b", frame.travel.toFixed(3));
      if (travelling && edgeLength) {
        const point = trail!.getPointAtLength(frame.travel * edgeLength);
        dot.setAttribute("cx", point.x.toFixed(1));
        dot.setAttribute("cy", point.y.toFixed(1));
      }
      box.dataset.phase = frame.phase;
    };

    state.live = live;
    if (live) box.classList.add("live");
    draw(state.run, state.elapsed);
    if (!live) {
      state.restart = () => draw(state.run, state.elapsed);
      return () => {
        state.restart = () => {};
      };
    }

    let frame = 0;
    let last = 0;
    let onScreen = false;
    const tick = (now: number) => {
      frame = 0;
      const step = last ? Math.min(100, now - last) : 0;
      last = now;
      const plan = PLANS[state.run]!;
      state.elapsed += step;
      if (state.elapsed >= plan.total && !state.picked) {
        state.run = cycle(state.run, 1, WORKFLOW_RUNS.length);
        state.elapsed = 0;
        setRun(state.run);
      }
      draw(state.run, state.elapsed);
      if (state.picked && state.elapsed >= plan.finish) return;
      frame = requestAnimationFrame(tick);
    };
    const go = () => {
      if (!frame && onScreen && !state.paused) {
        last = 0;
        frame = requestAnimationFrame(tick);
      } else if (frame && (!onScreen || state.paused)) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    state.restart = () => {
      edgeKey = "";
      draw(state.run, state.elapsed);
      go();
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        onScreen = Boolean(entry?.isIntersecting);
        go();
      },
      { threshold: 0.3 },
    );
    seen.observe(canvasEl);
    const onResize = () => {
      edgeKey = "";
      draw(state.run, state.elapsed);
    };
    window.addEventListener("resize", onResize);
    return () => {
      seen.disconnect();
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
      state.restart = () => {};
      box.classList.remove("live");
    };
  }, []);

  const steps = WORKFLOW_RUNS[run]!.steps;

  // play a run from the start
  const chooseRun = (index: number) => {
    setRun(index);
    setPaused(false);
    Object.assign(clock.current, { run: index, picked: true, paused: false, elapsed: 0 });
    clock.current.restart();
  };

  // jump to a step of a run and hold it there
  const jumpTo = (index: number, step: number) => {
    setRun(index);
    setPaused(true);
    Object.assign(clock.current, { run: index, picked: true, paused: true, elapsed: stepMoment(PLANS[index]!, step) });
    clock.current.restart();
  };

  const onCanvasClick = (event: MouseEvent<HTMLDivElement>) => {
    const id = (event.target as Element).closest<HTMLElement>("[data-node]")?.dataset.node as NodeId | undefined;
    if (!id) return;
    // the run playing if it passes through the node, otherwise the run that does
    const order = [run, ...WORKFLOW_RUNS.map((_, at) => at).filter((at) => at !== run)];
    const index = order.find((at) => WORKFLOW_RUNS[at]!.steps.some((step) => step.node === id)) ?? run;
    jumpTo(
      index,
      WORKFLOW_RUNS[index]!.steps.findIndex((step) => step.node === id),
    );
  };

  const togglePause = () => {
    const next = !paused;
    setPaused(next);
    const state = clock.current;
    state.paused = next;
    if (!next && state.elapsed >= PLANS[state.run]!.finish) state.elapsed = 0;
    state.restart();
  };

  const current = steps[shown.step] ?? steps[0]!;
  const node = WORKFLOW.nodes.find((item) => item.id === current.node)!;
  const part = PART.get(node.kind)!;

  return (
    <div className="ai-wf" ref={root} data-run={WORKFLOW_RUNS[run]!.id}>
      <div className="ai-card">
        <div className="ai-top">
          {title}
          <div className="ai-runs" role="group" aria-label="Example runs">
            {WORKFLOW_RUNS.map((item, index) => (
              <button key={item.id} type="button" aria-pressed={index === run} onClick={() => chooseRun(index)}>
                <b>{item.label}</b>
                <span>{item.lead}</span>
              </button>
            ))}
          </div>
          <button type="button" className="ai-play" data-paused={paused} onClick={togglePause}>
            <span className="ic" aria-hidden="true" />
            <span className="lb">{paused ? "Play" : "Pause"}</span>
            <span className="sr-only"> the example run</span>
          </button>
        </div>
        <div className="ai-body">
          <div className="ai-canvas" onClick={onCanvasClick}>
            {canvas}
            <svg className="ai-pk" aria-hidden="true">
              <path className="trail" pathLength={1} />
              <path className="head" pathLength={1} />
              <circle r="6" />
            </svg>
          </div>
          <div className="ai-side">
            <div className="ai-insp" aria-live={paused ? "polite" : "off"}>
              <div className="hd">
                <span className={`ti k-${node.kind}`} aria-hidden="true">
                  <svg>
                    <use href={`#${node.icon}`} />
                  </svg>
                </span>
                <div>
                  <small>
                    {part.num} · {part.name}
                  </small>
                  <b>{node.title}</b>
                </div>
                <span className={`st s-${shown.state.toLowerCase()}`}>{shown.state}</span>
              </div>
              <dl>
                <div>
                  <dt>In This Run</dt>
                  <dd>{shown.state === "Done" ? current.result.out : "…"}</dd>
                </div>
                <div>
                  <dt>Logged</dt>
                  <dd>{shown.state === "Done" ? current.result.time : "…"}</dd>
                </div>
              </dl>
              <p className="def">{part.text}</p>
              <div className="nav">
                <button type="button" aria-label="Previous step" disabled={shown.step === 0} onClick={() => jumpTo(run, shown.step - 1)}>
                  <svg aria-hidden="true">
                    <use href="#i-arrow-left" />
                  </svg>
                </button>
                <span>
                  Step {shown.step + 1} of {steps.length}
                </span>
                <button type="button" aria-label="Next step" disabled={shown.step === steps.length - 1} onClick={() => jumpTo(run, shown.step + 1)}>
                  <svg aria-hidden="true">
                    <use href="#i-arrow-right" />
                  </svg>
                </button>
              </div>
            </div>
            {log}
          </div>
        </div>
      </div>
      <p className="ai-nt">{note}</p>
      {parts}
    </div>
  );
}
