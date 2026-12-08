import { Component, lazy, Suspense, useEffect, useRef, useState } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { Link } from "react-router-dom";
import { content } from "../content";
import { AgentGraph } from "./AgentGraph";
import { Redact } from "./Redact";

const WorkspaceScene = lazy(() => import("./WorkspaceScene"));

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn("The 3D workspace could not be displayed.", error, info);
    this.props.onFailure();
  }

  render() {
    return this.state.failed ? <AgentGraph /> : this.props.children;
  }
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export function WorkspaceHero({ theme }: { theme: "dark" | "light" }) {
  const { identity, education, projects } = content;
  const sceneRef = useRef<HTMLDivElement>(null);
  const mobile = useMediaQuery("(max-width: 700px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [sequence, setSequence] = useState(0);

  useEffect(() => {
    try {
      const context = document.createElement("canvas").getContext("webgl2");
      if (!context) throw new Error("WebGL 2 is unavailable.");
      context.getExtension("WEBGL_lose_context")?.loseContext();
      setWebglAvailable(true);
    } catch (error) {
      console.warn("The 3D workspace is unavailable; using the static fallback.", error);
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    const element = sceneRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const animated = !mobile && !reducedMotion;
  return (
    <section className="hero workspace-hero" aria-labelledby="hero-heading">
      <div className="workspace-copy">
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
      <div className="workspace" ref={sceneRef}>
        <div className="workspace-visual" data-scene={ready && !failed} aria-hidden="true">
          {failed || !webglAvailable ? <AgentGraph /> : (
            <SceneBoundary onFailure={() => setFailed(true)}>
              <Suspense fallback={<AgentGraph />}>
                <WorkspaceScene
                  theme={theme}
                  mobile={mobile}
                  active={visible}
                  playing={playing && animated}
                  sequence={sequence}
                  onReady={() => setReady(true)}
                  onFailure={() => setFailed(true)}
                  onComplete={() => setPlaying(false)}
                />
              </Suspense>
            </SceneBoundary>
          )}
          {ready && !failed && <div className="workspace-graph"><AgentGraph /></div>}
        </div>
        <div className="workspace-overlay">
          <p className="eyebrow">WORKSPACE / EXPLORE</p>
          <nav className="workspace-panels" aria-label="Explore the portfolio">
            <a href="#work">Selected work <span aria-hidden="true">↗</span></a>
            <a href="#experience">Experience <span aria-hidden="true">↗</span></a>
            <a href="#skills">Skills <span aria-hidden="true">↗</span></a>
            {projects.map((project) => (
              <Link key={project.slug} to={`/work/${project.slug}`}>
                {project.name} <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>
          {animated && (
            <div className="workspace-controls" aria-label="Workspace camera controls">
              {ready && !failed && (
                <button type="button" onClick={() => {
                  if (playing) {
                    setPlaying(false);
                  } else {
                    setSequence((value) => value + 1);
                    setPlaying(true);
                  }
                }}>{playing ? "Skip introduction" : "Replay introduction"}</button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
