import type { CSSProperties } from "react";
import { WORKFLOW, WORKFLOW_CHAINED, WORKFLOW_PARTS, WORKFLOW_RUNS, type NodeId, type PartKind, type WorkflowNode } from "@/content/services/autoInside";
import { InsidePlayer } from "./InsidePlayer";

const PART = Object.fromEntries(WORKFLOW_PARTS.map((part) => [part.kind, part])) as Record<PartKind, (typeof WORKFLOW_PARTS)[number]>;
const NODE = Object.fromEntries(WORKFLOW.nodes.map((node) => [node.id, node])) as Record<NodeId, WorkflowNode>;
// the runs that pass through a node (or along the connector into it), for the CSS
const runsThrough = (...ids: NodeId[]) =>
  WORKFLOW_RUNS.filter((run) => run.steps.some((step) => ids.includes(step.node)))
    .map((run) => run.id)
    .join(" ");
// the word each kind of node writes in the run log
const LOG_KIND: Record<PartKind, string> = { trigger: "trigger", action: "action", wait: "wait", condition: "if" };

function Icon({ id }: { id: string }) {
  return (
    <svg aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

function Flag() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" x2="4" y1="22" y2="15" />
    </svg>
  );
}

// One node on the canvas: a button that shows it in the inspector. Under its title, what it did in each run (the
// CSS shows the chosen run's); while a run plays, it runs (.run, its bar filling) and then shows it (.done).
function Node({ id }: { id: NodeId }) {
  const node = NODE[id];
  const part = PART[node.kind];
  return (
    <button type="button" className={`ai-nd k-${node.kind}`} data-node={id} data-runs={runsThrough(id)}>
      <span className="ti">
        <Icon id={node.icon} />
      </span>
      <span className="tx">
        <small>{part.name}</small>
        <b>{node.title}</b>
        <span className="out">
          {WORKFLOW_RUNS.map((run) => {
            const step = run.steps.find((item) => item.node === id);
            return step ? (
              <em key={run.id} data-run={run.id}>
                {step.result.out}
              </em>
            ) : (
              <em key={run.id} data-run={run.id} className="no">
                Not on this run
              </em>
            );
          })}
        </span>
      </span>
      <span className="ok" aria-hidden="true">
        <Icon id="i-check" />
      </span>
      <span className="bar" aria-hidden="true" />
    </button>
  );
}

// A connector into a node (data-to), lit once the data has passed along it.
function Line({ to, className = "" }: { to: NodeId[]; className?: string }) {
  return <i className={`ln ${className}`} data-to={to.join(" ")} data-runs={runsThrough(...to)} aria-hidden="true" />;
}

// The canvas: the trunk (trigger, action, wait, condition), then the condition's two branches side by side.
function Canvas() {
  return (
    <div className="ai-tree">
      <div className="ai-trunk">
        <Node id="form" />
        <Line to={["text"]} />
        <Node id="text" />
        <Line to={["wait"]} />
        <Node id="wait" />
        <Line to={["replied"]} />
        <Node id="replied" />
        <Line to={["link", "call"]} className="stub" />
      </div>
      <div className="ai-br">
        <i className="fh y" data-to="link" data-runs={runsThrough("link")} aria-hidden="true" />
        <i className="fh n" data-to="call" data-runs={runsThrough("call")} aria-hidden="true" />
        <div className="ai-col y">
          <Line to={["link"]} className="up" />
          <span className="pl">Yes</span>
          <Line to={["link"]} />
          <Node id="link" />
          <Line to={["alert"]} />
          <Node id="alert" />
          <Line to={["alert"]} className="tail" />
          <span className="en" data-end={runsThrough("alert")}>
            <Flag />
          </span>
        </div>
        <div className="ai-col n">
          <Line to={["call"]} className="up" />
          <span className="pl">No</span>
          <Line to={["call"]} />
          <Node id="call" />
          <Line to={["day"]} />
          <Node id="day" />
          <Line to={["follow"]} />
          <Node id="follow" />
          <Line to={["follow"]} className="tail" />
          <span className="en" data-end={runsThrough("follow")}>
            <Flag />
          </span>
        </div>
      </div>
    </div>
  );
}

// The run log: every run's lines (the CSS shows the chosen run's); while a run plays they tick in one by one.
function RunLog() {
  return (
    <div className="ai-log">
      <div className="hd" aria-hidden="true">
        <i />
        <i />
        <i />
        <small>Run Log</small>
      </div>
      <ol aria-label="Run log">
        {WORKFLOW_RUNS.map((run) => [
          ...run.steps.map((step, index) => (
            <li key={`${run.id}${step.node}`} data-run={run.id} style={{ "--i": index } as CSSProperties}>
              <time>{step.result.time}</time>
              <b>{LOG_KIND[NODE[step.node].kind]}</b>
              <span>{step.result.log}</span>
            </li>
          )),
          <li key={`${run.id}end`} data-run={run.id} className="end">
            <time>{run.finish.time}</time>
            <b>done</b>
            <span>{run.finish.log}</span>
          </li>,
        ])}
      </ol>
    </div>
  );
}

// The four parts, the one the run is in lit; and how workflows chain together.
function Parts() {
  return (
    <ul className="ai-parts">
      {WORKFLOW_PARTS.map((part) => (
        <li key={part.kind} className={`k-${part.kind}`} data-kind={part.kind}>
          <span className="ti">
            <Icon id={part.icon} />
          </span>
          <h3>
            <em>{part.num}</em>
            {part.name}
          </h3>
          <p>{part.text}</p>
        </li>
      ))}
      <li className="ch">
        <span className="ti">
          <Icon id="i-workflow" />
        </span>
        <div>
          <small>{WORKFLOW_CHAINED.label}</small>
          <p>{WORKFLOW_CHAINED.text}</p>
        </div>
      </li>
    </ul>
  );
}

// AI Automation, "Inside A Workflow" (asked by the client, in place of the artboard's list beside a still diagram): a
// workflow canvas. New Lead Follow-Up as nodes on a dark canvas; while on screen, an example run plays through it: the
// trigger fires, the data travels along each connector, each node runs and shows what it did, the run log ticks a
// line for each and the part it is in lights below. Two runs, one down each branch, as buttons; any node, or the step
// buttons, shows that step in the inspector. Without JavaScript, or with reduced motion, the first run shows whole.
export function AutoInside() {
  return (
    <InsidePlayer
      title={
        <div className="ai-name">
          <span className="ic" aria-hidden="true">
            <Icon id="i-workflow" />
          </span>
          <div>
            <small>Example Workflow</small>
            <h3>{WORKFLOW.name}</h3>
          </div>
        </div>
      }
      canvas={<Canvas />}
      log={<RunLog />}
      parts={<Parts />}
      note={WORKFLOW.note}
    />
  );
}
