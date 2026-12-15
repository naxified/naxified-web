// The favicon's four-tone mark (naxified-symbol-glow.svg), inline so its pieces can light one after another like a
// loader (client request, 14 Dec); colours and the loader in .pg-logo (globals.css). Drawn by the page change curtain
// and by the preloader.
export function BrandMark() {
  return (
    <svg viewBox="0 24.3 98.41 76.9">
      <path className="p1" d="M0 77.36 27.46 29.79 41.23 53.63 13.77 101.2Z" />
      <path className="p2" d="M30.09 82.32 43.94 58.32 68.35 100.59H40.64Z" />
      <path className="p3" d="M57.77 24.91 68.32 43.18 54.47 67.18 30.06 24.91Z" />
      <path className="p4" d="M57.18 71.87 84.65 24.3 98.41 48.14 70.95 95.71Z" />
    </svg>
  );
}
