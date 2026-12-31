import { useEffect, useState, type ReactNode } from "react";
import "@fontsource-variable/overpass";
import "./portfolio.css";
import {
  achievements,
  bot,
  busProject,
  education,
  experience,
  openSource,
  profile,
  projects,
} from "./data";
import Bot from "./Bot";
import Header, { type Theme } from "./Header";
import JourneyScene, { type Stage } from "./JourneyScene";
import PharmacyDemo from "./PharmacyDemo";
import Resume from "./Resume";
import Reveal from "./Reveal";
import SeatMap from "./SeatMap";
import Skills from "./Skills";
import VisitCount from "./VisitCount";

const YEAR = new Date().getFullYear();

function getStartTheme(): Theme {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

interface LinkProps { href: string; children: ReactNode; className?: string; label?: string }

function ExternalLink({ href, children, className, label }: LinkProps) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer" aria-label={label}>
      {children}
    </a>
  );
}

function TechList({ items }: { items: string[] }) {
  return (
    <ul className="tech">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Hero({ onStage }: { onStage: (stage: Stage) => void }) {
  return (
    <section id="top" className="hero wrap">
      <div className="hero-text">
        <h1>
          Hi, I'm {profile.firstName}. I build web apps end to end.
        </h1>
        <p className="lead">{profile.intro}</p>
        <div className="actions">
          <a className="button button-main" href="#projects">See my projects</a>
          <ExternalLink className="button" href={profile.github}>GitHub</ExternalLink>
          <ExternalLink className="button" href={profile.linkedin}>LinkedIn</ExternalLink>
        </div>
      </div>
      <JourneyScene onStage={onStage} />
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section band">
      <div className="wrap experience">
        <Reveal>
          <h2>Experience</h2>
          <h3>{experience.role}</h3>
          <p className="muted">{experience.company}<br />{experience.period}</p>
          <p>{experience.summary}</p>
        </Reveal>
        <Reveal delay={100}><PharmacyDemo /></Reveal>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section wrap">
      <Reveal><h2>Projects</h2></Reveal>

      <Reveal className="feature">
        <div>
          <h3>{busProject.title}</h3>
          <p className="feature-date">{busProject.period}</p>
          <p>{busProject.text}</p>
          <TechList items={busProject.tech} />
          <ExternalLink className="button" href={busProject.code}>View the code</ExternalLink>
        </div>
        <SeatMap />
      </Reveal>

      <div className="projects">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 100} className="project">
            <div className={`project-top bg-${project.color}`}><h3>{project.title}</h3></div>
            <div className="project-body">
              <p>{project.text}</p>
              <TechList items={project.tech} />
              <div className="project-links">
                <ExternalLink href={project.code} label={`${project.title} code on GitHub`}>Code</ExternalLink>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function OpenSource() {
  return (
    <section id="open-source" className="section wrap">
      <Reveal>
        <h2>Open source</h2>
        <p className="lead">Projects I contribute to alongside my studies.</p>
      </Reveal>
      <ul className="oss">
        {openSource.map((project, i) => (
          <li key={project.name}>
            <Reveal delay={i * 80} className="oss-row">
              <h3><span className={`oss-dot bg-${project.color}`} />{project.name}</h3>
              <p>{project.about}</p>
              <div>
                <h4>What I work on</h4>
                <p>{project.work}</p>
              </div>
              <ExternalLink href={project.url} label={`${project.name} on GitHub`}>View project</ExternalLink>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section band">
      <div className="wrap education">
        <div>
          <Reveal><h2>Education</h2></Reveal>
          <ol className="stops">
            {education.map((stop, i) => (
              <li key={stop.school}>
                <Reveal delay={i * 100}>
                  <p className="muted">{stop.place}, {stop.period}</p>
                  <h3>{stop.degree}</h3>
                  <p>{stop.school}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <Reveal><h2>Certificates and hackathons</h2></Reveal>
          {achievements.map((item, i) => (
            <Reveal key={item.title} delay={i * 100} className="achievement">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section wrap">
      <Reveal className="contact">
        <h2>Let's talk</h2>
        <p>Have a role, a project or a question? Email is the best way to reach me.</p>
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="actions">
          <ExternalLink className="button" href={profile.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink className="button" href={profile.github}>GitHub</ExternalLink>
        </div>
      </Reveal>
    </section>
  );
}

function Portfolio() {
  const [theme, setTheme] = useState(getStartTheme);
  const [stage, setStage] = useState<Stage>("travel"); // of the film
  const [botInFilm, setBotInFilm] = useState(true); // or else in the corner
  const [botHidden, setBotHidden] = useState(() => localStorage.getItem("bot") === "hidden");

  // If someone opens a link like /#projects, scroll there once the page exists.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  const showBot = (show: boolean) => {
    localStorage.setItem("bot", show ? "shown" : "hidden");
    setBotHidden(!show);
  };

  return (
    <div className="pf" data-theme={theme} data-bot={botInFilm ? "film" : "corner"}>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero onStage={setStage} />
        <Skills />
        <Experience />
        <Projects />
        <OpenSource />
        <Education />
        <Resume />
        <Contact />
      </main>
      <footer className="wrap footer">
        <p>{profile.name}, {YEAR}</p>
        <VisitCount />
        {botHidden && <button type="button" className="footer-button" onClick={() => showBot(true)}>Show {bot.name}, the guide</button>}
        <a href="#top">Back to top</a>
      </footer>
      <Bot filmIsHome={stage === "home"} hidden={botHidden} onHide={() => showBot(false)} onSeat={setBotInFilm} />
    </div>
  );
}

export default Portfolio;
