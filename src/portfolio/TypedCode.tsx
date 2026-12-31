import { useRef } from "react";
import { CODE } from "./code";
import { ALL_LETTERS } from "./typing";
import useTyping from "./useTyping";

const LETTER = 3.85; // width of one letter

// The code in the floating window, typed letter by letter
function TypedCode() {
  const ref = useRef<SVGGElement>(null);
  const letters = useTyping(ref);

  // The cursor is on the last line that has letters
  const cursorLine = Math.max(letters.findLastIndex((count) => count > 0), 0);
  const finished = letters.every((count, line) => count === ALL_LETTERS[line]);

  return (
    <g ref={ref}>
      {CODE.map(([spaces, words], line) => {
        const y = 27 + line * 9.6;
        let left = letters[line];
        const visible: typeof words = [];
        for (const [word, color] of words) {
          if (left <= 0) break;
          visible.push([word.slice(0, left), color]);
          left -= word.length;
        }
        return (
          <g key={line}>
            <text className="code-number" x="9" y={y} textAnchor="end">{line + 1}</text>
            <text className="code-line" x={15 + spaces * LETTER} y={y}>
              {visible.map(([word, color], i) => <tspan key={i} className={`code-${color}`}>{word}</tspan>)}
            </text>
          </g>
        );
      })}
      <rect
        className={finished ? "code-cursor is-idle" : "code-cursor"}
        x={15.6 + (CODE[cursorLine][0] + letters[cursorLine]) * LETTER}
        y={21.6 + cursorLine * 9.6}
        width="3"
        height="6.6"
      />
    </g>
  );
}

export default TypedCode;
