import { describe, expect, it } from "vitest";
import { isDrag, swipeStep, wheelTime, wrapTime } from "./drag";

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

describe("wheelTime", () => {
  it("moves the preview clock in step with the wheel", () => {
    // 900px of travel over 9s: 100px of wheel is one second
    expect(wheelTime(2600, 100, 900, 9000, 600)).toBe(3600);
    expect(wheelTime(2600, -100, 900, 9000, 600)).toBe(1600);
  });

  it("stops at the ends of the preview", () => {
    expect(wheelTime(9000, 500, 900, 9000, 600)).toBe(9600);
    expect(wheelTime(1000, -500, 900, 9000, 600)).toBe(600);
  });

  it("lets the page scroll on once the preview is at that end", () => {
    expect(wheelTime(9600, 100, 900, 9000, 600)).toBeNull();
    expect(wheelTime(600, -100, 900, 9000, 600)).toBeNull();
    expect(wheelTime(0, -100, 900, 9000, 600)).toBeNull();
  });

  it("does nothing for a preview that does not move", () => {
    expect(wheelTime(2000, 100, 0, 9000, 600)).toBeNull();
  });
});
