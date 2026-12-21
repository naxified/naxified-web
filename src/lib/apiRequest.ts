// Checks shared by the public POST routes (the forms, the error reporter), before any work is done. Kept free of
// Next.js so they can be tested with plain Request objects.

// A browser always sends Origin on a POST. One from another website is refused, so a page elsewhere cannot post the
// forms in a visitor's name. No Origin at all means a script or a test, which the rate limit already covers.
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

// The forms send JSON. Anything else (a plain-text post from another page, which skips the browser's cross-site
// check) is refused.
export function isJson(request: Request): boolean {
  return (request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json");
}

export type BodyResult = { ok: true; text: string } | { ok: false; status: 400 | 413 };

// The body as text, read only up to maxBytes: a larger one is refused (413) without being read whole into memory.
export async function readBody(request: Request, maxBytes: number): Promise<BodyResult> {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > maxBytes) return { ok: false, status: 413 };
  if (!request.body) return { ok: true, text: "" };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel().catch(() => {});
        return { ok: false, status: 413 };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, status: 400 };
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { ok: true, text: new TextDecoder().decode(bytes) };
}
