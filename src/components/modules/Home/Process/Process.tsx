import type { CSSProperties } from "react";
import Image from "next/image";
import brandNaxifiedSymbolGlow from "@/assets/brand/naxified-symbol-glow.svg";
import founderHabibFace from "@/assets/home/founder/habib-face.jpg";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsFigma from "@/assets/tools/figma.svg";
import toolsGanalytics from "@/assets/tools/ganalytics.svg";
import toolsGmaps from "@/assets/tools/gmaps.svg";
import toolsGohighlevel from "@/assets/tools/gohighlevel.svg";
import toolsGooglesearchconsole from "@/assets/tools/googlesearchconsole.svg";
import toolsN8n from "@/assets/tools/n8n.svg";
import toolsNextjs from "@/assets/tools/nextjs.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsSemrush from "@/assets/tools/semrush.svg";
import toolsShopify from "@/assets/tools/shopify.svg";
import toolsWebflow from "@/assets/tools/webflow.svg";
import toolsWordpress from "@/assets/tools/wordpress.svg";
import { SITE } from "@/content/site";

// 5c How we work (dark, hub and stages)
export function Process() {
  return (
    <section className="g-how ondark hz" id="process">
      <span className="hz-fx" aria-hidden="true">
        <span className="gr" />
      </span>
      <div className="wrap">
        <div className="hd">
          <span className="pill">
            <i className="g-dia" />
            How We Work
          </span>
          <h2 className="g-h2">
            Human Craft,
            <br />
            <span className="it" data-two>
              Amplified By AI.
            </span>
          </h2>
          <p className="g-p">
            Four clear stages take you from strategy to launch, and on into growth. We lead every decision, and AI helps us move faster and keep your leads
            answered day and night.
          </p>
        </div>
        <div className="hw-map">
          <svg className="hw-rings" viewBox="-700 -700 1400 1400" width="1400" height="1400" aria-hidden="true">
            <defs>
              <radialGradient id="hwRf" r=".5">
                <stop offset=".1" stopColor="#fff" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="hwRv" gradientUnits="userSpaceOnUse" x1="0" y1="-150" x2="0" y2="40">
                <stop offset="0" stopColor="#000" />
                <stop offset="1" stopColor="#000" stopOpacity="0" />
              </linearGradient>
              <mask id="hwRm">
                <rect x="-700" y="-700" width="1400" height="1400" fill="url(#hwRf)" />
                <rect x="-700" y="-700" width="1400" height="1400" fill="url(#hwRv)" />
              </mask>
            </defs>
            <g mask="url(#hwRm)">
              <circle r="190" />
              <circle r="300" />
              <circle r="430" className="d" />
              <circle r="580" />
              <circle className="rp" r="150" />
              <circle className="rp b" r="150" />
            </g>
          </svg>
          <div className="hw-core" aria-hidden="true">
            <span className="halo" />
            <svg className="rg" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="98" />
            </svg>
            <span className="r1" />{" "}
            <span className="orb">
              <Image src={brandNaxifiedSymbolGlow} alt="" />
            </span>
          </div>
          <span className="hw-tag">
            Naxified Studio
            <em className="hw-sep" />
            From Strategy To Growth
          </span>
          <svg className="hw-lines" viewBox="0 0 1280 212" width="1280" height="212" aria-hidden="true">
            <path className="b" d="M640 0 C640 131 127 81 127 212" />
            <path className="b" d="M640 0 C640 131 469 81 469 212" />
            <path className="b" d="M640 0 C640 131 811 81 811 212" />
            <path className="b" d="M640 0 C640 131 1153 81 1153 212" />
            <path className="p" d="M640 0 C640 131 127 81 127 212" pathLength="100" style={{ "--i": "0" } as CSSProperties} />
            <path className="p" d="M640 0 C640 131 469 81 469 212" pathLength="100" style={{ "--i": "1" } as CSSProperties} />
            <path className="p" d="M640 0 C640 131 811 81 811 212" pathLength="100" style={{ "--i": "2" } as CSSProperties} />
            <path className="p" d="M640 0 C640 131 1153 81 1153 212" pathLength="100" style={{ "--i": "3" } as CSSProperties} />
            <circle className="e" cx="127" cy="212" r="4.5" style={{ "--i": "0" } as CSSProperties} />
            <circle className="e" cx="469" cy="212" r="4.5" style={{ "--i": "1" } as CSSProperties} />
            <circle className="e" cx="811" cy="212" r="4.5" style={{ "--i": "2" } as CSSProperties} />
            <circle className="e" cx="1153" cy="212" r="4.5" style={{ "--i": "3" } as CSSProperties} />
          </svg>
          <div className="hw-grid">
            <article className="hw-card c1" style={{ "--i": "0" } as CSSProperties}>
              <span className="ring" aria-hidden="true" />
              <span className="tl" aria-hidden="true" />
              <div className="top">
                <span className="n">01</span>
                <span className="si">
                  <svg aria-hidden="true">
                    <use href="#i-compass" />
                  </svg>
                </span>
              </div>
              <div className="ttl">
                <span className="kk">
                  <i />
                  Strategy
                </span>
                <h3>Discover</h3>
              </div>
              <p className="d">Understand your business, your audience and your competitors before we plan a single page.</p>
              <ul className="do">
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  Business &amp; Audience Research
                </li>
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  Competitor &amp; Market Analysis
                </li>
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  Keyword &amp; Search Intent Research
                </li>
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  Sitemap &amp; Content Strategy
                </li>
              </ul>
              <div className="tools">
                <div className="lg">
                  <span className="tl-i" title="Google Analytics">
                    <Image src={toolsGanalytics} alt="" />
                  </span>
                  <span className="tl-i" title="Search Console">
                    <Image src={toolsGooglesearchconsole} alt="" />
                  </span>
                  <span className="tl-i" title="Semrush">
                    <Image src={toolsSemrush} alt="" />
                  </span>
                  <span className="tl-i" title="Google Maps">
                    <Image src={toolsGmaps} alt="" />
                  </span>
                </div>
                <p className="nm">
                  <span>Google Analytics</span>
                  <span>Search Console</span>
                  <span>Semrush</span>
                  <span>Google Maps</span>
                </p>
              </div>
            </article>
            <article className="hw-card c2" style={{ "--i": "1" } as CSSProperties}>
              <span className="ring" aria-hidden="true" />
              <span className="tl" aria-hidden="true" />
              <div className="top">
                <span className="n">02</span>
                <span className="si">
                  <svg aria-hidden="true">
                    <use href="#i-pen-tool" />
                  </svg>
                </span>
              </div>
              <div className="ttl">
                <span className="kk">
                  <i />
                  Experience
                </span>
                <h3>Design</h3>
              </div>
              <p className="d">Design every key page around what your visitors need, so they trust you and take the next step.</p>
              <ul className="do">
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  UX Strategy &amp; Wireframes
                </li>
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  Conversion-Focused UI Design
                </li>
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  Brand &amp; Visual Direction
                </li>
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  Interactive Prototypes
                </li>
              </ul>
              <div className="tools">
                <div className="lg">
                  <span className="tl-i" title="Figma">
                    <Image src={toolsFigma} alt="" />
                  </span>
                  <span className="tl-i" title="Claude">
                    <Image src={toolsClaude} alt="" />
                  </span>
                  <span className="tl-i" title="ChatGPT">
                    <Image src={toolsOpenai} alt="" />
                  </span>
                </div>
                <p className="nm">
                  <span>Figma</span>
                  <span>Claude</span>
                  <span>ChatGPT</span>
                </p>
              </div>
            </article>
            <article className="hw-card c3" style={{ "--i": "2" } as CSSProperties}>
              <span className="ring" aria-hidden="true" />
              <span className="tl" aria-hidden="true" />
              <div className="top">
                <span className="n">03</span>
                <span className="si">
                  <svg aria-hidden="true">
                    <use href="#i-code-xml" />
                  </svg>
                </span>
              </div>
              <div className="ttl">
                <span className="kk">
                  <i />
                  Development + SEO
                </span>
                <h3>Build &amp; Optimize</h3>
              </div>
              <p className="d">Build a fast, responsive website with technical SEO and tracking in place from day one.</p>
              <ul className="do">
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  Responsive Website Development
                </li>
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  Technical &amp; On-Page SEO
                </li>
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  Analytics &amp; Conversion Tracking
                </li>
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  Speed, Accessibility &amp; QA Testing
                </li>
              </ul>
              <div className="tools">
                <div className="lg">
                  <span className="tl-i" title="WordPress">
                    <Image src={toolsWordpress} alt="" />
                  </span>
                  <span className="tl-i" title="Webflow">
                    <Image src={toolsWebflow} alt="" />
                  </span>
                  <span className="tl-i" title="Shopify">
                    <Image src={toolsShopify} alt="" />
                  </span>
                  <span className="tl-i" title="Next.js">
                    <Image src={toolsNextjs} alt="" />
                  </span>
                </div>
                <p className="nm">
                  <span>WordPress</span>
                  <span>Webflow</span>
                  <span>Shopify</span>
                  <span>Next.js</span>
                </p>
              </div>
            </article>
            <article className="hw-card c4" style={{ "--i": "3" } as CSSProperties}>
              <span className="ring" aria-hidden="true" />
              <span className="tl" aria-hidden="true" />
              <div className="top">
                <span className="n">04</span>
                <span className="si">
                  <svg aria-hidden="true">
                    <use href="#i-workflow" />
                  </svg>
                </span>
              </div>
              <div className="ttl">
                <span className="kk live">
                  <i />
                  Always On
                </span>
                <h3>Automate &amp; Grow</h3>
              </div>
              <p className="d">Connect your website to AI systems that capture every lead, follow up on time and keep your pipeline moving.</p>
              <ul className="do">
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  AI Chat &amp; Lead Qualification
                </li>
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  Smart Booking &amp; Follow-Ups
                </li>
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  CRM &amp; Pipeline Automation
                </li>
                <li>
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  Reviews &amp; Ongoing Optimization
                </li>
              </ul>
              <div className="tools">
                <div className="lg">
                  <span className="tl-i" title="Claude">
                    <Image src={toolsClaude} alt="" />
                  </span>
                  <span className="tl-i" title="GoHighLevel">
                    <Image src={toolsGohighlevel} alt="" />
                  </span>
                  <span className="tl-i" title="n8n">
                    <Image src={toolsN8n} alt="" />
                  </span>
                </div>
                <p className="nm">
                  <span>Claude</span>
                  <span>GoHighLevel</span>
                  <span>n8n</span>
                </p>
              </div>
            </article>
          </div>
        </div>
        <div className="hw-cta">
          <a className="btn btn-forest" href={SITE.links.bookCall} target="_blank" rel="noopener">
            Book A Discovery Call
            <span className="ic ph">
              <Image sizes="64px" src={founderHabibFace} alt="" />
            </span>
          </a>
          <p>A 30 minute call. No pitch deck, no obligation.</p>
        </div>
      </div>
    </section>
  );
}
