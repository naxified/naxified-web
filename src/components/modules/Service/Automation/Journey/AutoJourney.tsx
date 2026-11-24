import type { CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";
import toolsFacebook from "@/assets/tools/facebook.svg";
import toolsGbp from "@/assets/tools/gbp.svg";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import { JOURNEY_LEAD, JOURNEY_RETURN, JOURNEY_SOURCES, JOURNEY_STAGES, type JourneySource } from "@/content/services/autoJourney";
import { JOURNEY_LOOP, JOURNEY_STAGE, beamPath, loopPath, sourceY, stationX } from "@/lib/journey";
import { JourneyIcon } from "./JourneyIcon";
import { JourneyRun } from "./JourneyRun";

const LOGOS: Record<NonNullable<JourneySource["logo"]>, StaticImageData> = {
  gbp: toolsGbp,
  facebook: toolsFacebook,
  whatsapp: toolsWhatsapp,
};

const id = (number: string) => `aj-stage-${number}`;
const place = (x: number, y: number) => ({ "--x": x, "--y": y }) as CSSProperties;
const COUNT = JOURNEY_STAGES.length;
const TRACK = loopPath();

// AI Automation, "One Journey, Automated From End To End." (asked by the client, in place of the artboard's six
// columns): one lead's journey, automated. On a laptop the stage pins and the scroll carries an example lead, Sarah,
// in from the six lead sources along a glowing loop through the six stations: at each, what starts the stage fires,
// its workflows run one after another, and it is checked off while her side of it lands in a feed beside it; at the
// end she comes back round to the start, a repeat booking. The station buttons jump to a stage. As drawn here (below
// 1024px, without JavaScript and with reduced motion) the six stages stand complete as a timeline, every workflow
// shown.
export function AutoJourney() {
  const fresh = JOURNEY_SOURCES[JOURNEY_LEAD.source];
  return (
    <JourneyRun>
      <div className="aj">
        <div className="aj-stage">
          {/* the loop and the beams the leads come in along: decoration, the words are in the lists */}
          <svg className="aj-svg" viewBox={`0 0 ${JOURNEY_STAGE.w} ${JOURNEY_STAGE.h}`} aria-hidden="true">
            <defs>
              <linearGradient id="aj-beam" gradientUnits="userSpaceOnUse" x1="232" y1="0" x2={JOURNEY_LOOP.left} y2="0">
                <stop offset="0" stopColor="#5fd99e" stopOpacity="0" />
                <stop offset="0.6" stopColor="#5fd99e" />
                <stop offset="1" stopColor="#1f7a5a" />
              </linearGradient>
              <linearGradient id="aj-fill" gradientUnits="userSpaceOnUse" x1={JOURNEY_LOOP.left} y1="0" x2={JOURNEY_LOOP.right} y2="0">
                <stop offset="0" stopColor="#1f7a5a" />
                <stop offset="0.5" stopColor="#2fa872" />
                <stop offset="1" stopColor="#5fd99e" />
              </linearGradient>
            </defs>
            <g className="bm">
              {JOURNEY_SOURCES.map((source, index) => (
                <g key={source.name} className={index === JOURNEY_LEAD.source ? "ld" : undefined} style={{ "--i": index } as CSSProperties}>
                  <path d={beamPath(index, JOURNEY_SOURCES.length)} />
                  <path className="pl" d={beamPath(index, JOURNEY_SOURCES.length)} pathLength={1} />
                </g>
              ))}
            </g>
            <path className="tr" d={TRACK} />
            <path className="fl" d={TRACK} pathLength={1} />
            <path className="hd" d={TRACK} pathLength={1} />
          </svg>

          <div className="aj-src">
            <small>Leads Come From</small>
            <ul>
              {JOURNEY_SOURCES.map((source, index) => (
                <li
                  key={source.name}
                  className={source === fresh ? "ld" : undefined}
                  style={{ ...place(0, sourceY(index, JOURNEY_SOURCES.length)), "--i": index } as CSSProperties}
                >
                  <span className="lo">
                    {source.logo ? <Image src={LOGOS[source.logo]} alt="" /> : source.icon ? <JourneyIcon name={source.icon} /> : null}
                  </span>
                  {source.name}
                </li>
              ))}
            </ul>
          </div>

          {/* the stations: jump to a stage */}
          <div className="aj-nav" role="group" aria-label="Stages">
            {JOURNEY_STAGES.map((stage, index) => (
              <button key={stage.number} type="button" data-s={index} aria-controls={id(stage.number)} style={place(stationX(index, COUNT), JOURNEY_LOOP.top)}>
                <span className="nd">
                  <em>{stage.number}</em>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                <span className="tt">{stage.title}</span>
              </button>
            ))}
          </div>

          <ol className="aj-st">
            {JOURNEY_STAGES.map((stage, index) => (
              <li key={stage.number} id={id(stage.number)} data-s={index} className={index === COUNT - 1 ? "ls" : undefined}>
                <div className="hh">
                  <span className="nd">
                    <em>{stage.number}</em>
                  </span>
                  <small className="of">
                    Stage {stage.number} Of {String(COUNT).padStart(2, "0")}
                  </small>
                  <h3>{stage.title}</h3>
                  <span className="ok">
                    <svg aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Done
                  </span>
                </div>
                <p className="gl">{stage.line}</p>
                <p className="wh">
                  <span className="bt" aria-hidden="true">
                    <svg>
                      <use href="#i-zap" />
                    </svg>
                  </span>
                  <span>
                    <small>Starts When</small>
                    {stage.startsWhen}
                  </span>
                </p>
                <div className="wk">
                  <small className="wl">Workflows</small>
                  <ul className="wo">
                    {stage.workflows.map((workflow, k) => (
                      <li key={workflow.name} className={workflow.ai ? "ai" : undefined} style={{ "--i": k } as CSSProperties}>
                        <JourneyIcon name={workflow.icon} />
                        <span>{workflow.name}</span>
                        <em>
                          <svg aria-hidden="true">
                            <use href="#i-check" />
                          </svg>
                          {workflow.result}
                        </em>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="sn">
                  <i aria-hidden="true">{JOURNEY_LEAD.initial}</i>
                  <span>
                    <b>{JOURNEY_LEAD.name}</b> {stage.seen.text}
                    {stage.seen.stars ? <Stars /> : null}
                  </span>
                  <time>{stage.seen.time}</time>
                </p>
              </li>
            ))}
          </ol>

          {/* the lead's side of it, the newest on top (the words are in each stage above) */}
          <div className="aj-feed" aria-hidden="true">
            <div className="fh">
              <i>{JOURNEY_LEAD.initial}</i>
              <span>
                <b>{JOURNEY_LEAD.name}&apos;s Side</b>
                <small>An example lead</small>
              </span>
              <em>Live</em>
            </div>
            <p className="wt">Nothing yet. Her form is on its way in.</p>
            <ul>
              {[...JOURNEY_STAGES.map((stage) => stage.seen), JOURNEY_RETURN.seen].map((seen, index) => (
                <li key={seen.text} className={index === COUNT ? "rt" : undefined}>
                  <span className="ic">
                    <JourneyIcon name={seen.icon} />
                  </span>
                  <span className="tx">
                    {seen.text}
                    {"stars" in seen && seen.stars ? <Stars /> : null}
                  </span>
                  <time>{seen.time}</time>
                </li>
              ))}
            </ul>
          </div>

          {/* the lead herself, and her status as she goes */}
          <span className="aj-tok" aria-hidden="true">
            <i>{JOURNEY_LEAD.initial}</i>
            <span className="lb">
              <b>{JOURNEY_LEAD.name}</b>
              <span className="st">
                {[JOURNEY_LEAD.status, ...JOURNEY_STAGES.map((stage) => stage.status), JOURNEY_RETURN.status].map((status, index) => (
                  <em key={status} className={index === 0 ? "on" : undefined}>
                    {status}
                  </em>
                ))}
              </span>
            </span>
          </span>

          <p className="aj-lp">
            <span className="ar" aria-hidden="true">
              <svg>
                <use href="#i-arrow-left" />
              </svg>
            </span>
            <b>{JOURNEY_RETURN.text}</b>
          </p>
        </div>
      </div>
    </JourneyRun>
  );
}

function Stars() {
  return (
    <span className="rs" role="img" aria-label="Five stars">
      {[0, 1, 2, 3, 4].map((k) => (
        <svg key={k} aria-hidden="true">
          <use href="#i-star-f" />
        </svg>
      ))}
    </span>
  );
}
