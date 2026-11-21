import { describe, expect, it } from "vitest";
import { boxOnStage, cropInBox } from "./crop";

// The GPA headline: 762 × 237 px at (106, 343) on a 1600 px wide screenshot whose top 900 px show.
const headline = { x: 106, y: 343, w: 762, h: 237 };

describe("boxOnStage", () => {
  it("places the piece in % of the stage", () => {
    expect(boxOnStage(headline, 1600, 900)).toEqual({ left: "6.625%", top: "38.111%", width: "47.625%", height: "26.333%" });
  });
  it("covers the whole stage for the whole view", () => {
    expect(boxOnStage({ x: 0, y: 0, w: 1600, h: 900 }, 1600, 900)).toEqual({ left: "0%", top: "0%", width: "100%", height: "100%" });
  });
});

describe("cropInBox", () => {
  it("lines the picture up inside the piece", () => {
    expect(cropInBox(headline, 1600)).toEqual({ width: "209.974%", left: "-13.911%", top: "-144.726%" });
  });
});
