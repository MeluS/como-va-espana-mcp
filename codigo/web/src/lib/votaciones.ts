// Textos y plantilla de la lista de votaciones del Congreso. Lo usan la página (al construirla) y el buscador (en el navegador).

/** Una votación en corto: [id, fecha, índice del tipo, título, parte que se vota, síes, noes, abstenciones, aprobada (1/0), posiciones por grupo, enlace]. */
export type VoteRow = [string, string, number, string, string | null, number, number, number, 0 | 1, string, string | null];

export const POSITION: Record<string, string> = { S: 'sí', N: 'no', A: 'abstención', D: 'dividido', X: 'no votó', U: 'sin datos' };
const M = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const day = (iso: string) => `${Number(iso.slice(8, 10))} ${M[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const n = (x: number) => String(x);

export function voteHtml(v: VoteRow, groups: string[], types: string[], link = 'Diario de sesiones'): string {
  const chips = groups.map((g, k) => { const p = v[9][k] ?? 'U'; if (p === '-') return ''; return `<span class="pos pos-${p}">${esc(g)} <b>${POSITION[p] ?? ''}</b></span>`; }).join('');
  return `<div class="vote"><span class="mono note">${day(v[1])}</span>`
    + `<span class="what"><span class="about" title="${esc(v[3])}">${esc(v[3])}</span>`
    + `<span class="note">${esc(types[v[2]] ?? '')}${v[4] ? ` · Se vota: ${esc(v[4])}` : ''}</span>`
    + `<span class="poses">${chips}</span></span>`
    + `<span class="state"><span class="tag ${v[8] ? 'tag-solid' : 'tag-line'}">${v[8] ? 'Aprobada' : 'Rechazada'}</span>`
    + `<span class="note mono">${n(v[5])} sí · ${n(v[6])} no · ${n(v[7])} abs.</span>`
    + (v[10] ? `<a class="note" href="${esc(v[10])}" rel="noopener">${link}</a>` : '') + `</span></div>`;
}
