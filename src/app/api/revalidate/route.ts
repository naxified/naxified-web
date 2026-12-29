import { revalidateTag } from "next/cache";
import { isValidSignature, SIGNATURE_HEADER_NAME } from "@sanity/webhook";
import { getEnv } from "@/env";
import { readBody } from "@/lib/apiRequest";
import { logger } from "@/lib/logger";
import { SANITY_TAG } from "@/sanity/client";

const MAX_BODY_BYTES = 1024 * 1024;
// A signed call is good for an hour (Sanity tries a failed one again for a while), so a copy of an old one is refused.
const MAX_AGE_MS = 60 * 60 * 1000;

function isFresh(signature: string): boolean {
  const signedAt = Number(/(?:^|,)\s*t=(\d+)/.exec(signature)?.[1]);
  return Math.abs(Date.now() - signedAt) <= MAX_AGE_MS;
}

// Called by the Sanity webhook on every publish, unpublish or delete. Refreshes all Sanity
// content at once: the site has little of it, and one tag cannot miss a reference.
export async function POST(request: Request) {
  const secret = getEnv().SANITY_REVALIDATE_SECRET;
  if (!secret) return new Response("Revalidation is not configured", { status: 503 });

  // an unsigned call is refused before its body is read, and a body is never read past what a webhook sends
  const signature = request.headers.get(SIGNATURE_HEADER_NAME);
  const body = signature ? await readBody(request, MAX_BODY_BYTES) : null;
  if (body && !body.ok) return new Response("Body too large or unreadable", { status: body.status });
  if (!signature || !body || !isFresh(signature) || !(await isValidSignature(body.text, signature, secret))) {
    logger.warn("revalidate: rejected an unsigned or wrongly signed call");
    return new Response("Invalid signature", { status: 401 });
  }

  // Expire at once, so the editor's next reload shows the change ("max" would serve the old page once more). The
  // Next.js docs give this form for a webhook.
  revalidateTag(SANITY_TAG, { expire: 0 });
  logger.info("revalidate: sanity content refreshed");
  return Response.json({ revalidated: [SANITY_TAG] });
}
