// Zonas de mercado residencial tensionado (Ley 12/2023) para el MCP: la de un municipio y la lista por comunidad.
// El fichero lo escribe ingest/scripts/zonas_tensionadas.py con la lista oficial del Ministerio de Vivienda.
import { norm } from './preguntas.ts';
import { periodLabel } from './format.ts';

interface Mun { name: string; parte: string | null; desde: string; hasta: string; vigente: boolean; resolucion: string; boe: string | null }
interface Dec { comunidad: string; ccaa: string; desde: string; hasta: string; resolucion: string; boe: string | null; municipios: { code: string | null; name: string; parte: string | null }[] }
export interface Zonas { ultima_resolucion: string; leido?: string; que_es: string; fuente: string; url: string; por_municipio: Record<string, Mun>; declaraciones: Dec[] }

const QUE_SUPONE = 'En una zona tensionada se puede limitar la subida del alquiler en los contratos nuevos con el índice de referencia del Ministerio de Vivienda, y hay otras medidas para inquilinos y propietarios. Cada declaración dura tres años y se puede prorrogar.';
const vigente = (x: { desde: string; hasta: string }, hoy: string) => x.desde <= hoy && hoy <= x.hasta;
const dia = (iso: string) => periodLabel(iso);

/** La de un municipio: si es (o fue) zona tensionada, desde cuándo, hasta cuándo y si es solo una parte. */
export function zonaDeMunicipio(Z: Zonas | null, code: string, nombre: string, hoy = new Date().toISOString().slice(0, 10)) {
  if (!Z?.por_municipio) return null;
  const m = Z.por_municipio[code];
  const lista = `según la lista del Ministerio de Vivienda con las resoluciones hasta la del ${dia(Z.ultima_resolucion)}`;
  if (!m) return { declarada: false, texto: `${nombre} no está declarado zona de mercado residencial tensionado (${lista}).`, que_supone: QUE_SUPONE, fuente: { nombre: Z.fuente, url: Z.url } };
  const v = vigente(m, hoy);
  return {
    declarada: true, vigente: v, desde: m.desde, hasta: m.hasta, ...(m.parte ? { solo_en_parte: m.parte } : {}),
    texto: `${nombre} ${v ? 'es' : 'fue'} zona de mercado residencial tensionado${m.parte ? ` en parte (${m.parte})` : ''} ${v ? `desde el ${dia(m.desde)} hasta el ${dia(m.hasta)}` : `del ${dia(m.desde)} al ${dia(m.hasta)}`} (${lista}).`,
    resolucion: m.resolucion, ...(m.boe ? { boe: m.boe } : {}), que_supone: QUE_SUPONE, fuente: { nombre: Z.fuente, url: Z.url },
  };
}

/** Todas, por comunidad; con `consulta` (una comunidad o un municipio), solo las que encajan. */
export function zonasResumen(Z: Zonas | null, consulta?: string, hoy = new Date().toISOString().slice(0, 10)) {
  if (!Z?.por_municipio) return null;
  const grupos = new Map<string, { comunidad: string; municipios: { codigo: string; nombre: string; parte?: string; desde: string; hasta: string; vigente: boolean }[] }>();
  for (const [c, m] of Object.entries(Z.por_municipio)) {
    const d = Z.declaraciones.find((y) => y.municipios.some((k) => k.code === c));
    const k = d?.comunidad ?? '';
    if (!grupos.has(k)) grupos.set(k, { comunidad: k, municipios: [] });
    grupos.get(k)!.municipios.push({ codigo: c, nombre: m.name, ...(m.parte ? { parte: m.parte } : {}), desde: m.desde, hasta: m.hasta, vigente: vigente(m, hoy) });
  }
  let gs = [...grupos.values()].sort((a, b) => b.municipios.length - a.municipios.length);
  const q = consulta ? norm(consulta) : '';
  if (q) {
    const porCcaa = gs.filter((g) => norm(g.comunidad).includes(q) || q.includes(norm(g.comunidad).split(',')[0]));
    gs = porCcaa.length ? porCcaa : gs.map((g) => ({ ...g, municipios: g.municipios.filter((m) => norm(m.nombre).includes(q)) })).filter((g) => g.municipios.length);
  }
  const vig = Object.values(Z.por_municipio).filter((m) => vigente(m, hoy)).length;
  return {
    lista_a: Z.ultima_resolucion, texto: `${vig} municipios son zona de mercado residencial tensionado (lista del Ministerio de Vivienda hasta la resolución del ${dia(Z.ultima_resolucion)}).`,
    municipios_vigentes: vig,
    por_comunidad: gs.map((g) => ({ comunidad: g.comunidad, municipios_n: g.municipios.length, municipios: g.municipios.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')) })),
    que_es: Z.que_es, que_supone: QUE_SUPONE, fuente: { nombre: Z.fuente, url: Z.url },
  };
}
