// A point on the picture, and a 3D position on the isometric grid: x, y and height
export type Point = [left: number, top: number];
export type Place = [x: number, y: number, z: number];
// Moves a 3D position to where its shadow lands on a flat surface at a height
export type Light = (plane: number) => (place: Place) => Place;

// Turns a 3D position into a point on an isometric (angled 3D) picture.
// x goes right and down, y goes left and down, z goes up.
export const iso = (x: number, y: number, z: number) =>
  `${(225 + (x - y) * 0.866).toFixed(1)},${(215 + (x + y) * 0.5 - z).toFixed(1)}`;

export const points = (...corners: Place[]) => corners.map((c) => iso(...c)).join(" ");

// Where the coffee mug stands on the desk (x and y). The mug and its shadows both use this.
export const MUG: Point = [20, 118];

// And where the robot sits
export const BOT: Point = [64, 118];

// The other way round: the 3D position of a point on the picture, when its height is known
export const lift = ([left, top]: Point, z: number): Place => {
  const [difference, sum] = [(left - 225) / 0.866, (top - 215 + z) * 2];
  return [(sum + difference) / 2, (sum - difference) / 2, z];
};

// A smooth line through a list of 3D positions
export function smooth(positions: Place[], closed = false) {
  const p = positions.map((place) => iso(...place).split(",").map(Number) as Point);
  const at = (i: number) => (closed ? p[(i + p.length) % p.length] : p[Math.min(Math.max(i, 0), p.length - 1)]);
  let path = `M${p[0]}`;
  for (let i = 0; i < p.length - (closed ? 0 : 1); i += 1) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const first = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const second = [c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6];
    path += `C${[...first, ...second, ...c].map((n) => n.toFixed(1)).join(" ")}`;
  }
  return closed ? `${path}Z` : path;
}

// The outline of a rounded limb that gets thinner from one end to the other
export function limb([x1, y1]: Point, [x2, y2]: Point, r1: number, r2: number) {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const [nx, ny] = [(y1 - y2) / length, (x2 - x1) / length];
  const at = (x: number, y: number, r: number) => `${(x + nx * r).toFixed(1)} ${(y + ny * r).toFixed(1)}`;
  return `M${at(x1, y1, r1)}A${r1} ${r1} 0 0 1 ${at(x1, y1, -r1)}L${at(x2, y2, -r2)}A${r2} ${r2} 0 0 1 ${at(x2, y2, r2)}Z`;
}

/* ---------- Shadows ---------- */

// Where the sun and moon are in the window, as a point on the picture
export const SUN: Point = [214, 57.7];
const SUN_LENGTH = 0.9; // how long a shadow is for every step up

// Every shadow points straight away from the sun, seen from the spot on the ground below the
// thing that casts it. Left of the sun it falls to the left, and right of it to the right.
const awayFromSun = ([left, top]: Point): Point => {
  const [x, y] = [left - SUN[0], top - SUN[1]];
  const far = Math.hypot(x, y);
  return [(x / far) * SUN_LENGTH, (y / far) * SUN_LENGTH];
};

export const fromSun: Light = (plane) => ([x, y, z]) => {
  const [right, down] = awayFromSun(iso(x, y, plane).split(",").map(Number) as Point).map((move) => move * (z - plane));
  return [x + down + right / 1.732, y + down - right / 1.732, plane];
};

// The bulb of the desk lamp. It is close, so its shadows spread out in all directions,
// and get longer the nearer something is to the height of the bulb.
const BULB: Place = [-2, -28, 124];
export const fromLamp: Light = (plane) => ([x, y, z]) => {
  const longer = z < BULB[2] ? Math.min((BULB[2] - plane) / (BULB[2] - z), 5) : 5;
  return [BULB[0] + (x - BULB[0]) * longer, BULB[1] + (y - BULB[1]) * longer, plane];
};

// Moves a 3D position to where its shadow lands on a flat surface at height "plane"
export const castOn = (plane: number, light: Light = fromSun) => light(plane);

// The same sunlight for a shape that is drawn flat on the picture and stands on the point
// "left, ground": this transform lays the shape down as its own shadow.
export const flatten = (left: number, ground: number) => {
  const [right, down] = awayFromSun([left, ground]);
  return `matrix(1 0 ${-right.toFixed(3)} ${-down.toFixed(3)} ${(right * ground).toFixed(1)} ${((1 + down) * ground).toFixed(1)})`;
};

// The outline of the shadow of a solid shape, from its corners
export function shadowOf(plane: number, corners: Place[], light?: Light) {
  const spots = corners
    .map((corner) => iso(...castOn(plane, light)(corner)).split(",").map(Number) as Point)
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  // Walk along the lower and then the upper edge, and skip every corner that is inside
  const edge = (list: Point[]) => {
    const kept: Point[] = [];
    for (const p of list) {
      while (kept.length > 1) {
        const [a, b] = kept.slice(-2);
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        kept.pop();
      }
      kept.push(p);
    }
    return kept.slice(0, -1);
  };
  return [...edge(spots), ...edge(spots.toReversed())].map((p) => p.join()).join(" ");
}
