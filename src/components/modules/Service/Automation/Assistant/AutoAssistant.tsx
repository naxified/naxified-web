import { Fragment, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import avatarJess from "@/assets/home/avatars/a2.webp";
import toolsFacebook from "@/assets/tools/facebook.svg";
import toolsWhatsapp from "@/assets/tools/whatsapp.svg";
import {
  ASSISTANT_CHATS,
  BRAIN_ACTIONS,
  BRAIN_CHANNELS,
  BRAIN_KNOWLEDGE,
  type AssistantChat,
  type BrainActionId,
  type BrainKnowledgeId,
  type ChannelId,
} from "@/content/services/autoAssistant";
import { wordsOf } from "@/lib/assistantChat";
import { AssistantPlayer } from "./AssistantPlayer";

const KNOW = Object.fromEntries(BRAIN_KNOWLEDGE.map((item) => [item.id, item.label])) as Record<BrainKnowledgeId, string>;
const ACT = Object.fromEntries(BRAIN_ACTIONS.map((item) => [item.id, item.label])) as Record<BrainActionId, string>;
const CHANNEL = Object.fromEntries(BRAIN_CHANNELS.map((item) => [item.id, item.label])) as Record<ChannelId, string>;

function Icon({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

// A channel's mark: the tool logo where there is one, the site's own icon otherwise.
function ChannelMark({ channel }: { channel: ChannelId }): ReactNode {
  if (channel === "facebook") return <Image src={toolsFacebook} alt="" />;
  if (channel === "whatsapp") return <Image src={toolsWhatsapp} alt="" />;
  if (channel === "instagram") return <Icon id="si-instagram" className="ig" />;
  return <Icon id={channel === "web" ? "i-globe" : "i-message-circle"} />;
}

// The business brain: what we teach the assistant, what it does with it and where it talks to customers. While a
// conversation plays, what it looks up lights (data-know), what its answers do light (data-act) and the
// conversation's channel is marked (data-ch).
function Brain() {
  return (
    <article className="bn aa-brain">
      <div className="hh">
        <span className="ti">
          <Icon id="i-bot" />
        </span>
        <div>
          <small>Built When We Set Up</small>
          <h3>Your Business Brain</h3>
        </div>
      </div>
      <p className="ds">Everything your assistant knows about your business. We build it with you, and you check it before launch.</p>
      <small className="lb">What We Teach It</small>
      <ul className="kn">
        {BRAIN_KNOWLEDGE.map((item) => (
          <li key={item.id} data-know={item.id}>
            <Icon id="i-check" />
            {item.label}
            <i className="port" aria-hidden="true" />
          </li>
        ))}
      </ul>
      <small className="lb">What It Does With It</small>
      <ul className="do">
        {BRAIN_ACTIONS.map((item) => (
          <li key={item.id} data-act={item.id}>
            <Icon id="i-check" />
            {item.label}
          </li>
        ))}
      </ul>
      <small className="lb">Where It Talks To Customers</small>
      <ul className="cl">
        {BRAIN_CHANNELS.map((item) => (
          <li key={item.id} data-ch={item.id}>
            <span className="lo">
              <ChannelMark channel={item.id} />
            </span>
            {item.label}
          </li>
        ))}
      </ul>
    </article>
  );
}

// The tab: the conversation's channel, the kind of business and how the chat ends.
function ChatTab({ chat }: { chat: AssistantChat }) {
  return (
    <>
      <span className="lo" aria-hidden="true">
        <ChannelMark channel={chat.channel} />
      </span>
      <span className="nm">
        <b>{chat.business}</b>
        <small>{chat.result}</small>
      </span>
    </>
  );
}

// How the conversation ends: the booking on the calendar, or the chat passed to a person.
function Outcome({ chat }: { chat: AssistantChat }) {
  const { outcome } = chat;
  if (outcome.kind === "booking") {
    return (
      <div className="aa-out bk">
        <span className="cal" aria-hidden="true">
          <small>{outcome.day}</small>
          <b>{outcome.date}</b>
        </span>
        <span className="tx">
          <small>Booked</small>
          <b>{outcome.title}</b>
          <em>{outcome.detail}</em>
        </span>
        <span className="ok" aria-hidden="true">
          <Icon id="i-calendar-check" />
        </span>
      </div>
    );
  }
  return (
    <div className="aa-out ho">
      <span className="av" aria-hidden="true">
        <Image src={avatarJess} alt="" sizes="44px" />
      </span>
      <span className="tx">
        <small>{outcome.title}</small>
        <b>{outcome.detail}</b>
        <em>To {outcome.person}</em>
      </span>
      <span className="ok" aria-hidden="true">
        <Icon id="i-users" />
      </span>
    </div>
  );
}

// One example conversation in its chat window. Every message is in the page; while it plays, each comes in at its
// place: the customer's types itself into the box below and is sent, the assistant's thinks first (the bubble lists
// what it looks up) and then comes in word by word (each word's --i), its tags popping under it.
function ChatWindow({ chat }: { chat: AssistantChat }) {
  return (
    <div className={`cv aa-cv aa-${chat.id}`}>
      <div className="ct">
        <span className="lo">
          <ChannelMark channel={chat.channel} />
        </span>
        <div>
          <b>
            Your Business<em className="sr-only">, on {CHANNEL[chat.channel]}</em>
          </b>
          <span className="st">
            <i />
            <em className="s0">AI Assistant, Online</em>
            <em className="s1" aria-hidden="true">
              Checking your business brain
            </em>
            <em className="s2" aria-hidden="true">
              Typing
            </em>
          </span>
        </div>
        <small>Example Conversation</small>
      </div>
      <div className="aa-view">
        <div className="aa-scroll">
          <ol className="aa-msgs">
            {chat.turns.map((turn, index) =>
              turn.from === "customer" ? (
                <li key={index} className="c">
                  {turn.time && <span className="tm">{turn.time}</span>}
                  <p>{turn.text}</p>
                </li>
              ) : (
                <li key={index} className="a">
                  <span className="th" aria-hidden="true">
                    <span className="dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <small>Checking your business brain</small>
                    <span className="src">
                      {turn.looks.map((look) => (
                        <em key={look} data-know={look}>
                          <Icon id="i-check" />
                          {KNOW[look]}
                        </em>
                      ))}
                    </span>
                  </span>
                  <p>
                    {wordsOf(turn.text).map((word, at) => (
                      <Fragment key={at}>
                        {at > 0 && " "}
                        <span style={{ "--i": at } as CSSProperties}>{word}</span>
                      </Fragment>
                    ))}
                  </p>
                  <span className="tg">
                    {turn.does.map((act, at) => (
                      <em key={act} data-act={act} style={{ "--i": at } as CSSProperties}>
                        <Icon id="i-check" />
                        {ACT[act]}
                      </em>
                    ))}
                  </span>
                </li>
              ),
            )}
          </ol>
          <Outcome chat={chat} />
          <p className="sv">
            <Icon id={chat.outcome.kind === "booking" ? "i-calendar-check" : "i-shield-check"} />
            {chat.saved}
          </p>
        </div>
      </div>
      <div className="aa-box" aria-hidden="true">
        <span className="in">
          <span className="ph">Type a message</span>
          <span className="ty" data-composer="" />
        </span>
        <span className="go">
          <Icon id="i-send" />
        </span>
      </div>
      <p className="nt">{chat.note}</p>
    </div>
  );
}

// AI Automation, "Your AI Assistant" (asked by the client, in place of the artboard's still conversation): a live
// chat. Three example conversations, one per tab; the chosen one plays on its own while on screen. The customer's
// question types in, the assistant checks the business brain (what it looks up lights in the brain, and a beam runs
// from it to the chat), answers word by word in the business's voice, then books the slot or hands the chat to a
// person. Then the next conversation plays, until the visitor picks one. Without JavaScript, or with reduced motion,
// every conversation shows whole.
export function AutoAssistant() {
  return (
    <AssistantPlayer
      ids={ASSISTANT_CHATS.map((chat) => chat.id)}
      tabs={ASSISTANT_CHATS.map((chat) => (
        <ChatTab key={chat.id} chat={chat} />
      ))}
      brain={<Brain />}
      panels={ASSISTANT_CHATS.map((chat) => (
        <ChatWindow key={chat.id} chat={chat} />
      ))}
    />
  );
}

// AI With A Person In Charge: the three promises under the live chat.
export function AssistantPersonInCharge() {
  return (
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
            <Icon id="i-shield-check" />
          </span>
          <b>You Check The Brain</b>
          <span>You see what your assistant knows, and approve it, before it talks to a single customer.</span>
        </li>
        <li>
          <span className="ti">
            <Icon id="i-users" />
          </span>
          <b>Your Team Can Take Over</b>
          <span>Any chat can be handed to a person, and the assistant hands over when a question is outside its rules.</span>
        </li>
        <li>
          <span className="ti">
            <Icon id="i-scan-search" />
          </span>
          <b>Every Chat Is Logged</b>
          <span>Conversations, bookings and reminders are saved where you can check them.</span>
        </li>
      </ul>
    </div>
  );
}
