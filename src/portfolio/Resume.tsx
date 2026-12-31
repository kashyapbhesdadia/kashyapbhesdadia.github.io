import Reveal from "./Reveal";
import { resume } from "./data";

// A small card with the real resume. Scroll inside it to read both pages.
// To update it, replace the files in public/resume (see README.md).
function Resume() {
  return (
    <section id="resume" className="section wrap">
      <Reveal><h2>Resume</h2></Reveal>

      {/* The facts set the height of this row, and the resume card fills it */}
      <div className="resume">
        <Reveal className="resume-card">
          <div className="resume-bar">
            <span>{resume.fileName}</span>
            <a
              className="icon-button"
              href={resume.file}
              target="_blank"
              rel="noreferrer"
              aria-label="Open resume in a new tab"
              title="Open in a new tab"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </a>
            <a
              className="icon-button"
              href={resume.file}
              download={resume.fileName}
              aria-label="Download resume as PDF"
              title="Download PDF"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v12M7 10.5l5 5 5-5M4 20h16" />
              </svg>
            </a>
          </div>
          <div className="resume-pages" tabIndex={0} role="group" aria-label="Resume preview">
            {resume.pages.map((page, i) => (
              <img key={page} src={page} width="1300" height="1682" loading="lazy" alt={`Resume page ${i + 1}`} />
            ))}
          </div>
        </Reveal>

        <Reveal>
          <dl className="facts">
            {resume.facts.map(([label, answer]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{answer}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export default Resume;
