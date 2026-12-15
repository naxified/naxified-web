import { describe, expect, it } from "vitest";
import { magnetPull, shiftedBox } from "./magnet";

const box = { left: 100, top: 200, width: 200, height: 56 };

describe("magnetPull", () => {
  it("does not move when the pointer is on the centre", () => {
    expect(magnetPull(200, 228, box, 0.3, 10)).toEqual({ x: 0, y: 0 });
  });
  it("leans a share of the distance towards the pointer", () => {
    expect(magnetPull(220, 238, box, 0.3, 10)).toEqual({ x: 6, y: 3 });
    expect(magnetPull(180, 218, box, 0.3, 10)).toEqual({ x: -6, y: -3 });
  });
  it("never leans further than the cap", () => {
    expect(magnetPull(300, 256, box, 0.3, 10)).toEqual({ x: 10, y: 8.4 });
    expect(magnetPull(100, 200, box, 0.3, 5)).toEqual({ x: -5, y: -5 });
  });
});

describe("shiftedBox", () => {
  it("moves the box up by the distance scrolled", () => {
    expect(shiftedBox(box, 40)).toEqual({ ...box, top: 160 });
    expect(shiftedBox(box, -10).top).toBe(210);
  });
});
