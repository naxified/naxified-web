import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { ScrollPile } from "@/components/shared/ScrollPile/ScrollPile";
import { HeroLight } from "@/components/shared/PageHero/HeroLight";
import { AutoLeaks } from "./Leaks/AutoLeaks";
import { SITE } from "@/content/site";
import { AutoJourney } from "./Journey/AutoJourney";
import { AssistantPersonInCharge, AutoAssistant } from "./Assistant/AutoAssistant";
import { AutoInside } from "./Inside/AutoInside";
import { AutoWorkflows } from "./Workflows/AutoWorkflows";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import reviewersDwaynedwilliams from "@/assets/home/reviewers/dwaynedwilliams.webp";
import reviewersRcsmit09 from "@/assets/home/reviewers/rcsmit09.webp";
import svcSceneAgg from "@/assets/services/pages/scene-agg.webp";
import svcSceneEmpowered from "@/assets/services/pages/scene-empowered.webp";
import svcSvcSeoB from "@/assets/services/pages/svc-seo-b.webp";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsFacebook from "@/assets/tools/facebook.svg";
import toolsGemini from "@/assets/tools/gemini.svg";
import toolsGoogle from "@/assets/tools/google.svg";
import toolsHubspot from "@/assets/tools/hubspot.svg";
import toolsMake from "@/assets/tools/make.svg";
import toolsN8n from "@/assets/tools/n8n.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import toolsZapier from "@/assets/tools/zapier.svg";

// The "AI Automation" service page's sections, from its artboard on the design canvas (converted from the design's
// markup; the questions carry data-t* attributes that ServiceToggles drives).
export function AutomationSections() {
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
              <b aria-current="page">AI Automation</b>
            </nav>
            <span className="s-tag">
              <i />
              Customer Journey Automation
            </span>
            <h1 className="n-h1" id="h1">
              AI Automation
              <br />
              <span className="n-mu">Every Lead, Every Step.</span>
            </h1>
            <div className="rw">
              <p className="n-lead">
                We automate your customer journey, from the first inquiry to the repeat booking. An AI assistant trained on your business answers, books and
                follows up, day and night.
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
        <section className="n-sec wh sx7" aria-label="Where leads slip away">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Where Leads Slip Away
                </span>
                <h2 className="n-h2">
                  Most Leads Are Not Lost,
                  <br />
                  <span className="n-mu" data-two>
                    They Are Left Waiting.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  A missed call, a form nobody answered, a quote nobody chased. Each one is a moment when a buyer moves on to the next business. Automation
                  covers every one of them.
                </p>
              </div>
            </div>
            <AutoLeaks />
          </div>
        </section>
        <section className="n-sec mi sx7" aria-label="The customer journey">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  The Customer Journey
                </span>
                <h2 className="n-h2">
                  One Journey,
                  <br />
                  <span className="n-mu" data-two>
                    Automated From End To End.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  This is how a lead moves through an automated journey, from the first message to the repeat booking. Under each stage are the workflows that
                  run it.
                </p>
              </div>
            </div>
            <AutoJourney />
            <p className="a7-ky n-r">
              <i>AI</i>
              <span>
                Dark cards are AI steps. Your AI assistant works from the business brain and rules you approve, and every other step runs on fixed workflows.
              </span>
            </p>
          </div>
        </section>
        <section className="n-sec wh sx7" aria-label="Your AI assistant">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Your AI Assistant
                </span>
                <h2 className="n-h2">
                  Trained On Your Business,
                  <br />
                  <span className="n-mu" data-two>
                    Ready Day And Night.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  When we set up, we build a brain for your business. Your AI assistant uses it to chat with leads like one of your team, from the first
                  question to the booked appointment.
                </p>
              </div>
            </div>
            <AutoAssistant />
            <AssistantPersonInCharge />
          </div>
        </section>
        <AutoWorkflows />
        <section className="n-sec wh sx7" aria-label="Inside a workflow">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Inside A Workflow
                </span>
                <h2 className="n-h2">
                  Simple Rules,
                  <br />
                  <span className="n-mu" data-two>
                    Running Day And Night.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Every workflow above is built from four parts. Here they are, with one real example: what happens when a new lead does not reply.
                </p>
              </div>
            </div>
            <AutoInside />
          </div>
        </section>
        <section className="n-sec mi sx7" aria-label="How it works">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  How It Works
                </span>
                <h2 className="n-h2">
                  Mapped, Built And Tested,
                  <br />
                  <span className="n-mu" data-two>
                    Before Anything Goes Live.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  You approve the plan, the business brain and the wording of every message before a customer sees anything. After launch, we keep watching
                  every workflow.
                </p>
              </div>
            </div>
            <div className="a7-hw n-r">
              <ol>
                <li className="">
                  <em>01</em>
                  <h3>Map</h3>
                  <p>We trace how leads reach you today and where they slip away.</p>
                  <div className="yg">
                    <small>You Get</small>
                    <b>A journey map</b>
                  </div>
                </li>
                <li className="">
                  <em>02</em>
                  <h3>Teach And Write</h3>
                  <p>We build your business brain and write every text and email in your voice.</p>
                  <div className="yg">
                    <small>You Get</small>
                    <b>Your brain and messages</b>
                  </div>
                </li>
                <li className="">
                  <em>03</em>
                  <h3>Build And Test</h3>
                  <p>We connect your tools and run test leads through every path.</p>
                  <div className="yg">
                    <small>You Get</small>
                    <b>A working system to try</b>
                  </div>
                </li>
                <li className="lv">
                  <em>04</em>
                  <h3>Launch And Watch</h3>
                  <p>We go live, watch the first weeks and adjust. Alerts tell us if a step fails.</p>
                  <div className="yg">
                    <small>You Get</small>
                    <b>Documentation and training</b>
                  </div>
                </li>
              </ol>
              <div className="tk">
                <i aria-hidden="true" />
                <span className="sd" aria-hidden="true" />
                <span className="gt g1">
                  <svg className="" aria-hidden="true">
                    <use href="#i-shield-check" />
                  </svg>
                  You Approve The Map
                </span>
                <span className="gt g2">
                  <svg className="" aria-hidden="true">
                    <use href="#i-shield-check" />
                  </svg>
                  You Approve The Brain And Wording
                </span>
                <span className="gt g3">
                  <svg className="" aria-hidden="true">
                    <use href="#i-shield-check" />
                  </svg>
                  You Test It Yourself
                </span>
                <span className="fl">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                    <line x1="4" x2="4" y1="22" y2="15" />
                  </svg>
                  Live
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec wh sx7" aria-label="Tools we connect">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Tools We Connect
                </span>
                <h2 className="n-h2">
                  Built On Tools You Trust,
                  <br />
                  <span className="n-mu" data-two>
                    Connected To The Ones You Use.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">We build on proven automation platforms and connect the apps you already run, so you keep the tools your team knows.</p>
              </div>
            </div>
            <div className="a7-tg">
              <article className="n-r" style={{ "--d": "0" } as CSSProperties}>
                <small>Automation Platforms</small>
                <ul>
                  <li>
                    <span className="lo">
                      <Image src={toolsN8n} alt="" />
                    </span>
                    n8n
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsMake} alt="" />
                    </span>
                    Make
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsZapier} alt="" />
                    </span>
                    Zapier
                  </li>
                </ul>
                <p>We pick one based on your tools and who will run it.</p>
              </article>
              <article className="n-r" style={{ "--d": "1" } as CSSProperties}>
                <small>CRM And Calendars</small>
                <ul>
                  <li>
                    <span className="lo">
                      <Image src={toolsHubspot} alt="" />
                    </span>
                    HubSpot
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsGoogle} alt="" />
                    </span>
                    Google Workspace
                  </li>
                  <li>
                    <span className="lo">
                      <svg className="" aria-hidden="true">
                        <use href="#i-database" />
                      </svg>
                    </span>
                    Your Current CRM
                  </li>
                </ul>
                <p>We start with the CRM you have, and suggest a change only when it helps.</p>
              </article>
              <article className="n-r" style={{ "--d": "2" } as CSSProperties}>
                <small>Messages</small>
                <ul>
                  <li>
                    <span className="lo">
                      <svg className="" aria-hidden="true">
                        <use href="#i-message-circle" />
                      </svg>
                    </span>
                    Text Messages
                  </li>
                  <li>
                    <span className="lo">
                      <svg className="" aria-hidden="true">
                        <use href="#i-mail" />
                      </svg>
                    </span>
                    Email
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsWhatsapp} alt="" />
                    </span>
                    WhatsApp
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsFacebook} alt="" />
                    </span>
                    Facebook And Instagram
                  </li>
                </ul>
                <p>Your assistant and your team answer on the same channels.</p>
              </article>
              <article className="n-r" style={{ "--d": "3" } as CSSProperties}>
                <small>AI Models</small>
                <ul>
                  <li>
                    <span className="lo">
                      <Image src={toolsClaude} alt="" />
                    </span>
                    Claude
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsOpenai} alt="" />
                    </span>
                    ChatGPT
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsGemini} alt="" />
                    </span>
                    Gemini
                  </li>
                </ul>
                <p>The engine behind your assistant, working from your business brain.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="n-sec mi" aria-label="Client reviews">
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
              <figure className="n-c wh n-q n-r">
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
              <figure className="n-c wh n-q n-r">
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
        <section className="n-sec wh" aria-label="Frequently asked questions">
          <div className="n-w n-faq">
            <div className="lf n-r">
              <span className="s-tag">
                <i />
                FAQ
              </span>
              <h2 className="n-h2">
                Questions About
                <br />
                <span className="n-mu">AI Automation.</span>
              </h2>
              <div className="n-c mt">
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
                    What is customer journey automation?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:0">
                  <div className="qa">
                    It means the steps between a first inquiry and a repeat customer run on their own: replies, follow-ups, bookings, reminders, review requests
                    and check-ins. Your team steps in for the conversations that need a person.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:1">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:1" aria-expanded="false" data-te="sq:1">
                    Will AI send messages without our approval?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:1" data-off="">
                  <div className="qa">
                    No. Automated texts and emails use templates you write or approve. Your AI assistant answers only from the business brain and rules you
                    approve, and hands anything else to your team.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:2">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:2" aria-expanded="false" data-te="sq:2">
                    Can AI answer our chats and messages?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:2" data-off="">
                  <div className="qa">
                    Yes. Your AI assistant answers on your website chat, Facebook, Instagram and WhatsApp. It answers questions, collects details, offers your
                    services and books appointments, using the brain we build for your business. Anything outside its rules goes to your team.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:3">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:3" aria-expanded="false" data-te="sq:3">
                    What is the business brain?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:3" data-off="">
                  <div className="qa">
                    It is everything your assistant knows about your business: your services, prices, hours, service areas, booking rules, common questions and
                    tone of voice. We build it when we set up, you check it before launch, and it can be updated whenever your business changes.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:4">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:4" aria-expanded="false" data-te="sq:4">
                    Will our messages sound robotic?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:4" data-off="">
                  <div className="qa">No. We write every message in your voice, and you approve the wording before anything goes live.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:5">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:5" aria-expanded="false" data-te="sq:5">
                    Which tools do you work with?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:5" data-off="">
                  <div className="qa">
                    Common ones include n8n, Make, Zapier, GoHighLevel, HubSpot, Google Workspace, WhatsApp and Claude or ChatGPT for drafting.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:6">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:6" aria-expanded="false" data-te="sq:6">
                    Do we need a new CRM?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:6" data-off="">
                  <div className="qa">Not necessarily. We start with the tools you already use and only suggest changes when they help.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:7">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:7" aria-expanded="false" data-te="sq:7">
                    Can you automate only part of the journey?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:7" data-off="">
                  <div className="qa">
                    Yes. Many businesses start with one or two workflows, such as missed-call text back and appointment reminders, and add more later.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:8">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:8" aria-expanded="false" data-te="sq:8">
                    What happens if something breaks?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:8" data-off="">
                  <div className="qa">We document every workflow, set up alerts and stay available to fix issues.</div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:9">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:9" aria-expanded="false" data-te="sq:9">
                    How is the price set?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:9" data-off="">
                  <div className="qa">
                    One fixed price, agreed after we map your workflow. It depends on how many tools connect and how many paths need building. You see the full
                    price before any work starts.
                  </div>
                </div>
              </div>
              <div className="n-fq" data-tc="sq:10">
                <h3 style={{ margin: "0" }}>
                  <button type="button" data-tt="sq:10" aria-expanded="false" data-te="sq:10">
                    Do you train our team?
                    <span className="pm">
                      <svg className="" aria-hidden="true">
                        <use href="#i-plus" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div className="sv-if" data-to="sq:10" data-off="">
                  <div className="qa">Yes. You get documentation for every workflow and a walkthrough, so your team knows what runs and how to step in.</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="n-sec mi" aria-label="Related services">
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
                <p className="n-lead">AI Automation pairs especially well with Website Development, so every form, call and booking feeds one journey.</p>
              </div>
            </div>
            <ScrollPile list=".n-rel" item=".n-rl" anchor="last" peek={{ x: 44, y: 34 }} />
            <div className="n-rel">
              <Link className="n-c n-rl" href={ROUTES.service.development}>
                <span className="n-fr">
                  <Image src={svcSceneEmpowered} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab">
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
              <Link className="n-c n-rl" href={ROUTES.service.seo}>
                <span className="n-fr">
                  <Image src={svcSvcSeoB} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab">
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
              <Link className="n-c n-rl" href={ROUTES.service.uiUx}>
                <span className="n-fr">
                  <Image src={svcSceneAgg} sizes="(max-width: 1023px) 100vw, 720px" alt="" />
                  <span className="n-tab">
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
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
