import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { HOME_SELECTED_WORK } from "@/content/home/selectedWork";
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
          </div>
        </div>
        <WorkStagePin>
          <div className="nw-stage">
            <div className="nw-l">
              <div className="nw-list">
                {HOME_SELECTED_WORK.map((work, i) => (
                  // --i pairs the project with its screen when the stage stands as a list (phones and tablets)
                  <div className="nw-item" key={work.name} style={{ "--i": i } as CSSProperties}>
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
                // The wheel is hidden from screen readers (the text beside it says the same); the alt names the site for
                // image search (SEO audit, 21 Dec).
                <div className="nw-card" key={work.name} style={{ "--i": i, "--io": i === 0 ? 1 : 0 } as CSSProperties}>
                  <div className="nw-scr">
                    <Image src={work.screen} alt={`${work.name}, ${work.category.toLowerCase()} website homepage`} sizes="(max-width: 900px) 100vw, 48vw" />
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
