import { encodeSignatureHeader, SIGNATURE_HEADER_NAME } from "@sanity/webhook";
import { beforeEach, describe, expect, it, vi } from "vitest";

const revalidateTag = vi.fn();
vi.mock("next/cache", () => ({ revalidateTag }));
vi.mock("server-only", () => ({}));

const SECRET = "a-test-secret-of-16+";

async function call(body: string, signature?: string) {
  const { POST } = await import("./route");
  return POST(new Request("http://localhost/api/revalidate", { method: "POST", body, headers: signature ? { [SIGNATURE_HEADER_NAME]: signature } : {} }));
}

describe("POST /api/revalidate", () => {
  beforeEach(() => {
    vi.resetModules();
    revalidateTag.mockClear();
    vi.stubEnv("SANITY_REVALIDATE_SECRET", SECRET);
  });

  it("refreshes Sanity content for a correctly signed call", async () => {
    const body = JSON.stringify({ _type: "faqItem" });
    const res = await call(body, await encodeSignatureHeader(body, Date.now(), SECRET));
    expect(res.status).toBe(200);
    expect(revalidateTag).toHaveBeenCalledWith("sanity", { expire: 0 });
  });

  it("rejects a call signed with another secret", async () => {
    const body = JSON.stringify({ _type: "faqItem" });
    const res = await call(body, await encodeSignatureHeader(body, Date.now(), "someone-elses-secret"));
    expect(res.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it("rejects an unsigned call", async () => {
    expect((await call("{}")).status).toBe(401);
  });

  it("rejects a copy of an old call", async () => {
    const body = JSON.stringify({ _type: "faqItem" });
    const res = await call(body, await encodeSignatureHeader(body, Date.now() - 2 * 60 * 60 * 1000, SECRET));
    expect(res.status).toBe(401);
    expect(revalidateTag).not.toHaveBeenCalled();
  });

  it("refuses a body far larger than a webhook's", async () => {
    const body = "a".repeat(1024 * 1024 + 1);
    expect((await call(body, await encodeSignatureHeader(body, Date.now(), SECRET))).status).toBe(413);
  });

  it("refuses every call when no secret is configured", async () => {
    vi.stubEnv("SANITY_REVALIDATE_SECRET", "");
    expect((await call("{}")).status).toBe(503);
  });
});
