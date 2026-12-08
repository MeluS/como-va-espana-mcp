// Cada embalse en la última semana del Boletín Hidrológico (MITECO). Lo escribe ingest/scripts/embalses.py en
// data/agua/embalses.json. Lo comparten la ficha de `agua-embalsada` y el MCP, así que no lee ficheros: busca y ordena.
import { fmtNumber } from './format';

export type Embalse = {
  id: number; nombre: string; cuenca: string; uso: string; provincia: string | null; codigo_provincia: string | null;
  comunidad: string | null; codigo_comunidad: string | null; capacidad_hm3: number; agua_hm3: number; porcentaje: number;
  variacion_semana_hm3?: number; porcentaje_hace_un_ano?: number; serie_desde?: string; serie?: number[];
};
export type Embalses = { updated_at: string; fecha: string; fuente: string; url: string; que_es: string; embalses: Embalse[] };

export const llano = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s*-\s*/g, '-').replace(/\s+/g, ' ').trim();

/** Embalses que casan con una consulta: el nombre del embalse, o todos los de una provincia, comunidad o cuenca. */
export function buscarEmbalses(d: Embalses, consulta: string): { por: string; embalses: Embalse[] } {
  let q = llano(consulta).replace(/^(el |la |los |las )?(embalse|pantano|presa)s? (de |del )?/, '');
  // «cuenca del Ebro» o «provincia de Valencia» buscan solo ese nivel (hay un embalse que se llama Ebro).
  const pide = q.match(/^(provincia|comunidad|cuenca) (de |del |de la )?/);
  if (pide) q = q.slice(pide[0].length);
  if (!q) return { por: 'nada', embalses: [] };
  // «Coruña, A» y «Rioja, La» también como «A Coruña» y «La Rioja»; «Valencia/València», por cualquiera de los dos.
  const formas = (v: string) => llano(v).split('/').flatMap((x) => { const [a, b] = x.split(', '); return b ? [a, `${b} ${a}`] : [x]; });
  const nivel = (f: (e: Embalse) => string | null, por: string) => {
    const xs = d.embalses.filter((e) => { const v = f(e); return !!v && formas(v).includes(q); });
    return xs.length ? { por, embalses: xs } : null;
  };
  const niveles = { provincia: () => nivel((e) => e.provincia, 'provincia'), comunidad: () => nivel((e) => e.comunidad, 'comunidad'), cuenca: () => nivel((e) => e.cuenca, 'cuenca') };
  if (pide) return niveles[pide[1] as keyof typeof niveles]() ?? { por: pide[1], embalses: [] };
  const exacto = d.embalses.filter((e) => llano(e.nombre) === q);
  if (exacto.length) return { por: 'embalse', embalses: exacto };
  return niveles.provincia() ?? niveles.comunidad() ?? niveles.cuenca()
    ?? { por: 'embalse', embalses: d.embalses.filter((e) => llano(e.nombre).includes(q)) };
}

export function textoEmbalse(e: Embalse, fecha: string): string {
  const antes = e.porcentaje_hace_un_ano != null ? `; hace un año, al ${fmtNumber(e.porcentaje_hace_un_ano, 1)} %` : '';
  return `${e.nombre} (${e.provincia ?? 'sin provincia'}, cuenca ${e.cuenca}): ${fmtNumber(e.agua_hm3, 0)} de ${fmtNumber(e.capacidad_hm3, 0)} hm³, al ${fmtNumber(e.porcentaje, 1)} % de su capacidad el ${fecha.slice(8, 10)}/${fecha.slice(5, 7)}/${fecha.slice(0, 4)}${antes}`;
}

/** Informe mensual de sequía y escasez (MITECO). Lo escribe ingest/scripts/sequia.py en data/agua/sequia.json. */
export type Sequia = {
  updated_at: string; informe: string; situacion_a: string; fuente: string; url: string; url_pdf: string;
  superficie_emergencia_pct: number; superficie_alerta_pct: number; escasez: string; sequia_prolongada: string | null; que_es: string;
  historial: { informe: string; situacion_a: string; superficie_emergencia_pct: number; superficie_alerta_pct: number }[];
};

export function sequiaDe(d: Sequia | null | undefined) {
  if (!d) return null;
  const [a, m, dia] = d.situacion_a.split('-');
  const fecha = `${Number(dia)} de ${['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][Number(m) - 1]} de ${a}`;
  return {
    situacion_a: d.situacion_a, informe: d.informe,
    superficie_en_emergencia_pct: d.superficie_emergencia_pct, superficie_en_alerta_pct: d.superficie_alerta_pct,
    texto: `A ${fecha}, el ${fmtNumber(d.superficie_emergencia_pct, 1)} % del territorio estaba en unidades con escasez de agua en emergencia y el ${fmtNumber(d.superficie_alerta_pct, 1)} % en alerta, según el informe mensual del Ministerio para la Transición Ecológica`,
    escasez_segun_el_informe: d.escasez, sequia_prolongada_segun_el_informe: d.sequia_prolongada, que_es: d.que_es,
    fuente: d.fuente, url_fuente: d.url, informe_pdf: d.url_pdf,
  };
}
