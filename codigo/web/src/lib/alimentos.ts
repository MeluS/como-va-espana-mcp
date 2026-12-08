// Precios de los alimentos del campo a la mesa (Ministerio de Agricultura). Los escribe
// ingest/scripts/precios_alimentos.py en data/alimentos/. Lo comparten la ficha de `aceite-oliva-origen` y el MCP, así
// que no lee ficheros: busca productos y pone las cifras en palabras.
import { fmtNumber } from './format';
import { llano } from './embalses';

export type ProductoOrigen = {
  producto: string; unidad: string | null; posicion_comercial: string | null; precio: number; precio_por_kg?: number;
  hace_cuatro_semanas?: number; hace_un_ano?: number; variacion_anual_pct?: number; serie: [string, number][];
};
export type PreciosOrigen = { updated_at: string; semana_hasta: string; fuente: string; url: string; url_fichero: string; que_es: string; productos: ProductoOrigen[] };
export type ProductoOM = {
  producto: string; unidad: string | null; origen?: number; mercas?: number; mercas_entre_origen?: number;
  origen_hace_un_ano?: number; mercas_hace_un_ano?: number; serie: { columnas: string[]; filas: [string, number | null, number | null][] };
};
export type OrigenMercas = { updated_at: string; semana_hasta: string; fuente: string; url: string; url_fichero: string; que_es: string; productos: ProductoOM[] };

/** Productos cuyo nombre lleva todas las palabras de la consulta («aceite», «naranja navel», «huevos campero»). */
export function buscarAlimento<T extends { producto: string }>(xs: T[], consulta: string): T[] {
  const sing = (w: string) => w.replace(/(es|s)$/, '');
  const ws = llano(consulta).split(/[\s,]+/).filter((w) => w.length > 2 && !['del', 'los', 'las', 'precio', 'origen', 'kilo'].includes(w)).map(sing);
  if (!ws.length) return [];
  // En los precios en origen el cerdo es «porcino», la ternera «bovino» y el cordero «ovino».
  const otro: Record<string, string> = { cerdo: 'porcino', ternera: 'bovino', vaca: 'bovino', cordero: 'corderos', vino: 'vino' };
  return xs.filter((x) => { const n = llano(x.producto); return ws.every((w) => n.includes(w) || (otro[w] != null && n.includes(otro[w]))); });
}

export function textoOrigen(p: ProductoOrigen, semana: string): string {
  const kg = p.precio_por_kg != null ? ` (${fmtNumber(p.precio_por_kg, 2)} €/kg)` : '';
  const anual = p.variacion_anual_pct != null ? `, ${p.variacion_anual_pct >= 0 ? '+' : ''}${fmtNumber(p.variacion_anual_pct, 1)} % en un año` : '';
  return `${p.producto}: ${fmtNumber(p.precio, 2)} ${p.unidad ?? ''}${kg} en origen${p.posicion_comercial ? ` (${p.posicion_comercial})` : ''} la semana que acaba el ${semana.slice(8, 10)}/${semana.slice(5, 7)}/${semana.slice(0, 4)}${anual}`;
}

export function textoOM(p: ProductoOM, semana: string): string {
  const u = p.unidad ?? '';
  const partes = [p.origen != null ? `${fmtNumber(p.origen, 2)} ${u} en origen` : null, p.mercas != null ? `${fmtNumber(p.mercas, 2)} ${u} en los mercados mayoristas de Mercas` : null].filter(Boolean);
  const veces = p.mercas_entre_origen != null ? `: en Mercas cuesta ${fmtNumber(p.mercas_entre_origen, 1)} veces lo que en origen` : '';
  return `${p.producto}: ${partes.join(' y ')} la semana que acaba el ${semana.slice(8, 10)}/${semana.slice(5, 7)}/${semana.slice(0, 4)}${veces}`;
}

// Lo que compran los hogares para comer en casa: panel de consumo del Ministerio de Agricultura
// (ingest/scripts/panel_consumo.py → data/alimentos/consumo-hogares.json). Doce meses seguidos.
export type ConsumoFila = { producto: string; consumo_por_persona: number; gasto_por_persona: number; precio_medio: number | null };
export type ConsumoProducto = ConsumoFila & { original: string; categoria: boolean; ultimo_mes: { consumo_por_persona: number; gasto_por_persona: number } };
export type ConsumoHogares = {
  updated_at: string; mes_desde: string; mes_hasta: string; fuente: string; url: string; que_es: string;
  productos: ConsumoProducto[]; comunidades: Record<string, { nombre: string; categorias: ConsumoFila[] }>;
};

const MESES_LARGOS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const mesLargo = (t: string) => `${MESES_LARGOS[Number(t.slice(5, 7)) - 1]} de ${t.slice(0, 4)}`;
/** «octubre de 2025 a septiembre de 2026». */
export const periodoConsumo = (C: ConsumoHogares) => `${mesLargo(C.mes_desde)} a ${mesLargo(C.mes_hasta)}`;

/** Unidad de un producto: los huevos «unds.» van en unidades; el resto, en kilos o litros. */
export const unidadConsumo = (p: { producto: string }) => (/\(unidades\)|\bunds?\b/i.test(p.producto) ? 'unidades' : 'kg o litros');

export function textoConsumo(p: ConsumoFila, C: ConsumoHogares, donde = 'España'): string {
  const precio = p.precio_medio != null ? `, a ${fmtNumber(p.precio_medio, 2)} € de media por ${unidadConsumo(p) === 'unidades' ? 'unidad' : 'kilo o litro'}` : '';
  return `${p.producto} (${donde}, ${periodoConsumo(C)}): ${fmtNumber(p.gasto_por_persona, 2)} € por persona y ${fmtNumber(p.consumo_por_persona, 2)} ${unidadConsumo(p)} por persona en doce meses${precio}`;
}
