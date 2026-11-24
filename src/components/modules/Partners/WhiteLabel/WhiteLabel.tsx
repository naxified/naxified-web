import type { CSSProperties } from "react";
import Image from "next/image";
import teamHabib from "@/assets/about/team/habib.webp";
import teamRakib from "@/assets/about/team/rakib.webp";
import teamSharmin from "@/assets/about/team/sharmin.webp";
import avatarsA3 from "@/assets/home/avatars/a3.webp";
import partnersSceneGrace from "@/assets/partners/scene-grace.webp";
import { RevealOnView } from "@/components/shared/RevealOnView/RevealOnView";
import { CLIENT_SEES, PARTNER_BOARD, PARTNER_CHANNEL, WHITE_LABEL_PROMISES } from "@/content/partners/whiteLabel";
import { Icon } from "../Icon";
import { ViewSwitch } from "./ViewSwitch";

const TASK_NOTE = { done: "Done", doing: "In progress", next: "Next" } as const;

// What the partner's client sees: a design review sent under the partner's brand.
function ClientView() {
  return (
    <div className="pt-view cv">
      <div className="pt-doc">
        <div className="pt-doc-h">
          <span className="pt-ylogo">
            <b />
            Your Agency
          </span>
          <span className="pt-st pd">Ready For Review</span>
        </div>
        <small className="n-k">Homepage Design · Round 2</small>
        <div className="pt-doc-img">
          <Image
            src={partnersSceneGrace}
            alt="Homepage design shown to the client under the partner's brand"
            sizes="(max-width: 1100px) calc(100vw - 100px), 560px"
          />
        </div>
        <div className="pt-doc-f">
          <span className="n-avs">
            <Image src={avatarsA3} alt="" sizes="40px" />
          </span>
          <span>
            <b>Sarah from Your Agency</b>
            <small>“Here is the updated homepage. Let me know what you think.”</small>
          </span>
        </div>
      </div>
      <ul className="pt-tags">
        {CLIENT_SEES.map((tag) => (
          <li key={tag}>
            <Icon name="check" />
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Behind the scenes: the partner's private Slack channel with the team, and the project board.
function BehindView() {
  return (
    <div className="pt-view bs">
      <div className="pt-slk">
        <div className="pt-slk-h">
          <b>{PARTNER_CHANNEL.name}</b>
          <span className="n-avs">
            {[teamHabib, teamSharmin, teamRakib].map((photo) => (
              <Image key={photo.src} src={photo} alt="" sizes="28px" />
            ))}
          </span>
        </div>
        {PARTNER_CHANNEL.messages.map((m) => (
          <div key={m.time} className="pt-msg">
            <Image src={m.photo} alt="" sizes="38px" />
            <div>
              <b>
                {m.from} <small>{m.time}</small>
              </b>
              <p>{m.text}</p>
            </div>
          </div>
        ))}
      </div>
      <ul className="pt-tasks">
        {PARTNER_BOARD.map((task) => (
          <li key={task.label} className={task.state === "done" ? "dn" : task.state === "doing" ? "ip" : undefined}>
            {task.state === "done" ? <Icon name="check" /> : <i />}
            <span>{task.label}</span>
            <em>{TASK_NOTE[task.state]}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Your Brand On Everything, Our Team Behind It: the switch between the client's view and behind the scenes,
// beside the six white label promises. Once seen (RevealOnView), the review arrives and each promise turns in.
export function WhiteLabel() {
  return (
    <section className="n-sec wh" aria-label="White label partner">
      <div className="n-w">
        <div className="n-hd n-r">
          <div>
            <span className="s-tag">
              <i />
              White Label Partner
            </span>
            <h2 className="n-h2">
              Your Brand On Everything.
              <br />
              <span className="n-mu" data-two="">
                Our Team Behind It.
              </span>
            </h2>
          </div>
          <div className="rt">
            <p className="n-lead">
              Your client sees your logo, your name and your emails. They never see ours. We work quietly behind you, inside the tools you already use.
            </p>
          </div>
        </div>
        <RevealOnView items=".pt-sw, .pt-f" margin="-15%" />
        <div className="pt-wl">
          <ViewSwitch client={<ClientView />} behind={<BehindView />} />
          <div className="pt-ft">
            {WHITE_LABEL_PROMISES.map((promise, i) => (
              <div key={promise.title} className="pt-f n-r" style={{ "--d": i } as CSSProperties}>
                <span className="n-ic">
                  <Icon name={promise.icon} />
                </span>
                <div>
                  <h3>{promise.title}</h3>
                  <p>{promise.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
