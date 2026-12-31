import { useEffect, useState } from "react";
import BotModel from "./BotModel";
import Castle, { CastleShadow } from "./Castle";
import CodingScene from "./CodingScene";
import { bot } from "./data";
import { Cloud, SceneryColours, SkyLights, Tree, type TreeProps } from "./Scenery";

const SUN_X = 363; // where the sun and moon are, from left to right
const SLIDE = 560; // how far the picture slides from India to Germany

const ROAD = "M50 350 C95 350 120 312 190 312 C245 312 255 340 330 340";
const FLIGHT =
  "M434 340 L460 340 C538 340 570 135 690 130 C790 126 770 330 840 330 L872 330";

// Trees: x, y, size, kind
type TreeSpot = [x: number, y: number, size: number, kind?: TreeProps["kind"]];
const INDIA_TREES: TreeSpot[] = [[92, 254, 0.42, "oak"], [122, 243, 0.5, "oak"], [152, 242, 0.42, "oak"], [262, 283, 0.4, "oak"], [288, 290, 0.46, "oak"]];
const HILL_TREES: TreeSpot[] = [[758, 305, 0.4], [778, 296, 0.46], [800, 287, 0.42], [838, 274, 0.42, "oak"], [860, 269, 0.46, "oak"]];
const ROAD_TREES: TreeSpot[] = [[688, 330, 0.86], [722, 330, 1], [752, 330, 0.8, "oak"], [1107, 330, 0.95]];

// A region name that slides up into view. "x" is its right edge.
function RegionName({ id, x, region, country }: { id: string; x: number; region: string; country: string }) {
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

interface PassengerProps { ride: string; x: number; y: number; size: number; words?: string }

// The guide robot on its way to Germany. It stands on x, y and can say something.
// When it is on the bus, in the air or on the plane is in bot.css.
function Passenger({ ride, x, y, size, words }: PassengerProps) {
  const width = (words?.length ?? 0) * 8.2 + 22;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`film-bot on-${ride}`}>
        <g transform={`scale(${size}) translate(-50 -101)`}><BotModel /></g>
        {words && (
          <g className="film-words" transform="translate(0 -40)">
            <path d="M-5 -3h10l-5 7z" />
            <rect x={-width / 2} y="-30" width={width} height="28" rx="10" />
            <text y="-10.5" textAnchor="middle">{words}</text>
          </g>
        )}
      </g>
    </g>
  );
}

// The same person as in the coding scene, seen from the side with a suitcase.
// The feet are at 0,0. The walk itself is in portfolio.css (search for "walk-home").
function Walker({ onArrive }: { onArrive: () => void }) {
  return (
    <g className="walker" onAnimationEnd={(event) => event.animationName === "walk-home" && onArrive()}>
      <g className="walker-body">
        <path className="walker-handle" d="M-17-15L-8-20" />
        <rect className="walker-case" x="-25" y="-17" width="12" height="15" rx="2.5" />
        <path className="walker-case-line" d="M-22-15v11M-19-15v11M-16-15v11" />
        <circle className="walker-wheel" cx="-22.5" cy="-1.2" r="1.6" />
        <circle className="walker-wheel" cx="-15.5" cy="-1.2" r="1.6" />
        <Passenger ride="suitcase" x={-19} y={-14.6} size={0.27} />
        <path className="walker-arm-far" d="M0-32L-8-21" />
      </g>
      <g className="walker-leg walker-leg-far">
        <path className="walker-trousers-far" d="M0-18V-4" />
        <path className="walker-shoe" d="M-3-4h5q5 1 5 4H-3z" />
      </g>
      <g className="walker-leg">
        <path className="walker-trousers" d="M0-18V-4" />
        <path className="walker-shoe" d="M-3-4h5q5 1 5 4H-3z" />
      </g>
      <g className="walker-body">
        <path className="walker-hoodie" d="M-7-32q0-5 5-5h4q5 0 5 5l1 15q-8 2.5-16 0z" />
        <path className="walker-neck" d="M-2-40h5v4q-2 2-5 0z" />
        <path className="walker-face" d="M-5-47q0-6 6-6 7 0 7 6l1.5 3q.2 1-1.2 1 .2 5-4.8 5.5-6 0-8-4z" />
        <path className="walker-hair" d="M-4.5-41Q-8-46-6-51-3-56 3-55.5 9-55 9-49.5 5-51 2-50 1-48 .5-45-1-47-2-45-2-42-4.5-41z" />
        <path className="walker-glasses" d="M4-48.3h4v3.6H4zM4-46.8L-1-46.3" />
        <path className="walker-smile" d="M5-41.2q1.5.6 2.6-.6" />
        <path className="walker-arm" d="M0-32L2-21" />
        <circle className="walker-hand" cx="2.2" cy="-19.5" r="2.2" />
      </g>
    </g>
  );
}

// A town building like the ones in Nürnberg: sandstone walls, a steep tiled roof
// with small roof windows, flower boxes, and a "Chörlein", the wooden bay window
// that the old town is known for.
const WINDOWS = [
  ...[997, 1017, 1036, 1055, 1075].map((x) => [x, 231, 16]),
  ...[997, 1017, 1055, 1075].map((x) => [x, 262, 17]),
  ...[997, 1015, 1057, 1075].map((x) => [x, 297, 15]),
];

function House() {
  return (
    <g>
      {/* Roof */}
      <path className="house-chimney" d="M1066 154h9v24h-9zM1064 152h13v4h-13z" />
      <path className="house-roof" d="M977 224L993 170h86l16 54z" />
      <path className="house-tiles" d="M990 180h92M987 190h98M984 200h104M981 210h110" />
      {[1008, 1036, 1064].map((x) => (
        <g key={x}>
          <path className="house-wall" d={`M${x - 7} 212v-14h14v14z`} />
          <path className="house-dormer" d={`M${x - 10} 199l10-11 10 11z`} />
          <path className="house-glass" d={`M${x - 3.8} 200.5h7.6v9h-7.6z`} />
        </g>
      ))}
      <path className="house-ledge" d="M976 222h120v5H976z" />

      {/* Walls */}
      <path className="house-wall" d="M984 227h104v105H984z" />
      <path className="house-stone" d="M984 288h104v44H984z" />
      <path className="house-joints" d="M984 299h104M984 310h104M984 321h104" />
      <path className="house-shade" d="M1080 227h8v105h-8z" />
      <path className="house-ledge" d="M982 254h108v3H982zM982 285h108v4H982z" />

      {/* Windows, with flower boxes on the first floor */}
      {WINDOWS.map(([x, y, height]) => (
        <g key={`${x}-${y}`}>
          <rect className="house-surround" x={x - 7.5} y={y - 2.5} width="15" height={height + 4.5} />
          <rect className="house-frame" x={x - 6.2} y={y - 1.2} width="12.4" height={height + 2.4} />
          {/* One wing with a single pane, like the window at the desk */}
          <rect className={(x + y) % 3 ? "house-glass" : "house-glass-dark"} x={x - 5} y={y} width="10" height={height} />
          <path className="house-shine" d={`M${x + 1} ${y}h3L${x - 5} ${y + 12}v-4z`} />
          <rect className="house-sill" x={x - 7.8} y={y + height + 1.2} width="15.6" height="1.8" />
          {y === 262 && <path className="house-flowers" d={`M${x - 6} 281h12`} />}
          {y === 262 && <path className="house-box" d={`M${x - 6.5} 282h13v3h-13z`} />}
        </g>
      ))}

      {/* Bay window above the door */}
      <path className="bay-roof" d="M1025 262l11-13 11 13z" />
      <path className="bay-wood" d="M1027 262h18v20l-4 5h-10l-4-5z" />
      <path className="house-glass" d="M1029.5 265h3.6v10h-3.6zM1034.2 265h3.6v10h-3.6zM1038.9 265h3.6v10h-3.6z" />

      {/* Door */}
      <path className="house-arch" d="M1025 332v-30q11-13 22 0v30z" />
      <path className="house-inside" d="M1028 332v-29q8-9 16 0v29z" />
      <path className="house-door" d="M1028 332v-29q8-9 16 0v29z" />
      <circle className="house-knob" cx="1041" cy="318" r="1.2" />
      <path className="house-step" d="M1023 329.5h26v3h-26z" />
    </g>
  );
}

// "travel" until the person is inside, "arriving" while the circle opens, then "home"
export type Stage = "travel" | "arriving" | "home";

// The hero picture tells one story:
//   1. India: a bus drives from Rajkot through Nadiad to Ahmedabad
//   2. a plane takes off, and the wide picture slides left to Germany
//   3. the plane lands in Nürnberg and the person walks into a house
//   4. a circle opens at the house and shows the person coding inside
// The movement is in portfolio.css (search for "drive", "fly", "swipe", "walk-home" and "open-home").
function JourneyScene({ onStage }: { onStage: (stage: Stage) => void }) {
  // Changing the key makes React rebuild the picture, which restarts the trip.
  const [trip, setTrip] = useState(0);
  // People who turned animations off go straight to the coding scene.
  const [stage, setStage] = useState<Stage>(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "home" : "travel",
  );

  useEffect(() => onStage(stage), [onStage, stage]);

  const replay = () => {
    setStage("travel");
    setTrip(trip + 1);
  };

  return (
    <div className="scene">
      <div className={`scene-picture is-${stage}`}>
      <svg
        key={trip}
        className="scene-trip"
        viewBox="0 0 560 460"
        role="img"
        aria-label="In Gujarat, India, a bus drives from Rajkot through Nadiad to Ahmedabad. A plane takes off there and lands in Nürnberg in Bavaria, Germany, where a person walks into a house."
      >
        <SceneryColours id="trip" />
        <g className="scene-zoom">
        <SkyLights id="trip" x={SUN_X} y={158} size={1.45} />

        {/* Clouds slide more slowly than the ground, so they look far away */}
        <g className="scene-sky">
          <g className="scene-cloud">
            <Cloud x={88} y={96} />
          </g>
          <g className="scene-cloud scene-cloud-slow">
            <Cloud x={458} y={160} size={0.75} />
            <Cloud x={635} y={100} />
          </g>
        </g>

        <g className="scene-world">
          <path className="scene-sea" d="M480 392 H720 V460 H480Z" />
          <path className="scene-wave" d="M556 420q9-8 18 0t18 0 18 0M572 442q9-8 18 0t18 0" />

          {/* Screen 1: India */}
          <path fill="url(#trip-hill)" d="M0 290 C70 215 150 215 220 265 S340 270 420 345 V460 H0Z" />
          <path className="hill-line" d="M0 312C70 246 150 244 226 290M60 262C100 236 150 238 190 262" />
          {INDIA_TREES.map(([x, y, size, kind]) => <Tree key={x} x={x} y={y} size={size} kind={kind} sun={SUN_X} />)}
          <path className="scene-land" d={`M0 350 L50 350 ${ROAD.slice(7)} L512 340 C532 348 524 420 540 460 H0Z`} />
          <path className="scene-road" d={`M0 350 L50 350 ${ROAD.slice(7)} L512 340`} />

          {/* Screen 2: Nürnberg */}
          <g transform="translate(878 270) scale(0.66)"><Castle /></g>
          <path fill="url(#trip-hill)" d="M672 332C745 318 802 262 915 264S1075 262 1120 276V400H672Z" />
          <path className="hill-line" d="M690 336C770 316 830 286 930 288M790 322C850 304 900 302 980 306" />
          <g transform="translate(878 268) scale(0.66)"><CastleShadow /></g>
          {HILL_TREES.map(([x, y, size, kind]) => <Tree key={x} x={x} y={y} size={size} kind={kind} sun={SUN_X + SLIDE} />)}
          <path className="scene-land" d="M636 460 C654 410 640 338 664 330 H1120 V460Z" />
          <path className="scene-road" d="M664 330 H1120" />
          {ROAD_TREES.map(([x, y, size, kind]) => <Tree key={x} x={x} y={y} size={size} kind={kind} />)}
          <House />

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
            <circle cx="330" cy="340" r="9" />
            <text x="330" y="378" textAnchor="middle">Ahmedabad</text>
          </g>
          <g className="scene-stop stop-4">
            <circle cx="930" cy="330" r="9" />
            <text x="930" y="368" textAnchor="middle">Nürnberg</text>
          </g>

          <g className="scene-bus" style={{ offsetPath: `path("${ROAD}")` }}>
            <g className="scene-bus-body">
              <Passenger ride="bus" x={6} y={-49} size={0.34} words={bot.film.bus} />
              <rect className="bus-shell" x="-44" y="-52" width="88" height="43" rx="9" />
              <rect className="bus-stripe" x="-44" y="-23" width="88" height="6" />
              <path className="bus-glass" d="M-36-44h16v14h-16zM-15-44H1v14h-16zM6-44h16v14H6zM27-44h9q4 0 4 4v10H27z" />
            </g>
            <circle className="bus-wheel" cx="-24" cy="-9" r="8" />
            <circle className="bus-wheel" cx="24" cy="-9" r="8" />
          </g>

          <g className="scene-plane" style={{ offsetPath: `path("${FLIGHT}")` }}>
            <Passenger ride="plane" x={-6} y={-30} size={0.34} words={bot.film.plane} />
            <g transform="scale(1.15)">
              <path className="plane-accent" d="M-34-24l-8-22h13l17 22z" />
              <path className="plane-body" d="M-38-28H16q20 2 24 12-4 9-22 9h-36q-18-2-20-21Z" />
              <path className="plane-glass" d="M20-24q9 2 13 7H20zM-16-22h6v6h-6zM-5-22h6v6h-6zM6-22h6v6H6z" />
              <path className="plane-door" d="M13-25h6.5v14H13z" />
              <path className="plane-accent" d="M-2-14h16L-8 3h-13z" />
            </g>
          </g>
          <Passenger ride="hop" x={336} y={289} size={0.34} />
          <path className="plane-stairs" d="M888 322h6v3h5v3h5v3" />
          <Walker onArrive={() => setStage((now) => (now === "travel" ? "arriving" : now))} />
        </g>
        </g>
      </svg>

      {/* Added only when the person is inside, so the typing starts at the right moment */}
      {stage !== "travel" && (
        <div className="scene-home" onAnimationEnd={(event) => event.animationName === "open-home" && setStage("home")}>
          <CodingScene />
        </div>
      )}
      </div>
      <button type="button" className="scene-replay" onClick={replay}>
        Replay the trip
      </button>
    </div>
  );
}

export default JourneyScene;
