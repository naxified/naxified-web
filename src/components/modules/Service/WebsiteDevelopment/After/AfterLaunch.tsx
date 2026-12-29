import type { CSSProperties } from "react";
import Link from "next/link";
import { AutoStory } from "@/components/shared/AutoStory/AutoStory";
import { AFTERCARE_FEED, AFTERCARE_KINDS, HANDOVER } from "@/content/services/aftercare";
import { contactFor } from "@/lib/contactLink";

// When something happens: during step `step`, from `from` to `to` of that step.
const k = (step: number, from: number, to: number) => `${step}:${from}:${to}`;

const KIND_ICON = Object.fromEntries(AFTERCARE_KINDS.map((kind) => [kind.kind, kind.icon]));
const KIND_NAME = { fix: "Fix", update: "Update", feature: "New feature" } as const;

function Icon({ name }: { name: string }) {
  return (
    <svg className="ico" aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

// Website Development, "Yours On Launch Day, Supported After It" (asked by the client, in place of the artboard's two
// cards). On the left, the handover plays: each account passes from Naxified to your business in turn, a light
// carrying it across, and the count climbs to five of five, the registration ending in your name. On the right, the
// aftercare plays as a feed (after Magic UI's animated list): requests arrive at the top one after another, each
// worked on and then done, the earlier ones moving down. Both play while on screen. Without JavaScript, or with
// reduced motion, everything stands handed over and the latest requests stand done.
export function AfterLaunch() {
  return (
    <div className="af-wrap">
      <AutoStory className="af-ho" steps={HANDOVER.length + 1} stepMs={1500} holdStart={600} holdEnd={5000} watch=".af-rows">
        <small className="lb">Handover</small>
        <h3>Handed Over In Your Name.</h3>
        <div className="af-own">
          <span className="oi" aria-hidden="true">
            <Icon name="badge-check" />
          </span>
          <span className="ot">
            <small>Registered to</small>
            <span className="who">
              <b className="was" aria-hidden="true">
                Naxified
              </b>
              <b className="now">Your Business</b>
            </span>
          </span>
          <span className="ct" aria-hidden="true">
            {Array.from({ length: HANDOVER.length + 1 }, (_, count) => (
              <b key={count} className={`n n${count}`}>
                {count}
              </b>
            ))}
            <span>of {HANDOVER.length} handed over</span>
          </span>
        </div>
        <ol className="af-rows" data-steps="">
          {HANDOVER.map((item, index) => (
            <li key={item.name}>
              <span className="ic" aria-hidden="true">
                <Icon name={item.icon} />
              </span>
              <span className="tx">
                <b>{item.name}</b>
                <small>{item.note}</small>
              </span>
              <span className="lane" aria-hidden="true">
                <i className="from">N</i>
                <span className="track">
                  <em data-k={k(index, 0.15, 0.7)} />
                </span>
                <i className="to" data-k={k(index, 0.65, 0.8)}>
                  <Tick />
                </i>
              </span>
            </li>
          ))}
        </ol>
      </AutoStory>

      <AutoStory className="af-cr" steps={AFTERCARE_FEED.length} stepMs={2000} holdStart={300} holdEnd={1800} watch=".af-feed">
        <small className="lb">After Go-Live</small>
        <h3>We Stay Available.</h3>
        <ul className="af-kinds">
          {AFTERCARE_KINDS.map((kind) => (
            <li key={kind.kind} className={kind.kind}>
              <span className="ic" aria-hidden="true">
                <Icon name={kind.icon} />
              </span>
              <b>{kind.name}</b>
              <small>{kind.text}</small>
            </li>
          ))}
        </ul>
        <ol className="af-feed" aria-hidden="true">
          {AFTERCARE_FEED.map((item, index) => (
            <li key={item.title} className={item.kind} style={{ "--i": index } as CSSProperties}>
              <span className="ic">
                <Icon name={KIND_ICON[item.kind] ?? "check"} />
              </span>
              <span className="tx">
                <small>{KIND_NAME[item.kind]}</small>
                <b>{item.title}</b>
              </span>
              <span className="st" data-k={k(index, 0.45, 0.55)}>
                <span className="wip">
                  <i />
                  Working on it
                </span>
                <span className="ok">
                  <Tick />
                  {item.done}
                </span>
              </span>
            </li>
          ))}
        </ol>
        <Link className="af-cta" href={contactFor("development")}>
          <span>
            <small>Need a change?</small>
            <b>Talk To Us About Aftercare</b>
          </span>
          <span className="n-go" aria-hidden="true">
            <svg aria-hidden="true">
              <use href="#i-arrow-up-right" />
            </svg>
          </span>
        </Link>
      </AutoStory>
    </div>
  );
}
