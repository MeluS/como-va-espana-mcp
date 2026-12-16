// Estado de cada dato: si está al día, si la fuente ya ha publicado algo que la web aún no recoge, si es más
// antiguo de lo habitual o si el control de calidad ha retenido el dato nuevo. Lo usan la página /estado/ y el
// servidor MCP (que avisa en sus respuestas cuando un dato no está al día).
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { instanteCompilacion } from './instante';
import { readData, loadCatalog, loadSeries, type Indicator } from './data';
import { pilotoIntegridad } from '../../../ingest/src/integridad';
import { loadRevisor } from './revisor';
import { loadCalendario } from './calendario';
import { periodOf, diasTrasPeriodo } from './format';

export type EstadoClave = 'al-dia' | 'pendiente' | 'antiguo' | 'retenido';
export type EstadoDato = {
  id: string;
  estado: EstadoClave;
  /** Frase para el lector; vacía cuando está al día. */
  aviso: string;
  ultimo: string;
  plazo: number;
  descargado: string | null;
  intento_incompleto?: true;
  revision?: { fecha: string; aviso: string };
};

type Incidencia = { fecha: string; fichero: string; id: string; nombre: string; ambito: string; motivos: string[]; afectadas: number; series: number; aceptado?: string; hecho?: string };
export type Calidad = {
  actualizado: string;
  ultima_revision: { fecha: string; ficheros: number; ficheros_con_cambios: number; retenidos: number; llamativos: number };
  retenidos_ahora: string[];
  retenidos: Incidencia[];
  llamativos: Incidencia[];
};
export type Pareja = {
  id: string; nombre: string; unidad: string; fuente_web: string; otra_fuente: string; margen: number; tipo: 'abs' | 'rel'; nota: string;
  estado: 'coincide' | 'difiere' | 'sin-comprobar'; detalle?: string; mayor_diferencia?: number; ultimo_periodo?: string; comprobado?: string;
  /** La segunda fuente no respondió: su cifra es la de `comprobado`; la de la web sí es la de hoy (contraste.py). */
  instantanea?: boolean;
  periodos?: { t: string; web: number; otra: number; diferencia: number }[];
};
export type Produccion = { fecha: string; comprobado: string; paginas: number; indicadores: number; mcp: string | null; fallos: string[] };

export const loadCalidad = () => readData<Calidad>('calidad/calidad.json');
export const loadContraste = () => readData<{ actualizado: string; parejas: Pareja[] }>('calidad/contraste.json');
export const loadProduccion = () => readData<Produccion>('calidad/produccion.json');
/** Los ficheros de data/ que no son series (Gobierno, leyes, encuestas…), con la fecha que llevan y su plazo (frescura.py). */
export type FicheroFresco = { que: string; fichero: string; campo: string; fecha: string | null; periodo?: string | null; dias: number | null; plazo: number; al_dia: boolean; detalle?: string };
export const loadFicheros = (): FicheroFresco[] => readData<{ ficheros?: FicheroFresco[] }>('calidad/frescura.json')?.ficheros ?? [];

type Frescura = { plazo: number } & (
  | { estado: 'pendiente'; salida: { periodo: string; fuente: string } }
  | { estado: 'al-dia' | 'atrasado'; salida: null }
);

// Una sola llamada por compilación. Se evalúan los periodos que se van a publicar,
// también cuando llega una actualización entre dos controles nocturnos.
function frescura(ahora: Date): Record<string, Frescura> {
  const series = loadCatalog().map(({ id, frequency, edicion_cohorte }) =>
    [{ id, frequency, edicion_cohorte }, loadSeries(id).points.at(-1)!.t]);
  const publicaciones = loadCalendario()?.publicaciones ?? [];
  const raiz = path.basename(process.cwd()) === 'web' ? '..' : '.';
  return JSON.parse(execFileSync('python3', [path.resolve(raiz, 'ingest/scripts/frescura.py'), '--estado-web'], {
    input: JSON.stringify({ ahora, series, publicaciones }), encoding: 'utf8',
  }));
}

let cache: { instante: number; datos: Map<string, EstadoDato> } | undefined;

/** Estado de todos los indicadores del catálogo, calculado una vez por compilación. */
export function estados(ahora = instanteCompilacion()): Map<string, EstadoDato> {
  if (cache?.instante === ahora.getTime()) return cache.datos;
  const lote = loadRevisor().pendientes.find(p => p.clave === 'series');
  const sinActualizar = new Set(lote?.ids ?? []);
  const retenidos = new Set(loadCalidad()?.retenidos_ahora ?? []);
  const controles = frescura(ahora);
  const revision = readData<{fecha: string; series: Record<string, { t: string; v: number; aviso: string }>}>('estado/revision-fuentes.json');
  const out = new Map<string, EstadoDato>();
  for (const i of loadCatalog()) {
    const s = loadSeries(i.id);
    const ultimo = s.points[s.points.length - 1].t;
    const { plazo, estado, salida } = controles[i.id];
    const base = { id: i.id, ultimo, plazo, descargado: s.updated_at ?? null };
    const piloto = pilotoIntegridad(i.id);
    const antiguo = estado === 'atrasado';
    const retenido = retenidos.has(`${i.id}.json`) || (piloto && retenidos.has(`${i.id}.ccaa.json`));
    if (piloto && (retenido || sinActualizar.has(i.id))) {
      const dias = diasTrasPeriodo(ultimo, ahora);
      const intento = sinActualizar.has(i.id) && lote?.ultimo ? ` Último intento del lote: ${lote.ultimo}.` : '';
      const antiguedad = dias >= 0 ? ` Han pasado ${dias} días completos desde el final de ese periodo.` : '';
      const motivo = retenido ? 'El control de calidad ha retenido la actualización de España y las comunidades.' : 'La actualización de España y las comunidades quedó incompleta.';
      out.set(i.id, { ...base, estado: retenido ? 'retenido' : antiguo ? 'antiguo' : 'pendiente', intento_incompleto: true,
        aviso: `${motivo} El último periodo válido es ${periodOf(i, ultimo)}.${antiguedad}${intento}` });
    } else if (retenido) {
      out.set(i.id, { ...base, estado: 'retenido', aviso: `El control de calidad ha retenido el dato más reciente que ha dado la fuente porque no encajaba con la serie. Se enseña el anterior, de ${periodOf(i, ultimo)}, hasta revisarlo.` });
    } else if (estado === 'pendiente') {
      out.set(i.id, { ...base, estado: 'pendiente', aviso: `La fuente (${salida.fuente}) ha publicado ya el dato de ${periodOf(i, salida.periodo)} y la web todavía enseña el de ${periodOf(i, ultimo)}.` });
    } else if (antiguo) {
      const nota = revision?.series[i.id];
      const motivo = nota && nota.t === ultimo && nota.v === s.points.at(-1)?.v
        ? `Revisión del ${revision!.fecha.split('-').reverse().join('/')}. ${nota.aviso}`
        : 'Puede que la fuente no haya publicado nada más reciente.';
      out.set(i.id, { ...base, estado: 'antiguo', aviso: `El último dato es de ${periodOf(i, ultimo)}. ${motivo}` });
    } else {
      const nota = revision?.series[i.id];
      const comprobada = revision && nota && nota.t === ultimo && nota.v === s.points.at(-1)?.v;
      out.set(i.id, { ...base, estado: 'al-dia', aviso: '',
        ...(comprobada ? { revision: { fecha: revision.fecha, aviso: nota.aviso } } : {}) });
    }
  }
  cache = { instante: ahora.getTime(), datos: out };
  return out;
}

/** Días que pueden pasar tras el final del último periodo antes de que el dato se marque como antiguo y avise. */
export const margenDe = (i: Indicator): number => estados().get(i.id)!.plazo;

export const estadoDe = (i: Indicator | string): EstadoDato | undefined => estados().get(typeof i === 'string' ? i : i.id);

export const ROTULO: Record<EstadoClave, string> = { 'al-dia': 'Al día', pendiente: 'Pendiente de recoger', antiguo: 'Dato antiguo', retenido: 'Retenido' };
