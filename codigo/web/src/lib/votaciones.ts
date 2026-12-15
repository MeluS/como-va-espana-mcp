// Textos y plantilla de la lista de votaciones del Congreso. Lo usan la página (al construirla) y el buscador (en el navegador).

/** Una votación en corto: [id, fecha, índice del tipo, título, parte que se vota, síes, noes, abstenciones, aprobada (1/0), posiciones por grupo, enlace]. */
export type VoteRow = [string, string, number, string, string | null, number, number, number, 0 | 1, string, string | null];

export const POSITION: Record<string, string> = { S: 'sí', N: 'no', A: 'abstención', D: 'dividido', X: 'no votó', U: 'sin datos' };
const M = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const n = (x: number) => String(x);

/** Los rótulos de una votación: en español por defecto; las páginas en otras lenguas pasan los suyos (src/i18n/paginas/votaciones.ts). */
export type VoteTextos = { pos: Record<string, string>; meses: string[]; seVota: string; aprobada: string; rechazada: string; si: string; no: string; abs: string; diario: string; lang?: string };
export const VOTE_ES: VoteTextos = { pos: POSITION, meses: M, seVota: 'Se vota', aprobada: 'Aprobada', rechazada: 'Rechazada', si: 'sí', no: 'no', abs: 'abs.', diario: 'Diario de sesiones' };

export function voteHtml(v: VoteRow, groups: string[], types: string[], link?: string, t: VoteTextos = VOTE_ES): string {
  const day = (iso: string) => `${Number(iso.slice(8, 10))} ${t.meses[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
  // En otra lengua, el título, el tipo y lo que se vota son los del Congreso, en español.
  const es = t.lang ? ' lang="es"' : '';
  const enEs = (x: string) => (es ? `<span${es}>${x}</span>` : x);
  const chips = groups.map((g, k) => { const p = v[9][k] ?? 'U'; if (p === '-') return ''; return `<span class="pos pos-${p}">${esc(g)} <b>${t.pos[p] ?? ''}</b></span>`; }).join('');
  return `<div class="vote"><span class="mono note">${day(v[1])}</span>`
    + `<span class="what"><span class="about" title="${esc(v[3])}"${es}>${esc(v[3])}</span>`
    + `<span class="note">${enEs(esc(types[v[2]] ?? ''))}${v[4] ? ` · ${t.seVota}: ${enEs(esc(v[4]))}` : ''}</span>`
    + `<span class="poses">${chips}</span></span>`
    + `<span class="state"><span class="tag ${v[8] ? 'tag-solid' : 'tag-line'}">${v[8] ? t.aprobada : t.rechazada}</span>`
    + `<span class="note mono">${n(v[5])} ${t.si} · ${n(v[6])} ${t.no} · ${n(v[7])} ${t.abs}</span>`
    + (v[10] ? `<a class="note" href="${esc(v[10])}" rel="noopener"${es ? ' hreflang="es"' : ''}>${link ?? t.diario}</a>` : '') + `</span></div>`;
}
