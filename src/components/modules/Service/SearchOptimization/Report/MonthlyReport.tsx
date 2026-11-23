import { Fragment, type CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsGanalytics from "@/assets/tools/ganalytics.svg";
import toolsGbp from "@/assets/tools/gbp.svg";
import toolsGemini from "@/assets/tools/gemini.svg";
import toolsGooglesearchconsole from "@/assets/tools/googlesearchconsole.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsPerplexity from "@/assets/tools/perplexity.svg";
import toolsSemrush from "@/assets/tools/semrush.svg";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { REPORT_QUESTIONS, REPORT_TOOLS, type ReportTool } from "@/content/services/seoReport";
import { REPORT_TIMING, reportSchedule, type ReportRow } from "@/lib/reportFlow";
import { ReportWires } from "./ReportWires";

const LOGOS: Record<ReportTool["tool"], StaticImageData[]> = {
  searchconsole: [toolsGooglesearchconsole],
  analytics: [toolsGanalytics],
  semrush: [toolsSemrush],
  businessprofile: [toolsGbp],
  ai: [toolsOpenai, toolsClaude, toolsGemini, toolsPerplexity],
};

const number = (index: number) => String(index + 1).padStart(2, "0");
const seconds = (value: number) => `${value}s`;

// when each part plays, once the report comes into view
const PLAN = reportSchedule(REPORT_QUESTIONS, REPORT_TOOLS.length);

// a question's times: its head prints (--rh), its raw figure lands (--rc) and takes the rest of its data (--rb), and
// its answer writes (--rx)
function rowTimes(row: ReportRow | undefined): CSSProperties | undefined {
  if (!row) return undefined;
  return {
    "--rh": seconds(row.head),
    "--rx": seconds(row.write),
    ...(row.chip === null ? {} : { "--rc": seconds(row.chip) }),
    ...(row.bump === null ? {} : { "--rb": seconds(row.bump) }),
  } as CSSProperties;
}

// SEO & AEO, "One Report A Month, In Plain English.": on the left the tools the numbers come from, on the right the
// report, a sheet of paper with a folded corner that answers six questions. Once the paper is in view (ReportWires),
// the report's icon prints and its six questions print in turn, then the tools light up one after another and each
// sends its data along a wire to the questions it answers, where it lands as a raw figure (an example, shown only
// while it plays) that gives way to the answer, written in word by word. Last, the corner folds down and the report
// is stamped "No Jargon". The times come from PLAN, written on each part as --r* custom
// properties for 28-seo-report.css.
export function MonthlyReport() {
  return (
    <section className="n-sec wh sx6" aria-label="Reporting">
      <div className="n-w">
        <div className="n-hd n-r">
          <div>
            <span className="s-tag">
              <i />
              Reporting
            </span>
            <h2 className="n-h2">
              One Report A Month,
              <br />
              <span className="n-mu" data-two>
                In Plain English.
              </span>
            </h2>
          </div>
          <div className="rt">
            <p className="n-lead">Every month you get one short report with the numbers that matter to your business. No jargon and no raw data exports.</p>
          </div>
        </div>
        <RevealOnView items=".s6-rp .tl li" margin="-6%" />
        <div className="s6-rp">
          <ReportWires traces={PLAN.traces} travel={REPORT_TIMING.travel} end={PLAN.end} />
          <article className="tl n-r">
            <small>Measured With</small>
            <h3>Real Data, Not Guesses.</h3>
            <p>Rankings, visits and inquiries come from Google’s own tools and Semrush. AI answers come from asking the same questions every month.</p>
            <ul>
              {REPORT_TOOLS.map((tool, index) => (
                <li key={tool.tool} style={{ "--rt": seconds(PLAN.tools[index] ?? 0) } as CSSProperties}>
                  <span className={LOGOS[tool.tool].length > 1 ? "lo q4" : "lo"}>
                    {LOGOS[tool.tool].map((logo) => (
                      <Image key={logo.src} src={logo} alt="" />
                    ))}
                  </span>
                  <div>
                    <b>{tool.name}</b>
                    <span>{tool.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </article>
          <div className="qs n-r" style={{ "--d": "1", "--rf": seconds(PLAN.fold), "--rs": seconds(PLAN.stamp) } as CSSProperties}>
            <div className="qh">
              <span className="ti" aria-hidden="true">
                <svg className="" aria-hidden="true">
                  <use href="#i-file-text" />
                </svg>
              </span>
              <div>
                <small>Your Monthly Report</small>
                <h3>Six Questions, Answered.</h3>
              </div>
            </div>
            <ol>
              {REPORT_QUESTIONS.map((row, index) => (
                <li key={row.question} style={rowTimes(PLAN.rows[index])}>
                  <em>{number(index)}</em>
                  <b>{row.question}</b>
                  <span>
                    {row.answer.split(" ").map((word, at) => (
                      <Fragment key={at}>
                        {at > 0 && " "}
                        <span className="wd" style={{ "--w": at } as CSSProperties}>
                          {word}
                        </span>
                      </Fragment>
                    ))}
                  </span>
                  {row.raw && (
                    <i className="rw" aria-hidden="true">
                      {row.raw}
                    </i>
                  )}
                </li>
              ))}
            </ol>
            {/* the client's addition: the report's promise, stamped on it once it is written */}
            <span className="s6r-st" aria-hidden="true">
              <svg aria-hidden="true">
                <use href="#i-badge-check" />
              </svg>
              No Jargon
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
