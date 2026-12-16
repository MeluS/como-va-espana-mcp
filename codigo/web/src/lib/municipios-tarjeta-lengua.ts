// La tarjeta de un municipio en «Busca tu municipio» en inglés, catalán, gallego o euskera: la de muniHtml
// (src/lib/municipios.ts) con los textos de la lengua, que llegan en `data-t` (los arma components/territorios/
// BuscaMunicipios.astro con METRICAS_L y UI_TERRITORIO de src/i18n/territorios.ts). Ligero: va al navegador.
import { METRICS, rankOf, ladoEnEspana, valueOf, muniHref, hasPage, type Metric, type MuniMeta, type MuniRow } from './municipios';
import { numeroL, pctCifraL, type IdiomaCifra } from './cifras-lengua';
import { periodoLengua } from './periodos-lengua';
import { signOf } from './format';

export type TarjetaMuni = {
  provinciaDe: string; quitar: string; quitarAria: string; verFicha: string; verProv: string;
  encima: string; debajo: string; puesto: string; enParo: string; porCien: string; igualAno: string; enAno: string; desde: string;
  espana: string; personas: string; anos: string; oMas: string; oMenos: string; estado: Record<string, string>;
  /** Nombre, unidad, aviso sin dato y unidad de la cifra absoluta de cada dato, por su `k`. */
  metricas: Record<string, { name: string; suffix: string; none: string; absU?: string }>;
  /** Nombre de cada provincia en la lengua y dirección de su ficha en la lengua. */
  prov: Record<string, [string, string | null]>;
  /** Comienzo de la dirección de la ficha de un municipio en la lengua: «/en/municipality/». */
  muniBase: string;
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const f = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (y, k) => (k in v ? v[k] : y));

/** La dirección de la ficha del municipio en la lengua (la misma que en castellano tras /municipio/). */
export const muniHrefL = (r: MuniRow, meta: MuniMeta, X: TarjetaMuni) => `${X.muniBase}${muniHref(r, meta).split('/')[2]}/`;

export function muniHtmlL(l: IdiomaCifra, r: MuniRow, rows: MuniRow[], meta: MuniMeta, X: TarjetaMuni): string {
  const n = (v: number, d = 0) => numeroL(l, v, d);
  const signed = (v: number, d: number) => `${signOf(v, d)}${n(Math.abs(v), d)}`;
  const pv = r[0].slice(0, 2);
  const prov = X.prov[pv];
  const cifra = (m: Metric, v: number, sufijo: string, tope: string) => {
    if (m.suffix.startsWith(' %')) { const resto = sufijo.replace(/^%\s*/, ''); return `${esc(pctCifraL(l, v, m.dec))}${resto || tope ? `<small>${resto ? ` ${esc(resto)}` : ''}${esc(tope)}</small>` : ''}`; }
    return `${esc(n(v, m.dec))}<small> ${esc(sufijo)}${esc(tope)}</small>`;
  };
  const cifraEs = (m: Metric, v: number) => (m.u === ' %' ? pctCifraL(l, v, m.dec) : m.u === ' €' ? `${n(v, m.dec)} €` : m.u === ' años' ? `${n(v, m.dec)} ${X.anos}` : n(v, m.dec));
  const blocks = METRICS.map((m) => {
    const T = X.metricas[m.k] ?? { name: m.name, suffix: m.suffix.trim(), none: m.none };
    const raw = r[m.col] as number | null;
    if (raw == null) return `<div class="mu-m is-none"><span class="mu-name">${esc(T.name)}</span><span class="note">${esc(T.none)}</span></div>`;
    const cmp = valueOf(r, m)!;
    const { pos, total } = rankOf(rows, m, cmp);
    const share = total > 1 ? ((total - pos) / (total - 1)) * 100 : 100;
    const p = ladoEnEspana(rows, m, cmp).p;
    const frase = p ? f(p > 0 ? X.encima : X.debajo, { x: pctCifraL(l, Math.abs(p), 0) }) : '';
    const c = meta.caps?.[m.id];
    const tope = c ? (c[1] != null && raw >= c[1] ? X.oMas : c[0] != null && raw <= c[0] ? X.oMenos : '') : '';
    const extra: string[] = [];
    if (m.k === 'pob' && r[3]) { const d = (raw / r[3] - 1) * 100; extra.push(esc(f(X.desde, { x: `${signOf(d, 1)}${pctCifraL(l, Math.abs(d), 1)}`, t: meta.t.pob10 ?? '' }))); }
    if (m.abs != null && r[m.abs] != null) extra.push(`${n(r[m.abs] as number)} ${esc(T.absU ?? X.personas)}`);
    if (m.k === 'paro') {
      if (r[5] != null) { const d = raw - r[5]; extra.push(d === 0 ? esc(X.igualAno) : `<span class="${d < 0 ? 'tone-good' : 'tone-bad'}">${esc(f(X.enAno, { x: signed(d, 0) }))}</span>`); }
      extra.push(`${esc(f(X.porCien, { x: n(cmp, 1) }))}${meta.es.paro != null ? ` (${esc(X.espana)}: ${n(meta.es.paro, 1)})` : ''}`);
    } else if (meta.es[m.k] != null) extra.push(`${esc(X.espana)}: ${esc(cifraEs(m, meta.es[m.k]!))}`);
    const tr = meta.tr?.[m.k];
    const per = tr ? periodoLengua(l, tr) : meta.t[m.k] ?? '';
    const estado = meta.st?.[m.k] ? X.estado[meta.st[m.k]] ?? '' : '';
    const enParo = m.k === 'paro' ? X.enParo : '';
    return `<div class="mu-m"><span class="mu-name">${esc(T.name)}</span>`
      + `<span class="mu-val">${cifra(m, raw, T.suffix, tope)}</span>`
      + `<span class="note">${[esc(per) + (estado ? ` (${esc(estado)})` : ''), ...extra].join(' · ')}</span>`
      + (frase ? `<span class="mu-lado">${esc(frase)}${esc(enParo)}</span>` : '')
      + `<span class="mu-pos" aria-hidden="true"><i style="width:${share.toFixed(1)}%"></i></span>`
      + `<span class="note mu-rank">${esc(f(X.puesto, { p: n(pos), t: n(total) }))}${esc(enParo)}</span></div>`;
  }).join('');
  return `<article class="mu" data-code="${r[0]}"><header><div><h3 class="h3">${esc(r[1])}</h3><span class="note">${prov ? esc(f(X.provinciaDe, { x: prov[0] })) : ''}</span></div>`
    + `<button type="button" class="mu-x" data-remove="${r[0]}" aria-label="${esc(f(X.quitarAria, { x: r[1] }))}">${esc(X.quitar)}</button></header>${blocks}`
    + `<p class="mu-links">${[hasPage(r) ? `<a href="${muniHrefL(r, meta, X)}"><b>${esc(f(X.verFicha, { x: r[1] }))}</b></a>` : '', prov?.[1] ? `<a href="${prov[1]}">${esc(f(X.verProv, { x: prov[0] }))}</a>` : ''].filter(Boolean).join(' · ')}</p></article>`;
}

export function optionHtmlL(l: IdiomaCifra, r: MuniRow, X: TarjetaMuni, habitantes: string): string {
  const prov = X.prov[r[0].slice(0, 2)];
  return `<button type="button" class="mu-opt" data-pick="${r[0]}"><b>${esc(r[1])}</b><span class="note">${prov ? esc(prov[0]) : ''}${r[2] != null ? ` · ${esc(f(habitantes, { n: numeroL(l, r[2]) }))}` : ''}</span></button>`;
}
