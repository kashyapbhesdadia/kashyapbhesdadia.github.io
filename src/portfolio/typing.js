// Plans the typing: which finger presses which key, and when.
// The plan runs for 13 seconds and then repeats. TypedCode.jsx writes the code in the
// same rhythm, and nothing is pressed while the finished code is resting.

export const LOOP = 13;

// When each line of code is being typed, in seconds
export const BUSY = [[0.4, 2], [2.2, 4], [4.2, 4.9], [5.1, 6], [6.2, 7.8], [8, 9], [9.2, 9.6], [9.8, 10.1]];

// Keys of the laptop. Rows go away from the person, columns go along the keyboard.
export const ROWS = [36.2, 39.8, 43.4, 47, 50.6];
export const COLUMNS = Array.from({ length: 11 }, (_, i) => 34.2 + i * 3.8);
export const KEY = { depth: 3, width: 3.2 };

// Four fingers of each hand: how far to the side, and how long
export const FINGERS = [[-4.8, 7.5], [-1.6, 9.5], [1.6, 9.5], [4.8, 7.5]];
export const HANDS = [
  { name: "far", middle: 40.5, thumb: 1 },
  { name: "near", middle: 69.5, thumb: -1 },
];

// Where a part of a hand is on the desk. The hand turns slightly towards the thumb.
export const onHand = ({ middle, thumb }, x, side, z) => [x + 13, middle + side + (x - 11) * 0.12 * thumb, z];

// "Random" numbers that are the same on every visit, so the plan always fits the drawing
let seed = 20;
const random = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const pick = (list) => list[Math.floor(random() * list.length)];

// A move across the desk, as a move on the picture
const move = (x, y, up = 0) =>
  `transform: translate(${((x - y) * 0.866).toFixed(1)}px, ${((x + y) * 0.5 - up).toFixed(1)}px)`;
const percent = (time) => `${((time / LOOP) * 100).toFixed(2)}%`;
const keyframes = (name, frames) =>
  `@keyframes ${name} { ${frames.map(([time, style]) => `${percent(time)} { ${style}; }`).join(" ")} }`;

function planTyping() {
  // Each hand slides to a new place about every half second
  const places = HANDS.map(() => {
    const list = [];
    for (let time = 0.3; time < 10; time += 0.45 + random() * 0.3) {
      list.push({ time, x: random() * 4.5, y: random() * 6 - 3 });
    }
    return list;
  });
  const placeAt = (hand, time) => places[hand].filter((p) => p.time + 0.12 <= time).at(-1) ?? { x: 0, y: 0 };

  const presses = {}; // finger name -> its key presses
  const lights = {}; // key name -> the times it is pressed
  let last = "";

  for (const [start, end] of BUSY) {
    for (let time = start; time < end; time += 0.1 + random() * 0.09) {
      const free = HANDS.flatMap((_, hand) => FINGERS.map((__, i) => ({ hand, i, name: `${HANDS[hand].name}-${i}` })))
        .filter(({ name }) => name !== last && time - (presses[name]?.at(-1).time ?? -1) > 0.24);
      const finger = pick(free);
      const [side, length] = FINGERS[finger.i];
      const place = placeAt(finger.hand, time);
      const [x, y] = onHand(HANDS[finger.hand], 19 + length, side);
      const tip = { x: x + place.x, y: y + place.y };

      // One of the keys this finger can reach
      const near = ROWS.slice(1).flatMap((rowX, row) => COLUMNS.map((colY, column) => ({
        name: `${row + 1}-${column}`,
        x: rowX + KEY.depth / 2 - tip.x,
        y: colY + KEY.width / 2 - tip.y,
      }))).filter((key) => key.x > -2.4 && key.x < 4.8 && Math.abs(key.y) < 4);
      if (near.length === 0) continue;

      const key = pick(near);
      (presses[finger.name] ??= []).push({ time, x: key.x, y: key.y });
      (lights[key.name] ??= []).push(time);
      last = finger.name;
    }
  }
  return { places, presses, lights };
}

function buildStyles({ places, presses, lights }) {
  const css = [];
  places.forEach((list, hand) => {
    const frames = [[0, move(0, 0)]];
    list.forEach(({ time, x, y }, i) => {
      const before = i ? list[i - 1] : { x: 0, y: 0 };
      frames.push([time, move(before.x, before.y)], [time + 0.12, move(x, y)]);
    });
    const end = list.at(-1);
    frames.push([10.4, move(end.x, end.y)], [10.8, move(0, 0)], [LOOP, move(0, 0)]);
    css.push(keyframes(`hand-${HANDS[hand].name}`, frames));
  });
  Object.entries(presses).forEach(([name, list]) => {
    const frames = [[0, move(0, 0, 0.4)]];
    list.forEach(({ time, x, y }) => {
      frames.push([time - 0.1, move(x * 0.5, y * 0.5, 2.2)], [time, move(x, y, -0.6)], [time + 0.1, move(x * 0.4, y * 0.4, 1)]);
    });
    frames.push([10.5, move(0, 0, 0.4)], [LOOP, move(0, 0, 0.4)]);
    css.push(keyframes(`finger-${name}`, frames));
  });
  Object.entries(lights).forEach(([name, times]) => {
    const frames = [[0, "opacity: 0"]];
    times.filter((time, i) => i === 0 || time - times[i - 1] > 0.25).forEach((time) => {
      frames.push([time - 0.03, "opacity: 0"], [time, "opacity: 1"], [time + 0.18, "opacity: 0"]);
    });
    frames.push([LOOP, "opacity: 0"]);
    css.push(keyframes(`key-${name}`, frames));
  });
  return css.join("\n");
}

const plan = planTyping();
export const PRESSED_KEYS = Object.keys(plan.lights);
export const TYPING_STYLES = buildStyles(plan);
