import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const send = vi.fn();

async function post(body: unknown, headers: Record<string, string> = {}) {
  const { POST } = await import("./route");
  return POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json", host: "naxified.com", "x-real-ip": "203.0.113.1", ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

const message = { name: "Jane Carter", email: "jane@co.com", message: "A new site." };
const sentMail = () => JSON.parse((send.mock.calls[0]?.[1] as RequestInit).body as string) as { subject: string; text: string; reply_to: string };

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
    vi.stubEnv("LOG_LEVEL", "silent");
    vi.stubEnv("RESEND_API_KEY", "re_test_key_123");
    send.mockReset().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", send);
  });

  it("emails a valid message with the visitor as reply-to", async () => {
    const res = await post(message);
    expect(res.status).toBe(200);
    expect(sentMail()).toMatchObject({ subject: "New project: Jane Carter", reply_to: "jane@co.com" });
  });

  it("refuses a bad email without sending", async () => {
    expect((await post({ ...message, email: "a,b@co.com" })).status).toBe(422);
    expect(send).not.toHaveBeenCalled();
  });

  it("sends a message whose bot trap was filled, marked as possible spam", async () => {
    expect((await post({ ...message, nx_hp: "filled" })).status).toBe(200);
    expect(sentMail().subject).toBe("[Possible spam] New project: Jane Carter");
  });

  it("marks mail sent from staging", async () => {
    await post(message, { host: "naxified.softech.agency" });
    expect(sentMail().subject).toBe("[Staging] New project: Jane Carter");
  });

  it("refuses a post from another website, a non-JSON body and a body that is too large", async () => {
    expect((await post(message, { origin: "https://evil.example" })).status).toBe(403);
    expect((await post(JSON.stringify(message), { "content-type": "text/plain" })).status).toBe(415);
    expect((await post({ ...message, message: "x".repeat(70 * 1024) })).status).toBe(413);
    expect(send).not.toHaveBeenCalled();
  });

  it("accepts a post from the site's own page", async () => {
    expect((await post(message, { origin: "https://naxified.com" })).status).toBe(200);
  });

  it("limits each visitor to five messages in ten minutes", async () => {
    const codes = [];
    for (let i = 0; i < 6; i++) codes.push((await post(message)).status);
    expect(codes).toEqual([200, 200, 200, 200, 200, 429]);
    expect((await post(message, { "x-real-ip": "203.0.113.2" })).status).toBe(200);
  });

  it("stops at forty messages an hour from everyone together, and at five with the bot trap filled", async () => {
    const from = (i: number) => ({ "x-real-ip": `198.51.100.${i}` });
    const trapped = [];
    for (let i = 0; i < 6; i++) trapped.push((await post({ ...message, nx_hp: "x" }, from(i))).status);
    expect(trapped).toEqual([200, 200, 200, 200, 200, 503]);
    for (let i = 10; i < 45; i++) expect((await post(message, from(i))).status).toBe(200);
    expect((await post(message, from(60))).status).toBe(503);
    expect(send).toHaveBeenCalledTimes(40);
  });

  it("answers 503 without a mail key and 502 when the mail service refuses", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await post(message)).status).toBe(503);
    vi.resetModules();
    vi.stubEnv("RESEND_API_KEY", "re_test_key_123");
    send.mockResolvedValue(new Response("{}", { status: 422 }));
    expect((await post(message)).status).toBe(502);
  });
});
