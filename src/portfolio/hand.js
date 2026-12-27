import { iso, limb, smooth } from "./iso";
import { FINGERS, HANDS, onHand, THUMB } from "./typing";

// The shapes of a hand. Every finger stays joined to its knuckle: when the tip goes to a key,
// the joints in between bend, like in a real finger.

const flat = (place) => iso(...place).split(",").map(Number);
const between = (from, to, part) => from.map((v, i) => v + (to[i] - v) * part);

// Joints of a finger from the knuckle to the tip. "shift" is how far the tip is moved: x, y, up.
function joints(hand, finger, [x, y, up]) {
  const { side, length } = finger;
  const knuckle = onHand(hand, 19.6 + (length - 7) * 0.25, side, 86.4);
  const rest = onHand(hand, 19 + length, side, 82.8);
  const tip = [rest[0] + x, rest[1] + y, rest[2] + up];
  // The bones keep their length, so the closer the tip, the higher the middle joint
  const reach = Math.hypot(...tip.map((v, i) => v - knuckle[i]));
  const bones = length * 1.12;
  const height = Math.sqrt(Math.max(bones ** 2 - reach ** 2, 1)) / 2;
  const middle = between(knuckle, tip, 0.48);
  const last = between(knuckle, tip, 0.8);
  return [knuckle, [middle[0], middle[1], middle[2] + height * 0.85], [last[0], last[1], last[2] + height * 0.5], tip];
}

// A thumb comes from the side of the palm and lies flat, with its tip over the space bar
function thumbJoints(hand, [x, y, up]) {
  const { thumb } = hand;
  const tip = onHand(hand, THUMB.length, thumb * THUMB.side, 82.6);
  return [
    onHand(hand, 12.5, thumb * 3.6, 84),
    onHand(hand, 16.6, thumb * 6.6, 84.6),
    [tip[0] + x * 0.6 - 2.6, tip[1] + y * 0.6 - thumb * 0.4, 84 + up * 0.6],
    [tip[0] + x, tip[1] + y, tip[2] + up],
  ];
}

// The drawing of one finger: its outline, its skin and the nail
export function fingerShapes(hand, i, shift) {
  const isThumb = i === "thumb";
  const finger = isThumb ? THUMB : FINGERS[hand.name][i];
  const spots = (isThumb ? thumbJoints(hand, shift) : joints(hand, finger, shift)).map(flat);
  const { thick } = finger;
  const radii = [thick * 1.06, thick, thick * 0.92, thick * 0.8];
  const chain = (grow) => spots.slice(1).map((spot, n) => limb(spots[n], spot, radii[n] + grow, radii[n + 1] + grow)).join("");

  const [, , last, tip] = spots;
  const long = Math.hypot(tip[0] - last[0], tip[1] - last[1]) || 1;
  const [dx, dy] = [(tip[0] - last[0]) / long, (tip[1] - last[1]) / long];
  // The nail is on the upper side of the last part
  const [upX, upY] = [dy * thick * 0.3, -Math.abs(dx) * thick * 0.3 - 0.1];
  const nail = (part) => [tip[0] + dx * part + upX, tip[1] + dy * part + upY];
  return {
    edge: chain(0.34),
    skin: chain(0),
    nail: limb(nail(-thick * 0.5), nail(thick * 0.18), thick * 0.5, thick * 0.46),
  };
}

// The back of the hand: narrow at the wrist, wide at the knuckles
const BACK = [[9.5, -3.3], [13, -4.2], [17, -5.5], [20, -6], [21.3, -4.2], [21.9, -1.6], [21.9, 1.6], [21.3, 4.2], [20, 6], [17, 5.5], [13, 4.2], [9.5, 3.3]];
const layer = (hand, height, grow = 0) =>
  smooth(BACK.map(([x, side]) => onHand(hand, x + grow * 0.3, side + Math.sign(side) * grow, height + (x - 9.5) * 0.12)), true);

export const palmShapes = (hand) => ({
  under: [82.6, 83, 83.4, 83.8, 84.2, 84.6, 85].map((height) => layer(hand, height)).join(""),
  top: layer(hand, 85.4),
  // Skin over the start of each finger, so it grows out of the hand without a line around it
  joins: FINGERS[hand.name].map(({ side, length, thick }) => limb(
    flat(onHand(hand, 16.5, side * 0.85, 86.2)),
    flat(onHand(hand, 19.8 + (length - 7) * 0.25, side, 86.5)),
    thick * 0.9, thick * 1.04,
  )).join(""),
});

const BY_NAME = Object.fromEntries(HANDS.map((hand) => [hand.name, hand]));

// All drawings of the fingers for a pose, by finger name such as "far-2" or "near-thumb"
export const shapesFor = (tips) => Object.fromEntries(Object.entries(tips).map(([name, shift]) => {
  const [hand, i] = name.split("-");
  return [name, fingerShapes(BY_NAME[hand], i === "thumb" ? i : Number(i), shift)];
}));
