import { FileText } from 'lucide-react';

type Props = {
  label: string;
  fieldCount: number;
  isSelected: boolean;
  prerequisiteCount: number;
  onClick: () => void;
};

export default function CustomNode({ label, fieldCount, isSelected, prerequisiteCount, onClick }: Props) {
  return (
    <button className={`journey-node ${isSelected ? 'selected' : ''}`} onClick={onClick}>
      <div className="node-icon"><FileText size={17} /></div>
      <div className="node-copy">
        <div className="node-title">{label}</div>
        <div className="node-meta">{fieldCount} fields · {prerequisiteCount} dependencies</div>
      </div>
    </button>
  );
}
