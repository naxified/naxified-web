// Cuts the small pictures that peek out of the folders on /projects: the top of a project's homepage screenshot, at
// the size a folder shows it (about 170px wide, so 480 covers a 2.75x screen). The full screenshots are thousands of
// pixels tall and made the page load up to 4 MB on a phone before a folder was opened (audit, 29 Dec).
//   node scripts/project-peeks.mjs morrow alto tempo ...   (names in src/assets/projects/, without .webp)
// Then add the picture to src/content/projects/peeks.ts.
import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";

// the sharp that Next ships
const sharp = createRequire(createRequire(import.meta.url).resolve("next/package.json"))("sharp");
const WIDTH = 480;
const HEIGHT = 672;

const dir = new URL("../src/assets/projects/", import.meta.url).pathname;
await mkdir(`${dir}peeks`, { recursive: true });
await Promise.all(
  process.argv
    .slice(2)
    .map((name) =>
      sharp(`${dir}${name}.webp`, { limitInputPixels: false })
        .resize({ width: WIDTH })
        .extract({ left: 0, top: 0, width: WIDTH, height: HEIGHT })
        .webp({ quality: 90 })
        .toFile(`${dir}peeks/${name}.webp`),
    ),
);
