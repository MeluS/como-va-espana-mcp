// Cifras escritas en inglés, catalán, gallego o euskera, sin más dependencias (las usa también el navegador): número,
// euros y tanto por ciento. El inglés escribe «1,234.5», «€1,234» y «3.2%»; el catalán y el gallego, «1.234,5»,
// «1.234 €» y «3,2 %»; el euskera, «1.234,5», «1.234 €» y «% 3,2».
export type IdiomaCifra = 'en' | 'ca' | 'gl' | 'eu';

const formatos = { 'en-GB': new Map<number, Intl.NumberFormat>(), 'es-ES': new Map<number, Intl.NumberFormat>() };
export function numeroL(l: IdiomaCifra, v: number, d = 0): string {
  const x = Math.abs(v) < 0.5 / 10 ** d ? 0 : v;
  const idioma = l === 'en' ? 'en-GB' : 'es-ES';
  let formato = formatos[idioma].get(d);
  if (!formato) {
    formato = new Intl.NumberFormat(idioma, { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' } as Intl.NumberFormatOptions);
    if (Number.isInteger(d)) formatos[idioma].set(d, formato);
  }
  return formato.format(x);
}
export const eurosL = (l: IdiomaCifra, v: number, d = 0) => (l === 'en' ? `${v < 0 ? '−' : ''}€${numeroL(l, Math.abs(v), d)}` : `${numeroL(l, v, d)} €`);
export const pctCifraL = (l: IdiomaCifra, v: number, d = 1) => (l === 'en' ? `${numeroL(l, v, d)}%` : l === 'eu' ? `% ${numeroL(l, v, d)}` : `${numeroL(l, v, d)} %`);
/** Una cifra ya escrita con su unidad detrás: «12.3%» en inglés, «% 12,3» en euskera, «12,3 %» o «12,3 €» en las demás. */
export const conUnidadL = (l: IdiomaCifra, n: string, u: string) => (!u ? n : u === '%' ? (l === 'en' ? `${n}%` : l === 'eu' ? `% ${n}` : `${n} %`) : `${n} ${u}`);
