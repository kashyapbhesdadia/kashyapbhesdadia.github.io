// Turns a 3D position into a point on an isometric (angled 3D) picture.
// x goes right and down, y goes left and down, z goes up.
export const iso = (x, y, z) =>
  `${(225 + (x - y) * 0.866).toFixed(1)},${(215 + (x + y) * 0.5 - z).toFixed(1)}`;

export const points = (...corners) => corners.map((c) => iso(...c)).join(" ");
