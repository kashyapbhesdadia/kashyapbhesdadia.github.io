import { ChairShadow } from "./Chair";
import { castOn, flatten, fromLamp, points, shadowOf } from "./iso";

// By day the shadows at the desk come from the sun behind the window, and at night from the
// lamp. Both lights are set in iso.js, and coding.css shows the right group for the theme.
// Shapes in a group are solid and the group is see-through, so shadows that overlap don't
// get darker.

const DESK = 79; // height of the desk top
const FLOOR = 0;

// All eight corners of a block, with the same numbers as <Box>
const block = (x, y, z, w, d, h) =>
  [x, x + w].flatMap((a) => [y, y + d].flatMap((b) => [[a, b, z], [a, b, z + h]]));

// A flat circle at height z, for round things
const ring = (x, y, z, r) =>
  Array.from({ length: 16 }, (_, i) => [x + Math.cos((i / 8) * Math.PI) * r, y + Math.sin((i / 8) * Math.PI) * r, z]);

const FOREARMS = [
  [[0, 26, 86], [28, 35, 84], [28, 47, 84], [0, 38, 86]],
  [[0, 72, 86], [28, 64, 84], [28, 76, 84], [0, 88, 86]],
];
const NOTEBOOK = block(7, -13, DESK, 24, 28, 2.8);
const LAPTOP = block(19, 29, DESK, 38, 52, 2);
const SCREEN = [[57, 30, 80], [57, 80, 80], [74.4, 30, 113], [74.4, 80, 113]];

const HEAD = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * Math.PI * 2;
  return [-20, 55 + Math.cos(angle) * 15, 150 + Math.sin(angle) * 18];
});

const DESK_PARTS = [
  block(-2, -52, 72, 86, 194, 7),
  block(2, -48, 0, 6, 6, 72), block(74, -48, 0, 6, 6, 72),
  block(2, 132, 0, 6, 6, 72), block(74, 132, 0, 6, 6, 72),
  block(8, -47, 12, 66, 4, 4), block(8, 133, 12, 66, 4, 4),
];

const LEGS = [
  { ground: 229, leg: "M206 170v47", shoe: "M197 214h17l12 7q4 3 3 7h-24q-9-1-9-8z" },
  { ground: 244, leg: "M180 184v48", shoe: "M171 229h17l12 7q4 3 3 7h-24q-9-1-9-8z" },
];

// At night the desk itself keeps the light of the lamp off the floor in front of it.
// Behind it, the chair and the person throw their shadows away from the lamp.
function FloorShadowsAtNight() {
  const desk = [[-2, -52, DESK], [84, -52, DESK], [-2, 142, DESK], [84, 142, DESK]];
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
      <ChairShadow />
      {LEGS.map(({ ground, leg, shoe }) => (
        <g key={ground} transform={`translate(10 25) ${flatten(ground)}`}>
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
      {[...FOREARMS, NOTEBOOK, LAPTOP, SCREEN].map((corners) => (
        <polygon key={corners[0].join()} points={shadowOf(DESK, corners, fromLamp)} />
      ))}
      <polygon points={shadowOf(DESK, [...ring(58, 134, DESK, 8), ...ring(58, 134, 106, 11)], fromLamp)} />
      <ellipse cx="273" cy="126.5" rx="13" ry="6.2" />
    </g>
  );
}

// "arm" and "shade" are the outlines of the lamp
export function DeskShadows({ arm, shade }) {
  return (
    <g clipPath="url(#cd-desk-top)">
      <DeskShadowsAtNight />
      <g className="desk-shadows by-day" filter="url(#cd-shadow-desk)">
        {/* The person: shoulders, neck, head and forearms */}
        <polygon points={shadowOf(DESK, [[-20, 30, DESK], [-20, 80, DESK], [-20, 35, 116], [-20, 75, 116]])} />
        <polygon points={shadowOf(DESK, [[-20, 49, 110], [-20, 61, 110], [-20, 49, 138], [-20, 61, 138]])} />
        <polygon points={shadowOf(DESK, HEAD)} />
        {FOREARMS.map((arm) => <polygon key={arm[0][1]} points={points(...arm.map(castOn(DESK)))} />)}

        {/* Notebook, then the laptop and its open screen */}
        <polygon points={shadowOf(DESK, NOTEBOOK)} />
        <polygon points={shadowOf(DESK, LAPTOP)} />
        <polygon points={shadowOf(DESK, SCREEN)} />

        {/* Coffee */}
        <g transform="translate(14 18)">
          <ellipse cx="146" cy="213" rx="10" ry="4" />
          <g transform={flatten(212)}>
            <path d="M133 187h24l-3.5 25q-8.5 5-17 0z" />
            <ellipse cx="145" cy="186.5" rx="13.5" ry="6" />
          </g>
        </g>

        {/* Lamp, fading towards the shade because that is the furthest from the desk */}
        <ellipse cx="274" cy="126" rx="13" ry="6.4" />
        <g mask="url(#cd-shadow-fade)">
          <g transform={flatten(121)}>
            <path className="shadow-lamp-arm" d={arm} />
            <path d={shade} />
          </g>
        </g>
      </g>
    </g>
  );
}
