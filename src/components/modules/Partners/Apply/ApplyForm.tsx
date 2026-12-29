"use client";

import { useEffect, useEffectEvent, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import { PARTNER_CHANNELS, PARTNER_MESSAGE_PROMPT, PARTNER_OFFER_SERVICES, PARTNER_ROLES, PARTNER_VOLUMES } from "@/content/partners/form";
import { PARTNER_PROGRAMS, programName, type ProgramKey } from "@/content/partners/programs";
import { SITE } from "@/content/site";
import { checkRequired, FIELD_MAX, firstName, TRAP_FIELD, type FieldErrors } from "@/lib/contactFields";
import { hasContent, keptChoice, keptChoices, openingFields, readDraft, saveDraft } from "@/lib/formDraft";
import { ROUTES } from "@/lib/routes";

type Fields = { name: string; email: string; site: string; message: string };
const EMPTY: Fields = { name: "", email: "", site: "", message: "" };
type Done = { name: string; email: string; program: string; role: string };
const INPUTS = { name: "p-name", email: "p-email", site: "p-site", message: "p-msg" } as const;
const DRAFT = "nx-draft-partner";

function Send() {
  return (
    <svg aria-hidden="true">
      <use href="#i-send" />
    </svg>
  );
}

function Check() {
  return (
    <svg aria-hidden="true">
      <use href="#i-check" />
    </svg>
  );
}

// The partner application from the artboard: the program, name and email (required), then the questions for
// that program as chips. On send it posts to /api/contact as a partner application, which emails the studio,
// and turns into the thank-you. If the email cannot go out, it says so and offers the same message on WhatsApp.
// What is typed is kept for the tab until it is sent (src/lib/formDraft.ts), as on the contact form.
// The program cards' buttons (a[data-program]) choose the program before scrolling here.
export function ApplyForm() {
  const [program, setProgramState] = useState<ProgramKey>("white-label");
  // once the program has been switched, its new choices simply show (the form only assembles itself once)
  const [switched, setSwitched] = useState(false);
  const setProgram = (key: ProgramKey) => {
    setProgramState(key);
    setSwitched(true);
  };
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [role, setRole] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [volume, setVolume] = useState("");
  const [channels, setChannels] = useState<string[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const thanks = useRef<HTMLHeadingElement>(null);
  // Once sent, focus goes to the thank-you heading, so keyboard and screen reader users hear it (front-end review).
  useEffect(() => {
    if (done) thanks.current?.focus();
  }, [done]);
  const [trap, setTrap] = useState("");
  const alert = useRef<HTMLParagraphElement>(null);
  const [ready, setReady] = useState(false);
  const opened = useRef(false);

  // as on the contact form: what was typed before the scripts were in, or left when going to another page
  const start = useEffectEvent(() => {
    setReady(true);
    opened.current = true;
    const draft = readDraft(DRAFT);
    const inPage = Object.fromEntries(Object.entries(INPUTS).map(([key, id]) => [key, (document.getElementById(id) as HTMLInputElement | null)?.value ?? ""]));
    setFields(openingFields(EMPTY, inPage, draft));
    if (draft.program === "affiliate") setProgramState("affiliate");
    setRole(keptChoice(PARTNER_ROLES, draft.role));
    setServices(keptChoices(PARTNER_OFFER_SERVICES, draft.services));
    setVolume(keptChoice(PARTNER_VOLUMES, draft.volume));
    setChannels(keptChoices(PARTNER_CHANNELS, draft.channels));
  });
  useEffect(() => {
    const timer = window.setTimeout(start, 0);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    const answers = { ...fields, role, services, volume, channels };
    // the program alone is no draft: it always has a value
    if (opened.current) saveDraft(DRAFT, done || !hasContent(answers) ? null : { ...answers, program });
  }, [fields, program, role, services, volume, channels, done]);
  // when it could not be sent, focus goes to the line that says so, right before its WhatsApp and email links
  useEffect(() => {
    if (failed) alert.current?.focus();
  }, [failed]);

  useEffect(() => {
    const pick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[data-program]");
      const key = link?.getAttribute("data-program");
      if (key !== "white-label" && key !== "affiliate") return;
      setProgramState(key);
      // a form that has already assembled itself simply changes its choices
      if (document.querySelector(".pt-form.in")) setSwitched(true);
    };
    document.addEventListener("click", pick);
    return () => document.removeEventListener("click", pick);
  }, []);

  const set = (key: keyof Fields) => (event: { target: { value: string } }) => {
    const value = event.target.value;
    setFields((f) => ({ ...f, [key]: value }));
    if (key === "name" || key === "email" || key === "message") setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const toggle = (list: string[], name: string) => (list.includes(name) ? list.filter((x) => x !== name) : [...list, name]);

  const onProgramKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    const next = program === "white-label" ? "affiliate" : "white-label";
    setProgram(next);
    document.getElementById(`p-prog-${next}`)?.focus();
  };

  // the same application, ready to send on WhatsApp when the email cannot go out
  const whatsapp = () => {
    const text = [
      `Hi Habib, I'm ${fields.name.trim()} (${fields.email.trim()}).`,
      `I'd like to join as a ${programName(program)}.`,
      role ? `I'm a ${role.toLowerCase()}.` : "",
      fields.message.trim(),
    ]
      .filter(Boolean)
      .join(" ");
    return `https://wa.me/${SITE.phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    const found = checkRequired(fields.name, fields.email, fields.message);
    setErrors(found);
    const wrong = (["name", "email", "message"] as const).find((key) => found[key]);
    if (wrong) {
      document.getElementById(INPUTS[wrong])?.focus();
      return;
    }
    setSending(true);
    setFailed("");
    const whiteLabel = program === "white-label";
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "partner",
          program,
          ...fields,
          role,
          services: whiteLabel ? services : [],
          volume: whiteLabel ? volume : "",
          channels: whiteLabel ? [] : channels,
          [TRAP_FIELD]: trap,
        }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setFailed(data.error ?? "The form cannot send right now.");
        return;
      }
      setDone({ name: firstName(fields.name), email: fields.email.trim(), program: programName(program), role: role || "Not chosen yet" });
    } catch {
      setFailed("The form cannot send right now.");
    } finally {
      setSending(false);
    }
  };

  const reset = () => {
    setFields(EMPTY);
    setRole("");
    setServices([]);
    setVolume("");
    setChannels([]);
    setErrors({});
    setFailed("");
    setDone(null);
  };

  if (done) {
    return (
      <div className="pt-done" role="status">
        {/* the application flying into the tick as it arrives (decoration, gone once it has played) */}
        <span className="pt-sent" aria-hidden="true">
          <Send />
        </span>
        <span className="ok">
          <Check />
        </span>
        <h3 ref={thanks} tabIndex={-1}>
          {done.name ? `Thanks, ${done.name}.` : "Thanks."}
          <br />
          <span className="g2">Your Application Is In.</span>
        </h3>
        <p>
          Habib will reply to <b>{done.email}</b> within one business day.
        </p>
        <dl>
          <div>
            <dt>Program</dt>
            <dd>{done.program}</dd>
          </div>
          <div>
            <dt>You Are A</dt>
            <dd>{done.role}</dd>
          </div>
        </dl>
        <div className="bt">
          <a className="btn btn-forest" href={SITE.links.bookCall} target="_blank" rel="noopener noreferrer">
            Book A Partner Call
            <span className="ic ph">
              <Image src={founderHabibFace} alt="" sizes="40px" />
            </span>
          </a>
          <button type="button" className="again" onClick={reset}>
            Start A New Application
            <svg aria-hidden="true">
              <use href="#i-arrow-right" />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate aria-busy={sending} aria-label="Partner application" className={switched ? "sw" : undefined}>
      <span className="pt-fl" id="p-prog-l">
        Which Program?
      </span>
      <div className="pt-seg pt-prog" role="radiogroup" aria-labelledby="p-prog-l">
        {PARTNER_PROGRAMS.map((p) => {
          const on = program === p.key;
          return (
            <button
              key={p.key}
              type="button"
              role="radio"
              id={`p-prog-${p.key}`}
              className={on ? "on" : undefined}
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              onClick={() => setProgram(p.key)}
              onKeyDown={onProgramKey}
            >
              <svg aria-hidden="true">
                <use href={`#i-${p.icon}`} />
              </svg>
              {p.name}
            </button>
          );
        })}
      </div>
      <div className="pt-g2">
        <div className={errors.name ? "pt-in err" : "pt-in"}>
          <label htmlFor="p-name">Your Name</label>
          <input
            id="p-name"
            type="text"
            autoComplete="name"
            placeholder="Jane Carter"
            maxLength={FIELD_MAX.name}
            value={fields.name}
            onChange={set("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby="p-name-e"
            required
          />
          <span className="em" id="p-name-e">
            {errors.name}
          </span>
        </div>
        <div className={errors.email ? "pt-in err" : "pt-in"}>
          <label htmlFor="p-email">Email</label>
          <input
            id="p-email"
            type="email"
            autoComplete="email"
            placeholder="jane@agency.com"
            maxLength={FIELD_MAX.email}
            value={fields.email}
            onChange={set("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby="p-email-e"
            required
          />
          <span className="em" id="p-email-e">
            {errors.email}
          </span>
        </div>
        <div className="pt-in wide">
          <label htmlFor="p-site">
            Company Or Website <em>Optional</em>
          </label>
          <input
            id="p-site"
            type="text"
            autoComplete="organization"
            placeholder="youragency.com"
            maxLength={FIELD_MAX.site}
            value={fields.site}
            onChange={set("site")}
          />
        </div>
        {/* left empty by people; bots fill it in. Its name and label are ones autofill never fills */}
        <div className="pt-hp" aria-hidden="true">
          <label htmlFor="p-nxhp">Leave this field empty</label>
          <input id="p-nxhp" name="nx_hp" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
        </div>
      </div>

      <span className="pt-fl" id="p-role-l">
        You Are A <em>Pick one</em>
      </span>
      <div className="pt-chs" role="group" aria-labelledby="p-role-l">
        {PARTNER_ROLES.map((name) => (
          <button
            key={name}
            type="button"
            className={role === name ? "on" : undefined}
            aria-pressed={role === name}
            onClick={() => setRole(role === name ? "" : name)}
          >
            {name}
          </button>
        ))}
      </div>

      {program === "white-label" ? (
        <>
          <span className="pt-fl" id="p-svc-l">
            Services You Want To Offer <em>Pick any</em>
          </span>
          <div className="pt-chs" role="group" aria-labelledby="p-svc-l">
            {PARTNER_OFFER_SERVICES.map((name) => (
              <button
                key={name}
                type="button"
                className={services.includes(name) ? "on" : undefined}
                aria-pressed={services.includes(name)}
                onClick={() => setServices((list) => toggle(list, name))}
              >
                <Check />
                {name}
              </button>
            ))}
          </div>
          <span className="pt-fl" id="p-vol-l">
            Projects You Expect A Quarter <em>Optional</em>
          </span>
          <div className="pt-chs" role="group" aria-labelledby="p-vol-l">
            {PARTNER_VOLUMES.map((name) => (
              <button
                key={name}
                type="button"
                className={volume === name ? "on" : undefined}
                aria-pressed={volume === name}
                onClick={() => setVolume(volume === name ? "" : name)}
              >
                {name}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <span className="pt-fl" id="p-ch-l">
            How Will You Refer Clients? <em>Pick any</em>
          </span>
          <div className="pt-chs" role="group" aria-labelledby="p-ch-l">
            {PARTNER_CHANNELS.map((name) => (
              <button
                key={name}
                type="button"
                className={channels.includes(name) ? "on" : undefined}
                aria-pressed={channels.includes(name)}
                onClick={() => setChannels((list) => toggle(list, name))}
              >
                <Check />
                {name}
              </button>
            ))}
          </div>
        </>
      )}

      <div className={errors.message ? "pt-in wide err" : "pt-in wide"}>
        <label htmlFor="p-msg">
          Anything Else <em>Optional</em>
        </label>
        <textarea
          id="p-msg"
          placeholder={PARTNER_MESSAGE_PROMPT[program]}
          value={fields.message}
          onChange={set("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "p-msg-e" : undefined}
        />
        {errors.message && (
          <span className="em" id="p-msg-e">
            {errors.message}
          </span>
        )}
      </div>
      {failed && (
        <p className="pt-fail" role="alert" ref={alert} tabIndex={-1}>
          {failed} You can send the same application on{" "}
          <a href={whatsapp()} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>{" "}
          or email <a href={SITE.links.email}>{SITE.email}</a>.
        </p>
      )}
      <div className="pt-sb">
        <p>
          <svg aria-hidden="true">
            <use href="#i-shield-check" />
          </svg>
          <span>
            Your details stay private. See our <Link href={ROUTES.privacy}>Privacy Policy</Link>.
          </span>
        </p>
        {/* a plain button until the scripts are in: pressed earlier, the browser would send the form itself and empty it */}
        <button type={ready ? "submit" : "button"} className="btn btn-forest" aria-disabled={sending || undefined}>
          {sending ? "Sending…" : "Send Application"}
          <span className="ic">
            <svg aria-hidden="true">
              <use href="#i-send" />
            </svg>
          </span>
        </button>
      </div>
    </form>
  );
}
