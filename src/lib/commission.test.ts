import { describe, expect, it } from "vitest";
import { commissionEstimate, money, trackFill } from "./commission";

describe("commissionEstimate", () => {
  it("earns the rate on each referral, a year of them and a month on average", () => {
    expect(commissionEstimate(6000, 6, 0.2)).toEqual({ perReferral: 1200, perYear: 7200, perMonth: 600 });
    expect(commissionEstimate(25000, 24, 0.2)).toEqual({ perReferral: 5000, perYear: 120000, perMonth: 10000 });
  });

  it("never goes below zero", () => {
    expect(commissionEstimate(-100, 3, 0.2).perYear).toBe(0);
    expect(commissionEstimate(1000, -2, 0.2).perYear).toBe(0);
  });
});

describe("money", () => {
  it("shows whole dollars with thousands separators", () => {
    expect(money(1200)).toBe("$1,200");
    expect(money(1083.33)).toBe("$1,083");
    expect(money(120000)).toBe("$120,000");
    expect(money(0)).toBe("$0");
  });
});

describe("trackFill", () => {
  it("places the value along the slider's track", () => {
    expect(trackFill(6000, 1000, 25000)).toBe("20.83%");
    expect(trackFill(6, 1, 24)).toBe("21.74%");
    expect(trackFill(1000, 1000, 25000)).toBe("0%");
    expect(trackFill(25000, 1000, 25000)).toBe("100%");
  });

  it("stays on the track", () => {
    expect(trackFill(-5, 1, 24)).toBe("0%");
    expect(trackFill(99, 1, 24)).toBe("100%");
    expect(trackFill(3, 5, 5)).toBe("0%");
  });
});
