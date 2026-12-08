import cohortes from '../../../ingest/cohortes-ue.json' with { type: 'json' };
import type { Indicator, Region } from './data';
import type { Point } from './format';

const miembros = new Set(cohortes.paises.map(([, iso]) => iso));
const euro21 = new Set(cohortes.zonaEuroDesde2026);

/** Para un periodo pedido se devuelve exclusivamente ese corte. Para la ficha se prefiere
 * una UE completa entre los cortes recientes. En el IPC se busca el último completo de toda la serie. */
export function clasificarPaises(i: Pick<Indicator, 'id' | 'better'>, regiones: Region[], periodo?: string) {
  const validos = regiones.filter(r => miembros.has(r.code));
  const cortes = new Map<string, Set<string>>();
  for (const r of validos) {
    for (const p of periodo || i.id === 'ipc-general' ? r.points : r.points.slice(-4)) {
      if (periodo && p.t !== periodo) continue;
      const codes = cortes.get(p.t) ?? new Set<string>();
      codes.add(r.code);
      cortes.set(p.t, codes);
    }
  }
  const fechas = [...cortes.keys()].sort().reverse();
  const mayor = Math.max(...[...cortes.values()].map(c => c.size));
  const t = periodo ?? fechas.find(t => cortes.get(t)!.size === miembros.size)
    ?? fechas.find(t => cortes.get(t)!.size === mayor && cortes.get(t)!.has('ES')) ?? fechas[0];
  const codigos = cortes.get(t);
  if (!codigos?.size) return null;
  const rows: (Point & { name: string; code: string; es: boolean })[] = [];
  for (const r of validos) {
    const p = r.points.find(p => p.t === t);
    if (p) rows.push({ ...p, name: r.name, code: r.code, es: r.code === 'ES' });
  }
  rows.sort((a,b) => b.v - a.v || a.code.localeCompare(b.code));
  const es = rows.find(r => r.es);
  const pos = es ? 1 + rows.filter(r => r.v > es.v).length : null;
  const fromBest = !es || !i.better || i.better === 'neutral' ? null :
    i.better === 'up' ? pos : 1 + rows.filter(r => r.v < es.v).length;
  const empates = es ? rows.filter(r => !r.es && r.v === es.v).map(r => r.name) : [];
  const completa = codigos.size === miembros.size;
  const zona = t >= '2026-01' && codigos.size === euro21.size && [...codigos].every(c => euro21.has(c));
  const cohorte = completa ? 'UE27' : zona ? 'zona euro (EA21)' : 'países de la UE con dato';
  const estimados = rows.filter(r => r.s === 'estimado').length;
  // Un boletín de avance puede contener países sin marca e. Solo citar la edición identificada.
  const boletinAvance = i.id === 'ipc-general' && zona && t === '2026-11'
    ? 'https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-01122026-ap' : undefined;
  return { rows, t, pos, total: rows.length, fromBest, empates, completa, cohorte, estimados, boletinAvance };
}
