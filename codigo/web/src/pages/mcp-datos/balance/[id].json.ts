// Fichero de apoyo del servidor MCP: un balance de mandato con cada cifra escrita como en su página.
import type { APIRoute } from 'astro';
import { mcpBalance, mcpBalanceIndex, balanceIds } from '../../../lib/mcp-data';

export const getStaticPaths = () => ['index', ...balanceIds()].map((id) => ({ params: { id } }));
export const GET: APIRoute = ({ params }) => new Response(JSON.stringify(params.id === 'index' ? mcpBalanceIndex() : mcpBalance(params.id!)), { headers: { 'content-type': 'application/json; charset=utf-8' } });
