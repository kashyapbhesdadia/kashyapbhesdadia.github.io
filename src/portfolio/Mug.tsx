import { iso, MUG } from "./iso";

// A coffee mug on a cork coaster, next to the person's arm. Everything is drawn around 0,0,
// which is the middle of its base.
const place = `translate(${iso(...MUG, 80.4)})`;

// The outline, also used so the whole mug gets the same light at night
export function MugShape() {
  return (
    <g transform={place}>
      <path d="M-8.6 -17L-8.1 0A8.1 4.7 0 0 0 8.1 0L8.6 -17A8.6 4.95 0 0 0 -8.6 -17Z" />
      <path d="M8.2 -13.4C15.4 -15.4 15.8 -3.6 7.9 -3.4" fill="none" strokeWidth="3" />
    </g>
  );
}

export function Mug() {
  return (
    <g transform={place}>
      <defs>
        <linearGradient id="mug-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c6cee0" />
          <stop offset="0.38" stopColor="#f3f5fa" />
          <stop offset="0.72" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e3e8f3" />
        </linearGradient>
        <linearGradient id="mug-inside" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b3bccf" />
          <stop offset="1" stopColor="#eef1f7" />
        </linearGradient>
        <radialGradient id="mug-coffee" cx="0.42" cy="0.4" r="0.62">
          <stop offset="0" stopColor="#8a5531" />
          <stop offset="0.6" stopColor="#5e3620" />
          <stop offset="1" stopColor="#3e2214" />
        </radialGradient>
        <linearGradient id="mug-dark-left" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0.35" stopColor="#2a3563" stopOpacity="0" />
          <stop offset="1" stopColor="#2a3563" stopOpacity="0.5" />
        </linearGradient>
        <clipPath id="mug-opening"><ellipse cx="0" cy="-17" rx="7.5" ry="4.15" /></clipPath>
      </defs>

      {/* Coaster, with specks in the cork */}
      <ellipse className="coaster-side" cx="0" cy="1.4" rx="12" ry="6.9" />
      <ellipse className="coaster-top" cx="0" cy="0.1" rx="12" ry="6.9" />
      <ellipse className="coaster-ring" cx="0" cy="0.1" rx="10.7" ry="6.1" />
      <path className="coaster-specks" d="M-10 1.6h.01M-8.6 3.6h.01M-6 5h.01M-2 6.1h.01M3 5.9h.01M6.6 4.6h.01M9.2 2.8h.01M10.6 .6h.01M9.8 -2h.01M-9.6 -1.6h.01" />
      <ellipse className="mug-contact" cx="0.4" cy="0.6" rx="8.9" ry="5.2" />

      {/* Handle: a dark edge, the clay, and light along the top */}
      <path className="handle-edge" d="M8.2 -13.4C15.4 -15.4 15.8 -3.6 7.9 -3.4" />
      <path className="handle-clay" d="M8.2 -13.4C15.4 -15.4 15.8 -3.6 7.9 -3.4" />
      <path className="handle-light" d="M9.4 -14.1C13.2 -14.2 14 -10.8 13.5 -8.4" />

      {/* Body with a coloured glaze at the bottom */}
      <path fill="url(#mug-body)" d="M-8.6 -17L-8.1 0A8.1 4.7 0 0 0 8.1 0L8.6 -17Z" />
      <path className="mug-glaze" d="M-8.25 -4.6A8.25 4.8 0 0 0 8.25 -4.6L8.1 0A8.1 4.7 0 0 1 -8.1 0Z" />
      <path className="mug-glaze-line" d="M-7.9 -5.4A8.27 4.8 0 0 0 7.9 -5.4" />
      {/* The sun and the lamp are both on its right */}
      <path className="mug-dark" fill="url(#mug-dark-left)" d="M-8.6 -17L-8.1 0A8.1 4.7 0 0 0 8.1 0L8.6 -17Z" />
      <path className="mug-shine" d="M6.6 -11.6L6.3 0.3" />

      {/* Rim, inner wall, and the coffee a little below it */}
      <ellipse className="mug-rim" cx="0" cy="-17" rx="8.6" ry="4.95" />
      <ellipse fill="url(#mug-inside)" cx="0" cy="-17" rx="7.5" ry="4.15" />
      <g clipPath="url(#mug-opening)">
        <ellipse className="coffee-foam" cx="0" cy="-15.3" rx="7.3" ry="3.95" />
        <ellipse fill="url(#mug-coffee)" cx="0" cy="-15.2" rx="6.6" ry="3.45" />
        <path className="coffee-swirl" d="M-3.6 -15.6C-2 -17.4 2.6 -17.2 3 -15.6S-0.6 -13.6 -1.4 -14.7 0.6 -16 1.2 -15.3" />
        <path className="coffee-bubbles" d="M4.4 -14.6h.01M3.7 -13.9h.01M5 -15.4h.01M-4.8 -14.4h.01" />
        <path className="coffee-shine" d="M-5 -16.2Q-3.4 -18 -0.6 -18.2" />
      </g>
      <path className="rim-light" d="M-8.1 -16.4A8.1 4.55 0 0 0 5.4 -13.6" />
    </g>
  );
}

// Each wisp rises from the coffee, sways, spreads out and fades, and then starts again.
// They start at different times, so the steam never stops. Shape, thickness, seconds, start.
const WISPS: [shape: string, width: number, seconds: number, start: number][] = [
  ["M-3 0C-7 -6 1 -10 -3 -16S-6 -24 -1.5 -30", 3.8, 5.2, 0],
  ["M2.4 0C6 -5 -1.6 -10 2.6 -16S6 -23 1.6 -29", 3.4, 5.8, -1.6],
  ["M0 0C-3.4 -4 3.4 -9 0 -14S-3 -21 1.4 -26", 4.4, 6.4, -3.4],
  ["M-1.2 0C2.6 -5 -4.4 -9 -0.6 -15S2.4 -22 -1.6 -27", 1.8, 4.8, -2.7],
  ["M3.6 0C0.6 -4 6 -8 3 -13S1.6 -19 4.4 -24", 1.6, 5.5, -4.4],
];

export function Steam() {
  return (
    <g transform={`${place} translate(0 -15.5)`}>
      <defs>
        <linearGradient id="steam-fade" gradientUnits="userSpaceOnUse" x1="0" y1="1" x2="0" y2="-30">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.22" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="steam-soft" filterUnits="userSpaceOnUse" x="-22" y="-52" width="44" height="60"><feGaussianBlur stdDeviation="0.85" /></filter>
      </defs>
      <g className="steam" filter="url(#steam-soft)">
        {WISPS.map(([d, width, seconds, start]) => (
          <path key={d} className="steam-wisp" opacity="0.4" d={d} strokeWidth={width} data-seconds={seconds} data-start={start} />
        ))}
      </g>
    </g>
  );
}
