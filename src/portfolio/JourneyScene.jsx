import { useState } from "react";

const ROAD = "M50 350 C95 350 120 312 190 312 C245 312 245 340 288 340";
const FLIGHT =
  "M425 340 L455 340 C535 340 570 135 690 130 C790 126 770 330 840 330 L872 330";

const TREES = [692, 730, 1098];

// A region name that slides up into view. "x" is its right edge.
function RegionName({ id, x, region, country }) {
  return (
    <g className={`scene-region region-${id}`}>
      <clipPath id={`region-${id}-top`}><rect x={x - 240} y="20" width="244" height="44" /></clipPath>
      <clipPath id={`region-${id}-bottom`}><rect x={x - 240} y="64" width="244" height="30" /></clipPath>
      <g clipPath={`url(#region-${id}-top)`}>
        <text className="region-main" x={x} y="54" textAnchor="end">{region}</text>
      </g>
      <g clipPath={`url(#region-${id}-bottom)`}>
        <text className="region-country" x={x} y="82" textAnchor="end">{country}</text>
      </g>
    </g>
  );
}

// The hero picture is twice as wide as its frame:
//   screen 1 (x 0 to 560) is India, screen 2 (x 560 to 1120) is Nürnberg.
// When the plane takes off, the whole picture slides left to screen 2.
// The movement is in portfolio.css (search for "drive", "fly" and "swipe").
function JourneyScene() {
  // Changing the key makes React rebuild the picture, which restarts the trip.
  const [trip, setTrip] = useState(0);

  return (
    <div className="scene">
      <svg
        key={trip}
        viewBox="0 0 560 460"
        role="img"
        aria-label="In Gujarat, India, a bus drives from Rajkot through Nadiad to Ahmedabad. A plane takes off there and lands in Nürnberg in Bavaria, Germany."
      >
        <circle className="scene-sun" cx="100" cy="96" r="44" />

        {/* Clouds slide more slowly than the ground, so they look far away */}
        <g className="scene-sky">
          <g className="scene-cloud">
            <path d="M230 90a20 20 0 0 1 38-9 17 17 0 0 1 28 9 13 13 0 0 1 0 26h-62a13 13 0 0 1-4-26Z" />
          </g>
          <g className="scene-cloud scene-cloud-slow">
            <path d="M430 150a16 16 0 0 1 30-7 14 14 0 0 1 23 7 11 11 0 0 1 0 21h-50a11 11 0 0 1-3-21Z" />
            <path d="M620 80a20 20 0 0 1 38-9 17 17 0 0 1 28 9 13 13 0 0 1 0 26h-62a13 13 0 0 1-4-26Z" />
          </g>
        </g>

        <g className="scene-world">
          <path className="scene-sea" d="M480 392 H720 V460 H480Z" />
          <path className="scene-wave" d="M556 420q9-8 18 0t18 0 18 0M572 442q9-8 18 0t18 0" />

          {/* Screen 1: India */}
          <path className="scene-hill-back" d="M0 290 C70 215 150 215 220 265 S340 270 420 345 V460 H0Z" />
          <path className="scene-land" d={`M0 350 L50 350 ${ROAD.slice(7)} L512 340 C532 348 524 420 540 460 H0Z`} />
          <path className="scene-road" d={`M0 350 L50 350 ${ROAD.slice(7)} L512 340`} />

          {/* Screen 2: Nürnberg */}
          <path className="scene-hill-back" d="M680 335 C760 240 840 250 910 275 S1040 190 1120 220 V460 H680Z" />
          <g className="scene-castle">
            <path d="M968 332V180h42v152zM1010 332V232h62v100z" />
            <path className="scene-roof" d="M960 180l29-54 29 54zM1004 232l16-34h48l16 34z" />
            <path className="scene-window" d="M982 200h13v20h-13zM1024 250h10v16h-10zM1048 250h10v16h-10zM1030 332v-22q11-16 22 0v22z" />
          </g>
          {TREES.map((x) => (
            <g key={x} className="scene-tree">
              <path className="scene-trunk" d={`M${x - 3} 330v-20h6v20z`} />
              <path d={`M${x - 17} 314l17-46 17 46z`} />
            </g>
          ))}
          <path className="scene-land" d="M636 460 C654 410 640 338 664 330 H1120 V460Z" />
          <path className="scene-road" d="M664 330 H1120" />

          <path className="scene-flight" d={FLIGHT} />

          <RegionName id="india" x={532} region="Gujarat" country="India" />
          <RegionName id="germany" x={1092} region="Bavaria" country="Germany" />

          <g className="scene-stop stop-1">
            <circle cx="50" cy="350" r="9" />
            <text x="50" y="388" textAnchor="middle">Rajkot</text>
          </g>
          <g className="scene-stop stop-2">
            <circle cx="190" cy="312" r="9" />
            <text x="190" y="350" textAnchor="middle">Nadiad</text>
          </g>
          <g className="scene-stop stop-3">
            <circle cx="346" cy="340" r="9" />
            <text x="346" y="378" textAnchor="middle">Ahmedabad</text>
          </g>
          <g className="scene-stop stop-4">
            <circle cx="930" cy="330" r="9" />
            <text x="930" y="368" textAnchor="middle">Nürnberg</text>
          </g>

          <g className="scene-bus" style={{ offsetPath: `path("${ROAD}")` }}>
            <g className="scene-bus-body">
              <rect className="bus-shell" x="-44" y="-52" width="88" height="43" rx="9" />
              <rect className="bus-stripe" x="-44" y="-23" width="88" height="6" />
              <path className="bus-glass" d="M-36-44h16v14h-16zM-15-44H1v14h-16zM6-44h16v14H6zM27-44h9q4 0 4 4v10H27z" />
            </g>
            <circle className="bus-wheel" cx="-24" cy="-9" r="8" />
            <circle className="bus-wheel" cx="24" cy="-9" r="8" />
          </g>

          <g className="scene-plane" style={{ offsetPath: `path("${FLIGHT}")` }}>
            <g transform="scale(1.15)">
              <path className="plane-accent" d="M-34-24l-8-22h13l17 22z" />
              <path className="plane-body" d="M-38-28H16q20 2 24 12-4 9-22 9h-36q-18-2-20-21Z" />
              <path className="plane-glass" d="M20-24q9 2 13 7H20zM-16-22h6v6h-6zM-5-22h6v6h-6zM6-22h6v6H6z" />
              <path className="plane-accent" d="M-2-14h16L-8 3h-13z" />
            </g>
          </g>
        </g>
      </svg>
      <button type="button" className="scene-replay" onClick={() => setTrip(trip + 1)}>
        Replay the trip
      </button>
    </div>
  );
}

export default JourneyScene;
