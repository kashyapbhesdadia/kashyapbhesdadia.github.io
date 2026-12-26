import { useEffect, useRef, useState } from "react";
import { CODE } from "./code";
import { BUSY, LOOP } from "./typing";

const LETTER = 3.85; // width of one letter
const CLEAR_AT = 12.4; // the finished code is cleared here, just before the next round

const LENGTHS = CODE.map(([, words]) => words.reduce((sum, [word]) => sum + word.length, 0));

// How many letters of each line are written at this time, in seconds
function lettersAt(time) {
  if (time >= CLEAR_AT) return LENGTHS.map(() => 0);
  return LENGTHS.map((length, line) => {
    const [start, end] = BUSY[line];
    const part = Math.min(Math.max((time - start) / (end - start), 0), 1);
    return Math.ceil(length * part);
  });
}

// The code in the floating window, typed letter by letter
function TypedCode() {
  const ref = useRef(null);
  // People who turned animations off see the finished code
  const [letters, setLetters] = useState(() =>
    lettersAt(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 11 : 0),
  );

  useEffect(() => {
    // The moving hands are the clock, so the typing and the code always stay together
    const clock = ref.current.closest("svg").querySelector(".typing-hand")?.getAnimations()[0];
    if (!clock) return;
    const timer = setInterval(() => {
      const next = lettersAt(((clock.currentTime ?? 0) / 1000) % LOOP);
      setLetters((now) => (next.every((count, line) => count === now[line]) ? now : next));
    }, 40);
    return () => clearInterval(timer);
  }, []);

  // The cursor is on the last line that has letters
  const cursorLine = Math.max(letters.findLastIndex((count) => count > 0), 0);
  const finished = letters.every((count, line) => count === LENGTHS[line]);

  return (
    <g ref={ref}>
      {CODE.map(([spaces, words], line) => {
        const y = 27 + line * 9.6;
        let left = letters[line];
        const visible = [];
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
