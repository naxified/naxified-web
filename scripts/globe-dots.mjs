// Writes src/content/about/globeDots.ts: evenly spaced points on the globe (a Fibonacci sphere) that fall on
// land. Run once, from an empty folder: npm i world-atlas@2 d3-geo@3 topojson-client@3, then
// node <this file> > dots.txt and paste the line into globeDots.ts. Not part of the build.
import { readFileSync, writeFileSync } from "node:fs";
import { geoContains } from "d3-geo";
import { feature } from "topojson-client";
const topo = JSON.parse(readFileSync("node_modules/world-atlas/land-110m.json", "utf8"));
const land = feature(topo, topo.objects.land);
const N = Number(process.argv[2] || 26000);
const golden = Math.PI * (3 - Math.sqrt(5));
const pts = [];
for (let i = 0; i < N; i++) {
  const y = 1 - (i / (N - 1)) * 2;
  const lat = (Math.asin(y) * 180) / Math.PI;
  const lon = (((((i * golden * 180) / Math.PI) % 360) + 540) % 360) - 180;
  if (lat < -58) continue; // no Antarctica
  if (geoContains(land, [lon, lat])) pts.push([Math.round(lat * 10) / 10, Math.round(lon * 10) / 10]);
}
// compact: "lat,lon;lat,lon;..."
const body = pts.map(([a, b]) => `${a},${b}`).join(";");
writeFileSync("dots.txt", body);
console.log(N, "->", pts.length, "land dots,", body.length, "chars");
