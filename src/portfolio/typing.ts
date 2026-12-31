import { CODE } from "./code";
import type { Place, Point } from "./iso";

// Plans the typing: every letter of the code is typed by one press of a finger on a key.
// poseAt() then says where everything is at a moment in time. useTyping.ts draws that,
// so hands, arms, keys and letters are always taken from the same moment.

export type HandName = "far" | "near";
export interface Finger { side: number; length: number; thick: number }
// "middle" is where the hand is along the desk, "thumb" the side its thumb is on: 1 or -1
export interface Hand { name: HandName; middle: number; thumb: number }
// The points of an arm on the picture
export interface Arm { shoulder: Point; elbow: Point; wrist: Point }
// How far the tip of a finger is moved: x, y and up
export type Shift = Place;
// Where everything is at one moment
export interface Pose {
  transforms: Record<string, string>;
  tips: Record<string, Shift>;
  flashes: Record<string, string>;
  letters: number[];
}

// Keys of the laptop. Rows go away from the person, columns go along the keyboard.
export const ROWS = [36.2, 39.8, 43.4, 47, 50.6];
export const COLUMNS = Array.from({ length: 11 }, (_, i) => 34.2 + i * 3.8);
export const KEY = { depth: 3, width: 3.2 };

// From the little finger to the index finger: how far to the side, how long, and how thick
const LITTLE_TO_INDEX: Finger[] = [
  { side: -4.9, length: 7.2, thick: 1.2 },
  { side: -1.8, length: 9.4, thick: 1.4 },
  { side: 1.5, length: 10.2, thick: 1.48 },
  { side: 4.8, length: 9.2, thick: 1.45 },
];
// The near hand is the other way round, so both index fingers are next to the thumbs
export const FINGERS: Record<HandName, Finger[]> = {
  far: LITTLE_TO_INDEX,
  near: LITTLE_TO_INDEX.map((finger) => ({ ...finger, side: -finger.side })).reverse(),
};
export const THUMB: Finger = { side: 8.2, length: 20.2, thick: 1.42 };
export const HANDS: Hand[] = [
  { name: "far", middle: 40.5, thumb: 1 },
  { name: "near", middle: 69.5, thumb: -1 },
];

// Where a part of a hand is on the desk. The hand turns slightly towards the thumb.
export const onHand = ({ middle, thumb }: Hand, x: number, side: number, z = 0): Place => [x + 13, middle + side + (x - 11) * 0.12 * thumb, z];

// "Random" numbers that are the same on every visit, so the plan always fits the drawing
let seed = 20;
const random = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const pick = <T>(list: T[]) => list[Math.floor(random() * list.length)];

// Each arm swings from the shoulder and stretches a little, so its wrist always follows
// the hand. These are points on the picture. x and y are the same move the hand makes.
export const ARMS: Record<HandName, Arm> = {
  far: { shoulder: [185, 118], elbow: [192, 140], wrist: [213, 161] },
  near: { shoulder: [138, 124], elbow: [147, 164], wrist: [188, 175.5] },
};

// When each letter is typed, in seconds. Slow enough to follow one finger and one key at a time
const LETTER_TIME = 0.23;
const LINE_PAUSE = 0.4;
const LETTERS: { time: number; line: number; count: number; isSpace: boolean }[] = [];
let clock = 0.5;
CODE.forEach(([, words], line) => {
  [...words.map(([word]) => word).join("")].forEach((letter, i) => {
    LETTERS.push({ time: clock, line, count: i + 1, isSpace: letter === " " });
    clock += LETTER_TIME * (0.8 + random() * 0.4);
  });
  clock += LINE_PAUSE;
});
const DONE = clock; // everything is written
const LOOP = Math.ceil(DONE + 3); // then a rest, and it starts again
const CLEAR_AT = LOOP - 0.6; // the finished code is cleared just before that

/* ---------- Hands ---------- */

// Starts and stops softly: turns an even 0 to 1 into a gentle one
const soft = (part: number) => part * part * (3 - 2 * part);

// A hand takes this long to slide to a new place
const SLIDE = 0.24;
const REST = { x: 0, y: 0 };

// Each hand slides to a new place now and then, and rests at the end. In between it stays
// still, so the movement you see is that of the fingers.
interface HandPlace { time: number; x: number; y: number }
const PLACES = Object.fromEntries(HANDS.map(({ name }) => {
  const list: HandPlace[] = [];
  for (let time = 0.3; time < DONE - 0.4; time += 1.3 + random() * 0.9) {
    list.push({ time, x: random() * 3.5, y: random() * 5 - 2.5 });
  }
  return [name, [...list, { time: DONE + 0.1, ...REST }]];
})) as Record<HandName, HandPlace[]>;

// Where a hand is at a moment in time, also in the middle of a slide
function handAt(name: HandName, time: number) {
  const list = PLACES[name];
  const i = list.findLastIndex((place) => place.time <= time);
  if (i < 0) return REST;
  const [from, to] = [list[i - 1] ?? REST, list[i]];
  const part = soft(Math.min((time - to.time) / SLIDE, 1));
  return { x: from.x + (to.x - from.x) * part, y: from.y + (to.y - from.y) * part };
}

/* ---------- Fingers and keys ---------- */

const SPACE_BAR = { name: "space", x: ROWS[0] + KEY.depth * 0.25, y: COLUMNS[3] + 9.2 };
const KEYS = ROWS.slice(1).flatMap((x, row) => COLUMNS.map((y, column) => ({
  name: `${row + 1}-${column}`, x: x + KEY.depth / 2, y: y + KEY.width / 2,
})));
const ALL_FINGERS = HANDS.flatMap((hand) => FINGERS[hand.name].map(({ side, length }, i) => ({ hand, side, length, name: `${hand.name}-${i}` })));
const THUMBS = HANDS.map((hand) => ({ hand, name: `${hand.name}-thumb` }));
const FINGER_REST = 0.5; // a finger needs this long before it can press again

interface Press { time: number; x: number; y: number }
const PRESSES: Record<string, Press[]> = Object.fromEntries([...ALL_FINGERS, ...THUMBS].map(({ name }) => [name, []])); // finger -> its presses
const FLASHES: Record<string, number[]> = {}; // key -> the times it is pressed

let spaces = 0;
LETTERS.forEach(({ time, isSpace }) => {
  if (isSpace) {
    // The thumbs take turns on the space bar
    const { hand, name } = THUMBS[spaces++ % 2];
    const [x] = onHand(hand, THUMB.length, 0);
    PRESSES[name].push({ time, x: SPACE_BAR.x - x - handAt(hand.name, time).x, y: 0 });
    (FLASHES.space ??= []).push(time);
    return;
  }
  // Every key that a rested finger can reach from where its hand is right now
  const choices = ALL_FINGERS
    .filter(({ name }) => time - (PRESSES[name].at(-1)?.time ?? -1) > FINGER_REST)
    .flatMap(({ hand, side, length, name }) => {
      const [x, y] = onHand(hand, 19 + length, side);
      const place = handAt(hand.name, time);
      return KEYS
        .map((key) => ({ finger: name, key: key.name, x: key.x - x - place.x, y: key.y - y - place.y }))
        .filter((reach) => reach.x > -2.4 && reach.x < 3.4 && Math.abs(reach.y) < 2.6)
        .filter((reach) => time - (FLASHES[reach.key]?.at(-1) ?? -1) > FINGER_REST);
    });
  const { finger, key, x, y } = pick(choices);
  PRESSES[finger].push({ time, x, y });
  (FLASHES[key] ??= []).push(time);
});
export const PRESSED_KEYS = Object.keys(FLASHES);

const DOWN = 0.1; // how long a finger stays on a key
const LIFT = 2.6; // how high a finger is raised before it comes down on a key
const HOVER = 0.9; // how high it waits between two keys

// The path of each finger: time, x, y and height. It lifts, comes down on the key, stays a moment, and lets go.
type Step = [time: number, x: number, y: number, up: number];
const PATHS = Object.fromEntries(Object.entries(PRESSES).map(([name, list]): [string, Step[]] => [name, [
  [0, 0, 0, 0.4],
  ...list.flatMap(({ time, x, y }): Step[] => [[time - 0.24, x * 0.2, y * 0.2, HOVER], [time - 0.09, x * 0.7, y * 0.7, LIFT], [time, x, y, -0.6], [time + DOWN, x, y, -0.6], [time + DOWN + 0.12, x * 0.4, y * 0.4, HOVER]]),
  [DONE + 0.3, 0, 0, 0.4],
  [LOOP, 0, 0, 0.4],
]]));

function fingerAt(name: string, time: number): Shift {
  const path = PATHS[name];
  const next = path.findIndex((step) => step[0] > time);
  if (next < 1) return path.at(-1)!.slice(1) as Shift;
  const [from, to] = [path[next - 1], path[next]];
  const part = soft((time - from[0]) / (to[0] - from[0]));
  return [1, 2, 3].map((i) => from[i] + (to[i] - from[i]) * part) as Shift;
}

// A key is lit only while the finger is on it, so there is never more than one lit key
const flashAt = (name: string, time: number) => {
  const pressed = FLASHES[name].findLast((moment) => moment <= time);
  if (pressed === undefined) return 0;
  return Math.min(Math.max(1 - (time - pressed - DOWN) / 0.05, 0), 1);
};

/* ---------- Everything at one moment ---------- */

const move = (x: number, y: number) => `translate(${((x - y) * 0.866).toFixed(3)} ${((x + y) * 0.5).toFixed(3)})`;

// The arm turns around its shoulder until its wrist is where the hand is
function swing({ shoulder: [left, top], wrist }: Arm, x: number, y: number) {
  const [restX, restY] = [wrist[0] - left, wrist[1] - top];
  const [toX, toY] = [restX + (x - y) * 0.866, restY + (x + y) * 0.5];
  const angle = ((Math.atan2(toY, toX) - Math.atan2(restY, restX)) * 180) / Math.PI;
  const longer = Math.hypot(toX, toY) / Math.hypot(restX, restY);
  return `translate(${left} ${top}) rotate(${angle.toFixed(4)}) scale(${longer.toFixed(5)}) translate(${-left} ${-top})`;
}

// Transforms by name, how far each fingertip is moved, how bright each key is, and how many letters each line has.
// "seconds" is the time since the start; the plan repeats by itself.
export function poseAt(seconds: number): Pose {
  const time = seconds % LOOP;
  const transforms: Pose["transforms"] = {};
  HANDS.forEach(({ name }) => {
    const { x, y } = handAt(name, time);
    transforms[`hand-${name}`] = move(x, y);
    transforms[`arm-${name}`] = swing(ARMS[name], x, y);
  });
  return {
    transforms,
    tips: Object.fromEntries(Object.keys(PATHS).map((name) => [name, fingerAt(name, time)])),
    flashes: Object.fromEntries(PRESSED_KEYS.map((name) => [name, flashAt(name, time).toFixed(2)])),
    letters: lettersAt(time),
  };
}

function lettersAt(time: number) {
  const letters = CODE.map(() => 0);
  if (time < CLEAR_AT) LETTERS.forEach((letter) => { if (letter.time <= time) letters[letter.line] = letter.count; });
  return letters;
}

export const NO_LETTERS = lettersAt(0);
export const ALL_LETTERS = lettersAt(DONE);
