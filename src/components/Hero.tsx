import { Link } from "react-router-dom";
import { content } from "../content";
import { Redact } from "./Redact";

export function Hero() {
  const { identity, education, projects } = content;

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-content">
        <div>
          <p className="eyebrow hero-label">{identity.location} / AI & DATA SCIENCE</p>
          <h1 id="hero-heading" className="hero-heading"><Redact text={identity.name} /></h1>
          <div className="hero-details">
            <p className="hero-role">{identity.roleLine}</p>
            <p className="hero-intro">{education.degree} · {education.institution} · Expected graduation {education.graduation}</p>
            <p className="hero-status">{identity.statusLine}</p>
            <div className="hero-links" aria-label="Contact and profile links">
              <a className="button button-primary" href={identity.resume} download>Download resume <span aria-hidden="true">↓</span></a>
              <a className="button button-secondary" href={identity.links.github}>GitHub <span aria-hidden="true">↗</span></a>
              <a className="button button-secondary" href={identity.links.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
              <a className="button button-secondary" href={`mailto:${identity.links.email}`}>Email <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
        <nav className="hero-index" aria-label="Explore the portfolio">
          <p className="eyebrow">EXPLORE</p>
          <a href="#work">Projects <span aria-hidden="true">↗</span></a>
          <a href="#experience">Experience <span aria-hidden="true">↗</span></a>
          <a href="#skills">Skills <span aria-hidden="true">↗</span></a>
          {projects.map((project) => (
            <Link key={project.slug} to={`/work/${project.slug}`}>
              {project.name} <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
