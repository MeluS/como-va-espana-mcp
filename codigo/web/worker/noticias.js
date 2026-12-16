// Las noticias de cada hora, sin recompilar la web. La tarea horaria (.github/workflows/noticias.yml) recoge los
// titulares, dibuja las partes de las páginas con el mismo código que la compilación (src/lib/noticias-html.ts) y sube
// todo aquí; se guarda en R2 (enlace VIDEOS, prefijo «noticias/»). Al servir /noticias/, sus páginas y la portada, el
// Worker cambia esas partes si las de R2 son más nuevas que las de la compilación, y el MCP lee los mismos ficheros.
//
//   PUT  /api/noticias/subir/<fichero>  sube un fichero de una versión (cabecera x-version). Solo la tarea de noticias
//                                       de este repositorio, en main: lo prueba el token OIDC de GitHub Actions, sin claves.
//   POST /api/noticias/publicar         cambia la versión vigente (cuerpo: el estado) y borra las versiones viejas.
//   GET  /api/noticias/estado           la versión vigente: { al, version, paginas, ficheros }.
//   GET  /api/noticias/datos/<fichero>  los datos en bruto de la última recogida (medios, historias, titulares), para
//                                       la tarea siguiente y para la copia que guarda cada noche el repositorio.
//
// Si R2 falla o no tiene nada, se sirve la página tal cual se compiló: nunca se rompe una página por esto.

const PREFIJO = 'noticias/';
const FICHERO = /^[a-z0-9][a-z0-9.-]*\.(json|txt)$/;
const VERSION = /^v[0-9TZ-]+$/;
const DATOS = new Set(['medios.json', 'historias.json', 'titulares.json']);
/** Ficheros del MCP que salen de las noticias (src/lib/mcp-apartados.ts). */
export const MCP_NOTICIAS = new Set(['/mcp-datos/noticias.json', '/mcp-datos/historias.txt', '/mcp-datos/titulares.txt']);

const EMISOR = 'https://token.actions.githubusercontent.com';
export const AUDIENCIA = 'comovaespana-noticias';
const REPO = 'melus/como-va-espana';
const FLUJOS = ['noticias.yml', 'datos.yml'];

import { rutaTitulares, titularesHref, RUTA_TITULARES, RUTA_PAGINA_TITULARES } from '../src/i18n/paginas/noticias.ts';

export const esRutaNoticias = (p) => p.startsWith('/api/noticias/');
/** La portada en otra lengua (/en/, /ca/, /gl/, /eu/): su lengua, o null. */
const portadaLengua = (p) => /^\/(en|ca|gl|eu)\/$/.exec(p)?.[1] ?? null;
/** Páginas cuyas noticias puede poner al día el Worker: también las de otras lenguas (/en/headlines/…, /en/). */
export const paginaConNoticias = (p) => p === '/' || p === '/noticias/' || /^\/noticias\/pagina\/\d{1,3}\/$/.test(p) || rutaTitulares(p) !== null || portadaLengua(p) !== null;
/** «página 3» en el título y la descripción, en cada lengua (src/i18n/paginas/noticias.ts, titleN y descriptionN). */
const PAGINA_EN = { es: /(página) \d+/gi, en: /(page) \d+/gi, ca: /(pàgina) \d+/gi, gl: /(páxina) \d+/gi, eu: /\d+(\. orria)/gi };

const json = (v, status = 200, extra = {}) => new Response(JSON.stringify(v), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra } });

// --- Token OIDC de GitHub Actions -----------------------------------------------------------------------------------

const b64url = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=')), (c) => c.charCodeAt(0));
let claves = null;
async function claveGithub(kid, renovar = false) {
  if (!claves || renovar || Date.now() - claves.t > 3600_000) {
    const r = await fetch(`${EMISOR}/.well-known/jwks`, { headers: { 'user-agent': 'comovaespana-worker' } });
    if (!r.ok) throw new Error(`JWKS ${r.status}`);
    claves = { t: Date.now(), keys: (await r.json()).keys ?? [] };
  }
  return claves.keys.find((k) => k.kid === kid) ?? null;
}

/** Las afirmaciones del token si es válido y viene de la tarea de noticias (o de la noche) de este repositorio en main. */
export async function verificarToken(token, { ahora = Date.now(), clave = claveGithub, audiencia = AUDIENCIA, flujos = FLUJOS } = {}) {
  const partes = (token ?? '').split('.');
  if (partes.length !== 3) return null;
  let cab, cuerpo;
  try { cab = JSON.parse(new TextDecoder().decode(b64url(partes[0]))); cuerpo = JSON.parse(new TextDecoder().decode(b64url(partes[1]))); } catch { return null; }
  if (cab.alg !== 'RS256' || !cab.kid) return null;
  let jwk = await clave(cab.kid);
  if (!jwk) jwk = await clave(cab.kid, true);
  if (!jwk) return null;
  const k = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', k, b64url(partes[2]), new TextEncoder().encode(`${partes[0]}.${partes[1]}`));
  if (!ok) return null;
  const s = ahora / 1000;
  if (cuerpo.iss !== EMISOR || cuerpo.aud !== audiencia) return null;
  if (!(cuerpo.exp > s) || (cuerpo.nbf && cuerpo.nbf > s + 60)) return null;
  if (String(cuerpo.repository).toLowerCase() !== REPO || cuerpo.ref !== 'refs/heads/main') return null;
  const flujo = String(cuerpo.workflow_ref ?? '').toLowerCase();
  if (!flujos.some((f) => flujo.startsWith(`${REPO}/.github/workflows/${f}@`))) return null;
  return cuerpo;
}

let fuenteClaves = claveGithub;
/** Solo para las pruebas (worker/pruebas/noticias.mjs): claves propias en vez de las de GitHub. */
export const clavesDePrueba = (f) => { fuenteClaves = f ?? claveGithub; };
async function autorizado(request) {
  const m = /^Bearer (.+)$/.exec(request.headers.get('authorization') ?? '');
  return m ? await verificarToken(m[1], { clave: fuenteClaves }) : null;
}

// --- Estado y ficheros en R2 ----------------------------------------------------------------------------------------

let estado = null; // { t, v }

// Copia en la caché del centro de datos (Cache API). Sin ella (pruebas sin Cloudflare) o si falla, se va a R2.
const CLAVE_ESTADO = 'estado.json';
const urlCache = (clave) => `https://cache.noticias.invalid/${clave}`;
async function deCache(clave) {
  try {
    if (typeof caches === 'undefined' || !caches.default) return null;
    const r = await caches.default.match(urlCache(clave));
    return r ? await r.text() : null;
  } catch { return null; }
}
async function aCache(clave, texto, segundos) {
  try {
    if (typeof caches === 'undefined' || !caches.default) return;
    await caches.default.put(urlCache(clave), new Response(texto, { headers: { 'cache-control': `public, max-age=${segundos}` } }));
  } catch { /* sin copia: la próxima vez se lee de R2 */ }
}
/** La versión vigente, leída de R2 como mucho una vez por minuto en cada instancia del Worker. */
export async function estadoNoticias(env) {
  if (!env?.VIDEOS) return null;
  if (estado && Date.now() - estado.t < 60_000) return estado.v;
  let v = null;
  try {
    // Primero la copia del centro de datos de Cloudflare (la comparten todas las instancias, así una instancia
    // recién arrancada no espera a R2); si no está o tiene más de un minuto, R2.
    const copia = await deCache(CLAVE_ESTADO);
    if (copia) v = JSON.parse(copia);
    else {
      const o = await env.VIDEOS.get(`${PREFIJO}estado.json`);
      v = o ? await o.json() : null;
      if (v) await aCache(CLAVE_ESTADO, JSON.stringify(v), 60);
    }
    if (v && (!VERSION.test(v.version ?? '') || typeof v.al !== 'string')) v = null;
  } catch (e) { console.error('noticias: estado', e?.message); v = estado?.v ?? null; }
  estado = { t: Date.now(), v };
  return v;
}

const ficheros = new Map(); // `${version}/${nombre}` → texto (solo la versión vigente)
async function fichero(env, est, nombre) {
  const clave = `${est.version}/${nombre}`;
  if (ficheros.has(clave)) return ficheros.get(clave);
  // Cada versión es fija (se publica entera con otro nombre), así que su copia en caché no envejece.
  let t = await deCache(clave);
  if (t === null) {
    const o = await env.VIDEOS.get(`${PREFIJO}${clave}`);
    t = o ? await o.text() : null;
    if (t !== null) await aCache(clave, t, 86_400);
  }
  for (const k of ficheros.keys()) if (!k.startsWith(`${est.version}/`)) ficheros.delete(k);
  if (t !== null) ficheros.set(clave, t);
  return t;
}

/** Para el MCP: el texto de uno de sus ficheros de noticias si R2 tiene uno al menos tan nuevo como el de la compilación. */
export async function noticiasMcp(env, ruta, alCompilacion) {
  if (!MCP_NOTICIAS.has(ruta)) return null;
  try {
    const est = await estadoNoticias(env);
    if (!est || (alCompilacion && est.al < alCompilacion)) return null;
    const texto = await fichero(env, est, `mcp-${ruta.split('/').pop()}`);
    return texto === null ? null : { version: est.version, texto };
  } catch (e) { console.error('noticias: mcp', e?.message); return null; }
}

// --- Páginas --------------------------------------------------------------------------------------------------------

/** La página compilada, con las partes de noticias cambiadas por las de R2 si son más nuevas. */
export async function servirConNoticias(request, env, url) {
  const original = () => env.ASSETS.fetch(request);
  if (request.method !== 'GET' && request.method !== 'HEAD') return original();
  let est, partes, n = 0, lengua = 'es';
  try {
    est = await estadoNoticias(env);
    if (!est) return original();
    const m = /^\/noticias\/pagina\/(\d+)\/$/.exec(url.pathname);
    const rl = rutaTitulares(url.pathname);
    const pl = portadaLengua(url.pathname);
    if (rl) ({ l: lengua, n } = rl);
    else if (pl) { lengua = pl; n = 0; }
    else n = url.pathname === '/' ? 0 : m ? Number(m[1]) : 1;
    // Una página que ya no existe con las noticias de ahora lleva a la última.
    if (n > (est.paginas ?? 0) && n > 1) return Response.redirect(new URL(titularesHref(lengua, Math.max(1, est.paginas ?? 1)), url), 302);
    // En otra lengua, sus partes (pagina-<n>-<lengua>.json); si la versión de R2 aún no las tiene, la página compilada.
    // La portada en otra lengua, con portada-<lengua>.json; si la versión de R2 aún no lo tiene, la compilada.
    const t = await fichero(env, est, n === 0 ? (lengua === 'es' ? 'portada.json' : `portada-${lengua}.json`) : lengua === 'es' ? `pagina-${n}.json` : `pagina-${n}-${lengua}.json`);
    partes = t ? JSON.parse(t) : null;
  } catch (e) { console.error('noticias: página', e?.message); return original(); }
  if (!partes) return original();

  let r = await original();
  let titulo = null;
  // Una página nueva (hay más noticias que al compilar) se sirve sobre la página 2, con su número.
  if (r.status === 404 && n > 1) {
    const base = await env.ASSETS.fetch(new Request(new URL(titularesHref(lengua, 2), url), request));
    if (base.status !== 200) return r;
    r = base;
    titulo = n;
  }
  if (r.status !== 200 || !(r.headers.get('content-type') ?? '').includes('text/html')) return r;

  let rw = new HTMLRewriter().on('[data-nv]', {
    element(el) {
      const html = partes[el.getAttribute('data-nv')];
      const al = el.getAttribute('data-nv-al') ?? '';
      if (typeof html === 'string' && est.al > al) el.replace(html, { html: true });
    },
  });
  if (titulo) {
    // El número de página en el texto (en la lengua de la página) y en las direcciones de todas las lenguas.
    const urls = [/\/noticias\/pagina\/\d+\//g, ...['en', 'ca', 'gl', 'eu'].map((l, k) => new RegExp(`/${l}/${RUTA_TITULARES[k]}/${RUTA_PAGINA_TITULARES[k]}/\\d+/`, 'g'))];
    const cambiar = (s) => urls.reduce((x, re, k) => x.replace(re, k === 0 ? `/noticias/pagina/${titulo}/` : titularesHref(['en', 'ca', 'gl', 'eu'][k - 1], titulo)),
      s.replace(PAGINA_EN[lengua], (y, pal) => (lengua === 'eu' ? `${titulo}${pal}` : `${pal} ${titulo}`)));
    rw = rw.on('title', { text(t) { if (t.text) t.replace(cambiar(t.text)); } })
      .on('meta[name="description"], meta[property="og:description"], meta[property="og:url"], meta[property="og:title"], link[rel="canonical"], link[rel="alternate"]', {
        element(el) { for (const a of ['content', 'href']) { const v = el.getAttribute(a); if (v) el.setAttribute(a, cambiar(v)); } },
      });
  }
  const h = new Headers(r.headers);
  h.delete('etag'); h.delete('content-length');
  // Las noticias cambian cada hora: que nadie guarde la página más de unos minutos.
  h.set('cache-control', 'public, max-age=0, must-revalidate');
  h.set('x-noticias-al', est.al);
  return rw.transform(new Response(r.body, { status: r.status, headers: h }));
}

// --- API ------------------------------------------------------------------------------------------------------------

export async function rutasNoticias(request, env, url) {
  const p = url.pathname.slice('/api/noticias/'.length);
  if (!env.VIDEOS) return json({ ok: false, error: 'Sin almacenamiento' }, 503);

  if (p === 'estado' && request.method === 'GET') {
    const est = await estadoNoticias(env);
    return json(est ?? { al: null }, 200, { 'access-control-allow-origin': '*' });
  }
  if (p.startsWith('datos/') && request.method === 'GET') {
    const nombre = p.slice(6);
    const est = await estadoNoticias(env);
    if (!DATOS.has(nombre) || !est) return json({ ok: false }, 404);
    const o = await env.VIDEOS.get(`${PREFIJO}${est.version}/datos-${nombre}`);
    if (!o) return json({ ok: false }, 404);
    return new Response(o.body, { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-noticias-al': est.al } });
  }
  if (p.startsWith('subir/') && request.method === 'PUT') {
    if (!await autorizado(request)) return json({ ok: false, error: 'No autorizado' }, 401);
    const nombre = p.slice(6);
    const version = request.headers.get('x-version') ?? '';
    if (!FICHERO.test(nombre) || !VERSION.test(version)) return json({ ok: false, error: 'Nombre o versión no válidos' }, 400);
    const tipo = nombre.endsWith('.json') ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8';
    await env.VIDEOS.put(`${PREFIJO}${version}/${nombre}`, request.body, { httpMetadata: { contentType: tipo } });
    return json({ ok: true });
  }
  if (p === 'publicar' && request.method === 'POST') {
    if (!await autorizado(request)) return json({ ok: false, error: 'No autorizado' }, 401);
    let nuevo;
    try { nuevo = await request.json(); } catch { return json({ ok: false, error: 'Estado no válido' }, 400); }
    if (!VERSION.test(nuevo?.version ?? '') || typeof nuevo.al !== 'string' || !Number.isInteger(nuevo.paginas) || !Array.isArray(nuevo.ficheros)) return json({ ok: false, error: 'Estado no válido' }, 400);
    // Que estén todos los ficheros antes de dar la versión por buena.
    for (const f of nuevo.ficheros) if (!FICHERO.test(f) || !await env.VIDEOS.head(`${PREFIJO}${nuevo.version}/${f}`)) return json({ ok: false, error: `Falta ${f}` }, 409);
    const actual = await estadoNoticias(env);
    if (actual && actual.al > nuevo.al) return json({ ok: false, error: 'Hay una versión más nueva', actual }, 409);
    await env.VIDEOS.put(`${PREFIJO}estado.json`, JSON.stringify(nuevo), { httpMetadata: { contentType: 'application/json; charset=utf-8' } });
    estado = { t: Date.now(), v: nuevo };
    await aCache(CLAVE_ESTADO, JSON.stringify(nuevo), 60);
    // Se guardan la vigente y la anterior (por si alguien está leyendo justo al cambiar); el resto se borra.
    const listado = await env.VIDEOS.list({ prefix: PREFIJO, delimiter: '/' });
    const versiones = (listado.delimitedPrefixes ?? []).map((x) => x.slice(PREFIJO.length, -1)).filter((v) => VERSION.test(v)).sort();
    const quedan = new Set([nuevo.version, actual?.version].filter(Boolean));
    for (const v of versiones) {
      if (quedan.has(v)) continue;
      const objs = await env.VIDEOS.list({ prefix: `${PREFIJO}${v}/` });
      if (objs.objects.length) await env.VIDEOS.delete(objs.objects.map((o) => o.key));
    }
    return json({ ok: true, version: nuevo.version });
  }
  return json({ ok: false }, 404);
}
