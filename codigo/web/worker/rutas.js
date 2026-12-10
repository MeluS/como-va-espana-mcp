// Qué rutas atiende cada parte pesada del Worker (MCP, chat, panel, Telegram, widget). Están aquí, aparte, para que
// index.js sepa a quién pasar la petición sin cargar esa parte: cada una pesa entre 1 y 2,7 MB y tarda ~100-200 ms
// en arrancar, y la portada, las noticias y las fichas de municipio no la necesitan (ver index.js, «Carga perezosa»).
export const esRutaMcp = (pathname) => pathname === '/mcp' || pathname === '/mcp/';
export const esRutaPanel = (p) => p === '/panel' || p === '/panel/' || p === '/panel/datos' || p === '/panel/entrar' || p === '/panel/salir';
export const esRutaBuscador = p => p === '/api/buscador' || p.startsWith('/api/buscador/');
export const esRutaWidget = p => /^\/insertar\/lugar\/[^/]+(\/|\.json)?$/.test(p) || /^\/api\/docentes\/reto\/\d{5}\.json$/.test(p);
export const RUTA_TELEGRAM = '/api/telegram/preguntas';
