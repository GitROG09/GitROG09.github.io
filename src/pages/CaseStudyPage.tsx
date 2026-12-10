import { Link, Navigate, useParams } from "react-router-dom";
import { PipelineDiagram } from "../components/PipelineDiagram";
import { RepositoryArchitecture } from "../components/RepositoryArchitecture";
import { content } from "../content";

// TODO: Add project screenshots when approved assets are available.
export function CaseStudyPage() {
  const { slug } = useParams();
  const project = content.projects.find((item) => item.slug === slug);

  if (!project) return <Navigate to="/" replace />;

  return (
    <article key={project.slug} className="case-study route-transition">
      <Link className="back-link" to="/#work">← Back to projects</Link>
      <header className="case-header">
        <p className="eyebrow">CASE STUDY / {project.subtitle}</p>
        <h1>{project.name}<span className="heading-period">.</span></h1>
        <p className="case-intro">{project.summary}</p>
        <div className="tag-row" aria-label={`${project.name} technologies`}>
          {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
        </div>
        {"repository" in project && (
          <a className="button button-primary case-repository" href={project.repository}>
            View repository <span aria-hidden="true">↗</span>
          </a>
        )}
      </header>

      <div className="case-body">
        <section className="case-section" aria-labelledby="problem-heading">
          <h2 id="problem-heading">Problem</h2>
          <p>{project.caseStudy.problem}</p>
        </section>
        <section className="case-section" aria-labelledby="approach-heading">
          <h2 id="approach-heading">Approach</h2>
          <p>{project.caseStudy.approach}</p>
        </section>
        <section className="case-section" aria-labelledby="architecture-heading">
          <h2 id="architecture-heading">Architecture</h2>
          <div className="case-architecture">
            {"architecture" in project.caseStudy && "repository" in project && (
              <RepositoryArchitecture architecture={project.caseStudy.architecture} repository={project.repository} />
            )}
            <div className="case-diagram">
              <p className="diagram-label">SYSTEM / FLOW</p>
              <PipelineDiagram pipeline={project.caseStudy.pipeline} title={project.name} />
            </div>
          </div>
        </section>
        <section className="case-section" aria-labelledby="built-heading">
          <h2 id="built-heading">What I built</h2>
          <ul>{project.caseStudy.built.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        {"testing" in project.caseStudy && (
          <section className="case-section" aria-labelledby="testing-heading">
            <h2 id="testing-heading">Testing</h2>
            <p>{project.caseStudy.testing}</p>
          </section>
        )}
        {/* TODO: Add verified project challenges, testing details, limitations and approved visual evidence. */}
        {"limits" in project && (
          <section className="case-section" aria-labelledby="limits-heading">
            <h2 id="limits-heading">Honest limits</h2>
            <ul>{project.limits.map((limit) => <li key={limit}>{limit}</li>)}</ul>
          </section>
        )}
      </div>
    </article>
  );
}
