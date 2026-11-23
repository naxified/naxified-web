import type { CSSProperties } from "react";

// The studio's signature, "Naxified" in one hand, stroke by stroke in the order a pen writes it: the N, the rest of
// the name in one run, the x crossed and the i's dotted, then the flourish underneath. `at` is when each stroke
// starts and `long` how long it takes, in seconds from the start of the signature field (the CSS draws each one
// with stroke-dashoffset; every path has pathLength 1).
const STROKES = [
  { d: "M5 41C7 31 9 19 12 7C16 19 22 31 28 41C30 30 32 18 35 6", at: 0.15, long: 0.3 },
  {
    d: "M47 29C42 25 37 31 39 36C41 40 46 35 47 29C46 34 47 38 51 37C54 36 55 32 57 29C58 33 59 37 63 37C65 36 66 32 67 29C67 33 67 37 71 36C74 33 77 22 79 12C80 6 75 6 75 13C74 24 74 36 73 45C72 50 67 49 69 44C71 39 77 37 82 33C83 31 84 30 85 29C85 33 85 37 89 36C92 35 96 32 96 29C96 26 91 27 91 32C91 37 96 38 100 35C102 33 104 31 104 29C100 25 95 31 97 35C99 39 103 34 105 28C107 21 108 13 108 7C108 17 107 30 109 36C110 38 113 38 117 34",
    at: 0.5,
    long: 0.62,
  },
  { d: "M61 28L55 38", at: 1.14, long: 0.08 },
  { d: "M67 23.5l1-.6", at: 1.24, long: 0.04 },
  { d: "M85 23.5l1-.6", at: 1.3, long: 0.04 },
  { d: "M14 46C46 47 92 45 142 34", at: 1.36, long: 0.3 },
];

export function Signature() {
  return (
    <svg className="sig" viewBox="0 0 150 48" aria-hidden="true">
      <g transform="translate(5 0) skewX(-10)">
        {STROKES.map((stroke) => (
          <path key={stroke.d} d={stroke.d} pathLength={1} style={{ "--a": stroke.at, "--l": stroke.long } as CSSProperties} />
        ))}
      </g>
    </svg>
  );
}
