import type { CSSProperties } from "react";
import Image from "next/image";
import toolsHubspot from "@/assets/tools/hubspot.svg";
import toolsN8n from "@/assets/tools/n8n.svg";
import { AUTO_HOW_VISUALS as V, type AutoHowStep } from "@/content/services/autoHow";

// When a part comes in once its step is reached, in ms (the CSS reads --t).
const at = (ms: number) => ({ "--t": ms }) as CSSProperties;

function Icon({ id }: { id: string }) {
  return (
    <svg aria-hidden="true">
      <use href={`#i-${id}`} />
    </svg>
  );
}

// the sources' rows on the map (%), and the middle of each one's path to the team, where a leak is marked
const ROW = (index: number) => 12.5 + index * 25;
const MID = (index: number) => ROW(index) / 2 + 25;

// 01 Map: where leads come from, the paths to the team, and the leaks on them.
function MapVisual() {
  const d = V.map;
  return (
    <>
      <div className="mp">
        <ul className="src">
          {d.sources.map((source, index) => (
            <li key={source} className={`h-in${d.leaks.some((leak) => leak.source === index) ? "lk" : ""}`} style={at(index * 110)}>
              {source}
            </li>
          ))}
        </ul>
        <div className="pa">
          <svg className="h-draw" style={at(450)} viewBox="0 0 100 100" preserveAspectRatio="none">
            {d.sources.map((source, index) => (
              <path
                key={source}
                className={d.leaks.some((leak) => leak.source === index) ? "lk" : undefined}
                d={`M0 ${ROW(index)} C50 ${ROW(index)} 50 50 100 50`}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {d.leaks.map((leak, index) => (
            <i key={leak.text} className="lm h-ping" style={{ ...at(1300 + index * 250), "--y": `${MID(leak.source)}%` } as CSSProperties}>
              {index + 1}
            </i>
          ))}
        </div>
        <span className="tm h-pop" style={at(1000)}>
          <Icon id="users" />
          {d.team}
        </span>
      </div>
      <ol className="lg">
        {d.leaks.map((leak, index) => (
          <li key={leak.text} className="h-in" style={at(1500 + index * 250)}>
            <i>{index + 1}</i>
            {leak.text}
          </li>
        ))}
      </ol>
    </>
  );
}

// 02 Teach And Write: the business brain filling in, and a message written in the client's voice.
function WriteVisual() {
  const d = V.write;
  return (
    <>
      <div className="br">
        <b>
          <Icon id="layers" />
          {d.brain}
        </b>
        <ul>
          {d.rows.map((row, index) => (
            <li key={row}>
              <small>{row}</small>
              <i className="h-fill" style={at(150 + index * 180)} />
            </li>
          ))}
        </ul>
      </div>
      <div className="mg">
        <small>{d.via}</small>
        <p className="h-in" style={at(900)}>
          {d.message}
        </p>
        <span className="vc h-pop" style={at(1500)}>
          <Icon id="check" />
          {d.voice}
        </span>
      </div>
    </>
  );
}

// 03 Build And Test: the tools connected, and test leads run through every path.
function TestVisual() {
  const d = V.test;
  const logos = [
    <Icon key="f" id="file-text" />,
    <Image key="n" src={toolsN8n} alt="" />,
    <Image key="h" src={toolsHubspot} alt="" />,
    <Icon key="t" id="message-circle" />,
  ];
  return (
    <>
      <div className="pl">
        {d.path.map((tool, index) => (
          <span key={tool} className="h-pop" style={at(index * 140)}>
            {logos[index]}
            {tool}
          </span>
        ))}
        <i className="dt h-run" style={at(600)} />
      </div>
      <ul className="rn">
        {d.runs.map((run, index) => (
          <li key={run} className="h-in" style={at(700 + index * 600)}>
            <small>Test Lead</small>
            {run}
            <b className="h-pop" style={at(1150 + index * 600)}>
              <Icon id="check" />
              {d.passed}
            </b>
          </li>
        ))}
      </ul>
      <span className="ok h-in" style={at(2500)}>
        <Icon id="badge-check" />
        {d.total}
      </span>
    </>
  );
}

// 04 Launch And Watch: the workflows live, their runs over the first week, and an alert handled.
function WatchVisual() {
  const d = V.watch;
  return (
    <>
      <div className="hd">
        <span className="lv">
          <i />
          {d.live}
        </span>
        <small>{d.period}</small>
      </div>
      <div className="st">
        <ul>
          {d.runs.map((run, index) => (
            <li key={run.name} className="h-in" style={at(200 + index * 200)}>
              {run.name}
              <b>{run.count}</b>
            </li>
          ))}
        </ul>
        <span className="ch">
          {d.week.map((height, index) => (
            <i key={index} className="h-grow" style={{ ...at(300 + index * 90), "--h": `${height}%` } as CSSProperties} />
          ))}
        </span>
      </div>
      <div className="al h-in" style={at(1100)}>
        <span>
          <Icon id="bell" />
          {d.alert}
        </span>
        <b className="h-pop" style={at(1700)}>
          <Icon id="check" />
          {d.fixed}
        </b>
      </div>
    </>
  );
}

const VISUALS = { map: MapVisual, write: WriteVisual, test: TestVisual, watch: WatchVisual };

// A step's small screen: its deliverable being made. It is decoration: the step's words say the same.
export function HowVisual({ id }: { id: AutoHowStep["id"] }) {
  const Visual = VISUALS[id];
  return (
    <div className={`ah-vs ahv-${id}`} aria-hidden="true">
      <Visual />
    </div>
  );
}
