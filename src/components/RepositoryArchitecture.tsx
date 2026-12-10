import { useEffect, useRef, useState } from "react";

type Architecture = {
  revision: string;
  stages: readonly (readonly { label: string; path: string }[])[];
};

export function RepositoryArchitecture({ architecture, repository }: { architecture: Architecture; repository: string }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={ref} className="repository-architecture" data-visible={visible}>
      <figcaption className="repository-architecture-caption">
        <span className="architecture-status" aria-hidden="true" />
        Repository architecture · Select a node to view its source
      </figcaption>
      <ol className="architecture-stages">
        {architecture.stages.map((stage, index) => (
          <li
            className="architecture-stage"
            key={stage.map((node) => node.path).join(":")}
            style={{ animationDelay: `${index * 70}ms` }}
          >
            {index > 0 && <span className="architecture-connector" aria-hidden="true"><span /></span>}
            <div className="architecture-nodes">
              {stage.map((node) => (
                <a
                  className="architecture-node"
                  href={`${repository}/blob/${architecture.revision}/${node.path}`}
                  key={node.path}
                >
                  <span className="architecture-node-marker" aria-hidden="true">
                    <span />
                  </span>
                  <span className="architecture-node-content">
                    <span className="architecture-node-label">{node.label}</span>
                    <span className="architecture-source">{node.path} ↗</span>
                  </span>
                  <span className="architecture-node-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </a>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <p className="architecture-revision">Source snapshot: {architecture.revision.slice(0, 7)}</p>
    </figure>
  );
}
