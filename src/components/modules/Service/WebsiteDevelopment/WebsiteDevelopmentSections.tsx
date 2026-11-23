import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { ScrollTabs } from "@/components/shared/ScrollTabs/ScrollTabs";
import { CodeBuild } from "./Build/CodeBuild";
import { ScrollPile } from "@/components/shared/ScrollPile/ScrollPile";
import { HeroLight } from "@/components/shared/PageHero/HeroLight";
import { SITE } from "@/content/site";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import projectCayman from "@/assets/projects/cayman.webp";
import projectEmpowered from "@/assets/projects/empowered.webp";
import projectNoble from "@/assets/projects/noble.webp";
import reviewersAnamariasavin from "@/assets/home/reviewers/anamariasavin.webp";
import reviewersLoucoghlan from "@/assets/home/reviewers/loucoghlan.webp";
import svcEcomWide from "@/assets/services/pages/ecom-wide.webp";
import svcSceneAgg from "@/assets/services/pages/scene-agg.webp";
import svcSvcSeoB from "@/assets/services/pages/svc-seo-b.webp";
import toolsFramer from "@/assets/tools/framer.svg";
import toolsGanalytics from "@/assets/tools/ganalytics.svg";
import toolsGohighlevel from "@/assets/tools/gohighlevel.svg";
import toolsGooglesearchconsole from "@/assets/tools/googlesearchconsole.svg";
import toolsHubspot from "@/assets/tools/hubspot.svg";
import toolsMake from "@/assets/tools/make.svg";
import toolsN8n from "@/assets/tools/n8n.svg";
import toolsNextjs from "@/assets/tools/nextjs.svg";
import toolsSemrush from "@/assets/tools/semrush.svg";
import toolsShopify from "@/assets/tools/shopify.svg";
import toolsWebflow from "@/assets/tools/webflow.svg";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import toolsWooMark from "@/assets/tools/woo-mark.svg";
import toolsWordpress from "@/assets/tools/wordpress.svg";

// The "WebsiteDevelopment" service page's sections, from its artboard on the design canvas (converted from the design's
// markup; the toggles carry data-t* attributes that ServiceToggles drives).
export function WebsiteDevelopmentSections() {
  return (
    <>
      <div>
        <section className="n-sh n-shx" aria-labelledby="h1">
          <HeroLight />
          <div className="n-w">
            <nav className="n-crumb" aria-label="Breadcrumb">
              <Link href={ROUTES.home}>Home</Link>
              <i aria-hidden="true" />
              <Link href={ROUTES.services}>Services</Link>
              <i aria-hidden="true" />
              <b aria-current="page">Development</b>
            </nav>
            <span className="s-tag">
              <i />
              WordPress, Webflow, Framer, Shopify &amp; Next.js
            </span>
            <h1 className="n-h1" id="h1">
              Website Development
              <br />
              <span className="n-mu">Services.</span>
            </h1>
            <div className="rw">
              <p className="n-lead">
                We build on the platform that fits how you work, from WordPress and Webflow to custom Next.js, and hand it over fast, secure and easy to update.
              </p>
              <div className="rt">
                <div className="n-acts">
                  <Link className="btn btn-forest" href={ROUTES.contact}>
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
        <section className="n-sec wh d4" aria-label="Choose your platform">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Choose Your Platform
                </span>
                <h2 className="n-h2">
                  Built On The Platform
                  <br />
                  <span className="n-mu">That Fits How You Work.</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">We are not tied to one tool. Select a platform to see where it fits, what your team edits and what we take care of.</p>
              </div>
            </div>
            <ScrollTabs group="pv" className="pv-run">
              <div className="n-plat">
                <div className="tabs">
                  <div className="on" data-tc="pv:0">
                    <button type="button" data-tt="pv:0" aria-pressed="true" data-te="pv:0">
                      <span className="lg">
                        <Image src={toolsWordpress} alt="" />
                      </span>
                      <span>
                        <b>WordPress</b>
                        <small>Content-heavy sites and blogs</small>
                      </span>
                      <svg className="" aria-hidden="true">
                        <use href="#i-arrow-right" />
                      </svg>
                    </button>
                  </div>
                  <div className="" data-tc="pv:1">
                    <button type="button" data-tt="pv:1" aria-pressed="false" data-te="pv:1">
                      <span className="lg">
                        <Image src={toolsWebflow} alt="" />
                      </span>
                      <span>
                        <b>Webflow</b>
                        <small>Marketing sites that change often</small>
                      </span>
                      <svg className="" aria-hidden="true">
                        <use href="#i-arrow-right" />
                      </svg>
                    </button>
                  </div>
                  <div className="" data-tc="pv:2">
                    <button type="button" data-tt="pv:2" aria-pressed="false" data-te="pv:2">
                      <span className="lg">
                        <Image src={toolsFramer} alt="" />
                      </span>
                      <span>
                        <b>Framer</b>
                        <small>Design-led sites that launch fast</small>
                      </span>
                      <svg className="" aria-hidden="true">
                        <use href="#i-arrow-right" />
                      </svg>
                    </button>
                  </div>
                  <div className="" data-tc="pv:3">
                    <button type="button" data-tt="pv:3" aria-pressed="false" data-te="pv:3">
                      <span className="lg">
                        <Image src={toolsShopify} alt="" />
                      </span>
                      <span>
                        <b>Shopify</b>
                        <small>Stores that need reliable checkout</small>
                      </span>
                      <svg className="" aria-hidden="true">
                        <use href="#i-arrow-right" />
                      </svg>
                    </button>
                  </div>
                  <div className="" data-tc="pv:4">
                    <button type="button" data-tt="pv:4" aria-pressed="false" data-te="pv:4">
                      <span className="lg">
                        <Image src={toolsWooMark} alt="" />
                      </span>
                      <span>
                        <b>WooCommerce</b>
                        <small>A store inside WordPress</small>
                      </span>
                      <svg className="" aria-hidden="true">
                        <use href="#i-arrow-right" />
                      </svg>
                    </button>
                  </div>
                  <div className="" data-tc="pv:5">
                    <button type="button" data-tt="pv:5" aria-pressed="false" data-te="pv:5">
                      <span className="lg">
                        <Image src={toolsNextjs} alt="" />
                      </span>
                      <span>
                        <b>Next.js</b>
                        <small>Custom features and portals</small>
                      </span>
                      <svg className="" aria-hidden="true">
                        <use href="#i-arrow-right" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="n-c pn d4-hz">
                  <div className="sv-if" data-to="pv:0">
                    <div className="pi">
                      <Image className="wm" src={toolsWordpress} alt="" />
                      <div className="hd2">
                        <span>
                          <Image src={toolsWordpress} alt="" />
                        </span>
                        <h3>WordPress</h3>
                      </div>
                      <p className="bf">The right fit when you publish often and your team already knows the dashboard.</p>
                      <dl>
                        <div>
                          <dt>You Edit</dt>
                          <dd>Pages, posts, menus and images from a familiar editor.</dd>
                        </div>
                        <div>
                          <dt>We Handle</dt>
                          <dd>A custom theme, lean plugins, speed and security setup.</dd>
                        </div>
                        <div>
                          <dt>Good To Know</dt>
                          <dd>A huge plugin library for bookings, forms and memberships.</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                  <div className="sv-if" data-to="pv:1" data-off="">
                    <div className="pi">
                      <Image className="wm" src={toolsWebflow} alt="" />
                      <div className="hd2">
                        <span>
                          <Image src={toolsWebflow} alt="" />
                        </span>
                        <h3>Webflow</h3>
                      </div>
                      <p className="bf">The right fit for polished marketing sites your team updates without a developer.</p>
                      <dl>
                        <div>
                          <dt>You Edit</dt>
                          <dd>Text, images and CMS items, right on the page.</dd>
                        </div>
                        <div>
                          <dt>We Handle</dt>
                          <dd>A clean class system, CMS structure, interactions and hosting.</dd>
                        </div>
                        <div>
                          <dt>Good To Know</dt>
                          <dd>Hosting, backups and SSL are part of the platform.</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                  <div className="sv-if" data-to="pv:2" data-off="">
                    <div className="pi">
                      <Image className="wm" src={toolsFramer} alt="" />
                      <div className="hd2">
                        <span>
                          <Image src={toolsFramer} alt="" />
                        </span>
                        <h3>Framer</h3>
                      </div>
                      <p className="bf">The right fit for design-led marketing sites and landing pages your team edits visually.</p>
                      <dl>
                        <div>
                          <dt>You Edit</dt>
                          <dd>Text, images and CMS items in a visual editor.</dd>
                        </div>
                        <div>
                          <dt>We Handle</dt>
                          <dd>Responsive layouts, CMS collections, animations and domain setup.</dd>
                        </div>
                        <div>
                          <dt>Good To Know</dt>
                          <dd>Hosting and SSL come with the platform.</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                  <div className="sv-if" data-to="pv:3" data-off="">
                    <div className="pi">
                      <Image className="wm" src={toolsShopify} alt="" />
                      <div className="hd2">
                        <span>
                          <Image src={toolsShopify} alt="" />
                        </span>
                        <h3>Shopify</h3>
                      </div>
                      <p className="bf">The right fit when selling online is the main job of the site.</p>
                      <dl>
                        <div>
                          <dt>You Edit</dt>
                          <dd>Products, prices, collections and discounts.</dd>
                        </div>
                        <div>
                          <dt>We Handle</dt>
                          <dd>Theme build, apps, payments, shipping and tax setup.</dd>
                        </div>
                        <div>
                          <dt>Good To Know</dt>
                          <dd>Checkout, security and updates are handled by the platform.</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                  <div className="sv-if" data-to="pv:4" data-off="">
                    <div className="pi">
                      <Image className="wm" src={toolsWooMark} alt="" />
                      <div className="hd2">
                        <span>
                          <Image src={toolsWooMark} alt="" />
                        </span>
                        <h3>WooCommerce</h3>
                      </div>
                      <p className="bf">The right fit when you want your store and your content site in one WordPress dashboard.</p>
                      <dl>
                        <div>
                          <dt>You Edit</dt>
                          <dd>Products, orders, coupons and pages in WordPress.</dd>
                        </div>
                        <div>
                          <dt>We Handle</dt>
                          <dd>Store setup, payments, shipping, tax and a custom theme.</dd>
                        </div>
                        <div>
                          <dt>Good To Know</dt>
                          <dd>You own the store and its data, with extensions for subscriptions, bookings and more.</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                  <div className="sv-if" data-to="pv:5" data-off="">
                    <div className="pi">
                      <Image className="wm" src={toolsNextjs} alt="" />
                      <div className="hd2">
                        <span>
                          <Image src={toolsNextjs} alt="" />
                        </span>
                        <h3>Next.js</h3>
                      </div>
                      <p className="bf">The right fit when you need custom features, logins or the fastest possible pages.</p>
                      <dl>
                        <div>
                          <dt>You Edit</dt>
                          <dd>Content through a simple CMS connected to the site.</dd>
                        </div>
                        <div>
                          <dt>We Handle</dt>
                          <dd>Custom build, hosting, integrations and performance.</dd>
                        </div>
                        <div>
                          <dt>Good To Know</dt>
                          <dd>Built for your exact needs, with nothing you will not use.</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollTabs>
          </div>
        </section>
        <section className="n-sec fgx" aria-label="Inside the code">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Inside The Code
                </span>
                <h2 className="n-h2">
                  Watch A Site
                  <br />
                  <span className="n-mu">Get Built.</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Every site we build is written by hand, page by page. Here is the Kordal homepage going from an empty project to a live site: the code, the
                  content from your CMS, the checks on every screen and the launch.
                </p>
              </div>
            </div>
            <CodeBuild />
          </div>
        </section>
        <section className="n-sec mi d4" aria-label="Integrations">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Integrations
                </span>
                <h2 className="n-h2">
                  Connected To The Tools
                  <br />
                  <span className="n-mu">You Already Use.</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">Forms, bookings, chat and analytics are connected during the build, then tested end to end before launch.</p>
              </div>
            </div>
            <RevealOnView items=".d4-wire" margin="-15%" />
            <div className="d4-wire">
              <div className="cols" aria-hidden="true">
                <small>On Your Website</small>
                <small>Lands In</small>
              </div>
              <div className="row" style={{ "--i": "0" } as CSSProperties}>
                <div className="ev">
                  <b>Contact Form</b>
                  <small>A visitor sends an enquiry</small>
                </div>
                <span className="ln" aria-hidden="true">
                  <i />
                  <em />
                </span>
                <div className="to">
                  <span className="lgs">
                    <span>
                      <Image src={toolsHubspot} alt="" />
                    </span>
                  </span>
                  <span className="tx">
                    <b>HubSpot</b>
                    <small>Saved as a new contact in your CRM</small>
                  </span>
                  <span className="ok">Tested</span>
                  <span className="ch" aria-hidden="true">
                    {"+1 new contact"}
                  </span>
                </div>
              </div>
              <div className="row" style={{ "--i": "1" } as CSSProperties}>
                <div className="ev">
                  <b>Booking Request</b>
                  <small>A visitor picks a time</small>
                </div>
                <span className="ln" aria-hidden="true">
                  <i />
                  <em />
                </span>
                <div className="to">
                  <span className="lgs">
                    <span>
                      <Image src={toolsGohighlevel} alt="" />
                    </span>
                  </span>
                  <span className="tx">
                    <b>GoHighLevel</b>
                    <small>Added to your calendar and pipeline</small>
                  </span>
                  <span className="ok">Tested</span>
                  <span className="ch" aria-hidden="true">
                    {"Booked · Thu 3:30 PM"}
                  </span>
                </div>
              </div>
              <div className="row" style={{ "--i": "2" } as CSSProperties}>
                <div className="ev">
                  <b>Chat Button</b>
                  <small>A visitor taps to message you</small>
                </div>
                <span className="ln" aria-hidden="true">
                  <i />
                  <em />
                </span>
                <div className="to">
                  <span className="lgs">
                    <span>
                      <Image src={toolsWhatsapp} alt="" />
                    </span>
                  </span>
                  <span className="tx">
                    <b>WhatsApp</b>
                    <small>Opens a chat with your team</small>
                  </span>
                  <span className="ok">Tested</span>
                  <span className="ch" aria-hidden="true">
                    {"New chat from Sam"}
                  </span>
                </div>
              </div>
              <div className="row" style={{ "--i": "3" } as CSSProperties}>
                <div className="ev">
                  <b>Every Page Visit</b>
                  <small>Someone browses your site</small>
                </div>
                <span className="ln" aria-hidden="true">
                  <i />
                  <em />
                </span>
                <div className="to">
                  <span className="lgs">
                    <span>
                      <Image src={toolsGanalytics} alt="" />
                    </span>
                  </span>
                  <span className="tx">
                    <b>Google Analytics</b>
                    <small>Visits and form sends tracked as events</small>
                  </span>
                  <span className="ok">Tested</span>
                  <span className="ch" aria-hidden="true">
                    {"form_submit · +1 event"}
                  </span>
                </div>
              </div>
              <div className="row" style={{ "--i": "4" } as CSSProperties}>
                <div className="ev">
                  <b>Anything Else</b>
                  <small>The rest of your tools</small>
                </div>
                <span className="ln" aria-hidden="true">
                  <i />
                  <em />
                </span>
                <div className="to">
                  <span className="lgs">
                    <span>
                      <Image src={toolsMake} alt="" />
                    </span>
                    <span>
                      <Image src={toolsN8n} alt="" />
                    </span>
                  </span>
                  <span className="tx">
                    <b>Make And n8n</b>
                    <small>Linked to the rest of your apps</small>
                  </span>
                  <span className="ok">Tested</span>
                  <span className="ch" aria-hidden="true">
                    {"Workflow ran · 4 apps"}
                  </span>
                </div>
              </div>
              <p className="nt">Examples shown. Tell us the tools you use and we plan each connection into the build.</p>
            </div>
          </div>
        </section>
        <section className="n-sec wh d4" aria-label="How it works">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  How It Works
                </span>
                <h2 className="n-h2">
                  Built In The Open,
                  <br />
                  <span className="n-mu" data-two>
                    Launched Without Surprises.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  You follow the build on a private staging link from the first page. Every step ends with a decision that is yours to make.
                </p>
              </div>
            </div>
            <RevealOnView items=".d4-run" margin="-15%" />
            <div className="d4-run">
              <div className="lbs" aria-hidden="true">
                <span className="h" />
                <span className="lb">
                  <svg className="" aria-hidden="true">
                    <use href="#i-code-xml" />
                  </svg>
                  We Do
                </span>
                <span className="lb">
                  <svg className="" aria-hidden="true">
                    <use href="#i-monitor" />
                  </svg>
                  You See
                </span>
                <span className="lb">
                  <svg className="" aria-hidden="true">
                    <use href="#i-badge-check" />
                  </svg>
                  You Decide
                </span>
              </div>
              <div className="col">
                <div className="h">
                  <span className="dot">01</span>
                  <b>Plan</b>
                </div>
                <div className="c">
                  <small>We Do</small>
                  <p>We agree the platform, pages and integrations with you.</p>
                </div>
                <div className="c">
                  <small>You See</small>
                  <p>A build plan with a fixed quote.</p>
                </div>
                <div className="c dc">
                  <small>You Decide</small>
                  <em>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Approve the plan and price
                  </em>
                </div>
              </div>
              <div className="col">
                <div className="h">
                  <span className="dot">02</span>
                  <b>Build</b>
                </div>
                <div className="c">
                  <small>We Do</small>
                  <p>We build page by page on a private staging link.</p>
                </div>
                <div className="c">
                  <small>You See</small>
                  <p>The staging link, updated as we go.</p>
                </div>
                <div className="c dc">
                  <small>You Decide</small>
                  <em>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Comment on any page, any time
                  </em>
                </div>
              </div>
              <div className="col">
                <div className="h">
                  <span className="dot">03</span>
                  <b>Test</b>
                </div>
                <div className="c">
                  <small>We Do</small>
                  <p>We check every page on phones, tablets and desktops.</p>
                </div>
                <div className="c">
                  <small>You See</small>
                  <p>The launch checklist, ticked off.</p>
                </div>
                <div className="c dc">
                  <small>You Decide</small>
                  <em>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Approve the site for launch
                  </em>
                </div>
              </div>
              <div className="col last">
                <div className="h">
                  <span className="dot">04</span>
                  <b>Launch</b>
                </div>
                <div className="c">
                  <small>We Do</small>
                  <p>We go live with every redirect in place.</p>
                </div>
                <div className="c">
                  <small>You See</small>
                  <p>Training and a guide you keep.</p>
                </div>
                <div className="c dc">
                  <small>You Decide</small>
                  <em>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Own every account and login
                  </em>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec mi d4" aria-label="Built right">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Built Right
                </span>
                <h2 className="n-h2">
                  Every Screen, Every Page,
                  <br />
                  <span className="n-mu" data-two>
                    Checked Before Launch.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Every build goes through the same eight checks, on every page and every screen size. Nothing goes live until each box is ticked.
                </p>
              </div>
            </div>
            <div className="d4-lc n-r">
              <div className="ps">
                <small className="lb">Launch Checklist</small>
                <div className="big" aria-hidden="true">
                  08
                </div>
                <h3>Checks On Every Page Before It Goes Live.</h3>
                <div className="rdy">
                  <div className="rt">
                    <span className="ti" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-rocket" />
                      </svg>
                    </span>
                    <b>Ready For Launch</b>
                    <em>8 of 8</em>
                  </div>
                  <span className="br" aria-hidden="true">
                    <i />
                  </span>
                  <small>The site goes live only when every box is ticked.</small>
                </div>
                <div className="ms">
                  <small>Measured with</small>
                  <div>
                    <span>
                      <Image src={toolsGooglesearchconsole} alt="" />
                      Search Console
                    </span>
                    <span>
                      <Image src={toolsGanalytics} alt="" />
                      Analytics
                    </span>
                    <span>
                      <Image src={toolsSemrush} alt="" />
                      Semrush
                    </span>
                  </div>
                </div>
              </div>
              <ol className="gr">
                <li>
                  <div className="tp">
                    <span className="ic" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-smartphone" />
                      </svg>
                      <span className="cb">
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                      </span>
                    </span>
                    <span className="nn">01</span>
                  </div>
                  <b>Every Screen Size</b>
                  <ul>
                    <li>Phones</li>
                    <li>Tablets</li>
                    <li>Desktops</li>
                  </ul>
                </li>
                <li>
                  <div className="tp">
                    <span className="ic" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-gauge" />
                      </svg>
                      <span className="cb">
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                      </span>
                    </span>
                    <span className="nn">02</span>
                  </div>
                  <b>Speed</b>
                  <ul>
                    <li>Core Web Vitals</li>
                    <li>Images</li>
                    <li>Caching</li>
                  </ul>
                </li>
                <li>
                  <div className="tp">
                    <span className="ic" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-search" />
                      </svg>
                      <span className="cb">
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                      </span>
                    </span>
                    <span className="nn">03</span>
                  </div>
                  <b>SEO Foundations</b>
                  <ul>
                    <li>Metadata</li>
                    <li>Schema</li>
                    <li>Sitemap</li>
                  </ul>
                </li>
                <li>
                  <div className="tp">
                    <span className="ic" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-workflow" />
                      </svg>
                      <span className="cb">
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                      </span>
                    </span>
                    <span className="nn">04</span>
                  </div>
                  <b>Forms And Integrations</b>
                  <ul>
                    <li>Forms</li>
                    <li>Bookings</li>
                    <li>CRM</li>
                    <li>Analytics</li>
                  </ul>
                </li>
                <li>
                  <div className="tp">
                    <span className="ic" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-hand-heart" />
                      </svg>
                      <span className="cb">
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                      </span>
                    </span>
                    <span className="nn">05</span>
                  </div>
                  <b>Accessibility Basics</b>
                  <ul>
                    <li>Contrast</li>
                    <li>Keyboard</li>
                    <li>Alt text</li>
                  </ul>
                </li>
                <li>
                  <div className="tp">
                    <span className="ic" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-repeat" />
                      </svg>
                      <span className="cb">
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                      </span>
                    </span>
                    <span className="nn">06</span>
                  </div>
                  <b>Content Migration</b>
                  <ul>
                    <li>Pages</li>
                    <li>Media</li>
                    <li>Redirects</li>
                  </ul>
                </li>
                <li>
                  <div className="tp">
                    <span className="ic" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-database" />
                      </svg>
                      <span className="cb">
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                      </span>
                    </span>
                    <span className="nn">07</span>
                  </div>
                  <b>CMS Setup</b>
                  <ul>
                    <li>Pages</li>
                    <li>Posts</li>
                    <li>Collections</li>
                  </ul>
                </li>
                <li>
                  <div className="tp">
                    <span className="ic" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-users" />
                      </svg>
                      <span className="cb">
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                      </span>
                    </span>
                    <span className="nn">08</span>
                  </div>
                  <b>Training And Handover</b>
                  <ul>
                    <li>Walkthrough</li>
                    <li>Guide</li>
                    <li>Logins</li>
                  </ul>
                </li>
              </ol>
            </div>
          </div>
        </section>
        <section className="n-sec wh d4" aria-label="Built and live">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Built And Live
                </span>
                <h2 className="n-h2">
                  Sites We Designed
                  <br />
                  <span className="n-mu">And Developed.</span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">Three client websites we designed, built and launched.</p>
                <Link className="n-link" href={ROUTES.projects}>
                  See All Projects
                  <svg className="" aria-hidden="true">
                    <use href="#i-arrow-up-right" />
                  </svg>
                </Link>
              </div>
            </div>
            <div className="d4-live n-r">
              <Link className="lv" href={ROUTES.projects} style={{ "--t": "30s", "--dl": "0s" } as CSSProperties}>
                <span className="lh">
                  <span className="no">01</span>
                  <span className="tg">Tours And Travel</span>
                </span>
                <span className="fr">
                  <Image
                    src={projectCayman}
                    sizes="(max-width: 1023px) 100vw, 620px"
                    alt="Full Cayman Exquisite Excursions homepage, designed and developed by Naxified"
                  />
                  <span className="lb">
                    <i />
                    Live Site
                  </span>
                </span>
                <span className="cp">
                  <span>
                    <b>Cayman Exquisite Excursions</b>
                    <small>
                      <svg className="" aria-hidden="true">
                        <use href="#i-map-pin" />
                      </svg>
                      Grand Cayman, Cayman Islands
                    </small>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
              <Link className="lv" href={ROUTES.projects} style={{ "--t": "36s", "--dl": "-7s" } as CSSProperties}>
                <span className="lh">
                  <span className="no">02</span>
                  <span className="tg">Dental Practice</span>
                </span>
                <span className="fr">
                  <Image src={projectNoble} sizes="(max-width: 1023px) 100vw, 620px" alt="Full Noble Smile homepage, designed and developed by Naxified" />
                  <span className="lb">
                    <i />
                    Live Site
                  </span>
                </span>
                <span className="cp">
                  <span>
                    <b>Noble Smile</b>
                    <small>
                      <svg className="" aria-hidden="true">
                        <use href="#i-map-pin" />
                      </svg>
                      Katy, Texas
                    </small>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
              <Link className="lv" href={ROUTES.projects} style={{ "--t": "42s", "--dl": "-14s" } as CSSProperties}>
                <span className="lh">
                  <span className="no">03</span>
                  <span className="tg">Staffing</span>
                </span>
                <span className="fr">
                  <Image
                    src={projectEmpowered}
                    sizes="(max-width: 1023px) 100vw, 620px"
                    alt="Full Empowered Staffing homepage, designed and developed by Naxified"
                  />
                  <span className="lb">
                    <i />
                    Live Site
                  </span>
                </span>
                <span className="cp">
                  <span>
                    <b>Empowered Staffing</b>
                    <small>
                      <svg className="" aria-hidden="true">
                        <use href="#i-map-pin" />
                      </svg>
                      United States
                    </small>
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
        <section className="n-sec mi d4" aria-label="After launch">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  After Launch
                </span>
                <h2 className="n-h2">
                  Yours On Launch Day,
                  <br />
                  <span className="n-mu" data-two>
                    Supported After It.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Every account is set up in your name and your team is trained to edit. After launch, we stay available for fixes, updates and new features.
                </p>
              </div>
            </div>
            <div className="d4-aft">
              <div className="ho n-r">
                <span className="cn" aria-hidden="true">
                  <i>
                    <svg className="" aria-hidden="true">
                      <use href="#i-badge-check" />
                    </svg>
                  </i>
                </span>
                <div className="hh">
                  <small>Handover</small>
                  <h3>Handed Over In Your Name.</h3>
                </div>
                <div className="own">
                  <span className="oi" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-badge-check" />
                    </svg>
                  </span>
                  <span className="ot">
                    <small>Registered to</small>
                    <b>Your Business</b>
                  </span>
                  <em>5 of 5 handed over</em>
                </div>
                <div className="kg">
                  <div className="k">
                    <span className="ti" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-globe" />
                      </svg>
                    </span>
                    <b>Domain</b>
                    <small>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      In your name
                    </small>
                  </div>
                  <div className="k">
                    <span className="ti" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-database" />
                      </svg>
                    </span>
                    <b>Hosting</b>
                    <small>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      In your name
                    </small>
                  </div>
                  <div className="k">
                    <span className="ti" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-shield-check" />
                      </svg>
                    </span>
                    <b>SSL Certificate</b>
                    <small>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      In your name
                    </small>
                  </div>
                  <div className="k w">
                    <span className="ti" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-layout-template" />
                      </svg>
                    </span>
                    <b>CMS Admin Login</b>
                    <small>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Full access
                    </small>
                  </div>
                  <div className="k w">
                    <span className="ti" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-file-text" />
                      </svg>
                    </span>
                    <b>Site Guide</b>
                    <small>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Yours to keep
                    </small>
                  </div>
                </div>
              </div>
              <div className="cr n-r" style={{ "--d": "1" } as CSSProperties}>
                <span className="cn" aria-hidden="true">
                  <i>
                    <svg className="" aria-hidden="true">
                      <use href="#i-message-circle" />
                    </svg>
                  </i>
                </span>
                <div className="hh">
                  <small>After Go-Live</small>
                  <h3>We Stay Available.</h3>
                </div>
                <div className="cg">
                  <div className="it">
                    <span className="ci" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-shield-check" />
                      </svg>
                    </span>
                    <span className="tx">
                      <b>Fixes</b>
                      <p>Something not working as it should? We fix it.</p>
                    </span>
                    <span className="nn">01</span>
                  </div>
                  <div className="it">
                    <span className="ci" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-repeat" />
                      </svg>
                    </span>
                    <span className="tx">
                      <b>Updates</b>
                      <p>Content, design and platform changes when you need them.</p>
                    </span>
                    <span className="nn">02</span>
                  </div>
                  <div className="it">
                    <span className="ci" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-rocket" />
                      </svg>
                    </span>
                    <span className="tx">
                      <b>New Features</b>
                      <p>New pages, sections and integrations as you grow.</p>
                    </span>
                    <span className="nn">03</span>
                  </div>
                </div>
                <Link className="ft" href={ROUTES.contact}>
                  <span>
                    <small>Need a change?</small>
                    <b>Talk To Us About Aftercare</b>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </Link>
              </div>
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
              <Link className="n-c gl rate n-r" href={ROUTES.reviews}>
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
                  “Habib has been amazing!!! Highly recommend his services. Habib, thank you for listening to my requirements … I am forever grateful for your
                  help. Cannot wait to work with you again.”
                </blockquote>
                <figcaption>
                  <Image src={reviewersAnamariasavin} sizes="48px" alt="" />
                  <span>
                    <b>anamariasavin</b>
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
                  “Habib was brilliant. Highly recommend. So patient with all my requests &amp; so dedicated to the wishes of the customer. Thank you so much,
                  Naxified.”
                </blockquote>
                <figcaption>
                  <Image src={reviewersLoucoghlan} sizes="48px" alt="" />
                  <span>
                    <b>loucoghlan</b>
                    <span>Website Design · Verified Review</span>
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
                <span className="n-mu">Development.</span>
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
                    Which platform should we build on?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:0">
                  <div className="qa">
                    It depends on who will run the site. WordPress, Webflow or Framer suit teams that edit often, Shopify or WooCommerce suit stores, and custom
                    Next.js suits products and complex builds.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:1">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:1" aria-expanded="false" data-te="sq:1">
                    Can you build from a design we already have?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:1" data-off="">
                  <div className="qa">Yes. We build from Figma or other design files and flag anything that needs a decision before we start.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:2">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:2" aria-expanded="false" data-te="sq:2">
                    Will we lose our Google rankings in a rebuild?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:2" data-off="">
                  <div className="qa">
                    Not if the move is planned. Every old URL is mapped to its new page with a 301 redirect, and page metadata is carried over before launch.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:3">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:3" aria-expanded="false" data-te="sq:3">
                    Can our team edit the site without a developer?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:3" data-off="">
                  <div className="qa">Yes. The CMS is set up around how your team works, and we train you with a walkthrough and a guide you keep.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:4">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:4" aria-expanded="false" data-te="sq:4">
                    Do you handle hosting and domains?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:4" data-off="">
                  <div className="qa">We set up hosting, the domain and SSL on accounts in your name, so you stay in full control.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:5">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:5" aria-expanded="false" data-te="sq:5">
                    Do you help after launch?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:5" data-off="">
                  <div className="qa">Yes. We stay available for fixes, updates and new features after your site goes live.</div>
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
                <p className="n-lead">Development pairs especially well with Search Engine Optimization, so the new site is found from the day it launches.</p>
              </div>
            </div>
            <ScrollPile list=".n-rel" item=".n-rl" anchor="last" peek={{ x: 44, y: 34 }} />
            <div className="n-rel">
              <Link className="n-c n-rl" href={ROUTES.service.uiUx}>
                <span className="n-fr">
                  <Image src={svcSceneAgg} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab mi">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-pen-tool" />
                      </svg>
                    </span>
                    <span>Design</span>
                  </span>
                </span>
                <span className="tx">
                  <span>
                    <h3>Website Design</h3>
                    <p>Strategic website design &amp; UI/UX.</p>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
              <Link className="n-c n-rl" href={ROUTES.service.seo}>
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
                    <h3>Search Engine Optimization</h3>
                    <p>Found on Google by the right customers.</p>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
              <Link className="n-c n-rl" href={ROUTES.service.ecommerce}>
                <span className="n-fr">
                  <Image src={svcEcomWide} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab mi">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-cart" />
                      </svg>
                    </span>
                    <span>Development</span>
                  </span>
                </span>
                <span className="tx">
                  <span>
                    <h3>E-commerce Development</h3>
                    <p>Online stores built to sell.</p>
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
