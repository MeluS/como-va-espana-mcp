// Ficheros de apoyo del servidor MCP para lo que no son indicadores (Gobierno, elecciones, encuestas, leyes,
// Presupuestos, noticias, contratos, glosario...). La lista y el contenido salen de src/lib/mcp-apartados.ts.
import type { APIRoute } from 'astro';
import { ficherosMcp } from '../../lib/mcp-apartados';

let cache: Map<string, () => string> | null = null;
const ficheros = () => (cache ??= ficherosMcp());

export const getStaticPaths = () => [...ficheros().keys()].map((ruta) => ({ params: { ruta } }));
export const GET: APIRoute = ({ params }) => {
  const ruta = String(params.ruta);
  const escribir = ficheros().get(ruta);
  if (!escribir) return new Response('', { status: 404 });
  return new Response(escribir(), { headers: { 'content-type': ruta.endsWith('.txt') ? 'text/plain; charset=utf-8' : 'application/json; charset=utf-8' } });
};
