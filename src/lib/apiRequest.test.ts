import { describe, expect, it } from "vitest";
import { isJson, isSameOrigin, readBody } from "./apiRequest";

const post = (headers: Record<string, string>, body?: BodyInit) => new Request("http://localhost/api/x", { method: "POST", headers, body });

describe("isSameOrigin", () => {
  it("accepts a post from the site's own pages", () => {
    expect(isSameOrigin(post({ origin: "https://naxified.com", host: "naxified.com" }))).toBe(true);
    expect(isSameOrigin(post({ origin: "http://localhost:3200", host: "localhost:3200" }))).toBe(true);
  });

  it("refuses a post from another website", () => {
    expect(isSameOrigin(post({ origin: "https://evil.example", host: "naxified.com" }))).toBe(false);
    expect(isSameOrigin(post({ origin: "null", host: "naxified.com" }))).toBe(false);
  });

  it("lets a call without Origin through (scripts and tests; the rate limit covers them)", () => {
    expect(isSameOrigin(post({ host: "naxified.com" }))).toBe(true);
  });
});

describe("isJson", () => {
  it("accepts JSON only", () => {
    expect(isJson(post({ "content-type": "application/json; charset=utf-8" }))).toBe(true);
    expect(isJson(post({ "content-type": "text/plain" }))).toBe(false);
    expect(isJson(post({}))).toBe(false);
  });
});

describe("readBody", () => {
  it("reads a body within the limit", async () => {
    expect(await readBody(post({}, '{"a":1}'), 100)).toEqual({ ok: true, text: '{"a":1}' });
  });

  it("refuses a body over the limit", async () => {
    expect(await readBody(post({}, "x".repeat(101)), 100)).toEqual({ ok: false, status: 413 });
  });

  it("refuses a declared length over the limit before reading", async () => {
    expect(await readBody(post({ "content-length": "5000" }, "{}"), 100)).toEqual({ ok: false, status: 413 });
  });

  it("counts bytes, not characters", async () => {
    expect((await readBody(post({}, "é".repeat(60)), 100)).ok).toBe(false);
  });
});
