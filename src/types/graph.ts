export type FieldSchema = {
  title?: string;
  type?: string;
  format?: string;
  avantos_type?: string;
  items?: { enum?: string[]; type?: string };
};

export type FormDefinition = {
  id: string;
  name: string;
  description?: string;
  field_schema: {
    properties: Record<string, FieldSchema>;
    required?: string[];
  };
};

export type BlueprintNode = {
  id: string;
  type: 'form';
  position: { x: number; y: number };
  data: {
    id: string;
    component_key: string;
    component_type: string;
    component_id: string;
    name: string;
    prerequisites: string[];
    input_mapping: Record<string, PrefillMapping>;
  };
};

export type BlueprintEdge = {
  source: string;
  target: string;
};

export type BlueprintGraph = {
  id: string;
  name: string;
  description: string;
  nodes: BlueprintNode[];
  edges: BlueprintEdge[];
  forms: FormDefinition[];
};

export type SourceKind = 'direct' | 'transitive' | 'global';

export type PrefillSource = {
  id: string;
  kind: SourceKind;
  label: string;
  group: string;
  formId?: string;
  formNodeId?: string;
  fieldKey: string;
  fieldType?: string;
};

export type PrefillMapping = {
  sourceId: string;
  sourceLabel: string;
  sourceKind: SourceKind;
  sourceField: string;
};
