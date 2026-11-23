import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { ScrollPile } from "@/components/shared/ScrollPile/ScrollPile";
import { ScrollAssemble } from "@/components/shared/ScrollAssemble/ScrollAssemble";
import { HeroLight } from "@/components/shared/PageHero/HeroLight";
import { SeoPromise } from "./Promise/SeoPromise";
import { SeoLayers } from "@/components/modules/Service/SearchOptimization/Layers/SeoLayers";
import { SEO_FAQ } from "@/content/services/seoFaq";
import { SeoSteps } from "./Steps/SeoSteps";
import { MonthlyReport } from "@/components/modules/Service/SearchOptimization/Report/MonthlyReport";
import { SITE } from "@/content/site";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import reviewersAhmedKhalaf from "@/assets/home/reviewers/ahmed-khalaf.webp";
import reviewersAnamariasavin from "@/assets/home/reviewers/anamariasavin.webp";
import svcSceneAgg from "@/assets/services/pages/scene-agg.webp";
import svcSceneEmpowered from "@/assets/services/pages/scene-empowered.webp";
import svcSvcAutoB from "@/assets/services/pages/svc-auto-b.webp";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsFacebook from "@/assets/tools/facebook.svg";
import toolsGbp from "@/assets/tools/gbp.svg";
import toolsGemini from "@/assets/tools/gemini.svg";
import toolsGmaps from "@/assets/tools/gmaps.svg";
import toolsGoogle from "@/assets/tools/google.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsPerplexity from "@/assets/tools/perplexity.svg";
import toolsYelp from "@/assets/tools/yelp.svg";

// The "SearchOptimization" service page's sections, from its artboard on the design canvas (converted from the design's
// markup; the toggles carry data-t* attributes that ServiceToggles drives).
export function SearchOptimizationSections() {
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
              <b aria-current="page">SEO &amp; AEO</b>
            </nav>
            <span className="s-tag">
              <i />
              Google, Maps &amp; AI Search
            </span>
            <h1 className="n-h1" id="h1">
              SEO &amp; AEO
              <br />
              <span className="n-mu">Optimization.</span>
            </h1>
            <div className="rw">
              <p className="n-lead">
                We help your business show up on Google, on Google Maps and in AI answers from ChatGPT, Claude, Gemini and Perplexity. Take SEO, AEO or both,
                with one clear report every month.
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
        <section className="n-sec wh sx6" aria-label="Where you show up">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Where You Show Up
                </span>
                <h2 className="n-h2">
                  Found On Google,
                  <br />
                  <span className="n-mu" data-two>
                    And In AI Answers.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Buyers look for you in more than one place. We work on each one, so you show up with the right details on Google, on Maps and in AI answers.
                </p>
              </div>
            </div>
            <RevealOnView items=".s6-wf article" margin="-12%" />
            <ScrollAssemble className="s6-wf">
              <article className="gs n-r" style={{ "--d": "0" } as CSSProperties}>
                <div className="tp">
                  <span className="lg">
                    <span className="lo">
                      <Image src={toolsGoogle} alt="" />
                    </span>
                  </span>
                  <small>Organic Results</small>
                </div>
                <h3>Google Search</h3>
                <p>Your pages in the results for what buyers type, with clear titles and descriptions.</p>
                <ul data-seq="">
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Site Speed
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Page Structure
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Pages That Rank
                  </li>
                </ul>
              </article>
              <article className="mp n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="tp">
                  <span className="lg">
                    <span className="lo">
                      <Image src={toolsGmaps} alt="" />
                    </span>
                  </span>
                  <small>Map Results</small>
                </div>
                <h3>Google Maps</h3>
                <p>Your business in the map results when someone nearby searches.</p>
                <ul data-seq="">
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Map Ranking
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Reviews
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Area Pages
                  </li>
                </ul>
              </article>
              <article className="bp n-r" style={{ "--d": "2" } as CSSProperties}>
                <div className="tp">
                  <span className="lg">
                    <span className="lo">
                      <Image src={toolsGbp} alt="" />
                    </span>
                  </span>
                  <small>Your Profile</small>
                </div>
                <h3>Google Business Profile</h3>
                <p>Hours, photos, services and posts, complete and up to date.</p>
                <ul data-seq="">
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Setup
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Posts
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Review Replies
                  </li>
                </ul>
              </article>
              <article className="ls n-r" style={{ "--d": "3" } as CSSProperties}>
                <div className="tp">
                  <span className="lg">
                    <span className="lo">
                      <Image src={toolsYelp} alt="" />
                    </span>
                    <span className="lo">
                      <Image src={toolsFacebook} alt="" />
                    </span>
                  </span>
                  <small>Listings</small>
                </div>
                <h3>Directories</h3>
                <p>Your name, address and phone, the same on every listing.</p>
                <ul data-seq="">
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Listing Cleanup
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Citations
                  </li>
                </ul>
              </article>
              <article className="ai n-r" style={{ "--d": "4" } as CSSProperties}>
                <div className="tp">
                  <span className="lg">
                    <span className="lo" title="ChatGPT">
                      <Image src={toolsOpenai} alt="" />
                    </span>
                    <span className="lo" title="Claude">
                      <Image src={toolsClaude} alt="" />
                    </span>
                    <span className="lo" title="Gemini">
                      <Image src={toolsGemini} alt="" />
                    </span>
                    <span className="lo" title="Perplexity">
                      <Image src={toolsPerplexity} alt="" />
                    </span>
                  </span>
                  <small>AI Answers</small>
                </div>
                <h3>AI Assistants</h3>
                <p>ChatGPT, Claude, Gemini and Perplexity. When buyers ask them for a recommendation, your business named, with the right facts.</p>
                <ul data-seq="">
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Named In Answers
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Correct Facts
                  </li>
                </ul>
              </article>
            </ScrollAssemble>
          </div>
        </section>
        <section className="n-sec mi sx6" aria-label="SEO, AEO or both">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Project Types
                </span>
                <h2 className="n-h2">
                  SEO, AEO Or Both,
                  <br />
                  <span className="n-mu" data-two>
                    Take What You Need.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Some buyers search Google. Others ask ChatGPT, Claude, Gemini or Perplexity. Take the one your buyers use, or run both on the same groundwork.
                </p>
              </div>
            </div>
            <RevealOnView items=".s6-eq" margin="-15%" />
            <div className="s6-eq">
              <article className="sa n-r" style={{ "--d": "0" } as CSSProperties}>
                <div className="tp">
                  <span className="lg">
                    <span className="lo">
                      <Image src={toolsGoogle} alt="" />
                    </span>
                    <span className="lo">
                      <Image src={toolsGmaps} alt="" />
                    </span>
                  </span>
                  <small>SEO</small>
                </div>
                <h3>Found On Google.</h3>
                <div className="qy">
                  <small>Buyers Type, For Example</small>
                  <p>
                    <svg className="" aria-hidden="true">
                      <use href="#i-search" />
                    </svg>
                    <b>emergency plumber near me</b>
                  </p>
                </div>
                <small className="lb">Right For You If</small>
                <ul className="ft">
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Buyers find businesses like yours on Google or Maps.
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Competitors rank above you, nearby or nationwide.
                  </li>
                </ul>
                <div className="st">
                  <small>We Start With</small>
                  <b>An SEO audit: your site, rankings and Business Profile, checked against competitors.</b>
                </div>
              </article>
              <span className="op" aria-hidden="true">
                +
              </span>
              <article className="ae n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="tp">
                  <span className="lg">
                    <span className="lo">
                      <Image src={toolsOpenai} alt="" />
                    </span>
                    <span className="lo">
                      <Image src={toolsClaude} alt="" />
                    </span>
                    <span className="lo">
                      <Image src={toolsGemini} alt="" />
                    </span>
                    <span className="lo">
                      <Image src={toolsPerplexity} alt="" />
                    </span>
                  </span>
                  <small>AEO, AI Search</small>
                </div>
                <h3>Named In AI Answers.</h3>
                <div className="qy">
                  <small>Buyers Ask, For Example</small>
                  <p>
                    <svg className="" aria-hidden="true">
                      <use href="#i-message-circle" />
                    </svg>
                    <b>Who is a good emergency plumber near me?</b>
                  </p>
                </div>
                <small className="lb">Right For You If</small>
                <ul className="ft">
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    AI tools name your competitors, not you.
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    AI describes you with old or wrong details.
                  </li>
                </ul>
                <div className="st">
                  <small>We Start With</small>
                  <b>An AI visibility check: what ChatGPT, Claude, Gemini and Perplexity say about you today.</b>
                </div>
              </article>
              <span className="op" aria-hidden="true">
                =
              </span>
              <article className="bt n-r" style={{ "--d": "2" } as CSSProperties}>
                <div className="tp">
                  <span className="lg">
                    <span className="lo">
                      <Image src={toolsGoogle} alt="" />
                    </span>
                    <span className="lo">
                      <Image src={toolsGmaps} alt="" />
                    </span>
                    <span className="lo">
                      <Image src={toolsOpenai} alt="" />
                    </span>
                    <span className="lo">
                      <Image src={toolsClaude} alt="" />
                    </span>
                  </span>
                  <small>SEO &amp; AEO</small>
                </div>
                <h3>Found Everywhere Buyers Look.</h3>
                <div className="qy">
                  <small>One Plan Covers</small>
                  <ul className="cb">
                    <li>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Google Search
                    </li>
                    <li>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      Google Maps
                    </li>
                    <li>
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                      AI Answers
                    </li>
                  </ul>
                </div>
                <small className="lb">Right For You If</small>
                <ul className="ft">
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    You want to be found on Google and named by AI tools.
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    You want one team, one plan and one report.
                  </li>
                </ul>
                <div className="st">
                  <small>We Start With</small>
                  <b>Both checks together: your rankings and what AI tools say, in one priority list.</b>
                </div>
              </article>
            </div>
            <p className="s6-bo n-r">
              <svg className="" aria-hidden="true">
                <use href="#i-compass" />
              </svg>
              <span>Local or nationwide? SEO covers both: Google Maps for customers nearby, and search results for buyers across the country.</span>
            </p>
          </div>
        </section>
        <section className="n-sec wh sx6" aria-label="What we do">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  What We Do
                </span>
                <h2 className="n-h2">
                  Three Layers Of Work,
                  <br />
                  <span className="n-mu" data-two>
                    One Base For Google And AI.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  SEO and AEO are built on the same work. We fix the technical base first, then add content, then build authority. Each layer helps you rank on
                  Google and get named in AI answers.
                </p>
              </div>
            </div>
            <SeoLayers />
          </div>
        </section>
        <SeoSteps />
        <MonthlyReport />
        <SeoPromise />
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
                  “This is the second time to order from Habib, he is a very professional person and has a lot of patience. I highly recommend him.”
                </blockquote>
                <figcaption>
                  <Image src={reviewersAhmedKhalaf} sizes="48px" alt="" />
                  <span>
                    <b>Ahmed Khalaf</b>
                    <span>Repeat Client · Verified Review</span>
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
                <span className="n-mu">SEO &amp; AEO.</span>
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
              {SEO_FAQ.map((item, index) => {
                const open = index === 0;
                return (
                  <div key={item.question} className={open ? "n-fq on" : "n-fq"} data-tc={`sq:${index}`}>
                    <h3 style={{ margin: "0" }}>
                      <button type="button" data-tt={`sq:${index}`} aria-expanded={open} data-te={`sq:${index}`}>
                        {item.question}
                        <span className="pm">
                          <svg className="" aria-hidden="true">
                            <use href="#i-plus" />
                          </svg>
                        </span>
                      </button>
                    </h3>
                    <div className="sv-if" data-to={`sq:${index}`} data-off={open ? undefined : ""}>
                      <div className="qa">{item.answer}</div>
                    </div>
                  </div>
                );
              })}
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
                <p className="n-lead">SEO and AEO pair especially well with Website Development, so your site is fast, clear and ready to rank from launch.</p>
              </div>
            </div>
            <ScrollPile list=".n-rel" item=".n-rl" anchor="last" peek={{ x: 44, y: 34 }} />
            <div className="n-rel">
              <Link className="n-c n-rl" href={ROUTES.service.development}>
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
              <Link className="n-c n-rl" href={ROUTES.service.automation}>
                <span className="n-fr">
                  <Image src={svcSvcAutoB} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab mi">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-workflow" />
                      </svg>
                    </span>
                    <span>Growth</span>
                  </span>
                </span>
                <span className="tx">
                  <span>
                    <h3>AI Automation</h3>
                    <p>Every lead answered, day and night.</p>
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
