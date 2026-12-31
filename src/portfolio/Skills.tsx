import type { CSSProperties } from "react";
import {
  siC, siCplusplus, siCss, siDrizzle, siExpress, siGit, siGithub, siHtml5,
  siJavascript, siMysql, siNodedotjs, siPostgresql, siPostman, siPython,
  siReact, siTailwindcss, siVite,
} from "simple-icons";
import { skills } from "./data";
import Reveal from "./Reveal";

// Logo for each skill name used in data.ts
const LOGOS: Record<string, string> = {
  React: siReact.path,
  JavaScript: siJavascript.path,
  HTML: siHtml5.path,
  CSS: siCss.path,
  "Tailwind CSS": siTailwindcss.path,
  Vite: siVite.path,
  "Node.js": siNodedotjs.path,
  Express: siExpress.path,
  "Drizzle ORM": siDrizzle.path,
  PostgreSQL: siPostgresql.path,
  MySQL: siMysql.path,
  Python: siPython.path,
  "C++": siCplusplus.path,
  C: siC.path,
  Git: siGit.path,
  GitHub: siGithub.path,
  Postman: siPostman.path,
};

// Simple "two arrows" picture for skills without a logo, such as REST APIs
const DEFAULT_LOGO = "M7 3 1 9l6 6v-4h9V7H7zM17 9v4H8v4h9v4l6-6z";

function Skills() {
  return (
    <section id="skills" className="section wrap">
      <Reveal><h2>What I work with</h2></Reveal>
      <div className="skills">
        {skills.map((group, groupIndex) => (
          <Reveal key={group.title} delay={groupIndex * 90} className="skill-group">
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((name, i) => (
                <li key={name} className="skill" style={{ "--i": groupIndex * 2 + i } as CSSProperties}>
                  <span className={`skill-logo bg-${group.color}`}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={LOGOS[name] ?? DEFAULT_LOGO} />
                    </svg>
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Skills;
