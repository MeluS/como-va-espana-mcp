// Ficha técnica de cada indicador, sacada sola de los datos (catálogo, definición de descarga, calendario, estado y
// páginas de la web): de dónde sale y con qué código, cómo se trata, cada cuánto se publica y cuándo se recoge, su
// último dato, hasta qué territorio llega y dónde sale en la web y en el MCP. La usan /glosario/, su JSON y el MCP.
// Nada se escribe a mano: un indicador nuevo del catálogo sale aquí sin tocar este fichero.
import { INDICATORS } from '../../../ingest/src/indicators';
import type { Fetch, RegionFetch } from '../../../ingest/src/types';
import { loadCatalog, loadSeries, type Indicator } from './data';
import { SECTIONS } from './sections';
import { SECTION_PAGES } from './section-pages';
import { loadCalendario, type Publicacion } from './calendario';
import { estadoDe, margenDe, ROTULO, type EstadoClave } from './estado';
import { medidaDe, refsDe, type SeriesRef } from './serie-origen';
import { capas } from './mapa';
import { RANKINGS, rankingHref } from './clasificaciones';
import { RUPTURAS } from './rupturas';
import { periodOf, fmtValue } from './format';

export type Nivel = 'ccaa' | 'prov' | 'muni';
export type Enlace = { texto: string; href: string };
export type Codigo = { ambito: string; org: string; code: string; role?: string; url?: string };

export type FichaTecnica = {
  id: string;
  nombre: string;
  seccion: { slug: string; nombre: string };
  descripcion: string;
  unidad: string;
  decimales: number;
  frecuencia: string;
  fuente: string;
  fuente_url: string;
  organismos: string[];
  codigos: Codigo[];
  tratamiento: string[];
  ultimo: { periodo: string; periodo_texto: string; v: number; valor: string; desde: string; datos: number };
  publicacion: { frecuencia: string; proxima: { fecha: string; hora: string; periodo: string | null; nombre: string; url: string; al_momento: boolean } | null };
  recogida: string;
  aviso_dias: number;
  estado: { clave: EstadoClave; rotulo: string; aviso: string } | null;
  territorios: { espana: true; ccaa: boolean; prov: boolean; muni: boolean; ue: boolean; paises: boolean };
  llega_a: string;
  licencia: string | null;
  web: Enlace[];
  mcp: string[];
};

const FRECUENCIA: Record<string, string> = { diaria: 'Diaria', semanal: 'Semanal', mensual: 'Mensual', trimestral: 'Trimestral', semestral: 'Semestral', anual: 'Anual', censal: 'Con cada censo' };
const AMBITO: Record<Nivel, string> = { ccaa: 'Comunidades', prov: 'Provincias', muni: 'Municipios' };
const defs = new Map(INDICATORS.map((d) => [d.id, d]));

/** Cómo se dice el cambio de escala que hace la web: × 100 es pasar a porcentaje, × 0,001 pasar a miles... */
function escala(s?: number): string {
  if (!s || s === 1) return '';
  const T: Record<string, string> = { '100': 'en porcentaje', '1000': 'por cada mil', '10000': 'por cada 10.000', '100000': 'por cada 100.000', '1000000': 'por cada millón', '0.1': 'en decenas', '0.01': 'en centenas', '0.001': 'en miles', '0.000001': 'en millones', '1e-6': 'en millones', '1e-9': 'en miles de millones', '1e-7': 'en decenas de millones' };
  return ` y se expresa ${T[String(s)] ?? `multiplicado por ${String(s).replace('.', ',')}`}`;
}

/** Qué se hace con lo que da la fuente, en frases cortas y sin nombres de programas. */
function pasos(f: Fetch | RegionFetch, fuera = true): string[] {
  switch (f.kind) {
    case 'ratio': return [`Se calcula dividiendo ${nombreSerie(f.a)} entre ${nombreSerie(f.b)}${escala(f.scale)}.`];
    case 'diff': return [`Se calcula restando ${nombreSerie(f.b)} a ${nombreSerie(f.a)}${escala(f.scale)}.`];
    case 'producto': return [`Se calcula multiplicando ${nombreSerie(f.a)} por ${nombreSerie(f.b)}${escala(f.scale)}.`];
    case 'suma': return [`Se calcula sumando ${f.of.map(nombreSerie).join(', ').replace(/, ([^,]*)$/, ' y $1')}.`];
    case 'rolling': return [`Cada dato es la suma de los últimos ${f.n} periodos de ${nombreSerie(f.of)}${escala(f.scale)}, para quitar los altibajos de cada periodo.`];
    case 'con-historia': return [...pasos(f.of, fuera), 'Los años anteriores a la serie actual salen de la serie histórica de la misma fuente, enlazada.'];
    case 'con-adelanto': return [...pasos(f.of, fuera), `El último periodo se toma directamente de ${f.organismo ?? 'la fuente original'}, que lo publica antes que el organismo que recoge la serie larga.`];
    case 'y-despues': return [`La serie larga es ${nombreSerie(f.of)} y los periodos que aún no tiene se toman de ${nombreSerie(f.then)}, la fuente original, que los publica antes.`];
    case 'static': return ['La prepara un programa propio que lee la publicación oficial (tabla, hoja de cálculo o PDF) que se indica en «De dónde sale».'];
    default: return fuera ? [`Se toma tal como la publica la fuente${escala((f as { scale?: number }).scale)}, sin más cálculos.`] : [];
  }
}

/** Nombre corto de una serie dentro de un cálculo: su código o lo que se hace con ella. */
function nombreSerie(f: Fetch): string {
  switch (f.kind) {
    case 'ine-serie': return `la serie ${f.code} del INE`;
    case 'ine-tpx': return `la tabla ${f.table} del INE`;
    case 'eurostat': return `la serie ${f.dataset} de Eurostat`;
    case 'bde': return `la serie ${f.code} del Banco de España`;
    case 'ecb': return `la serie ${f.key} del BCE`;
    case 'rolling': return `la suma de ${f.n} periodos de ${nombreSerie(f.of)}`;
    case 'suma': return `la suma de ${f.of.length} series`;
    case 'ratio': return `el cociente de ${nombreSerie(f.a)} entre ${nombreSerie(f.b)}`;
    case 'con-historia': case 'con-adelanto': return nombreSerie(f.of);
    case 'y-despues': return nombreSerie(f.then);
    case 'static': return 'un dato que lee un programa propio de la publicación oficial';
    case 'ss-afiliacion-media': case 'ss-nacional': return 'la afiliación de la Seguridad Social';
    case 'ss-px': return 'una serie del banco de datos de la Seguridad Social';
    case 'aeat': return 'la recaudación de la Agencia Tributaria';
    case 'oecd-infra': return 'la serie de inversión en infraestructuras de la OCDE';
    case 'oecd': return 'una serie de la base de datos de la OCDE';
    default: return `una serie de ${f.kind.split('-')[0].toUpperCase()}`;
  }
}

let cacheProximas: Map<string, Publicacion> | null = null;
function proximas(ahora = new Date()): Map<string, Publicacion> {
  if (cacheProximas) return cacheProximas;
  const out = new Map<string, Publicacion>();
  const ya = ahora.getTime();
  for (const p of [...(loadCalendario()?.publicaciones ?? [])].sort((a, b) => a.inicio.localeCompare(b.inicio))) {
    if (new Date(p.inicio).getTime() < ya) continue;
    for (const id of p.ids) if (!out.has(id)) out.set(id, p);
  }
  cacheProximas = out;
  return out;
}

let cacheGrupos: Map<string, string> | null = null;
function grupoDe(id: string): string | undefined {
  if (!cacheGrupos) {
    cacheGrupos = new Map();
    for (const sp of Object.values(SECTION_PAGES)) for (const g of sp.groups ?? []) for (const x of g.ids) if (!cacheGrupos.has(x)) cacheGrupos.set(x, g.title);
  }
  return cacheGrupos.get(id);
}

let cacheMapa: Map<string, Nivel[]> | null = null;
const nivelesMapa = (id: string) => (cacheMapa ??= new Map(capas().map(({ i, niveles }) => [i.id, niveles as Nivel[]]))).get(id) ?? [];

const y = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} y ${xs[xs.length - 1]}` : xs[0] ?? '');

export function llegaA(i: Pick<Indicator, 'has_ccaa' | 'has_prov' | 'has_muni'>): string {
  return i.has_muni ? 'Municipio' : i.has_prov ? 'Provincia' : i.has_ccaa ? 'Comunidad' : 'España';
}

export function fichaTecnica(i: Indicator): FichaTecnica {
  const s = loadSeries(i.id);
  const pts = s.points;
  const ult = pts[pts.length - 1];
  const sec = SECTIONS.find((x) => x.slug === i.section);
  const def = defs.get(i.id);
  const dec = i.decimals ?? 1;

  const codigos: Codigo[] = [
    ...refsDe(i).map((r: SeriesRef) => ({ ambito: 'España', ...r })),
    ...(['ccaa', 'prov', 'muni'] as Nivel[]).flatMap((l) => refsDe(i, l).filter((r) => (i.series_regions as Record<string, unknown> | undefined)?.[l]).map((r) => ({ ambito: AMBITO[l], ...r }))),
    ...((i.series_eu ?? []) as SeriesRef[]).map((r) => ({ ambito: 'Unión Europea', ...r })),
  ];

  const tratamiento = def ? pasos(def.fetch) : [];
  const m = medidaDe(i, s);
  if (m.ajuste_estacional) tratamiento.push(`${m.ajuste_estacional}.`);
  if (m.precios) tratamiento.push(`${m.precios}.`);
  if (m.base) tratamiento.push(`Índice con base ${m.base}.`);
  tratamiento.push(`Se enseña en ${i.unit} con ${dec} decimal${dec === 1 ? '' : 'es'}.`);
  if (i.status_from) tratamiento.push(`Cada dato lleva la marca de provisional, avance o definitivo que pone ${({ INE: 'el INE', BCE: 'el BCE' } as Record<string, string>)[i.status_from] ?? i.status_from}.`);
  const r = RUPTURAS[i.id];
  if (r) tratamiento.push(`Ruptura de serie en ${r.when.charAt(0).toLowerCase()}${r.when.slice(1)}: ${r.text}`);

  const p = proximas().get(i.id);
  const al_momento = !!p && p.auto && !p.prevista;
  const recogida = al_momento
    ? 'El día que la fuente lo publica se recoge en ese momento, con reintentos durante el día; además se repasa cada noche.'
    : 'Se comprueba cada noche si la fuente ha publicado un periodo nuevo y se recoge al momento si lo hay; si una descarga falla, se reintenta durante el día.';

  const est = estadoDe(i);
  const mapa = nivelesMapa(i.id);
  const web: Enlace[] = [{ texto: 'Ficha del indicador, con gráfica, descarga y cita', href: `/indicador/${i.id}/` }];
  if (sec) {
    const g = grupoDe(i.id);
    web.push({ texto: `Página «${sec.name}»${g ? `, apartado «${g}»` : ''}`, href: `/${sec.slug}/` });
  }
  if (mapa.length) web.push({ texto: `Mapa interactivo por ${y(mapa.map((l) => AMBITO[l].toLowerCase()))}`, href: `/mapa/?d=${i.id}&n=${mapa[mapa.length - 1]}` });
  if (i.has_ccaa || i.has_prov || i.has_muni) web.push({ texto: `Fichas de cada ${i.has_muni ? 'municipio, provincia y comunidad' : i.has_prov ? 'provincia y comunidad' : 'comunidad'}`, href: '/territorios/' });
  for (const rk of RANKINGS.filter((x) => x.m.id === i.id)) web.push({ texto: rk.h1, href: rankingHref(rk) });
  if (i.has_eu) web.push({ texto: 'Comparación con la UE', href: `/indicador/${i.id}/#${i.has_paises ? 'paises' : 'evolucion'}` });
  web.push({ texto: 'Datos abiertos en CSV y JSON', href: `/datos/${i.id}.csv` });
  if (p) web.push({ texto: 'Calendario de publicaciones', href: '/calendario/' });

  const mcp = ['buscar_indicadores', 'consultar_indicador'];
  if (i.has_ccaa || i.has_prov || i.has_muni) mcp.push('consultar_territorio', 'comparar_territorios');
  if (p) mcp.push('proximas_publicaciones', 'ultimos_datos');

  const organismos = [...new Set(codigos.filter((c) => c.ambito === 'España').map((c) => c.org.split(',')[0].trim()))];

  return {
    id: i.id,
    nombre: i.name,
    seccion: { slug: i.section, nombre: sec?.name ?? i.section },
    descripcion: i.description ?? '',
    unidad: i.unit,
    decimales: dec,
    frecuencia: FRECUENCIA[i.frequency ?? 'anual'] ?? i.frequency ?? 'Anual',
    fuente: i.source,
    fuente_url: i.source_url ?? '',
    organismos,
    codigos,
    tratamiento,
    ultimo: { periodo: ult.t, periodo_texto: periodOf(i, ult.t), v: ult.v, valor: fmtValue(ult.v, i.unit, dec, false), desde: periodOf(i, pts[0].t), datos: pts.length },
    publicacion: {
      frecuencia: FRECUENCIA[i.frequency ?? 'anual'] ?? 'Anual',
      proxima: p ? { fecha: p.fecha, hora: p.hora, periodo: p.periodo_texto, nombre: p.nombre, url: p.url, al_momento } : null,
    },
    recogida,
    aviso_dias: margenDe(i),
    estado: est ? { clave: est.estado, rotulo: ROTULO[est.estado], aviso: est.aviso } : null,
    territorios: { espana: true, ccaa: !!i.has_ccaa, prov: !!i.has_prov, muni: !!i.has_muni, ue: !!i.has_eu, paises: !!i.has_paises },
    llega_a: llegaA(i),
    licencia: (i as { licencia_fuente?: { nombre: string } }).licencia_fuente?.nombre ?? null,
    web,
    mcp,
  };
}

let cacheTodas: FichaTecnica[] | null = null;
/** Todas las fichas técnicas, por nombre. Se calculan una vez por compilación. */
export function fichasTecnicas(): FichaTecnica[] {
  return (cacheTodas ??= loadCatalog().map(fichaTecnica).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')));
}
