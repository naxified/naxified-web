import { getEnv } from "@/env";
import { contactEmail, contactSchema } from "@/lib/contactForm";
import { logger } from "@/lib/logger";
import { isPartnerApplication, partnerEmail, partnerSchema } from "@/lib/partnerForm";

// The contact form posts here, and so does the Partnership page's application (marked kind "partner"). Either is
// checked again on the server, then emailed to the studio through Resend, with the visitor's address as the
// reply-to, so Habib can answer straight from his inbox. Without a Resend key it answers 503 and the form offers
// WhatsApp instead.

// A few messages per visitor per ten minutes, kept in memory: enough to stop a script hammering the form on
// this single server, without a store.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const recent = new Map<string, number[]>();

function allowed(ip: string, now: number): boolean {
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= LIMIT) {
    recent.set(ip, times);
    return false;
  }
  times.push(now);
  recent.set(ip, times);
  if (recent.size > 5000) recent.clear();
  return true;
}

export async function POST(request: Request) {
  const env = getEnv();
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!allowed(ip, Date.now())) return Response.json({ error: "Too many messages. Please try again in a few minutes." }, { status: 429 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "The message could not be read." }, { status: 400 });
  }
  let mail: { replyTo: string; subject: string; text: string; sent: string; details: Record<string, unknown> };
  if (isPartnerApplication(body)) {
    const parsed = partnerSchema.safeParse(body);
    if (!parsed.success) return refuse(body);
    const application = parsed.data;
    mail = {
      replyTo: application.email,
      ...partnerEmail(application),
      sent: "contact: partner application sent",
      details: { program: application.program, hasRole: Boolean(application.role) },
    };
  } else {
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) return refuse(body);
    const message = parsed.data;
    mail = {
      replyTo: message.email,
      ...contactEmail(message),
      sent: "contact: message sent",
      details: { services: message.services.length, hasBudget: Boolean(message.budget) },
    };
  }

  if (!env.RESEND_API_KEY) {
    logger.error("contact: RESEND_API_KEY is not set; the message was not sent");
    return Response.json({ error: "The form cannot send right now." }, { status: 503 });
  }

  const { replyTo, subject, text } = mail;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.CONTACT_FROM, to: [env.CONTACT_TO], reply_to: replyTo, subject, text }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) {
      logger.error("contact: Resend refused the message", { status: response.status });
      return Response.json({ error: "The form cannot send right now." }, { status: 502 });
    }
  } catch (error) {
    logger.error("contact: could not reach Resend", { reason: error instanceof Error ? error.name : "unknown" });
    return Response.json({ error: "The form cannot send right now." }, { status: 502 });
  }

  logger.info(mail.sent, mail.details);
  return Response.json({ ok: true });
}

// A message that fails the check. A filled honeypot looks like success to the bot, and nothing is sent.
function refuse(body: unknown): Response {
  if (typeof body === "object" && body !== null && "company" in body && (body as { company?: unknown }).company) {
    logger.warn("contact: dropped a message with the honeypot filled");
    return Response.json({ ok: true });
  }
  return Response.json({ error: "Please check your name and email." }, { status: 422 });
}
