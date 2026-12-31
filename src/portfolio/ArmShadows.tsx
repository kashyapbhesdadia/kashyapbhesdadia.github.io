import { castOn, fromLamp, fromSun, iso, lift, limb, points, type Light, type Place, type Point } from "./iso";
import { ARMS, HANDS, onHand, type Hand, type HandName } from "./typing";
import { SwingingArm } from "./Arm";

// The shadows of the forearms and hands. Each one uses the same movement as its arm or hand,
// so they always move together. They fall on the desk and, a little higher, on the laptop.
const SURFACES = { desk: 79, laptop: 81 };

// Where the elbows rest on the edge of the desk, as points on the picture
const ELBOWS: Record<HandName, Point> = { far: [197, 147], near: [147, 164] };

const onPicture = (place: Place) => iso(...place).split(",").map(Number) as Point;

function forearm(name: HandName, plane: number, light: Light) {
  const cast = castOn(plane, light);
  const [elbow, wrist] = [lift(ELBOWS[name], 83.5), lift(ARMS[name].wrist, 84.5)];
  return limb(onPicture(cast(elbow)), onPicture(cast(wrist)), 6, 5.2);
}

function handShape(hand: Hand, plane: number, light: Light) {
  const outline: Place[] = [[10, -4, 84], [20, -5.5, 85.5], [28, -5, 83], [30, 0, 83], [28, 5, 83], [20, 5.5, 85.5], [10, 4, 84]];
  return points(...outline.map((place) => castOn(plane, light)(onHand(hand, ...place))));
}

function Shapes({ plane, light }: { plane: number; light: Light }) {
  return HANDS.map((hand) => (
    <g key={hand.name}>
      <SwingingArm name={hand.name}><path d={forearm(hand.name, plane, light)} /></SwingingArm>
      <g data-move={`hand-${hand.name}`}>
        <polygon points={handShape(hand, plane, light)} />
      </g>
    </g>
  ));
}

export default function ArmShadows({ on }: { on: keyof typeof SURFACES }) {
  return ([["by-day", fromSun], ["at-night", fromLamp]] satisfies [string, Light][]).map(([time, light]) => (
    <g key={time} className={time} clipPath={`url(#cd-${on}-top)`}>
      <g className={`arm-shadow on-${on}`} filter="url(#cd-shadow-arm)">
        <Shapes plane={SURFACES[on]} light={light} />
      </g>
    </g>
  ));
}
