import type { CSSProperties } from "react";
import { Fragment } from "react";
import Image from "next/image";
import { SERVICE_TOOL_GROUPS } from "@/content/services/tools";

// Each column's loop, in seconds: different speeds, so the wall never moves in step.
const SPEEDS = [34, 42, 30, 38];

// 4 Tools: the copy on the left; on the right a wall of the tools, one column per kind of work, each running
// slowly up or down with soft edges (asked by the client). A column pauses under the pointer, and a tool turns
// to glass on hover. The columns are decoration; the tools are listed once for screen readers.
export function ToolsGrid() {
  return (
    <section className="zsec zpa tw">
      <div className="zwrap tw-in">
        <div className="tw-copy">
          <span className="s-tag">
            <i />
            Tools
          </span>
          <h2 className="s-h2">
            Built With The Tools<span className="it">You Already Use.</span>
          </h2>
          <p className="s-lead">We design in Figma and build on the platform that suits your team, so you are never locked in.</p>
          <ul className="tw-keys">
            {SERVICE_TOOL_GROUPS.map((group) => (
              <li key={group.name}>
                <span className="tw-dot" aria-hidden="true" />
                <b>{group.name}</b>
                <span>{group.tools.map((tool) => tool.name).join(", ")}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="tw-wall" aria-hidden="true">
          {SERVICE_TOOL_GROUPS.map((group, c) => (
            <div className={c % 2 ? "tw-col down" : "tw-col"} key={group.name} style={{ "--dur": `${SPEEDS[c] ?? 36}s` } as CSSProperties}>
              <span className="tw-h">{group.name}</span>
              <div className="tw-mask">
                {/* the column twice over, so the loop runs on the second copy */}
                <div className="tw-trk">
                  {[0, 1].map((copy) => (
                    <Fragment key={copy}>
                      {group.tools.map((tool) => (
                        <div className="p-tc" key={`${copy}-${tool.name}`}>
                          <Image src={tool.logo} alt="" width={36} height={36} draggable={false} />
                          <span>{tool.name}</span>
                        </div>
                      ))}
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
