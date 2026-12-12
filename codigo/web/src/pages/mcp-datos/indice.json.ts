// Fichero de apoyo del servidor MCP (worker/mcp/): el índice de indicadores. Su forma puede cambiar; la API estable es /datos/.
import { createHash } from 'node:crypto';
import type { APIRoute } from 'astro';
import { mcpIndex } from '../../lib/mcp-data';

export const GET: APIRoute = () => {
  const indice = mcpIndex();
  const version_catalogo = createHash('sha256').update(JSON.stringify([indice.sections, indice.ind])).digest('hex').slice(0, 20);
  return new Response(JSON.stringify({ ...indice, version_catalogo }), { headers: { 'content-type': 'application/json; charset=utf-8' } });
};
