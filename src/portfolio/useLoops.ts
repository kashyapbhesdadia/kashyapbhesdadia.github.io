import { useEffect, type RefObject } from "react";
import { onEveryFrame } from "./clock";

// The small movements at the desk that never stop: breathing, nodding, blinking, the steam and
// the lights of the robot. As CSS animations, each of them gets a layer of its own in the
// browser, and all those layers are drawn again while someone zooms in or out, which stutters.
// Here one clock sets them, so the desk stays a single picture.

// Starts and stops softly: turns an even 0 to 1 into a gentle one
const soft = (part: number) => part * part * (3 - 2 * part);
// There and back again, softly, with this many seconds for one way
const sway = (time: number, seconds: number) => soft(1 - Math.abs(((time / seconds) % 2) - 1));
const mix = (from: number, to: number, part: number) => from + (to - from) * part;

// Closes the eyes for a moment at the end of each round. 1 is open.
const blink = (time: number, seconds: number, start: number) => {
  const part = (time / seconds) % 1;
  if (part < start) return 1;
  return mix(0.1, 1, Math.abs((part - start) / (1 - start) - 0.5) * 2);
};

// A wisp of steam rises, spreads out and fades. Each step: part of the round, opacity, x, y, width, height
const STEAM = [
  [0, 0, 0, 2, 0.6, 0.45],
  [0.22, 0.95, -0.32, 0, 0.76, 0.65],
  [0.55, 0.6, -0.8, -3, 1, 0.95],
  [1, 0, 1.6, -10, 1.7, 1.2],
];
function steam(time: number, { seconds, start }: { seconds: number; start: number }) {
  const part = ((time - start) / seconds) % 1;
  const next = STEAM.findIndex(([end]) => end > part);
  const [from, to] = [STEAM[next - 1], STEAM[next]];
  const [opacity, x, y, wide, high] = from.slice(1).map((v, i) => mix(v, to[i + 1], (part - from[0]) / (to[0] - from[0])));
  return { opacity: opacity.toFixed(3), transform: `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${wide.toFixed(3)} ${high.toFixed(3)})` };
}

// For each part: which attributes it has at a moment in time
type Loop = (time: number, part: SVGElement) => Record<string, string>;
const LOOPS: Record<string, Loop> = {
  ".coder-body": (time) => ({ transform: `translate(0 ${(-sway(time, 3)).toFixed(2)})` }),
  ".coder-head": (time) => ({ transform: `rotate(${mix(4, 6.5, sway(time, 6)).toFixed(2)} 152 90)` }),
  ".coder-eyes": (time) => ({ transform: `translate(0 67) scale(1 ${blink(time, 5, 0.95).toFixed(2)}) translate(0 -67)` }),
  ".desk-bot .bot-eyes": (time) => ({ transform: `scale(1 ${blink(time, 4.6, 0.94).toFixed(2)})` }),
  ".desk-bot .bot-lamp": (time) => ({ opacity: mix(1, 0.55, sway(time, 2.4)).toFixed(2) }),
  ".steam-wisp": (time, { dataset }) => steam(time, { seconds: Number(dataset.seconds), start: Number(dataset.start) }),
};

export default function useLoops(ref: RefObject<SVGSVGElement | null>) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const parts = Object.entries(LOOPS).flatMap(([selector, loop]) => [...ref.current!.querySelectorAll<SVGElement>(selector)].map((part) => [part, loop] as const));
    return onEveryFrame((seconds) => {
      for (const [part, loop] of parts) {
        for (const [name, value] of Object.entries(loop(seconds, part))) {
          if (part.getAttribute(name) !== value) part.setAttribute(name, value);
        }
      }
    });
  }, [ref]);
}
