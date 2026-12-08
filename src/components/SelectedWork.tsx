import { Link } from "react-router-dom";
import { content } from "../content";
import { PipelineDiagram } from "./PipelineDiagram";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useSpatial } from "./SpatialContext";

export function SelectedWork() {
  const { ready, hovered, setHovered, selected, setSelected, interaction } = useSpatial();
  const [chooserOpen, setChooserOpen] = useState(false);
  const chooserRef = useRef<HTMLButtonElement>(null);
  const selectedSlug = selected ?? content.projects[0].slug;
  const hoveredProject = interaction.current.inside && hovered === interaction.current.hit
    ? content.projects.find((project) => project.slug === hovered)
    : undefined;
  const drag = useRef({ x: 0, y: 0, startX: 0, startY: 0, moved: false });
  useEffect(() => () => {
    setHovered(null);
    interaction.current.inside = false;
    interaction.current.dragging = false;
    interaction.current.hit = null;
    interaction.current.orbitX = 0;
    interaction.current.orbitY = 0;
  }, [interaction, setHovered]);
  const updatePointer = (event: PointerEvent<HTMLDivElement>) => {
    interaction.current.x = event.clientX;
    interaction.current.y = event.clientY;
    interaction.current.inside = true;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--tooltip-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--tooltip-y", `${event.clientY - bounds.top}px`);
    if (interaction.current.dragging) {
      const dx = event.clientX - drag.current.x;
      const dy = event.clientY - drag.current.y;
      if (Math.hypot(event.clientX - drag.current.startX, event.clientY - drag.current.startY) > 5) drag.current.moved = true;
      interaction.current.orbitY = Math.max(-0.65, Math.min(0.65, interaction.current.orbitY + dx * 0.005));
      interaction.current.orbitX = Math.max(-0.4, Math.min(0.4, interaction.current.orbitX + dy * 0.005));
      drag.current.x = event.clientX;
      drag.current.y = event.clientY;
    }
  };
  return (
    <section className="selected-work" id="work" aria-labelledby="work-heading">
      <div className="work-heading" data-reveal>
        <p className="eyebrow">01 / PROJECTS</p>
        <h2 id="work-heading">Projects<span className="heading-period">.</span></h2>
      </div>
      <div className="work-layout">
        {ready !== false && (
          <div className="constellation-hud">
            <div
              className="constellation-surface"
              data-ready={ready === true}
              aria-hidden="true"
              onPointerMove={updatePointer}
              onPointerDown={(event) => {
                if (event.button !== 0) return;
                updatePointer(event);
                drag.current = { x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY, moved: false };
                interaction.current.dragging = true;
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerUp={(event) => {
                interaction.current.dragging = false;
                const hit = interaction.current.pick?.(event.clientX, event.clientY);
                if (!drag.current.moved && hit) setSelected(hit);
                event.currentTarget.releasePointerCapture(event.pointerId);
              }}
              onPointerCancel={() => {
                interaction.current.dragging = false;
                interaction.current.inside = false;
                interaction.current.hit = null;
                setHovered(null);
              }}
              onPointerLeave={() => {
                interaction.current.inside = false;
                interaction.current.hit = null;
                if (!interaction.current.dragging) setHovered(null);
              }}
            >
              {hoveredProject && !interaction.current.dragging && (
                <span className="constellation-tooltip">{hoveredProject.name}</span>
              )}
            </div>
            <div className="constellation-controls" role="group" aria-label="Focus a project in the 3D constellation">
              <p className="constellation-hint">Drag to orbit · Select a project to focus</p>
              <button
                ref={chooserRef}
                className="constellation-chooser"
                type="button"
                disabled={ready !== true}
                aria-expanded={chooserOpen}
                aria-controls="constellation-projects"
                onClick={() => setChooserOpen(!chooserOpen)}
              >
                Choose project
              </button>
              <div
                id="constellation-projects"
                className="constellation-buttons"
                hidden={!chooserOpen}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setChooserOpen(false);
                    chooserRef.current?.focus();
                  }
                }}
              >
                {content.projects.map((project) => (
                  <button
                    type="button"
                    key={project.slug}
                    disabled={ready !== true}
                    aria-pressed={selectedSlug === project.slug}
                    onFocus={() => setHovered(project.slug)}
                    onBlur={() => setHovered(null)}
                    onClick={() => {
                      setSelected(project.slug);
                      setChooserOpen(false);
                      chooserRef.current?.focus();
                    }}
                  >
                    {project.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
        <div className="work-list">
          {content.projects.map((project, index) => (
            <div className="spatial-card" key={project.slug} hidden={ready === true && selectedSlug !== project.slug}>
              <article
                className="work-card"
                data-reveal
                data-project-active={(hovered ?? selected) === project.slug ? "true" : undefined}
                onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(project.slug); }}
                onPointerLeave={(event) => {
                  if (!event.currentTarget.contains(document.activeElement)) setHovered(null);
                }}
                onFocus={() => setHovered(project.slug)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(":hover")) setHovered(null);
                }}
              >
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
