import { clientErrorSchema } from "@/lib/clientErrorSchema";
import { logger } from "@/lib/logger";

// A page that fell into its error screen (src/app/error.tsx, global-error.tsx) reports what was thrown here, so
// the cause shows in the server log (`docker logs naxified-web-prod`) and not only in one visitor's console.
// Public, so it is small: a few reports per visitor per minute, kept in memory, and short fields only.

const WINDOW_MS = 60 * 1000;
const LIMIT = 5;
const MAX_BYTES = 8 * 1024;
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
  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!allowed(ip, Date.now())) return new Response(null, { status: 429 });

  const raw = await request.text().catch(() => "");
  if (!raw || raw.length > MAX_BYTES) return new Response(null, { status: 400 });
  let body: unknown;
  try {
    body = JSON.parse(raw);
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
