import { points } from "./iso";

// Its corner nearest to the back, and its width, depth and height
interface BoxProps { name: string; x: number; y: number; z: number; w: number; d: number; h: number }

// A solid block with its three visible sides. "name" picks its colours in coding.css.
function Box({ name, x, y, z, w, d, h }: BoxProps) {
  const [right, front, top] = [x + w, y + d, z + h];
  return (
    <g className={`iso iso-${name}`}>
      <polygon className="side-left" points={points([x, front, top], [right, front, top], [right, front, z], [x, front, z])} />
      <polygon className="side-right" points={points([right, y, top], [right, front, top], [right, front, z], [right, y, z])} />
      <polygon className="side-top" points={points([x, y, top], [right, y, top], [right, front, top], [x, front, top])} />
    </g>
  );
}

export default Box;
