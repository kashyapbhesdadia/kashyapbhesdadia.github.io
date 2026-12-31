import { useEffect, type RefObject } from "react";

const AFTER = 250; // the zoom is over when nothing changed for this many milliseconds

// Marks the element with data-zooming while someone zooms in or out. Blurred shadows are slow
// to draw at a new size, so coding.css leaves the blur out for that moment.
export default function useZooming(ref: RefObject<SVGSVGElement | null>) {
  useEffect(() => {
    const view = window.visualViewport!;
    const element = ref.current!;
    let scale = view.scale;
    let sharpness = window.devicePixelRatio;
    let wait: number | undefined;
    const update = () => {
      if (view.scale === scale && window.devicePixelRatio === sharpness) return; // only a new window size
      scale = view.scale;
      sharpness = window.devicePixelRatio;
      element.dataset.zooming = "";
      clearTimeout(wait);
      wait = window.setTimeout(() => { delete element.dataset.zooming; }, AFTER);
    };
    view.addEventListener("resize", update);
    return () => {
      clearTimeout(wait);
      view.removeEventListener("resize", update);
    };
  }, [ref]);
}
