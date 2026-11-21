import { describe, expect, it } from "vitest";
import { tiltToward } from "./tilt";

describe("tiltToward", () => {
  it("leaves the block flat with the pointer at its centre", () => {
    const flat = tiltToward(50, 40, 100, 80);
    expect(flat.rotateX).toBeCloseTo(0);
    expect(flat.rotateY).toBeCloseTo(0);
  });

  it("brings the side under the pointer towards the viewer, up to the maximum at the edges", () => {
    expect(tiltToward(100, 40, 100, 80, 10).rotateY).toBe(10);
    expect(tiltToward(0, 40, 100, 80, 10).rotateY).toBe(-10);
    expect(tiltToward(50, 0, 100, 80, 10).rotateX).toBe(10);
    expect(tiltToward(50, 80, 100, 80, 10).rotateX).toBe(-10);
  });

  it("never turns further than the maximum, even outside the box", () => {
    expect(tiltToward(400, -50, 100, 80, 8)).toEqual({ rotateX: 8, rotateY: 8 });
  });
});
