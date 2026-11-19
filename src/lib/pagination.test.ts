import { describe, expect, it } from "vitest";
import { clampPage, pageCount, pageSlice } from "./pagination";

describe("pageCount", () => {
  it("rounds up and never drops below one page", () => {
    expect(pageCount(18, 6)).toBe(3);
    expect(pageCount(19, 6)).toBe(4);
    expect(pageCount(5, 6)).toBe(1);
    expect(pageCount(0, 6)).toBe(1);
  });
});

describe("clampPage", () => {
  it("keeps the page inside 1..count", () => {
    expect(clampPage(2, 3)).toBe(2);
    expect(clampPage(0, 3)).toBe(1);
    expect(clampPage(9, 3)).toBe(3);
    expect(clampPage(2.7, 3)).toBe(2);
    expect(clampPage(Number.NaN, 3)).toBe(1);
  });
});

describe("pageSlice", () => {
  it("returns the items of a page, the last one short", () => {
    expect(pageSlice(1, 6, 18)).toEqual([0, 6]);
    expect(pageSlice(3, 6, 18)).toEqual([12, 18]);
    expect(pageSlice(2, 6, 10)).toEqual([6, 10]);
    expect(pageSlice(5, 6, 10)).toEqual([6, 10]);
  });
});
