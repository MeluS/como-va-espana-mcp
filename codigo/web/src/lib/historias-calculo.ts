// Las cuentas de las historias con datos cruzados, sin lecturas de disco, para poder probarlas solas.
type Textos = { corto: string; mas: string; menos: string; g?: 'm' };

/** Coeficiente de correlación de Pearson. */
export function correlacion(p: { x: number; y: number }[]): number {
  const n = p.length;
  if (n < 3) return 0;
  const mx = p.reduce((s, q) => s + q.x, 0) / n; const my = p.reduce((s, q) => s + q.y, 0) / n;
  let sxy = 0; let sxx = 0; let syy = 0;
  for (const q of p) { sxy += (q.x - mx) * (q.y - my); sxx += (q.x - mx) ** 2; syy += (q.y - my) ** 2; }
  return sxx > 0 && syy > 0 ? sxy / Math.sqrt(sxx * syy) : 0;
}
/** Puesto de cada valor de menor a mayor; los empates comparten el puesto medio. */
function puestos(v: number[]): number[] {
  const o = v.map((_, i) => i).sort((a, b) => v[a] - v[b]);
  const r = v.map(() => 0);
  for (let i = 0; i < o.length;) {
    let j = i;
    while (j + 1 < o.length && v[o[j + 1]] === v[o[i]]) j++;
    for (let k = i; k <= j; k++) r[o[k]] = (i + j) / 2 + 1;
    i = j + 1;
  }
  return r;
}
/** Correlación de Spearman: la de Pearson entre los puestos. No depende de unas pocas ciudades con cifras muy altas. */
export function correlacionPuestos(p: { x: number; y: number }[]): number {
  const rx = puestos(p.map((q) => q.x)); const ry = puestos(p.map((q) => q.y));
  return correlacion(rx.map((x, i) => ({ x, y: ry[i] })));
}
export const mediana = (v: number[]) => { const s = v.slice().sort((a, b) => a - b); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
/** Cómo de juntas van las dos cifras: el titular cambia solo si el dato nuevo cambia de tramo. */
export const tramo = (r: number): 'apenas' | 'algo' | 'bastante' => (Math.abs(r) < 0.2 ? 'apenas' : Math.abs(r) < 0.5 ? 'algo' : 'bastante');

export function titularDe(d: { x: Textos; y: Textos }, r: number): string {
  const t = tramo(r);
  // «la renta y la edad apenas van juntas», «el precio y la renta apenas van juntos».
  if (t === 'apenas') return `En las ciudades grandes, ${d.y.corto} y ${d.x.corto} apenas van ${d.x.g === 'm' || d.y.g === 'm' ? 'juntos' : 'juntas'}`;
  const lado = (r > 0 ? 'alt' : 'baj') + (d.y.g === 'm' ? 'o' : 'a');
  return t === 'algo'
    ? `En las ciudades grandes, ${d.y.corto} tiende a ser algo más ${lado} en las ${d.x.mas}, con muchas excepciones`
    : `En las ciudades grandes, ${d.y.corto} es más ${lado} en las ${d.x.mas}`;
}
