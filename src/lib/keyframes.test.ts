import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Every page loads the Home stylesheet, then its own folder in src/styles/. Two @keyframes with the same name in
// stylesheets that load together quietly replace each other (the last one wins), so one section ends up playing
// another's animation: Website Design's turning ring once turned off its centre because AI Automation's tools hub
// defined a "tc-turn" of its own. The same name may appear twice only with the same steps.

const STYLES = join(process.cwd(), "src/styles");
const GLOBALS = join(process.cwd(), "src/app/globals.css");
// deliberate replacements, each a fix on top of the canvas's own steps
const REPLACED = new Set(["pScroll"]);

function keyframes(files: string[]): Map<string, Set<string>> {
  const found = new Map<string, Set<string>>();
  for (const file of files) {
    const css = readFileSync(file, "utf8");
    const at = /@keyframes\s+([\w-]+)\s*\{/g;
    for (let match = at.exec(css); match; match = at.exec(css)) {
      // the block runs to its matching brace
      let depth = 1;
      let i = at.lastIndex;
      for (; i < css.length && depth > 0; i++) depth += css[i] === "{" ? 1 : css[i] === "}" ? -1 : 0;
      const body = css
        .slice(at.lastIndex, i - 1)
        .replace(/\s+/g, "")
        .replace(/;}/g, "}");
      const name = match[1]!;
      found.set(name, (found.get(name) ?? new Set()).add(body));
    }
  }
  return found;
}

const cssIn = (dir: string) =>
  readdirSync(join(STYLES, dir))
    .filter((name) => name.endsWith(".css"))
    .map((name) => join(STYLES, dir, name));

describe("animation names", () => {
  const pages = readdirSync(STYLES, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== "home")
    .map((entry) => entry.name);

  for (const page of ["home", ...pages]) {
    it(`gives each animation one set of steps on ${page}`, () => {
      const files = page === "home" ? [GLOBALS, ...cssIn("home")] : [GLOBALS, ...cssIn("home"), ...cssIn(page)];
      const clashes = [...keyframes(files)].filter(([name, bodies]) => bodies.size > 1 && !REPLACED.has(name)).map(([name]) => name);
      expect(clashes).toEqual([]);
    });
  }
});
