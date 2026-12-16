// Mapas por territorio: reparto de los valores en grupos con el mismo número de territorios,
// con cortes redondeados para que la leyenda se lea de un vistazo. Lo usan el servidor y el navegador.
// Los colores van en global.css: m0…m4, de mínimo claro a máximo oscuro, iguales en ambos temas.
import { fmtNumber } from './format';
import { flagHtml } from './flags';

export type Group = { cls: string; from: number; to: number; lo: number | null; hi: number | null; n: number };
export type Paint = {
  fill: Record<string, string>;
  legend: Group[];
  values: [string, number][];
  ref: number | null;
  step: number;
};

/** Paso «redondo» (1, 2 o 5 por una potencia de diez) para unos cortes que se lean fácil. */
function niceStep(range: number): number {
  if (!(range > 0)) return 1;
  const raw = range / 25;
  const p = 10 ** Math.floor(Math.log10(raw));
  const m = raw / p;
  return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
}
const roundTo = (v: number, s: number) => Math.round(v / s) * s;

/** Cortes por cuantiles, redondeados al paso y sin repetirse. */
function cuts(sorted: number[], n: number, step: number, lo = -Infinity, hi = Infinity): number[] {
  const out: number[] = [];
  for (let k = 1; k < n; k++) {
    const i = (k * sorted.length) / n;
    const a = sorted[Math.max(0, Math.ceil(i) - 1)];
    const b = sorted[Math.min(sorted.length - 1, Math.ceil(i))];
    let c = roundTo((a + b) / 2, step);
    if (c <= lo || c >= hi) continue;
    if (out.length && c <= out[out.length - 1]) continue;
    if (c <= sorted[0] || c > sorted[sorted.length - 1]) continue;
    out.push(c);
  }
  return out;
}

/** Asigna a cada territorio su grupo. `ref` es el valor de España, si lo hay. */
export function paint(values: Record<string, number>, groups = 5, ref: number | null = null): Paint {
  const entries = Object.entries(values).filter(([, v]) => Number.isFinite(v)).sort((a, b) => a[1] - b[1]);
  const vs = entries.map(([, v]) => v);
  const fill: Record<string, string> = {};
  const legend: Group[] = [];
  const step = niceStep((vs[vs.length - 1] ?? 0) - (vs[0] ?? 0));
  if (!entries.length) return { fill, legend, values: entries, ref, step };
  const distinct = new Set(vs).size;
  const n = Math.max(1, Math.min(groups, distinct));
  const edges = cuts(vs, n, step);
  const k = edges.length + 1;
  const classes = Array.from({ length: k }, (_, j) => `m${k === 1 ? 2 : Math.round((j * 4) / (k - 1))}`);
  const bounds = [-Infinity, ...edges, Infinity];
  for (let g = 0; g < bounds.length - 1; g++) {
    const inG = entries.filter(([, v]) => v >= bounds[g] && v < bounds[g + 1]);
    if (!inG.length) continue;
    for (const [c] of inG) fill[c] = classes[g];
    legend.push({
      cls: classes[g],
      from: inG[0][1],
      to: inG[inG.length - 1][1],
      lo: Number.isFinite(bounds[g]) ? bounds[g] : null,
      hi: Number.isFinite(bounds[g + 1]) ? bounds[g + 1] : null,
      n: inG.length,
    });
  }
  return { fill, legend, values: entries, ref, step };
}

/** Rótulos de la leyenda en otra lengua (por omisión, en castellano) y cómo se escriben sus cifras. */
export type LegendLab = { min: string; max: string; espana: string; menos: string; mas: string; entre: string };
type LegendOpts = { decimals: number; unit?: string; names?: Record<string, string>; lab?: LegendLab; num?: (v: number, d: number) => string; cifra?: (n: string) => string };

const esc = (x: string) => x.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function legendHtml(p: Paint, o: LegendOpts): string {
  if (!p.legend.length) return '';
  const big = Math.abs(p.values[p.values.length - 1]?.[1] ?? 0) >= 1000;
  const dv = big ? 0 : o.decimals;
  const dc = big ? 0 : Math.max(0, Math.min(o.decimals, -Math.floor(Math.log10(p.step) + 1e-9)));
  const u = o.unit ? (o.unit === '%' ? ' %' : ` ${o.unit}`) : '';
  const num = o.num ?? fmtNumber;
  const fv = (v: number) => num(v, dv);
  // La cifra con su unidad: «12,3 %» en castellano; en otra lengua, como la escriba `cifra` («12.3%», «% 12,3»).
  const fu = (v: number) => (o.cifra ? o.cifra(fv(v)) : `${fv(v)}${u}`);
  const fill = (t: string, m: Record<string, string | number>) => t.replace(/\{(\w+)\}/g, (x, k) => (k in m ? String(m[k]) : x));
  const allInt = p.legend.every((g) => g.lo === null || Number.isInteger(Math.round(g.lo * 1e6) / 1e6));
  const fc = (v: number) => num(v, allInt ? 0 : dc);
  const names = o.names ?? {};
  const [minC, minV] = p.values[0];
  const [maxC, maxV] = p.values[p.values.length - 1];
  const nm = (c: string) => esc(names[c] ?? c);
  const ends = `<div class="ml-ends"><span><small>${o.lab ? esc(o.lab.min) : 'Mínimo'}</small> ${nm(minC)} · ${fu(minV)}</span><span><small>${o.lab ? esc(o.lab.max) : 'Máximo'}</small> ${nm(maxC)} · ${fu(maxV)}</span></div>`;
  const n = p.legend.length;

  // Barra de tramos con los cortes debajo y España marcada encima.
  const tramo = (g: Paint['legend'][number]) => (o.lab
    ? esc(g.lo === null ? fill(o.lab.menos, { n: g.n, a: fc(g.hi!) }) : g.hi === null ? fill(o.lab.mas, { n: g.n, a: fc(g.lo) }) : fill(o.lab.entre, { n: g.n, a: fc(g.lo), b: fc(g.hi) }))
    : `${g.n} con ${g.lo === null ? `menos de ${fc(g.hi!)}` : g.hi === null ? `${fc(g.lo)} o más` : `${fc(g.lo)} a ${fc(g.hi)}`}`);
  const segs = p.legend.map((g) => `<span class="ml-seg ${g.cls}" title="${tramo(g)}"></span>`).join('');
  const labels = p.legend.slice(1).map((g, k) => g.lo === null ? '' : `<b style="left:${(((k + 1) / n) * 100).toFixed(2)}%">${fc(g.lo)}</b>`).join('');
  let marker = '';
  if (p.ref !== null) {
    const k = Math.max(0, p.legend.findIndex((g) => g.hi === null || p.ref! < g.hi));
    const g = p.legend[k];
    const a = g.lo ?? g.from;
    const b = g.hi ?? g.to;
    const pos = (k + (b > a ? Math.min(1, Math.max(0, (p.ref - a) / (b - a))) : 0.5)) / n;
    // El rótulo se desliza para no salirse por los lados; la flecha marca el punto exacto.
    const x = (pos * 100).toFixed(2);
    marker = `<span class="ml-mark" style="left:${x}%;transform:translateX(-${x}%)">${flagHtml('es')} ${o.lab ? esc(o.lab.espana) : 'España'} ${fu(p.ref)}</span><i class="ml-arrow" style="left:${x}%"></i>`;
  }
  return `<div class="ml">${marker ? `<div class="ml-marks">${marker}</div>` : ''}<div class="ml-bar">${segs}</div><div class="ml-cuts">${labels}</div>${ends}</div>`;
}
