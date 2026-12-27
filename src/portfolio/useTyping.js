import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { shapesFor } from "./hand";
import { ALL_LETTERS, NO_LETTERS, poseAt } from "./typing";

// The one clock of the typing. On every frame it moves the arms, hands, fingers and shadows,
// lights the keys and writes the letters, all in one go. CSS animations are not used here on
// purpose: a browser may run some of them ahead of others, and then the wrists come apart.
// Moving parts are marked with data-move, fingers with data-finger, and keys with data-key.
export default function useTyping(ref) {
  const [still] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [letters, setLetters] = useState(still ? ALL_LETTERS : NO_LETTERS);

  useEffect(() => {
    if (still) return;
    const scene = ref.current.closest("svg");
    let start;
    let written = NO_LETTERS;
    let frame;

    const set = (element, name, value) => {
      if (element.getAttribute(name) !== value) element.setAttribute(name, value);
    };
    const draw = (now) => {
      start ??= now;
      const pose = poseAt((now - start) / 1000);
      scene.querySelectorAll("[data-move]").forEach((part) => set(part, "transform", pose.transforms[part.dataset.move]));
      const shapes = shapesFor(pose.tips);
      scene.querySelectorAll("[data-finger]").forEach((finger) => {
        for (const path of finger.children) set(path, "d", shapes[finger.dataset.finger][path.dataset.part]);
      });
      scene.querySelectorAll("[data-key]").forEach((key) => set(key, "opacity", pose.flashes[key.dataset.key]));
      if (pose.letters.some((count, line) => count !== written[line])) {
        written = pose.letters;
        flushSync(() => setLetters(written)); // in this same frame, not the next one
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [ref, still]);

  return letters;
}

// Only while developing: a page that is open during a change would keep running the old
// movement, so load it again.
import.meta.hot?.accept(() => window.location.reload());
