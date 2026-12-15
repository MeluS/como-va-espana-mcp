import { esComercioAEAT, notaMetodoAEAT } from './rupturas';
// Comparativa entre presidentes: dibuja el mismo indicador para varios mandatos contados desde su primer día.
// No toca ficheros, así que sirve igual al generar la página que en el navegador al cambiar de indicador.
import { niceTicks } from './chart';
import { fmtNumber, signOf } from './format';
import { numeroL, type IdiomaCifra } from './cifras-lengua';

/** Un mandato en un indicador: años en el cargo (x), valor (v) y las cifras de su balance ya escritas (a: inicio, o la media si es una tasa; b: final). */
export type CmpSerie = { ruptura?: boolean; corte?: number; periodos: ReturnType<typeof import('./balance').periodosBalance>; p: string; x: number[]; v: number[]; a: string; b: string; ch: string; sub: string };
export type CmpInd = { id: string; n: string; ar: string; u: string; d: number; pp: boolean; du: string; ix: boolean; k: 'nivel' | 'tasa'; src: string; roll: boolean; s: CmpSerie[] };
export type CmpPres = { key: string; label: string; years: string; ctx: string; t0: number };
/** Dónde cae cada cosa en la gráfica ya dibujada, para leer un punto al pasar el ratón. */
export type CmpGeo = { left: number; right: number; top: number; bottom: number; xMax: number; lo: number; hi: number; width: number };
export type CmpMode = 'cambio' | 'valor';
/**
 * Los textos de la comparativa en inglés, catalán, gallego o euskera (sin ellos, castellano tal cual).
 * Solo datos, para que viajen al navegador en un atributo. {a}, {n}, {s}, {t} y {k} se rellenan.
 */
export type CmpTx = {
  l: IdiomaCifra; inicio: string; ano: string; anos: string; deMedia: string; elige: string; sinSerie: string; sinSerieCorta: string; leToco: string; aSr: string;
  aria: string; capValor: string; capValorU: string; capPp: string; capPb: string; capIx: string; media12: string; fuente: string; ruptura: string; colores: string; aeat: string;
  puntos: string; pb: string; balance: string; indicador: string; soloValor: string; alLlegar: string; aLos: string; yaNo: string;
};
/** En la lengua de la página, la cifra del balance ya está escrita como la línea («−6.0 points», «+20.4%»): `chOk` lo dice. */
export type CmpSerieL = CmpSerie & { chOk?: boolean };

// Un color y un trazo por presidente. No son los colores de ningún partido: solo sirven para distinguir las líneas.
export const CMP_STYLE: Record<string, { c: string; dash: string }> = {
  aznar: { c: 'var(--cmp-1)', dash: '9 3 2 3' },
  zapatero: { c: 'var(--cmp-2)', dash: '2 4' },
  rajoy: { c: 'var(--cmp-3)', dash: '7 4' },
  sanchez: { c: 'var(--cmp-4)', dash: '' },
};
const styleOf = (key: string) => CMP_STYLE[key] ?? { c: 'var(--ink)', dash: '' };
const MINUS = '−';
const num = (v: number, d: number) => fmtNumber(v, d).replace(/^-/, MINUS);
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
const numT = (tx: CmpTx | undefined, v: number, d: number) => (tx ? numeroL(tx.l, v, d).replace(/^-/, MINUS) : num(v, d));
/** Una cifra con su unidad corta en la lengua: «10.2%», «% 10,2», «€1,221», «1.221 €». */
function conU(tx: CmpTx, n: string, u: string): string {
  if (u.startsWith('%')) return tx.l === 'en' ? `${n}%` : tx.l === 'eu' ? `% ${n}` : `${n} %`;
  if (u === '€' || u.startsWith('€')) return tx.l === 'en' ? (n.startsWith(MINUS) ? `${MINUS}€${n.slice(1)}` : `€${n}`) : `${n} €`;
  return n;
}

/** El modo que de verdad se puede dibujar: las tasas y las series que pasan por cero no admiten «cambio desde el primer día». */
export const modeOf = (ind: CmpInd, mode: CmpMode): CmpMode => (ind.k === 'tasa' || ind.s.some(s => s.ruptura) || (!ind.pp && !ind.ix) ? 'valor' : mode);

/** El valor que se dibuja en el punto `k` de un mandato. */
export const cmpY = (ind: CmpInd, s: CmpSerie, k: number, mode: CmpMode): number => (modeOf(ind, mode) === 'valor' ? s.v[k] : ind.pp ? s.v[k] - s.v[0] : (s.v[k] / s.v[0]) * 100);
const short = (u: string) => (u.startsWith('%') ? ' %' : u === '€' || u.startsWith('€') ? ' €' : '');

/** Ese mismo punto, escrito. */
export function cmpAt(ind: CmpInd, s: CmpSerie, k: number, mode: CmpMode, tx?: CmpTx): string {
  if (tx) return cmpAtL(ind, s, k, mode, tx);
  const v = s.v[k];
  if (modeOf(ind, mode) === 'valor') {
    if (Math.abs(v) >= 1e6) return `${num(v / 1e6, 1)} M${short(ind.u)}`;
    // Los porcentajes, con un decimal como en el balance; solo los tipos pequeños llevan dos.
    const d = ind.pp ? (Math.abs(v) < 10 && ind.d >= 2 && !ind.id.startsWith('tasa-paro') ? 2 : Math.min(ind.d, 1)) : Math.abs(v) >= 1000 ? 0 : ind.d;
    return `${num(v, d)}${short(ind.u)}`;
  }
  if (ind.pp) { const d = v - s.v[0]; return ind.du === 'puntos básicos' ? `${signOf(d, 0)}${num(Math.abs(d), 0)} pb` : `${signOf(d, 1)}${num(Math.abs(d), 1)} ${ind.du}`; }
  const d = (v / s.v[0] - 1) * 100;
  return `${signOf(d, 1)}${num(Math.abs(d), 1)} %`;
}
function cmpAtL(ind: CmpInd, s: CmpSerie, k: number, mode: CmpMode, tx: CmpTx): string {
  const v = s.v[k];
  if (modeOf(ind, mode) === 'valor') {
    if (Math.abs(v) >= 1e6) return `${conU(tx, numT(tx, v / 1e6, 1), ind.u)} M`;
    const d = ind.pp ? (Math.abs(v) < 10 && ind.d >= 2 && !ind.id.startsWith('tasa-paro') ? 2 : Math.min(ind.d, 1)) : Math.abs(v) >= 1000 ? 0 : ind.d;
    return conU(tx, numT(tx, v, d), ind.u);
  }
  if (ind.pp) { const d = v - s.v[0]; return ind.du === 'puntos básicos' ? `${signOf(d, 0)}${numT(tx, Math.abs(d), 0)} ${tx.pb}` : `${signOf(d, 1)}${numT(tx, Math.abs(d), 1)} ${tx.puntos}`; }
  const d = (v / s.v[0] - 1) * 100;
  return `${signOf(d, 1)}${conU(tx, numT(tx, Math.abs(d), 1), '%')}`;
}
/** Lo que vale cada línea al final, tal y como se escribe en la leyenda. */
/** Lo que se escribe junto al nombre de cada presidente: la cifra de su balance siempre que diga lo mismo que la línea. */
export function cmpEnd(ind: CmpInd, s: CmpSerie, mode: CmpMode, tx?: CmpTx): string {
  if (tx) {
    if (ind.k === 'tasa') return fill(tx.deMedia, { a: s.a });
    if (modeOf(ind, mode) === 'valor') return s.b;
    if ((s as CmpSerieL).chOk) return s.ch;
    return cmpAt(ind, s, s.v.length - 1, mode, tx);
  }
  // En las series que ya son una variación anual, el último dato dice poco: se escribe la media del mandato.
  if (ind.k === 'tasa') return `${s.a} de media`;
  if (modeOf(ind, mode) === 'valor') return s.b;
  if (ind.pp ? ind.du === 'puntos' && / puntos?$/.test(s.ch) : / %$/.test(s.ch)) return s.ch;
  return cmpAt(ind, s, s.v.length - 1, mode);
}

export function cmpCaption(ind: CmpInd, mode: CmpMode, tx?: CmpTx): string {
  const m = modeOf(ind, mode);
  if (tx) {
    const how = m === 'valor' ? (ind.u ? fill(tx.capValorU, { u: (ind as CmpInd & { uL?: string }).uL || ind.u }) : tx.capValor) : ind.pp ? (ind.du === 'puntos básicos' ? tx.capPb : tx.capPp) : tx.capIx;
    return `${ind.n}${ind.roll ? tx.media12 : ''}. ${how}. ${fill(tx.fuente, { s: ind.src })}${ind.s.some(s => s.ruptura) ? ` ${tx.ruptura}` : ''} ${tx.colores}${esComercioAEAT(ind.id) ? ` ${tx.aeat}` : ''}`;
  }
  const how = m === 'valor'
    ? `El valor de cada momento${ind.u ? ` (${ind.u})` : ''}, según los años que llevaba cada uno en el cargo`
    : ind.pp ? `Diferencia, en ${ind.du}${ind.du === 'puntos básicos' ? ' (pb)' : ''}, con el día en que cada uno tomó posesión` : 'Con 100 en el día en que cada uno tomó posesión';
  return `${ind.n}${ind.roll ? ', media de doce meses' : ''}. ${how}. Fuente: ${ind.src}. Cálculo propio.${ind.s.some(s => s.ruptura) ? ' La fuente señala una ruptura dentro de algún mandato. Se muestran los valores observados.' : ''} Los colores no son los de ningún partido.${esComercioAEAT(ind.id) ? ' ' + notaMetodoAEAT : ''}`;
}

export function cmpSvg(ind: CmpInd, pres: CmpPres[], opts: { mode: CmpMode; width: number; hidden?: string[]; tx?: CmpTx }): string {
  const tx = opts.tx;
  const mode = modeOf(ind, opts.mode);
  const width = Math.max(300, Math.round(opts.width));
  const wide = width >= 620;
  const height = wide ? 400 : 300;
  const label = (key: string) => pres.find((p) => p.key === key)?.label ?? key;
  const series = ind.s.filter((s) => !(opts.hidden ?? []).includes(s.p)).map((s) => ({
    key: s.p, label: label(s.p), end: cmpEnd(ind, s, mode, tx),
    pts: s.x.map((x, k) => ({ x, y: cmpY(ind, s, k, mode), corte: k === s.corte })),
  }));
  if (!series.length) return `<p class="note" style="padding:40px 0">${tx ? esc(tx.elige) : 'Elige al menos un presidente para ver la gráfica.'}</p>`;
  const all = series.flatMap((s) => s.pts);
  const xMax = Math.max(...all.map((p) => p.x), 1);
  let lo = Math.min(...all.map((p) => p.y));
  let hi = Math.max(...all.map((p) => p.y));
  const span = hi - lo || Math.abs(hi) || 1;
  lo -= span * 0.06; hi += span * 0.06;
  const ticks = niceTicks(lo, hi, 4);
  lo = ticks[0]; hi = ticks[ticks.length - 1];
  const step = ticks.length > 1 ? ticks[1] - ticks[0] : 1;
  const zero = mode === 'valor' ? 0 : ind.pp ? 0 : 100;
  const fmt = (v: number) => {
    if (mode === 'cambio') return `${ind.pp && v > 0 ? '+' : ''}${numT(tx, v, step >= 1 ? 0 : 1)}`;
    if (Math.abs(v) >= 1e6 || step >= 1e6) return `${numT(tx, v / 1e6, step < 1e6 ? 1 : 0)} M`;
    return numT(tx, v, step >= 1 ? 0 : step >= 0.1 ? 1 : 2);
  };
  const left = Math.max(...ticks.map((v) => fmt(v).length)) * 6.7 + 12;
  const tags = series.map((s) => `${s.label} ${s.end}`);
  const right = width - (wide ? Math.max(...tags.map((l) => l.length)) * 7.2 + 18 : 10);
  const top = 12; const bottom = height - 28;
  const X = (x: number) => left + (x / xMax) * (right - left);
  const Y = (v: number) => top + ((hi - v) / (hi - lo)) * (bottom - top);
  const aria = tx ? fill(tx.aria, { n: ind.n, t: tags.join(', ') }) : `${ind.n}, según los años en el cargo de cada presidente: ${tags.join(', ')}.`;
  const geo: CmpGeo = { left, right, top, bottom, xMax, lo, hi, width };
  let s = `<svg class="chart bal-aligned cmp-svg" role="img" aria-label="${esc(aria)}" data-geo="${esc(JSON.stringify(geo))}" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`;
  for (const v of ticks) {
    s += `<line class="${v === zero ? 'zero' : 'grid'}" x1="${left.toFixed(1)}" x2="${right.toFixed(1)}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/>`;
    s += `<text x="${(left - 8).toFixed(1)}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${fmt(v)}</text>`;
  }
  const stepX = xMax / 2 > (wide ? 5 : 3) ? 2 : 1;
  for (let y = 0; y <= xMax + 1e-6; y += stepX) {
    const text = tx ? (y === 0 ? tx.inicio : fill(y === 1 ? tx.ano : tx.anos, { a: y })) : y === 0 ? 'Inicio' : `${y} ${y === 1 ? 'año' : 'años'}`;
    s += `<text x="${X(y).toFixed(1)}" y="${height - 8}" text-anchor="${y === 0 ? 'start' : 'middle'}">${text}</text>`;
  }
  for (const x of series) {
    const st = styleOf(x.key);
    const d = x.pts.map((p, j) => `${j && !p.corte ? 'L' : 'M'}${X(p.x).toFixed(1)} ${Y(p.y).toFixed(1)}`).join('');
    s += `<path class="cmp-line" style="stroke:${st.c}" d="${d}"${st.dash ? ` stroke-dasharray="${st.dash}"` : ''}/>`;
    const l = x.pts[x.pts.length - 1];
    s += `<circle class="cmp-dot" style="fill:${st.c}" cx="${X(l.x).toFixed(1)}" cy="${Y(l.y).toFixed(1)}" r="4"/>`;
  }
  if (wide) {
    const pos = series.map((x, k) => ({ k, y: Y(x.pts[x.pts.length - 1].y), x: X(x.pts[x.pts.length - 1].x) })).sort((a, b) => a.y - b.y);
    for (let j = 1; j < pos.length; j++) if (pos[j].y - pos[j - 1].y < 17) pos[j].y = pos[j - 1].y + 17;
    for (const t of pos) s += `<text class="cmp-tag" style="fill:${styleOf(series[t.k].key).c}" x="${(t.x + 10).toFixed(1)}" y="${(t.y + 4).toFixed(1)}">${esc(tags[t.k])}</text>`;
  }
  return `${s}</svg>`;
}

/** La lista de debajo: de dónde a dónde fue el indicador con cada presidente, con las cifras de su balance. */
export function cmpRows(ind: CmpInd, pres: CmpPres[], tx?: CmpTx): string {
  return pres.map((p) => {
    const s = ind.s.find((x) => x.p === p.key);
    const who = `<span class="cmp-who"><i style="background:${styleOf(p.key).c}"></i><span><a href="${tx ? fill(tx.balance, { k: p.key }) : `/balance/${p.key}/`}">${esc(p.label)}</a><small>${esc(p.years)}</small>${p.ctx ? `<small class="cmp-ctx"><b>${tx ? esc(tx.leToco) : 'Le tocó:'}</b> ${esc(p.ctx)}</small>` : ''}</span></span>`;
    if (!s) return `<li class="is-nd">${who}<span class="cmp-ab">${tx ? esc(tx.sinSerie) : 'Sin serie comparable'}</span><span class="cmp-ch"></span></li>`;
    const ab = ind.k === 'tasa' ? esc(s.b) : `${esc(s.a)} <span aria-hidden="true">→</span><span class="sr-only">${tx ? esc(tx.aSr) : ' a '}</span> ${esc(s.b)}`;
    return `<li>${who}<span class="cmp-ab">${ab}</span><span class="cmp-ch">${esc(s.ch)}${s.sub ? `<small>${esc(s.sub)}</small>` : ''}</span></li>`;
  }).join('');
}
