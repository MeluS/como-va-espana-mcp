// Lo que comparten todas las herramientas del servidor MCP: los avisos, los formatos y la búsqueda en las listas.
import { z } from 'zod';
import { norm, placeKey, stem } from '../../src/lib/preguntas.ts';
import { fmtNumber, periodLabel } from '../../src/lib/format.ts';
import { SITE, SITE_NAME } from '../../src/lib/reuse.ts';

export const abs = (href) => (href.startsWith('http') ? href : `${SITE}${href}`);
export const VIA = `vía ${SITE_NAME}`;

// Lo que una herramienta devuelve además del texto, con claves de símbolo para que no entren en el JSON:
// los puntos de la gráfica que se dibuja en el chat (van en `_meta`, el modelo no los ve) y la imagen de la gráfica.
export const GRAFICA = Symbol('grafica');
export const IMAGEN = Symbol('imagen');

/** Una herramienta falla con una explicación que el asistente puede usar para corregir la llamada. */
export class Aviso extends Error {
  constructor(mensaje, extra = {}) { super(mensaje); this.extra = extra; }
}

// --- Formatos -------------------------------------------------------------------------------------------------

export const n = (v, d = 0) => fmtNumber(v, d);
export const pct = (v, d = 1) => (v === null || v === undefined ? null : `${fmtNumber(v, d)} %`);
/** Euros en llano: «277.088 millones de euros», «1,2 millones de euros» o «10.029 €». */
export const eur = (v) => (v === null || v === undefined ? null : Math.abs(v) >= 1e6 ? `${fmtNumber(v / 1e6, Math.abs(v) >= 1e8 ? 0 : 1)} millones de euros` : `${fmtNumber(v, 0)} €`);
/** «2 de junio de 2018». */
export const fechaLarga = (iso) => (iso ? periodLabel(String(iso).slice(0, 10)) : null);
const HORA = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' });
/** «1 de diciembre, 09:27», en hora peninsular. */
export const fechaHora = (iso) => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? iso : HORA.format(d); };
export const slug = (s) => norm(String(s ?? '')).replace(/[^a-z0-9ñ]+/g, '-').replace(/^-|-$/g, '');
/** Quita del objeto lo que no tiene valor, para no llenar la respuesta de campos vacíos. */
export const sinVacios = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== undefined && v !== '' && !(Array.isArray(v) && !v.length)));

// --- Palabras de una consulta ----------------------------------------------------------------------------------

export const VACIAS = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'en', 'y', 'a', 'al', 'por', 'para', 'un', 'una', 'que', 'con', 'o', 'e', 'su', 'es', 'espana', 'sobre', 'se', 'lo', 'como']);
/** Las palabras de una consulta sobre indicadores: sin acentos, sin palabras vacías y en su raíz. */
export const palabras = (s) => placeKey(s).split(' ').filter((w) => w && !VACIAS.has(w)).map(stem);
/** Las palabras de una consulta sobre las listas (leyes, votaciones, titulares): conserva «27/2026» o «BOE-A-2026-1». */
export const terminos = (s) => norm(String(s ?? '')).replace(/[^a-z0-9ñ/.-]+/g, ' ').split(' ').map((w) => w.replace(/^[./-]+|[./-]+$/g, '')).filter((w) => w && !VACIAS.has(w)).map((w) => (/^[a-zñ]+$/.test(w) ? stem(w) : w));

// --- Listas en líneas --------------------------------------------------------------------------------------------

/** Los campos de filtro de una línea. */
export const metaDe = (l) => l.slice(0, l.indexOf('\t')).split('|');
/** El registro de una línea, ya interpretado. */
export const registroDe = (l) => JSON.parse(l.slice(l.indexOf('\t', l.indexOf('\t') + 1) + 1));

/**
 * Busca en una lista en líneas (ver src/lib/mcp-apartados.ts). Una palabra vale si empieza alguna palabra del texto.
 * Devuelve las líneas con todas las palabras; si no hay ninguna, las que tienen más (`exacto` lo dice).
 */
export function buscarLineas(L, { palabras: ws = [], filtro = null } = {}) {
  const todas = [];
  const parcial = [];
  for (const l of L) {
    const a = l.indexOf('\t');
    if (a < 0) continue;
    if (filtro && !filtro(l.slice(0, a).split('|'))) continue;
    if (!ws.length) { todas.push(l); continue; }
    const b = l.indexOf('\t', a + 1);
    const q = l.slice(a + 1, b);
    let k = 0;
    for (const w of ws) if (q.startsWith(w) || q.includes(` ${w}`)) k += 1;
    if (k === ws.length) todas.push(l);
    else if (k) parcial.push([k, l]);
  }
  if (todas.length || !ws.length) return { lineas: todas, exacto: true };
  // Solo las que tienen más palabras de la consulta (y al menos la mitad).
  const max = parcial.reduce((m, [k]) => Math.max(m, k), 0);
  return { lineas: max * 2 >= ws.length ? parcial.filter(([k]) => k === max).map(([, l]) => l) : [], exacto: false };
}

/** Un periodo escrito a mano («2024», «2024-03», «2024-03-15») como principio o final de un rango de fechas ISO. */
export function fechas(args) {
  const out = { a: '', b: '9999' };
  for (const k of ['desde', 'hasta']) {
    const v = args[k];
    if (v === undefined || v === null || v === '') continue;
    const m = String(v).trim().match(/^((?:19|20)\d\d)(?:-(\d{1,2}))?(?:-(\d{1,2}))?$/);
    if (!m) throw new Aviso(`No se entiende «${v}» en \`${k}\`. Usa un año (2024), un mes (2024-03) o un día (2024-03-15).`);
    const t = [m[1], m[2]?.padStart(2, '0'), m[3]?.padStart(2, '0')].filter(Boolean).join('-');
    if (k === 'desde') out.a = t; else out.b = `${t}~`;
  }
  if (out.a > out.b) throw new Aviso('`desde` es posterior a `hasta`.');
  return out;
}

// --- Esquemas ----------------------------------------------------------------------------------------------------

export const texto = (max = 200) => z.string().trim().min(1).max(max);
export const fecha = z.coerce.string().trim().max(12).optional();
export const limite = (max, porDefecto) => z.coerce.number().int().min(1).max(max).optional().describe(`Cuántos resultados como mucho (${porDefecto} por defecto).`);

/** La página en inglés, catalán, gallego y euskera: solo el enlace (los datos van una vez); con `idioma`, solo esa lengua, y ninguna si es `es`. */
export function enLenguas(idioma, href, resto = '') {
  if (idioma === 'es') return {};
  const out = {};
  if (!idioma || idioma === 'en') out.en_ingles = { enlace: `${SITE}${href('en')}${resto}` };
  const otras = ['ca', 'gl', 'eu'].filter((l) => !idioma || idioma === l);
  if (otras.length) out.otras_lenguas = Object.fromEntries(otras.map((l) => [l, { enlace: `${SITE}${href(l)}${resto}` }]));
  return out;
}
