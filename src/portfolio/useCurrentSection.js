import { useEffect, useState } from "react";
import { navLinks } from "./data";

const sectionIds = [...navLinks.map((link) => link.id), "contact"];

// The current section is the last one that has scrolled past the upper part of the screen.
// Above the first section there is none.
function findCurrentSection() {
  const { scrollHeight, clientHeight } = document.documentElement;
  const atBottom = window.scrollY > 0 && window.scrollY + clientHeight >= scrollHeight - 2;
  if (atBottom) return sectionIds.at(-1);

  const line = clientHeight * 0.3;
  return sectionIds.findLast((id) => document.getElementById(id)?.getBoundingClientRect().top <= line);
}

export default function useCurrentSection() {
  const [current, setCurrent] = useState();

  useEffect(() => {
    const update = () => setCurrent(findCurrentSection());
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return current;
}
