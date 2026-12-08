// Fichero de apoyo del servidor MCP: qué clasificaciones de municipios hay (indicador y título de su página).
import type { APIRoute } from 'astro';
import { clasificacionesMunicipios } from '../../../lib/clasificaciones-datos';

export const GET: APIRoute = () => new Response(JSON.stringify({ ids: clasificacionesMunicipios() }), { headers: { 'content-type': 'application/json; charset=utf-8' } });
