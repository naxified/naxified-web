import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { HOME_SELECTED_WORK } from "@/content/home/selectedWork";
import { ROUTES } from "@/lib/routes";
import { WorkStagePin } from "./WorkStagePin";

// 6 Selected work: a split stage that pins while the page scrolls. Left: the projects roll up, the current one
// bright with its details; right: the screens sit on one big wheel and the current site swings into place.
export function CaseStudies() {
  return (
    <div className="site s-embed">
      <section className="zsec zpa" id="work" aria-labelledby="wk-h">
        <div className="zwrap">
          <div className="s-head">
            <div>
              <span className="s-tag">
                <i />
                Selected Work
              </span>
              <h2 className="s-h2" id="wk-h">
                Real Websites,
                <span className="it" data-two>
                  Shown In Full.
                </span>
              </h2>
            </div>
            <div className="zr">
              <p className="s-lead">
                Accounting firms, recruiters, dental practices, travel and pet care brands. Each one designed around the visitor it has to win.
              </p>
              <Link className="btn btn-forest btn-sm" href={ROUTES.projects}>
                View All Projects
                <span className="ic">
                  <svg aria-hidden="true">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
        <WorkStagePin>
          <div className="nw-stage">
            <div className="nw-l">
              <div className="nw-list">
                {HOME_SELECTED_WORK.map((work) => (
                  <div className="nw-item" key={work.name}>
                    <h3 className="nw-fx">
                      <span className="nw-cat">{work.category}</span> <span className="nw-nm">{work.name}</span>
                    </h3>
                    <p className="nw-fx nw-p">{work.why}</p>
                    <p className="nw-fx nw-p">
                      <b>{work.where}</b> {work.services}
                    </p>
                    <Link className="nw-fx nw-go" href={work.href} aria-label={`${work.cta}: ${work.name}`}>
                      {work.cta}
                      <svg aria-hidden="true">
                        <use href="#i-arrow-up-right" />
                      </svg>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            <div className="nw-r" aria-hidden="true">
              {HOME_SELECTED_WORK.map((work, i) => (
                // --i places the screen on the wheel; the first one is lit before any scroll.
                <div className="nw-card" key={work.name} style={{ "--i": i, "--io": i === 0 ? 1 : 0 } as CSSProperties}>
                  <div className="nw-scr">
                    <Image src={work.screen} alt="" sizes="(max-width: 900px) 100vw, 48vw" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </WorkStagePin>
      </section>
    </div>
  );
}
