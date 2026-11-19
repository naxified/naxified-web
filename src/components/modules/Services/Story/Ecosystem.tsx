import type { CSSProperties } from "react";
import Image from "next/image";
import brandNaxifiedSymbolGlow from "@/assets/brand/naxified-symbol-glow.svg";
import { SERVICE_GROUPS } from "@/content/services/catalog";
import { SERVICE_DIAGRAM_TOOLS } from "@/content/services/tools";
import { EcoCall } from "./EcoCall";
import { GroupCard } from "./GroupCard";

// The diagram is drawn on a 1280 x 480 canvas (scaled to fit by ServiceStory, stacked on phones).
const W = 1280;
const H = 480;
const HUB = { x: 620, y: 240, r: 84 };
const CARD_RIGHT = 300;
const CARD_Y = [136, 240, 344];
const TILE = 64;
const GAP = 14;
const COLS = 3;
const GRID_LEFT = W - 40 - (COLS * TILE + (COLS - 1) * GAP);

const tools = SERVICE_DIAGRAM_TOOLS;
const rows = Math.ceil(tools.length / COLS);
const gridTop = (H - (rows * TILE + (rows - 1) * GAP)) / 2;
const ROW_Y = Array.from({ length: rows }, (_, k) => gridTop + TILE / 2 + k * (TILE + GAP));

// Curves from each group card into the hub, and from the hub out to each row of tools.
const IN_PATHS = CARD_Y.map((y) => `M${CARD_RIGHT} ${y} C ${CARD_RIGHT + 140} ${y}, ${CARD_RIGHT + 140} ${HUB.y}, ${HUB.x - HUB.r} ${HUB.y}`);
const OUT_PATHS = ROW_Y.map((y) => `M${HUB.x + HUB.r} ${HUB.y} C ${HUB.x + HUB.r + 130} ${HUB.y}, ${HUB.x + HUB.r + 130} ${y}, ${GRID_LEFT - 12} ${y}`);

// 3 After the catalog: the three groups (landed from the dock) feed one studio, which works across its tools.
// The tools appear once the groups have landed; then, one call at a time, a light runs from a group through the
// hub to a tool (EcoCall). Hovering a tool shows its name.
export function Ecosystem() {
  return (
    <figure className="eco" aria-labelledby="eco-h">
      <h2 className="sr-only" id="eco-h">
        Design, development and growth, run by one studio across every tool
      </h2>
      <div className="eco-fit">
        <div className="eco-cv" style={{ width: W, height: H } as CSSProperties}>
          <svg className="eco-ln" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
            {IN_PATHS.map((d) => (
              <path key={d} className="ln in" d={d} pathLength={100} />
            ))}
            {OUT_PATHS.map((d) => (
              <path key={d} className="ln out" d={d} pathLength={100} />
            ))}
            {/* the lights a call sends along the curves (EcoCall) */}
            {IN_PATHS.map((d) => (
              <path key={`f${d}`} className="fl in" d={d} pathLength={100} />
            ))}
            {OUT_PATHS.map((d) => (
              <path key={`f${d}`} className="fl out" d={d} pathLength={100} />
            ))}
          </svg>
          <EcoCall />

          <ul className="eco-groups">
            {SERVICE_GROUPS.map((group, i) => (
              <li key={group.number} style={{ top: CARD_Y[i] } as CSSProperties}>
                <GroupCard group={group} className="gc eco-gc" />
              </li>
            ))}
          </ul>

          <div className="eco-hub" style={{ left: HUB.x, top: HUB.y, width: HUB.r * 2, height: HUB.r * 2 } as CSSProperties}>
            <span className="eco-ring" aria-hidden="true" />
            <Image src={brandNaxifiedSymbolGlow} alt="Naxified" width={76} height={60} />
          </div>

          <ul className="eco-tools" style={{ left: GRID_LEFT, top: gridTop, width: COLS * TILE + (COLS - 1) * GAP } as CSSProperties}>
            {tools.map((tool, n) => (
              <li key={tool.name} style={{ "--n": n } as CSSProperties}>
                <Image src={tool.logo} alt={tool.name} width={32} height={32} />
                <span className="eco-tip" aria-hidden="true">
                  {tool.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}
