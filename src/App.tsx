import { useCallback, useEffect, useMemo, useState } from 'react';
import JourneyGraph from './components/JourneyGraph';
import PrefillPanel from './components/PrefillPanel';
import { getBlueprintGraph } from './services/graphApi';
import type { BlueprintGraph, BlueprintNode, PrefillMapping, PrefillSource } from './types/graph';

type MappingState = Record<string, Record<string, PrefillMapping>>;

function getInitialMappings(graph: BlueprintGraph): MappingState {
  return graph.nodes.reduce<MappingState>((accumulator, node) => {
    const entries = Object.entries(node.data.input_mapping || {});
    if (entries.length === 0) return accumulator;

    accumulator[node.id] = entries.reduce<Record<string, PrefillMapping>>((fields, [fieldKey, rawMapping]) => {
      fields[fieldKey] = {
        sourceId: rawMapping.sourceId || `${node.id}-${fieldKey}`,
        sourceLabel: rawMapping.sourceLabel || rawMapping.sourceField || 'Existing mapping',
        sourceKind: rawMapping.sourceKind || 'direct',
        sourceField: rawMapping.sourceField || fieldKey
      };
      return fields;
    }, {});

    return accumulator;
  }, {});
}

export default function App() {
  const [graph, setGraph] = useState<BlueprintGraph | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [mappings, setMappings] = useState<MappingState>({});
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlueprintGraph()
      .then((payload) => {
        setGraph(payload);
        setSelectedNodeId(payload.nodes[0]?.id ?? null);
        setMappings(getInitialMappings(payload));
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const selectedNode = useMemo(() => {
    return graph?.nodes.find((node) => node.id === selectedNodeId) ?? null;
  }, [graph, selectedNodeId]);

  const handleMapField = useCallback((nodeId: string, fieldKey: string, source: PrefillSource) => {
    setMappings((current) => ({
      ...current,
      [nodeId]: {
        ...(current[nodeId] || {}),
        [fieldKey]: {
          sourceId: source.id,
          sourceLabel: source.label,
          sourceKind: source.kind,
          sourceField: source.fieldKey
        }
      }
    }));
  }, []);

  const handleClearField = useCallback((nodeId: string, fieldKey: string) => {
    setMappings((current) => {
      const nextNodeMappings = { ...(current[nodeId] || {}) };
      delete nextNodeMappings[fieldKey];
      return { ...current, [nodeId]: nextNodeMappings };
    });
  }, []);

  if (loading) {
    return <main className="screen center-state">Loading journey builder...</main>;
  }

  if (error || !graph) {
    return (
      <main className="screen center-state">
        <h1>Could not load the graph</h1>
        <p>{error}</p>
        <small>Start the mock server on port 3000 and refresh this page.</small>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Avantos challenge</p>
            <h1>{graph.name}</h1>
          </div>
          <div className="status-card">
            <strong>{graph.nodes.length}</strong>
            <span>forms in journey</span>
          </div>
        </header>

        <div className="flow-card">
          <JourneyGraph graph={graph} selectedNodeId={selectedNodeId} onSelectNode={setSelectedNodeId} />
        </div>
      </section>

      <PrefillPanel
        graph={graph}
        selectedNode={selectedNode as BlueprintNode | null}
        mappings={mappings}
        onMapField={handleMapField}
        onClearField={handleClearField}
      />
    </main>
  );
}
