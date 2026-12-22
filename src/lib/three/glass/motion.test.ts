import { describe, expect, it } from "vitest";
import { SERVICE_NAV } from "@/content/navigation";
import { follow } from "./motion";
import { GLASS_OBJECTS, still, turn } from "./objects";

const run = (rate: number, seconds: number) => {
  const spring = { value: 0, speed: 0 };
  let highest = 0;
  for (let i = 0; i < rate * seconds; i++) highest = Math.max(highest, follow(spring, 1, 7, 1 / rate));
  return { ...spring, highest };
};

describe("follow", () => {
  it("settles on its target without passing it", () => {
    const { value, highest } = run(60, 3);
    expect(value).toBeCloseTo(1, 4);
    expect(highest).toBeLessThanOrEqual(1);
  });

  it("moves the same at any frame rate", () => {
    expect(run(144, 0.5).value).toBeCloseTo(run(30, 0.5).value, 6);
  });
});

describe("the menu's glass objects", () => {
  it("has one for every service in the menu", () => {
    expect(GLASS_OBJECTS).toHaveLength(SERVICE_NAV.flatMap((group) => group.links).length);
  });

  it("eases each turn from rest to rest", () => {
    expect(turn(2.3, 2.3, 1.7)).toEqual({ count: 1, progress: 0 });
    expect(turn(2.29, 2.3, 1.7)).toEqual({ count: 0, progress: 1 });
  });

  it("never jumps from one frame to the next", () => {
    for (const { shapes, pieces, pose } of GLASS_OBJECTS) {
      expect(pieces.every((shape) => shapes[shape])).toBe(true);
      let before = pieces.map(still);
      pose(0, before);
      for (let t = 1 / 60; t < 20; t += 1 / 60) {
        const now = pieces.map(still);
        pose(t, now);
        // to the nearest piece of its shape: after a turn of the cube, blocks that look the same change places
        now.forEach((at, i) => {
          const near = before.filter((_, j) => pieces[j] === pieces[i]).map((was) => Math.hypot(at.x - was.x, at.y - was.y, at.z - was.z));
          expect(Math.min(...near)).toBeLessThan(0.05);
        });
        before = now;
      }
    }
  });
});
