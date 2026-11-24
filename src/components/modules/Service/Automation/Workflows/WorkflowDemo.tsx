import type { ComponentType, CSSProperties } from "react";
import Image from "next/image";
import toolsFacebook from "@/assets/tools/facebook.svg";
import toolsGoogle from "@/assets/tools/google.svg";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import { AUTO_WORKFLOW_DEMO as DEMO, type AutoWorkflowId } from "@/content/services/autoWorkflows";
import { Icon, InstagramIcon, MissedCallIcon, ReceiptIcon } from "./icons";

// When a part comes in, in ms from the start of its workflow's run (the CSS reads --t).
const at = (ms: number) => ({ "--t": ms }) as CSSProperties;

// Speed To Lead: the lead comes in, the timer counts to 8s and stops, the reply goes out, the lead is saved and
// the team alerted.
function LeadDemo() {
  const d = DEMO.lead;
  const ticks = Array.from({ length: d.seconds + 1 }, (_, second) => `${second}s`);
  return (
    <>
      <div className="lf p-slide" style={at(0)}>
        <small>{d.source}</small>
        <b>{d.name}</b>
        <span>{d.need}</span>
      </div>
      <div className="tm p-in" style={at(250)}>
        <span className="rg">
          <svg viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="17" />
            <circle className="fl" cx="20" cy="20" r="17" pathLength="1" />
          </svg>
          <Icon id="timer" />
        </span>
        <span className="ct" style={{ "--n": d.seconds } as CSSProperties}>
          <span className="sp">
            {ticks.map((tick) => (
              <i key={tick}>{tick}</i>
            ))}
          </span>
        </span>
        <small>To Reply</small>
      </div>
      <p className="bb p-pop" style={at(1700)}>
        {d.reply}
      </p>
      <span className="cp p-pop" style={at(2100)}>
        <Icon id="tag" />
        {d.saved}
      </span>
      <span className="cp p-pop" style={at(2300)}>
        <Icon id="bell" />
        {d.alerted}
      </span>
    </>
  );
}

// Missed-Call Text Back: the phone rings out, and the missed call turns into a text with a booking link.
function CallDemo() {
  const d = DEMO.call;
  return (
    <>
      <div className="cl p-settle" style={at(1000)}>
        <span className="ph p-ring" style={at(0)}>
          <MissedCallIcon />
        </span>
        <span>
          <b>{d.from}</b>
          <small>{d.missed}</small>
        </span>
      </div>
      <p className="bb p-grow" style={at(1150)}>
        {d.text} <u>{d.link}</u>
      </p>
      <small className="ok p-in" style={at(1800)}>
        <Icon id="check" />
        {d.sent}
      </small>
    </>
  );
}

// AI Assistant: a message comes in on WhatsApp, the assistant types, answers from the business brain and books the
// visit; the team can take over.
function AiDemo() {
  const d = DEMO.ai;
  const channels = [
    { name: d.channels[0], logo: <Icon id="message-circle" /> },
    { name: d.channels[1], logo: <Image src={toolsFacebook} alt="" /> },
    { name: d.channels[2], logo: <InstagramIcon /> },
    { name: d.channels[3], logo: <Image src={toolsWhatsapp} alt="" /> },
  ];
  return (
    <>
      <ul className="chn">
        {channels.map((channel, index) => (
          <li key={channel.name} className={index === 3 ? "on p-ping" : undefined} style={index === 3 ? at(200) : undefined}>
            {channel.logo}
            {channel.name}
          </li>
        ))}
      </ul>
      <div className="win">
        <div className="hd">
          <span className="av">
            <Icon id="bot" />
          </span>
          <span>
            <b>{d.name}</b>
            <small>Online</small>
          </span>
        </div>
        <ol className="ms">
          <li className="dv">{d.today}</li>
          <li className="me p-in" style={at(300)}>
            {d.ask}
          </li>
          <li className="bt">
            <span className="dots p-dots" style={at(900)}>
              <i />
              <i />
              <i />
            </span>
            <span className="tx p-in" style={at(2100)}>
              {d.answer}
            </span>
          </li>
          <li className="sc p-in" style={at(2500)}>
            <Icon id="layers" />
            {d.source}
          </li>
          <li className="me p-in" style={at(3200)}>
            {d.reply}
          </li>
          <li className="bt">
            <span className="dots p-dots" style={at(3600)}>
              <i />
              <i />
              <i />
            </span>
            <span className="tx p-in" style={at(4500)}>
              {d.confirm}
            </span>
          </li>
          <li className="bk p-pop" style={at(5000)}>
            <Icon id="calendar-check" />
            {d.booked}
          </li>
        </ol>
        <div className="ft">
          <span>
            <Icon id="users" />
            {d.team}
          </span>
          <b>{d.takeOver}</b>
        </div>
      </div>
    </>
  );
}

// Lead Nurture: a drip of follow-ups over the days, until the lead replies and the rest stop.
function NurtureDemo() {
  const d = DEMO.nurture;
  return (
    <>
      <span className="dr p-drip" style={at(0)} />
      <ol>
        {d.steps.map((step, index) => (
          <li key={step.day} className="p-in" style={at(200 + index * 650)}>
            <em>{step.day}</em>
            <span>
              <small>{step.via}</small>
              {step.text}
            </span>
          </li>
        ))}
        <li className="rp p-pop" style={at(1600)}>
          {d.reply}
        </li>
        <li className="sk p-in" style={at(2050)}>
          <em>{d.stopped.day}</em>
          <span>
            <s className="p-strike" style={at(2350)}>
              {d.stopped.text}
            </s>
          </span>
          <b className="p-pop" style={at(2500)}>
            {d.stopped.state}
          </b>
        </li>
      </ol>
    </>
  );
}

// Reminders And Rebooking: the visit lands in the week, the bell rings the day before, and a rebooking link waits.
function RemindDemo() {
  const d = DEMO.remind;
  return (
    <>
      <div className="wk">
        {d.days.map((day, index) => (
          <span key={day} className={index === d.booked ? "on" : undefined}>
            <small>{day}</small>
            {index === d.booked && (
              <b className="p-drop" style={at(150)}>
                {d.time}
              </b>
            )}
          </span>
        ))}
      </div>
      <div className="nt p-in" style={at(800)}>
        <span className="bl p-ring" style={at(900)}>
          <Icon id="bell" />
        </span>
        {d.reminder}
      </div>
      <div className="nt rb p-in" style={at(1700)}>
        <Icon id="repeat" />
        {d.rebook}
      </div>
    </>
  );
}

// Quotes And Invoices: the invoice goes quiet, the reminders go out, it is stamped paid and the pipeline updates.
function InvoiceDemo() {
  const d = DEMO.invoice;
  return (
    <>
      <div className="pp">
        <small>
          <ReceiptIcon />
          {d.number}
        </small>
        <i />
        <i />
        <i />
        <b>
          Total <span>{d.total}</span>
        </b>
        <span className="stp p-stamp" style={at(1800)}>
          {d.stamp}
        </span>
      </div>
      <ul>
        {d.reminders.map((reminder, index) => (
          <li key={reminder} className="p-in" style={at(400 + index * 600)}>
            <Icon id="bell" />
            {reminder}
          </li>
        ))}
        <li className="ok p-in" style={at(2300)}>
          <Icon id="check" />
          {d.pipeline}
        </li>
      </ul>
    </>
  );
}

// Review Requests: the thank-you goes out with the review link, and the stars fill.
function ReviewDemo() {
  const d = DEMO.review;
  return (
    <>
      <p className="bb p-in" style={at(100)}>
        {d.text}
      </p>
      <span className="go p-in" style={at(600)}>
        <Image src={toolsGoogle} alt="" />
        {d.link}
      </span>
      <span className="sr">
        {[0, 1, 2, 3, 4].map((star) => (
          <i key={star} className="p-star" style={at(1000 + star * 160)}>
            <Icon id="star-f" />
          </i>
        ))}
      </span>
      <small className="ok p-pop" style={at(2000)}>
        <Icon id="check" />
        {d.done}
      </small>
    </>
  );
}

// Win-Back: a customer who has been quiet for months gets a check-in with an offer, and comes back.
function WinbackDemo() {
  const d = DEMO.winback;
  const initials = d.name
    .split(" ")
    .map((part) => part[0])
    .join("");
  return (
    <>
      <div className="cu">
        <span className="av p-back" style={at(1500)}>
          {initials}
        </span>
        <span>
          <b>{d.name}</b>
          <small>{d.quiet}</small>
        </span>
      </div>
      <p className="bb p-in" style={at(500)}>
        {d.offer}
      </p>
      <small className="ok p-pop" style={at(2000)}>
        <Icon id="repeat" />
        {d.back}
      </small>
    </>
  );
}

const DEMOS: Record<AutoWorkflowId, ComponentType> = {
  lead: LeadDemo,
  call: CallDemo,
  ai: AiDemo,
  nurture: NurtureDemo,
  remind: RemindDemo,
  invoice: InvoiceDemo,
  review: ReviewDemo,
  winback: WinbackDemo,
};

// The workflow running in miniature, on its card. It is decoration: the card's words say the same.
export function WorkflowDemo({ id }: { id: AutoWorkflowId }) {
  const Demo = DEMOS[id];
  return (
    <div className={`aw-demo awd-${id}`} aria-hidden="true">
      <Demo />
    </div>
  );
}
