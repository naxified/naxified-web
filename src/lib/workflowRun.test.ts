import { describe, expect, it } from "vitest";
import { WORKFLOW, WORKFLOW_RUNS } from "@/content/services/autoInside";
import { RUN_TIMING, edgePath, inspectedStep, runFrame, runSchedule, stepMoment } from "./workflowRun";

const KINDS = ["trigger", "action", "wait", "condition"];

describe("runSchedule", () => {
  const plan = runSchedule(KINDS);

  it("fires the trigger where it stands, then sends the data along each connector", () => {
    expect(plan.steps[0]).toEqual({ start: 600, arrive: 600, done: 1250 });
    expect(plan.steps[1]).toEqual({ start: 2200, arrive: 2950, done: 3600 });
  });

  it("runs a wait longer, its time fast-forwarded", () => {
    const wait = plan.steps[2]!;
    expect(wait.done - wait.arrive).toBe(RUN_TIMING.wait);
  });

  it("writes the last log line after the last output, then rests", () => {
    expect(plan.finish).toBe(plan.steps[3]!.done + RUN_TIMING.finish);
    expect(plan.total).toBe(plan.finish + RUN_TIMING.rest);
  });

  it("plays each example run in under twenty-five seconds", () => {
    const kinds = new Map(WORKFLOW.nodes.map((node) => [node.id, node.kind]));
    for (const run of WORKFLOW_RUNS) expect(runSchedule(run.steps.map((step) => kinds.get(step.node)!)).total).toBeLessThan(25_000);
  });
});

describe("runFrame", () => {
  const plan = runSchedule(KINDS);

  it("rests before the trigger fires", () => {
    expect(runFrame(plan, 0)).toEqual({ step: -1, phase: "idle", travel: 0, run: 0, done: 0, finished: false });
  });

  it("runs the trigger, then shows its output", () => {
    expect(runFrame(plan, 925)).toMatchObject({ step: 0, phase: "run", travel: 1, run: 0.5, done: 0 });
    expect(runFrame(plan, 1300)).toMatchObject({ step: 0, phase: "show", done: 1 });
  });

  it("moves the data along the connector into the next node", () => {
    expect(runFrame(plan, 2200 + 375)).toMatchObject({ step: 1, phase: "travel", travel: 0.5, run: 0, done: 1 });
  });

  it("finishes with every step done", () => {
    expect(runFrame(plan, plan.finish)).toMatchObject({ step: 3, phase: "finished", done: 4, finished: true });
  });
});

describe("picking a step", () => {
  const plan = runSchedule(KINDS);

  it("jumps to the moment that node has shown its output", () => {
    expect(stepMoment(plan, 1)).toBe(3600);
    expect(runFrame(plan, stepMoment(plan, 1))).toMatchObject({ step: 1, phase: "show", done: 2 });
    expect(stepMoment(plan, 99)).toBe(plan.steps[3]!.done);
  });

  it("inspects the trigger before anything plays", () => {
    expect(inspectedStep(runFrame(plan, 0))).toBe(0);
    expect(inspectedStep(runFrame(plan, 2300))).toBe(1);
  });
});

describe("edgePath", () => {
  it("goes straight down within a column", () => {
    expect(edgePath({ x: 100, bottom: 50 }, { x: 100, top: 80 }, 60)).toBe("M100 50 L100 80");
  });

  it("turns along the fork into a branch", () => {
    expect(edgePath({ x: 200, bottom: 0 }, { x: 100, top: 60 }, 30, 10)).toBe("M200 0 L200 20 Q200 30 190 30 L110 30 Q100 30 100 40 L100 60");
  });
});
