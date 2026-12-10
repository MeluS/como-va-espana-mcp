// Página /impuestos/ (presión y esfuerzo fiscal, 2026-12-10; diseño A del lienzo con las
// clasificaciones de la B) y el apartado `presion_y_esfuerzo_fiscal` de `datos_a_fondo` en el MCP. Las dos leen de aquí
// para dar las mismas cifras con el mismo periodo.
import { loadSeries, loadEu, loadRegions, readData } from './data';
import { rankingsMundo } from './mundo-data';
import { loadArticulos, type Articulo } from './informes';

export const IMPUESTOS_URL = '/impuestos/';

/** Vídeo explicado (voz sintética), el del informe de la OCDE del 10-12-2026. Pesan 10 MB cada uno y van en public/
 * (por debajo del límite de 25 MiB de un fichero de Workers); los de más peso van a R2 (/videos/, ver balance-video.ts).
 * Si se rehace, con otra fecha en el nombre. */
export const VIDEO_IMPUESTOS = {
  fecha: '2026-12-10', duracion: '2 min 9 s', segundos: 129,
  titulo: 'Presión fiscal y esfuerzo fiscal, explicados',
  horizontal: { mp4: '/media/videos/presion-fiscal-horizontal-2026-12-10.mp4', poster: '/media/videos/presion-fiscal-horizontal-2026-12-10.jpg' },
  vertical: { mp4: '/media/videos/presion-fiscal-vertical-2026-12-10.mp4', poster: '/media/videos/presion-fiscal-vertical-2026-12-10.jpg' },
};

/** Partidas de la presión fiscal (Eurostat, gov_10a_taxag), en el orden en que se enseñan. `sub`: va dentro de la anterior. */
export const PARTIDAS: { id: string; nombre: string; sub?: boolean }[] = [
  { id: 'presion-fiscal-cotizaciones', nombre: 'Cotizaciones sociales' },
  { id: 'cotizaciones-empresas-pib', nombre: 'de las empresas', sub: true },
  { id: 'cotizaciones-trabajadores-pib', nombre: 'de los trabajadores', sub: true },
  { id: 'impuestos-renta-personas-pib', nombre: 'Impuestos sobre la renta de las personas (IRPF)' },
  { id: 'iva-pib', nombre: 'IVA' },
  { id: 'impuesto-sociedades-pib', nombre: 'Impuesto sobre los beneficios de las empresas (sociedades)' },
];

type Valor = { t: string; v: number };
const ultimo = (pts: { t: string; v: number }[]): Valor | null => (pts.length ? { t: pts[pts.length - 1].t, v: pts[pts.length - 1].v } : null);
const en = (pts: { t: string; v: number }[], t: string) => pts.find((p) => p.t === t)?.v ?? null;
const r1 = (v: number) => Math.round(v * 10) / 10;

/** Clasificación de los países de la UE de una serie en su último año con dato de España. */
function clasificacionUe(id: string, t: string) {
  const filas = loadRegions(id, 'paises')
    .map((c) => ({ code: c.code, name: c.name, v: en(c.points, t) }))
    .filter((c): c is { code: string; name: string; v: number } => c.v !== null)
    .sort((a, b) => b.v - a.v || a.name.localeCompare(b.name, 'es'));
  const puesto = filas.findIndex((f) => f.code === 'ES') + 1;
  return { filas, puesto, total: filas.length };
}

/** Último artículo de un informe sobre impuestos (OCDE, Comisión, AIReF...): el que trae la presión fiscal. */
export function ultimoInformeImpuestos(): Articulo | null {
  return loadArticulos('web').find((a) => /presi[oó]n fiscal|tribut|impuest|recaudaci/i.test(`${a.titulo} ${a.titulo_informe}`)) ?? null;
}

export function datosImpuestos() {
  const pf = loadSeries('presion-fiscal').points;
  const pfUe = loadEu('presion-fiscal');
  const ult = ultimo(pf);
  if (!ult) return null;
  const t = ult.t;
  const ue = en(pfUe, t);

  // Partidas del último año de la presión fiscal, con la UE. «Otros impuestos» es lo que falta hasta el total.
  const partidas = PARTIDAS.map((p) => {
    const es = en(loadSeries(p.id).points, t), u = en(loadEu(p.id), t);
    return { ...p, es, ue: u };
  });
  const principales = partidas.filter((p) => !p.sub);
  const suma = (k: 'es' | 'ue') => principales.reduce((s, p) => s + (p[k] ?? NaN), 0);
  const otros = { id: null as string | null, sub: false, nombre: 'Otros impuestos (especiales, sobre la propiedad, transmisiones y más)', es: r1(ult.v - suma('es')), ue: ue === null ? null : r1(ue - suma('ue')) };

  const esf = readData<any>('impuestos/esfuerzo-fiscal.json');
  const esfSerie = loadSeries('esfuerzo-fiscal').points;
  const esfEs = esf?.paises?.find((p: any) => p.code === 'ES') ?? null;

  const mundo = (k: string) => {
    const r = rankingsMundo().find((x) => x.ind.k === k);
    if (!r) return null;
    const ocde = r.refs.find((x) => x.k === 'OCDE');
    return { anio: String(r.year), espana: r.es.v, media_ocde: ocde?.v ?? null, puesto: r.pos, total: r.total, fuente: r.ind.source, url: r.ind.source_url, nota: r.ind.nota ?? null,
      filas: r.rows.map((x) => ({ name: x.name, v: x.v, es: x.es, year: String(x.year) })) };
  };

  const rec = loadSeries('recaudacion-total').points;
  const informe = ultimoInformeImpuestos();

  return {
    presion: {
      anio: t, espana: ult.v, ue, fuente: 'Eurostat (gov_10a_taxag)', url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10a_taxag/default/table',
      serie: pf, serie_ue: pfUe,
      maximo: Math.max(...pf.map((p) => p.v)) === ult.v,
      desde: pf[0]?.t ?? null,
      clasificacion: clasificacionUe('presion-fiscal', t),
    },
    ocde: mundo('ingresos-por-impuestos'),
    cuna: mundo('cuna-fiscal'),
    esfuerzo: esf && esfEs ? {
      anio: esf.anio, espana: esfEs.esfuerzo, puesto: esfEs.puesto, total: esf.paises.length, pib: esfEs.pib, presion: esfEs.presion, presion_ue: esf.ue?.presion ?? null,
      que_es: esf.que_es, critica: esf.critica, fuentes: esf.fuentes,
      paises: esf.paises as { code: string; name: string; presion: number; pib: number; esfuerzo: number; puesto: number }[],
      serie: esfSerie,
    } : null,
    partidas: { anio: t, filas: [...partidas, otros] },
    recaudacion: rec.length ? { t: rec[rec.length - 1].t, v: rec[rec.length - 1].v } : null,
    informe: informe ? { titulo: informe.titulo, organismo: informe.organismo_nombre, publicado: informe.publicado, entradilla: informe.entradilla, enlace: `/informes/${informe.slug}/`, original: informe.url } : null,
    video: VIDEO_IMPUESTOS,
  };
}
