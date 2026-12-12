// Datos de la comparativa entre presidentes: cada indicador del balance que comparten al menos dos mandatos,
// con su recorrido contado desde la toma de posesión. No calcula nada nuevo: usa las series y las cifras de cada balance.
import { dirce, desdeMetodoAEAT, esComercioAEAT } from './rupturas';
import { loadCatalog } from './data';
import { fmtNumber, tNum, signOf } from './format';
import { loadBalance, balancePresidents, indicatorOf, balValue, balChange, periodosBalance, balancePoints, rolling, shortName, yearsIn } from './balance';
import { CONTEXTO, TABLA_MANDATOS } from './balance-contexto';
import type { CmpInd, CmpPres, CmpSerie } from './compare-chart';

const MAX_PTS = 48;
const round = (v: number) => Number(v.toPrecision(6));
// Igual que en el cálculo del balance (ingest/scripts/balance.py): las series que ya vienen sumadas en doce meses
// y las que se mueven a escalones se toman tal cual, sin otra media.
const TAL_CUAL = new Set(['pib-euros', 'matriculaciones-turismos', 'matriculaciones-electrificados', 'salario-minimo', 'tipo-bce']);
const talCual = (id: string) => TAL_CUAL.has(id) || id.startsWith('recaudacion-');
const diffUnit = (u: string) => (u.startsWith('%') ? 'puntos' : u === 'puntos básicos' || u === 'puntos' ? u : '');

let cache: { pres: CmpPres[]; inds: CmpInd[] } | null = null;
export function compareData(): { pres: CmpPres[]; inds: CmpInd[] } {
  if (cache) return cache;
  // Del más antiguo al más reciente.
  const list = balancePresidents().slice().reverse();
  const pres: CmpPres[] = list.map((p) => ({ key: p.key, label: shortName(p.key), years: `${p.start.slice(0, 4)} – ${p.end ? p.end.slice(0, 4) : 'hoy'} · ${fmtNumber(yearsIn(p), 1)} años`, ctx: CONTEXTO[p.key]?.ctx ?? '', t0: Number(tNum(p.start).toFixed(3)) }));
  const areaName = new Map<string, string>();
  const areaOrder: string[] = [];
  for (const p of list.slice().reverse()) for (const a of loadBalance(p.key)?.areas ?? []) if (!areaName.has(a.id)) { areaName.set(a.id, a.name); areaOrder.push(a.id); }
  const inds: (CmpInd & { area: string })[] = [];
  for (const cat of loadCatalog()) {
    const i = indicatorOf(cat.id);
    if (!i) continue;
    const rows = list.map((p) => ({ p, r: loadBalance(p.key)?.rows.find((x) => x.id === i.id) })).filter((x) => !!x.r);
    if (rows.length < 2) continue;
    const kind = rows[rows.length - 1].r!.kind;
    const base = balancePoints(i);
    const roll = kind === 'nivel' && i.frequency !== 'anual' && !talCual(i.id);
    const pts = roll ? rolling(base, i.id) : base;
    const s: CmpSerie[] = [];
    for (const { p, r } of rows) {
      if (!r || r.kind !== kind) continue;
      const a = tNum(kind === 'tasa' ? r.desde ?? r.t0 : r.t0);
      const b = tNum(r.t1);
      const start = tNum(p.start);
      let inside = pts.filter((q) => { const x = tNum(q.t); return x >= a - 1e-6 && x <= b + 1e-6; });
      if (inside.length < 3) continue;
      const stride = Math.ceil(inside.length / MAX_PTS);
      if (stride > 1) inside = inside.filter((_, k) => k === 0 || (inside.length - 1 - k) % stride === 0);
      const ch = balChange(r, i);
      const v = inside.map((q) => round(q.v));
      // Los dos extremos son los del balance, para que la gráfica y la lista digan lo mismo.
      if (kind === 'nivel') { v[0] = round(r.v0!); v[v.length - 1] = round(r.v1!); }
      const fechaCorte = i.id === dirce.indicador ? dirce.periodo : esComercioAEAT(i.id) ? desdeMetodoAEAT : null;
      const corte = fechaCorte ? inside.findIndex(q => q.t >= fechaCorte) : -1;
      s.push({
        ...(r.metodologia?.rupturas?.length || (i.id === dirce.indicador && r.break) ? { ruptura: true } : {}),
        ...(corte > 0 ? { corte } : {}),
        p: p.key, periodos: periodosBalance(r, i),
        x: inside.map((q, k) => Number((k === 0 && kind === 'nivel' ? 0 : Math.max(0, tNum(q.t) - start)).toFixed(2))),
        v,
        a: kind === 'nivel' ? balValue(r.v0!, i) : balValue(r.avg!, i),
        b: kind === 'nivel' ? balValue(r.v1!, i) : `${balValue(r.avg!, i)} de media en el mandato`,
        ch: ch.main, sub: ch.sub,
      });
    }
    if (s.length < 2) continue;
    const area = loadBalance(rows[rows.length - 1].p.key)?.rows.find((x) => x.id === i.id)?.area ?? '';
    const comparable = !rows.some(({r}) => r?.break && r.d == null);
    inds.push({ id: i.id, n: i.name, ar: areaName.get(area) ?? '', area, u: i.unit, d: i.decimals ?? 1, pp: !!diffUnit(i.unit) && comparable, du: diffUnit(i.unit), ix: comparable && s.every((x) => x.v[0] > 0 && Math.max(...x.v) / x.v[0] < 20), k: kind, src: i.source, roll, s });
  }
  inds.sort((x, y) => areaOrder.indexOf(x.area) - areaOrder.indexOf(y.area));
  cache = { pres, inds: inds.map(({ area: _area, ...rest }) => rest) };
  return cache;
}

/** Una casilla de la tabla de mandatos, con las mismas reglas que en el balance de cada presidente. */
export function mandateCell(key: string, row: (typeof TABLA_MANDATOS)[number]): string {
  const i = indicatorOf(row.id);
  const r = loadBalance(key)?.rows.find((x) => x.id === row.id);
  if (!i || !r) return 'Sin serie comparable';
  if (row.how === 'media') return r.kind === 'tasa' ? `${balValue(r.avg!, i)} al año` : 'Sin serie comparable';
  if (r.kind !== 'nivel') return 'Sin serie comparable';
  if (row.how === 'ab') return `${balValue(r.v0!, i).replace(/ (%|€)$/, '')} → ${balValue(r.v1!, i)}`;
  if (row.how === 'real') return typeof r.real_pct === 'number' ? `${signOf(r.real_pct, 1)}${fmtNumber(Math.abs(r.real_pct), 1)} %` : 'Sin serie comparable';
  return balChange(r, i).main;
}
