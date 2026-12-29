import { isSameOrigin, readBody } from "@/lib/apiRequest";
import { clientErrorSchema } from "@/lib/clientErrorSchema";
import { logger } from "@/lib/logger";
import { clientAddress, createRateLimiter } from "@/lib/rateLimit";

// A page that fell into its error screen (src/app/error.tsx, global-error.tsx) reports what was thrown here, so
// the cause shows in the server log (`docker logs naxified-web-prod`) and not only in one visitor's console.
// Public, so it is small: a few reports per visitor per minute, kept in memory, and short fields only.

const allowed = createRateLimiter({ limit: 5, windowMs: 60 * 1000 });
const MAX_BYTES = 8 * 1024;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return new Response(null, { status: 403 });
  if (!allowed(clientAddress(request.headers), Date.now())) return new Response(null, { status: 429 });

  // read no more than MAX_BYTES; the page sends JSON, by beacon or by fetch (which may label it text/plain)
  const read = await readBody(request, MAX_BYTES);
  if (!read.ok) return new Response(null, { status: read.status });
  if (!read.text) return new Response(null, { status: 400 });
  let body: unknown;
  try {
    body = JSON.parse(read.text);
  } catch {
    return new Response(null, { status: 400 });
  }
  const parsed = clientErrorSchema.safeParse(body);
  if (!parsed.success) return new Response(null, { status: 400 });

  const report = parsed.data;
  logger.warn("client-error: a page fell into its error screen", {
    ...report,
    userAgent: (request.headers.get("user-agent") ?? "").slice(0, 300),
  });
  return new Response(null, { status: 204 });
}
