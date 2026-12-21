"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import founderHabibFace from "@/assets/home/founder/habib-face.webp";
import { CONTACT_BUDGETS, CONTACT_SERVICES } from "@/content/contact/form";
import { SITE } from "@/content/site";
import { checkRequired, firstName, servicesLabel, TRAP_FIELD, type FieldErrors } from "@/lib/formFields";
import { ROUTES } from "@/lib/routes";

type Fields = { name: string; email: string; site: string; phone: string; message: string };
const EMPTY: Fields = { name: "", email: "", site: "", phone: "", message: "" };
type Done = { name: string; email: string; services: string; budget: string };

// The project form from the artboard: name and email required, everything else optional; the services and
// budget pickers drop down. On send it posts to /api/contact, which emails the studio, and turns into the
// thank-you. If the email cannot go out, it says so and offers the same message on WhatsApp.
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

  const set = (key: keyof Fields) => (event: { target: { value: string } }) => {
    const value = event.target.value;
    setFields((f) => ({ ...f, [key]: value }));
    if (key === "name" || key === "email") setErrors((e) => ({ ...e, [key]: undefined }));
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
    const found = checkRequired(fields.name, fields.email);
    setErrors(found);
    if (found.name || found.email) {
      document.getElementById(found.name ? "c-name" : "c-email")?.focus();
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
        <h2>
          Thanks, {done.name}.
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
            <input id="c-site" type="text" autoComplete="organization" placeholder="yourbusiness.com" value={fields.site} onChange={set("site")} />
          </div>
          <div className="xc-f">
            <label htmlFor="c-phone">
              Phone Or WhatsApp <em>Optional</em>
            </label>
            <input id="c-phone" type="tel" autoComplete="tel" placeholder="+1 555 123 4567" value={fields.phone} onChange={set("phone")} />
          </div>
          <div className={open === "svc" ? "xc-f xc-dd open" : "xc-f xc-dd"}>
            <span className="lbl" id="c-svc-l">
              Service Needed <em>Pick any</em>
            </span>
            <button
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
              <ul className="pn" role="listbox" aria-multiselectable="true" aria-labelledby="c-svc-l">
                {CONTACT_SERVICES.map((name) => {
                  const on = picked.includes(name);
                  return (
                    <li
                      key={name}
                      role="option"
                      aria-selected={on}
                      className={on ? "on" : undefined}
                      tabIndex={0}
                      onClick={() => toggle(name)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          toggle(name);
                        } else if (event.key === "Escape") setOpen("");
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
              <ul className="pn" role="listbox" aria-labelledby="c-bud-l">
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
                      tabIndex={0}
                      onClick={pick}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          pick();
                        } else if (event.key === "Escape") setOpen("");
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
          <div className="xc-f wide">
            <label htmlFor="c-msg">
              About Your Project <em>Optional</em>
            </label>
            <textarea
              id="c-msg"
              placeholder="What are you building, who is it for, and when do you need it?"
              value={fields.message}
              onChange={set("message")}
            />
          </div>
          {/* left empty by people; bots fill it in. Its name and label are ones autofill never fills */}
          <div className="xc-hp" aria-hidden="true">
            <label htmlFor="c-nxhp">Leave this field empty</label>
            <input id="c-nxhp" name="nx_hp" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
          </div>
        </div>
        {failed && (
          <p className="xc-fail" role="alert">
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
              Your details stay private. See our{" "}
              <Link prefetch={false} href={ROUTES.privacy}>
                Privacy Policy
              </Link>
              .
            </span>
          </p>
          <button type="submit" className="btn btn-forest" disabled={sending}>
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
