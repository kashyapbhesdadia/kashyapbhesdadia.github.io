import { achievements, education, experience, profile, resume, skills } from "./data";
import Reveal from "./Reveal";

// A one-page resume shown directly on the site, styled like a sheet of paper.
function Resume() {
  return (
    <section id="resume" className="section wrap">
      <Reveal><h2>Resume</h2></Reveal>

      <Reveal className="resume">
        <header>
          <div>
            <h3>{profile.name}</h3>
            <p>{resume.title}, {resume.location}</p>
          </div>
          <p className="resume-links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            </span>
          </p>
        </header>

        <div className="resume-main">
          <section>
            <h4>Profile</h4>
            <p>{resume.profile}</p>
            <p className="resume-looking">{resume.lookingFor}</p>
          </section>

          <section>
            <h4>Experience</h4>
            <p className="resume-line">
              <strong>{experience.role}</strong>
              <span>{experience.period}</span>
            </p>
            <p>{experience.company}</p>
            <ul>
              {resume.experience.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </section>

          <section>
            <h4>Projects</h4>
            {resume.projects.map((project) => (
              <div key={project.name} className="resume-item">
                <p className="resume-line">
                  <strong>{project.name}</strong>
                  <span>{project.period}</span>
                </p>
                <p>{project.text}</p>
              </div>
            ))}
          </section>

          <section>
            <h4>Certificates and hackathons</h4>
            <p>{achievements.map((item) => item.title).join(", ")}</p>
          </section>
        </div>

        <div className="resume-side">
          <section>
            <h4>Education</h4>
            {education.map((item) => (
              <div key={item.school} className="resume-item">
                <strong>{item.degree}</strong>
                <p>{item.school}</p>
                <p>{item.period}</p>
              </div>
            ))}
          </section>

          <section>
            <h4>Skills</h4>
            {skills.map((group) => (
              <p key={group.title} className="resume-item">
                <strong>{group.title}: </strong>
                {group.items.join(", ")}
              </p>
            ))}
          </section>
        </div>
      </Reveal>
    </section>
  );
}

export default Resume;
