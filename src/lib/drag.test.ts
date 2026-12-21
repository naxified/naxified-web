import { describe, expect, it } from "vitest";
import { CLICK_AFTER_DRAG_MS, isClickFromDrag, isDrag, swipeStep, wrapTime } from "./drag";

describe("isDrag", () => {
  it("treats a small wobble as a click", () => {
    expect(isDrag(3)).toBe(false);
    expect(isDrag(-6)).toBe(false);
  });

  it("treats a longer move either way as a drag", () => {
    expect(isDrag(7)).toBe(true);
    expect(isDrag(-40)).toBe(true);
  });
});

describe("swipeStep", () => {
  it("goes to the next card when dragged left and back when dragged right", () => {
    expect(swipeStep(-120)).toBe(1);
    expect(swipeStep(120)).toBe(-1);
  });

  it("stays put on a short drag", () => {
    expect(swipeStep(-60)).toBe(0);
    expect(swipeStep(20)).toBe(0);
  });
});

describe("wrapTime", () => {
  it("keeps the clock inside one loop", () => {
    expect(wrapTime(1500, 1000)).toBe(500);
    expect(wrapTime(-200, 1000)).toBe(800);
    expect(wrapTime(0, 1000)).toBe(0);
  });

  it("returns 0 for an animation with no duration", () => {
    expect(wrapTime(300, 0)).toBe(0);
  });
});

describe("isClickFromDrag", () => {
  it("swallows the click a mouse fires right after its drag", () => {
    expect(isClickFromDrag(1000, 1010)).toBe(true);
  });
  it("leaves a later tap alone: a finger swipe fires no click of its own", () => {
    expect(isClickFromDrag(1000, 1000 + CLICK_AFTER_DRAG_MS)).toBe(false);
    expect(isClickFromDrag(1000, 4000)).toBe(false);
  });
  it("leaves every click alone when there was no drag", () => {
    expect(isClickFromDrag(null, 1000)).toBe(false);
  });
});
