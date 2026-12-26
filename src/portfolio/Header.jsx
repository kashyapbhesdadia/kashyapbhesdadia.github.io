import { useEffect, useState } from "react";
import { navLinks, profile } from "./data";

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

function useCurrentSection() {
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

function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const current = useCurrentSection();
  const close = () => setOpen(false);
  const markCurrent = (id) => (id === current ? "location" : undefined);

  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="logo" href="#top" onClick={close}>
          {profile.firstName}
          <span aria-hidden="true" />
        </a>

        <nav id="main-nav" className={open ? "nav is-open" : "nav"} aria-label="Main">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={close} aria-current={markCurrent(link.id)}>
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={close} aria-current={markCurrent("contact")}>
            Contact
          </a>
        </nav>

        <button
          type="button"
          className="icon-button"
          onClick={onToggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {theme === "dark" ? (
              <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
            ) : (
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
            )}
          </svg>
        </button>

        <button
          type="button"
          className="icon-button menu-button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 7h18M3 12h18M3 17h18"} />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Header;
