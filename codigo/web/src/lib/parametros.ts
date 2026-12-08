// Parámetros oficiales: las cifras que fija una norma (IPREM, salario mínimo, interés legal, IRPH, IRAV, pensiones,
// butano...). Las escribe ingest/scripts/parametros.py en data/parametros/parametros.json. Lo comparten la página
// /parametros/ y el servidor MCP (`parametros_oficiales`), así que no lee ficheros: solo da formato.
import { fmtNumber, periodLabel } from './format';

export type Parametro = {
  id: string; grupo: string; nombre: string; valor: number; unidad: string; uso: string; desde: string; hasta?: string;
  periodo?: string; norma: string; boe?: string; url?: string; fuente?: string; origen: 'automatico' | 'registro';
  normativa?: { nombre: string; url: string }[];
  detalle?: Record<string, string>; calculo?: string; siguiente?: string; caduca?: string; aviso?: string;
  posible_cambio?: { boe: string; fecha_boe: string; url: string };
  proximo?: { valor: number; desde: string; norma: string; boe: string };
  europa?: EuropaSmi;
};
export type EuropaSmi = {
  periodo: string; periodo_texto: string; espana: number; unidad: string; puesto: number; de: number;
  mayor: { pais: string; valor: number }; menor: { pais: string; valor: number }; nota: string; fuente: string; url: string;
};
export type Parametros = { updated_at: string; nota: string; europa_smi: EuropaSmi | null; parametros: Parametro[]; boe?: { leido_hasta?: string; tipos?: Record<string, Record<string, { valor: number }>> } };

export const GRUPOS_PARAMETROS = ['Salario y alquiler', 'Rentas y prestaciones', 'Pensiones', 'Cotización', 'Intereses', 'Hipotecas', 'Impuestos', 'Energía'];
export const slugGrupo = (g: string) => g.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Decimales con los que se publica cada cifra: los tipos con los suyos (3,236 %), los euros con los céntimos si los hay. */
function decimales(v: number): number {
  const s = String(v);
  const d = s.includes('.') ? s.split('.')[1].length : 0;
  return Math.min(d, 6);
}
/** «3,236 %», «1.221 € al mes (14 pagas)», «127,7838 céntimos por kilo». */
export function valorParametro(p: Pick<Parametro, 'valor' | 'unidad'>): string {
  const d = decimales(p.valor);
  const n = fmtNumber(p.valor, p.unidad.startsWith('€') && d > 0 ? 2 : d);
  return `${n} ${p.unidad}`;
}
/** Desde cuándo rige o de qué mes es: «octubre de 2026» para un índice mensual, «en vigor desde el 1 de enero de 2026» para una norma. */
export function vigenciaParametro(p: Parametro): string {
  if (p.periodo && /^\d{4}-\d{2}$/.test(p.periodo)) return `Dato de ${periodLabel(p.periodo)}`;
  if (p.periodo) return `Para el ${p.periodo}`;
  return `En vigor desde el ${periodLabel(p.desde)}`;
}
/** La cifra con su periodo entre paréntesis, como `texto` en el resto del MCP. */
export function textoParametro(p: Parametro): string {
  const v = vigenciaParametro(p);
  return `${valorParametro(p)} (${v.charAt(0).toLowerCase()}${v.slice(1)})`;
}

// Cómo se lee cada campo de `detalle` en la página (en el MCP van con su clave).
const ETIQUETAS: Record<string, string> = {
  diario: 'Al día', anual: 'Al año', anual_12_pagas: 'Al año, en 12 pagas', anual_14_pagas: 'Al año, en 14 pagas',
  base_minima_grupo_1: 'Base mínima del grupo 1 (titulados superiores)', base_minima_grupos_4_a_7: 'Base mínima de los grupos 4 a 7',
  tipo_contingencias_comunes: 'Cotización por contingencias comunes', mei: 'Mecanismo de Equidad Intergeneracional (MEI)',
  reducido: 'Reducido', superreducido: 'Superreducido', termino_fijo: 'Término fijo', para: 'Para',
};
export const etiquetaDetalle = (k: string) => ETIQUETAS[k] ?? k.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());
