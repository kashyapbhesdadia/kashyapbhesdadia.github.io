import { useEffect, useState } from "react";
import { navLinks, type SectionId } from "./data";

const sectionIds: SectionId[] = ["top", ...navLinks.map((link) => link.id), "contact"];

// A section becomes the current one when it fills most of the screen, whether you scroll down
// or up to it. Until then the one before stays current.
function findCurrentSection(previous: SectionId): SectionId {
  const { scrollHeight, clientHeight } = document.documentElement;
  const atBottom = window.scrollY > 0 && window.scrollY + clientHeight >= scrollHeight - 2;
  if (atBottom) return sectionIds.at(-1)!;

  const tops = sectionIds.map((id) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity);
  const lastAbove = (part: number) => Math.max(0, tops.findLastIndex((top) => top <= clientHeight * part));

  const first = lastAbove(0.3);
  // A short section never fills the screen, so seeing its beginning is enough
  const last = tops[first] >= 0 ? first : lastAbove(0.7);
  const index = Math.min(Math.max(sectionIds.indexOf(previous), first), last);
  return sectionIds[index];
}

export default function useCurrentSection() {
  const [current, setCurrent] = useState<SectionId>("top");

  useEffect(() => {
    const update = () => setCurrent(findCurrentSection);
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
