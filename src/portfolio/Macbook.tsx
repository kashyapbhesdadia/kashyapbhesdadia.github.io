import { siApple } from "simple-icons";
import { points } from "./iso";
import { COLUMNS, KEY, PRESSED_KEYS, ROWS } from "./typing";

const TOP = 80.9; // height of the keyboard above the floor

const keyShape = (x: number, y: number, depth: number, width: number) => points([x, y, TOP], [x + depth, y, TOP], [x + depth, y + width, TOP], [x, y + width, TOP]);

// The flat part: a thin silver body, black keys in a dark area, and a big trackpad
export function MacbookBase() {
  return (
    <g>
      <polygon className="mac-side" points={points([19, 81, 80.6], [57, 81, 80.6], [57, 81, 79.2], [19, 81, 79.2])} />
      <polygon className="mac-body" points={points([19, 29, TOP], [57, 29, TOP], [57, 81, TOP], [19, 81, TOP])} />
      <polygon className="mac-well" points={points([35.4, 33.2, TOP], [54.6, 33.2, TOP], [54.6, 76.4, TOP], [35.4, 76.4, TOP])} />
      {ROWS.slice(1).map((x) => COLUMNS.map((y) => (
        <polygon key={`${x}-${y}`} className="mac-key" points={keyShape(x, y, KEY.depth, KEY.width)} />
      )))}
      {/* The row with the space bar */}
      {[0, 1, 2, 8, 9, 10].map((i) => <polygon key={i} className="mac-key" points={keyShape(ROWS[0], COLUMNS[i], KEY.depth, KEY.width)} />)}
      <polygon className="mac-key" points={keyShape(ROWS[0], COLUMNS[3], KEY.depth, 18.4)} />
      {/* Keys light up when they are pressed */}
      {PRESSED_KEYS.map((name) => {
        const [row, column] = name === "space" ? [0, 3] : name.split("-").map(Number);
        return (
          <polygon
            key={name}
            className="mac-key-lit"
            data-key={name}
            opacity="0"
            points={keyShape(ROWS[row], COLUMNS[column], KEY.depth, name === "space" ? 18.4 : KEY.width)}
          />
        );
      })}
      <polygon className="mac-trackpad" points={points([21.5, 45, TOP], [33.5, 45, TOP], [33.5, 65, TOP], [21.5, 65, TOP])} />
    </g>
  );
}

// The outline of the open screen, for the darkness on it at night (see CodingScene.tsx)
export function LidShape() {
  return (
    <g fill="#777" stroke="#777" strokeWidth="2.4" strokeLinejoin="round">
      <polygon points={points([57, 30, 81], [57, 80, 81], [74.4, 80, 113], [74.4, 30, 113])} />
      <polygon points={points([58, 30.5, 81], [58, 80, 81], [75.6, 80, 112.4], [75.6, 30.5, 112.4])} />
    </g>
  );
}

// The open screen, seen from the back
export function MacbookLid() {
  return (
    <g>
      <polygon className="mac-hinge" points={points([57, 31, 80.5], [57, 79, 80.5], [58.5, 79, 81.5], [58.5, 31, 81.5])} />
      <polygon className="mac-lid-edge" points={points([57, 30, 81], [57, 80, 81], [74.4, 80, 113], [74.4, 30, 113])} />
      <polygon className="mac-lid" fill="url(#cd-lid)" points={points([58, 30.5, 81], [58, 80, 81], [75.6, 80, 112.4], [75.6, 30.5, 112.4])} />
      <g transform="matrix(0.866 -0.5 -0.43 0.62 235.5 180)">
        <path className="coder-logo" d={siApple.path} transform="scale(0.72) translate(-12 -12)" />
      </g>
    </g>
  );
}
