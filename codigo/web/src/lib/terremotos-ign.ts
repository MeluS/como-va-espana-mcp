// Terremotos del catálogo del Instituto Geográfico Nacional (IGN), sin más dependencias que los textos de cada lengua: lo
// usan la página /terremotos/ al compilar y en el navegador, el Worker (/api/terremotos, los últimos al momento) y el MCP.
// Lo de cada noche (años, el mayor de cada uno, históricos) lo escribe ingest/scripts/terremotos_ign.py.
import type { Idioma } from '../i18n/unidades';
import { LUGARES, type TextosLugar } from '../i18n/paginas/terremotos-lugares';
import { periodoLengua } from './periodos-lengua';

export interface Terremoto { id: string; t: string; lat: number; lon: number; prof?: number; int?: string; mag?: number; zona: string; prov?: string }
export interface Anio { anio: number; n: number; canarias: number; n4: number; mayor?: Terremoto }
export interface DatosTerremotos {
  updated_at: string; fuente: string; url: string; doi: string; magnitud_minima: number; desde: number; leido: string;
  anios: Anio[]; en_curso: Anio & { hasta: string; anterior: number; n_anterior: number; canarias_anterior: number };
  entorno: { magnitud_minima: number; lista: Terremoto[] };
  historicos: { intensidad_minima: string; lista: Terremoto[] };
  ultimos: { dias: number; magnitud_minima: number; lista: Terremoto[] };
}
export interface Ultimos { leido: string; dias: number; magnitud_minima: number; lista: Terremoto[] }

// --- El catálogo del IGN ------------------------------------------------------------------------------------------------

export const DIAS = 30;
export const MAGNITUD = 2;
const PORTLET = 'IGNSISCatalogoTerremotos_WAR_IGNSISCatalogoTerremotosportlet';
export const IGN_CATALOGO = 'https://www.ign.es/web/ign/portal/sis-catalogo-terremotos';
export const IGN_DESCARGA = `${IGN_CATALOGO}?p_p_id=${PORTLET}&p_p_lifecycle=2&p_p_state=normal&p_p_mode=view&p_p_cacheability=cacheLevelPage&p_p_col_id=column-1&p_p_col_count=1&_${PORTLET}_jspPage=%2Fjsp%2Fterremoto.jsp`;

/** El formulario de la página del IGN para los últimos 30 días. Tiene que ir en multipart: en otro formato no hace caso de los filtros.
 *  Se escribe a mano porque el IGN contesta 400 si el separador no empieza por guiones, y el que pone Cloudflare a un FormData no los lleva. */
export function formularioUltimos(ahora: Date): { body: string; tipo: string } {
  const dia = (ms: number) => new Date(ms).toISOString().slice(0, 10).split('-').reverse().join('/');
  const campos = {
    fases: 'no', selIntensidad: 'N', selMagnitud: 'Y', selProf: 'N', latMin: 26, latMax: 45, longMin: -20, longMax: 6,
    startDate: dia(ahora.getTime() - DIAS * 864e5), endDate: dia(ahora.getTime() + 864e5),
    intMin: 0, intMax: 12, magMin: MAGNITUD, magMax: 10, cond: '', profMin: '', profMax: '', tipoDescarga: 'csv',
  };
  const corte = '----terremotos';
  const partes = Object.entries(campos).map(([k, v]) => `--${corte}\r\nContent-Disposition: form-data; name="_${PORTLET}_${k}"\r\n\r\n${v}\r\n`);
  return { body: `${partes.join('')}--${corte}--\r\n`, tipo: `multipart/form-data; boundary=${corte}` };
}

/** Las filas del CSV, la última primero. El IGN contesta 200 con el cuerpo vacío si su consulta falla: sin cabecera es un error, no cero terremotos. */
export function leerCsv(texto: string): Terremoto[] {
  const [cab = '', ...lineas] = texto.split(/\r?\n/);
  if (!/^\s*Evento;\s*Fecha;\s*Hora;\s*Latitud;\s*Longitud;\s*Prof\. \(Km\);\s*Inten\.;\s*Mag\.;\s*Tipo Mag\.;/.test(cab)) throw new Error('el catálogo del IGN no trae la cabecera esperada');
  const out = lineas.filter((l) => l.trim()).map((l): Terremoto => {
    const c = l.split(';').map((x) => x.trim());
    const f = c[1]?.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    const [lat, lon, mag] = [Number(c[3]), Number(c[4]), Number(c[7])];
    if (c.length < 10 || !f || !/^\d{2}:\d{2}:\d{2}$/.test(c[2]) || !c[7] || ![lat, lon, mag].every(Number.isFinite)) throw new Error('fila del IGN que no se entiende');
    if (mag < MAGNITUD) throw new Error('el IGN no ha aplicado el filtro de magnitud');
    return { id: c[0], t: `${f[3]}-${f[2]}-${f[1]}T${c[2]}Z`, lat, lon, ...(c[5] ? { prof: Number(c[5]) } : {}), ...(c[6] ? { int: c[6] } : {}), mag, zona: c.slice(9).join(';') };
  });
  return out.sort((a, b) => (a.t < b.t ? 1 : -1));
}

// --- Dónde: del código del IGN a palabras -------------------------------------------------------------------------------

/** Las letras con que el IGN marca la provincia o la isla detrás del municipio. */
const PROVINCIAS: Record<string, string> = {
  A: '03', AB: '02', AL: '04', AV: '05', B: '08', BA: '06', BI: '48', BU: '09', C: '15', CA: '11', CC: '10', CE: '51', CO: '14', CR: '13', CS: '12', CU: '16',
  GI: '17', GR: '18', GU: '19', H: '21', HU: '22', J: '23', L: '25', LE: '24', LO: '26', LU: '27', M: '28', MA: '29', ML: '52', MU: '30', NA: '31', O: '33',
  OU: '32', P: '34', PO: '36', S: '39', SA: '37', SE: '41', SG: '40', SO: '42', SS: '20', T: '43', TE: '44', TO: '45', V: '46', VA: '47', VI: '01', Z: '50', ZA: '49',
};
const ISLAS: Record<string, string> = {
  ITF: 'Tenerife', ILP: 'La Palma', IHI: 'El Hierro', IGC: 'Gran Canaria', ILZ: 'Lanzarote', IFV: 'Fuerteventura', IGM: 'La Gomera', IG: 'La Gomera',
  IMA: 'Mallorca', IME: 'Menorca', IBZ: 'Ibiza',
};
const PAISES: Record<string, keyof TextosLugar['paises']> = { FRA: 'francia', FR: 'francia', F: 'francia', POR: 'portugal', MAC: 'marruecos', ARG: 'argelia', AND: 'andorra' };
const MENORES = new Set(['de', 'del', 'la', 'las', 'los', 'el', 'y', 'e', 'i', 'en', 'd', 'l', 'do', 'da', 'dos', 'das', 'les', 'els', 'des', 'du', 'le']);

/** «SANTA MARÍA DE GUÍA DE GRAN» → «Santa María de Guía de Gran Canaria». Lo que ya viene en minúsculas se deja como está. */
function nombrePropio(crudo: string, cortado: boolean): string {
  let s = crudo.split('/')[0].trim();
  if (s === s.toUpperCase()) {
    let primera = true;
    s = s.toLowerCase().replace(/\p{L}+/gu, (w) => {
      const x = !primera && MENORES.has(w) ? w : w[0].toUpperCase() + w.slice(1);
      primera = false;
      return x;
    });
    s = s.replace(/ de el Hierro$/, ' de El Hierro').replace(/ de la Gomera$/, ' de La Gomera').replace(/ de la Palma$/, ' de La Palma');
  }
  // El IGN escribe el apóstrofo como un espacio: «VALL D EN BAS», «L ESCALA».
  s = s.replace(/(^|\s)([dl])['’]?\s(?=\p{L})/giu, "$1$2'").replace(/^l'/, "L'");
  if (cortado && !crudo.includes('/')) s = s.replace(/( (de|del|la|las|los|el|y|i))+$/, '').replace(/ de Gran$/, ' de Gran Canaria');
  return s;
}

/** «NE ALHENDÍN.GR» → «al noreste de Alhendín (Granada)», en la lengua que se pida. `prov`: la provincia, si se sabe y el IGN no la pone. */
export function lugar(x: { zona: string; prov?: string }, l: Idioma | 'es' = 'es'): string {
  const T = LUGARES[l];
  const zona = x.zona.trim();
  const mar = T.mares[zona.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase()];
  if (mar) return mar;
  const m = zona.split(',')[0].match(/^(?:(NE|NW|SE|SW|N|S|E|W)(?:\.\s*|\s+)(?:de\s+)?)?(.+?)(?:[._]([A-Z]{1,3}))?\.?$/);
  if (!m) return zona;
  const [, rumbo, crudo, letras] = m;
  // El IGN corta a 30 letras: «LA LÍNEA DE LA CONCEPCIÓN.C» es de Cádiz (CA), no de A Coruña (C). Si pudo cortarse, no se usa.
  const cod = letras && zona.length >= 30 && [...Object.keys(PROVINCIAS), ...Object.keys(ISLAS), ...Object.keys(PAISES)].some((k) => k !== letras && k.startsWith(letras)) ? undefined : letras;
  const codProv = (cod && PROVINCIAS[cod]) || x.prov || '';
  const donde = cod && PAISES[cod] ? T.paises[PAISES[cod]] : cod && ISLAS[cod] ? ISLAS[cod] : T.provincias[codProv];
  const n = nombrePropio(crudo, !letras && zona.length >= 29);
  // La capital de una provincia, con el nombre de la lengua («Alacant») y sin repetirlo.
  const sitio = !donde || n.endsWith(donde) ? n : n === LUGARES.es.provincias[codProv] ? donde : `${n} (${donde})`;
  if (!rumbo) return sitio;
  const frase = T.rumbos[rumbo].replace('{x}', sitio);
  return l === 'ca' ? frase.replace(/ de (?=[aeiouàèéíòóúh])/i, " d'") : frase;
}

// --- Cuándo ---------------------------------------------------------------------------------------------------------------

/** El día y la hora peninsulares de un instante UTC. */
export function enPeninsula(t: string): { dia: string; hora: string } {
  const [dia, hora] = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(t)).split(' ');
  return { dia, hora };
}
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
/** Un día («2026-12-23») en palabras; corto, para las tablas. */
export function dia(t: string, l: Idioma | 'es' = 'es', corto = false): string {
  if (l !== 'es') return periodoLengua(l, t, undefined, corto);
  const mes = MESES[Number(t.slice(5, 7)) - 1];
  return `${Number(t.slice(8, 10))} ${corto ? mes.slice(0, 3) : `de ${mes} de`} ${t.slice(0, 4)}`;
}
export const cifra = (v: number, l: Idioma | 'es' = 'es', dec = 1) => (l === 'en' ? v.toFixed(dec) : v.toFixed(dec).replace('.', ','));

/** Lo que se escribe de un terremoto en la lista, igual al compilar que en el navegador. */
export function vista(x: Terremoto, l: Idioma | 'es' = 'es') {
  const { dia: d, hora } = enPeninsula(x.t);
  return { fecha: dia(d, l, true), hora, magnitud: x.mag == null ? '' : cifra(x.mag, l), lugar: lugar(x, l), profundidad: x.prof ? `${cifra(x.prof, l, 0)} km` : '', intensidad: x.int ?? '' };
}

// --- Dibujarlo en el mapa de src/data/mapa.json -----------------------------------------------------------------------

const G = Math.PI / 180;
/** Proyección cónica conforme (d3.geoConicConformalSpain de es-atlas): el mismo encaje que el contorno de mapa.json. */
function conica(lon: number, lat: number, x: number, y: number): [number, number] {
  // Paralelos 0° y 60°, girada a −5° de longitud y centrada en 38,6° N; escala 3000.
  const n = Math.log(Math.cos(60 * G)) / Math.log(Math.tan(Math.PI / 4) / Math.tan(Math.PI / 4 + 30 * G));
  return aplicar(lon, lat, n, x, y);
}
function aplicar(lon: number, lat: number, n: number, x: number, y: number): [number, number] {
  const [la, fi] = girar(lon * G, lat * G);
  const r = 1 / Math.tan(Math.PI / 4 + fi / 2) ** n;
  return [x + 3000 * (r * Math.sin(n * la)) / n, y - 3000 * (1 - r * Math.cos(n * la)) / n];
}
/** El giro de d3 (rotate [5, −38,6]): primero la longitud, después la latitud. */
function girar(la: number, fi: number): [number, number] {
  const l = la + 5 * G, d = -38.6 * G, c = Math.cos(fi);
  const x = Math.cos(l) * c, y = Math.sin(l) * c, z = Math.sin(fi);
  const k = z * Math.cos(d) + x * Math.sin(d);
  return [Math.atan2(y, x * Math.cos(d) - z * Math.sin(d)), Math.asin(k)];
}
const K = 3000, TX = 480, TY = 250;
const ajustar = ([x, y]: [number, number]): [number, number] => [(x - 96.8) * 0.8455542343770642, (y + 23.4) * 0.8455542343770642];
/** El punto en el mapa de 640 × 460, o null si queda fuera del encuadre. Canarias va en su recuadro. */
export function punto(lon: number, lat: number): [number, number] | null {
  const can = conica(lon, lat, TX + 0.1 * K, TY - 0.094 * K);
  if (can[0] >= TX - 0.1331 * K && can[0] <= TX - 0.0354 * K && can[1] >= TY + 0.053457 * K && can[1] <= TY + 0.08969 * K && lat < 31) return ajustar(can);
  const p = conica(lon, lat, TX, TY);
  if (p[0] < TX - 0.06857 * K || p[0] > TX + 0.13249 * K || p[1] < TY - 0.1288 * K || p[1] > TY + 0.06 * K) return null;
  const q = ajustar(p);
  // Ni encima del recuadro de Canarias ni fuera del dibujo.
  return q[0] < 0 || q[0] > 640 || q[1] < 0 || q[1] > 460 || (q[0] < 232 && q[1] > 368) ? null : q;
}
/** El radio del círculo: cada grado de magnitud, casi el doble. */
export const radio = (mag: number) => Math.round(2.5 * 1.85 ** (mag - 2) * 10) / 10;
