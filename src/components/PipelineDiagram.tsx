import { useEffect, useId, useRef, useState } from "react";

type Pipeline = {
  nodes: readonly (readonly string[])[];
  edges: readonly (readonly [number, number])[];
};

const positions = [
  { x: 10, y: 12 },
  { x: 230, y: 12 },
  { x: 230, y: 102 },
  { x: 10, y: 102 },
] as const;

const compactPositions = [
  { x: 10, y: 12 },
  { x: 10, y: 86 },
  { x: 10, y: 160 },
  { x: 10, y: 234 },
] as const;

export function PipelineDiagram({ pipeline, title }: { pipeline: Pipeline; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="pipeline-container" data-visible={visible}>
      <PipelineSvg pipeline={pipeline} title={title} compact={false} />
      <PipelineSvg pipeline={pipeline} title={title} compact />
    </div>
  );
}

function PipelineSvg({ pipeline, title, compact }: { pipeline: Pipeline; title: string; compact: boolean }) {
  const markerId = useId();
  const nodePositions = compact ? compactPositions : positions;

  return (
    <svg
      className={`pipeline-diagram ${compact ? "pipeline-compact" : "pipeline-wide"}`}
      viewBox={compact ? "0 0 240 298" : "0 0 410 166"}
      role="img"
      aria-label={`${title} pipeline: ${pipeline.edges.map(([from, to]) => `${pipeline.nodes[from].join(" ")} to ${pipeline.nodes[to].join(" ")}`).join("; ")}.`}
    >
      <defs>
        <marker id={markerId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path className="pipeline-arrow" d="M0 0 L8 4 L0 8 Z" />
        </marker>
      </defs>
      {pipeline.edges.map(([from, to]) => {
        const start = nodePositions[from];
        const end = nodePositions[to];
        const horizontal = start.y === end.y;
        const x1 = horizontal ? start.x + (start.x < end.x ? 170 : 0) : start.x + 85;
        const y1 = horizontal ? start.y + 26 : start.y + (start.y < end.y ? 52 : 0);
        const x2 = horizontal ? end.x + (start.x < end.x ? 0 : 170) : end.x + 85;
        const y2 = horizontal ? end.y + 26 : end.y + (start.y < end.y ? 0 : 52);
        const path = compact && Math.abs(from - to) > 1
          ? `M${start.x + 170} ${start.y + 26} H215 V${end.y + 26} H${end.x + 170}`
          : `M${x1} ${y1} L${x2} ${y2}`;
        return (
          <g key={`${from}-${to}`}>
            <path className="pipeline-edge" d={path} markerEnd={`url(#${markerId})`} />
            <path className="pipeline-flow" d={path} />
          </g>
        );
      })}
      {pipeline.nodes.map((node, index) => {
        const position = nodePositions[index];
        return (
          <g key={node.join("-")} transform={`translate(${position.x} ${position.y})`}>
            <rect className="pipeline-node" width="170" height="52" />
            <circle className="pipeline-dot" cx="14" cy="26" r="3" />
            <text className="pipeline-text" x="27" y={node.length === 1 ? 30 : 22}>
              {node.map((line, lineIndex) => (
                <tspan key={line} x="27" dy={lineIndex === 0 ? 0 : 15}>{line}</tspan>
              ))}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
