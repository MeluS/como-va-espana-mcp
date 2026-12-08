// El buscador de la web respeta los permisos web, independientes del canal MCP.
import type { APIRoute } from 'astro';
import { mcpInformes } from '../../lib/informes';

export const GET: APIRoute = () => new Response(JSON.stringify(mcpInformes('web')), {
  headers: { 'content-type': 'application/json; charset=utf-8' },
});
