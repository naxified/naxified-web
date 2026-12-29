"use client";

import { useEffect, useEffectEvent, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import { CONTACT_BUDGETS, CONTACT_SERVICES } from "@/content/contact/form";
import { SITE } from "@/content/site";
import { checkRequired, FIELD_MAX, firstName, servicesLabel, TRAP_FIELD, type FieldErrors } from "@/lib/contactFields";
import { servicesAsked } from "@/lib/contactLink";
import { keptChoice, keptChoices, openingFields, readDraft, saveDraft } from "@/lib/formDraft";
import { ROUTES } from "@/lib/routes";

type Fields = { name: string; email: string; site: string; phone: string; message: string };
const EMPTY: Fields = { name: "", email: "", site: "", phone: "", message: "" };
type Done = { name: string; email: string; services: string; budget: string };
const INPUTS = { name: "c-name", email: "c-email", site: "c-site", phone: "c-phone", message: "c-msg" } as const;
const DRAFT = "nx-draft-contact";

// The project form from the artboard: name and email required, everything else optional; the services and
// budget pickers drop down. On send it posts to /api/contact, which emails the studio, and turns into the
// thank-you. If the email cannot go out, it says so and offers the same message on WhatsApp. What is typed is kept for
// the tab until it is sent (src/lib/formDraft.ts), and a link that names a service opens the form with it chosen.
export function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [picked, setPicked] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [open, setOpen] = useState<"" | "svc" | "bud">("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const [trap, setTrap] = useState("");
  const svcButton = useRef<HTMLButtonElement>(null);
  const budButton = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);
  const alert = useRef<HTMLParagraphElement>(null);
  const [ready, setReady] = useState(false);
  const opened = useRef(false);

  // The form opens with what the visitor already has: typed before the scripts were in, or left when they went to look
  // at another page.
  const start = useEffectEvent(() => {
    setReady(true);
    opened.current = true;
    const draft = readDraft(DRAFT);
    const inPage = Object.fromEntries(Object.entries(INPUTS).map(([key, id]) => [key, (document.getElementById(id) as HTMLInputElement | null)?.value ?? ""]));
    setFields(openingFields(EMPTY, inPage, draft));
    const asked = [...keptChoices(CONTACT_SERVICES, draft.picked), ...servicesAsked(window.location.search)];
    setPicked(CONTACT_SERVICES.filter((name) => asked.includes(name)));
    setBudget(keptChoice(CONTACT_BUDGETS, draft.budget));
  });
  useEffect(() => {
    const timer = window.setTimeout(start, 0);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (opened.current) saveDraft(DRAFT, done ? null : { ...fields, picked, budget });
  }, [fields, picked, budget, done]);

  // An opened list takes the keyboard to its chosen (or first) option, as a listbox does.
  useEffect(() => {
    if (!open) return;
    const options = [...(list.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [])];
    (options.find((option) => option.getAttribute("aria-selected") === "true") ?? options[0])?.focus();
  }, [open]);

  // Once sent, the thank-you replaces the form: focus goes to its heading, so keyboard and screen reader users
  // hear it instead of landing at the top of the page.
  useEffect(() => {
    if (done) thanks.current?.focus();
  }, [done]);

  // When it could not be sent, focus goes to the line that says so, right before its WhatsApp and email links.
  useEffect(() => {
    if (failed) alert.current?.focus();
  }, [failed]);

  // Up and Down (Home and End) move between the options; Escape closes the list and goes back to its button; Tab
  // leaves it closed.
  const onListKey = (event: KeyboardEvent<HTMLUListElement>) => {
    const options = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="option"]')];
    const at = options.indexOf(document.activeElement as HTMLElement);
    const to =
      event.key === "ArrowDown"
        ? Math.min(at + 1, options.length - 1)
        : event.key === "ArrowUp"
          ? Math.max(at - 1, 0)
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? options.length - 1
              : -1;
    if (to >= 0) {
      event.preventDefault();
      options[to]?.focus();
    } else if (event.key === "Escape") {
      event.preventDefault();
      (open === "svc" ? svcButton : budButton).current?.focus();
      setOpen("");
    } else if (event.key === "Tab") setOpen("");
  };

  const set = (key: keyof Fields) => (event: { target: { value: string } }) => {
    const value = event.target.value;
    setFields((f) => ({ ...f, [key]: value }));
    if (key === "name" || key === "email" || key === "message") setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const toggle = (name: string) => setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));

  // the same message, ready to send on WhatsApp when the email cannot go out
  const whatsapp = () => {
    const text = [
      `Hi Habib, I'm ${fields.name.trim()} (${fields.email.trim()}).`,
      picked.length ? `I'm interested in ${picked.join(", ")}.` : "",
      budget ? `Budget: ${budget}.` : "",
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
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, services: picked, budget, [TRAP_FIELD]: trap }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setFailed(data.error ?? "The form cannot send right now.");
        return;
      }
      setDone({
        name: firstName(fields.name),
        email: fields.email.trim(),
        services: picked.length ? picked.join(", ") : "Not chosen yet",
        budget: budget || "Not chosen yet",
      });
    } catch {
      setFailed("The form cannot send right now.");
    } finally {
      setSending(false);
    }
  };

  const reset = () => {
    setFields(EMPTY);
    setPicked([]);
    setBudget("");
    setErrors({});
    setFailed("");
    setDone(null);
  };

  if (done) {
    return (
      <div className="xc-done" role="status">
        <span className="ok">
          <svg className="ico" aria-hidden="true">
            <use href="#i-check" />
          </svg>
        </span>
        <h2 ref={thanks} tabIndex={-1}>
          {done.name ? `Thanks, ${done.name}.` : "Thanks."}
          <br />
          <span className="xc-it" data-two="">
            Your Message Is In.
          </span>
        </h2>
        <p>
          Habib will reply to <b>{done.email}</b> with next steps.
        </p>
        <dl>
          <div>
            <dt>Interested In</dt>
            <dd>{done.services}</dd>
          </div>
          <div>
            <dt>Budget</dt>
            <dd>{done.budget}</dd>
          </div>
        </dl>
        <div className="bt">
          <a className="btn btn-forest" href={SITE.links.bookCall} target="_blank" rel="noopener noreferrer">
            Book A Free Call
            <span className="ic ph">
              <Image src={founderHabibFace} alt="" sizes="40px" />
            </span>
          </a>
          <button type="button" className="again" onClick={reset}>
            Send Another Message
            <svg className="ico" aria-hidden="true">
              <use href="#i-arrow-right" />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="fh">
        <h2>Tell Us About Your Project</h2>
        <p>Takes about a minute. Only your name and email are required.</p>
      </div>
      <form onSubmit={submit} noValidate aria-busy={sending}>
        {open && <div className="xc-ov" onClick={() => setOpen("")} aria-hidden="true" />}
        <div className="xc-g2 xc-g2b">
          <div className={errors.name ? "xc-f err" : "xc-f"}>
            <label htmlFor="c-name">Your Name</label>
            <input
              id="c-name"
              type="text"
              autoComplete="name"
              placeholder="Jane Carter"
              maxLength={FIELD_MAX.name}
              value={fields.name}
              onChange={set("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby="c-name-e"
              required
            />
            <span className="em" id="c-name-e">
              {errors.name}
            </span>
          </div>
          <div className={errors.email ? "xc-f err" : "xc-f"}>
            <label htmlFor="c-email">Email</label>
            <input
              id="c-email"
              type="email"
              autoComplete="email"
              placeholder="jane@company.com"
              maxLength={FIELD_MAX.email}
              value={fields.email}
              onChange={set("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby="c-email-e"
              required
            />
            <span className="em" id="c-email-e">
              {errors.email}
            </span>
          </div>
          <div className="xc-f">
            <label htmlFor="c-site">
              Company Or Website <em>Optional</em>
            </label>
            <input
              id="c-site"
              type="text"
              autoComplete="organization"
              placeholder="yourbusiness.com"
              maxLength={FIELD_MAX.site}
              value={fields.site}
              onChange={set("site")}
            />
          </div>
          <div className="xc-f">
            <label htmlFor="c-phone">
              Phone Or WhatsApp <em>Optional</em>
            </label>
            <input
              id="c-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 555 123 4567"
              maxLength={FIELD_MAX.phone}
              value={fields.phone}
              onChange={set("phone")}
            />
          </div>
          <div className={open === "svc" ? "xc-f xc-dd open" : "xc-f xc-dd"}>
            <span className="lbl" id="c-svc-l">
              Service Needed <em>Pick any</em>
            </span>
            <button
              ref={svcButton}
              type="button"
              className={picked.length ? "tg has" : "tg"}
              aria-haspopup="listbox"
              aria-expanded={open === "svc"}
              aria-labelledby="c-svc-l c-svc-v"
              onClick={() => setOpen(open === "svc" ? "" : "svc")}
            >
              <span id="c-svc-v">{servicesLabel(picked)}</span>
              <svg className="ico" aria-hidden="true">
                <use href="#i-chevron-down" />
              </svg>
            </button>
            {open === "svc" && (
              <ul ref={list} className="pn" role="listbox" aria-multiselectable="true" aria-labelledby="c-svc-l" onKeyDown={onListKey}>
                {CONTACT_SERVICES.map((name) => {
                  const on = picked.includes(name);
                  return (
                    <li
                      key={name}
                      role="option"
                      aria-selected={on}
                      className={on ? "on" : undefined}
                      tabIndex={-1}
                      onClick={() => toggle(name)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          toggle(name);
                        }
                      }}
                    >
                      <i className="bx">
                        <svg className="ico" aria-hidden="true">
                          <use href="#i-check" />
                        </svg>
                      </i>
                      {name}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          <div className={open === "bud" ? "xc-f xc-dd open" : "xc-f xc-dd"}>
            <span className="lbl" id="c-bud-l">
              Project Budget <em>Optional</em>
            </span>
            <button
              ref={budButton}
              type="button"
              className={budget ? "tg has" : "tg"}
              aria-haspopup="listbox"
              aria-expanded={open === "bud"}
              aria-labelledby="c-bud-l c-bud-v"
              onClick={() => setOpen(open === "bud" ? "" : "bud")}
            >
              <span id="c-bud-v">{budget || "Select a range"}</span>
              <svg className="ico" aria-hidden="true">
                <use href="#i-chevron-down" />
              </svg>
            </button>
            {open === "bud" && (
              <ul ref={list} className="pn" role="listbox" aria-labelledby="c-bud-l" onKeyDown={onListKey}>
                {CONTACT_BUDGETS.map((name) => {
                  const on = budget === name;
                  const pick = () => {
                    setBudget(on ? "" : name);
                    setOpen("");
                  };
                  return (
                    <li
                      key={name}
                      role="option"
                      aria-selected={on}
                      className={on ? "on" : undefined}
                      tabIndex={-1}
                      onClick={pick}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          pick();
                          budButton.current?.focus();
                        }
                      }}
                    >
                      <i className="rd" />
                      {name}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          <div className={errors.message ? "xc-f wide err" : "xc-f wide"}>
            <label htmlFor="c-msg">
              About Your Project <em>Optional</em>
            </label>
            <textarea
              id="c-msg"
              placeholder="What are you building, who is it for, and when do you need it?"
              value={fields.message}
              onChange={set("message")}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "c-msg-e" : undefined}
            />
            {errors.message && (
              <span className="em" id="c-msg-e">
                {errors.message}
              </span>
            )}
          </div>
          {/* left empty by people; bots fill it in. Its name and label are ones autofill never fills */}
          <div className="xc-hp" aria-hidden="true">
            <label htmlFor="c-nxhp">Leave this field empty</label>
            <input id="c-nxhp" name="nx_hp" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
          </div>
        </div>
        {failed && (
          <p className="xc-fail" role="alert" ref={alert} tabIndex={-1}>
            {failed} You can send the same message on{" "}
            <a href={whatsapp()} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>{" "}
            or email <a href={SITE.links.email}>{SITE.email}</a>.
          </p>
        )}
        <div className="xc-sb">
          <p>
            <svg className="ico" aria-hidden="true">
              <use href="#i-shield-check" />
            </svg>
            <span>
              Your details stay private. See our <Link href={ROUTES.privacy}>Privacy Policy</Link>.
            </span>
          </p>
          {/* a plain button until the scripts are in: pressed earlier, the browser would send the form itself and empty it */}
          <button type={ready ? "submit" : "button"} className="btn btn-forest" aria-disabled={sending || undefined}>
            {sending ? "Sending…" : "Send Your Message"}
            <span className="ic">
              <svg aria-hidden="true">
                <use href="#i-send" />
              </svg>
            </span>
          </button>
        </div>
      </form>
    </>
  );
}
