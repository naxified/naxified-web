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
import reviewersDwaynedwilliams from "@/assets/home/reviewers/dwaynedwilliams.webp";
import reviewersRcsmit09 from "@/assets/home/reviewers/rcsmit09.webp";
import svcSceneAgg from "@/assets/services/pages/scene-agg.webp";
import svcSceneEmpowered from "@/assets/services/pages/scene-empowered.webp";
import svcSvcSeoB from "@/assets/services/pages/svc-seo-b.webp";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsFacebook from "@/assets/tools/facebook.svg";
import toolsGbp from "@/assets/tools/gbp.svg";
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
            <div className="a7-lk n-r">
              <div className="hr">
                <span />
                <small className="wo">
                  <svg className="" aria-hidden="true">
                    <use href="#i-x" />
                  </svg>
                  Without Automation
                </small>
                <small className="wi">
                  <svg className="" aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                  With Automation
                </small>
              </div>
              <div className="rw" style={{ "--r": "2" } as CSSProperties}>
                <div className="mo">
                  <span className="ti">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m16 2 6 6" />
                      <path d="m22 2-6 6" />
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                  </span>
                  <b>A Missed Call</b>
                </div>
                <p className="wo">The call goes to voicemail after hours, and the caller tries the next business.</p>
                <p className="wi">
                  <span className="to" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-right" />
                    </svg>
                  </span>
                  They get a text back right away, with a link to book.
                </p>
              </div>
              <div className="rw" style={{ "--r": "3" } as CSSProperties}>
                <div className="mo">
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-inbox" />
                    </svg>
                  </span>
                  <b>A New Form</b>
                </div>
                <p className="wo">The inquiry waits in the inbox until someone has time.</p>
                <p className="wi">
                  <span className="to" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-right" />
                    </svg>
                  </span>
                  An instant reply, and the lead saved to your CRM.
                </p>
              </div>
              <div className="rw" style={{ "--r": "4" } as CSSProperties}>
                <div className="mo">
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-file-text" />
                    </svg>
                  </span>
                  <b>A Sent Quote</b>
                </div>
                <p className="wo">The quote goes out, and nobody follows up.</p>
                <p className="wi">
                  <span className="to" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-right" />
                    </svg>
                  </span>
                  Polite follow-ups by text and email until they answer.
                </p>
              </div>
              <div className="rw" style={{ "--r": "5" } as CSSProperties}>
                <div className="mo">
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-calendar-check" />
                    </svg>
                  </span>
                  <b>A Booked Call</b>
                </div>
                <p className="wo">The call is forgotten, and they never show up.</p>
                <p className="wi">
                  <span className="to" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-right" />
                    </svg>
                  </span>
                  Reminders before the call, and a link to rebook if they miss it.
                </p>
              </div>
              <div className="rw" style={{ "--r": "6" } as CSSProperties}>
                <div className="mo">
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-star" />
                    </svg>
                  </span>
                  <b>A Finished Job</b>
                </div>
                <p className="wo">A happy customer is never asked for a review.</p>
                <p className="wi">
                  <span className="to" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-right" />
                    </svg>
                  </span>
                  A review request goes out after every job.
                </p>
              </div>
              <div className="rw" style={{ "--r": "7" } as CSSProperties}>
                <div className="mo">
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-repeat" />
                    </svg>
                  </span>
                  <b>Months Later</b>
                </div>
                <p className="wo">Past customers never hear from you again.</p>
                <p className="wi">
                  <span className="to" aria-hidden="true">
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-right" />
                    </svg>
                  </span>
                  Check-ins and offers that bring them back.
                </p>
              </div>
            </div>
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
            <div className="a7-jr n-r">
              <div className="sr">
                <small>Leads Come From</small>
                <ul>
                  <li>
                    <span className="lo">
                      <svg className="" aria-hidden="true">
                        <use href="#i-globe" />
                      </svg>
                    </span>
                    Website Forms
                  </li>
                  <li>
                    <span className="lo">
                      <svg className="" aria-hidden="true">
                        <use href="#i-phone" />
                      </svg>
                    </span>
                    Phone Calls
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsGbp} alt="" />
                    </span>
                    Google Business Profile
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsFacebook} alt="" />
                    </span>
                    Facebook And Instagram
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsWhatsapp} alt="" />
                    </span>
                    WhatsApp
                  </li>
                  <li>
                    <span className="lo">
                      <svg className="" aria-hidden="true">
                        <use href="#i-users" />
                      </svg>
                    </span>
                    Referrals
                  </li>
                </ul>
              </div>
              <ol className="st">
                <li className="">
                  <span className="nd">
                    <em>01</em>
                  </span>
                  <h3>Capture</h3>
                  <p className="gl">No lead gets lost.</p>
                  <p className="wh">
                    <small>Starts When</small>A form, call, chat or message comes in.
                  </p>
                  <small className="wl">Workflows</small>
                  <ul>
                    <li>
                      <svg className="" aria-hidden="true">
                        <use href="#i-zap" />
                      </svg>
                      <span>Speed To Lead</span>
                    </li>
                  </ul>
                </li>
                <li className="">
                  <span className="nd">
                    <em>02</em>
                  </span>
                  <h3>Reply</h3>
                  <p className="gl">Every lead hears back fast.</p>
                  <p className="wh">
                    <small>Starts When</small>Right after they reach out.
                  </p>
                  <small className="wl">Workflows</small>
                  <ul>
                    <li>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m16 2 6 6" />
                        <path d="m22 2-6 6" />
                        <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                      </svg>
                      <span>Missed-Call Text Back</span>
                    </li>
                    <li className="ai">
                      <svg className="" aria-hidden="true">
                        <use href="#i-bot" />
                      </svg>
                      <span>AI Assistant</span>
                    </li>
                  </ul>
                </li>
                <li className="">
                  <span className="nd">
                    <em>03</em>
                  </span>
                  <h3>Follow Up</h3>
                  <p className="gl">Interest does not go cold.</p>
                  <p className="wh">
                    <small>Starts When</small>They have not booked yet.
                  </p>
                  <small className="wl">Workflows</small>
                  <ul>
                    <li>
                      <svg className="" aria-hidden="true">
                        <use href="#i-message-circle" />
                      </svg>
                      <span>Lead Nurture</span>
                    </li>
                  </ul>
                </li>
                <li className="">
                  <span className="nd">
                    <em>04</em>
                  </span>
                  <h3>Book</h3>
                  <p className="gl">Calls happen, and people show up.</p>
                  <p className="wh">
                    <small>Starts When</small>They are ready to talk.
                  </p>
                  <small className="wl">Workflows</small>
                  <ul>
                    <li>
                      <svg className="" aria-hidden="true">
                        <use href="#i-calendar-check" />
                      </svg>
                      <span>Reminders And Rebooking</span>
                    </li>
                  </ul>
                </li>
                <li className="">
                  <span className="nd">
                    <em>05</em>
                  </span>
                  <h3>Close</h3>
                  <p className="gl">Quotes get answered and invoices paid.</p>
                  <p className="wh">
                    <small>Starts When</small>A quote or invoice goes out.
                  </p>
                  <small className="wl">Workflows</small>
                  <ul>
                    <li>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                        <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
                        <path d="M12 17.5v-11" />
                      </svg>
                      <span>Quotes And Invoices</span>
                    </li>
                  </ul>
                </li>
                <li className="ls">
                  <span className="nd">
                    <em>06</em>
                  </span>
                  <h3>Review And Return</h3>
                  <p className="gl">Happy customers come back.</p>
                  <p className="wh">
                    <small>Starts When</small>The job is done.
                  </p>
                  <small className="wl">Workflows</small>
                  <ul>
                    <li>
                      <svg className="" aria-hidden="true">
                        <use href="#i-star" />
                      </svg>
                      <span>Review Requests</span>
                    </li>
                    <li>
                      <svg className="" aria-hidden="true">
                        <use href="#i-repeat" />
                      </svg>
                      <span>Win-Back Campaigns</span>
                    </li>
                  </ul>
                </li>
              </ol>
              <div className="lp">
                <span className="ar">
                  <svg className="" aria-hidden="true">
                    <use href="#i-arrow-left" />
                  </svg>
                </span>
                <b>Repeat customers start the journey again</b>
                <span className="ln" aria-hidden="true" />
              </div>
            </div>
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
            <div className="a7-ai">
              <article className="bn n-r">
                <div className="hh">
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-bot" />
                    </svg>
                  </span>
                  <div>
                    <small>Built When We Set Up</small>
                    <h3>Your Business Brain</h3>
                  </div>
                </div>
                <p className="ds">Everything your assistant knows about your business. We build it with you, and you check it before launch.</p>
                <small className="lb">What We Teach It</small>
                <ul className="kn">
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Services and prices
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Hours and service areas
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Common questions
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Booking rules
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Your tone of voice
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    When to hand over
                  </li>
                </ul>
                <small className="lb">What It Does With It</small>
                <ul className="do">
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Answers Questions
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Asks A Question
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Checks Your Calendar
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Collects Details
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Books The Appointment
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Sets A Reminder
                  </li>
                  <li>
                    <svg className="" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    Offers A Service
                  </li>
                </ul>
                <small className="lb">Where It Talks To Customers</small>
                <ul className="cl">
                  <li>
                    <span className="lo">
                      <svg className="" aria-hidden="true">
                        <use href="#i-globe" />
                      </svg>
                    </span>
                    Website Chat
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsFacebook} alt="" />
                    </span>
                    Facebook
                  </li>
                  <li>
                    <span className="lo">
                      <svg className="ig" aria-hidden="true">
                        <use href="#si-instagram" />
                      </svg>
                    </span>
                    Instagram
                  </li>
                  <li>
                    <span className="lo">
                      <Image src={toolsWhatsapp} alt="" />
                    </span>
                    WhatsApp
                  </li>
                  <li>
                    <span className="lo">
                      <svg className="" aria-hidden="true">
                        <use href="#i-message-circle" />
                      </svg>
                    </span>
                    Text Messages
                  </li>
                </ul>
              </article>
              <div className="cv n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="ct">
                  <span className="lo">
                    <Image src={toolsWhatsapp} alt="" />
                  </span>
                  <div>
                    <b>Your Business</b>
                    <span>
                      <i />
                      AI Assistant, Online
                    </span>
                  </div>
                  <small>Example Conversation</small>
                </div>
                <ol>
                  <li className="c">
                    <span className="tm">9:42 PM</span>
                    <p>Hi, do you do deep cleaning for a three-bedroom house?</p>
                  </li>
                  <li className="a">
                    <p>Yes, we do. A deep clean covers every room, the kitchen and the bathrooms. Which area are you in?</p>
                    <span className="tg">
                      <em>
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                        Answers Questions
                      </em>
                      <em>
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                        Asks A Question
                      </em>
                    </span>
                  </li>
                  <li className="c">
                    <p>Brooklyn. Could you come this Saturday?</p>
                  </li>
                  <li className="a">
                    <p>We cover Brooklyn. Saturday has 10 AM or 2 PM open. Which suits you? I will also need your address.</p>
                    <span className="tg">
                      <em>
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                        Checks Your Calendar
                      </em>
                      <em>
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                        Collects Details
                      </em>
                    </span>
                  </li>
                  <li className="c">
                    <p>2 PM, please. 24 Oak Street.</p>
                  </li>
                  <li className="a">
                    <p>You are booked for Saturday at 2 PM. I will send a reminder the day before. Would you like inside-oven cleaning added to the visit?</p>
                    <span className="tg">
                      <em>
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                        Books The Appointment
                      </em>
                      <em>
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                        Sets A Reminder
                      </em>
                      <em>
                        <svg className="" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                        Offers A Service
                      </em>
                    </span>
                  </li>
                </ol>
                <p className="sv">
                  <svg className="" aria-hidden="true">
                    <use href="#i-calendar-check" />
                  </svg>
                  Booking saved to your calendar and CRM
                </p>
                <p className="nt">An example for a cleaning business. Your assistant uses your own services, areas and calendar.</p>
              </div>
            </div>
            <div className="a7-pc n-r">
              <div className="hh">
                <small>AI With A Person In Charge</small>
                <h3>
                  AI Does The Busywork.
                  <br />
                  Your Team Makes The Calls.
                </h3>
              </div>
              <ul>
                <li>
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-shield-check" />
                    </svg>
                  </span>
                  <b>You Check The Brain</b>
                  <span>You see what your assistant knows, and approve it, before it talks to a single customer.</span>
                </li>
                <li>
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-users" />
                    </svg>
                  </span>
                  <b>Your Team Can Take Over</b>
                  <span>Any chat can be handed to a person, and the assistant hands over when a question is outside its rules.</span>
                </li>
                <li>
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-scan-search" />
                    </svg>
                  </span>
                  <b>Every Chat Is Logged</b>
                  <span>Conversations, bookings and reminders are saved where you can check them.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="n-sec mi sx7" aria-label="Workflows we build">
          <div className="n-w">
            <div className="n-hd n-r">
              <div>
                <span className="s-tag">
                  <i />
                  Workflows We Build
                </span>
                <h2 className="n-h2">
                  Eight Workflows,
                  <br />
                  <span className="n-mu" data-two>
                    That Do The Chasing For You.
                  </span>
                </h2>
              </div>
              <div className="rt">
                <p className="n-lead">
                  Each stage of the journey runs on one or two of these. Every one is set up with your wording, your calendar and your tools.
                </p>
              </div>
            </div>
            <div className="a7-wk">
              <article className="n-r" style={{ "--d": "0" } as CSSProperties}>
                <div className="tp">
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-zap" />
                    </svg>
                  </span>
                  <small>
                    <b>01</b>Capture
                  </small>
                </div>
                <h3>Speed To Lead</h3>
                <dl>
                  <dt>When</dt>
                  <dd>A form, ad or chat lead comes in.</dd>
                  <dt>
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-down" />
                    </svg>
                    Then
                  </dt>
                  <dd>The lead is saved and tagged in your CRM, gets an instant reply, and your team is alerted.</dd>
                </dl>
              </article>
              <article className="n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="tp">
                  <span className="ti">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m16 2 6 6" />
                      <path d="m22 2-6 6" />
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                  </span>
                  <small>
                    <b>02</b>Reply
                  </small>
                </div>
                <h3>Missed-Call Text Back</h3>
                <dl>
                  <dt>When</dt>
                  <dd>A call goes unanswered.</dd>
                  <dt>
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-down" />
                    </svg>
                    Then
                  </dt>
                  <dd>The caller gets a text right away, with a link to book.</dd>
                </dl>
              </article>
              <article className="ai n-r" style={{ "--d": "2" } as CSSProperties}>
                <div className="tp">
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-bot" />
                    </svg>
                  </span>
                  <small>
                    <b>02</b>Reply
                  </small>
                </div>
                <h3>AI Assistant</h3>
                <dl>
                  <dt>When</dt>
                  <dd>Someone messages your website chat, Facebook, Instagram or WhatsApp.</dd>
                  <dt>
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-down" />
                    </svg>
                    Then
                  </dt>
                  <dd>
                    It answers from your business brain, asks questions, offers the right service and books the appointment. Your team can take over at any
                    point.
                  </dd>
                </dl>
              </article>
              <article className="n-r" style={{ "--d": "3" } as CSSProperties}>
                <div className="tp">
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-message-circle" />
                    </svg>
                  </span>
                  <small>
                    <b>03</b>Follow Up
                  </small>
                </div>
                <h3>Lead Nurture</h3>
                <dl>
                  <dt>When</dt>
                  <dd>A lead has not booked yet.</dd>
                  <dt>
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-down" />
                    </svg>
                    Then
                  </dt>
                  <dd>Helpful follow-ups by text and email, stopped the moment they reply.</dd>
                </dl>
              </article>
              <article className="n-r" style={{ "--d": "0" } as CSSProperties}>
                <div className="tp">
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-calendar-check" />
                    </svg>
                  </span>
                  <small>
                    <b>04</b>Book
                  </small>
                </div>
                <h3>Reminders And Rebooking</h3>
                <dl>
                  <dt>When</dt>
                  <dd>A call or visit is booked.</dd>
                  <dt>
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-down" />
                    </svg>
                    Then
                  </dt>
                  <dd>Reminders before it starts, and a rebooking link if they miss it.</dd>
                </dl>
              </article>
              <article className="n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="tp">
                  <span className="ti">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                      <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
                      <path d="M12 17.5v-11" />
                    </svg>
                  </span>
                  <small>
                    <b>05</b>Close
                  </small>
                </div>
                <h3>Quotes And Invoices</h3>
                <dl>
                  <dt>When</dt>
                  <dd>A quote or invoice goes quiet.</dd>
                  <dt>
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-down" />
                    </svg>
                    Then
                  </dt>
                  <dd>Reminders until the quote is answered or the invoice is paid, and your pipeline updates itself.</dd>
                </dl>
              </article>
              <article className="n-r" style={{ "--d": "2" } as CSSProperties}>
                <div className="tp">
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-star" />
                    </svg>
                  </span>
                  <small>
                    <b>06</b>Review
                  </small>
                </div>
                <h3>Review Requests</h3>
                <dl>
                  <dt>When</dt>
                  <dd>A job is marked done.</dd>
                  <dt>
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-down" />
                    </svg>
                    Then
                  </dt>
                  <dd>A thank-you message with a link to leave a Google review, and a gentle reminder if they have not left one yet.</dd>
                </dl>
              </article>
              <article className="n-r" style={{ "--d": "3" } as CSSProperties}>
                <div className="tp">
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-repeat" />
                    </svg>
                  </span>
                  <small>
                    <b>06</b>Return
                  </small>
                </div>
                <h3>Win-Back Campaigns</h3>
                <dl>
                  <dt>When</dt>
                  <dd>A customer has been quiet for months.</dd>
                  <dt>
                    <svg className="" aria-hidden="true">
                      <use href="#i-arrow-down" />
                    </svg>
                    Then
                  </dt>
                  <dd>A check-in or an offer that brings them back.</dd>
                </dl>
              </article>
            </div>
          </div>
        </section>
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
            <div className="a7-in">
              <ul className="pt n-r">
                <li>
                  <span className="ti tg">
                    <svg className="" aria-hidden="true">
                      <use href="#i-zap" />
                    </svg>
                  </span>
                  <div>
                    <h3>
                      <em>01</em>Trigger
                    </h3>
                    <p>The event that starts it. A form is sent, a call is missed, a booking is made.</p>
                  </div>
                </li>
                <li>
                  <span className="ti ac">
                    <svg className="" aria-hidden="true">
                      <use href="#i-send" />
                    </svg>
                  </span>
                  <div>
                    <h3>
                      <em>02</em>Action
                    </h3>
                    <p>What happens next. A text, an email, a task for your team or a CRM update.</p>
                  </div>
                </li>
                <li>
                  <span className="ti wt">
                    <svg className="" aria-hidden="true">
                      <use href="#i-clock" />
                    </svg>
                  </span>
                  <div>
                    <h3>
                      <em>03</em>Wait
                    </h3>
                    <p>A pause before the next step. Ten minutes, one day, or until they reply.</p>
                  </div>
                </li>
                <li>
                  <span className="ti cd">
                    <svg className="" aria-hidden="true">
                      <use href="#i-git-branch" />
                    </svg>
                  </span>
                  <div>
                    <h3>
                      <em>04</em>Condition
                    </h3>
                    <p>A fork in the road. Did they reply? Did they book? Each answer gets its own path.</p>
                  </div>
                </li>
                <li className="ch">
                  <span className="ti">
                    <svg className="" aria-hidden="true">
                      <use href="#i-workflow" />
                    </svg>
                  </span>
                  <div>
                    <small>Chained Together</small>
                    <p>One workflow can start the next. Linked together, they run the whole journey, from the first message to the repeat booking.</p>
                  </div>
                </li>
              </ul>
              <div className="ex n-r" style={{ "--d": "1" } as CSSProperties}>
                <div className="eh">
                  <small>Example Workflow</small>
                  <h3>New Lead Follow-Up</h3>
                </div>
                <div className="tr">
                  <div className="nd tg">
                    <small>
                      <svg className="" aria-hidden="true">
                        <use href="#i-zap" />
                      </svg>
                      Trigger
                    </small>
                    <b>A new form is submitted</b>
                  </div>
                  <i className="v" />
                  <div className="nd ac">
                    <small>
                      <svg className="" aria-hidden="true">
                        <use href="#i-send" />
                      </svg>
                      Action
                    </small>
                    <b>Send an instant text and email</b>
                  </div>
                  <i className="v" />
                  <div className="nd wt">
                    <small>
                      <svg className="" aria-hidden="true">
                        <use href="#i-clock" />
                      </svg>
                      Wait
                    </small>
                    <b>Wait up to one hour for a reply</b>
                  </div>
                  <i className="v" />
                  <div className="nd cd">
                    <small>
                      <svg className="" aria-hidden="true">
                        <use href="#i-git-branch" />
                      </svg>
                      Condition
                    </small>
                    <b>Did they reply?</b>
                  </div>
                  <div className="br">
                    <div className="y">
                      <span className="pl">Yes</span>
                      <div className="nd ac">
                        <small>
                          <svg className="" aria-hidden="true">
                            <use href="#i-calendar-check" />
                          </svg>
                          Action
                        </small>
                        <b>Send the booking link</b>
                      </div>
                      <i className="v" />
                      <div className="nd ac">
                        <small>
                          <svg className="" aria-hidden="true">
                            <use href="#i-bell" />
                          </svg>
                          Action
                        </small>
                        <b>Alert your team</b>
                      </div>
                      <span className="en">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                          <line x1="4" x2="4" y1="22" y2="15" />
                        </svg>
                      </span>
                    </div>
                    <div className="n">
                      <span className="pl">No</span>
                      <div className="nd ac">
                        <small>
                          <svg className="" aria-hidden="true">
                            <use href="#i-phone" />
                          </svg>
                          Action
                        </small>
                        <b>Ask your team to call</b>
                      </div>
                      <i className="v" />
                      <div className="nd wt">
                        <small>
                          <svg className="" aria-hidden="true">
                            <use href="#i-clock" />
                          </svg>
                          Wait
                        </small>
                        <b>Wait one day</b>
                      </div>
                      <i className="v" />
                      <div className="nd ac">
                        <small>
                          <svg className="" aria-hidden="true">
                            <use href="#i-message-circle" />
                          </svg>
                          Action
                        </small>
                        <b>Send a friendly follow-up</b>
                      </div>
                      <span className="en">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                          <line x1="4" x2="4" y1="22" y2="15" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
                <p className="nt">An example. Your workflows follow how your business runs.</p>
              </div>
            </div>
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
