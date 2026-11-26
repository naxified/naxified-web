// The arithmetic behind the About page's flat world map, kept free of the DOM so it can be tested. The map is a
// plain (equirectangular) projection in degrees: x runs east from the map's west edge, y south from its top, so
// the SVG's viewBox is the map's own size in degrees.

export type LatLon = { lat: number; lon: number };
export type Bounds = { west: number; east: number; north: number; south: number };
export type Point = { x: number; y: number };

export function mapSize(b: Bounds): { width: number; height: number } {
  return { width: b.east - b.west, height: b.north - b.south };
}

// A place on the map, in degrees from its top-left corner.
export function toMap(p: LatLon, b: Bounds): Point {
  return { x: p.lon - b.west, y: b.north - p.lat };
}

// The same place as a share of the map's width and height (0 to 100), for HTML laid over it.
export function toPercent(p: LatLon, b: Bounds): Point {
  const { width, height } = mapSize(b);
  const m = toMap(p, b);
  return { x: Math.round((m.x / width) * 10000) / 100, y: Math.round((m.y / height) * 10000) / 100 };
}

const RAD = Math.PI / 180;

// The angle between two places on the globe, in degrees.
export function angleBetween(a: LatLon, b: LatLon): number {
  const cos = Math.sin(a.lat * RAD) * Math.sin(b.lat * RAD) + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.cos((a.lon - b.lon) * RAD);
  return Math.acos(Math.min(1, Math.max(-1, cos))) / RAD;
}

// The land as a regular grid of dots, `step` degrees apart, from the scattered land points of the globe: a grid
// point is land when one of them lies within `reach` degrees. Points are bucketed by whole degrees so each grid
// point only looks at its neighbours.
export function landGrid(land: LatLon[], b: Bounds, step: number, reach: number): Point[] {
  const buckets = new Map<string, LatLon[]>();
  for (const p of land) {
    const key = `${Math.floor(p.lat)},${Math.floor(p.lon)}`;
    const list = buckets.get(key);
    if (list) list.push(p);
    else buckets.set(key, [p]);
  }
  const span = Math.ceil(reach) + 1;
  const out: Point[] = [];
  const { width, height } = mapSize(b);
  for (let row = 0; row * step <= height; row++) {
    const lat = b.north - row * step;
    // nearer the poles a degree of longitude is shorter, so look further east and west
    const lonSpan = Math.min(180, Math.ceil(span / Math.max(0.2, Math.cos(lat * RAD))));
    for (let col = 0; col * step <= width; col++) {
      const lon = b.west + col * step;
      let hit = false;
      for (let i = -span; i <= span && !hit; i++) {
        for (let j = -lonSpan; j <= lonSpan && !hit; j++) {
          const list = buckets.get(`${Math.floor(lat) + i},${Math.floor(lon) + j}`);
          if (list) hit = list.some((p) => angleBetween(p, { lat, lon }) <= reach);
        }
      }
      if (hit) out.push({ x: col, y: row });
    }
  }
  return out;
}

// Grid dots as one SVG path of zero-length strokes (drawn as dots with round caps), in grid units.
export function dotsPath(dots: Point[]): string {
  return dots.map((d) => `M${d.x} ${d.y}h0`).join("");
}

// A curved flight from a to b on the map: a quadratic curve whose middle rises towards the top of the map by a
// share of its length (`lift`), never more than `maxLift` degrees.
export function arcPath(a: LatLon, b: LatLon, bounds: Bounds, lift = 0.32, maxLift = 40): string {
  const p = toMap(a, bounds);
  const q = toMap(b, bounds);
  const length = Math.hypot(q.x - p.x, q.y - p.y);
  const rise = Math.min(maxLift, length * lift);
  const c = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 - rise };
  const f = (n: number) => Math.round(n * 10) / 10;
  return `M${f(p.x)} ${f(p.y)}Q${f(c.x)} ${f(c.y)} ${f(q.x)} ${f(q.y)}`;
}

// The globe's land points, stored as "lat,lon;lat,lon;...".
export function parseDots(encoded: string): LatLon[] {
  return encoded.split(";").map((pair) => {
    const [lat, lon] = pair.split(",").map(Number);
    return { lat: lat ?? 0, lon: lon ?? 0 };
  });
}
