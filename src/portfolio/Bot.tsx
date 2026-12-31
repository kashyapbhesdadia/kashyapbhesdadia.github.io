import "./bot.css";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import BotModel from "./BotModel";
import { bot } from "./data";
import useCurrentSection from "./useCurrentSection";

const SPEAKING_TIME = 7000;
const isCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Can visitors see the robot in the film? At the end that means its seat on the desk.
// Before that it travels around, so then a good part of the film has to be on screen.
function filmInView(isHome: boolean) {
  const seat = document.querySelector(isHome ? ".desk-bot" : ".scene-picture")?.getBoundingClientRect();
  if (!seat) return false;
  if (isHome) return seat.top > 76 && seat.bottom < window.innerHeight - 8;
  return seat.bottom > 68 + seat.height * 0.45 && seat.top < window.innerHeight - seat.height * 0.3;
}

// The eyes of the robot follow the mouse, in the film and in the corner
function useEyes() {
  useEffect(() => {
    if (isCalm()) return;
    const look = ({ clientX, clientY }: PointerEvent) => {
      document.querySelectorAll<SVGElement>(".bot-model").forEach((robot) => {
        const box = robot.getBoundingClientRect();
        if (!box.width) return;
        const [x, y] = [clientX - box.x - box.width / 2, clientY - box.y - box.height * 0.4];
        const far = Math.max(Math.hypot(x, y), 60);
        robot.style.setProperty("--look-x", `${((x / far) * 5).toFixed(1)}px`);
        robot.style.setProperty("--look-y", `${((y / far) * 4).toFixed(1)}px`);
      });
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, []);
}

type Spot = "film" | "corner";
interface BotProps { filmIsHome: boolean; hidden: boolean; onHide: () => void; onSeat: (sitting: boolean) => void }

// The guide. While the film is on screen the robot is only in there, and at the end it sits on
// the desk. When visitors scroll on, it jumps to the corner and says something about each section. Its words are in data.ts.
export default function Bot({ filmIsHome, hidden, onHide, onSeat }: BotProps) {
  const section = useCurrentSection();
  const robot = useRef<HTMLButtonElement>(null);
  const [place, setPlace] = useState<Spot>("film"); // where it belongs now: "film" or "corner"
  const [landed, setLanded] = useState<Spot>("film"); // where it was when the last jump ended
  const [words, setWords] = useState<string | null>(null);
  const sitting = hidden || (place === "film" && landed === "film");
  useEyes();

  useEffect(() => {
    // It leaves at once, but goes home only when the page stands still, so it lands on its seat
    let wait: number | undefined;
    const update = () => {
      clearTimeout(wait);
      if (filmInView(filmIsHome)) wait = window.setTimeout(() => setPlace("film"), 140);
      else setPlace("corner");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      clearTimeout(wait);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [filmIsHome]);

  // Jump between the desk and the corner in a small arc
  useLayoutEffect(() => {
    if (place === landed) return;
    const seat = document.querySelector(".desk-bot")?.getBoundingClientRect();
    const corner = robot.current?.getBoundingClientRect();
    if (!seat || !corner || isCalm()) {
      setLanded(place);
      return;
    }
    const size = seat.width / corner.width;
    // If the desk is far away already, jump from just above or below the screen
    const seatY = Math.min(Math.max(seat.y + seat.height / 2, -40), window.innerHeight + 40);
    const [x, y] = [seat.x + seat.width / 2 - corner.x - corner.width / 2, seatY - corner.y - corner.height / 2];
    const path = [
      { transform: `translate(${x}px, ${y}px) scale(${size})` },
      { transform: `translate(${x * 0.55}px, ${Math.min(y, 0) * 0.6 - 90}px) scale(${(1 + size) / 2}) rotate(-12deg)` },
      { transform: "none" },
    ];
    const jump = robot.current!.animate(place === "corner" ? path : path.toReversed(), { duration: 750, easing: "ease-in-out", fill: "backwards" });
    jump.onfinish = () => setLanded(place);
    return () => jump.cancel();
  }, [place, landed]);

  useLayoutEffect(() => onSeat(sitting), [onSeat, sitting]);

  // Say something about each new section, and be quiet again after a while
  const speaks = place === "corner" && landed === "corner" && !hidden;
  useEffect(() => {
    if (!speaks) return;
    const start = setTimeout(() => setWords(bot.lines[section]), 200);
    const stop = setTimeout(() => setWords(null), 200 + SPEAKING_TIME);
    return () => {
      clearTimeout(start);
      clearTimeout(stop);
      setWords(null);
    };
  }, [section, speaks]);

  if (hidden) return null;
  const talking = speaks && words;
  const isWaving = section === "contact" && talking;

  return (
    <aside className={isWaving ? "bot is-waving" : "bot"} aria-label={`${bot.name}, the guide`} hidden={sitting}>
      <div className="bot-bubble">
        <div role="status">{talking && <p key={words}>{words}</p>}</div>
        {talking && (
          <button type="button" className="bot-close" onClick={onHide} aria-label={`Hide ${bot.name}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        )}
      </div>
      <button ref={robot} type="button" className="bot-button" onClick={() => setWords(words ? null : bot.lines[section])} aria-label={`Ask ${bot.name} about this section`}>
        <svg viewBox="-4 -4 108 112" aria-hidden="true"><BotModel /></svg>
      </button>
    </aside>
  );
}
