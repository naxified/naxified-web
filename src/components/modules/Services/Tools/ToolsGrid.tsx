import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import { DragMarquee } from "@/components/shared/DragMarquee/DragMarquee";
import { SERVICE_TOOL_ROWS } from "@/content/services/tools";

// How many times each row repeats: one copy of a row is about 1600px, so four keep it full at 2560px.
const COPIES = 4;

// 4 Tools: the platforms we design, build, grow and automate with, so a client is never locked in. Two rows run
// in opposite directions (asked by the client); each can be grabbed and pulled, and pauses under the pointer.
export function ToolsGrid() {
  const names = SERVICE_TOOL_ROWS.flat().map((tool) => tool.name);

  return (
    <section className="zsec zpa">
      <div className="zwrap">
        <div className="s-head">
          <div>
            <span className="s-tag">
              <i />
              Tools
            </span>
            <h2 className="s-h2">
              Built With The Tools<span className="it">You Already Use.</span>
            </h2>
          </div>
          <div className="zr">
            <p className="s-lead">We design in Figma and build on the platform that suits your team, so you are never locked in.</p>
          </div>
        </div>
      </div>
      {/* the running rows are decoration; the same tools are listed once for screen readers */}
      <p className="sr-only">Tools we use: {names.join(", ")}.</p>
      <div className="p-tmq" aria-hidden="true">
        {SERVICE_TOOL_ROWS.map((row, r) => (
          <DragMarquee key={r} className={r % 2 ? "p-tmr r" : "p-tmr"} style={{ "--k": String(COPIES) } as CSSProperties}>
            {/* the row COPIES times over, so it stays full on screens up to 2560px wide while the loop runs */}
            <div className="trk">
              {Array.from({ length: COPIES }, (_, copy) => copy).map((copy) => (
                <Fragment key={copy}>
                  {row.map((tool) => (
                    <div className="p-tc" key={`${copy}-${tool.name}`}>
                      <Image src={tool.logo} alt="" width={34} height={34} draggable={false} />
                      <span>{tool.name}</span>
                    </div>
                  ))}
                </Fragment>
              ))}
            </div>
          </DragMarquee>
        ))}
      </div>
    </section>
  );
}
