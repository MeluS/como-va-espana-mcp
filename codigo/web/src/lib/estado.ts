// Estado de cada dato: si está al día, si la fuente ya ha publicado algo que la web aún no recoge, si es más
// antiguo de lo habitual o si el control de calidad ha retenido el dato nuevo. Lo usan la página /estado/ y el
// servidor MCP (que avisa en sus respuestas cuando un dato no está al día).
import { readData, loadCatalog, loadSeries, type Indicator } from './data';
import plazosFuentes from '../../../ingest/src/plazos-fuentes.json' with { type: 'json' };
import { pilotoIntegridad, retrasoEntrega } from '../../../ingest/src/integridad';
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

// Días que pueden pasar desde que acaba el periodo del último dato sin que sea raro. Son márgenes amplios: una
// estadística anual europea tarda a menudo dos años. Sirven para detectar una serie abandonada, no un retraso de días.
// Para el Censo de Viviendas 2021, comprobar la nueva edición tras diciembre de 2027.
export const MARGEN: Record<string, number> = { diaria: 10, semanal: 21, mensual: 150, trimestral: 240, semestral: 450, anual: 1000, censal: 2191 };
// Series que por su naturaleza cambian muy de tarde en tarde.
export const MARGEN_PROPIO: Record<string, number> = { ...plazosFuentes, 'salario-minimo': 450, presos: 855, 'presos-100mil': 855, 'gasolina-95-estaciones': 1, 'gasoleo-a-estaciones': 1 };

const forma = (t: string) => t.replace(/\d/g, '9');

let cache: Map<string, EstadoDato> | null = null;

/** Estado de todos los indicadores del catálogo, calculado una vez por compilación. */
export function estados(ahora = new Date()): Map<string, EstadoDato> {
  if (cache) return cache;
  const lote = loadRevisor().pendientes.find(p => p.clave === 'series');
  const sinActualizar = new Set(lote?.ids ?? []);
  const retenidos = new Set(loadCalidad()?.retenidos_ahora ?? []);
  // Publicaciones del calendario oficial que ya han salido (con día y medio de margen para recogerlas).
  const limite = ahora.getTime() - 36 * 3600 * 1000;
  const salidas = new Map<string, { periodo: string; fecha: string; fuente: string }>();
  for (const p of loadCalendario()?.publicaciones ?? []) {
    if (!p.periodo || p.prevista || new Date(p.inicio).getTime() > limite) continue;
    for (const id of p.ids) {
      const previa = salidas.get(id);
      if (!previa || p.periodo > previa.periodo) salidas.set(id, { periodo: p.periodo, fecha: p.fecha, fuente: p.fuente });
    }
  }
  const revision = readData<{fecha: string; series: Record<string, { t: string; v: number; aviso: string }>}>('estado/revision-fuentes.json');
  const out = new Map<string, EstadoDato>();
  for (const i of loadCatalog()) {
    const s = loadSeries(i.id);
    const ultimo = s.points[s.points.length - 1].t;
    const base = { id: i.id, ultimo, descargado: s.updated_at ?? null };
    const salida = salidas.get(i.id);
    const edicion = i.edicion_cohorte?.periodo === ultimo ? i.edicion_cohorte : undefined;
    const dias = diasTrasPeriodo(edicion?.publicada ?? ultimo, ahora);
    const margen = edicion ? 400 : MARGEN_PROPIO[i.id] ?? MARGEN[i.frequency ?? 'anual'] ?? MARGEN.anual;
    const piloto = pilotoIntegridad(i.id);
    const transcurridos = Object.hasOwn(plazosFuentes, i.id) ? dias + 1 : dias;
    const antiguo = retrasoEntrega(i.id, dias) ?? (transcurridos > margen);
    const retenido = retenidos.has(`${i.id}.json`) || (piloto && retenidos.has(`${i.id}.ccaa.json`));
    if (piloto && (retenido || sinActualizar.has(i.id))) {
      const intento = sinActualizar.has(i.id) && lote?.ultimo ? ` Último intento del lote: ${lote.ultimo}.` : '';
      const antiguedad = dias >= 0 ? ` Han pasado ${dias} días completos desde el final de ese periodo.` : '';
      const motivo = retenido ? 'El control de calidad ha retenido la actualización de España y las comunidades.' : 'La actualización de España y las comunidades quedó incompleta.';
      out.set(i.id, { ...base, estado: retenido ? 'retenido' : antiguo ? 'antiguo' : 'pendiente', intento_incompleto: true,
        aviso: `${motivo} El último periodo válido es ${periodOf(i, ultimo)}.${antiguedad}${intento}` });
    } else if (retenido) {
      out.set(i.id, { ...base, estado: 'retenido', aviso: `El control de calidad ha retenido el dato más reciente que ha dado la fuente porque no encajaba con la serie. Se enseña el anterior, de ${periodOf(i, ultimo)}, hasta revisarlo.` });
    } else if (salida && forma(salida.periodo) === forma(ultimo) && salida.periodo > ultimo) {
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
  cache = out;
  return out;
}

/** Días que pueden pasar tras el final del último periodo antes de que el dato se marque como antiguo y avise. */
export const margenDe = (i: Indicator): number => MARGEN_PROPIO[i.id] ?? MARGEN[i.frequency ?? 'anual'] ?? MARGEN.anual;

export const estadoDe = (i: Indicator | string): EstadoDato | undefined => estados().get(typeof i === 'string' ? i : i.id);

export const ROTULO: Record<EstadoClave, string> = { 'al-dia': 'Al día', pendiente: 'Pendiente de recoger', antiguo: 'Dato antiguo', retenido: 'Retenido' };
