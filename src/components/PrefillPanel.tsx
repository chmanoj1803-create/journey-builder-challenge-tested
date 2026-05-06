import { MousePointer2, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { BlueprintGraph, BlueprintNode, PrefillMapping, PrefillSource } from '../types/graph';
import { findFormForNode, getDependencySources, getFieldLabel } from '../utils/prefill';
import SourcePicker from './SourcePicker';

type Props = {
  graph: BlueprintGraph;
  selectedNode: BlueprintNode | null;
  mappings: Record<string, Record<string, PrefillMapping>>;
  onMapField: (nodeId: string, fieldKey: string, source: PrefillSource) => void;
  onClearField: (nodeId: string, fieldKey: string) => void;
};

export default function PrefillPanel({ graph, selectedNode, mappings, onMapField, onClearField }: Props) {
  const [activeField, setActiveField] = useState<string | null>(null);
  const selectedForm = findFormForNode(graph, selectedNode);

  const availableSources = useMemo(() => {
    if (!selectedNode) return [];
    return getDependencySources(graph, selectedNode);
  }, [graph, selectedNode]);

  if (!selectedNode || !selectedForm) {
    return (
      <aside className="panel empty-panel">
        <MousePointer2 size={28} />
        <h2>Select a form</h2>
        <p>Click any node in the journey map to review and edit its prefill configuration.</p>
      </aside>
    );
  }

  const nodeMappings = mappings[selectedNode.id] || {};
  const fields = Object.keys(selectedForm.field_schema.properties).filter((field) => field !== 'button');

  return (
    <aside className="panel">
      <div className="panel-header">
        <p className="eyebrow">Prefill configuration</p>
        <h2>{selectedNode.data.name}</h2>
        <span>{fields.length} fields · {selectedNode.data.prerequisites.length} prerequisite form(s)</span>
      </div>

      <div className="field-list">
        {fields.map((fieldKey) => {
          const mapping = nodeMappings[fieldKey];
          const fieldLabel = getFieldLabel(fieldKey, selectedForm);

          return (
            <div className="field-row" key={fieldKey}>
              <button className="field-content" onClick={() => setActiveField(fieldKey)}>
                <strong>{fieldLabel}</strong>
                {mapping ? (
                  <span className={`mapping-pill ${mapping.sourceKind}`}>{mapping.sourceLabel}</span>
                ) : (
                  <span className="not-configured">No prefill configured</span>
                )}
              </button>
              {mapping && (
                <button className="clear-button" onClick={() => onClearField(selectedNode.id, fieldKey)} aria-label={`Clear ${fieldLabel}`}>
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="panel-note">
        <strong>Design note:</strong> sources are assembled through a data-source list, so more source types can be added without rewriting the panel.
      </div>

      {activeField && (
        <SourcePicker
          fieldName={getFieldLabel(activeField, selectedForm)}
          sources={availableSources}
          onClose={() => setActiveField(null)}
          onSelect={(source) => {
            onMapField(selectedNode.id, activeField, source);
            setActiveField(null);
          }}
        />
      )}
    </aside>
  );
}
