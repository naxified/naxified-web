import { describe, expect, it } from "vitest";
import { stagingMark } from "./siteHost";

describe("stagingMark", () => {
  it("leaves mail from the live site unmarked", () => {
    expect(stagingMark("naxified.com")).toBe("");
    expect(stagingMark("www.naxified.com")).toBe("");
    expect(stagingMark(null)).toBe("");
  });

  it("marks mail from staging and from test runs", () => {
    expect(stagingMark("naxified.softech.agency")).toBe("[Staging] ");
    expect(stagingMark("localhost:3200")).toBe("[Test] ");
  });
});
