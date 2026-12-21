import { revalidateTag } from "next/cache";
import { isValidSignature, SIGNATURE_HEADER_NAME } from "@sanity/webhook";
import { getEnv } from "@/env";
import { logger } from "@/lib/logger";
import { SANITY_TAG } from "@/sanity/client";

// Called by the Sanity webhook on every publish, unpublish or delete. Refreshes all Sanity
// content at once: the site has little of it, and one tag cannot miss a reference.
export async function POST(request: Request) {
  const secret = getEnv().SANITY_REVALIDATE_SECRET;
  if (!secret) return new Response("Revalidation is not configured", { status: 503 });

  const body = await request.text();
  const signature = request.headers.get(SIGNATURE_HEADER_NAME);
  if (!signature || !(await isValidSignature(body, signature, secret))) {
    logger.warn("revalidate: rejected an unsigned or wrongly signed call");
    return new Response("Invalid signature", { status: 401 });
  }

  // Expire at once, so the editor's next reload shows the change ("max" would serve the old page once more). The
  // Next.js docs give this form for a webhook.
  revalidateTag(SANITY_TAG, { expire: 0 });
  logger.info("revalidate: sanity content refreshed");
  return Response.json({ revalidated: [SANITY_TAG] });
}
