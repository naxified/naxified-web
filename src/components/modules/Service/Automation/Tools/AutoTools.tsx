import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import brandNaxifiedSymbolGlow from "@/assets/brand/naxified-symbol-glow.svg";
import { AutoStory } from "@/components/shared/AutoStory/AutoStory";
import { AUTO_TOOL_FLOWS, AUTO_TOOL_GROUPS, AUTO_TOOL_ORBIT, type AutoTool, type AutoToolGroupId, type AutoToolId } from "@/content/services/autoTools";
import { orbitPoint } from "@/lib/automationMotion";
import { ToolFilter } from "./ToolFilter";
import { ToolsArrival } from "./ToolsArrival";

// the orbits' radii, as a percentage of the stage
const INNER = 20;
const OUTER = 41;

const TOOLS = new Map<AutoToolId, AutoTool & { group: AutoToolGroupId }>(
  AUTO_TOOL_GROUPS.flatMap((group) => group.tools.map((tool) => [tool.id, { ...tool, group: group.id }] as const)),
);
const PLATFORMS = AUTO_TOOL_GROUPS.find((group) => group.id === "platforms")?.tools ?? [];
const outerPoint = (id: AutoToolId) => orbitPoint(AUTO_TOOL_ORBIT.indexOf(id), AUTO_TOOL_ORBIT.length, OUTER);

// When something happens: during flow `step`, from `from` to `to` of it (AutoStory's data-k / data-on).
const k = (step: number, from: number, to: number) => `${step}:${from}:${to}`;

function Logo({ tool }: { tool: AutoTool }) {
  return tool.logo ? (
    <Image src={tool.logo} alt="" />
  ) : (
    <svg aria-hidden="true">
      <use href={`#i-${tool.icon}`} />
    </svg>
  );
}

// A tool on an orbit, kept upright while the orbit turns.
function Node({ id, x, y }: { id: AutoToolId; x: number; y: number }) {
  const tool = TOOLS.get(id)!;
  return (
    <span className="tc-n" data-g={tool.group} style={{ "--x": `${x}%`, "--y": `${y}%` } as CSSProperties}>
      <span className="up">
        <span className="lo">
          <Logo tool={tool} />
        </span>
        <small>{tool.name}</small>
      </span>
    </span>
  );
}

// A line from the hub out to a tool, at its angle on the orbit, `r` long.
function Spoke({ angle, r, group, children }: { angle: number; r: number; group?: AutoToolGroupId; children?: ReactNode }) {
  return (
    <span className="tc-sp" data-g={group} style={{ "--a": `${angle}deg`, "--r": `${r}%` } as CSSProperties}>
      {children}
    </span>
  );
}

// AI Automation page, "Built On Tools You Trust, Connected To The Ones You Use." (the artboard's .a7-tg, redesigned
// at the client's request, after Magic UI's orbiting circles and animated beam): the four groups of tools beside a
// constellation, the Naxified hub in the middle, the automation platforms circling it and every other tool on the
// outer orbit. One connection at a time, a light runs in from a tool, through the hub and out to another, and the
// line under the stage says what happened (AutoStory). Each group's heading lights its tools on the orbits
// (ToolFilter). The groups keep the artboard's tools and notes; the stage is decoration. On a laptop the groups
// come in with the scroll, each connected to the hub by a beam, and the orbits spin up once all four are in
// (ToolsArrival).
export function AutoTools() {
  return (
    <section className="n-sec wh sx7" aria-label="Tools we connect">
      <div className="n-w">
        <div className="n-hd n-r">
          <div>
            <span className="s-tag">
              <i />
              Tools We Connect
            </span>
            <h2 className="n-h2">
              Built On Tools You Trust,
              <br />
              <span className="n-mu" data-two>
                Connected To The Ones You Use.
              </span>
            </h2>
          </div>
          <div className="rt">
            <p className="n-lead">We build on proven automation platforms and connect the apps you already run, so you keep the tools your team knows.</p>
          </div>
        </div>
        <ToolFilter className="tc">
          <div className="tc-gs">
            {AUTO_TOOL_GROUPS.map((group) => (
              <article key={group.id} className="tc-g" data-g={group.id}>
                <h3>
                  <button type="button" data-filter={group.id} aria-pressed="false">
                    <span>{group.label}</span>
                    <small aria-hidden="true">
                      <svg>
                        <use href="#i-eye" />
                      </svg>
                    </small>
                  </button>
                </h3>
                <ul>
                  {group.tools.map((tool) => (
                    <li key={tool.id}>
                      <span className="lo">
                        <Logo tool={tool} />
                      </span>
                      {tool.name}
                    </li>
                  ))}
                </ul>
                <p>{group.note}</p>
              </article>
            ))}
          </div>
          <AutoStory className="tc-run" steps={AUTO_TOOL_FLOWS.length} stepMs={2900} holdStart={500} holdEnd={2900} watch=".tc-st">
            <div className="tc-st" aria-hidden="true">
              <span className="tc-glow" />
              {/* the outer orbit: its ring, a spoke to each tool, the lights of every connection, and the tools */}
              <span className="tc-o out">
                <i className="rg" />
                {AUTO_TOOL_ORBIT.map((id) => (
                  <Spoke key={id} angle={outerPoint(id).angle} r={OUTER} group={TOOLS.get(id)!.group} />
                ))}
                {AUTO_TOOL_FLOWS.map((flow, step) => (
                  <span key={`${flow.from}-${flow.to}`} className="tc-fl">
                    <Spoke angle={outerPoint(flow.from).angle} r={OUTER}>
                      <i className="cm in" data-k={k(step, 0.06, 0.42)} data-on={k(step, 0.06, 0.42)} />
                    </Spoke>
                    <Spoke angle={outerPoint(flow.to).angle} r={OUTER}>
                      <i className="cm" data-k={k(step, 0.5, 0.86)} data-on={k(step, 0.5, 0.86)} />
                    </Spoke>
                    <i
                      className="pg"
                      data-on={k(step, 0, 0.42)}
                      style={{ "--x": `${outerPoint(flow.from).x}%`, "--y": `${outerPoint(flow.from).y}%` } as CSSProperties}
                    />
                    <i
                      className="pg to"
                      data-on={k(step, 0.8, 1)}
                      style={{ "--x": `${outerPoint(flow.to).x}%`, "--y": `${outerPoint(flow.to).y}%` } as CSSProperties}
                    />
                  </span>
                ))}
                {AUTO_TOOL_ORBIT.map((id) => (
                  <Node key={id} id={id} {...outerPoint(id)} />
                ))}
              </span>
              {/* the inner orbit: the automation platforms, which run every workflow */}
              <span className="tc-o in">
                <i className="rg" />
                {PLATFORMS.map((tool, index) => (
                  <Node key={tool.id} id={tool.id} {...orbitPoint(index, PLATFORMS.length, INNER, 60)} />
                ))}
              </span>
              {/* the hub, which pulses as each connection runs through it */}
              <span className="tc-hub">
                {AUTO_TOOL_FLOWS.map((flow, step) => (
                  <i key={`${flow.from}-${flow.to}`} className="hq" data-on={k(step, 0.36, 0.6)} />
                ))}
                <Image src={brandNaxifiedSymbolGlow} alt="" />
                <small>Your Workflows</small>
              </span>
            </div>
            <ol className="tc-cap" data-caps>
              {AUTO_TOOL_FLOWS.map((flow) => {
                const from = TOOLS.get(flow.from)!;
                const to = TOOLS.get(flow.to)!;
                return (
                  <li key={`${flow.from}-${flow.to}`}>
                    <span className="pr" aria-hidden="true">
                      <span className="lo">
                        <Logo tool={from} />
                      </span>
                      <i />
                      <span className="lo hb">
                        <Image src={brandNaxifiedSymbolGlow} alt="" />
                      </span>
                      <i />
                      <span className="lo">
                        <Logo tool={to} />
                      </span>
                    </span>
                    {flow.text}
                  </li>
                );
              })}
            </ol>
          </AutoStory>
          <ToolsArrival count={AUTO_TOOL_GROUPS.length} />
        </ToolFilter>
      </div>
    </section>
  );
}
