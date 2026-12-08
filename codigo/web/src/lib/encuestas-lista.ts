// Plantilla de la lista de encuestas. La usan la página (al construirla) y el buscador (en el navegador).

/** Estimación de un partido: [índice del partido, % de voto o null, escaños mínimos o null, escaños máximos o null]. */
export type Est = [number, number | null, number | null, number | null];
/** Una encuesta en corto: [id, ciclo, empresa, quién la encarga, inicio, fin, muestra, tipo, en días de prohibición, hipótesis, enlace, estimaciones]. */
export type PollRow = [string, string, string, string | null, string | null, string, number | null, string, 0 | 1, number | null, string | null, Est[]];

export const KIND: Record<string, string> = { cis: 'CIS', cis_alternativa: 'Recálculo con datos del CIS', partido: 'Sondeo de un partido' };
const M = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const num = (v: number, d = 1) => v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' } as Intl.NumberFormatOptions);
const dm = (iso: string) => `${Number(iso.slice(8, 10))} ${M[Number(iso.slice(5, 7)) - 1]}`;

/** «18-22 nov 2026», «28 oct-2 nov 2026» o «22 nov 2026». */
export function fieldwork(start: string | null, end: string): string {
  const y = end.slice(0, 4);
  if (!start || start === end) return `${dm(end)} ${y}`;
  if (start.slice(0, 7) === end.slice(0, 7)) return `${Number(start.slice(8, 10))}-${dm(end)} ${y}`;
  return `${dm(start)}-${dm(end)} ${y}`;
}

export function pollHtml(p: PollRow, parties: string[]): string {
  const ests = p[11].slice(0, 7).map((e) => {
    const seats = e[2] === null ? '' : e[2] === e[3] || e[3] === null ? ` · ${e[2]} esc.` : ` · ${e[2]}-${e[3]} esc.`;
    return `<span class="est">${esc(parties[e[0]] ?? '')} <b>${e[1] === null ? '' : `${num(e[1])} %`}</b>${e[1] === null ? seats.replace(' · ', '') : seats}</span>`;
  }).join('');
  const tags = [KIND[p[7]] ? `<span class="tag tag-line">${KIND[p[7]]}</span>` : '', p[9] && p[9] > 1 ? `<span class="tag tag-line">Hipótesis ${p[9]}</span>` : '', p[8] ? '<span class="note">Hecha en los últimos cinco días, cuando ya no se pueden publicar sondeos</span>' : ''].join('');
  return `<div class="poll"><span class="mono note">${fieldwork(p[4], p[5])}</span>`
    + `<span class="what"><span><b>${esc(p[2])}</b>${p[3] ? ` <span class="note">para ${esc(p[3])}</span>` : ''}${p[6] ? ` <span class="note">· ${num(p[6], 0)} entrevistas</span>` : ''}</span>`
    + `<span class="ests">${ests}</span></span>`
    + `<span class="state">${tags}${p[10] ? `<a class="note" href="${esc(p[10])}" rel="noopener nofollow">Ver la publicación</a>` : ''}</span></div>`;
}
