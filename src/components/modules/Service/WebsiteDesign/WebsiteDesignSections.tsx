import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { StepStack } from "@/components/modules/Service/StepStack/StepStack";
import { FigmaBoard } from "./Figma/FigmaBoard";
import { ScrollPile } from "@/components/shared/ScrollPile/ScrollPile";
import { HeroLight } from "@/components/shared/PageHero/HeroLight";
import { SITE } from "@/content/site";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import reviewersDwaynedwilliams from "@/assets/home/reviewers/dwaynedwilliams.webp";
import reviewersRcsmit09 from "@/assets/home/reviewers/rcsmit09.webp";
import svcKdCards from "@/assets/services/pages/kd-cards.webp";
import svcSceneEmpowered from "@/assets/services/pages/scene-empowered.webp";
import svcScenePrestige from "@/assets/services/pages/scene-prestige.webp";
import svcSceneSsusa from "@/assets/services/pages/scene-ssusa.webp";
import svcSvcSeoB from "@/assets/services/pages/svc-seo-b.webp";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsFigma from "@/assets/tools/figma.svg";
import toolsFramer from "@/assets/tools/framer.svg";
import toolsGanalytics from "@/assets/tools/ganalytics.svg";
import toolsGooglesearchconsole from "@/assets/tools/googlesearchconsole.svg";
import toolsIllustrator from "@/assets/tools/illustrator.svg";
import toolsNextjs from "@/assets/tools/nextjs.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsPhotoshop from "@/assets/tools/photoshop.svg";
import toolsSemrush from "@/assets/tools/semrush.svg";
import toolsShopify from "@/assets/tools/shopify.svg";
import toolsWebflow from "@/assets/tools/webflow.svg";
import toolsWix from "@/assets/tools/wix.svg";
import toolsWordpress from "@/assets/tools/wordpress.svg";

// The "WebsiteDesign" service page's sections, from its artboard on the design canvas (converted from the design's
// markup; the toggles carry data-t* attributes that ServiceToggles drives).
export function WebsiteDesignSections() {
  return (
    <>
      <div>
        <section className="n-sh n-shx" data-a2="design" aria-labelledby="h1">
          <HeroLight />
          <div className="n-w">
            <nav className="n-crumb" aria-label="Breadcrumb">
              <Link prefetch={false} href={ROUTES.home}>
                Home
              </Link>
              <i aria-hidden="true" />
              <Link prefetch={false} href={ROUTES.services}>
                Services
              </Link>
              <i aria-hidden="true" />
              <b aria-current="page">Website Design</b>
            </nav>
            <span className="s-tag">
              <i />
              Strategic Website Design &amp; UI/UX
            </span>
            <h1 className="n-h1" id="h1">
              Website UI/UX Design
              <br />
              <span className="n-mu">Made To Stand Out.</span>
            </h1>
            <div className="rw">
              <p className="n-lead">
                Strategy first, screens second. We plan the structure, map the path and design every page around one question: what does this visitor need to
                see to take the next step?
              </p>
              <div className="rt">
                <div className="n-acts">
                  <Link prefetch={false} className="btn btn-forest" href={ROUTES.contact}>
                    Start A Project
                    <span className="ic">
                      <svg aria-hidden="true">
                        <use href="#i-arrow-up-right" />
                      </svg>
                    </span>
                  </Link>
                  <a className="btn btn-white" href={SITE.links.bookCall} target="_blank" rel="noopener noreferrer">
                    Book A Free Call
                    <span className="ic">
                      <svg aria-hidden="true">
                        <use href="#i-calendar-check" />
                      </svg>
                    </span>
                  </a>
                </div>
                <div className="n-trust">
                  <span className="n-avs" aria-hidden="true">
                    <Image src={avatarsA1} sizes="48px" alt="" />
                    <Image src={avatarsA4} sizes="48px" alt="" />
                    <Image src={avatarsA5} sizes="48px" alt="" />
                    <Image src={avatarsA2} sizes="48px" alt="" />
                  </span>
                  <span>
                    <span className="n-stars" role="img" aria-label="Five stars">
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                    </span>
                    <br />
                    <b>130+ five-star reviews</b> from clients in 6 countries
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec wh" aria-label="Strategy before screens">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Strategy Before Screens
                </span>
                <h2 className="n-h2">
                  What We Decide
                  <br />
                  <span className="n-mu">Before We Design.</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Strategic design starts with four decisions, written down and agreed with you before anyone opens Figma. Select one to see what it covers.
                </p>
              </div>
            </div>
            <RevealOnView items=".n-acc" margin="-15%" />
            <div className="n-stg n-acc">
              <div className="ac on" data-tc="px:0">
                <button type="button" className="hb" data-tt="px:0">
                  <span className="nm">01</span>
                  <span className="ti">
                    <span className="ik">
                      <svg className="ico" aria-hidden="true">
                        <use href="#i-users" />
                      </svg>
                    </span>
                    <b>Audience</b>
                    <small>Who visits, and what they came to do.</small>
                  </span>
                </button>
                <div className="pn">
                  <div className="bf">
                    <div className="bh">
                      <span className="fn">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-file-text" />
                        </svg>
                        Strategy Brief <em>/</em> 01 Audience
                      </span>
                      <span className="ok">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                        Agreed With You
                      </span>
                    </div>
                    <p className="bq">Three kinds of visitor arrive. Each one needs something different from the same page.</p>
                    <ul className="au">
                      <li>
                        <span className="av">
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-users" />
                          </svg>
                        </span>
                        <span>
                          <b>First-Time Visitor</b>
                          <small>Needs to know in five seconds whether you fit.</small>
                        </span>
                        <span className="sh">
                          <i>Show</i>Who you help
                        </span>
                      </li>
                      <li>
                        <span className="av">
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-users" />
                          </svg>
                        </span>
                        <span>
                          <b>Comparing Options</b>
                          <small>Looking for proof and a reason to choose you.</small>
                        </span>
                        <span className="sh">
                          <i>Show</i>Reviews and real work
                        </span>
                      </li>
                      <li>
                        <span className="av">
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-users" />
                          </svg>
                        </span>
                        <span>
                          <b>Ready To Act</b>
                          <small>Looking for the fastest way to get in touch.</small>
                        </span>
                        <span className="sh">
                          <i>Show</i>One clear button
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="ft">
                  <span>Decision 01 of 04</span>
                  <button type="button" className="nx" data-tt="px:1">
                    Next: Message
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-arrow-right" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="ac" data-tc="px:1">
                <button type="button" className="hb" data-tt="px:1">
                  <span className="nm">02</span>
                  <span className="ti">
                    <span className="ik">
                      <svg className="ico" aria-hidden="true">
                        <use href="#i-type" />
                      </svg>
                    </span>
                    <b>Message</b>
                    <small>What they need to read first to trust you.</small>
                  </span>
                </button>
                <div className="pn">
                  <div className="bf">
                    <div className="bh">
                      <span className="fn">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-file-text" />
                        </svg>
                        Strategy Brief <em>/</em> 02 Message
                      </span>
                      <span className="ok">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                        Agreed With You
                      </span>
                    </div>
                    <div className="ms">
                      <div className="wf">
                        <span className="dt" />
                        <span className="s1">
                          <b>1</b>
                        </span>
                        <span className="s2">
                          <b>2</b>
                        </span>
                        <span className="s2 sh" />
                        <span className="s3">
                          <b>3</b>
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-star-f" />
                          </svg>
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-star-f" />
                          </svg>
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-star-f" />
                          </svg>
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-star-f" />
                          </svg>
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-star-f" />
                          </svg>
                        </span>
                        <span className="s4">
                          <b>4</b>
                        </span>
                      </div>
                      <ol className="lg">
                        <li>
                          <b>Who You Help</b>
                          <small>In their words, not industry terms.</small>
                        </li>
                        <li>
                          <b>What You Offer</b>
                          <small>One line a stranger understands.</small>
                        </li>
                        <li>
                          <b>Why Trust You</b>
                          <small>Reviews or results, right under it.</small>
                        </li>
                        <li>
                          <b>What To Do Next</b>
                          <small>One button, the same everywhere.</small>
                        </li>
                      </ol>
                    </div>
                  </div>
                </div>
                <div className="ft">
                  <span>Decision 02 of 04</span>
                  <button type="button" className="nx" data-tt="px:2">
                    Next: Path
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-arrow-right" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="ac" data-tc="px:2">
                <button type="button" className="hb" data-tt="px:2">
                  <span className="nm">03</span>
                  <span className="ti">
                    <span className="ik">
                      <svg className="ico" aria-hidden="true">
                        <use href="#i-git-branch" />
                      </svg>
                    </span>
                    <b>Path</b>
                    <small>Which pages they need, and the one action on each.</small>
                  </span>
                </button>
                <div className="pn">
                  <div className="bf">
                    <div className="bh">
                      <span className="fn">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-file-text" />
                        </svg>
                        Strategy Brief <em>/</em> 03 Path
                      </span>
                      <span className="ok">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                        Agreed With You
                      </span>
                    </div>
                    <p className="bq">Every page has one job and one button. Each step moves the visitor one page closer to you.</p>
                    <div className="pt">
                      <div className="pg">
                        <span className="pn2">01</span>
                        <b>Home</b>
                        <small>Show what you do</small>
                        <span className="bt">See Services</span>
                      </div>
                      <span className="ar">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-arrow-right" />
                        </svg>
                      </span>
                      <div className="pg">
                        <span className="pn2">02</span>
                        <b>Service Page</b>
                        <small>Explain the offer</small>
                        <span className="bt">See The Work</span>
                      </div>
                      <span className="ar">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-arrow-right" />
                        </svg>
                      </span>
                      <div className="pg">
                        <span className="pn2">03</span>
                        <b>Work</b>
                        <small>Prove it</small>
                        <span className="bt">Start A Project</span>
                      </div>
                      <span className="ar">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-arrow-right" />
                        </svg>
                      </span>
                      <div className="pg">
                        <span className="pn2">04</span>
                        <b>Contact</b>
                        <small>Make it easy</small>
                        <span className="bt">Send Inquiry</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ft">
                  <span>Decision 03 of 04</span>
                  <button type="button" className="nx" data-tt="px:3">
                    Next: Measure
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-arrow-right" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="ac" data-tc="px:3">
                <button type="button" className="hb" data-tt="px:3">
                  <span className="nm">04</span>
                  <span className="ti">
                    <span className="ik">
                      <svg className="ico" aria-hidden="true">
                        <use href="#i-gauge" />
                      </svg>
                    </span>
                    <b>Measure</b>
                    <small>What the site has to bring in, and how we know it does.</small>
                  </span>
                </button>
                <div className="pn">
                  <div className="bf">
                    <div className="bh">
                      <span className="fn">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-file-text" />
                        </svg>
                        Strategy Brief <em>/</em> 04 Measure
                      </span>
                      <span className="ok">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                        Agreed With You
                      </span>
                    </div>
                    <p className="bq">We name the goals before design starts, so the layout is built to earn them.</p>
                    <ul className="gl">
                      <li>
                        <span className="av">
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-phone" />
                          </svg>
                        </span>
                        <span>
                          <b>Phone Calls</b>
                          <small>Tap-to-call in the header of every page.</small>
                        </span>
                        <span className="tk">
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-check" />
                          </svg>
                          Goal
                        </span>
                      </li>
                      <li>
                        <span className="av">
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-mail" />
                          </svg>
                        </span>
                        <span>
                          <b>Form Inquiries</b>
                          <small>A short form with a clear thank-you page.</small>
                        </span>
                        <span className="tk">
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-check" />
                          </svg>
                          Goal
                        </span>
                      </li>
                      <li>
                        <span className="av">
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-calendar-check" />
                          </svg>
                        </span>
                        <span>
                          <b>Booked Calls</b>
                          <small>A calendar link beside every main button.</small>
                        </span>
                        <span className="tk">
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-check" />
                          </svg>
                          Goal
                        </span>
                      </li>
                      <li>
                        <span className="av">
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-cart" />
                          </svg>
                        </span>
                        <span>
                          <b>Orders</b>
                          <small>For stores: a checkout with fewer steps.</small>
                        </span>
                        <span className="tk">
                          <svg className="ico" aria-hidden="true">
                            <use href="#i-check" />
                          </svg>
                          Goal
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="ft">
                  <span>Decision 04 of 04</span>
                  <button type="button" className="nx" data-tt="px:0">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-arrow-left" />
                    </svg>
                    Back To Audience
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec fgx" aria-label="Inside Figma">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Inside Figma
                </span>
                <h2 className="n-h2">
                  Watch A Page
                  <br />
                  <span className="n-mu">Come Together.</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Every website we design starts as an empty frame in Figma. Here is the Kordal homepage, built the way we build yours: wireframe, grid, type,
                  color, components, photos, mobile and a clickable prototype.
                </p>
              </div>
            </div>
            <FigmaBoard />
          </div>
        </section>
        <section className="n-sec mi" aria-label="New site or redesign">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Project Types
                </span>
                <h2 className="n-h2">
                  New Site Or Redesign,
                  <br />
                  <span className="n-mu" data-two>
                    We Start Where You Are.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">Most projects are one of two kinds. Where we start is different. The steps after that are the same.</p>
              </div>
            </div>
            <RevealOnView items=".wy" margin="-15%" />
            <div className="n-way">
              <article className="wy">
                <div className="vz ig ig-nw" aria-hidden="true">
                  <div className="ph">
                    <span>
                      Sitemap <em>/</em> Your New Site
                    </span>
                    <i>Planned First</i>
                  </div>
                  <svg className="ln" viewBox="0 0 600 300" fill="none">
                    <defs>
                      <linearGradient id="gw-nw" x1="138" y1="0" x2="300" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#5FD99E" stopOpacity=".15" />
                        <stop offset="1" stopColor="#5FD99E" />
                      </linearGradient>
                    </defs>
                    <path d="M138 173 C222 173 216 89 300 89" pathLength={1} stroke="url(#gw-nw)" />
                    <path d="M138 173 C222 173 216 145 300 145" pathLength={1} stroke="url(#gw-nw)" />
                    <path d="M138 173 C222 173 216 201 300 201" pathLength={1} stroke="url(#gw-nw)" />
                    <path d="M138 173 C222 173 216 257 300 257" pathLength={1} stroke="url(#gw-nw)" />
                    <path className="fl" d="M138 173 C222 173 216 89 300 89" pathLength={1} />
                    <path className="fl" d="M138 173 C222 173 216 145 300 145" pathLength={1} />
                    <path className="fl" d="M138 173 C222 173 216 201 300 201" pathLength={1} />
                    <path className="fl" d="M138 173 C222 173 216 257 300 257" pathLength={1} />
                    <circle className="h" cx="300" cy="89" r="7" />
                    <circle cx="300" cy="89" r="3.5" />
                    <circle className="h" cx="300" cy="145" r="7" />
                    <circle cx="300" cy="145" r="3.5" />
                    <circle className="h" cx="300" cy="201" r="7" />
                    <circle cx="300" cy="201" r="3.5" />
                    <circle className="h" cx="300" cy="257" r="7" />
                    <circle cx="300" cy="257" r="3.5" />
                    <circle cx="138" cy="173" r="3.5" />
                  </svg>
                  <div className="hub">
                    <span className="hx">
                      <svg className="ico" aria-hidden="true">
                        <use href="#i-layout-template" />
                      </svg>
                    </span>
                    <b>Home</b>
                    <small>Shows what you do</small>
                  </div>
                  <ol>
                    <li>
                      <span className="nx">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-layers" />
                        </svg>
                      </span>
                      <span>
                        <b>Services</b>
                        <small>Explains the offer</small>
                      </span>
                    </li>
                    <li>
                      <span className="nx">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-monitor" />
                        </svg>
                      </span>
                      <span>
                        <b>Work</b>
                        <small>Proves it</small>
                      </span>
                    </li>
                    <li>
                      <span className="nx">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-users" />
                        </svg>
                      </span>
                      <span>
                        <b>About</b>
                        <small>Says who is behind it</small>
                      </span>
                    </li>
                    <li>
                      <span className="nx">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-mail" />
                        </svg>
                      </span>
                      <span>
                        <b>Contact</b>
                        <small>Makes it easy</small>
                      </span>
                    </li>
                  </ol>
                </div>
                <div className="tx">
                  <span className="n-k">01 / New Website</span>
                  <h3>Starting From A Blank Page.</h3>
                  <p>For new businesses, new offers and sites rebuilt from scratch. Every page is planned before a single screen is designed.</p>
                  <span className="rf">Right For You If</span>
                  <ul>
                    <li>
                      <svg className="ico" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      You are launching a new business or offer.
                    </li>
                    <li>
                      <svg className="ico" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Your current site is too far gone to fix.
                    </li>
                    <li>
                      <svg className="ico" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      You need a web app or portal that feels simple.
                    </li>
                  </ul>
                  <div className="fs">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-git-branch" />
                      </svg>
                    </span>
                    <span>
                      <small>We Start With</small>
                      <b>A sitemap built around who visits and what they came to do.</b>
                    </span>
                  </div>
                </div>
              </article>
              <article className="wy">
                <div className="vz ig ig-rd" aria-hidden="true">
                  <div className="ph">
                    <span>
                      UX Audit <em>/</em> Your Current Site
                    </span>
                    <i>Read First</i>
                  </div>
                  <svg className="ln" viewBox="0 0 600 300" fill="none">
                    <path d="M138 173 H200 Q210 173 210 163 V99 Q210 89 220 89 H300" pathLength={1} />
                    <path d="M138 173 H200 Q210 173 210 163 V155 Q210 145 220 145 H300" pathLength={1} />
                    <path d="M138 173 H200 Q210 173 210 183 V191 Q210 201 220 201 H300" pathLength={1} />
                    <path d="M138 173 H200 Q210 173 210 183 V247 Q210 257 220 257 H300" pathLength={1} />
                    <path className="fl" d="M138 173 H200 Q210 173 210 163 V99 Q210 89 220 89 H300" pathLength={1} />
                    <path className="fl" d="M138 173 H200 Q210 173 210 163 V155 Q210 145 220 145 H300" pathLength={1} />
                    <path className="fl" d="M138 173 H200 Q210 173 210 183 V191 Q210 201 220 201 H300" pathLength={1} />
                    <path className="fl" d="M138 173 H200 Q210 173 210 183 V247 Q210 257 220 257 H300" pathLength={1} />
                    <circle className="h" cx="300" cy="89" r="7" />
                    <circle cx="300" cy="89" r="3.5" />
                    <circle className="h" cx="300" cy="145" r="7" />
                    <circle cx="300" cy="145" r="3.5" />
                    <circle className="h" cx="300" cy="201" r="7" />
                    <circle cx="300" cy="201" r="3.5" />
                    <circle className="h" cx="300" cy="257" r="7" />
                    <circle cx="300" cy="257" r="3.5" />
                    <circle cx="138" cy="173" r="3.5" />
                  </svg>
                  <div className="hub">
                    <span className="hx">
                      <svg className="ico" aria-hidden="true">
                        <use href="#i-scan-search" />
                      </svg>
                    </span>
                    <b>yoursite.com</b>
                    <small>Every page read</small>
                  </div>
                  <ol>
                    <li>
                      <span className="nx">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                      </span>
                      <span>
                        <b>Keep</b>
                        <small>Pages that already bring visitors</small>
                      </span>
                    </li>
                    <li>
                      <span className="nx">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-pencil-ruler" />
                        </svg>
                      </span>
                      <span>
                        <b>Fix</b>
                        <small>Steps where visitors get lost</small>
                      </span>
                    </li>
                    <li>
                      <span className="nx">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-type" />
                        </svg>
                      </span>
                      <span>
                        <b>Rewrite</b>
                        <small>Copy that hides what you do</small>
                      </span>
                    </li>
                    <li>
                      <span className="nx">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-repeat" />
                        </svg>
                      </span>
                      <span>
                        <b>Replace</b>
                        <small>A look that feels out of date</small>
                      </span>
                    </li>
                  </ol>
                </div>
                <div className="tx">
                  <span className="n-k">02 / Redesign</span>
                  <h3>Keeping What Already Works.</h3>
                  <p>For sites that look dated or confuse visitors. We study what you have first, so the new design keeps what performs.</p>
                  <span className="rf">Right For You If</span>
                  <ul>
                    <li>
                      <svg className="ico" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Your site looks dated next to competitors.
                    </li>
                    <li>
                      <svg className="ico" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Visitors arrive but rarely get in touch.
                    </li>
                    <li>
                      <svg className="ico" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Pages were added over the years and nothing connects.
                    </li>
                  </ul>
                  <div className="fs">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-scan-search" />
                      </svg>
                    </span>
                    <span>
                      <small>We Start With</small>
                      <b>A UX audit: what works, what confuses and where visitors leave.</b>
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="n-sec flt" aria-label="How it works">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  How It Works
                </span>
                <h2 className="n-h2">
                  Four Steps,
                  <br />
                  <span className="n-mu" data-two>
                    Eight Files You Keep.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Each step ends with files you review and approve before the next one starts. All of it is listed in your proposal under one fixed price.
                </p>
                <Link prefetch={false} className="btn btn-forest" href={ROUTES.contact}>
                  Get A Fixed Quote
                  <span className="ic">
                    <svg aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
            <StepStack className="n-pd2 stk">
              <div className="rl" aria-hidden="true">
                <span className="nd">
                  <b>01</b>
                </span>
                <span className="nd">
                  <b>02</b>
                </span>
                <span className="nd">
                  <b>03</b>
                </span>
                <span className="nd ls">
                  <b>
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                  </b>
                </span>
              </div>
              <div className="cs">
                <article className="cd">
                  <span className="sn">Step 01</span>
                  <h3>Discover</h3>
                  <p>A call and a look at what you have today. Then a fixed scope and price.</p>
                  <span className="lb">One File</span>
                  <ul>
                    <li>
                      <span className="n-ic" aria-hidden="true">
                        <svg className="" aria-hidden="true">
                          <use href="#i-scan-search" />
                        </svg>
                      </span>
                      <span>
                        <b>UX Audit</b>
                        <small>For redesigns: what works, what confuses and where visitors drop off.</small>
                      </span>
                    </li>
                  </ul>
                  <div className="ap">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <span>
                      <small>You Approve</small>
                      <b>Scope And Price</b>
                    </span>
                  </div>
                </article>
                <article className="cd">
                  <span className="sn">Step 02</span>
                  <h3>Structure</h3>
                  <p>Every page planned and every section put in order, before any visual design.</p>
                  <span className="lb">Two Files</span>
                  <ul>
                    <li>
                      <span className="n-ic" aria-hidden="true">
                        <svg className="" aria-hidden="true">
                          <use href="#i-git-branch" />
                        </svg>
                      </span>
                      <span>
                        <b>Sitemap And User Flows</b>
                        <small>Every page and path planned around what visitors came to do.</small>
                      </span>
                    </li>
                    <li>
                      <span className="n-ic" aria-hidden="true">
                        <svg className="" aria-hidden="true">
                          <use href="#i-layout-template" />
                        </svg>
                      </span>
                      <span>
                        <b>Wireframes</b>
                        <small>Content order agreed before any visual design begins.</small>
                      </span>
                    </li>
                  </ul>
                  <div className="ap">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <span>
                      <small>You Approve</small>
                      <b>Sitemap And Wireframes</b>
                    </span>
                  </div>
                </article>
                <article className="cd">
                  <span className="sn">Step 03</span>
                  <h3>Design</h3>
                  <p>Your brand on every key page, designed for desktop, tablet and mobile.</p>
                  <span className="lb">Three Files</span>
                  <ul>
                    <li>
                      <span className="n-ic" aria-hidden="true">
                        <svg className="" aria-hidden="true">
                          <use href="#i-palette" />
                        </svg>
                      </span>
                      <span>
                        <b>Visual Design</b>
                        <small>High-fidelity pages in your brand, designed in Figma.</small>
                      </span>
                    </li>
                    <li>
                      <span className="n-ic" aria-hidden="true">
                        <svg className="" aria-hidden="true">
                          <use href="#i-smartphone" />
                        </svg>
                      </span>
                      <span>
                        <b>Responsive Layouts</b>
                        <small>Desktop, tablet and mobile, each designed on purpose.</small>
                      </span>
                    </li>
                    <li>
                      <span className="n-ic" aria-hidden="true">
                        <svg className="" aria-hidden="true">
                          <use href="#i-layers" />
                        </svg>
                      </span>
                      <span>
                        <b>Design System</b>
                        <small>Reusable components that keep every new page consistent.</small>
                      </span>
                    </li>
                  </ul>
                  <div className="ap">
                    <svg className="ico" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <span>
                      <small>You Approve</small>
                      <b>Final Designs</b>
                    </span>
                  </div>
                </article>
                <article className="cd dk">
                  <span className="sn">Step 04</span>
                  <h3>Handoff</h3>
                  <p>The whole site, clickable, with files ready for any developer.</p>
                  <span className="lb">Two Files</span>
                  <ul>
                    <li>
                      <span className="n-ic" aria-hidden="true">
                        <svg className="" aria-hidden="true">
                          <use href="#i-mouse-pointer-2" />
                        </svg>
                      </span>
                      <span>
                        <b>Clickable Prototype</b>
                        <small>Click through the whole site before a line of code is written.</small>
                      </span>
                    </li>
                    <li>
                      <span className="n-ic" aria-hidden="true">
                        <svg className="" aria-hidden="true">
                          <use href="#i-code-xml" />
                        </svg>
                      </span>
                      <span>
                        <b>Developer Handoff</b>
                        <small>Organized Figma files with specs, states and assets, ready to build.</small>
                      </span>
                    </li>
                  </ul>
                  <div className="ap">
                    <svg className="vb" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#1D9BF0"
                        d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
                      />
                      <path d="m8.6 12.2 2.4 2.4 4.4-4.6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>
                      <small>You Receive</small>
                      <b>Every File, To Keep</b>
                    </span>
                  </div>
                </article>
              </div>
            </StepStack>
          </div>
        </section>
        <section className="n-sec wh" aria-label="Platforms and tools">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Platforms And Tools
                </span>
                <h2 className="n-h2">
                  Designed In Figma,
                  <br />
                  <span className="n-mu" data-two>
                    Ready For Any Platform.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  We study real data, design in Figma and plan every page for the platform it will be built on, whether our team builds it or yours.
                </p>
              </div>
            </div>
            <RevealOnView items=".n-tc2" margin="-15%" />
            <div className="n-tc2">
              <div className="cw">
                <span className="bd" aria-hidden="true">
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-scan-search" />
                  </svg>
                </span>
                <div className="cl">
                  <span className="n-k">01 / Audit With</span>
                  <h3>Real Data First</h3>
                  <ul className="au">
                    <li>
                      <span className="lg">
                        <Image src={toolsGanalytics} alt="" />
                      </span>
                      <span>
                        <b>Google Analytics</b>
                        <small>Where visitors come from and where they leave.</small>
                      </span>
                    </li>
                    <li>
                      <span className="lg">
                        <Image src={toolsGooglesearchconsole} alt="" />
                      </span>
                      <span>
                        <b>Search Console</b>
                        <small>Which searches bring people to each page.</small>
                      </span>
                    </li>
                    <li>
                      <span className="lg">
                        <Image src={toolsSemrush} alt="" />
                      </span>
                      <span>
                        <b>Semrush</b>
                        <small>Which pages rank, and for which words.</small>
                      </span>
                    </li>
                  </ul>
                  <p className="nt">For redesigns, we read your data before we change a single page.</p>
                </div>
              </div>
              <span className="ar" aria-hidden="true">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-arrow-right" />
                </svg>
              </span>
              <div className="cw cwd">
                <span className="bd" aria-hidden="true">
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-pen-tool" />
                  </svg>
                </span>
                <div className="cl dk">
                  <span className="n-k">02 / Design In</span>
                  <div className="hub" role="img" aria-label="Figma in the centre, with Claude, ChatGPT, Photoshop and Illustrator around it">
                    <span className="cr">
                      <Image src={toolsFigma} alt="" />
                    </span>
                    <span className="st s0">
                      <Image src={toolsClaude} alt="" />
                    </span>
                    <span className="st s1">
                      <Image src={toolsOpenai} alt="" />
                    </span>
                    <span className="st s2">
                      <Image src={toolsPhotoshop} alt="" />
                    </span>
                    <span className="st s3">
                      <Image src={toolsIllustrator} alt="" />
                    </span>
                  </div>
                  <h3>Figma</h3>
                  <p>Every page, component and prototype lives in one shared file. You get access from day one and keep it after the project ends.</p>
                  <p className="kl">
                    <b>Also in the kit:</b> Claude and ChatGPT for research and copy drafts, Photoshop and Illustrator for imagery and icons.
                  </p>
                </div>
              </div>
              <span className="ar" aria-hidden="true">
                <svg className="ico" aria-hidden="true">
                  <use href="#i-arrow-right" />
                </svg>
              </span>
              <div className="cw">
                <span className="bd" aria-hidden="true">
                  <svg className="ico" aria-hidden="true">
                    <use href="#i-code-xml" />
                  </svg>
                </span>
                <div className="cl tk">
                  <span className="n-k">03 / Build On</span>
                  <h3>Any Platform</h3>
                  <div className="pf">
                    <span>
                      <Image src={toolsWordpress} alt="" />
                      WordPress
                    </span>
                    <span>
                      <Image src={toolsWebflow} alt="" />
                      Webflow
                    </span>
                    <span>
                      <Image src={toolsShopify} alt="" />
                      Shopify
                    </span>
                    <span>
                      <Image src={toolsFramer} alt="" />
                      Framer
                    </span>
                    <span>
                      <Image src={toolsNextjs} alt="" />
                      Next.js
                    </span>
                    <span>
                      <Image src={toolsWix} alt="" />
                      Wix
                    </span>
                  </div>
                  <div className="stub">
                    <p className="nt">Built by our development team, or handed to your developer with specs.</p>
                    <Link prefetch={false} className="n-link" href={ROUTES.service.development}>
                      Website Development
                      <svg className="" aria-hidden="true">
                        <use href="#i-arrow-up-right" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec mi" aria-label="Selected work">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Selected Work
                </span>
                <h2 className="n-h2">
                  Real Projects,
                  <br />
                  <span className="n-mu" data-two>
                    Designed This Way.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">Two recent websites where the structure did the heavy lifting.</p>
                <Link prefetch={false} className="n-link" href={ROUTES.projects}>
                  See All Projects
                  <svg className="" aria-hidden="true">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </Link>
              </div>
            </div>
            <RevealOnView items=".n-pj" margin="-15%" />
            <div className="n-work2">
              <Link prefetch={false} className="n-pj" href={`${ROUTES.projects}/prestige-staffing`}>
                <span className="n-fr">
                  <Image src={svcScenePrestige} sizes="(max-width: 1023px) 100vw, 720px" alt="Prestige Staffing website, designed by Naxified" />
                  <span className="n-tab mi">
                    <svg className="vb" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#1D9BF0"
                        d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
                      />
                      <path d="m8.6 12.2 2.4 2.4 4.4-4.6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>
                      National Staffing<small>United States</small>
                    </span>
                  </span>
                </span>
                <span className="mt">
                  <span>
                    <h3>Prestige Staffing</h3>
                    <p>Job seekers and employers split at the search bar, so neither has to scroll through content meant for the other.</p>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
              <Link prefetch={false} className="n-pj" href={`${ROUTES.projects}/staffing-service-usa`}>
                <span className="n-fr">
                  <Image src={svcSceneSsusa} sizes="(max-width: 1023px) 100vw, 720px" alt="Staffing Service USA website, designed by Naxified" />
                  <span className="n-tab mi">
                    <svg className="vb" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#1D9BF0"
                        d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
                      />
                      <path d="m8.6 12.2 2.4 2.4 4.4-4.6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>
                      Staffing<small>Central Pennsylvania</small>
                    </span>
                  </span>
                </span>
                <span className="mt">
                  <span>
                    <h3>Staffing Service USA</h3>
                    <p>Employers and job seekers each get their own button, with the history and review score in a strip below.</p>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </section>
        <section className="n-sec wh" aria-label="Client reviews">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Client Reviews
                </span>
                <h2 className="n-h2">
                  What Clients Say
                  <br />
                  <span className="n-mu">After Launch.</span>
                </h2>
              </div>
            </div>
            <div className="n-rv">
              <Link prefetch={false} className="n-c gl rate n-r" href={ROUTES.reviews}>
                <div className="n-top">
                  <span className="n-k">Client Reviews</span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </div>
                <div className="n-end">
                  <span className="n-num">
                    130<sup>+</sup>
                  </span>
                  <p>Five-star reviews from clients in 6 countries since 2020.</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "18px" }}>
                    <span className="n-avs" aria-hidden="true">
                      <Image src={avatarsA1} sizes="48px" alt="" />
                      <Image src={avatarsA4} sizes="48px" alt="" />
                      <Image src={avatarsA5} sizes="48px" alt="" />
                      <Image src={avatarsA2} sizes="48px" alt="" />
                    </span>
                    <span className="n-stars" role="img" aria-label="Five stars">
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star-f" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
              <figure className="n-c mt n-q n-r">
                <span className="n-stars" role="img" aria-label="Five stars">
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                </span>
                <blockquote>
                  “Naxified is a true gem in the world of website design, delivering work that’s not just visually appealing but meticulous in detail and beyond
                  what you’d expect! His proactive communication, lightning-fast response, and punctuality in delivery are unparalleled.”
                </blockquote>
                <figcaption>
                  <Image src={reviewersRcsmit09} sizes="48px" alt="" />
                  <span>
                    <b>rcsmit09</b>
                    <span>Website Design · Verified Review</span>
                  </span>
                </figcaption>
              </figure>
              <figure className="n-c mt n-q n-r">
                <span className="n-stars" role="img" aria-label="Five stars">
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                  <svg className="" aria-hidden="true">
                    <use href="#i-star-f" />
                  </svg>
                </span>
                <blockquote>
                  “Best website designer in the land! This is the second website that Habib designed, and he is by far the most talented and professional
                  designer I have ever worked with. … You won’t be disappointed!”
                </blockquote>
                <figcaption>
                  <Image src={reviewersDwaynedwilliams} sizes="48px" alt="" />
                  <span>
                    <b>dwaynedwilliams</b>
                    <span>Repeat Client · Verified Review</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="n-sec mi" aria-label="Frequently asked questions">
          <div className="n-w n-faq">
            <div className="lf n-r">
              <span className="s-tag">
                <i />
                FAQ
              </span>
              <h2 className="n-h2">
                Questions About
                <br />
                <span className="n-mu">Website Design.</span>
              </h2>
              <div className="n-c wh">
                <span className="n-avs">
                  <Image src={founderHabibFace} sizes="48px" alt="" style={{ width: "52px", height: "52px" }} />
                </span>
                <p>
                  Still have a question?<small>Ask Habib on a free 30-minute call.</small>
                </p>
                <a href={SITE.links.bookCall} target="_blank" rel="noopener noreferrer" aria-label="Book a free call">
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>
            <div className="n-r">
              <div className="n-fq on" data-tc="sq:0">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:0" aria-expanded="true" data-te="sq:0">
                    What is the difference between website design and UI/UX?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:0">
                  <div className="qa">
                    UI/UX is the thinking: who visits, what they need and the path they take. Website design is how that looks on every page. We do both in one
                    project, so the strategy and the screens never drift apart.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:1">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:1" aria-expanded="false" data-te="sq:1">
                    How is the price set?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:1" data-off="">
                  <div className="qa">
                    Every project has one fixed price, agreed after the first call. It depends on how many pages you need and what they have to do. You see the
                    full price and the list of files before any work starts.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:2">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:2" aria-expanded="false" data-te="sq:2">
                    Will the design work on phones?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:2" data-off="">
                  <div className="qa">
                    Yes. We design desktop, tablet and mobile layouts for every key page, so each screen size is considered, not squeezed.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:3">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:3" aria-expanded="false" data-te="sq:3">
                    Can you redesign our site without losing what works?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:3" data-off="">
                  <div className="qa">Yes. We start with an audit of your current site, keep what performs and fix what confuses visitors.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:4">
                <h3 style={{ margin: "0", position: "relative" }}>
                  <button type="button" data-tt="sq:4" aria-expanded="false" data-te="sq:4">
                    Can another developer build our design?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:4" data-off="">
                  <div className="qa">
                    Yes. You get organized Figma files with a design system and specs. Or we build it, so nothing gets lost between design and code.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec wh" aria-label="Related services">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Related Services
                </span>
                <h2 className="n-h2">
                  Works Even Better
                  <br />
                  <span className="n-mu">Together.</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Design and build with one team. Website Development turns the approved design into a fast site, built exactly as planned.
                </p>
              </div>
            </div>
            <ScrollPile list=".n-rel" item=".n-rl" anchor="last" peek={{ x: 44, y: 34 }} />
            <div className="n-rel">
              <Link prefetch={false} className="n-c n-rl" href={ROUTES.service.development}>
                <span className="n-fr">
                  <Image src={svcSceneEmpowered} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab mi">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-code-xml" />
                      </svg>
                    </span>
                    <span>Development</span>
                  </span>
                </span>
                <span className="tx">
                  <span>
                    <h3>Website Development</h3>
                    <p>Fast websites your team can edit.</p>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
              <Link prefetch={false} className="n-c n-rl" href={ROUTES.service.brand}>
                <span className="n-fr">
                  <Image src={svcKdCards} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab mi">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-palette" />
                      </svg>
                    </span>
                    <span>Design</span>
                  </span>
                </span>
                <span className="tx">
                  <span>
                    <h3>Brand Identity Design</h3>
                    <p>Logos and brand systems people remember.</p>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
              <Link prefetch={false} className="n-c n-rl" href={ROUTES.service.seo}>
                <span className="n-fr">
                  <Image src={svcSvcSeoB} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab mi">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-search" />
                      </svg>
                    </span>
                    <span>Growth</span>
                  </span>
                </span>
                <span className="tx">
                  <span>
                    <h3>SEO &amp; AEO</h3>
                    <p>Found on Google and in AI answers.</p>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
