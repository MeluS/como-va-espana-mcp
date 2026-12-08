// Fichero de apoyo del servidor MCP: el último dato de cada indicador en cada comunidad (ccaa) o provincia (prov).
import type { APIRoute } from 'astro';
import { mcpTerritories } from '../../../lib/mcp-data';

export const getStaticPaths = () => [{ params: { nivel: 'ccaa' } }, { params: { nivel: 'prov' } }];
export const GET: APIRoute = ({ params }) => new Response(JSON.stringify(mcpTerritories(params.nivel as 'ccaa' | 'prov')), { headers: { 'content-type': 'application/json; charset=utf-8' } });
