// Fichero de apoyo del servidor MCP: la clasificación de los municipios por una de las cifras de su ficha,
// la misma que la página /clasificacion/<nombre>/.
import type { APIRoute } from 'astro';
import { clasificacionMunicipios, clasificacionesMunicipios } from '../../../lib/clasificaciones-datos';

export const getStaticPaths = () => Object.keys(clasificacionesMunicipios()).map((id) => ({ params: { id } }));
export const GET: APIRoute = ({ params }) => new Response(JSON.stringify(clasificacionMunicipios(params.id!)), { headers: { 'content-type': 'application/json; charset=utf-8' } });
