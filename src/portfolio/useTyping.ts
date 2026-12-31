import { useEffect, useState, type RefObject } from "react";
import { flushSync } from "react-dom";
import { onEveryFrame } from "./clock";
import { shapesFor, type FingerPart } from "./hand";
import { ALL_LETTERS, NO_LETTERS, poseAt } from "./typing";

// The one clock of the typing. On every frame it moves the arms, hands, fingers and shadows,
// lights the keys and writes the letters, all in one go. CSS animations are not used here on
// purpose: a browser may run some of them ahead of others, and then the wrists come apart.
// Moving parts are marked with data-move, fingers with data-finger, and keys with data-key.
export default function useTyping(ref: RefObject<SVGElement | null>) {
  const [still] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [letters, setLetters] = useState(still ? ALL_LETTERS : NO_LETTERS);

  useEffect(() => {
    if (still) return;
    const scene = ref.current!.closest("svg")!;
    let written = NO_LETTERS;

    const set = (element: Element, name: string, value: string) => {
      if (element.getAttribute(name) !== value) element.setAttribute(name, value);
    };
    return onEveryFrame((seconds) => {
      const pose = poseAt(seconds);
      scene.querySelectorAll<SVGElement>("[data-move]").forEach((part) => set(part, "transform", pose.transforms[part.dataset.move!]));
      const shapes = shapesFor(pose.tips);
      scene.querySelectorAll<SVGElement>("[data-finger]").forEach((finger) => {
        for (const path of finger.children as HTMLCollectionOf<SVGElement>) set(path, "d", shapes[finger.dataset.finger!][path.dataset.part as FingerPart]);
      });
      scene.querySelectorAll<SVGElement>("[data-key]").forEach((key) => set(key, "opacity", pose.flashes[key.dataset.key!]));
      if (pose.letters.some((count, line) => count !== written[line])) {
        written = pose.letters;
        flushSync(() => setLetters(written)); // in this same frame, not the next one
      }
    });
  }, [ref, still]);

  return letters;
}

// Only while developing: a page that is open during a change would keep running the old
// movement, so load it again.
import.meta.hot?.accept(() => window.location.reload());
