import type { CSSProperties } from "react";
import Image from "next/image";
import type { CaseStudy } from "@/content/projects/caseStudies";
import { boxOnStage, cropInBox } from "@/lib/crop";
import { DecisionPlayer } from "./DecisionPlayer";

// The screenshot is drawn at the review window's width; every crop inside a box is the same picture at the
// same scale, so all of them use the one file the browser already has.
const SCREEN_SIZES = "(max-width: 1360px) calc(100vw - 128px), 1200px";

// 3 Design decisions: the first screen in a review window, each decision boxed on it. Hovering or focusing a
// decision below lifts its boxes out of the dimmed screen (CSS, :has on the section); DecisionPlayer draws the
// boxes in and plays the decisions in turn on its own.
export function DesignDecisions({ study }: { study: CaseStudy }) {
  const { decisions } = study;
  return (
    <section className="zsec zmi gd">
      <div className="zwrap">
        <div className="s-head">
          <div>
            <span className="s-tag">Design Decisions</span>
            <h2 className="s-h2">
              {decisions.title}
              <span className="it">{decisions.accent}</span>
            </h2>
          </div>
          <div className="zr">
            <p className="s-lead">
              {decisions.lead}
              {/* a finger cannot hover: only where there is a mouse */}
              <span className="only-hover"> Hover a decision to find it on the page.</span>
            </p>
          </div>
        </div>
        <div className="gd-st hz">
          <span className="hz-fx" aria-hidden="true">
            <span className="gr" />
          </span>
          <div className="gd-bar">
            <span className="gd-fn">
              <i aria-hidden="true" />
              {decisions.path.map((part, i) => (
                <span key={part}>
                  {i > 0 && <em> / </em>}
                  {part}
                </span>
              ))}
            </span>
            <span className="gd-rs">
              Design Review <b>{decisions.items.length} Decisions</b>
            </span>
          </div>
          {/* the stage shows the screenshot's top viewHeight px at full width, so it takes that shape */}
          <div className="gd-sc" style={{ aspectRatio: `${decisions.screenWidth} / ${decisions.viewHeight}` }}>
            <div className="gd-base">
              <Image src={decisions.screen} alt={decisions.screenAlt} sizes={SCREEN_SIZES} />
            </div>
            {/* the blank artboard the cursor builds the first screen on, piece by piece (DecisionPlayer) */}
            <span className="gd-board" aria-hidden="true">
              {decisions.layers.map((layer, i) => (
                <span
                  key={i}
                  className={i === 0 ? "gd-ly bg" : "gd-ly"}
                  data-name={layer.name}
                  data-kind={layer.kind}
                  data-file={layer.file}
                  style={boxOnStage(layer.rect, decisions.screenWidth, decisions.viewHeight)}
                >
                  {/* the backdrop is the photo alone; every other piece is that part of the finished screen */}
                  <Image
                    src={i === 0 ? decisions.backdrop : decisions.screen}
                    alt=""
                    sizes={SCREEN_SIZES}
                    style={{ ...cropInBox(layer.rect, decisions.screenWidth), height: "auto" }}
                  />
                </span>
              ))}
            </span>
            {decisions.marks.map((mark, i) => (
              <span key={i} className="gd-b" data-k={mark.decision} aria-hidden="true" style={{ ...mark.box, "--m": i } as CSSProperties}>
                <span className="gd-w">
                  <Image src={decisions.screen} alt="" sizes={SCREEN_SIZES} style={{ ...mark.crop, height: "auto" } as CSSProperties} />
                </span>
                <i className="gh a" />
                <i className="gh b" />
                <i className="gh c" />
                <i className="gh d" />
                <span className={mark.label ? `gd-pn ${mark.pin}` : `gd-pn gd-so ${mark.pin}`}>
                  <i>{String(mark.decision).padStart(2, "0")}</i>
                  {mark.label}
                </span>
                <span className="gd-sz">{mark.size}</span>
              </span>
            ))}
            {/* the cursor that draws the boxes and the box it drags out (DecisionPlayer moves both) */}
            <span className="gd-drag" aria-hidden="true" />
            <span className="gd-cur" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 2.5 20 10.4l-7 1.9-2.9 6.9Z" />
              </svg>
              <b>Naxified</b>
              {/* the file it carries in, for an image */}
              <i className="chip" />
            </span>
          </div>
          <div className="gd-ls">
            {decisions.items.map((item, i) => (
              // focusable, so keyboard users can light each decision up too
              <article key={item.title} className="gd-i" data-k={i + 1} tabIndex={0}>
                <span className="gd-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="gd-wh">{item.where}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
      <DecisionPlayer count={decisions.items.length} />
    </section>
  );
}
