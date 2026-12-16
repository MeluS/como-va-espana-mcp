// Selección de la banda de portada. Sin lecturas de ficheros: la caducidad también se usa en el navegador.
type Barometro = { date: string; problems?: readonly unknown[] | null; problems_incomplete?: boolean };
const fechaMadrid = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid' });

/** Un avance sin clasificar o un estudio sin problemas no desplaza al último barómetro completo. */
export function ultimoCisCompleto<T extends Barometro>(barometros: readonly T[]): T | null {
  return [...barometros]
    .filter((b) => b.problems?.length && !b.problems_incomplete)
    .sort((a, b) => b.date.localeCompare(a.date))[0] ?? null;
}

/** El puesto corresponde a la lista completa del CIS, antes de elegir problemas con indicadores relacionados. */
export function preocupacionesConPuesto<T extends { pct: number }>(problemas: readonly T[]): (T & { puesto: number })[] {
  return [...problemas]
    .filter((p) => Number.isFinite(p.pct))
    .sort((a, b) => b.pct - a.pct)
    .map((p, index) => ({ ...p, puesto: index + 1 }));
}

// --- Lo nuevo: una sola regla para la banda de la portada, la lista de últimos datos, la ficha y el MCP ----------
// Decisión (11-12-2026, opción A del lienzo «Datos del día»): un dato o un informe cuenta como nuevo
// 24 horas desde que llega a la web, venga con la recogida a la hora o con la descarga de la noche, y lleva al lado
// su hora de llegada («Hoy, 9:56», «Ayer, 13:11»). Si en 24 horas no ha llegado nada, la banda enseña en gris lo del
// último día con publicaciones de los tres últimos días («Publicado el viernes»); si tampoco, vuelve al CIS.

/** Cuánto dura algo como nuevo. */
export const DURACION_NOVEDAD_MS = 24 * 3600_000;
/** Hasta cuándo atrás busca la banda «lo último que llegó» cuando no hay nada en 24 horas. */
export const VENTANA_ULTIMO_DIA_MS = 72 * 3600_000;

const horaMadrid = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: 'numeric', minute: '2-digit', hour12: false });
const semanaMadrid = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', weekday: 'long' });

/** La edad en milisegundos, o NaN si la fecha no vale. Lo que llega «del futuro» (relojes desfasados) cuenta como recién llegado. */
function edad(iso: string, ahora: number): number {
  const t = Date.parse(iso);
  return Number.isFinite(t) && Number.isFinite(ahora) ? Math.max(0, ahora - t) : NaN;
}

/** Si algo que llegó en `iso` sigue siendo nuevo en `ahora`. */
export function esNovedad(iso: string, ahora: number = Date.now()): boolean {
  return edad(iso, ahora) < DURACION_NOVEDAD_MS;
}

export type ModoBanda = 'recientes' | 'ultimo-dia' | 'nada';

/**
 * Qué enseña la banda: las llegadas de las últimas 24 horas; si no hay, las del último día (peninsular) con alguna de
 * las de los tres últimos días; si tampoco, nada. `visibles` va en el orden de `llegadas`.
 */
export function estadoBanda(llegadas: readonly string[], ahora: number = Date.now()): { modo: ModoBanda; visibles: boolean[]; dia: string | null } {
  const edades = llegadas.map((iso) => edad(iso, ahora));
  if (edades.some((e) => e < DURACION_NOVEDAD_MS)) return { modo: 'recientes', visibles: edades.map((e) => e < DURACION_NOVEDAD_MS), dia: null };
  const dias = llegadas.map((iso, k) => (edades[k] < VENTANA_ULTIMO_DIA_MS ? fechaMadrid.format(new Date(iso)) : ''));
  const dia = dias.filter(Boolean).sort().at(-1) ?? null;
  if (!dia) return { modo: 'nada', visibles: llegadas.map(() => false), dia: null };
  return { modo: 'ultimo-dia', visibles: dias.map((d) => d === dia), dia };
}

/** «Hoy, 9:56», «Ayer, 13:11» o, más atrás, «Vie, 9:00»; hora peninsular. `l`: en otra lengua («Today, 9:56»). */
export function etiquetaLlegada(iso: string, ahora: number = Date.now(), l?: LenguaBanda): string {
  const t = new Date(iso);
  if (!Number.isFinite(t.getTime())) return '';
  const hora = horaMadrid.format(t);
  const dia = fechaMadrid.format(t);
  const B = l ? BANDA_L[l] : null;
  if (dia === fechaMadrid.format(new Date(ahora))) return B ? `${B.hoy}, ${hora}` : `Hoy, ${hora}`;
  if (dia === fechaMadrid.format(new Date(ahora - 86400_000))) return B ? `${B.ayer}, ${hora}` : `Ayer, ${hora}`;
  if (B) return `${B.dias[diaSemana(t)]}, ${hora}`;
  const s = semanaMadrid.format(t).slice(0, 3);
  return `${s[0].toUpperCase()}${s.slice(1)}, ${hora}`;
}

/** Rótulo de la banda: «Lo último publicado» o, sin nada en 24 horas, «Publicado ayer» / «Publicado el viernes». */
export function rotuloBanda(modo: ModoBanda, dia: string | null, ahora: number = Date.now(), l?: LenguaBanda): string {
  const B = l ? BANDA_L[l] : null;
  if (modo !== 'ultimo-dia' || !dia) return B ? B.ultimo : 'Lo último publicado';
  if (dia === fechaMadrid.format(new Date(ahora - 86400_000))) return B ? B.publicadoAyer : 'Publicado ayer';
  if (B) return B.publicadoEl(B.diasLargos[diaSemana(new Date(`${dia}T12:00:00Z`))]);
  return `Publicado el ${semanaMadrid.format(new Date(`${dia}T12:00:00Z`))}`;
}

/** Los textos de la banda en otra lengua (los usa también el navegador: scripts/datos-hoy.ts, por <html lang>). */
export type LenguaBanda = 'en' | 'ca' | 'gl' | 'eu';
const diaSemana = (t: Date) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', weekday: 'short' }).format(t));
export const BANDA_L: Record<LenguaBanda, { hoy: string; ayer: string; dias: string[]; diasLargos: string[]; ultimo: string; publicadoAyer: string; publicadoEl: (d: string) => string; subUltimo: string; subRecientes: string }> = {
  en: { hoy: 'Today', ayer: 'Yesterday', dias: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], diasLargos: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], ultimo: 'Latest releases', publicadoAyer: 'Published yesterday', publicadoEl: (d) => `Published on ${d}`, subUltimo: 'The latest to arrive', subRecientes: 'Data and reports, 24 hours' },
  ca: { hoy: 'Avui', ayer: 'Ahir', dias: ['Dg', 'Dl', 'Dt', 'Dc', 'Dj', 'Dv', 'Ds'], diasLargos: ['diumenge', 'dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte'], ultimo: 'El darrer publicat', publicadoAyer: 'Publicat ahir', publicadoEl: (d) => `Publicat el ${d}`, subUltimo: "L'últim que va arribar", subRecientes: 'Dades i informes, 24 hores' },
  gl: { hoy: 'Hoxe', ayer: 'Onte', dias: ['Dom', 'Lun', 'Mar', 'Mér', 'Xov', 'Ven', 'Sáb'], diasLargos: ['domingo', 'luns', 'martes', 'mércores', 'xoves', 'venres', 'sábado'], ultimo: 'O último publicado', publicadoAyer: 'Publicado onte', publicadoEl: (d) => `Publicado o ${d}`, subUltimo: 'O último que chegou', subRecientes: 'Datos e informes, 24 horas' },
  eu: { hoy: 'Gaur', ayer: 'Atzo', dias: ['Ig', 'Al', 'Ar', 'Az', 'Og', 'Or', 'Lr'], diasLargos: ['igandea', 'astelehena', 'asteartea', 'asteazkena', 'osteguna', 'ostirala', 'larunbata'], ultimo: 'Argitaratutako azkena', publicadoAyer: 'Atzo argitaratua', publicadoEl: (d) => `Argitaratua: ${d}`, subUltimo: 'Iritsitako azkena', subRecientes: 'Datuak eta txostenak, 24 ordu' },
};

/** Si la banda enseña algo que llegó en `iso`, dado su estado. */
export function muestraLlegada(iso: string, estado: { modo: ModoBanda; dia: string | null }, ahora: number = Date.now()): boolean {
  if (estado.modo === 'recientes') return esNovedad(iso, ahora);
  if (estado.modo === 'ultimo-dia') { const t = new Date(iso); return Number.isFinite(t.getTime()) && fechaMadrid.format(t) === estado.dia; }
  return false;
}
