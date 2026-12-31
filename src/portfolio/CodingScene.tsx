import "./coding.css";
import { useRef } from "react";
import { SwingingArm } from "./Arm";
import ArmShadows from "./ArmShadows";
import BotModel from "./BotModel";
import Box from "./Box";
import Castle, { CastleShadow } from "./Castle";
import { ChairArmrest, ChairBack } from "./Chair";
import { Cloud, SceneryColours, SkyLights, Tree } from "./Scenery";
import TypedCode from "./TypedCode";
import { BOT, iso, limb, points, SUN, type Point } from "./iso";
import { DeskShadows, FloorShadows } from "./Shadows";
import { LidShape, MacbookBase, MacbookLid } from "./Macbook";
import { Mug, MugShape, Steam } from "./Mug";
import { fingerShapes, palmShapes, type FingerPart } from "./hand";
import useLoops from "./useLoops";
import useZooming from "./useZooming";
import { ARMS, FINGERS, HANDS, type Arm, type Hand as HandInfo } from "./typing";

interface GradientProps { id: string; from: string; to: string; vertical?: boolean; flat?: boolean }

function Gradient({ id, from, to, vertical, flat }: GradientProps) {
  return (
    <linearGradient id={`cd-${id}`} x1="0" y1="0" x2={vertical ? 0 : 1} y2={flat ? 0 : 1}>
      <stop offset="0" stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  );
}

function CodeWindow() {
  return (
    <g transform="matrix(1 0.577 0 1.155 390 66)">
      <rect className="window-back" x="8" y="-9" width="130" height="112" rx="7" />
      <rect className="window-side" x="4" y="-4.5" width="130" height="112" rx="7" />
      <rect fill="url(#cd-screen)" width="130" height="112" rx="7" />
      <path className="window-bar" d="M0 15V7q0-7 7-7h116q7 0 7 7v8z" />
      <circle className="code-tomato" cx="9" cy="7.5" r="2.4" />
      <circle className="code-marigold" cx="17" cy="7.5" r="2.4" />
      <circle className="code-teal" cx="25" cy="7.5" r="2.4" />
      <path className="window-tab" d="M36 15V6q0-2 2-2h42q2 0 2 2v9z" />
      <text className="window-title" x="41" y="11.5">Kashyap.tsx</text>
      <path className="window-status" d="M0 104h130v1q0 7-7 7H7q-7 0-7-7z" />
      <path className="window-shine" d="M84 0h22L52 112H30z" />
      <TypedCode />
      <rect className="window-rim" x="0.5" y="0.5" width="129" height="111" rx="6.5" />
    </g>
  );
}

// Sleeves are a darker shape with a lighter one on top, moved towards the light.
// That gives them a round, soft edge without an outline.
// between() finds a point part of the way from one joint to the next.
const between = (from: Point, to: Point, part: number) => from.map((v, i) => v + (to[i] - v) * part) as Point;

// The outlines of both sleeves, used for the arms and for the light on them at night
const SLEEVES = {
  far: "M184 115C190 114.5 194.6 117.4 196.4 123L200 134C200.9 137 202.3 139.6 204.6 142L214 153.2 205.2 162 193 149.5C189.6 146 187.6 143 186.4 139L180 120Z",
  near: "M130 128C130 121.5 134 118.5 139 119 144.5 119.5 147.5 123.5 149 129.5L154.5 152Q156 158 161.5 160L182.2 167.5 179 179.3 150 172Q141 169.5 138 161L131 140Q130 134 130 128z",
};

// The far sleeve is one shape from shoulder to cuff. Only the part to the right of the
// chest shows, which looks as if the arm comes from behind it.
function FarSleeve() {
  return (
    <SwingingArm name="far">
      <path className="sleeve-dark" d={SLEEVES.far} />
      <path className="sleeve-lit" d="M184 115C189 114.5 193 117.4 194.7 123L198.4 134.6C199.3 137.8 200.8 140.4 203 142.8L212.6 154.2 206.6 160.6 194 148C190.8 144.8 189 142 187.9 138.6L181 118Z" />
      <path className="room-night" fill="url(#cd-night)" d={SLEEVES.far} />
    </SwingingArm>
  );
}

function Cuff({ elbow, wrist }: Pick<Arm, "elbow" | "wrist">) {
  const along = (part: number) => between(elbow, wrist, part);
  return (
    <>
      <path className="cuff-dark" d={limb(along(0.8), along(0.94), 6.4, 6)} />
      <path className="cuff" d={limb(along(0.79), along(0.92), 5.4, 5)} />
      <path className="room-night" fill="url(#cd-night)" d={limb(along(0.8), along(0.94), 6.4, 6)} />
    </>
  );
}

// Hair strands: start x, y, bend x, y, end x, y, thickness, and shade.
// Wide locks sweep across and drop down at the far side, thin ones catch the light,
// and the last group is the short side.
type Strand = [x1: number, y1: number, bendX: number, bendY: number, x2: number, y2: number, width: number, shade: string];
const STRANDS: Strand[] = [
  [143, 42, 151, 33.8, 165, 38.5, 1.7, "mid"],
  [149, 38.2, 160, 34, 173, 45, 1.5, "mid"],
  [142.6, 45, 152, 37.5, 167, 45, 1.8, "mid"],
  [153, 41.5, 165, 41, 174, 54, 1.5, "mid"],
  [143.6, 48, 152, 41.8, 165, 49.5, 1.7, "mid"],
  [154, 45.5, 164, 46, 172.2, 59.5, 1.5, "mid"],
  [145, 50.6, 153, 46.5, 163.5, 53, 1.4, "mid"],
  [145, 41.5, 152, 36, 162, 38, 0.6, "light"],
  [153, 37.6, 162, 36.6, 170.5, 43, 0.6, "bright"],
  [145, 44.6, 153, 39.2, 164, 43.6, 0.6, "bright"],
  [157, 42.6, 165.5, 43.6, 172, 51.5, 0.6, "light"],
  [146, 47.6, 153.5, 43, 162.5, 48, 0.6, "light"],
  [157.5, 47, 164.5, 48.4, 170.5, 56, 0.5, "bright"],
  [141, 43, 135.8, 50, 135, 61, 1, "mid"],
  [141.6, 46, 138, 53, 137.2, 64.5, 0.8, "light"],
  [142.4, 49, 140, 56, 139.8, 66, 0.9, "mid"],
];

function Hair() {
  return (
    <g>
      <path className="hair" d="M142.8 68L143.2 60.5Q143.6 56 146 53 151 51.8 156.5 53.6 155.4 52.6 154.6 52.2 160 52.6 164.6 55.6 163.6 54 162.6 53.2 168 55 172.2 60.8 174 57.5 173.4 54.6 175 55.2 175.8 56.2 176 49 173.8 44.2 175 44 176 44.4 173 38.5 167.5 35.8 161 32.8 154 33 145.5 33.6 140 38.8 133.6 45 132.8 54 132.3 63.5 135.5 71.5 137 68 140 68.5 142 69 142.8 68Z" />
      {STRANDS.map(([x1, y1, bx, by, x2, y2, width, shade]) => {
        // Thick in the middle and pointed at both ends, like a lock of hair
        const length = Math.hypot(x2 - x1, y2 - y1);
        const [nx, ny] = [((y1 - y2) / length) * width, ((x2 - x1) / length) * width];
        return (
          <path
            key={`${x1}-${y1}-${x2}`}
            className={`hair-${shade}`}
            d={`M${x1} ${y1}Q${bx + nx} ${by + ny} ${x2} ${y2}Q${bx - nx} ${by - ny} ${x1} ${y1}Z`}
          />
        );
      })}
    </g>
  );
}

function Person() {
  return (
    <g transform="translate(10 25)">
      <g className="coder-body">
        {/* Hoodie */}
        <path fill="url(#cd-shirt)" d="M145 80C143 86.5 137 89 129 91.5 123 93.5 120.5 97 120 103L117 172 178 137 182 101C182 95 179 91.5 174 90 166 88 162 85.5 160.5 80Z" />
        <path className="shirt-shade" d="M178 137l4-36c0-5-2.5-8.5-6-10 1 16-2 34-9 52z" />

        <g className="coder-head" transform="rotate(5 152 90)">
          <path className="neck" d="M145 76h15v15q-7 9-15 1z" />
          <path className="neck-shade" d="M145 80q8 9 15 6v4q-8 4-15-2z" />
          <path fill="url(#cd-skin)" d="M136 58q0-15 17-15 18 0 18 17 0 3 1 5l-1.5 9q-3 15-15 15-14-1-17-16z" />
          {/* Hair */}
          <Hair />
          <path fill="url(#cd-skin)" d="M134 69q3-4 7 0l1 8q-4 4-7-1-2-4-1-7z" />
          <path className="ear-line" d="M136.5 71q3-1 3 4" />
          {/* Face */}
          <path className="brow" d="M148 58.5q5-3 9-.5M162 58.5q4-2 7 .5" />
          <g className="coder-eyes">
            <ellipse className="eye-white" cx="153.5" cy="67" rx="3" ry="2.5" />
            <ellipse className="eye-white" cx="165.5" cy="67.5" rx="2.6" ry="2.5" />
            <circle className="eye" cx="155.1" cy="68.5" r="1.7" />
            <circle className="eye" cx="166.9" cy="68.9" r="1.6" />
            <path className="eyelid" d="M150.3 66.3q3-2.3 6.4 0M162.8 66.8q2.8-2.2 5.5 0" />
          </g>
          <path className="nose" d="M160.5 69q4 6-.5 6.5" />
          <path className="smile" d="M154 80.5q5 4 10-.5" />
          {/* Glasses */}
          <path className="lens" d="M150 62h7q2.5 0 2 3l-.8 5q-.5 3-3.5 3h-3q-3 0-3.5-3l-.6-5q-.4-3 2.4-3zM163.5 62.5h6q2 0 1.7 3l-.7 4.8q-.5 2.7-3 2.7h-2.5q-2.5 0-2.8-2.7l-.7-4.8q-.2-3 2-3z" />
          <path className="frame" d="M159 65.5q1.7-1.2 3 .2M147.5 64.8l-9.5 1.5" />
          <path className="glint" d="M150.5 70l3.5-5.5M164.5 70.5l3-5.5" />
        </g>
      </g>
    </g>
  );
}

const PARTS: FingerPart[] = ["edge", "skin", "nail"];

// "i" is the number of the finger, or "thumb". useTyping.ts redraws these paths as it bends.
function Finger({ hand, i }: { hand: HandInfo; i: number | "thumb" }) {
  const shapes = fingerShapes(hand, i, [0, 0, 0.4]);
  return (
    <g data-finger={`${hand.name}-${i}`}>
      {PARTS.map((part) => <path key={part} data-part={part} className={`finger-${part}`} d={shapes[part]} />)}
    </g>
  );
}

// A hand on the keyboard. Its shapes are in hand.ts and its movement is planned in typing.ts.
function Hand({ hand }: { hand: HandInfo }) {
  const { under, top, joins } = palmShapes(hand);
  return (
    <g data-move={`hand-${hand.name}`}>
      <path className="palm-edge" d={under} />
      <path className="palm-under" d={under} />
      <Finger hand={hand} i="thumb" />
      <path className="palm-edge" d={top} />
      <path className="palm" d={top} />
      {FINGERS[hand.name].map((_, i) => <Finger key={i} hand={hand} i={i} />)}
      <path className="palm" d={joins} />
    </g>
  );
}

// The parts that rest over the desk, so they are drawn after it
function Arms() {
  return (
    <g>
      <clipPath id="cd-past-chest"><path d="M183.5 105V115C188.5 116.5 191.5 120 191.5 126L187.5 162V180H230V105Z" /></clipPath>
      <g clipPath="url(#cd-past-chest)"><FarSleeve /></g>
      <SwingingArm name="far"><Cuff {...ARMS.far} /></SwingingArm>
      <Hand hand={HANDS[0]} />
      <SwingingArm name="near">
        <path className="sleeve-dark" d={SLEEVES.near} />
        <path className="sleeve-lit" d="M130 128C130 121.5 134 118.5 139 119 143.5 119.5 146 123.5 147.3 129L152 151.5Q154 159 160.5 161.3L181.6 168 179.6 176.8 151.5 169Q142.5 166.5 139.6 159L132 138Q130 132 130 128z" />
        <path className="room-night" fill="url(#cd-night)" d={SLEEVES.near} />
        <Cuff {...ARMS.near} />
      </SwingingArm>
      <Hand hand={HANDS[1]} />
    </g>
  );
}

const [SUN_X, SUN_Y] = SUN;

// A German tilt-and-turn window ("Dreh-Kipp-Fenster"): one wing with one handle.
// Handle down: closed. Handle sideways: it opens like a door.
// Handle up, as here: the top of the wing leans into the room to let fresh air in.
function TiltTurnWindow() {
  // The wing, from its top left corner clockwise, and the glass inside it
  const wing = "M70 30H254V160H70Z";
  const glass = "M83 42H241V148H83Z";
  return (
    <g>
      <clipPath id="cd-opening"><rect x="73" y="13" width="178" height="147" /></clipPath>
      <path className="window-niche" d="M60 1H254L259 5V165H60z" />
      <rect className="window-white" x="65" y="5" width="194" height="160" rx="1.5" />

      {/* Outside: the same hill and castle as in the journey */}
      <g clipPath="url(#cd-opening)">
        <rect fill="url(#desk-sky)" x="73" y="13" width="178" height="147" />
        <SkyLights id="desk" x={SUN_X} y={SUN_Y} size={0.965} />
        <Cloud x={106} y={72} size={0.44} />
        <g transform="translate(184 132) scale(0.44)"><Castle /></g>
        <path fill="url(#desk-hill)" d="M60 158C100 150 130 127 192 127S246 126 262 131V170H60z" />
        <path className="hill-line" d="M84 154C120 142 150 137 200 139" />
        <g transform="translate(184 131) scale(0.44)"><CastleShadow /></g>
        <Tree x={90} y={152} size={0.62} sun={SUN_X} />
        <Tree x={105} y={149} size={0.74} sun={SUN_X} />
        <Tree x={118} y={144} size={0.5} kind="oak" sun={SUN_X} />
        <Tree x={178} y={131} size={0.3} kind="oak" sun={SUN_X} />
      </g>
      <path className="pane-shadow" d="M73 160V13h178" />

      {/* The metal arm that holds the tilted wing */}
      <path className="tilt-arm" d="M214 14L226 27" />

      {/* The wing: its upper edge, its frame around the glass, and light on the glass */}
      <path className="wing-shadow" d="M68.5 33V163.5H255.5V33" />
      <path className="wing-top" d="M73 24H251L254 30H70z" />
      <path className="window-wing" fillRule="evenodd" d={wing + glass} />
      <path className="wing-line" d="M79.5 38.5H244.5V151.5H79.5Z" />
      <path className="glass-edge" d={glass} />
      <clipPath id="cd-glass"><path d={glass} /></clipPath>
      <path className="outside-shine" clipPath="url(#cd-glass)" d="M118 40h26L84 142V96zM156 40h9L98 150h-9z" />

      {/* Hinge at the bottom right, handle pointing up on the left */}
      <path className="window-hinge" d="M250 142h5v13h-5z" />
      <rect className="handle-plate" x="72.6" y="84" width="5.6" height="15" rx="2.8" />
      <path className="handle-lever-shadow" d="M76.4 92v-21" />
      <path className="handle-lever" d="M75.4 92v-21" />
      <circle className="handle-knob" cx="75.4" cy="92.5" r="2.3" />
      <path className="window-sill-top" d="M54 165h212l4 6H50z" />
      <path className="window-sill-front" d="M50 171h220v5H50z" />
    </g>
  );
}

// The lamp's arm and shade, used for the lamp and again for its shadow
const LAMP_ARM = "M272 121L283 88 262 66";
const LAMP_SHADE = "M254 58q6-6 13-1l5 5-13 21q-15-3-21-14z";

// Rough notes, written the right way up for the person. The transform lays the page flat:
// words run from the spiral outwards, and the top of the page is away from the person.
function Notes() {
  return (
    <g className="notes" transform={`matrix(-0.866 0.5 -0.866 -0.5 ${iso(30.6, -7, 81.9).replace(",", " ")})`}>
      <path className="note-rule" d="M-0.5 3.6H17.4M-0.5 7.2H17.4M-0.5 10.8H17.4M-0.5 14.4H17.4M-0.5 18H17.4M-0.5 21.6H17.4" />
      <text className="note-title" x="0" y="2.9">To do</text>
      <path className="note-mark" d="M0 3.8Q4 3.2 8.4 3.7" />
      <path className="note-box" d="M0.2 4.7h1.9v1.9H0.2zM0.2 8.3h1.9v1.9H0.2zM0.2 11.9h1.9v1.9H0.2z" />
      <path className="note-mark" d="M0.5 5.5l0.8 0.9 1.7-2.4M0.5 9.1l0.8 0.9 1.7-2.4" />
      <text x="3.6" y="6.6">login page</text>
      <text x="3.6" y="10.2">seat map</text>
      <text x="3.6" y="13.8">fix 401 bug</text>
      {/* A quick sketch of how the app fits together */}
      <path className="note-box" d="M0 16.2h4.4v3.4H0zM6.4 16.2h4.6v3.4H6.4zM13 16.2h4.2v3.4H13zM4.5 17.9h1.7M11.1 17.9h1.7M5.5 17.2l0.8 0.7-0.8 0.7M12.1 17.2l0.8 0.7-0.8 0.7" />
      <text className="note-small" x="2.2" y="18.8" textAnchor="middle">UI</text>
      <text className="note-small" x="8.7" y="18.8" textAnchor="middle">API</text>
      <text className="note-small" x="15.1" y="18.8" textAnchor="middle">DB</text>
    </g>
  );
}

// A click pen lying next to the notebook. It is drawn along a straight line from its button
// to its point, and then turned to lie along the desk.
function Pen() {
  return (
    <g transform={`translate(${iso(7, 17, 80.6)}) rotate(30)`}>
      <rect className="pen-metal" x="-2" y="-0.8" width="2.6" height="1.6" rx="0.7" />
      <rect className="pen-body" x="0" y="-1.6" width="15" height="3.2" rx="1" />
      <path className="pen-dark" d="M0.3 0.7H15V1.6H1Q0.3 1.6 0.3 0.7z" />
      <path className="pen-light" d="M1 -0.9H14.4" />
      <rect className="pen-metal" x="14.6" y="-1.65" width="1" height="3.3" rx="0.3" />
      <path className="pen-grip" d="M15.6 -1.6H21.2L22 -1.3V1.3L21.2 1.6H15.6z" />
      <path className="pen-ribs" d="M16.8 -1.4V1.4M18 -1.4V1.4M19.2 -1.4V1.4M20.4 -1.4V1.4" />
      <path className="pen-metal" d="M22 -1.3L25.6 -0.45V0.45L22 1.3z" />
      <path className="pen-nib" d="M25.6 -0.35L27 0 25.6 0.35z" />
      <path className="pen-clip" d="M0.6 -0.3H8.6Q9.4 -0.3 9.4 0.2T8.6 0.7H0.6z" />
    </g>
  );
}

function CodingScene() {
  const scene = useRef<SVGSVGElement>(null);
  useLoops(scene);
  useZooming(scene);

  return (
    // The same proportions as the journey (560 by 460), so the room fills the whole film
    <svg ref={scene} className="coder" viewBox="0 -10.8 540 443.6" role="img" aria-label="A person with glasses coding on a laptop at a desk, with a code window floating beside them">
      <SceneryColours id="desk" />
      <defs>
        <Gradient id="rug" from="#f7f9ff" to="#c3d0f4" />
        <Gradient id="desk" from="#7d97ff" to="#3857e8" />
        <Gradient id="shirt" from="#7cc8fb" to="#3d9ae6" />
        <Gradient id="skin" from="#e9b48c" to="#cb8d62" />
        <Gradient id="lid" from="#f7f8fb" to="#b9bfcc" />
        <Gradient id="screen" from="#202c5e" to="#0d1430" />
        <Gradient id="rim" from="#ffa792" to="#d14b33" flat />
        <Gradient id="lamp" from="#ffd264" to="#e8941a" />
        {/* Night in the room: clear around the lamp and darker the further away it gets */}
        <radialGradient id="cd-night" gradientUnits="userSpaceOnUse" cx="236" cy="122" r="215">
          <stop offset="0.14" stopColor="#050819" stopOpacity="0" />
          <stop offset="0.36" stopColor="#050819" stopOpacity="0.36" />
          <stop offset="0.65" stopColor="#050819" stopOpacity="0.64" />
          <stop offset="1" stopColor="#050819" stopOpacity="0.72" />
        </radialGradient>
        {/* The desk top faces the lamp, so it keeps more light than the room */}
        <mask id="cd-night-mask" maskUnits="userSpaceOnUse" x="-20" y="-30" width="600" height="520">
          <rect fill="#fff" x="-20" y="-30" width="600" height="520" />
          <polygon fill="#777" points={points([-2, -52, 79], [84, -52, 79], [84, 142, 79], [-2, 142, 79])} />
          <g fill="#777" stroke="#777"><MugShape /></g>
        </mask>
        <mask id="cd-lid-mask" maskUnits="userSpaceOnUse" x="180" y="120" width="120" height="110"><LidShape /></mask>
        <linearGradient id="cd-beam" gradientUnits="userSpaceOnUse" x1="248" y1="76" x2="222" y2="152">
          <stop offset="0" stopColor="#fff3c4" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0.12" />
        </linearGradient>
        <radialGradient id="cd-halo">
          <stop offset="0" stopColor="#fff3c4" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffdf8a" stopOpacity="0" />
        </radialGradient>
        {/* The light of the lamp on the desk, with a soft edge */}
        <radialGradient id="cd-pool">
          <stop offset="0.48" stopColor="#ffe9a8" />
          <stop offset="0.64" stopColor="#ffe9a8" stopOpacity="0.86" />
          <stop offset="0.78" stopColor="#ffe9a8" stopOpacity="0.5" />
          <stop offset="0.9" stopColor="#ffe9a8" stopOpacity="0.14" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cd-shadow-line" gradientUnits="userSpaceOnUse" x1="276" y1="126" x2="295" y2="166">
          <stop offset="0.3" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.45" />
        </linearGradient>
        <mask id="cd-shadow-fade" maskUnits="userSpaceOnUse" x="250" y="110" width="80" height="70">
          <rect fill="url(#cd-shadow-line)" x="250" y="110" width="80" height="70" />
        </mask>
        <filter id="cd-shadow-desk" filterUnits="userSpaceOnUse" x="80" y="90" width="280" height="190"><feGaussianBlur stdDeviation="0.8" /></filter>
        <filter id="cd-shadow-arm" filterUnits="userSpaceOnUse" x="110" y="130" width="150" height="100"><feGaussianBlur stdDeviation="1.3" /></filter>
        <filter id="cd-shadow-floor" filterUnits="userSpaceOnUse" x="-20" y="-30" width="600" height="520"><feGaussianBlur stdDeviation="2" /></filter>
      </defs>

      <TiltTurnWindow />

      {/* Rug */}
      <Box name="rug-edge" x={-66} y={-64} z={-5} w={176} d={222} h={4} />
      <polygon fill="url(#cd-rug)" points={points([-66, -64, 0], [110, -64, 0], [110, 158, 0], [-66, 158, 0])} />
      <polygon className="rug-line" points={points([-56, -54, 0], [100, -54, 0], [100, 148, 0], [-56, 148, 0])} />
      <polygon className="rug-line rug-line-thin" points={points([-50, -48, 0], [94, -48, 0], [94, 142, 0], [-50, 142, 0])} />
      <FloorShadows />

      <ChairBack />

      {/* Legs and shoes, seen under the desk */}
      <g transform="translate(10 25)">
        <path className="trousers trousers-far" d="M206 170v47" />
        <path className="shoe" d="M197 214h17l12 7q4 3 3 7h-24q-9-1-9-8z" />
        <path className="sole" d="M197 227q4 3 10 3h22" />
        <path className="trousers" d="M180 184v48" />
        <path className="trousers-light" d="M176 184v46" />
        <path className="shoe" d="M171 229h17l12 7q4 3 3 7h-24q-9-1-9-8z" />
        <path className="sole" d="M171 242q4 3 10 3h22" />
        <path className="laces" d="M189 233l4-3M193 235.5l4-3M215 218l4-3M219 220.5l4-3" />
      </g>

      <Person />

      <ChairArmrest />

      {/* Desk */}
      <Box name="leg" x={2} y={-48} z={0} w={6} d={6} h={72} />
      <Box name="leg" x={8} y={-47} z={12} w={66} d={4} h={4} />
      <Box name="leg" x={74} y={-48} z={0} w={6} d={6} h={72} />
      <Box name="leg" x={2} y={132} z={0} w={6} d={6} h={72} />
      <Box name="leg" x={74} y={132} z={0} w={6} d={6} h={72} />
      <Box name="leg" x={8} y={133} z={12} w={66} d={4} h={4} />
      <Box name="desk" x={-2} y={-52} z={72} w={86} d={194} h={7} />
      <polyline className="desk-shine" points={points([84, -52, 79], [84, 142, 79], [-2, 142, 79])} />

      {/* Lamp and its light. It is off by day and on at night (see coding.css). */}
      <clipPath id="cd-desk-top"><polygon points={points([-2, -52, 79], [84, -52, 79], [84, 142, 79], [-2, 142, 79])} /></clipPath>
      <g clipPath="url(#cd-desk-top)">
        <ellipse className="lamp-light" fill="url(#cd-pool)" cx="230" cy="147" rx="64" ry="32" />
      </g>
      <DeskShadows arm={LAMP_ARM} shade={LAMP_SHADE} />
      <ellipse className="lamp-base-side" cx="272" cy="125" rx="12" ry="6" />
      <ellipse className="lamp-base" cx="272" cy="122" rx="12" ry="6" />
      <path className="lamp-arm" d={LAMP_ARM} />
      <circle className="lamp-joint" cx="283" cy="88" r="3.5" />
      <path fill="url(#cd-lamp)" d={LAMP_SHADE} />
      <path className="lamp-beam" fill="url(#cd-beam)" d="M238 69L200 138Q222 160 258 148L259 83z" />
      <circle className="lamp-halo" fill="url(#cd-halo)" cx="247" cy="78" r="40" />
      <path className="lamp-bulb" d="M238 69q9 2 21 14-15 1-21-14z" />

      {/* Notebook and pen, beside the far hand. The spiral is on the left of the person. */}
      <Box name="teal" x={5} y={-12} z={79} w={28} d={24} h={1} />
      <Box name="page" x={6} y={-11} z={80} w={26} d={22} h={1.8} />
      {[8, 11, 14, 17, 20, 23, 26, 29].map((x) => (
        <polyline key={x} className="spiral" points={points([x, -9, 82], [x, -10, 83.6], [x, -11.6, 83.4], [x, -12.2, 81])} />
      ))}
      <Notes />
      <Pen />

      {/* The lamp also lights the notebook */}
      <g clipPath="url(#cd-desk-top)"><ellipse className="lamp-light lamp-light-top" fill="url(#cd-pool)" cx="234" cy="143" rx="41" ry="20.5" /></g>

      <ArmShadows on="desk" />
      <MacbookBase />
      <clipPath id="cd-laptop-top"><polygon points={points([18, 28, 80.9], [58, 28, 80.9], [58, 82, 80.9], [18, 82, 80.9])} /></clipPath>
      <ArmShadows on="laptop" />

      <Mug />

      {/* Darkens the room at night. The arms are drawn after it and carry their own darkness,
          so nothing here has to follow them. */}
      <rect className="room-night" fill="url(#cd-night)" mask="url(#cd-night-mask)" x="-20" y="-30" width="600" height="520" />

      <Arms />
      <MacbookLid />
      <rect className="room-night" fill="url(#cd-night)" mask="url(#cd-lid-mask)" x="180" y="120" width="120" height="110" />
      <Steam />

      {/* The robot, when it is not walking around the page. Its feet are at 50, 101. */}
      <g transform={`translate(${iso(...BOT, 79)}) scale(0.28) translate(-50 -101)`}>
        <g className="desk-bot"><BotModel /></g>
      </g>

      <CodeWindow />
      <g className="coder-badge">
        <g transform="matrix(0.866 0.5 0 1 346 62)">
          <rect className="badge-side" x="4" y="-4.5" width="42" height="36" rx="7" />
          <rect fill="url(#cd-lamp)" width="42" height="36" rx="7" />
          <path className="badge-code" d="M14 11.5l-7 6.5 7 6.5M28 11.5l7 6.5-7 6.5M23.5 9l-5 18" />
        </g>
      </g>
    </svg>
  );
}

export default CodingScene;
