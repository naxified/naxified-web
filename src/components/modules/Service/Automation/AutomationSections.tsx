import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { HeroLight } from "@/components/shared/PageHero/HeroLight";
import { SITE } from "@/content/site";
import avatarsA1 from "@/assets/home/avatars/a1.webp";
import avatarsA2 from "@/assets/home/avatars/a2.webp";
import avatarsA4 from "@/assets/home/avatars/a4.webp";
import avatarsA5 from "@/assets/home/avatars/a5.webp";
import toolsFacebook from "@/assets/tools/facebook.svg";
import toolsGbp from "@/assets/tools/gbp.svg";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";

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
      </div>
    </>
  );
}
