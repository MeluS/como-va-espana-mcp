// Textos y plantilla de la lista de leyes. Lo usan la página (al construirla) y el buscador (en el navegador).
export const KIND: Record<string, string> = { ley: 'Ley', 'ley-organica': 'Ley orgánica', 'real-decreto-ley': 'Real decreto-ley', 'real-decreto-legislativo': 'Real decreto legislativo', constitucion: 'Constitución', 'real-decreto': 'Real decreto', decreto: 'Decreto' };
export const STATUS: Record<string, string> = { vigente: 'Vigente', derogada: 'Derogada', anulada: 'Anulada', 'vigencia-agotada': 'Vigencia agotada' };
export const SHORT: Record<string, string> = { suarez: 'Suárez', 'calvo-sotelo': 'Calvo-Sotelo', gonzalez: 'González', aznar: 'Aznar', zapatero: 'Zapatero', rajoy: 'Rajoy', sanchez: 'Sánchez' };
export const govName = (id: string | null) => (id ? SHORT[id.replace(/-\d+$/, '')] ?? id : '');

/** Una ley en corto: [id del BOE, título, tipo, fecha, estado, gobierno, fecha de derogación, temas (posiciones en la lista de temas)]. */
export type LawRow = [string, string, string, string, string, string | null, string | null, number[]?];

/** Los temas del filtro: las materias del BOE con bastantes leyes, por orden alfabético. */
export const TOPIC_MIN = 25;
export function topicList(data: { topics?: { name: string; laws: number }[] } | null | undefined): { name: string; laws: number }[] {
  return (data?.topics ?? []).filter((t) => t.laws >= TOPIC_MIN).sort((a, b) => a.name.localeCompare(b.name, 'es'));
}

const HEAD = /^((?:Real Decreto-ley|Real Decreto Legislativo|Ley Orgánica|Ley)\s+\d+\/\d{4}),?\s+(?:de\s+)?\d+\s+(?:de\s+)?[a-záéíóú]+(?:\s+de\s+\d{4})?,\s*(.+)$/is;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Parte el título oficial en el nombre corto («Ley 12/2023») y de qué trata, sin la fecha, que ya se muestra aparte. */
export function splitTitle(title: string): { head: string; rest: string } {
  const m = HEAD.exec(title);
  if (!m) {
    // Los códigos del siglo XIX: «Real Decreto de 24 de julio de 1889 por el que se publica el Código Civil» se llama «Código Civil».
    const c = /^(?:Real Decreto|Decreto) de \d+ de [a-záéíóú]+ de \d{4},? por el que se (?:publica|aprueba) (?:la nueva redacción oficial de )?(?:el|la) (.+)$/i.exec(title);
    return c ? { head: cap(c[1]), rest: '' } : { head: title, rest: '' };
  }
  const rest = m[2].trim().replace(/^por (el|la) que se (adoptan|establecen?|aprueban?|regulan?) /i, '').replace(/^(de|del) /i, '');
  return { head: m[1], rest: cap(rest) };
}

const M = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
export const day = (iso: string | null) => (iso ? `${Number(iso.slice(8, 10))} ${M[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}` : '');
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export function lawHtml(l: LawRow): string {
  const { head, rest } = splitTitle(l[1]);
  const gov = l[5] ? ` · Gobierno de ${govName(l[5])}` : '';
  return `<div class="law"><span class="mono note">${day(l[3])}</span>`
    + `<span class="what"><a href="/leyes/${l[0]}/">${esc(head)}</a>`
    + (rest ? `<span class="about" title="${esc(l[1])}">${esc(rest)}</span>` : '')
    + `<span class="note">${KIND[l[2]] ?? l[2]}${gov}</span></span>`
    + `<span class="state"><span class="tag ${l[4] === 'vigente' ? 'tag-solid' : 'tag-line'}">${STATUS[l[4]] ?? l[4]}</span>${l[6] ? `<span class="note">desde el ${day(l[6])}</span>` : ''}</span></div>`;
}
