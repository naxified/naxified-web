import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import type { CSSProperties } from "react";
import toolsClaude from "@/assets/tools/claude.svg";
import toolsHubspot from "@/assets/tools/hubspot.svg";
import toolsMake from "@/assets/tools/make.svg";
import toolsN8n from "@/assets/tools/n8n.svg";
import toolsOpenai from "@/assets/tools/openai.svg";
import toolsZapier from "@/assets/tools/zapier.svg";

// Services tab: AI Automation.
export function AutomationPanel() {
  return (
    <div className="sv-pane">
      <div className="sv-show dk hz hn sv-auto">
        <span className="hz-fx" aria-hidden="true">
          <span className="beam">
            <i />
            <i />
            <i />
          </span>
          <span className="gr" />
          <span className="ln" />
        </span>
        <svg className="au-ln" viewBox="0 0 880 838" aria-hidden="true">
          <circle className="r0 ring" cx="440" cy="246" r="62" />
          <circle className="r1 ring" cx="440" cy="246" r="104" />
          <circle className="r2 ring" cx="440" cy="246" r="150" />
          <path className="spk" d="M506.0 246.0 L590.0 246.0" />
          <path className="spk" d="M497.2 279.0 L569.9 321.0" />
          <path className="spk" d="M473.0 303.2 L515.0 375.9" />
          <path className="spk" d="M440.0 312.0 L440.0 396.0" />
          <path className="spk" d="M407.0 303.2 L365.0 375.9" />
          <path className="spk" d="M382.8 279.0 L310.1 321.0" />
          <path className="spk" d="M374.0 246.0 L290.0 246.0" />
          <path className="spk" d="M382.8 213.0 L310.1 171.0" />
          <path className="spk" d="M407.0 188.8 L365.0 116.1" />
          <path className="spk" d="M440.0 180.0 L440.0 96.0" />
          <path className="spk" d="M473.0 188.8 L515.0 116.1" />
          <path className="spk" d="M497.2 213.0 L569.9 171.0" />
          <path className="ln in" d="M284 246 L396 246" />
          <circle className="pt" cx="284" cy="246" r="3" />
          <circle className="run" r="3">
            <animateMotion dur="1.8s" repeatCount="indefinite" path="M284 246 L396 246" />
          </circle>
          <path className="ln out" d="M484 246 C536 246 528 96 580 96" />
          <circle className="pt" cx="580" cy="96" r="3" />
          <circle className="run" r="2.6">
            <animateMotion dur="2.2s" begin="0.90s" repeatCount="indefinite" path="M484 246 C536 246 528 96 580 96" />
          </circle>
          <path className="ln out" d="M484 246 C536 246 528 164 580 164" />
          <circle className="pt" cx="580" cy="164" r="3" />
          <circle className="run" r="2.6">
            <animateMotion dur="2.2s" begin="1.22s" repeatCount="indefinite" path="M484 246 C536 246 528 164 580 164" />
          </circle>
          <path className="ln out" d="M484 246 C536 246 528 232 580 232" />
          <circle className="pt" cx="580" cy="232" r="3" />
          <circle className="run" r="2.6">
            <animateMotion dur="2.2s" begin="1.54s" repeatCount="indefinite" path="M484 246 C536 246 528 232 580 232" />
          </circle>
          <path className="ln out" d="M484 246 C536 246 528 300 580 300" />
          <circle className="pt" cx="580" cy="300" r="3" />
          <circle className="run" r="2.6">
            <animateMotion dur="2.2s" begin="1.86s" repeatCount="indefinite" path="M484 246 C536 246 528 300 580 300" />
          </circle>
          <path className="ln out" d="M484 246 C536 246 528 368 580 368" />
          <circle className="pt" cx="580" cy="368" r="3" />
          <circle className="run" r="2.6">
            <animateMotion dur="2.2s" begin="2.18s" repeatCount="indefinite" path="M484 246 C536 246 528 368 580 368" />
          </circle>
        </svg>
        <div className="au-chat" role="group" aria-label="Example website chat">
          <div className="hd">
            <span className="av">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m2 7 4.4-4.4A2 2 0 0 1 7.8 2h8.4a2 2 0 0 1 1.4.6L22 7" />
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
                <path d="M2 7h20" />
                <path d="M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-2-.8 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0 2.7 2.7 0 0 1-4 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" />
              </svg>
              <i />
            </span>
            <span className="who">
              <b>Your Business</b>
              <span>Online · replies instantly</span>
            </span>
            <span className="x" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </span>
          </div>
          <div className="ms">
            <p className="m v" style={{ "--i": "0" } as CSSProperties}>
              Can I book a strategy call this week?
            </p>
            <p className="m a" style={{ "--i": "1" } as CSSProperties}>
              Sure! Thu 11 AM or Fri 3 PM?
            </p>
            <div className="sl" style={{ "--i": "2" } as CSSProperties} aria-hidden="true">
              <span>Thu 11:00 AM</span>
              <span className="on">Fri 3:00 PM</span>
            </div>
            <p className="m v" style={{ "--i": "3" } as CSSProperties}>
              Fri 3 PM works!
            </p>
            <div className="bk" style={{ "--i": "4" } as CSSProperties}>
              <b>
                <span className="ck">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </span>
                You&apos;re booked!
              </b>
              <span>Fri · 3:00 PM</span>
              <span>Invite sent by email and SMS.</span>
            </div>
          </div>
          <div className="in" aria-hidden="true">
            <span>Type a message…</span>
            <span className="sd">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 2 11 13" />
                <path d="M22 2 15 22l-4-9-9-4z" />
              </svg>
            </span>
          </div>
          <div className="pw">
            Powered by{" "}
            <span className="mk">
              <svg viewBox="0 22 99 80" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M57.18 71.87 84.65 24.3 98.41 48.14 70.95 95.71ZM0 77.36 27.46 29.79 41.23 53.63 13.77 101.2ZM57.77 24.91 68.32 43.18 54.47 67.18 30.06 24.91ZM30.09 82.32 43.94 58.32 68.35 100.59H40.64Z"
                />
              </svg>
            </span>
            <b>Naxified AI</b>
          </div>
        </div>
        <div className="au-hub" aria-hidden="true">
          <span className="core">
            <svg viewBox="0 22 99 80" aria-hidden="true">
              <path
                fill="currentColor"
                d="M57.18 71.87 84.65 24.3 98.41 48.14 70.95 95.71ZM0 77.36 27.46 29.79 41.23 53.63 13.77 101.2ZM57.77 24.91 68.32 43.18 54.47 67.18 30.06 24.91ZM30.09 82.32 43.94 58.32 68.35 100.59H40.64Z"
              />
            </svg>
          </span>{" "}
          <b>Naxified AI</b>
          <span>The brain behind it all</span>
        </div>
        <div className="au-acts" role="group" aria-label="What happens automatically">
          <h6 role="heading" aria-level={2}>
            Automatically
          </h6>
          <div className="au-act c1" style={{ "--i": "0" } as CSSProperties}>
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-calendar-check" />
              </svg>
            </span>
            <span className="tx">
              <b>Strategy Call</b>
              <span className="sb">Fri · 3:00 PM</span>
            </span>
            <span className="pill">Booked</span>
          </div>
          <div className="au-act c2" style={{ "--i": "1" } as CSSProperties}>
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-mail" />
              </svg>
            </span>
            <span className="tx">
              <b>Email Confirmation</b>
              <span className="sb">Invite and call link sent</span>
            </span>
            <span className="ok">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </span>
          </div>
          <div className="au-act c3" style={{ "--i": "2" } as CSSProperties}>
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-message-circle" />
              </svg>
            </span>
            <span className="tx">
              <b>SMS Reminder</b>
              <span className="sb">“See you Friday at 3!”</span>
            </span>
            <span className="ok">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </span>
          </div>
          <div className="au-act c4" style={{ "--i": "3" } as CSSProperties}>
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-phone" />
              </svg>
            </span>
            <span className="tx">
              <b>
                AI Answered
                <i className="wv" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </i>
              </b>
              <span className="sb">
                “Ship to Canada?” → <b>noted</b>
              </span>
            </span>
            <span className="tm">0:42</span>
          </div>
          <div className="au-act c5" style={{ "--i": "4" } as CSSProperties}>
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-repeat" />
              </svg>
            </span>
            <span className="tx">
              <b>Follow-Up</b>
              <span className="sb">Proposal sent on day 2</span>
            </span>
            <span className="pill dk">Auto</span>
          </div>
        </div>
        <span className="sv-tag">Demo</span>
        <div className="sv-card">
          <svg className="edge" viewBox="0 0 522 80" aria-hidden="true">
            <path d="M420 0 C452 0 466 50 498 50 H522" />
          </svg>
          <i className="edge-m" aria-hidden="true" />
          <svg className="edge-r" viewBox="0 0 22 30" aria-hidden="true">
            <path d="M0 0 A22 22 0 0 1 22 22 V30" />
          </svg>
          <Link prefetch={false} className="go" href={ROUTES.service.automation} aria-label="Explore AI Automation">
            <svg aria-hidden="true">
              <use href="#i-arrow-up-right" />
            </svg>
          </Link>
          <div>
            <span className="num" aria-hidden="true">
              05
            </span>
            <h3 className="g-h3">
              Your Customer Journey, <span className="it">On Autopilot.</span>
            </h3>
            <p className="g-p">
              AI assistants and workflows that answer inquiries, qualify leads, book calls and update your CRM, day and night, following rules you set.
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
                AI chat and WhatsApp assistants
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Lead capture and CRM sync
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Booking and follow-up flows
              </li>
              <li>
                <span className="ck">
                  <svg aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </span>
                Custom integrations
              </li>
            </ul>
          </div>
          <div className="g-tools">
            <span className="lb">Tools</span>
            <span className="g-tool">
              <Image src={toolsOpenai} alt="" />
              OpenAI
            </span>
            <span className="g-tool">
              <Image src={toolsClaude} alt="" />
              Claude
            </span>
            <span className="g-tool">
              <Image src={toolsN8n} alt="" />
              n8n
            </span>
            <span className="g-tool">
              <Image src={toolsMake} alt="" />
              Make
            </span>
            <span className="g-tool">
              <Image src={toolsZapier} alt="" />
              Zapier
            </span>
            <span className="g-tool">
              <Image src={toolsHubspot} alt="" />
              HubSpot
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
