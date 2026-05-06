import type { PrefillSource } from '../types/graph';

export const globalSources: PrefillSource[] = [
  {
    id: 'global.client.email',
    kind: 'global',
    label: 'Client Organization / Primary Email',
    group: 'Client Organization Properties',
    fieldKey: 'primary_email',
    fieldType: 'email'
  },
  {
    id: 'global.client.name',
    kind: 'global',
    label: 'Client Organization / Legal Name',
    group: 'Client Organization Properties',
    fieldKey: 'legal_name',
    fieldType: 'short-text'
  },
  {
    id: 'global.action.owner',
    kind: 'global',
    label: 'Action / Owner Name',
    group: 'Action Properties',
    fieldKey: 'owner_name',
    fieldType: 'short-text'
  },
  {
    id: 'global.action.notes',
    kind: 'global',
    label: 'Action / Internal Notes',
    group: 'Action Properties',
    fieldKey: 'internal_notes',
    fieldType: 'multi-line-text'
  }
];
