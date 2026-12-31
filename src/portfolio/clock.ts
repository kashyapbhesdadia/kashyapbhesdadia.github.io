// Calls draw(seconds) for every new picture on the screen. If the browser is busy for a moment,
// for example while someone zooms, the clock waits for it, so movements go on from where they
// were and don't jump ahead. Returns a function that stops it.
const LONGEST_STEP = 0.034; // seconds, two pictures at 60 per second

export function onEveryFrame(draw: (seconds: number) => void) {
  let seconds = 0;
  let last: number | undefined;
  let frame: number;
  const next = (now: number) => {
    if (last !== undefined) seconds += Math.min((now - last) / 1000, LONGEST_STEP);
    last = now;
    draw(seconds);
    frame = requestAnimationFrame(next);
  };
  frame = requestAnimationFrame(next);
  return () => cancelAnimationFrame(frame);
}
