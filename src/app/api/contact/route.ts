import { getEnv } from "@/env";
import { isJson, isSameOrigin, readBody } from "@/lib/apiRequest";
import { contactEmail, contactSchema, isTrapped, refusal } from "@/lib/contactForm";
import { logger } from "@/lib/logger";
import { isPartnerApplication, partnerEmail, partnerSchema } from "@/lib/partnerForm";
import { clientAddress, createRateLimiter } from "@/lib/rateLimit";
import { stagingMark } from "@/lib/siteHost";

// The contact form posts here, and so does the Partnership page's application (marked kind "partner"). Either is
// checked again on the server, then emailed to the studio through Resend, with the visitor's address as the
// reply-to, so Habib can answer straight from his inbox. Without a Resend key it answers 503 and the form offers
// WhatsApp instead.

// A few messages per visitor per ten minutes, kept in memory: enough to stop a script hammering the form on
// this single server, without a store.
const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;
const allowed = createRateLimiter({ limit: 5, windowMs: 10 * MINUTE });
const allowedToday = createRateLimiter({ limit: 12, windowMs: DAY });
// And a ceiling for everyone together, so a flood can neither fill the inbox nor use up the mail service's daily quota
// that real leads need (audit, 29 Dec). A message with the bot trap filled has a far smaller share. Above either the
// answer is the usual "cannot send", which offers the visitor WhatsApp.
const roomThisHour = createRateLimiter({ limit: 40, windowMs: 60 * MINUTE });
const roomToday = createRateLimiter({ limit: 80, windowMs: DAY });
const trappedToday = createRateLimiter({ limit: 5, windowMs: DAY });
const EVERYONE = "all";
// A full message is a few kilobytes (5,000 characters at most); anything far larger is not a message.
const MAX_BYTES = 64 * 1024;

const CANNOT_SEND = "The form cannot send right now.";

export async function POST(request: Request) {
  const env = getEnv();
  if (!isSameOrigin(request)) return Response.json({ error: "The message could not be read." }, { status: 403 });
  const now = Date.now();
  const visitor = clientAddress(request.headers);
  if (!allowed(visitor, now)) {
    return Response.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }
  if (!isJson(request)) return Response.json({ error: "The message could not be read." }, { status: 415 });

  const read = await readBody(request, MAX_BYTES);
  if (!read.ok) return Response.json({ error: "The message could not be read." }, { status: read.status });
  let body: unknown;
  try {
    body = JSON.parse(read.text);
  } catch {
    return Response.json({ error: "The message could not be read." }, { status: 400 });
  }

  let mail: { replyTo: string; subject: string; text: string; sent: string; details: { trapped: boolean; [key: string]: unknown } };
  if (isPartnerApplication(body)) {
    const parsed = partnerSchema.safeParse(body);
    if (!parsed.success) return Response.json({ error: refusal(parsed.error.issues) }, { status: 422 });
    const application = parsed.data;
    mail = {
      replyTo: application.email,
      ...partnerEmail(application),
      sent: "contact: partner application sent",
      details: { program: application.program, hasRole: Boolean(application.role), trapped: isTrapped(application) },
    };
  } else {
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) return Response.json({ error: refusal(parsed.error.issues) }, { status: 422 });
    const message = parsed.data;
    mail = {
      replyTo: message.email,
      ...contactEmail(message),
      sent: "contact: message sent",
      details: { services: message.services.length, hasBudget: Boolean(message.budget), trapped: isTrapped(message) },
    };
  }

  if (!env.RESEND_API_KEY) {
    logger.error("contact: RESEND_API_KEY is not set; the message was not sent");
    return Response.json({ error: CANNOT_SEND }, { status: 503 });
  }

  if (!allowedToday(visitor, now)) {
    return Response.json({ error: "Too many messages today. Please try again tomorrow." }, { status: 429 });
  }
  if ((mail.details.trapped && !trappedToday(EVERYONE, now)) || !roomThisHour(EVERYONE, now) || !roomToday(EVERYONE, now)) {
    logger.error("contact: too many messages in all; this one was not sent", { trapped: mail.details.trapped });
    return Response.json({ error: CANNOT_SEND }, { status: 503 });
  }

  // A message sent from staging says so, so a test never reads like a real lead.
  const subject = `${stagingMark(request.headers.get("host"))}${mail.subject}`;
  const { replyTo, text } = mail;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.CONTACT_FROM, to: [env.CONTACT_TO], reply_to: replyTo, subject, text }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      logger.error("contact: Resend refused the message", { status: response.status });
      return Response.json({ error: CANNOT_SEND }, { status: 502 });
    }
  } catch (error) {
    logger.error("contact: could not reach Resend", { reason: error instanceof Error ? error.name : "unknown" });
    return Response.json({ error: CANNOT_SEND }, { status: 502 });
  }

  logger.info(mail.sent, mail.details);
  return Response.json({ ok: true });
}
