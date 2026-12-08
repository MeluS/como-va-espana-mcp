// Fichero de apoyo del servidor MCP: la clasificación de un indicador por comunidades, provincias y países de la UE.
import type { APIRoute } from 'astro';
import { loadCatalog } from '../../../lib/data';
import { mcpRanking, rankingIds } from '../../../lib/mcp-data';

export const getStaticPaths = () => rankingIds().map((i) => ({ params: { id: i.id } }));
export const GET: APIRoute = ({ params }) => new Response(JSON.stringify(mcpRanking(loadCatalog().find((i) => i.id === params.id)!)), { headers: { 'content-type': 'application/json; charset=utf-8' } });
