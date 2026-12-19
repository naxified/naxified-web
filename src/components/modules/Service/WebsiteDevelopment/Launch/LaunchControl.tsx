import Image from "next/image";
import toolsGanalytics from "@/assets/tools/ganalytics.svg";
import toolsGooglesearchconsole from "@/assets/tools/googlesearchconsole.svg";
import toolsPagespeed from "@/assets/tools/pagespeed.svg";
import toolsSemrush from "@/assets/tools/semrush.svg";
import { AutoStory } from "@/components/shared/AutoStory/AutoStory";
import { LAUNCH_CHECKS } from "@/content/services/launchChecks";

// When something happens: during step `step`, from `from` to `to` of that step. Steps 0 to 7 run the eight checks;
// step 8 is the launch.
const k = (step: number, from: number, to: number) => `${step}:${from}:${to}`;
const STEPS = LAUNCH_CHECKS.length + 1;

// The meter around the count: eight arcs of a circle (r 86 around 100,100), a small gap between each.
const ARCS = LAUNCH_CHECKS.map((_, index) => {
  const at = (deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return `${(100 + 86 * Math.cos(rad)).toFixed(2)} ${(100 + 86 * Math.sin(rad)).toFixed(2)}`;
  };
  const start = -90 + index * 45 + 2.5;
  return `M ${at(start)} A 86 86 0 0 1 ${at(start + 40)}`;
});

function Tick() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

// Website Development, "Every Screen, Every Page, Checked Before Launch" (asked by the client, in place of the artboard's
// card grid): a launch control. The eight checks run one after another once it is on screen: the check running is
// scanned, its items tick one by one and its bar fills, then it is marked Passed; the meter on the left fills an arc
// and its count goes up. When all eight have passed, the locked Launch button opens and lights up. Then it rests and
// runs again. Without JavaScript, or with reduced motion, every check stands passed and the launch is ready. On a
// phone it stands still the same way, as a set of cards (client, 19 Dec: "mobile er jonno amn animation lagbe na").
export function LaunchControl() {
  return (
    <AutoStory className="ck-run" steps={STEPS} stepMs={1600} holdStart={600} holdEnd={6000} watch=".ck-wrap" stillOn="(max-width: 640px)">
      <div className="ck-wrap">
        <div className="ck-ps">
          <small className="lb">Launch Checklist</small>
          <div className="ck-meter" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              {ARCS.map((d, index) => (
                <path key={`t${index}`} className="tr" d={d} />
              ))}
              {ARCS.map((d, index) => (
                <path key={`f${index}`} className="fl" d={d} pathLength={1} data-k={k(index, 0, 0.75)} />
              ))}
            </svg>
            <span className="ct">
              {Array.from({ length: STEPS }, (_, count) => (
                <b key={count} className={`dg dg${count}`}>
                  {count}
                </b>
              ))}
              <small>of 8 passed</small>
            </span>
          </div>
          <h3>Checks On Every Page Before It Goes Live.</h3>
          <ol className="ck-now" data-caps="" aria-hidden="true">
            {LAUNCH_CHECKS.map((check) => (
              <li key={check.name}>
                <i />
                Running · {check.name}
              </li>
            ))}
            <li className="all">
              <i />
              All eight passed
            </li>
          </ol>
          <span className="ck-launch">
            <span className="lk" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path className="sh" d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
            </span>
            <span className="rk" aria-hidden="true">
              <svg className="ico">
                <use href="#i-rocket" />
              </svg>
            </span>
            <b>Ready For Launch</b>
            <small>The site goes live only when every box is ticked.</small>
          </span>
          <div className="ck-ms">
            <small>Measured with</small>
            <span>
              {[toolsGooglesearchconsole, toolsGanalytics, toolsPagespeed, toolsSemrush].map((logo) => (
                <Image key={logo.src} src={logo} alt="" />
              ))}
            </span>
          </div>
        </div>

        <ol className="ck-grid" data-steps="">
          {LAUNCH_CHECKS.map((check, index) => (
            <li key={check.name}>
              <span className="tp">
                <span className="ic" aria-hidden="true">
                  <svg className="ico">
                    <use href={`#i-${check.icon}`} />
                  </svg>
                  <i className="ok">
                    <Tick />
                  </i>
                </span>
                <span className="nn" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="ps" aria-hidden="true">
                  Passed
                </span>
              </span>
              <b>{check.name}</b>
              <ul>
                {check.items.map((item, at) => (
                  <li key={item} data-k={k(index, 0.12 + at * 0.16, 0.2 + at * 0.16)}>
                    <i>
                      <Tick />
                    </i>
                    {item}
                  </li>
                ))}
              </ul>
              <i className="bar" aria-hidden="true" data-k={k(index, 0, 0.75)} />
            </li>
          ))}
        </ol>
      </div>
    </AutoStory>
  );
}
