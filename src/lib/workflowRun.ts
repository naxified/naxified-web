// AI Automation, "Inside A Workflow": when each step of an example run plays, in milliseconds from the start of the
// run, what the canvas shows at any moment, and the path the data takes between two nodes. The trigger fires where it
// stands; every later step starts with the data travelling along the connector from the step before, then the node
// runs (a wait runs longer, its time fast-forwarded), then its output and its log line show for a moment before the
// next step. The component only measures the nodes and writes what these return.

import { roundedPath, type Point } from "./reportFlow";

export const RUN_TIMING = {
  /** the canvas at rest before the trigger fires */
  lead: 600,
  /** the data travelling along one connector */
  travel: 750,
  /** a node running, and a wait running (its time fast-forwarded) */
  run: 650,
  wait: 1300,
  /** a node's output showing before the data moves on */
  show: 950,
  /** from the last node's output to the run log's last line */
  finish: 500,
  /** the finished run rests this long before the next */
  rest: 3600,
} as const;

export type RunTiming = { [K in keyof typeof RUN_TIMING]: number };

export type StepTimes = { start: number; arrive: number; done: number };

export type RunSchedule = { steps: StepTimes[]; finish: number; total: number };

export function runSchedule(kinds: readonly string[], timing: RunTiming = RUN_TIMING): RunSchedule {
  let at = timing.lead;
  const steps = kinds.map((kind, index) => {
    const start = at;
    const arrive = index === 0 ? start : start + timing.travel;
    const done = arrive + (kind === "wait" ? timing.wait : timing.run);
    at = done + timing.show;
    return { start, arrive, done };
  });
  const last = steps[steps.length - 1];
  const finish = (last ? last.done : timing.lead) + timing.finish;
  return { steps, finish, total: finish + timing.rest };
}

export type RunPhase = "idle" | "travel" | "run" | "show" | "finished";

export type RunFrame = {
  /** the step playing (travelling to, running or showing), -1 before the trigger fires */
  step: number;
  phase: RunPhase;
  /** how far the data has travelled along the connector into `step` (0 to 1) */
  travel: number;
  /** how far the node has run (0 to 1) */
  run: number;
  /** how many steps are done (their output shown, their log line written) */
  done: number;
  /** the run log's last line is written */
  finished: boolean;
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function runFrame(schedule: RunSchedule, t: number): RunFrame {
  const { steps } = schedule;
  const done = steps.filter((step) => t >= step.done).length;
  const finished = steps.length > 0 && t >= schedule.finish;
  let step = -1;
  for (let index = 0; index < steps.length; index++) if (t >= steps[index]!.start) step = index;
  const times = steps[step];
  if (!times) return { step: -1, phase: "idle", travel: 0, run: 0, done: 0, finished: false };
  const span = times.arrive - times.start;
  const travel = span > 0 ? clamp01((t - times.start) / span) : 1;
  const run = clamp01((t - times.arrive) / (times.done - times.arrive));
  const phase: RunPhase = finished ? "finished" : t < times.arrive ? "travel" : t < times.done ? "run" : "show";
  return { step, phase, travel: Math.round(travel * 1000) / 1000, run: Math.round(run * 1000) / 1000, done, finished };
}

/** The moment to jump to when a step is picked: that node has just shown its output. */
export function stepMoment(schedule: RunSchedule, step: number): number {
  const times = schedule.steps[Math.min(Math.max(step, 0), schedule.steps.length - 1)];
  return times ? times.done : 0;
}

/** The step to show in the inspector at a moment: the one playing, or the trigger before anything plays. */
export function inspectedStep(frame: RunFrame): number {
  return Math.max(0, frame.step);
}

/**
 * The connector the data follows from one node to the next, in the canvas's pixels: straight down when the two stand
 * in one column, or, into a branch, down to the fork's line (`forkY`), along it to the branch's column and down into
 * the node, its corners rounded.
 */
export function edgePath(from: { x: number; bottom: number }, to: { x: number; top: number }, forkY: number | null, radius = 12): string {
  const points: Point[] =
    forkY === null || Math.abs(from.x - to.x) < 1
      ? [
          { x: from.x, y: from.bottom },
          { x: to.x, y: to.top },
        ]
      : [
          { x: from.x, y: from.bottom },
          { x: from.x, y: forkY },
          { x: to.x, y: forkY },
          { x: to.x, y: to.top },
        ];
  return roundedPath(points, radius);
}
