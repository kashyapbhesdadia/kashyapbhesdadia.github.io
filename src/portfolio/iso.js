// Turns a 3D position into a point on an isometric (angled 3D) picture.
// x goes right and down, y goes left and down, z goes up.
export const iso = (x, y, z) =>
  `${(225 + (x - y) * 0.866).toFixed(1)},${(215 + (x + y) * 0.5 - z).toFixed(1)}`;

export const points = (...corners) => corners.map((c) => iso(...c)).join(" ");

/* ---------- Shadows ---------- */

// The sun and moon are behind the window, up and to the left of the desk. For every step
// up, a shadow moves this far along x and y, which is down and to the right on the picture.
const LIGHT = [1.013, 0.32];

const fromSun = (plane) => ([x, y, z]) => [x + (z - plane) * LIGHT[0], y + (z - plane) * LIGHT[1], plane];

// The bulb of the desk lamp. It is close, so its shadows spread out in all directions,
// and get longer the nearer something is to the height of the bulb.
const BULB = [-2, -28, 124];
export const fromLamp = (plane) => ([x, y, z]) => {
  const longer = z < BULB[2] ? Math.min((BULB[2] - plane) / (BULB[2] - z), 5) : 5;
  return [BULB[0] + (x - BULB[0]) * longer, BULB[1] + (y - BULB[1]) * longer, plane];
};

// Moves a 3D position to where its shadow lands on a flat surface at height "plane"
export const castOn = (plane, light = fromSun) => light(plane);

// The same light for a shape that is drawn flat on the picture and stands on the line
// y = ground: this transform lays the shape down as its own shadow.
export const flatten = (ground) => {
  const right = (LIGHT[0] - LIGHT[1]) * 0.866;
  const down = (LIGHT[0] + LIGHT[1]) * 0.5;
  return `matrix(1 0 ${-right.toFixed(3)} ${-down.toFixed(3)} ${(right * ground).toFixed(1)} ${((1 + down) * ground).toFixed(1)})`;
};

// The outline of the shadow of a solid shape, from its corners
export function shadowOf(plane, corners, light) {
  const spots = corners
    .map((corner) => iso(...castOn(plane, light)(corner)).split(",").map(Number))
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  // Walk along the lower and then the upper edge, and skip every corner that is inside
  const edge = (list) => {
    const kept = [];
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
