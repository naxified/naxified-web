// The arithmetic behind the About page's globe, kept free of the DOM so it can be tested. Points are given in
// degrees of latitude and longitude; the globe is seen from straight above `center` (an orthographic view).

export type LatLon = { lat: number; lon: number };
// x right, y up, z towards the viewer, on a globe of radius 1
export type Vec = { x: number; y: number; z: number };

const RAD = Math.PI / 180;

// A point on the globe as seen from above `center`: z > 0 means it is on the side facing the viewer.
export function project(point: LatLon, center: LatLon): Vec {
  const phi = point.lat * RAD;
  const dLambda = (point.lon - center.lon) * RAD;
  const phi0 = center.lat * RAD;
  return {
    x: Math.cos(phi) * Math.sin(dLambda),
    y: Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(dLambda),
    z: Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(dLambda),
  };
}

// A point `t` (0..1) of the way along the arc from a to b: the great circle between them, lifted off the surface
// by up to `lift` (0.2 = a fifth of the radius) at its middle, so the line flies above the globe.
export function arcPoint(a: LatLon, b: LatLon, t: number, center: LatLon, lift: number): Vec {
  const pa = project(a, center);
  const pb = project(b, center);
  const dot = Math.min(1, Math.max(-1, pa.x * pb.x + pa.y * pb.y + pa.z * pb.z));
  const omega = Math.acos(dot);
  const s = Math.sin(omega);
  const wa = s < 1e-6 ? 1 - t : Math.sin((1 - t) * omega) / s;
  const wb = s < 1e-6 ? t : Math.sin(t * omega) / s;
  const h = 1 + lift * Math.sin(Math.PI * t);
  return { x: (wa * pa.x + wb * pb.x) * h, y: (wa * pa.y + wb * pb.y) * h, z: (wa * pa.z + wb * pb.z) * h };
}

// Whether a projected point can be seen: in front of the globe, or lifted far enough out to clear its rim.
export function isVisible(v: Vec): boolean {
  return v.z > 0 || v.x * v.x + v.y * v.y > 1;
}

// The longitude to turn to so a point sits in the middle, taking the short way round from `from`.
export function nearestLon(from: number, target: number): number {
  return from + ((((target - from) % 360) + 540) % 360) - 180;
}

// The land dots, stored as "lat,lon;lat,lon;...".
export function parseDots(encoded: string): LatLon[] {
  return encoded.split(";").map((pair) => {
    const [lat, lon] = pair.split(",").map(Number);
    return { lat: lat ?? 0, lon: lon ?? 0 };
  });
}
