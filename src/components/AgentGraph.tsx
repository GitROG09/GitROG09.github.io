import { useEffect, useRef, useState } from "react";

export function AgentGraph() {
  const graphRef = useRef<SVGSVGElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const graph = graphRef.current;
    if (!graph || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });
    observer.observe(graph);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={graphRef}
      className="agent-graph"
      data-visible={isVisible}
      viewBox="0 0 430 360"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path className="graph-grid" d="M0 90H430 M0 180H430 M0 270H430 M107 0V360 M215 0V360 M322 0V360" />
      <g className="graph-edges">
        <path d="M92 180H160L203 105H270" />
        <path d="M160 180L203 255H270" />
        <path d="M270 105L333 180L270 255" />
      </g>
      <g className="graph-edge-flow">
        <path d="M92 180H160L203 105H270" />
        <path d="M160 180L203 255H270" />
        <path d="M270 105L333 180L270 255" />
      </g>
      <g className="graph-nodes">
        <circle cx="92" cy="180" r="6" />
        <circle cx="270" cy="105" r="6" />
        <circle cx="270" cy="255" r="6" />
        <circle cx="333" cy="180" r="6" />
        <circle className="graph-junction" cx="160" cy="180" r="3" />
      </g>
      <g className="graph-labels">
        <text x="92" y="156" textAnchor="middle">planner</text>
        <text x="270" y="81" textAnchor="middle">specialists</text>
        <text x="270" y="285" textAnchor="middle">specialists</text>
        <text x="333" y="156" textAnchor="middle">reviewer</text>
      </g>
    </svg>
  );
}
