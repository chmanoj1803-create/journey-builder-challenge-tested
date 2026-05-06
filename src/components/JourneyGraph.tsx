import type { BlueprintGraph } from '../types/graph';
import { findFormForNode } from '../utils/prefill';
import CustomNode from './CustomNode';

type Props = {
  graph: BlueprintGraph;
  selectedNodeId: string | null;
  onSelectNode: (nodeId: string) => void;
};

const NODE_WIDTH = 220;
const NODE_HEIGHT = 82;
const PADDING = 70;

export default function JourneyGraph({ graph, selectedNodeId, onSelectNode }: Props) {
  const minX = Math.min(...graph.nodes.map((node) => node.position.x));
  const minY = Math.min(...graph.nodes.map((node) => node.position.y));
  const maxX = Math.max(...graph.nodes.map((node) => node.position.x)) + NODE_WIDTH + PADDING;
  const maxY = Math.max(...graph.nodes.map((node) => node.position.y)) + NODE_HEIGHT + PADDING;

  const nodeById = new Map(graph.nodes.map((node) => [node.id, node]));

  const normalized = graph.nodes.map((node) => ({
    ...node,
    left: node.position.x - minX + PADDING,
    top: node.position.y - minY + PADDING
  }));

  const positionById = new Map(normalized.map((node) => [node.id, node]));
  const width = Math.max(960, maxX - minX + PADDING);
  const height = Math.max(560, maxY - minY + PADDING);

  return (
    <div className="graph-scroll">
      <div className="graph-canvas" style={{ width, height }}>
        <svg className="edge-layer" width={width} height={height} aria-hidden="true">
          <defs>
            <marker id="arrow" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="strokeWidth">
              <path d="M2,2 L10,6 L2,10 Z" />
            </marker>
          </defs>
          {graph.edges.map((edge) => {
            const source = positionById.get(edge.source);
            const target = positionById.get(edge.target);
            if (!source || !target) return null;

            const x1 = source.left + NODE_WIDTH;
            const y1 = source.top + NODE_HEIGHT / 2;
            const x2 = target.left;
            const y2 = target.top + NODE_HEIGHT / 2;
            const mid = Math.max(60, Math.abs(x2 - x1) / 2);
            const selected = edge.target === selectedNodeId || edge.source === selectedNodeId;

            return (
              <path
                key={`${edge.source}-${edge.target}`}
                className={`graph-edge ${selected ? 'selected' : ''}`}
                d={`M ${x1} ${y1} C ${x1 + mid} ${y1}, ${x2 - mid} ${y2}, ${x2} ${y2}`}
                markerEnd="url(#arrow)"
              />
            );
          })}
        </svg>

        {normalized.map((node) => {
          const form = findFormForNode(graph, nodeById.get(node.id));
          const fieldCount = Object.keys(form?.field_schema.properties ?? {}).filter((field) => field !== 'button').length;

          return (
            <div key={node.id} className="graph-node" style={{ left: node.left, top: node.top }}>
              <CustomNode
                label={node.data.name}
                fieldCount={fieldCount}
                prerequisiteCount={node.data.prerequisites.length}
                isSelected={selectedNodeId === node.id}
                onClick={() => onSelectNode(node.id)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
