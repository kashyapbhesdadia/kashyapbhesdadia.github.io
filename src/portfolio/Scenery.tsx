// Clouds, trees and hills used in the journey and in the view from the desk,
// so both show the same place. The colours are in portfolio.css.

interface CloudProps { x: number; y: number; size?: number }
export interface TreeProps { x: number; y: number; size?: number; kind?: "fir" | "oak"; sun?: number }
interface SkyProps { id: string; x: number; y: number; size?: number }

const PUFFS = [[-27, 4, 13], [-9, -5, 19], [14, -2, 17], [31, 5, 11]];

// A cloud about 90 wide with its middle at x, y. The underside is slightly grey.
export function Cloud({ x, y, size = 1 }: CloudProps) {
  const shape = (
    <>
      {PUFFS.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} />)}
      <rect x="-40" y="2" width="82" height="15" rx="7.5" />
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <g className="cloud-shade">{shape}</g>
      <g className="cloud-white" transform="translate(-1 -3.4) scale(0.95)">{shape}</g>
    </g>
  );
}

// A tree about 60 high, standing on x, y. "fir" is pointed, "oak" is round.
// "sun" is how far right the sun or moon is. It is behind the trees, so their shadows
// fall towards us and away from it. Trees at the road have no ground in front of them.
export function Tree({ x, y, size = 1, kind = "fir", sun }: TreeProps) {
  const lean = sun === undefined ? 0 : Math.max(-0.7, Math.min(0.7, (x - sun) / 160));
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {sun === undefined ? (
        <ellipse className="hill-shadow" cx="0" cy="0.5" rx="15" ry="2.4" />
      ) : (
        <path
          className="hill-shadow"
          transform={`matrix(1 0 ${-lean} -0.34 0 0)`}
          d={kind === "fir" ? "M-3 0V-9H-19L0 -64 19 -9H3V0z" : "M-3 0V-20C-34 -20 -28 -54 0 -55S34 -20 3 -20V0z"}
        />
      )}
      {kind === "fir" ? (
        <>
          <path className="tree-trunk" d="M-2.6 0v-12h5.2v12z" />
          <path className="fir-light" d="M0 -36L-19 -9q9.5 3.5 19 1.5z" />
          <path className="fir-dark" d="M0 -36L19 -9Q9.5 -5.5 0 -7.5z" />
          <path className="fir-light" d="M0 -50L-15 -25q7.5 3 15 1.5z" />
          <path className="fir-dark" d="M0 -50L15 -25Q7.5 -22 0 -23.5z" />
          <path className="fir-light" d="M0 -64L-10.5 -41q5 2.5 10.5 1.5z" />
          <path className="fir-dark" d="M0 -64L10.5 -41Q5.5 -38.5 0 -39.5z" />
        </>
      ) : (
        <>
          <path className="tree-trunk" d="M-3 0l1-24h4l1 24zM0 -18l9-10 1.5 1.5L1 -13zM0 -20l-8-9-1.5 1.5L-1 -15z" />
          <g className="oak-dark"><circle cx="0" cy="-37" r="17" /><circle cx="-13" cy="-30" r="11" /><circle cx="13" cy="-30" r="11" /></g>
          <g className="oak-mid"><circle cx="-4" cy="-41" r="13" /><circle cx="-13" cy="-33" r="8" /><circle cx="9" cy="-36" r="9" /></g>
          <g className="oak-light"><circle cx="-8" cy="-45" r="6" /><circle cx="3" cy="-47" r="5" /><circle cx="-15" cy="-36" r="4" /></g>
        </>
      )}
    </g>
  );
}

// Stars: x, y, size. The first group is also seen through the window at the desk.
const STARS = [
  [90, 50, 1.1], [104, 38, 0.8], [140, 48, 1.3], [158, 66, 0.9], [166, 40, 1.2], [92, 122, 1], [150, 114, 1],
  [186, 50, 0.9], [112, 84, 1.3], [126, 72, 0.9], [194, 82, 1], [250, 52, 1.2], [222, 70, 1.1], [208, 62, 0.8], [234, 82, 0.9], [236, 100, 1.1], [250, 82, 0.8],
  [22, 34, 1.3], [46, 72, 1], [28, 118, 1.2], [62, 24, 0.9], [66, 104, 0.8], [18, 176, 1], [56, 150, 1.1],
  [120, 18, 1], [196, 22, 1.2], [268, 26, 1], [284, 58, 1.4], [306, 100, 1], [328, 34, 1.1], [352, 74, 0.9],
  [276, 134, 1.2], [322, 158, 1], [368, 122, 1.4], [398, 22, 0.9], [404, 150, 0.9], [430, 108, 1.2], [462, 136, 0.9],
  [490, 104, 1], [516, 128, 1.3], [538, 100, 0.9], [544, 26, 1], [180, 148, 1], [226, 172, 0.9], [446, 184, 1], [530, 176, 1],
];

// Sun by day, moon and stars by night. Both hang at x, y, and the theme decides
// which one is up (search for "Day and night" in portfolio.css).
// Each scene places them just above the castle, so the window shows the same view as the journey.
export function SkyLights({ id, x, y, size = 1 }: SkyProps) {
  return (
    <g>
      <g className="sky-stars">
        {STARS.map(([x, y, r], i) => (
          <circle key={`${x}-${y}`} className={i % 4 ? undefined : "star-twinkle"} style={{ animationDelay: `${-i * 0.7}s` }} cx={x} cy={y} r={r} />
        ))}
      </g>
      <g transform={`translate(${x} ${y}) scale(${size})`}>
        <g className="sky-sun">
          <circle fill={`url(#${id}-glow)`} r="48" />
          <circle className="sun-disc" r="19" />
        </g>
        <g className="sky-moon">
          <circle fill={`url(#${id}-moonlight)`} r="44" />
          <circle className="moon-disc" r="19" />
          <g className="moon-crater">
            <circle cx="-7" cy="-6" r="4.2" />
            <circle cx="6" cy="5" r="5.3" />
            <circle cx="5" cy="-11" r="2.3" />
            <circle cx="-8" cy="8" r="2.6" />
            <circle cx="14" cy="-5" r="1.7" />
          </g>
        </g>
      </g>
    </g>
  );
}

// Colours of the sky and hill and the glow of the sun and moon. Each drawing needs its own ids.
export function SceneryColours({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-hill`} x1="0" y1="0" x2="0.25" y2="1">
        <stop className="hill-top" offset="0" />
        <stop className="hill-middle" offset="0.35" />
        <stop className="hill-bottom" offset="1" />
      </linearGradient>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0" stopColor="#fff3b8" stopOpacity="0.95" />
        <stop offset="0.45" stopColor="#ffe28a" stopOpacity="0.45" />
        <stop offset="1" stopColor="#ffe28a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-moonlight`}>
        <stop offset="0.3" stopColor="#dfe6ff" stopOpacity="0.5" />
        <stop offset="1" stopColor="#dfe6ff" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop className="sky-top" offset="0" />
        <stop className="sky-middle" offset="0.6" />
        <stop className="sky-low" offset="1" />
      </linearGradient>
    </defs>
  );
}
