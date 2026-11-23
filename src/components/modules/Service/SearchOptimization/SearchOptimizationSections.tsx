import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { ScrollPile } from "@/components/shared/ScrollPile/ScrollPile";
import { HeroLight } from "@/components/shared/PageHero/HeroLight";
import { SITE } from "@/content/site";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import reviewersAhmedKhalaf from "@/assets/home/reviewers/ahmed-khalaf.webp";
import reviewersAnamariasavin from "@/assets/home/reviewers/anamariasavin.webp";
import svcSceneEmpowered from "@/assets/services/pages/scene-empowered.webp";
import svcSvcAeoB from "@/assets/services/pages/svc-aeo-b.webp";
import svcSvcAutoB from "@/assets/services/pages/svc-auto-b.webp";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsFacebook from "@/assets/tools/facebook.svg";
import toolsGanalytics from "@/assets/tools/ganalytics.svg";
import toolsGbp from "@/assets/tools/gbp.svg";
import toolsGemini from "@/assets/tools/gemini.svg";
import toolsGmaps from "@/assets/tools/gmaps.svg";
import toolsGoogle from "@/assets/tools/google.svg";
import toolsGooglesearchconsole from "@/assets/tools/googlesearchconsole.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsPagespeed from "@/assets/tools/pagespeed.svg";
import toolsPerplexity from "@/assets/tools/perplexity.svg";
import toolsSemrush from "@/assets/tools/semrush.svg";
import toolsShopify from "@/assets/tools/shopify.svg";
import toolsWebflow from "@/assets/tools/webflow.svg";
import toolsWordpress from "@/assets/tools/wordpress.svg";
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
            <div className="s6-wf">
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
                <ul>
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
                <ul>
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
                <ul>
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
                <ul>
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
                <ul>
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
            </div>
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
            <div className="s6-ly">
              <article className="ba b3 n-r" style={{ "--d": "0" } as CSSProperties}>
                <div className="nm">
                  <small>Layer 03</small>
                  <h3>Authority And Local</h3>
                  <p>Proof that others trust you, nearby and beyond.</p>
                </div>
                <ul>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <b>Local Presence</b>
                    <span>Google Business Profile and citations, where relevant.</span>
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <b>Consistent Profiles</b>
                    <span>The same facts on your site, profiles and directories.</span>
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <b>Trusted Mentions</b>
                    <span>Links and mentions on sites that Google and AI tools rely on.</span>
                  </li>
                </ul>
                <div className="ch">
                  <small>What It Changes</small>
                  <b>Google and AI tools trust you enough to rank you and name you above competitors.</b>
                  <div className="cw">
                    <small>Checked With</small>
                    <ul>
                      <li>
                        <Image src={toolsGbp} alt="" />
                        Business Profile
                      </li>
                      <li>
                        <Image src={toolsGmaps} alt="" />
                        Google Maps
                      </li>
                    </ul>
                  </div>
                </div>
              </article>
              <article className="ba b2 n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="nm">
                  <small>Layer 02</small>
                  <h3>Content</h3>
                  <p>Pages built around what your buyers search and ask.</p>
                </div>
                <ul>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <b>Keyword And Question Research</b>
                    <span>What buyers type into Google and ask AI tools, mapped to your pages.</span>
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <b>On-Page Optimization</b>
                    <span>Titles, headings, copy and internal links.</span>
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <b>Answer-Ready Content</b>
                    <span>Pages and FAQs that answer real questions plainly, easy to rank and to quote.</span>
                  </li>
                </ul>
                <div className="ch">
                  <small>What It Changes</small>
                  <b>You show up for what buyers search, and AI tools can quote your answers.</b>
                  <div className="cw">
                    <small>Checked With</small>
                    <ul>
                      <li>
                        <Image src={toolsSemrush} alt="" />
                        Semrush
                      </li>
                      <li>
                        <Image src={toolsGanalytics} alt="" />
                        Analytics
                      </li>
                    </ul>
                  </div>
                </div>
              </article>
              <article className="ba b1 n-r" style={{ "--d": "2" } as CSSProperties}>
                <div className="nm">
                  <small>
                    Layer 01<em>Start Here</em>
                  </small>
                  <h3>Technical</h3>
                  <p>A site that search engines and AI tools can read.</p>
                </div>
                <ul>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <b>Technical Audit</b>
                    <span>Speed, indexing, structure and errors, fixed in order.</span>
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <b>Schema And Entities</b>
                    <span>Structured data that tells Google and AI tools who you are, what you do and where.</span>
                  </li>
                </ul>
                <div className="ch">
                  <small>What It Changes</small>
                  <b>Google and AI tools can find, read and understand every page.</b>
                  <div className="cw">
                    <small>Checked With</small>
                    <ul>
                      <li>
                        <Image src={toolsGooglesearchconsole} alt="" />
                        Search Console
                      </li>
                      <li>
                        <Image src={toolsPagespeed} alt="" />
                        PageSpeed Insights
                      </li>
                    </ul>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="n-sec mi sx6" aria-label="How it works">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  How It Works
                </span>
                <h2 className="n-h2">
                  Set Up Once,
                  <br />
                  <span className="n-mu" data-two>
                    Then Better Every Month.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">SEO and AEO are steady work, not a one-time fix. The first two steps set the base. The last two repeat every month.</p>
              </div>
            </div>
            <div className="s6-sc">
              <ol>
                <li className="c1 n-r" style={{ "--d": "0" } as CSSProperties}>
                  <div className="tx">
                    <h3>Audit</h3>
                    <p>We review your site, your rankings and what AI tools say about you today, then give you a priority list.</p>
                    <div className="us">
                      <small>Checked With</small>
                      <span>
                        <i>
                          <Image src={toolsGooglesearchconsole} alt="" />
                        </i>
                        <i>
                          <Image src={toolsSemrush} alt="" />
                        </i>
                        <i>
                          <Image src={toolsOpenai} alt="" />
                        </i>
                        <i>
                          <Image src={toolsClaude} alt="" />
                        </i>
                      </span>
                    </div>
                  </div>
                  <div className="gt">
                    <svg className="" aria-hidden="true">
                      <use href="#i-badge-check" />
                    </svg>
                    <span>
                      <small>You Approve</small>The Priority List
                    </span>
                  </div>
                  <span className="nb">01</span>
                </li>
                <li className="c2 n-r" style={{ "--d": "1" } as CSSProperties}>
                  <div className="tx">
                    <h3>Fix</h3>
                    <p>Technical issues and on-page basics are fixed first, most important first.</p>
                    <div className="us">
                      <small>On Your Current Site</small>
                      <span>
                        <i>
                          <Image src={toolsWordpress} alt="" />
                        </i>
                        <i>
                          <Image src={toolsWebflow} alt="" />
                        </i>
                        <i>
                          <Image src={toolsShopify} alt="" />
                        </i>
                      </span>
                    </div>
                  </div>
                  <div className="gt">
                    <svg className="" aria-hidden="true">
                      <use href="#i-badge-check" />
                    </svg>
                    <span>
                      <small>You Review</small>Every Change Made
                    </span>
                  </div>
                  <span className="nb">02</span>
                </li>
                <li className="c3 n-r" style={{ "--d": "2" } as CSSProperties}>
                  <div className="tx">
                    <h3>Build</h3>
                    <p>New pages, answers, profiles and trusted mentions, added every month.</p>
                    <div className="us">
                      <small>Published To</small>
                      <span>
                        <i>
                          <Image src={toolsGoogle} alt="" />
                        </i>
                        <i>
                          <Image src={toolsGbp} alt="" />
                        </i>
                        <i>
                          <Image src={toolsGmaps} alt="" />
                        </i>
                      </span>
                    </div>
                  </div>
                  <div className="gt">
                    <svg className="" aria-hidden="true">
                      <use href="#i-badge-check" />
                    </svg>
                    <span>
                      <small>You Approve</small>Every New Page
                    </span>
                  </div>
                  <span className="nb">03</span>
                </li>
                <li className="c4 n-r" style={{ "--d": "3" } as CSSProperties}>
                  <div className="tx">
                    <h3>Report</h3>
                    <p>What moved on Google, what AI tools now say and what comes next, in plain English.</p>
                    <div className="us">
                      <small>Data From</small>
                      <span>
                        <i>
                          <Image src={toolsGooglesearchconsole} alt="" />
                        </i>
                        <i>
                          <Image src={toolsGanalytics} alt="" />
                        </i>
                        <i>
                          <Image src={toolsOpenai} alt="" />
                        </i>
                        <i>
                          <Image src={toolsClaude} alt="" />
                        </i>
                      </span>
                    </div>
                  </div>
                  <div className="gt">
                    <svg className="" aria-hidden="true">
                      <use href="#i-badge-check" />
                    </svg>
                    <span>
                      <small>You Receive</small>A Report Every Month
                    </span>
                  </div>
                  <span className="nb">04</span>
                </li>
              </ol>
              <div className="bk">
                <span className="o">
                  <svg className="" aria-hidden="true">
                    <use href="#i-rocket" />
                  </svg>
                  Once, At The Start
                </span>
                <span className="m">
                  <svg className="" aria-hidden="true">
                    <use href="#i-repeat" />
                  </svg>
                  Every Month, Each Report Sets The Next Priorities
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec wh sx6" aria-label="Reporting">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Reporting
                </span>
                <h2 className="n-h2">
                  One Report A Month,
                  <br />
                  <span className="n-mu" data-two>
                    In Plain English.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">Every month you get one short report with the numbers that matter to your business. No jargon and no raw data exports.</p>
              </div>
            </div>
            <div className="s6-rp">
              <article className="tl n-r">
                <small>Measured With</small>
                <h3>Real Data, Not Guesses.</h3>
                <p>Rankings, visits and inquiries come from Google’s own tools and Semrush. AI answers come from asking the same questions every month.</p>
                <ul>
                  <li>
                    <span className="lo">
                      <Image src={toolsGooglesearchconsole} alt="" />
                    </span>
                    <div>
                      <b>Google Search Console</b>
                      <span>What you rank for, page by page.</span>
                    </div>
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsGanalytics} alt="" />
                    </span>
                    <div>
                      <b>Google Analytics</b>
                      <span>Which visits become calls and form inquiries.</span>
                    </div>
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsSemrush} alt="" />
                    </span>
                    <div>
                      <b>Semrush</b>
                      <span>Keyword research and position tracking.</span>
                    </div>
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsGbp} alt="" />
                    </span>
                    <div>
                      <b>Google Business Profile</b>
                      <span>Views, calls and direction requests from your profile.</span>
                    </div>
                  </li>
                  <li>
                    <span className="lo q4">
                      <Image src={toolsOpenai} alt="" />
                      <Image src={toolsClaude} alt="" />
                      <Image src={toolsGemini} alt="" />
                      <Image src={toolsPerplexity} alt="" />
                    </span>
                    <div>
                      <b>AI Answer Checks</b>
                      <span>Your buyers’ questions, asked in ChatGPT, Claude, Gemini and Perplexity.</span>
                    </div>
                  </li>
                </ul>
              </article>
              <div className="qs n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="qh">
                  <span className="ti" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-file-text" />
                    </svg>
                  </span>
                  <div>
                    <small>Your Monthly Report</small>
                    <h3>Six Questions, Answered.</h3>
                  </div>
                </div>
                <ol>
                  <li>
                    <em>01</em>
                    <b>Where Do We Rank?</b>
                    <span>Positions for the searches that matter to you, and how they moved.</span>
                  </li>
                  <li>
                    <em>02</em>
                    <b>Are More People Finding Us?</b>
                    <span>Visits from Google search, and views of your profile on Maps.</span>
                  </li>
                  <li>
                    <em>03</em>
                    <b>Did It Bring Inquiries?</b>
                    <span>Calls and form inquiries that came from search.</span>
                  </li>
                  <li>
                    <em>04</em>
                    <b>Do AI Tools Name Us?</b>
                    <span>What ChatGPT, Claude, Gemini and Perplexity say when buyers ask.</span>
                  </li>
                  <li>
                    <em>05</em>
                    <b>What Did You Do This Month?</b>
                    <span>Every fix, new page and mention, listed.</span>
                  </li>
                  <li>
                    <em>06</em>
                    <b>What Comes Next?</b>
                    <span>Next month’s priorities, for you to approve.</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec mi sx6" aria-label="Straight answers">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Straight Answers
                </span>
                <h2 className="n-h2">
                  What We Promise,
                  <br />
                  <span className="n-mu" data-two>
                    And What Nobody Can.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">SEO and AI search attract big promises. Here is what you can hold us to, and what no honest agency should guarantee.</p>
              </div>
            </div>
            <div className="s6-pm">
              <article className="ys n-r">
                <svg className="sl" viewBox="0 0 132 132" aria-hidden="true">
                  <defs>
                    <path id="s6-sc" d="M66,66 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0" />
                  </defs>
                  <circle cx="66" cy="66" r="63" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  <circle cx="66" cy="66" r="35" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  <text fontSize="9.6" fontWeight="600" fill="currentColor">
                    <textPath href="#s6-sc" textLength="296" lengthAdjust="spacing">
                      NAXIFIED · OUR PROMISE · IN WRITING ·
                    </textPath>
                  </text>
                  <path d="M53 66.5l9 9 18-19" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="hh">
                  <small>You Can Hold Us To</small>
                  <h3>What We Promise.</h3>
                </div>
                <ul>
                  <li>
                    <i aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                    </i>
                    <b>A clear priority list before any work starts.</b>
                  </li>
                  <li>
                    <i aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                    </i>
                    <b>Every change listed in your monthly report.</b>
                  </li>
                  <li>
                    <i aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                    </i>
                    <b>Content written in your voice and approved by you before it goes live.</b>
                  </li>
                  <li>
                    <i aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                    </i>
                    <b>Only methods that follow Google’s guidelines.</b>
                  </li>
                  <li>
                    <i aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                    </i>
                    <b>Your website, profiles and data stay in your name.</b>
                  </li>
                  <li>
                    <i aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-check" />
                      </svg>
                    </i>
                    <b>The same AI questions checked every month, so changes are easy to see.</b>
                  </li>
                </ul>
              </article>
              <article className="no n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="hh">
                  <small>Nobody Honest Can Promise</small>
                  <h3>What We Will Not Promise.</h3>
                </div>
                <ul>
                  <li>
                    <i aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-x" />
                      </svg>
                    </i>
                    <div>
                      <b>
                        <s>First place on Google.</s>
                      </b>
                      <span>Google decides the order, not any agency.</span>
                    </div>
                  </li>
                  <li>
                    <i aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-x" />
                      </svg>
                    </i>
                    <div>
                      <b>
                        <s>Results in the first week.</s>
                      </b>
                      <span>Technical fixes can show within weeks. Content and authority take months.</span>
                    </div>
                  </li>
                  <li>
                    <i aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-x" />
                      </svg>
                    </i>
                    <div>
                      <b>
                        <s>A set number of new customers.</s>
                      </b>
                      <span>Rankings bring visits. Your offer and your follow-up turn them into customers.</span>
                    </div>
                  </li>
                  <li>
                    <i aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-x" />
                      </svg>
                    </i>
                    <div>
                      <b>
                        <s>A guaranteed mention in AI answers.</s>
                      </b>
                      <span>AI tools decide what they say. We make your facts clear and track what changes.</span>
                    </div>
                  </li>
                  <li>
                    <i aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-x" />
                      </svg>
                    </i>
                    <div>
                      <b>
                        <s>Rankings that never change.</s>
                      </b>
                      <span>Competitors publish and Google updates. That is why the work is monthly.</span>
                    </div>
                  </li>
                </ul>
              </article>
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
                <span className="n-mu">SEO.</span>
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
                    How long does SEO take to work?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:0">
                  <div className="qa">Technical fixes can show results within weeks. Content and authority usually take a few months to build momentum.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:1">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:1" aria-expanded="false" data-te="sq:1">
                    How much does SEO cost?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:1" data-off="">
                  <div className="qa">
                    It depends on how competitive your market is, how many pages you need and whether you need local, nationwide or both. After the first call
                    you get one monthly price, so you know the full cost before work starts.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:2">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:2" aria-expanded="false" data-te="sq:2">
                    Is SEO a one-time job or ongoing?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:2" data-off="">
                  <div className="qa">
                    Both. The audit and technical fixes happen once, at the start. Content and authority are built month by month, because competitors keep
                    publishing and Google keeps updating.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:3">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:3" aria-expanded="false" data-te="sq:3">
                    Do you do local SEO or nationwide SEO?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:3" data-off="">
                  <div className="qa">
                    Both. Local SEO focuses on Google Maps and your Business Profile. Nationwide SEO focuses on pages that rank across the country. Many
                    businesses need some of each.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:4">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:4" aria-expanded="false" data-te="sq:4">
                    Do you write the content?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:4" data-off="">
                  <div className="qa">Yes. We write pages and articles in your voice, and you approve everything before it goes live.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:5">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:5" aria-expanded="false" data-te="sq:5">
                    Can you work on our current website?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:5" data-off="">
                  <div className="qa">Yes. We work on WordPress, Webflow and Shopify sites, and most fixes happen inside the site you already have.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:6">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:6" aria-expanded="false" data-te="sq:6">
                    Can you fix rankings lost after a redesign?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:6" data-off="">
                  <div className="qa">Often, yes. We map old URLs, restore redirects and recover pages that should still rank.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:7">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:7" aria-expanded="false" data-te="sq:7">
                    Does SEO help with AI search too?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:7" data-off="">
                  <div className="qa">
                    Partly, since AI tools also read search results. To be named in ChatGPT, Gemini and Perplexity answers, pair SEO with our AI Search service.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:8">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:8" aria-expanded="false" data-te="sq:8">
                    What do you need from us to start?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:8" data-off="">
                  <div className="qa">
                    Access to your website, Google Search Console and Google Business Profile, plus a short call about your services and the areas you serve.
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
                <p className="n-lead">SEO pairs especially well with Answer Engine Optimization, so you show up on Google and in AI answers.</p>
              </div>
            </div>
            <ScrollPile list=".n-rel" item=".n-rl" anchor="last" peek={{ x: 44, y: 34 }} />
            <div className="n-rel">
              <Link className="n-c n-rl" href={ROUTES.service.aeo}>
                <span className="n-fr">
                  <Image src={svcSvcAeoB} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab mi">
                    <span className="n-ic sm" aria-hidden="true">
                      <svg className="" aria-hidden="true">
                        <use href="#i-message-circle" />
                      </svg>
                    </span>
                    <span>Growth</span>
                  </span>
                </span>
                <span className="tx">
                  <span>
                    <h3>Answer Engine Optimization</h3>
                    <p>Named when people ask ChatGPT or Google AI.</p>
                  </span>
                  <span className="n-go" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-up-right" />
                    </svg>
                  </span>
                </span>
              </Link>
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
