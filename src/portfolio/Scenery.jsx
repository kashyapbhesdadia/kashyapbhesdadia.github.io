// Clouds, trees and hills used in the journey and in the view from the desk,
// so both show the same place. The colours are in portfolio.css.

const PUFFS = [[-27, 4, 13], [-9, -5, 19], [14, -2, 17], [31, 5, 11]];

// A cloud about 90 wide with its middle at x, y. The underside is slightly grey.
export function Cloud({ x, y, size = 1 }) {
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
export function Tree({ x, y, size = 1, kind = "fir" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <ellipse className="tree-shadow" cx="4" cy="0.5" rx="17" ry="2.6" />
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

// Colours of the hill and the glow of the sun. Each drawing needs its own ids.
export function SceneryColours({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-hill`} x1="0" y1="0" x2="0.25" y2="1">
        <stop offset="0" stopColor="#93cc74" />
        <stop offset="0.35" stopColor="#5fac60" />
        <stop offset="1" stopColor="#2f7d55" />
      </linearGradient>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0" stopColor="#fff3b8" stopOpacity="0.95" />
        <stop offset="0.45" stopColor="#ffe28a" stopOpacity="0.45" />
        <stop offset="1" stopColor="#ffe28a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#58aee8" />
        <stop offset="0.6" stopColor="#b3dcf5" />
        <stop offset="1" stopColor="#f3f6ea" />
      </linearGradient>
    </defs>
  );
}
