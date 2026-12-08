import { content } from "../content";

function SectionHeading({ id, label, title }: { id: string; label: string; title: string }) {
  return (
    <div className="portfolio-heading" data-reveal>
      <p className="eyebrow">{label}</p>
      <h2 id={id}>{title}<span className="heading-period">.</span></h2>
    </div>
  );
}

export function PortfolioSections() {
  const { identity, about, experience, skills, achievements, leadership, education, certifications } = content;

  return (
    <>
      <section className="portfolio-section" id="experience" aria-labelledby="experience-heading">
        <SectionHeading id="experience-heading" label="02 / EXPERIENCE" title="Experience" />
        <ol className="timeline">
          {experience.map((entry, index) => (
            <li className={`timeline-entry${index === 0 ? " timeline-featured" : ""}`} key={entry.role} data-reveal>
              <p className="timeline-date">{entry.period}</p>
              <div className="timeline-content">
                <h3>{entry.role}</h3>
                <p className="timeline-organization">{entry.organization}</p>
                {"status" in entry && <p className="experience-type">{entry.status}</p>}
                {entry.role === "Power BI Intern" && <p className="experience-type">Training program</p>}
                <p className="entry-description">{entry.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="portfolio-section" id="about" aria-labelledby="about-heading">
        <SectionHeading id="about-heading" label="03 / ABOUT" title="About" />
        <p className="about-copy" data-reveal>{about}</p>
      </section>

      <section className="portfolio-section" id="skills" aria-labelledby="skills-heading">
        <SectionHeading id="skills-heading" label="04 / CAPABILITIES" title="Skills" />
        <div className="capability-map">
          {Object.entries(skills).map(([group, items]) => (
            <div className="capability-group" key={group} data-reveal>
              <h3>{group}</h3>
              <ul>
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="portfolio-section" id="achievements" aria-labelledby="achievements-heading">
        <SectionHeading id="achievements-heading" label="05 / RECOGNITION" title="Achievements" />
        <ul className="achievement-list">
          {achievements.map((achievement) => (
            <li key={achievement} data-reveal>
              <span className="achievement-marker" aria-hidden="true" />
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="portfolio-section" id="leadership" aria-labelledby="leadership-heading">
        <SectionHeading id="leadership-heading" label="06 / LEADERSHIP" title="Leadership" />
        <div className="leadership-list">
          {leadership.map((entry) => {
            const [role, ...description] = entry.split(": ");
            return (
              <article className="leadership-entry" key={entry} data-reveal>
                <h3>{role}</h3>
                <p>{description.join(": ")}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="portfolio-section" id="education" aria-labelledby="education-heading">
        <SectionHeading id="education-heading" label="07 / EDUCATION" title="Education" />
        <div className="education-content" data-reveal>
          <p className="timeline-date">{education.period}</p>
          <div>
            <h3>{education.degree}</h3>
            <p className="timeline-organization">{education.institution}</p>
            <p className="education-detail">CGPA {education.cgpa}</p>
            <ul className="education-school">
              {education.school.map((entry) => <li key={entry}>{entry}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="portfolio-section" id="certifications" aria-labelledby="certifications-heading">
        <SectionHeading id="certifications-heading" label="08 / CERTIFICATIONS" title="Certifications" />
        <ul className="certification-list" data-reveal>
          {certifications.map((entry) => <li key={entry}>{entry}</li>)}
        </ul>
      </section>

      <section className="portfolio-section contact-section" id="contact" aria-labelledby="contact-heading">
        <SectionHeading id="contact-heading" label="09 / CONTACT" title="Contact" />
        <div className="contact-content" data-reveal>
          <a className="contact-email" href={`mailto:${identity.links.email}`}>{identity.links.email}</a>
          <div className="contact-links">
            <a className="button button-secondary" href={identity.links.github}>GitHub <span aria-hidden="true">↗</span></a>
            <a className="button button-secondary" href={identity.links.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
            <a className="button button-secondary" href={identity.resume} download>Download resume <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
