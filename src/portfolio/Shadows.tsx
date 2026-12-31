import { ChairShadow } from "./Chair";
import { BOT, flatten, fromLamp, points, shadowOf, MUG, type Place } from "./iso";

// By day the shadows at the desk come from the sun behind the window, and at night from the
// lamp. Both lights are set in iso.ts, and coding.css shows the right group for the theme.
// Shapes in a group are solid and the group is see-through, so shadows that overlap don't
// get darker.

const DESK = 79; // height of the desk top
const FLOOR = 0;

// All eight corners of a block, with the same numbers as <Box>
const block = (x: number, y: number, z: number, w: number, d: number, h: number) =>
  [x, x + w].flatMap((a) => [y, y + d].flatMap((b): Place[] => [[a, b, z], [a, b, z + h]]));

// A flat circle at height z, for round things
const ring = (x: number, y: number, z: number, r: number) =>
  Array.from({ length: 16 }, (_, i): Place => [x + Math.cos((i / 8) * Math.PI) * r, y + Math.sin((i / 8) * Math.PI) * r, z]);

const NOTEBOOK = block(5, -12, DESK, 28, 24, 2.8);
const PEN = block(7, 15.6, DESK, 27, 2.8, 2.6);
const LAPTOP = block(19, 29, DESK, 38, 52, 2);
const SCREEN: Place[] = [[57, 30, 80], [57, 80, 80], [74.4, 30, 113], [74.4, 80, 113]];

// The coaster, the mug and its handle
const [mugX, mugY] = MUG;
const MUG_PARTS: Place[][] = [
  [...ring(mugX, mugY, DESK, 9.8), ...ring(mugX, mugY, 80.4, 9.8)],
  [...ring(mugX, mugY, 80, 6.7), ...ring(mugX, mugY, 97, 7)],
  [[mugX + 5, mugY - 5, 84], [mugX + 8.5, mugY - 8.5, 86], [mugX + 8.5, mugY - 8.5, 92], [mugX + 5, mugY - 5, 94]],
];

// The robot, which can be away (see bot.css)
const ROBOT = [...ring(...BOT, DESK, 5), ...ring(...BOT, 88, 6), ...ring(...BOT, 104, 6)];

const HEAD = Array.from({ length: 16 }, (_, i): Place => {
  const angle = (i / 16) * Math.PI * 2;
  return [-20, 55 + Math.cos(angle) * 15, 150 + Math.sin(angle) * 18];
});

const SHOULDERS: Place[] = [[-20, 30, DESK], [-20, 80, DESK], [-20, 35, 116], [-20, 75, 116]];
const NECK: Place[] = [[-20, 49, 110], [-20, 61, 110], [-20, 49, 138], [-20, 61, 138]];

const DESK_PARTS = [
  block(-2, -52, 72, 86, 194, 7),
  block(2, -48, 0, 6, 6, 72), block(74, -48, 0, 6, 6, 72),
  block(2, 132, 0, 6, 6, 72), block(74, 132, 0, 6, 6, 72),
  block(8, -47, 12, 66, 4, 4), block(8, 133, 12, 66, 4, 4),
];

const LEGS = [
  { left: 216, ground: 254, leg: "M206 170v47", shoe: "M197 214h17l12 7q4 3 3 7h-24q-9-1-9-8z" },
  { left: 190, ground: 269, leg: "M180 184v48", shoe: "M171 229h17l12 7q4 3 3 7h-24q-9-1-9-8z" },
];

// At night the desk itself keeps the light of the lamp off the floor in front of it.
// Behind it, the chair and the person throw their shadows away from the lamp.
function FloorShadowsAtNight() {
  const desk: Place[] = [[-2, -52, DESK], [84, -52, DESK], [-2, 142, DESK], [84, 142, DESK]];
  return (
    <>
      <g className="floor-shadows at-night" filter="url(#cd-shadow-floor)">
        <polygon points={shadowOf(FLOOR, desk, fromLamp)} />
        <polygon points={shadowOf(-15, block(-52, 30, 38, 46, 50, 10), fromLamp)} />
        <polygon points={shadowOf(-15, block(-52, 36, 48, 40, 40, 44), fromLamp)} />
      </g>
      {/* A soft dark spot where something touches the floor */}
      <g className="floor-contact" filter="url(#cd-shadow-floor)">
        {[[2, -48], [74, -48], [2, 132], [74, 132]].map(([x, y]) => (
          <polygon key={`${x}-${y}`} points={points([x - 3, y - 3, 0], [x + 11, y - 3, 0], [x + 11, y + 10, 0], [x - 3, y + 10, 0])} />
        ))}
        <ellipse cx="225" cy="253" rx="22" ry="6" />
        <ellipse cx="199" cy="268" rx="22" ry="6" />
        <ellipse cx="151" cy="246" rx="32" ry="13" />
      </g>
    </>
  );
}

export function FloorShadows() {
  return (
    <>
      <FloorShadowsByDay />
      <FloorShadowsAtNight />
    </>
  );
}

function FloorShadowsByDay() {
  return (
    <g className="floor-shadows by-day" filter="url(#cd-shadow-floor)">
      {DESK_PARTS.map((corners) => <polygon key={corners[0].join()} points={shadowOf(FLOOR, corners)} />)}
      {/* What is on and behind the desk also reaches the floor, past the shadow of the desk */}
      {[SCREEN, MUG_PARTS[1], SHOULDERS, NECK, HEAD].map((corners) => <polygon key={corners[0].join()} points={shadowOf(FLOOR, corners)} />)}
      <polygon className="desk-bot-shadow" points={shadowOf(FLOOR, ROBOT)} />
      <ChairShadow />
      {LEGS.map(({ left, ground, leg, shoe }) => (
        <g key={ground} transform={`${flatten(left, ground)} translate(10 25)`}>
          <path className="shadow-leg" d={leg} />
          <path d={shoe} />
        </g>
      ))}
    </g>
  );
}

// The shade points the light down, so at night the lamp only has a shadow under its base.
// The person sits beside the light, so their shadow falls behind the desk.
function DeskShadowsAtNight() {
  return (
    <g className="desk-shadows at-night" filter="url(#cd-shadow-desk)">
      {[NOTEBOOK, PEN, LAPTOP, SCREEN, ...MUG_PARTS].map((corners) => (
        <polygon key={corners[0].join()} points={shadowOf(DESK, corners, fromLamp)} />
      ))}
      <ellipse cx="273" cy="126.5" rx="13" ry="6.2" />
      <polygon className="desk-bot-shadow" points={shadowOf(DESK, ROBOT, fromLamp)} />
    </g>
  );
}

// "arm" and "shade" are the outlines of the lamp
export function DeskShadows({ arm, shade }: { arm: string; shade: string }) {
  return (
    <g clipPath="url(#cd-desk-top)">
      <DeskShadowsAtNight />
      <g className="desk-shadows by-day" filter="url(#cd-shadow-desk)">
        {/* The person: shoulders, neck and head. The arms are in ArmShadows.tsx. */}
        <polygon points={shadowOf(DESK, SHOULDERS)} />
        <polygon points={shadowOf(DESK, NECK)} />
        <polygon points={shadowOf(DESK, HEAD)} />

        {/* Notebook, then the laptop and its open screen */}
        <polygon points={shadowOf(DESK, NOTEBOOK)} />
        <polygon points={shadowOf(DESK, PEN)} />
        <polygon points={shadowOf(DESK, LAPTOP)} />
        <polygon points={shadowOf(DESK, SCREEN)} />

        {MUG_PARTS.map((corners) => <polygon key={corners[0].join()} points={shadowOf(DESK, corners)} />)}
        <polygon className="desk-bot-shadow" points={shadowOf(DESK, ROBOT)} />

        {/* Lamp, fading towards the shade because that is the furthest from the desk */}
        <ellipse cx="274" cy="126" rx="13" ry="6.4" />
        <g mask="url(#cd-shadow-fade)">
          <g transform={flatten(272, 121)}>
            <path className="shadow-lamp-arm" d={arm} />
            <path d={shade} />
          </g>
        </g>
      </g>
    </g>
  );
}
