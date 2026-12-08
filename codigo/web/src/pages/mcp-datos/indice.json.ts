// Fichero de apoyo del servidor MCP (worker/mcp/): el índice de indicadores. Su forma puede cambiar; la API estable es /datos/.
import type { APIRoute } from 'astro';
import { mcpIndex } from '../../lib/mcp-data';

export const GET: APIRoute = () => new Response(JSON.stringify(mcpIndex()), { headers: { 'content-type': 'application/json; charset=utf-8' } });
