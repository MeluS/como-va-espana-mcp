// Textos y plantilla de la lista de iniciativas de ley del Congreso. Lo usan la página (al construirla) y el buscador (en el navegador).
import type { TextosIniciativa } from '../i18n/paginas/tramitacion';

/** [id, tipo, título, autor, presentada, estado, resultado, cierre administrativo, última fase, ficha, aprobación documentada, boletín de aprobación]. */
export type BillRow = [string, 0 | 1, string, string, string, string, string | null, string | null, string | null, string | null, string | null, string | null];

export const KINDS = ['Proyecto de ley del Gobierno', 'Proposición de ley'];
export const STATUS: Record<string, string> = {
  aprobada: 'Aprobada', rechazada: 'Rechazada', retirada: 'Retirada', caducada: 'Caducada', decaida: 'Decaída',
  inadmitida: 'No admitida', cerrada: 'Pasa al próximo Congreso', subsumida: 'Unida a otra iniciativa',
};
/** El orden en que se muestran los estados. */
export const STATUS_ORDER = ['aprobada', 'rechazada', 'retirada', 'decaida', 'inadmitida', 'subsumida', 'cerrada', 'caducada'];

const M = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const day = (iso: string) => `${Number(iso.slice(8, 10))} ${M[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/** Quién presenta la iniciativa, en pocas palabras. */
export function authorShort(i: { kind: string; subkind?: string | null; author?: string | null }): string {
  if (i.kind === 'proyecto-de-ley') return 'Gobierno';
  const sub = i.subkind ?? '';
  if (/Senado/.test(sub)) return 'Senado';
  if (/Comunidades/.test(sub)) return 'Parlamentos autonómicos';
  if (/Diputados/.test(sub)) return 'Diputados a título individual';
  const a = i.author ?? '';
  const groups = a.match(/Grupo Parlamentario/g)?.length ?? 0;
  if (groups > 1) return 'Varios grupos juntos';
  if (groups === 1) return 'Grupo ' + a.replace('Grupo Parlamentario ', '').replace(/^VOX$/, 'Vox').replace(' en el Congreso', '').replace('Plurinacional SUMAR', 'Sumar').replace('Junts per Catalunya', 'Junts').replace('Euskal Herria Bildu', 'EH Bildu').replace('Vasco (EAJ-PNV)', 'Vasco (PNV)').trim();
  if (/^Comisión/.test(a)) return 'Una comisión del Congreso';
  return 'Diputados a título individual';
}

/** Una iniciativa de la lista. Con `X` (otra lengua), los rótulos traducidos; el título, quién la firma y la fase del
 *  Congreso siguen en castellano (lang="es"). */
export function billHtml(b: BillRow, X?: TextosIniciativa): string {
  const title = b[2].replace(/\.$/, '');
  const ok = b[5] === 'aprobada';
  const detail = b[6] && !/^(Caducado|Rechazado|Retirado|Decaído)$/.test(b[6]) ? b[6] : '';
  if (X) {
    const f = (s: string, x: string) => s.replace('{x}', x);
    const dia = (iso: string) => (X.ymd ? `${iso.slice(0, 4)}/${iso.slice(5, 7)}/${iso.slice(8, 10)}` : `${Number(iso.slice(8, 10))} ${X.meses[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`);
    const det = detail ? (X.resultados[detail] ? `<span class="note">${esc(X.resultados[detail])}</span>` : `<span class="note" lang="es">${esc(detail)}</span>`) : '';
    return `<div class="bill"><span class="mono note">${dia(b[4])}</span>`
      + `<span class="what"><span class="about" lang="es" title="${esc(title)}">${esc(title)}</span>`
      + `<span class="note">${esc(X.kinds[b[1]])}${b[1] === 1 ? ` · <span lang="es">${esc(b[3])}</span>` : ''}${b[8] ? ` · ${f(esc(X.llego), `<span lang="es">${esc(b[8])}</span>`)}` : ''}</span></span>`
      + `<span class="state"><span class="tag ${ok ? 'tag-solid' : 'tag-line'}">${esc(X.status[b[5]] ?? b[5])}</span>${det}`
      + (b[10] && b[11] ? `<a class="note" href="${esc(b[11])}" hreflang="es">${esc(f(X.aprobacion, dia(b[10])))}</a>` : '')
      + (b[7] ? `<span class="note mono">${esc(f(X.cierre, dia(b[7])))}</span>` : '')
      + (b[9] ? `<a class="note" href="${esc(b[9])}" rel="noopener" hreflang="es">${esc(X.ficha)}</a>` : '') + `</span></div>`;
  }
  return `<div class="bill"><span class="mono note">${day(b[4])}</span>`
    + `<span class="what"><span class="about" title="${esc(title)}">${esc(title)}</span>`
    + `<span class="note">${esc(KINDS[b[1]])}${b[1] === 1 ? ` · ${esc(b[3])}` : ''}${b[8] ? ` · Llegó hasta: ${esc(b[8])}` : ''}</span></span>`
    + `<span class="state"><span class="tag ${ok ? 'tag-solid' : 'tag-line'}">${esc(STATUS[b[5]] ?? b[5])}</span>`
    + (detail ? `<span class="note">${esc(detail)}</span>` : '')
    + (b[10] && b[11] ? `<a class="note" href="${esc(b[11])}">Aprobación: ${day(b[10])}</a>` : '')
    + (b[7] ? `<span class="note mono">Cierre: ${day(b[7])}</span>` : '')
    + (b[9] ? `<a class="note" href="${esc(b[9])}" rel="noopener">Ficha en el Congreso</a>` : '') + `</span></div>`;
}
