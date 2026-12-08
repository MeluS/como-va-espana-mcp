// Fichero de apoyo del servidor MCP: calendario de publicaciones y lo último recogido.
import type { APIRoute } from 'astro';
import { mcpCalendar } from '../../lib/mcp-data';

export const GET: APIRoute = () => new Response(JSON.stringify(mcpCalendar()), { headers: { 'content-type': 'application/json; charset=utf-8' } });
