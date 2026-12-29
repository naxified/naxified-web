import { z } from "@/lib/zod";
import { CONTACT_BUDGETS, CONTACT_SERVICES } from "@/content/contact/form";
import { EMAIL_ERROR, FIELD_MAX, isEmail, TRAP_FIELD } from "@/lib/contactFields";

// The contact form's message: what the browser sends and the server checks, and the email it becomes. Kept
// free of the DOM and the network so it can be tested.

// A field that must stay on one line (a name, a site, a phone): line breaks and other control characters become a
// space, so nothing a visitor types can add a line to the email's subject or headers.
export const oneLine = (max: number) =>
  z
    .string()
    .max(max * 2)
    .transform((value) => value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim())
    .pipe(z.string().max(max));

export const emailField = z.string().trim().max(FIELD_MAX.email).refine(isEmail, EMAIL_ERROR);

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
  name: oneLine(FIELD_MAX.name).pipe(z.string().min(1, "Please add your name.")),
  email: emailField,
  site: oneLine(FIELD_MAX.site).default(""),
  phone: oneLine(FIELD_MAX.phone).default(""),
  services: z.array(z.enum(CONTACT_SERVICES)).max(CONTACT_SERVICES.length).default([]),
  budget: z.union([z.enum(CONTACT_BUDGETS), z.literal("")]).default(""),
  message: z.string().trim().max(FIELD_MAX.message).default(""),
  ...trapFields,
});

export type ContactMessage = z.infer<typeof contactSchema>;

// The answer to a message the server's check refused: it names the field at fault, not always "name and email".
export function refusal(issues: readonly { path: readonly PropertyKey[] }[]): string {
  const field = issues[0]?.path[0];
  if (field === "name") return `Please check your name (${FIELD_MAX.name} characters at most).`;
  if (field === "email") return EMAIL_ERROR;
  if (field === "site") return `Please shorten your company or website (${FIELD_MAX.site} characters at most).`;
  if (field === "phone") return `Please shorten your phone number (${FIELD_MAX.phone} characters at most).`;
  if (field === "message") return `Please shorten your message (${FIELD_MAX.message.toLocaleString("en-US")} characters at most).`;
  return "Please check your answers and try again.";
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
