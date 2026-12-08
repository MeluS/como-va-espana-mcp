// Fichero de apoyo del servidor MCP: la comparativa entre presidentes, sin los puntos de las gráficas.
import type { APIRoute } from 'astro';
import { mcpCompare } from '../../lib/mcp-data';

export const GET: APIRoute = () => new Response(JSON.stringify(mcpCompare()), { headers: { 'content-type': 'application/json; charset=utf-8' } });
