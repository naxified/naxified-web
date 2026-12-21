import { z } from "@/lib/zod";
import { CONTACT_BUDGETS, CONTACT_SERVICES } from "@/content/contact/form";
import { EMAIL } from "@/lib/formFields";

// The browser's helpers (checkRequired, servicesLabel, firstName) live in formFields.ts, free of zod.
export { checkRequired, firstName, servicesLabel, type FieldErrors } from "@/lib/formFields";

// The contact form's message: what the browser sends and the server checks, and the email it becomes. Kept
// free of the DOM and the network so it can be tested.

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please add your name.").max(120),
  email: z.string().trim().regex(EMAIL, "Please enter a valid email address.").max(200),
  site: z.string().trim().max(200).default(""),
  phone: z.string().trim().max(60).default(""),
  services: z.array(z.enum(CONTACT_SERVICES)).max(CONTACT_SERVICES.length).default([]),
  budget: z.union([z.enum(CONTACT_BUDGETS), z.literal("")]).default(""),
  message: z.string().trim().max(5000).default(""),
  // left empty by people; filled in by bots that fill every field
  company: z.string().max(0).default(""),
});

export type ContactMessage = z.infer<typeof contactSchema>;

// The email Habib receives: a subject that names the sender and what they want, and a plain text body.
export function contactEmail(m: ContactMessage): { subject: string; text: string } {
  const wants = m.services.length ? m.services.join(", ") : "Not chosen yet";
  const subject = `New project: ${m.name}${m.services.length ? ` (${m.services.slice(0, 2).join(", ")}${m.services.length > 2 ? " +" + (m.services.length - 2) : ""})` : ""}`;
  const rows: [string, string][] = [
    ["Name", m.name],
    ["Email", m.email],
    ["Company", m.site || "Not given"],
    ["Phone", m.phone || "Not given"],
    ["Services", wants],
    ["Budget", m.budget || "Not chosen yet"],
  ];
  const text = `${rows.map(([k, v]) => `${(k + ":").padEnd(10)}${v}`).join("\n")}\n\n${m.message || "(No message)"}\n\nSent from the contact form on the Naxified website.`;
  return { subject, text };
}
