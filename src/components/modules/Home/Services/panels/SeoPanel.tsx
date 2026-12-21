import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import type { CSSProperties } from "react";
import toolsGemini from "@/assets/tools/gemini.svg";
import toolsGmaps from "@/assets/tools/gmaps.svg";
import toolsGoogle from "@/assets/tools/google.svg";
import toolsGooglesearchconsole from "@/assets/tools/googlesearchconsole.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsSemrush from "@/assets/tools/semrush.svg";

// Services tab: SEO & AI Search.
export function SeoPanel() {
  return (
    <div className="sv-pane">
      <div className="sv-show dk hz hn sv-seo">
        <span className="hz-fx" aria-hidden="true">
          <span className="beam">
            <i />
            <i />
            <i />
          </span>
          <span className="gr" />
          <span className="ln" />
        </span>
        <div className="seo-key" aria-hidden="true">
          <span>
            <i className="k1" />
            Search engines
          </span>
          <span>
            <i className="k2" />
            AI answer engines
          </span>
        </div>
        <svg className="seo-ln" viewBox="0 0 880 838" aria-hidden="true">
          <path className="in" d="M246 142 C286 142 272 276 312 276" />
          <circle className="pt" cx="246" cy="142" r="3" />
          <circle className="run" r="2.6">
            <animateMotion dur="2.6s" begin="0s" repeatCount="indefinite" path="M246 142 C286 142 272 276 312 276" />
          </circle>
          <path className="in" d="M246 208 C286 208 272 276 312 276" />
          <circle className="pt" cx="246" cy="208" r="3" />
          <circle className="run" r="2.6">
            <animateMotion dur="2.95s" begin="0.45s" repeatCount="indefinite" path="M246 208 C286 208 272 276 312 276" />
          </circle>
          <path className="in" d="M246 274 C286 274 272 276 312 276" />
          <circle className="pt" cx="246" cy="274" r="3" />
          <circle className="run" r="2.6">
            <animateMotion dur="3.3s" begin="0.9s" repeatCount="indefinite" path="M246 274 C286 274 272 276 312 276" />
          </circle>
          <path className="in" d="M246 340 C286 340 272 276 312 276" />
          <circle className="pt" cx="246" cy="340" r="3" />
          <circle className="run" r="2.6">
            <animateMotion dur="3.65s" begin="1.35s" repeatCount="indefinite" path="M246 340 C286 340 272 276 312 276" />
          </circle>
          <path className="in" d="M246 406 C286 406 272 276 312 276" />
          <circle className="pt" cx="246" cy="406" r="3" />
          <circle className="run" r="2.6">
            <animateMotion dur="4s" begin="1.8s" repeatCount="indefinite" path="M246 406 C286 406 272 276 312 276" />
          </circle>
          <path className="out seo" d="M532 276 C564 276 548 148 580 148" />
          <circle className="pt" cx="580" cy="148" r="3" />
          <circle className="run hot" r="3">
            <animateMotion dur="2.4s" begin="0.6s" repeatCount="indefinite" path="M532 276 C564 276 548 148 580 148" />
          </circle>
          <path className="out seo" d="M532 276 C564 276 548 230 580 230" />
          <circle className="pt" cx="580" cy="230" r="3" />
          <circle className="run hot" r="3">
            <animateMotion dur="2.4s" begin="1.1s" repeatCount="indefinite" path="M532 276 C564 276 548 230 580 230" />
          </circle>
          <path className="out aeo" d="M532 276 C564 276 548 312 580 312" />
          <circle className="pt" cx="580" cy="312" r="3" />
          <circle className="run hot" r="3">
            <animateMotion dur="2.4s" begin="1.6s" repeatCount="indefinite" path="M532 276 C564 276 548 312 580 312" />
          </circle>
          <path className="out aeo" d="M532 276 C564 276 548 394 580 394" />
          <circle className="pt" cx="580" cy="394" r="3" />
          <circle className="run hot" r="3">
            <animateMotion dur="2.4s" begin="2.1s" repeatCount="indefinite" path="M532 276 C564 276 548 394 580 394" />
          </circle>
          <circle className="port" cx="312" cy="276" r="4.5" />
          <circle className="port" cx="532" cy="276" r="4.5" />
        </svg>
        <div className="seo-col seo-build" role="group" aria-label="What we build">
          <h6 role="heading" aria-level={2}>
            What We Build
          </h6>
          <div className="seo-chip" style={{ "--i": "0" } as CSSProperties}>
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-code-xml" />
              </svg>
            </span>
            <span className="tx">
              <b>Technical SEO</b>
              <span className="sb">Fast, crawlable, secure</span>
            </span>
          </div>
          <div className="seo-chip" style={{ "--i": "1" } as CSSProperties}>
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-file-text" />
              </svg>
            </span>
            <span className="tx">
              <b>Service Pages</b>
              <span className="sb">One page per service</span>
            </span>
          </div>
          <div className="seo-chip" style={{ "--i": "2" } as CSSProperties}>
            <span className="ic lg">
              <Image src={toolsGoogle} alt="" />
            </span>
            <span className="tx">
              <b>Business Profile</b>
              <span className="sb">Verified, photos added</span>
            </span>
          </div>
          <div className="seo-chip" style={{ "--i": "3" } as CSSProperties}>
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-message-circle" />
              </svg>
            </span>
            <span className="tx">
              <b>Reviews</b>
              <span className="sb">
                <span className="st" aria-label="5 stars">
                  <svg aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                </span>
                <span>All answered</span>
              </span>
            </span>
          </div>
          <div className="seo-chip" style={{ "--i": "4" } as CSSProperties}>
            <span className="ic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1" />
                <path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
              </svg>
            </span>
            <span className="tx">
              <b>Schema &amp; FAQs</b>
              <span className="sb">Clear answers for AI</span>
            </span>
          </div>
        </div>
        <div className="seo-mid">
          <h6 role="heading" aria-level={2}>
            One Clear Profile
          </h6>
          <div className="seo-prof" aria-label="Example business profile">
            <span className="band" aria-hidden="true" />{" "}
            <span className="bdg" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m2 7 4.4-4.4A2 2 0 0 1 7.8 2h8.4a2 2 0 0 1 1.4.6L22 7" />
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
                <path d="M2 7h20" />
                <path d="M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-2-.8 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" />
              </svg>
            </span>{" "}
            <b className="nm">
              Your Business{" "}
              <svg aria-hidden="true">
                <use href="#i-badge-check" />
              </svg>
            </b>{" "}
            <span className="mt">
              Dentist · <em>Open now</em>
            </span>{" "}
            <span className="rt">
              4.9{" "}
              <span className="st" aria-label="5 stars">
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>
              </span>
            </span>{" "}
            <span className="ac">
              <span>Call</span>
              <span className="pr">Book Online</span>
            </span>
          </div>
        </div>
        <div className="seo-col seo-show" role="group" aria-label="Where you show up">
          <h6 role="heading" aria-level={2}>
            Where You Show Up
          </h6>
          <div className="seo-out" style={{ "--i": "0" } as CSSProperties}>
            <span className="lg">
              <Image src={toolsGoogle} alt="" />
            </span>
            <span className="tx">
              <b>Google Search</b>
              <span className="sb">
                <b>#1</b> · yourbusiness.com
              </span>
            </span>
            <span className="tg seo">SEO</span>
          </div>
          <div className="seo-out" style={{ "--i": "1" } as CSSProperties}>
            <span className="lg">
              <Image src={toolsGmaps} alt="" />
            </span>
            <span className="tx">
              <b>Google Maps</b>
              <span className="sb">
                Top 3 · 4.9{" "}
                <svg aria-hidden="true">
                  <use href="#i-star-f" />
                </svg>{" "}
                · 0.6 mi
              </span>
            </span>
            <span className="tg seo">SEO</span>
          </div>
          <div className="seo-out" style={{ "--i": "2" } as CSSProperties}>
            <span className="lg">
              <Image src={toolsGemini} alt="" />
            </span>
            <span className="tx">
              <b>AI Overview</b>
              <span className="sb">
                Names <b>Your Business</b>
              </span>
            </span>
            <span className="tg aeo">AEO</span>
          </div>
          <div className="seo-out" style={{ "--i": "3" } as CSSProperties}>
            <span className="lg oa">
              <Image src={toolsOpenai} alt="" />
            </span>
            <span className="tx">
              <b>ChatGPT</b>
              <span className="sb">
                “Try <b>Your Business</b>”
              </span>
            </span>
            <span className="tg aeo">AEO</span>
          </div>
        </div>
        <span className="sv-tag">
          <svg aria-hidden="true">
            <use href="#i-scan-search" />
          </svg>
          Example
        </span>
        <div className="sv-card">
          <svg className="edge" viewBox="0 0 522 80" aria-hidden="true">
            <path d="M420 0 C452 0 466 50 498 50 H522" />
          </svg>
          <i className="edge-m" aria-hidden="true" />
          <svg className="edge-r" viewBox="0 0 22 30" aria-hidden="true">
            <path d="M0 0 A22 22 0 0 1 22 22 V30" />
          </svg>
          <Link prefetch={false} className="go" href={ROUTES.service.seo} aria-label="Explore SEO and AI search">
            <svg aria-hidden="true">
              <use href="#i-arrow-up-right" />
            </svg>
          </Link>
          <div>
            <span className="num" aria-hidden="true">
              04
            </span>
            <h3 className="g-h3">
              Found On Google <span className="it">And In AI Answers.</span>
            </h3>
            <p className="g-p">
              Technical SEO, content and answer engine optimization that bring the right visitors from Google and from AI tools like ChatGPT, with a clear
              report every month.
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
                Technical and on-page SEO
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Keyword and content strategy
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Answer engine optimization (AEO)
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Monthly ranking reports
              </li>
            </ul>
          </div>
          <div className="g-tools">
            <span className="lb">Tools</span>
            <span className="g-tool">
              <Image src={toolsGooglesearchconsole} alt="" />
              Search Console
            </span>
            <span className="g-tool">
              <Image src={toolsGoogle} alt="" />
              Business Profile
            </span>
            <span className="g-tool">
              <Image src={toolsGmaps} alt="" />
              Google Maps
            </span>
            <span className="g-tool">
              <Image src={toolsSemrush} alt="" />
              Semrush
            </span>
            {/* on a phone only the first three tools show, then this (08-responsive.css, client request) */}
            <span className="g-tool g-more" aria-hidden="true">
              +1 more
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
