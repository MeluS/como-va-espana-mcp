// Riesgos naturales (/riesgos-naturales/ y el tema `riesgos_naturales` del MCP): los daños que paga el Consorcio de
// Compensación de Seguros, los municipios con gente en zona inundable y las erupciones de Canarias. Sin nada de node: lo
// usan también el navegador y el Worker.
import type { Idioma } from '../i18n/unidades';
import { mesLengua } from './periodos-lengua';
import { CAUSAS_L, LUGARES_L } from '../i18n/paginas/riesgos-lugares';

export type Causa = 'inundacion' | 'terremoto' | 'erupcion' | 'temporal';
export interface AnioDanos { anio: number; expedientes: number; euros: number }
export interface Suceso { anio: number; meses: number[]; lugares: string[]; causas: string[]; nombre?: string; expedientes: number; euros: number }
export interface DatosDanos {
  updated_at: string; fuente: string; url: string; euros_de: string; desde: string; hasta: string;
  causas: Record<Causa, AnioDanos[]>; sucesos: Suceso[];
  inundaciones_por_mes: { desde: number; hasta: number; peor_anio: number; meses: { mes: number; euros: number; del_peor_anio: number }[] };
}
/** Habitantes en zona inundable: con una crecida de 100 años (n100) y de 500 (n500). `hab`, los de todo el lugar. */
export interface ZonaMunicipio { c: string; nombre: string; provincia: string; n100: number; n500: number; hab: number }
export interface ZonaProvincia { c: string; nombre: string; n100: number; n500: number; hab: number; pct: number | null }
export interface DatosZonas { fuente: string; url: string; actualizada: string; total: { '100': number; '500': number }; provincias: ZonaProvincia[]; municipios: ZonaMunicipio[] }

/**
 * Las erupciones de Canarias desde el siglo XV. Fuente: Instituto Geográfico Nacional, «Teoría de volcanología» (tabla de
 * C. Romero), y Universidad de La Laguna para la de 2021. No es una serie que se descargue: la prueba
 * `riesgos-naturales.test.mjs` falla si el Consorcio paga daños por una erupción posterior a la última de esta lista.
 */
export interface Erupcion { anio: string; nombre: string; isla: string; dias?: number; submarina?: boolean }
export const ERUPCIONES: Erupcion[] = [
  { anio: '2021', nombre: 'Tajogaite', isla: 'La Palma', dias: 85 },
  { anio: '2011-2012', nombre: 'Tagoro', isla: 'El Hierro', dias: 147, submarina: true },
  { anio: '1971', nombre: 'Teneguía', isla: 'La Palma', dias: 24 },
  { anio: '1949', nombre: 'San Juan', isla: 'La Palma', dias: 47 },
  { anio: '1909', nombre: 'Chinyero', isla: 'Tenerife', dias: 10 },
  { anio: '1824', nombre: 'Tao, Nuevo del Fuego y Tinguatón', isla: 'Lanzarote', dias: 86 },
  { anio: '1798', nombre: 'Chahorra', isla: 'Tenerife', dias: 99 },
  { anio: '1730-1736', nombre: 'Timanfaya', isla: 'Lanzarote', dias: 2055 },
  { anio: '1712', nombre: 'El Charco', isla: 'La Palma', dias: 56 },
  { anio: '1706', nombre: 'Garachico', isla: 'Tenerife', dias: 40 },
  { anio: '1704-1705', nombre: 'Sietefuentes, Fasnia y Arafo', isla: 'Tenerife' },
  { anio: '1677-1678', nombre: 'San Antonio', isla: 'La Palma', dias: 66 },
  { anio: '1646', nombre: 'Martín o Tigalate', isla: 'La Palma', dias: 82 },
  { anio: '1585', nombre: 'Tehuya', isla: 'La Palma', dias: 84 },
  { anio: '1430-1440', nombre: 'Tacande', isla: 'La Palma' },
];
export const IGN_VOLCANES = 'http://www.ign.es/resources/docs/igncnig/vlc-teoria-volcanologia.pdf';

export const suma = (xs: AnioDanos[]) => xs.reduce((s, x) => s + x.euros, 0);
/** De lo que ha pagado por estas cuatro causas, qué parte es por inundaciones (en tanto por ciento). */
export function parteInundaciones(d: DatosDanos): number {
  const total = Object.values(d.causas).reduce((s, x) => s + suma(x), 0);
  return (100 * suma(d.causas.inundacion)) / total;
}
/** Los sucesos, del más caro al menos. */
export const porCoste = (d: DatosDanos) => [...d.sucesos].sort((a, b) => b.euros - a.euros);

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
export const mes = (m: number, l: Idioma | 'es' = 'es') => (l === 'es' ? MESES[m - 1] : mesLengua(l, m));
const K = { en: 0, ca: 1, gl: 2, eu: 3 } as const;
const en = (tabla: Record<string, [string, string, string, string]>, x: string, l: Idioma | 'es') => (l === 'es' ? x : tabla[x]?.[K[l]] ?? x);
const Y = { es: 'y', en: 'and', ca: 'i', gl: 'e', eu: 'eta' };
export const lista = (xs: string[], l: Idioma | 'es' = 'es') => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} ${l === 'es' && /^h?i/i.test(xs.at(-1)!) ? 'e' : Y[l]} ${xs.at(-1)}`);
/** «octubre y noviembre de 2024»; de septiembre a diciembre de 2021, con guion. */
export function cuando(s: Suceso, l: Idioma | 'es' = 'es'): string {
  const seguidos = s.meses.at(-1)! - s.meses[0] === s.meses.length - 1;
  const m = s.meses.map((x) => mes(x, l));
  const txt = seguidos ? lista(m, l) : m.join('-');
  return l === 'eu' ? `${s.anio}, ${txt}` : l === 'en' ? `${txt} ${s.anio}` : `${txt} ${l === 'ca' ? 'del' : 'de'} ${s.anio}`;
}
export const donde = (s: Suceso, l: Idioma | 'es' = 'es') => lista(s.lugares.map((x) => en(LUGARES_L, x, l)), l);
export const queFue = (s: Suceso, l: Idioma | 'es' = 'es') => lista(s.causas.map((c) => CAUSAS_L[c][l]), l);
/** El nombre propio de la borrasca, sin «y» castellana en las otras lenguas. */
export const nombreSuceso = (s: Suceso, l: Idioma | 'es' = 'es') => (l === 'es' ? s.nombre : s.nombre?.replace(/ [ye] (?=[A-ZÁÉÍÓÚ])/g, ` ${Y[l]} `));
/** Qué parte de los habitantes vive en zona inundable; null si el estudio cuenta más afectados que vecinos. */
export const pctZona = (z: { n100: number; hab: number }) => (z.hab && z.n100 <= z.hab ? (100 * z.n100) / z.hab : null);
