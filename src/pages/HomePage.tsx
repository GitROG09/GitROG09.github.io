import { AgentGraph } from "../components/AgentGraph";
import { Redact } from "../components/Redact";
import { SelectedWork } from "../components/SelectedWork";
import { PortfolioSections } from "../components/PortfolioSections";
import { content } from "../content";

export function HomePage() {
  const { identity, education } = content;

  return (
    <>
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-content">
        <p className="eyebrow hero-label">{identity.location} / AI & DATA SCIENCE</p>
        <h1 id="hero-heading" className="hero-heading">
          <Redact text={identity.name} />
        </h1>
        <div className="hero-details">
          <p className="hero-role">{identity.roleLine}</p>
          <p className="hero-intro">{education.degree} · {education.institution} · Expected graduation {education.graduation}</p>
          <p className="hero-status">{identity.statusLine}</p>
          <div className="hero-links" aria-label="Contact and profile links">
            <a className="button button-primary" href={identity.resume} download>
              Download resume <span aria-hidden="true">↓</span>
            </a>
            <a className="button button-secondary" href={identity.links.github}>
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-secondary" href={identity.links.linkedin}>
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-secondary" href={`mailto:${identity.links.email}`}>
              Email <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="hero-graph">
          <AgentGraph />
        </div>
      </div>
    </section>
    <SelectedWork />
    <PortfolioSections />
    </>
  );
}
