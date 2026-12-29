import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import type { CSSProperties } from "react";
import toolsFigma from "@/assets/tools/figma.svg";
import toolsIllustrator from "@/assets/tools/illustrator.svg";
import toolsPhotoshop from "@/assets/tools/photoshop.svg";
import workAggTall from "@/assets/home/work/agg-tall.webp";

// Services tab: Website UI/UX Design.
export function UiUxPanel() {
  return (
    <div className="sv-pane">
      <div className="sv-show dk hz hn ws">
        <span className="hz-fx" aria-hidden="true">
          <span className="beam">
            <i />
            <i />
            <i />
          </span>
          <span className="gr" />
          <span className="ln" />
        </span>{" "}
        <span className="sv-word" aria-hidden="true">
          AGG Legal
        </span>
        <div className="sv-pg bk" style={{ left: "574px", top: "104px", width: "450px", height: "900px", "--off": "-37%" } as CSSProperties}>
          <Image sizes="461px" src={workAggTall} alt="" />
        </div>
        <div className="sv-pg fr" style={{ left: "36px", top: "78px", width: "518px", height: "900px", "--vh": "584px" } as CSSProperties}>
          <Image sizes="461px" src={workAggTall} alt="AGG Legal Staffing homepage designed by Naxified, full page" />
        </div>
        <span className="sv-tag">
          <svg aria-hidden="true">
            <use href="#i-pen-tool" />
          </svg>
          Designed By Naxified<span className="only-hover"> · Hover To Explore</span>
        </span>
        <div className="sv-card">
          <svg className="edge" viewBox="0 0 522 80" aria-hidden="true">
            <path d="M420 0 C452 0 466 50 498 50 H522" />
          </svg>
          <i className="edge-m" aria-hidden="true" />
          <svg className="edge-r" viewBox="0 0 22 30" aria-hidden="true">
            <path d="M0 0 A22 22 0 0 1 22 22 V30" />
          </svg>
          <Link className="go" href={ROUTES.service.uiUx} aria-label="Explore Website UI/UX Design">
            <svg aria-hidden="true">
              <use href="#i-arrow-up-right" />
            </svg>
          </Link>
          <div>
            <span className="num" aria-hidden="true">
              01
            </span>
            <h3 className="g-h3">
              Designed So Customers <span className="it">Trust You.</span>
            </h3>
            <p className="g-p">
              We study your customers and competitors, plan every page, then design it in Figma. You click through a working prototype and approve it before any
              code is written.
            </p>
          </div>
          <div>
            <h4>What&apos;s Included</h4>
            <ul>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                UX research and user flows
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Wireframes and site structure
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                High-fidelity UI and design system
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Clickable prototype for sign-off
              </li>
            </ul>
          </div>
          <div className="g-tools">
            <span className="lb">Tools</span>
            <span className="g-tool">
              <Image src={toolsFigma} alt="" />
              Figma
            </span>
            <span className="g-tool">
              <Image src={toolsIllustrator} alt="" />
              Illustrator
            </span>
            <span className="g-tool">
              <Image src={toolsPhotoshop} alt="" />
              Photoshop
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
