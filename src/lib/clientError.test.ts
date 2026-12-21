import { describe, expect, it } from "vitest";
import { AUTO_RELOAD_GAP_MS, describeError, mayAutoReload } from "./clientError";
import { clientErrorSchema } from "./clientErrorSchema";

describe("mayAutoReload", () => {
  it("reloads the first time", () => expect(mayAutoReload(null, 1000)).toBe(true));
  it("does not reload twice in a row", () => expect(mayAutoReload(1000, 1000 + AUTO_RELOAD_GAP_MS - 1)).toBe(false));
  it("reloads again once the gap has passed", () => expect(mayAutoReload(1000, 1001 + AUTO_RELOAD_GAP_MS)).toBe(true));
  it("treats an unreadable mark as none", () => expect(mayAutoReload(Number.NaN, 5)).toBe(true));
});

describe("describeError", () => {
  it("reads an Error and its digest", () => {
    const error = Object.assign(new TypeError("boom"), { digest: "123" });
    expect(describeError(error)).toMatchObject({ name: "TypeError", message: "boom", digest: "123" });
  });
  it("reads a thrown value that is not an Error", () => {
    expect(describeError("plain")).toEqual({ name: "string", message: "plain" });
  });
});

describe("clientErrorSchema", () => {
  const base = { boundary: "page", name: "Error", message: "x", path: "/", reloaded: false };
  it("accepts a report", () => expect(clientErrorSchema.safeParse(base).success).toBe(true));
  it("cuts a long message", () => {
    const parsed = clientErrorSchema.parse({ ...base, message: "a".repeat(900) });
    expect(parsed.message).toHaveLength(500);
  });
  it("refuses an oversized field", () => expect(clientErrorSchema.safeParse({ ...base, message: "a".repeat(1001) }).success).toBe(false));
  it("refuses an unknown boundary", () => expect(clientErrorSchema.safeParse({ ...base, boundary: "x" }).success).toBe(false));
});
