import { siApple } from "simple-icons";
import "./coding.css";
import Castle from "./Castle";
import { CODE } from "./code";
import { points } from "./iso";

// A solid block with its three visible sides. "name" picks its colours in coding.css.
function Box({ name, x, y, z, w, d, h }) {
  const [right, front, top] = [x + w, y + d, z + h];
  return (
    <g className={`iso iso-${name}`}>
      <polygon className="side-left" points={points([x, front, top], [right, front, top], [right, front, z], [x, front, z])} />
      <polygon className="side-right" points={points([right, y, top], [right, front, top], [right, front, z], [right, y, z])} />
      <polygon className="side-top" points={points([x, y, top], [right, y, top], [right, front, top], [x, front, top])} />
    </g>
  );
}

const LETTER = 3.85; // width of one letter

function CodeLine({ line: [spaces, words], row }) {
  const y = 27 + row * 9.6;
  return (
    <>
      <text className="code-number" x="9" y={y} textAnchor="end">{row + 1}</text>
      <text className="code-line" x={15 + spaces * LETTER} y={y} style={{ animationName: `write-${row + 1}` }}>
        {words.map(([word, color], i) => <tspan key={i} className={`code-${color}`}>{word}</tspan>)}
      </text>
    </>
  );
}

function Gradient({ id, from, to, vertical, flat }) {
  return (
    <linearGradient id={`cd-${id}`} x1="0" y1="0" x2={vertical ? 0 : 1} y2={flat ? 0 : 1}>
      <stop offset="0" stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  );
}

function CodeWindow() {
  return (
    <g className="coder-window">
      <g transform="matrix(1 0.577 0 1.155 390 66)">
        <rect className="window-back" x="8" y="-9" width="130" height="112" rx="7" />
        <rect className="window-side" x="4" y="-4.5" width="130" height="112" rx="7" />
        <rect fill="url(#cd-screen)" width="130" height="112" rx="7" />
        <path className="window-bar" d="M0 15V7q0-7 7-7h116q7 0 7 7v8z" />
        <circle className="code-tomato" cx="9" cy="7.5" r="2.4" />
        <circle className="code-marigold" cx="17" cy="7.5" r="2.4" />
        <circle className="code-teal" cx="25" cy="7.5" r="2.4" />
        <path className="window-tab" d="M36 15V6q0-2 2-2h42q2 0 2 2v9z" />
        <text className="window-title" x="41" y="11.5">Kashyap.jsx</text>
        <g className="code-all">
          {CODE.map((line, row) => <CodeLine key={row} line={line} row={row} />)}
          <g className="code-done"><rect className="code-cursor" x="20.5" y="88.6" width="3" height="6.6" /></g>
        </g>
        <path className="window-status" d="M0 104h130v1q0 7-7 7H7q-7 0-7-7z" />
        <path className="window-shine" d="M84 0h22L52 112H30z" />
        <rect className="window-rim" x="0.5" y="0.5" width="129" height="111" rx="6.5" />
      </g>
    </g>
  );
}

// The outline of a rounded limb that gets thinner from one end to the other
function limb([x1, y1], [x2, y2], r1, r2) {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const [nx, ny] = [(y1 - y2) / length, (x2 - x1) / length];
  const at = (x, y, r) => `${(x + nx * r).toFixed(1)} ${(y + ny * r).toFixed(1)}`;
  return `M${at(x1, y1, r1)}A${r1} ${r1} 0 0 1 ${at(x1, y1, -r1)}L${at(x2, y2, -r2)}A${r2} ${r2} 0 0 1 ${at(x2, y2, r2)}Z`;
}

// Sleeves are a darker shape with a lighter one on top, moved towards the light.
// That gives them a round, soft edge without an outline.
// between() finds a point part of the way from one joint to the next.
const between = (from, to, part) => from.map((v, i) => v + (to[i] - v) * part);

// Joints of both arms, as points on the picture
const FAR = { elbow: [192, 140], wrist: [213, 161] };
const NEAR = { elbow: [147, 164], wrist: [188, 175.5] };

function Cuff({ elbow, wrist }) {
  const along = (part) => between(elbow, wrist, part);
  return (
    <>
      <path className="cuff-dark" d={limb(along(0.8), along(0.94), 6.4, 6)} />
      <path className="cuff" d={limb(along(0.79), along(0.92), 5.4, 5)} />
    </>
  );
}

// Hair strands: start x, y, bend x, y, end x, y, thickness, and shade.
// Wide locks sweep across and drop down at the far side, thin ones catch the light,
// and the last group is the short side.
const STRANDS = [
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
        <path className="hood" d="M129 97q1-16 20-18 20 0 20 13l-10 13q-16 6-30-8z" />
        {/* The far upper arm is behind the chest */}
        <g transform="translate(-10 -25)">
          <path className="sleeve-dark" d="M177.3 119A9.8 9.8 0 0 1 196.7 116L200.9 138.5 195 145 186 140z" />
          <path className="sleeve-lit" d="M178 118A9 9 0 0 1 194.9 115.3L199.2 136 195 144 186 139z" />
        </g>
        <path fill="url(#cd-shirt)" d="M139 83C127 87 119 94 119 109L116 172 178 137 181 108C182 91 175 82 163 80Z" />
        <path className="shirt-shade" d="M178 137l3-29c.6-9-1-16-5-21 1 17-3 33-10 57z" />
        <path className="shirt-fold" d="M163 116q-1 12-7 20M151 128q1 10-2 18" />
        <path className="hood-front" d="M133 96q8 12 21 9 11-3 15-16" />
        <path className="hood-string" d="M150 105l1 17M158 103l3 15" />

        <g className="coder-head">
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
          <ellipse className="cheek" cx="149" cy="76.5" rx="3.5" ry="2" />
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

// A hand resting on the keyboard: a palm, four bent fingers and a thumb.
// "y" is the middle of the hand; "thumb" is 1 or -1, the side the thumb is on.
const FINGERS = [[-4.8, 7.5], [-1.6, 9.5], [1.6, 9.5], [4.8, 7.5]];

function Hand({ y: middle, thumb }) {
  // The hand turns slightly towards the thumb side as it goes forward
  const at = (x, side, z) => [x + 13, middle + side + (x - 11) * 0.12 * thumb, z];
  const thumbShape = points(at(15, thumb * 5, 84), at(19, thumb * 8.5, 84.5), at(23, thumb * 8.5, 82.5));
  return (
    <g className="coder-hand">
      <polyline className="finger-edge" points={thumbShape} />
      <polyline className="finger" points={thumbShape} />
      <polygon className="palm-side" points={points(at(11, -4, 83), at(20, -6, 83), at(20, 6, 83), at(11, 4, 83))} />
      <polygon className="palm" points={points(at(11, -4, 86), at(20, -5.5, 87), at(20, 5.5, 87), at(11, 4, 86))} />
      {FINGERS.map(([side, length], i) => {
        // Knuckle, raised middle joint, then the tip on a key
        const shape = points(at(19, side, 87), at(19 + length * 0.55, side, 87.5), at(19 + length, side, 82.5));
        return (
          <g key={side} className="finger-tap" style={{ "--i": i + (thumb > 0 ? 2 : 0) }}>
            <polyline className="finger-edge" points={shape} />
            <polyline className="finger" points={shape} />
          </g>
        );
      })}
    </g>
  );
}

// The parts that rest over the desk, so they are drawn after it
function Arms() {
  return (
    <g>
      <polygon className="arm-shadow" points={points([0, 26, 79], [28, 35, 79], [28, 47, 79], [0, 38, 79])} />
      <polygon className="arm-shadow" points={points([0, 72, 79], [28, 64, 79], [28, 76, 79], [0, 88, 79])} />
      <path className="sleeve-dark" d="M190.2 144L204.5 162 214 152.5 200.7 138z" />
      <path className="sleeve-lit" d="M199 135Q200.5 140 203.5 143L212.3 151.8 205.6 159.2 191.5 144Q190.5 142 190.7 135z" />
      <Cuff {...FAR} />
      <Hand y={40.5} thumb={1} />
      {/* Soft shadow of the near arm on the chest */}
      <path className="chest-shadow" d={limb([143, 135], [152, 162], 9, 8)} />
      <path className="sleeve-dark" d="M127.8 133A10.4 10.4 0 0 1 148.2 130.5L154.5 152Q156 158 161.5 160L182.4 167 178.8 179.8 150 172Q141 169.5 138 161z" />
      <path className="sleeve-lit" d="M128 132A9.6 9.6 0 0 1 146.5 130L152 151.5Q154 159 160.5 161.3L181.6 168 179.6 176.8 151.5 169Q142.5 166.5 139.6 159z" />
      <Cuff {...NEAR} />
      <Hand y={69.5} thumb={-1} />
    </g>
  );
}

// The window behind the desk, with Nürnberg castle on the hill outside
function RoundWindow() {
  return (
    <g>
      <clipPath id="cd-window"><circle cx="160" cy="116" r="93" /></clipPath>
      <circle className="round-frame-side" cx="156.5" cy="113.5" r="100" />
      <circle fill="url(#cd-view)" cx="160" cy="116" r="95" />
      <g clipPath="url(#cd-window)">
        <path className="outside-cloud" d="M86 82a10 10 0 0 1 19-5 9 9 0 0 1 15 5 7 7 0 0 1 0 14H87a7 7 0 0 1-1-14zM192 48a7 7 0 0 1 13-3.5 6 6 0 0 1 10 3.5 4.5 4.5 0 0 1 0 9h-22a4.5 4.5 0 0 1-1-9z" />
        <path className="outside-hill-far" d="M60 146Q104 112 150 128T222 122 262 128V216H60z" />
        <g transform="translate(187 135) scale(0.47)"><Castle /></g>
        <path className="outside-hill" d="M60 166Q112 126 170 137T262 126V216H60z" />
        <path className="outside-shine" d="M106 16h26L62 158H34z" />
      </g>
      <path className="round-bars" d="M160 22v188M66 116h188" />
      <circle className="round-frame" cx="160" cy="116" r="96" />
      <circle className="round-frame-inner" cx="160" cy="116" r="92" />
    </g>
  );
}

function CodingScene() {
  return (
    <svg className="coder" viewBox="0 0 540 380" role="img" aria-label="A person with glasses coding on a laptop at a desk, with a code window floating beside them">
      <defs>
        <Gradient id="view" from="#7fd3e6" to="#d9f6f0" vertical />
        <Gradient id="rug" from="#f7f9ff" to="#c3d0f4" />
        <Gradient id="desk" from="#7d97ff" to="#3857e8" />
        <Gradient id="chair" from="#ff8a70" to="#e24d34" vertical />
        <Gradient id="shirt" from="#ffd264" to="#f39c1f" />
        <Gradient id="skin" from="#e9b48c" to="#cb8d62" />
        <Gradient id="lid" from="#ffffff" to="#bccaf0" />
        <Gradient id="screen" from="#202c5e" to="#0d1430" />
        <Gradient id="rim" from="#ffa792" to="#d14b33" flat />
        <Gradient id="lamp" from="#ffd264" to="#e8941a" />
        <filter id="cd-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" /></filter>
      </defs>

      <RoundWindow />

      {/* Rug */}
      <Box name="rug-edge" x={-66} y={-64} z={-5} w={176} d={222} h={4} />
      <polygon fill="url(#cd-rug)" points={points([-66, -64, 0], [110, -64, 0], [110, 158, 0], [-66, 158, 0])} />
      <polygon className="rug-line" points={points([-56, -54, 0], [100, -54, 0], [100, 148, 0], [-56, 148, 0])} />
      <polygon className="rug-line rug-line-thin" points={points([-50, -48, 0], [94, -48, 0], [94, 142, 0], [-50, 142, 0])} />
      <polygon className="soft-shadow" points={points([6, -44, 0], [96, -44, 0], [96, 140, 0], [6, 140, 0])} />
      <ellipse className="soft-shadow" cx="150" cy="238" rx="44" ry="20" />

      {/* Chair */}
      <path className="chair-star" d="M151 236l-30 5M151 236l27 9M151 236l-10 19M151 236l22-9M151 236l-20-11" />
      <path className="chair-wheels" d="M121 243v2M178 247v2M141 257v2M173 229v2M131 227v2" />
      <path className="chair-post" d="M151 196v38" />
      <path className="chair-post-light" d="M149 200v32" />
      <Box name="chair" x={-54} y={28} z={40} w={50} d={54} h={9} />
      <g transform="translate(10 25)">
        <path className="chair-back-side" d="M93 88q0-9 8-13l28-17q12-5 14 4l4 6-46 98-8-6z" />
        <path fill="url(#cd-chair)" d="M101 93q0-9 8-13l28-16q10-5 10 7v62l-46 26z" />
        <path className="chair-seam" d="M107 96q0-6 5-9l23-13q6-3 6 4v52l-34 20zM107 116l34-20" />
      </g>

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

      {/* Armrest on the near side */}
      <Box name="rest" x={-30} y={84} z={48} w={5} d={5} h={18} />
      <Box name="rest" x={-46} y={82} z={66} w={38} d={8} h={4} />

      {/* Desk */}
      <Box name="leg" x={2} y={-48} z={0} w={6} d={6} h={72} />
      <Box name="leg" x={8} y={-47} z={12} w={66} d={4} h={4} />
      <Box name="leg" x={74} y={-48} z={0} w={6} d={6} h={72} />
      <Box name="leg" x={2} y={132} z={0} w={6} d={6} h={72} />
      <Box name="leg" x={74} y={132} z={0} w={6} d={6} h={72} />
      <Box name="leg" x={8} y={133} z={12} w={66} d={4} h={4} />
      <Box name="desk" x={-2} y={-52} z={72} w={86} d={194} h={7} />
      <polyline className="desk-shine" points={points([84, -52, 79], [84, 142, 79], [-2, 142, 79])} />
      <polygon className="desk-mat" points={points([22, 24, 79], [82, 24, 79], [82, 88, 79], [22, 88, 79])} />

      {/* Lamp and its light */}
      <ellipse className="lamp-light" cx="246" cy="146" rx="26" ry="11" />
      <ellipse className="lamp-base-side" cx="272" cy="125" rx="12" ry="6" />
      <ellipse className="lamp-base" cx="272" cy="122" rx="12" ry="6" />
      <path className="lamp-arm" d="M272 121L283 88 262 66" />
      <circle className="lamp-joint" cx="283" cy="88" r="3.5" />
      <path fill="url(#cd-lamp)" d="M254 58q6-6 13-1l5 5-13 21q-15-3-21-14z" />
      <path className="lamp-bulb" d="M238 69q9 2 21 14-15 1-21-14z" />

      {/* Notebook and pen, beside the far hand */}
      <polygon className="desk-shadow" points={points([10, -10, 79], [34, -10, 79], [34, 17, 79], [10, 17, 79])} />
      <Box name="teal" x={7} y={-13} z={79} w={24} d={28} h={1} />
      <Box name="page" x={8} y={-12} z={80} w={22} d={26} h={1.8} />
      {[14, 18, 22, 26].map((x, i) => (
        <polyline key={x} className="note-line" points={points([x, -9, 82], [x, [11, 8, 11, 2][i], 82])} />
      ))}
      {[-10, -7, -4, -1, 2, 5, 8, 11].map((y) => (
        <polyline key={y} className="spiral" points={points([10, y, 82], [9, y, 83.6], [7.4, y, 83.4], [6.8, y, 81])} />
      ))}
      <polyline className="pen-shadow" points={points([14, 9, 82], [29, -8, 82])} />
      <polyline className="pen" points={points([13, 9, 83.5], [28, -8, 83.5])} />
      <polyline className="pen-tip" points={points([28, -8, 83.5], [30, -10.2, 83])} />

      {/* Laptop */}
      <polygon className="desk-shadow" points={points([34, 32, 79], [82, 32, 79], [82, 82, 79], [34, 82, 79])} />
      <Box name="laptop" x={31} y={32} z={79} w={34} d={46} h={2.4} />
      {[37, 42, 47, 52].map((x) => (
        <polyline key={x} className="keys" points={points([x, 35, 81.5], [x, 75, 81.5])} />
      ))}
      <Arms />
      <polygon className="lid-side" points={points([67, 32, 80], [67, 78, 80], [78, 78, 115], [78, 32, 115])} />
      <polygon fill="url(#cd-lid)" points={points([68, 33, 80], [68, 78, 80], [79, 78, 114], [79, 33, 114])} />
      <polyline className="lid-rim" points={points([68, 78, 80], [79, 78, 114], [79, 33, 114])} />
      <g transform="matrix(0.866 -0.5 -0.28 0.84 242.5 182)">
        <path className="coder-logo" d={siApple.path} transform="scale(0.62) translate(-12 -12)" />
      </g>

      {/* Coffee */}
      <g transform="translate(14 18)">
      <ellipse className="desk-shadow" cx="150" cy="214" rx="16" ry="6" />
      <path className="coder-steam" d="M141 180q-5-6 0-12t0-12M149 180q-5-6 0-12t0-12" />
      <path className="cup" d="M133 187h24l-3.5 25q-8.5 5-17 0z" />
      <path className="cup-shade" d="M149 187h8l-3.5 25q-3 2-6 2.5z" />
      <path className="cup-sleeve" d="M134.3 194q11 5 21.7 0l-1.7 11q-9 5-18.3 0z" />
      <ellipse className="cup-lid-side" cx="145" cy="188" rx="13.5" ry="5" />
      <ellipse className="cup-lid" cx="145" cy="185.5" rx="13" ry="5" />
      <ellipse className="cup-lid-top" cx="145" cy="184" rx="9" ry="3" />
      </g>

      <ellipse className="soft-shadow window-shadow" cx="452" cy="318" rx="50" ry="12" />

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
