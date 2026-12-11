// Lo nuevo de la web (11-12-2026): lo que ha llegado en los últimos días, recogido a la hora de su
// publicación o con la descarga de la noche, con la misma lista que reparten los avisos (`loadAvisos`: publicaciones del
// calendario y datos sueltos con prueba de su llegada, sin series diarias ni semanales ni datos `sin_difusion`).
// Lo usan la banda de la portada, la etiqueta «Nuevo» de la lista de últimos datos, la ficha y el MCP; la regla de cuánto
// dura (24 horas) y qué enseña la banda sin nada reciente está en datos-hoy.ts, que también corre en el navegador.
import { loadAvisos, type Novedad } from './avisos';
import { VENTANA_ULTIMO_DIA_MS } from './datos-hoy';

let cache: Novedad[] | null = null;

/** Lo llegado en los tres últimos días, lo más reciente primero, sin las publicaciones que solo confirman una cifra. */
export function loadNovedadesWeb(): Novedad[] {
  if (cache) return cache;
  const desde = Date.now() - VENTANA_ULTIMO_DIA_MS;
  cache = loadAvisos(Math.ceil(VENTANA_ULTIMO_DIA_MS / 86400e3))
    .filter((n) => !n.sin_cambios && Date.parse(n.recogida) >= desde)
    .sort((a, b) => b.recogida.localeCompare(a.recogida));
  return cache;
}

/** Cuándo llegó a la web el dato `id` de ese periodo, si es de los tres últimos días. */
export function llegadaDe(id: string, periodo: string): string | null {
  return loadNovedadesWeb().find((n) => n.indicador === id && n.periodo === periodo)?.recogida ?? null;
}

export type GrupoNovedad = {
  /** Lo que se publicó: el nombre de la publicación del calendario o, para lo de la noche, el organismo. */
  nombre: string;
  llego: string;
  periodo: string;
  /** Sus datos, el principal primero. */
  novedades: Novedad[];
};

/**
 * Las novedades agrupadas como las enseña la banda: una publicación con sus datos, o lo que trajo de un mismo periodo
 * la misma descarga (las cifras de criminalidad de Interior del trimestre van juntas).
 */
export function gruposNovedad(novedades: readonly Novedad[] = loadNovedadesWeb()): GrupoNovedad[] {
  const grupos = new Map<string, GrupoNovedad>();
  const nombre = (n: Novedad) => n.nombre.replace(/ \(.*\)$/, '');
  // Primero las publicaciones del calendario; luego cada dato suelto va con la publicación que llegó a la vez con su
  // mismo periodo (los datos secundarios de esa publicación) o con los de su mismo organismo de esa descarga.
  for (const n of novedades) {
    if (n.uid.startsWith('dato:')) continue;
    const clave = `${n.recogida}|${n.periodo}`;
    const g = grupos.get(clave);
    if (g) g.novedades.push(n);
    else grupos.set(clave, { nombre: nombre(n), llego: n.recogida, periodo: n.periodo, novedades: [n] });
  }
  for (const n of novedades) {
    if (!n.uid.startsWith('dato:')) continue;
    const g = grupos.get(`${n.recogida}|${n.periodo}`) ?? grupos.get(`${n.recogida}|${n.periodo}|${n.fuente}`);
    if (g) g.novedades.push(n);
    else grupos.set(`${n.recogida}|${n.periodo}|${n.fuente}`, { nombre: n.fuente, llego: n.recogida, periodo: n.periodo, novedades: [n] });
  }
  return [...grupos.values()].sort((a, b) => b.llego.localeCompare(a.llego));
}
