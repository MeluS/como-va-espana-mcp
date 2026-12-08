// Fichero de apoyo del servidor MCP: el último dato de los municipios de una provincia.
import type { APIRoute } from 'astro';
import { PROVINCIAS } from '../../../lib/data';
import { mcpMunicipios } from '../../../lib/mcp-data';

export const getStaticPaths = () => Object.keys(PROVINCIAS).map((pv) => ({ params: { pv } }));
export const GET: APIRoute = ({ params }) => new Response(JSON.stringify(mcpMunicipios(params.pv!)), { headers: { 'content-type': 'application/json; charset=utf-8' } });
