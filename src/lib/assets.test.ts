import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Site rule (asked by the client): every raster image in src/assets is WebP, at its full resolution and
// quality. SVG stays SVG. Convert anything else before adding it.
function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

describe("src/assets", () => {
  it("holds only WebP and SVG images", () => {
    const others = files("src/assets").filter((path) => !/\.(webp|svg)$/i.test(path));
    expect(others).toEqual([]);
  });
});
