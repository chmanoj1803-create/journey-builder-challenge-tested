import { globalSources } from '../data/globalSources';
import type { BlueprintGraph, BlueprintNode, FormDefinition, PrefillSource } from '../types/graph';

export function findFormForNode(graph: BlueprintGraph, node?: BlueprintNode | null): FormDefinition | undefined {
  if (!node) return undefined;
  return graph.forms.find((form) => form.id === node.data.component_id);
}

export function getFieldLabel(fieldKey: string, form?: FormDefinition): string {
  const field = form?.field_schema.properties[fieldKey];
  return field?.title || humanize(fieldKey);
}

export function humanize(value: string): string {
  return value
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function getDependencySources(graph: BlueprintGraph, selectedNode: BlueprintNode): PrefillSource[] {
  const directIds = new Set(selectedNode.data.prerequisites);
  const visited = new Set<string>();
  const result: PrefillSource[] = [];

  const visit = (nodeId: string, direct: boolean) => {
    if (visited.has(nodeId)) return;
    visited.add(nodeId);

    const node = graph.nodes.find((candidate) => candidate.id === nodeId);
    const form = findFormForNode(graph, node);

    if (node && form) {
      Object.entries(form.field_schema.properties).forEach(([fieldKey, field]) => {
        result.push({
          id: `${node.id}.${fieldKey}`,
          kind: direct ? 'direct' : 'transitive',
          label: `${node.data.name} / ${getFieldLabel(fieldKey, form)}`,
          group: direct ? 'Direct dependencies' : 'Earlier journey forms',
          formId: form.id,
          formNodeId: node.id,
          fieldKey,
          fieldType: field.avantos_type || field.type
        });
      });

      node.data.prerequisites.forEach((previousId) => visit(previousId, false));
    }
  };

  directIds.forEach((id) => visit(id, true));
  return [...result, ...globalSources];
}

export function groupSources(sources: PrefillSource[]) {
  return sources.reduce<Record<string, PrefillSource[]>>((groups, source) => {
    groups[source.group] = groups[source.group] || [];
    groups[source.group].push(source);
    return groups;
  }, {});
}
