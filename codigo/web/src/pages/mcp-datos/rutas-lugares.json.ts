// La identidad exacta detrás de cada enlace: no se deduce el nivel a partir del nombre.
import type { APIRoute } from 'astro';
import { mcpPlaces, PLACE_SHARDS } from '../../lib/mcp-data';

export const GET: APIRoute = () => {
  const rutas: Record<string, string> = {};
  for (const letra of PLACE_SHARDS) for (const lista of Object.values(mcpPlaces(letra))) for (const [nivel, codigo, , href] of lista) {
    // Las comunidades uniprovinciales comparten página con la provincia.
    if (!rutas[href] || nivel === 'ccaa') rutas[href] = `lugar:${nivel}:${codigo}`;
  }
  return new Response(JSON.stringify(rutas), { headers: { 'content-type': 'application/json; charset=utf-8' } });
};
