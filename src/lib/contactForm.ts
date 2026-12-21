import { z } from "@/lib/zod";
import { CONTACT_BUDGETS, CONTACT_SERVICES } from "@/content/contact/form";

// The contact form's message: what the browser sends and the server checks, and the email it becomes. Kept
// free of the DOM and the network so it can be tested.

const EMAIL_ERROR = "Please enter a valid email address.";
const isEmail = (value: string) => z.email().safeParse(value).success;

// A field that must stay on one line (a name, a site, a phone): line breaks and other control characters become a
// space, so nothing a visitor types can add a line to the email's subject or headers.
export const oneLine = (max: number) =>
  z
    .string()
    .max(max * 2)
    .transform((value) => value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim())
    .pipe(z.string().max(max));

export const emailField = z.string().trim().max(200).refine(isEmail, EMAIL_ERROR);

// The hidden field that catches bots: people never see it and leave it empty, bots that fill every field fill it. Its
// name and label are ones no browser or password manager autofills (the old "company" was, and a real message was then
// lost). A message with it filled is still delivered, marked as possible spam, so a real lead can never vanish.
// "company" is still read from pages opened before the rename.
export const TRAP_FIELD = "nx_hp";
export const trapFields = {
  [TRAP_FIELD]: z.string().max(500).default(""),
  company: z.string().max(500).optional(),
};

export function isTrapped(m: { nx_hp: string; company?: string }): boolean {
  return Boolean(m.nx_hp || m.company);
}

export const SPAM_MARK = "[Possible spam] ";
export const SPAM_NOTE = "Note: the hidden anti-spam field was filled in, so this may come from a bot.";

export const contactSchema = z.object({
  name: oneLine(120).pipe(z.string().min(1, "Please add your name.")),
  email: emailField,
  site: oneLine(200).default(""),
  phone: oneLine(60).default(""),
  services: z.array(z.enum(CONTACT_SERVICES)).max(CONTACT_SERVICES.length).default([]),
  budget: z.union([z.enum(CONTACT_BUDGETS), z.literal("")]).default(""),
  message: z.string().trim().max(5000).default(""),
  ...trapFields,
});

export type ContactMessage = z.infer<typeof contactSchema>;

export type FieldErrors = Partial<Record<"name" | "email", string>>;

// The two required fields, checked in the browser before sending, with the artboard's wording.
export function checkRequired(name: string, email: string): FieldErrors {
  const errors: FieldErrors = {};
  if (!name.trim()) errors.name = "Please add your name.";
  if (!isEmail(email.trim())) errors.email = EMAIL_ERROR;
  return errors;
}

// The services line the form's picker shows: the first choice and how many more.
export function servicesLabel(picked: readonly string[]): string {
  if (picked.length === 0) return "Select services";
  if (picked.length === 1) return picked[0] ?? "";
  return `${picked[0]} +${picked.length - 1}`;
}

// The visitor's first name, for the thank-you.
export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? "";
}

// The email Habib receives: a subject that names the sender and what they want, and a plain text body.
export function contactEmail(m: ContactMessage): { subject: string; text: string } {
  const wants = m.services.length ? m.services.join(", ") : "Not chosen yet";
  const subject = `${isTrapped(m) ? SPAM_MARK : ""}New project: ${m.name}${m.services.length ? ` (${m.services.slice(0, 2).join(", ")}${m.services.length > 2 ? " +" + (m.services.length - 2) : ""})` : ""}`;
  const rows: [string, string][] = [
    ["Name", m.name],
    ["Email", m.email],
    ["Company", m.site || "Not given"],
    ["Phone", m.phone || "Not given"],
    ["Services", wants],
    ["Budget", m.budget || "Not chosen yet"],
  ];
  const text = `${rows.map(([k, v]) => `${(k + ":").padEnd(10)}${v}`).join("\n")}\n\n${m.message || "(No message)"}\n\nSent from the contact form on the Naxified website.${isTrapped(m) ? `\n${SPAM_NOTE}` : ""}`;
  return { subject, text };
}
