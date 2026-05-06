import { fallbackGraph } from '../data/fallbackGraph';
import type { BlueprintGraph } from '../types/graph';

const API_BASE = import.meta.env.VITE_GRAPH_API_BASE ?? 'http://localhost:3000';
const TENANT_ID = import.meta.env.VITE_TENANT_ID ?? '1';
const BLUEPRINT_ID = import.meta.env.VITE_BLUEPRINT_ID ?? 'bp_01jk766tckfwx84xjcxazggzyc';
const USE_FALLBACK = import.meta.env.VITE_USE_FALLBACK !== 'false';

export async function getBlueprintGraph(): Promise<BlueprintGraph> {
  const url = `${API_BASE}/api/v1/${TENANT_ID}/actions/blueprints/${BLUEPRINT_ID}/graph`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Unable to load journey graph (${response.status})`);
    }

    return response.json();
  } catch (error) {
    if (!USE_FALLBACK) {
      throw error instanceof Error ? error : new Error('Unable to load journey graph');
    }

    console.warn('Mock server is not available. Rendering the built-in sample graph instead.');
    return fallbackGraph;
  }
}
