// Revisor de datos (ingest/scripts/reintentos.py): lo que no se ha podido traer de su fuente y se está reintentando.
// Lo leen la página /estado/ (para que se vea qué falla y desde cuándo) y /estado/revisor.json, del que el reloj del
// Worker (worker/revisor.js) saca si toca lanzar el revisor.
import { readData, loadSeries } from './data';
import { loadCalendario, loadRecogidas } from './calendario';

export type Pendiente = {
  clave: string;
  tipo: 'paso' | 'periodicos';
  nombre: string;
  desde: string;
  intentos: number;
  ultimo?: string;
  proximo?: string;
  ids?: string[];
  aviso?: boolean;
  parado?: boolean;
};
type Estado = { actualizado?: string; pendientes?: Record<string, Omit<Pendiente, 'clave'>>; territorio?: { ids: string[]; desde: string } };

/** «2026-12-05T04:30Z» (formato del revisor) a ISO normal. */
const iso = (t?: string) => (t ? t.replace(/Z$/, ':00Z') : undefined);

export function loadRevisor() {
  const e = readData<Estado>('estado/reintentos.json') ?? {};
  const pendientes: Pendiente[] = Object.entries(e.pendientes ?? {}).map(([clave, p]) => ({
    clave, ...p, tipo: p.tipo ?? (clave.startsWith('periodicos:') ? 'periodicos' : 'paso'), nombre: p.nombre ?? clave,
    // Formato anterior (sin `desde` ni `proximo`): falla desde su último intento y toca ya.
    desde: iso(p.desde ?? p.ultimo)!, ultimo: iso(p.ultimo), proximo: iso(p.proximo ?? p.ultimo), intentos: p.intentos ?? 0,
  })).filter((p) => p.desde);
  return { actualizado: iso(e.actualizado) ?? null, pendientes, territorio: e.territorio ? { ...e.territorio, desde: iso(e.territorio.desde)! } : null };
}

/** Publicaciones del calendario que se recogen al momento y cuyo periodo aún no está en la serie (de dos días atrás a cuatro adelante). */
export function calendarioPorRecoger(ahora = Date.now()) {
  const hechas = new Set(loadRecogidas().map((r) => r.uid));
  const dia = 24 * 3600_000;
  return (loadCalendario()?.publicaciones ?? [])
    .filter((p) => p.auto && !p.prevista && !hechas.has(p.uid) && Date.parse(p.inicio) > ahora - 2 * dia && Date.parse(p.inicio) < ahora + 4 * dia)
    .filter((p) => {
      return !p.periodo || !p.ids.every(id => {
        const serie = loadSeries(id);
        const t = p.periodo!;
        const definitivo = ['ipc-general', 'ipca-general'].includes(p.ids[0]) && !/avance/i.test(p.titulo);
        return serie?.points.some(x => x.t === t) && (!definitivo || (serie.estado?.[t] ?? 'definitivo') === 'definitivo');
      });
    })
    .map((p) => ({ uid: p.uid, nombre: p.nombre, fuente: p.fuente, inicio: p.inicio }));
}
