import { castOn, iso, points } from "./iso";

// An ergonomic office chair: slim black frame, light mesh, a separate lower back
// section, a headrest that wraps around the head, and slim armrests.
// It is drawn in two parts, because the person sits between them.

const MIDDLE = 55; // the middle of the chair, from side to side

// A smooth line through a list of 3D positions
function smooth(positions, closed = false) {
  const p = positions.map((place) => iso(...place).split(",").map(Number));
  const at = (i) => (closed ? p[(i + p.length) % p.length] : p[Math.min(Math.max(i, 0), p.length - 1)]);
  let path = `M${p[0]}`;
  for (let i = 0; i < p.length - (closed ? 0 : 1); i += 1) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const first = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const second = [c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6];
    path += `C${[...first, ...second, ...c].map((n) => n.toFixed(1)).join(" ")}`;
  }
  return closed ? `${path}Z` : path;
}

// The backrest from the seat upwards: height, how far forward it is, and half its width.
// It comes forward at the lower back and leans back at the shoulders.
const BACK = [[54, -47, 15], [60, -44.5, 17.5], [70, -42.5, 18.5], [80, -43, 19.5], [94, -46, 21.5], [108, -50, 23], [120, -54, 23], [127, -56.5, 20.5], [130.5, -58, 14]];

const side = (rows, sign, shift = 0) => rows.map(([z, x, half]) => [x + shift, MIDDLE + sign * half, z]);
const around = (rows, shift = 0) => [...side(rows, 1, shift), ...side(rows, -1, shift).reverse()];
const outline = (rows, shift = 0) => smooth(around(rows, shift), true);

const LOWER = [[54, -47, 15], [60, -44.5, 17.5], [70, -42.5, 18.5], [76, -42.6, 18.8]];
const LUMBAR = [-19.3, -10, 0, 10, 19.3].map((offset) => [-42.8 - offset ** 2 / 130 + 2.5, MIDDLE + offset, 78 - (1 - (offset / 19.3) ** 2) * 3]);

// The headrest bends forward at both ends
const headrestShape = (shift = 0) => {
  const place = (offset, z) => [-60 + offset ** 2 / 26 + shift, MIDDLE + offset, z + 4.5];
  return [
    place(-13, 139), place(-5, 136.5), place(5, 136.5), place(13, 139), place(16, 145),
    place(14, 152), place(5, 154.5), place(-5, 154.5), place(-14, 152), place(-16, 145),
  ];
};
const headrest = (shift) => smooth(headrestShape(shift), true);

// One armrest: a curved arm from under the seat, a sleeve to adjust it, and a soft pad
function Armrest({ y, out }) {
  const arm = [[-26, y - out * 7, 42], [-25, y, 44], [-26, y + out * 1.5, 52], [-27, y, 67]];
  const pad = (z) => points([-45, y - 4, z], [-12, y - 4, z], [-10, y, z], [-12, y + 4, z], [-45, y + 4, z], [-47, y, z]);
  return (
    <g>
      <path className="arm-post" d={smooth(arm)} />
      <path className="arm-sleeve" d={smooth([[-26, y + out * 1.5, 52], [-26.6, y + out * 0.8, 61]])} />
      <path className="arm-shine" d={smooth([[-24, y + out * 1.5, 50], [-25, y + out * 0.6, 64]])} />
      <polygon className="pad-side" points={pad(67.5)} />
      <polygon className="pad-top" points={pad(70)} />
    </g>
  );
}

const seatShape = (z, grow = 0) => [[-52 - grow, 32 - grow, z], [-8 + grow, 30 - grow, z], [-4 + grow, 55, z], [-8 + grow, 80 + grow, z], [-52 - grow, 78 + grow, z]];
const seat = (z, grow) => points(...seatShape(z, grow));

const STAR = "M151 234l-30 6M151 234l27 10M151 234l-10 20M151 234l22-7M151 234l-20-9";

// The whole chair as a shadow on the floor. Its wheels stand 15 lower than the seat's own
// zero height, so that is where the shadow lands.
export function ChairShadow() {
  const cast = castOn(-15);
  return (
    <g>
      <path className="shadow-star" d={STAR} transform="translate(4 8)" />
      <path className="shadow-post" d={smooth([[-30, MIDDLE, -8], [-30, MIDDLE, 40]].map(cast))} />
      <polygon points={points(...seatShape(43, 2).map(cast))} />
      <path className="shadow-post" d={smooth([[-53, MIDDLE, 44], [-58, MIDDLE, 70], [-64, MIDDLE, 144]].map(cast))} />
      <path d={smooth(around(BACK).map(cast), true)} />
      <path d={smooth(headrestShape().map(cast), true)} />
    </g>
  );
}

// Base, seat, backrest and headrest, all behind the person
export function ChairBack() {
  return (
    <g>
      <defs>
        {/* Fine woven lines, tilted like the backrest */}
        <pattern id="chair-mesh" width="1.7" height="1.7" patternUnits="userSpaceOnUse" patternTransform="skewY(-30)">
          <rect className="mesh-ground" width="1.7" height="1.7" />
          <path className="mesh-line" d="M0 0H1.7M0 0V1.7" />
        </pattern>
        <linearGradient id="chair-light" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor="#5d6785" stopOpacity="0.32" />
          <stop offset="0.35" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#4a5370" stopOpacity="0.38" />
        </linearGradient>
      </defs>

      {/* Five-star base with double wheels, and the gas spring */}
      <path className="chair-star" d={STAR} />
      <path className="chair-star-light" d="M149 233l-26 5M152 233l23 8.5M150 235l-8 16" />
      <path className="chair-wheels" d="M119 243.5v2.5M123 243.5v2.5M176 247.5v2.5M180 247.5v2.5M139 257.5v2.5M143 257.5v2.5M173 229.5v2M131 227.5v2" />
      <path className="chair-post" d="M151 198v35" />
      <path className="chair-post-light" d="M149.5 202v29" />

      {/* Rounded seat: black tray, cushion edge, light top */}
      <polygon className="seat-tray" points={seat(38, -3)} />
      <polygon className="seat-edge" points={seat(43)} />
      <polygon className="seat-top" points={seat(48)} />

      <Armrest y={22} out={-1} />

      {/* The arm behind the back that carries the backrest and the headrest */}
      <path className="chair-spine" d={smooth([[-53, MIDDLE, 44], [-56, MIDDLE, 52], [-58, MIDDLE, 70], [-60, MIDDLE, 100], [-66, MIDDLE, 128], [-64, MIDDLE, 144]])} />

      {/* Headrest */}
      <path className="frame-behind" d={headrest(-3)} />
      <path className="mesh-panel headrest" d={headrest()} />
      <path className="chair-light" d={headrest()} />

      {/* Backrest */}
      <path className="frame-behind" d={outline(BACK, -3)} />
      <path className="mesh-panel" d={outline(BACK)} />
      <path className="chair-light" d={outline(BACK)} />
      {/* Lower back section with its own curved support */}
      <path className="lower-panel" d={outline(LOWER)} />
      <path className="chair-lumbar" d={smooth(LUMBAR)} />
      <path className="lumbar-light" d={smooth(LUMBAR.map(([x, y, z]) => [x, y, z + 1.2]))} />
    </g>
  );
}

// The armrest on our side, in front of the person
export function ChairArmrest() {
  return <Armrest y={87} out={1} />;
}
