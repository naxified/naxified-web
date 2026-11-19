import Image from "next/image";
import { SERVICE_TOOLS } from "@/content/services/tools";

// 4 Tools: the platforms we design and build on, so a client is never locked in.
export function ToolsGrid() {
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
        <div className="p-tools">
          {SERVICE_TOOLS.map((tool) => (
            <div key={tool.name}>
              <Image src={tool.logo} alt="" width={32} height={32} />
              <span>{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
