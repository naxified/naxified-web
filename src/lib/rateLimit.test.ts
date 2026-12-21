import { describe, expect, it } from "vitest";
import { clientAddress, createRateLimiter } from "./rateLimit";

describe("createRateLimiter", () => {
  it("allows the limit within the window, then refuses until the window has passed", () => {
    const allow = createRateLimiter({ limit: 3, windowMs: 1000 });
    expect([allow("a", 0), allow("a", 10), allow("a", 20), allow("a", 30)]).toEqual([true, true, true, false]);
    expect(allow("a", 999)).toBe(false);
    expect(allow("a", 1001)).toBe(true);
  });

  it("counts each address on its own", () => {
    const allow = createRateLimiter({ limit: 1, windowMs: 1000 });
    expect(allow("a", 0)).toBe(true);
    expect(allow("b", 0)).toBe(true);
    expect(allow("a", 1)).toBe(false);
  });

  it("keeps a limited address limited when many other addresses arrive", () => {
    const allow = createRateLimiter({ limit: 2, windowMs: 1000, maxKeys: 10 });
    allow("busy", 0);
    allow("busy", 1);
    expect(allow("busy", 2)).toBe(false);
    for (let i = 0; i < 50; i++) allow(`other-${i}`, 3);
    expect(allow("busy", 4)).toBe(false);
  });

  it("drops quiet addresses first when full", () => {
    const allow = createRateLimiter({ limit: 1, windowMs: 100, maxKeys: 2 });
    allow("old", 0);
    allow("active", 150);
    allow("new", 160);
    // "old" went quiet and was dropped, "active" is still counted
    expect(allow("active", 170)).toBe(false);
    expect(allow("old", 170)).toBe(true);
  });
});

describe("clientAddress", () => {
  it("prefers X-Real-IP, then the first X-Forwarded-For address", () => {
    expect(clientAddress(new Headers({ "x-real-ip": "1.1.1.1", "x-forwarded-for": "2.2.2.2" }))).toBe("1.1.1.1");
    expect(clientAddress(new Headers({ "x-forwarded-for": "2.2.2.2, 3.3.3.3" }))).toBe("2.2.2.2");
    expect(clientAddress(new Headers())).toBe("unknown");
  });
});
