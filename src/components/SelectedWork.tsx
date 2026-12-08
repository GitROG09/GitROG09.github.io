import { Link } from "react-router-dom";
import { content } from "../content";
import { PipelineDiagram } from "./PipelineDiagram";

export function SelectedWork() {
  return (
    <section className="selected-work" id="work" aria-labelledby="work-heading">
      <div className="work-heading" data-reveal>
        <p className="eyebrow">01 / WORK</p>
        <h2 id="work-heading">Selected work<span className="heading-period">.</span></h2>
      </div>
      <div className="work-list">
        {content.projects.map((project, index) => (
          <article className="work-card" key={project.slug} data-reveal>
            <div className="work-card-content">
              <p className="work-index">{String(index + 1).padStart(2, "0")} / {project.subtitle}</p>
              <h3><Link className="work-title-link" to={`/work/${project.slug}`}>{project.name}</Link></h3>
              <p className="work-summary">{project.summary}</p>
              <p className="work-contribution"><span>Contribution / </span>{project.caseStudy.built[0]}</p>
              <div className="tag-row" aria-label={`${project.name} technologies`}>
                {project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}
              </div>
              <div className="work-actions">
                <Link className="work-link" to={`/work/${project.slug}`} aria-label={`View ${project.name} case study`}>
                  View case study <span aria-hidden="true">↗</span>
                </Link>
                {"repository" in project && <a className="work-link" href={project.repository} aria-label={`View ${project.name} repository`}>Repository <span aria-hidden="true">↗</span></a>}
              </div>
            </div>
            <div className="work-diagram">
              <p className="diagram-label">SYSTEM / FLOW</p>
              <PipelineDiagram pipeline={project.caseStudy.pipeline} title={project.name} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
