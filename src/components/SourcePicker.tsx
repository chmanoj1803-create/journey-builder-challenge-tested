import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { PrefillSource } from '../types/graph';
import { groupSources } from '../utils/prefill';

type Props = {
  fieldName: string;
  sources: PrefillSource[];
  onClose: () => void;
  onSelect: (source: PrefillSource) => void;
};

export default function SourcePicker({ fieldName, sources, onClose, onSelect }: Props) {
  const [query, setQuery] = useState('');

  const filteredSources = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return sources;
    return sources.filter((source) => `${source.label} ${source.group} ${source.fieldType}`.toLowerCase().includes(normalized));
  }, [query, sources]);

  const grouped = groupSources(filteredSources);

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section className="modal" onMouseDown={(event) => event.stopPropagation()}>
        <header className="modal-header">
          <div>
            <p className="eyebrow">Choose prefill source</p>
            <h2>{fieldName}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </header>

        <label className="search-box">
          <Search size={17} />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search forms, global properties, or fields"
          />
        </label>

        <div className="source-list">
          {Object.entries(grouped).map(([groupName, items]) => (
            <div className="source-group" key={groupName}>
              <div className="source-group-title">{groupName}</div>
              {items.map((source) => (
                <button className="source-row" key={source.id} onClick={() => onSelect(source)}>
                  <span>{source.label}</span>
                  <small>{source.fieldType || source.kind}</small>
                </button>
              ))}
            </div>
          ))}
          {filteredSources.length === 0 && <div className="empty-state">No matching source found.</div>}
        </div>
      </section>
    </div>
  );
}
