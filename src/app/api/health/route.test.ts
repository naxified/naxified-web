import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

async function health() {
  const { GET } = await import("./route");
  const res = GET();
  return { status: res.status, body: (await res.json()) as unknown };
}

describe("GET /api/health", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
  });

  it("answers ok when the settings are valid", async () => {
    expect(await health()).toEqual({ status: 200, body: { status: "ok" } });
  });

  it("answers 503 and names a bad setting, without its value", async () => {
    vi.stubEnv("CONTACT_TO", "not-an-email");
    const { status, body } = await health();
    expect(status).toBe(503);
    expect(body).toEqual({ status: "error", settings: ["CONTACT_TO"] });
    expect(JSON.stringify(body)).not.toContain("not-an-email");
  });
});
