import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import type { CSSProperties } from "react";
import toolsFramer from "@/assets/tools/framer.svg";
import toolsNextjs from "@/assets/tools/nextjs.svg";
import toolsShopify from "@/assets/tools/shopify.svg";
import toolsWebflow from "@/assets/tools/webflow.svg";
import toolsWix from "@/assets/tools/wix.svg";
import toolsWordpress from "@/assets/tools/wordpress.svg";
import workEmpoweredTall from "@/assets/home/work/empowered-tall.webp";

// Services tab: Website Development.
export function DevelopmentPanel() {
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
        <span className="sv-word" aria-hidden="true" style={{ "--ws": "118px" } as CSSProperties}>
          Empowered
        </span>
        <div className="sv-pg bk" style={{ left: "574px", top: "104px", width: "450px", height: "900px", "--off": "-38%" } as CSSProperties}>
          <Image sizes="461px" src={workEmpoweredTall} alt="" />
        </div>
        <div className="sv-pg fr" style={{ left: "36px", top: "78px", width: "518px", height: "900px", "--vh": "584px" } as CSSProperties}>
          <Image sizes="461px" src={workEmpoweredTall} alt="Empowered Staffing website built by Naxified, full page" />
        </div>
        <span className="sv-tag">
          <svg aria-hidden="true">
            <use href="#i-code-xml" />
          </svg>
          Built By Naxified<span className="only-hover"> · Hover To Explore</span>
        </span>
        <div className="sv-card">
          <svg className="edge" viewBox="0 0 522 80" aria-hidden="true">
            <path d="M420 0 C452 0 466 50 498 50 H522" />
          </svg>
          <i className="edge-m" aria-hidden="true" />
          <svg className="edge-r" viewBox="0 0 22 30" aria-hidden="true">
            <path d="M0 0 A22 22 0 0 1 22 22 V30" />
          </svg>
          <Link className="go" href={ROUTES.service.development} aria-label="Explore Website Development">
            <svg aria-hidden="true">
              <use href="#i-arrow-up-right" />
            </svg>
          </Link>
          <div>
            <span className="num" aria-hidden="true">
              02
            </span>
            <h3 className="g-h3">
              Built For Speed <span className="it">And Easy Updates.</span>
            </h3>
            <p className="g-p">
              We build the approved design as a fast, responsive website or online store, in custom code, WordPress, Shopify or Webflow, with an editor your
              team can use without us.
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
                Custom code, CMS and e-commerce
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Responsive and accessible
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Speed and Core Web Vitals
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Launch, hosting and handover
              </li>
            </ul>
          </div>
          <div className="g-tools">
            <span className="lb">Tools</span>
            <span className="g-tool">
              <Image src={toolsNextjs} alt="" />
              Next.js
            </span>
            <span className="g-tool">
              <Image src={toolsWordpress} alt="" />
              WordPress
            </span>
            <span className="g-tool">
              <Image src={toolsShopify} alt="" />
              Shopify
            </span>
            <span className="g-tool">
              <Image src={toolsWebflow} alt="" />
              Webflow
            </span>
            <span className="g-tool">
              <Image src={toolsFramer} alt="" />
              Framer
            </span>
            <span className="g-tool">
              <Image src={toolsWix} alt="" />
              Wix
            </span>
            {/* on a phone only the first three tools show, then this (08-responsive.css, client request) */}
            <span className="g-tool g-more" aria-hidden="true">
              +3 more
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
