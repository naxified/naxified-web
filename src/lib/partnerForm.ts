import { z } from "@/lib/zod";
import { PARTNER_CHANNELS, PARTNER_OFFER_SERVICES, PARTNER_ROLES, PARTNER_VOLUMES } from "@/content/partners/form";
import { PARTNER_PROGRAMS, programName, type ProgramKey } from "@/content/partners/programs";
import { FIELD_MAX } from "@/lib/contactFields";
import { emailField, isTrapped, oneLine, SPAM_MARK, SPAM_NOTE, trapFields } from "@/lib/contactForm";

// The partner application: what the Partnership page's form sends to /api/contact (marked kind "partner"), what
// the server checks, and the email it becomes. Kept free of the DOM and the network so it can be tested. The
// name and email are checked in the browser with checkRequired from contactForm, the same rule as the contact form.

const PROGRAM_KEYS = PARTNER_PROGRAMS.map((program) => program.key) as [ProgramKey, ...ProgramKey[]];

export const partnerSchema = z.object({
  kind: z.literal("partner"),
  program: z.enum(PROGRAM_KEYS),
  name: oneLine(FIELD_MAX.name).pipe(z.string().min(1, "Please add your name.")),
  email: emailField,
  site: oneLine(FIELD_MAX.site).default(""),
  role: z.union([z.enum(PARTNER_ROLES), z.literal("")]).default(""),
  services: z.array(z.enum(PARTNER_OFFER_SERVICES)).max(PARTNER_OFFER_SERVICES.length).default([]),
  volume: z.union([z.enum(PARTNER_VOLUMES), z.literal("")]).default(""),
  channels: z.array(z.enum(PARTNER_CHANNELS)).max(PARTNER_CHANNELS.length).default([]),
  message: z.string().trim().max(FIELD_MAX.message).default(""),
  // the hidden field that catches bots, as on the contact form
  ...trapFields,
});

export type PartnerApplication = z.infer<typeof partnerSchema>;

// Whether a body posted to /api/contact is a partner application rather than a project message.
export function isPartnerApplication(body: unknown): boolean {
  return typeof body === "object" && body !== null && (body as { kind?: unknown }).kind === "partner";
}

// The email Habib receives: a subject that names the applicant and the program, and a plain text body with
// only the answers that belong to that program.
export function partnerEmail(a: PartnerApplication): { subject: string; text: string } {
  const program = programName(a.program);
  const subject = `${isTrapped(a) ? SPAM_MARK : ""}Partner application: ${a.name} (${program})`;
  const list = (items: readonly string[]) => (items.length ? items.join(", ") : "Not chosen yet");
  const rows: [string, string][] = [
    ["Program", program],
    ["Name", a.name],
    ["Email", a.email],
    ["Company", a.site || "Not given"],
    ["You are a", a.role || "Not chosen yet"],
    ...(a.program === "white-label"
      ? ([
          ["Services", list(a.services)],
          ["Projects", a.volume ? `${a.volume} a quarter` : "Not chosen yet"],
        ] as [string, string][])
      : ([["Referring", list(a.channels)]] as [string, string][])),
  ];
  const text = `${rows.map(([k, v]) => `${(k + ":").padEnd(11)}${v}`).join("\n")}\n\n${a.message || "(No message)"}\n\nSent from the partner application on the Naxified website.${isTrapped(a) ? `\n${SPAM_NOTE}` : ""}`;
  return { subject, text };
}
