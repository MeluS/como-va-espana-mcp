// Fichero de apoyo del servidor MCP: nombres de comunidades, provincias y municipios, por su primera letra.
import type { APIRoute } from 'astro';
import { mcpPlaces, PLACE_SHARDS } from '../../../lib/mcp-data';

export const getStaticPaths = () => PLACE_SHARDS.map((letra) => ({ params: { letra } }));
export const GET: APIRoute = ({ params }) => new Response(JSON.stringify(mcpPlaces(params.letra!)), { headers: { 'content-type': 'application/json; charset=utf-8' } });
