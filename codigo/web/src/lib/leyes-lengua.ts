// Una ley de la lista de /leyes/ en otra lengua (src/i18n/paginas/leyes.ts trae los textos). Va aparte porque la usa
// también el buscador en el navegador, que así no se descarga los textos de las cuatro lenguas.
/** Lo que necesita la lista de leyes en el navegador (también al buscar). */
export type TextosLista = { meses: string[]; gobiernoDe: string; desde: string; tipos: Record<string, string>; estados: Record<string, string>; encontradas1: string; encontradasN: string; sobre: string; seMuestran: string; recientes: string; ninguna: string; fallo: string };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const fill = (s: string, m: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (todo, x) => (x in m ? String(m[x]) : todo));

/**
 * Una ley de la lista con los rótulos de la lengua. El título oficial va en castellano (lang="es") y enlaza a la ficha
 * en castellano. `fila`: [id, título, tipo, fecha, estado, gobierno, derogada el, temas]. La usan la página y el
 * buscador en el navegador. `cabeza` parte el título como `splitTitle` de lib/leyes.ts y `gob` da el apellido.
 */
export function leyHtml(T: TextosLista, fila: [string, string, string, string, string, string | null, string | null, number[]?], cabeza: (t: string) => { head: string; rest: string }, gob: (id: string | null) => string): string {
  const dia = (iso: string | null) => (iso ? `${Number(iso.slice(8, 10))} ${T.meses[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}` : '');
  const { head, rest } = cabeza(fila[1]);
  const g = fila[5] ? ` · ${fill(T.gobiernoDe, { p: gob(fila[5]) })}` : '';
  return `<div class="law"><span class="mono note">${dia(fila[3])}</span>`
    + `<span class="what"><a href="/leyes/${fila[0]}/" hreflang="es" lang="es">${esc(head)}</a>`
    + (rest ? `<span class="about" lang="es" title="${esc(fila[1])}">${esc(rest)}</span>` : '')
    + `<span class="note">${T.tipos[fila[2]] ?? fila[2]}${g}</span></span>`
    + `<span class="state"><span class="tag ${fila[4] === 'vigente' ? 'tag-solid' : 'tag-line'}">${T.estados[fila[4]] ?? fila[4]}</span>${fila[6] ? `<span class="note">${fill(T.desde, { d: dia(fila[6]) })}</span>` : ''}</span></div>`;
}
