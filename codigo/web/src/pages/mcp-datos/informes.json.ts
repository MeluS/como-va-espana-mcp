// Fichero de apoyo del servidor MCP y del reloj de la web: informes de los organismos, previstos y vistos.
import type { APIRoute } from 'astro';
import { mcpInformes } from '../../lib/informes';

export const GET: APIRoute = () => new Response(JSON.stringify(mcpInformes()), { headers: { 'content-type': 'application/json; charset=utf-8' } });
