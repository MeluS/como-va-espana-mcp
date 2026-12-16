// La gráfica de líneas (lib/chart.ts y scripts/charts.ts) en inglés, catalán, gallego o euskera: cifras, periodos,
// meses del eje y los rótulos de la lectura con el cursor y de la tabla. La página pasa `fmt` en las opciones de la
// gráfica ({ l, u: la unidad ya traducida, pd: «%» delante como en euskera }): así viaja en el JSON de la caja y el
// navegador no necesita los diccionarios grandes. Sin `fmt`, la gráfica sigue en castellano, sin ningún cambio.
// Sin dependencias pesadas: también se carga en el navegador.
import { numeroL, type IdiomaCifra } from './cifras-lengua';
import { periodoLengua } from './periodos-lengua';

export type FmtGrafica = { l: IdiomaCifra; u: string; pd?: boolean };

/** La cifra con su unidad, como la escribe la web en esa lengua («10.2%», «100,3 % del PIB», «% 3,2»). */
export function valorG(f: FmtGrafica, v: number, unit: string, dec = 1, compacto = true): string {
  const grande = compacto && Math.abs(v) >= 1e6;
  const n = grande ? `${numeroL(f.l, v / 1e6, Math.abs(v) >= 1e8 ? 0 : 1)} M` : numeroL(f.l, v, dec);
  if (!unit) return n;
  if (unit === '%') return f.pd ? `% ${n}` : f.l === 'en' ? `${n}%` : `${n} %`;
  const u = f.u || unit;
  if (unit.startsWith('% ')) return f.pd ? `% ${n} ${u}` : f.l === 'en' ? `${n}${u}` : `${n} ${u}`;
  return `${n} ${u}`;
}
/** Solo el número con su «%» si lo lleva (rótulos del final de la línea y máximo y mínimo). */
export const cortoG = (f: FmtGrafica, v: number, unit: string, dec = 1) => valorG(f, v, unit.startsWith('%') ? '%' : '', dec);
export const periodoG = (f: FmtGrafica, t: string, moment?: string, corto = false) => periodoLengua(f.l, t, moment, corto);

const MESES_EJE: Record<IdiomaCifra, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  ca: ['gen', 'febr', 'març', 'abr', 'maig', 'juny', 'jul', 'ag', 'set', 'oct', 'nov', 'des'],
  gl: ['xan', 'feb', 'mar', 'abr', 'mai', 'xuñ', 'xul', 'ago', 'set', 'out', 'nov', 'dec'],
  eu: ['urt', 'ots', 'mar', 'api', 'mai', 'eka', 'uzt', 'abu', 'ira', 'urr', 'aza', 'abe'],
};
/** Lo que necesita lib/chart.ts para el eje: número, «%» y meses cortos. */
export const lenguaEje = (f: FmtGrafica) => ({
  num: (v: number, dec: number) => numeroL(f.l, v, dec),
  pct: (n: string) => (f.pd ? `% ${n}` : f.l === 'en' ? `${n}%` : `${n} %`),
  mes: MESES_EJE[f.l],
  vacio: TG['Sin datos en el periodo seleccionado.'][K[f.l]],
});

type Cuatro = [string, string, string, string];
const K: Record<IdiomaCifra, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };
/** Textos de la gráfica, por su texto en castellano. */
const TG: Record<string, Cuatro> = {
  'España': ['Spain', 'Espanya', 'España', 'Espainia'],
  'UE': ['EU', 'UE', 'UE', 'EB'],
  'Máximo': ['High', 'Màxim', 'Máximo', 'Gehienez'],
  'Mínimo': ['Low', 'Mínim', 'Mínimo', 'Gutxienez'],
  'Periodo': ['Period', 'Període', 'Período', 'Aldia'],
  'ruptura de serie': ['break in series', 'ruptura de sèrie', 'ruptura de serie', 'seriearen etena'],
  'definición distinta': ['different definition', 'definició diferent', 'definición distinta', 'definizio desberdina'],
  'Periodo visible de {a} a {b}.': ['Period shown: {a} to {b}.', 'Període visible: de {a} a {b}.', 'Período visible: de {a} a {b}.', 'Ikusgai dagoen aldia: {a} – {b}.'],
  'Único dato: {a}.': ['Only figure: {a}.', 'Única dada: {a}.', 'Único dato: {a}.', 'Datu bakarra: {a}.'],
  'Mínimo: {a}. Máximo: {b}.': ['Low: {a}. High: {b}.', 'Mínim: {a}. Màxim: {b}.', 'Mínimo: {a}. Máximo: {b}.', 'Gutxienez: {a}. Gehienez: {b}.'],
  'La OCDE marca una ruptura en {a}.': ['The OECD flags a break in {a}.', "L'OCDE marca una ruptura el {a}.", 'A OCDE marca unha ruptura en {a}.', 'ELGAk eten bat markatzen du: {a}.'],
  'Sin datos en el periodo seleccionado.': ['No data for the selected period.', 'Sense dades en el període seleccionat.', 'Sen datos no período seleccionado.', 'Ez dago daturik hautatutako aldian.'],
  'Sin datos en este rango': ['No data in this range', 'Sense dades en aquest interval', 'Sen datos neste intervalo', 'Ez dago daturik tarte honetan'],
  'Periodo visible': ['Period shown', 'Període visible', 'Período visible', 'Ikusgai dagoen aldia'],
  'Desde': ['From', 'Des de', 'Desde', 'Noiztik'],
  'Hasta': ['To', 'Fins a', 'Ata', 'Noiz arte'],
  'Ver desde el año': ['Show from year', "Veure des de l'any", 'Ver desde o ano', 'Urte honetatik aurrera'],
  'Ver hasta el año': ['Show up to year', "Veure fins a l'any", 'Ver ata o ano', 'Urte honetara arte'],
  'Acciones del gráfico': ['Chart actions', 'Accions del gràfic', 'Accións do gráfico', 'Grafikoaren ekintzak'],
  'Ver datos': ['Show data', 'Veure dades', 'Ver datos', 'Ikusi datuak'],
  'Ver gráfica': ['Show chart', 'Veure gràfic', 'Ver gráfica', 'Ikusi grafikoa'],
  'Descargar CSV del gráfico': ['Download the chart as CSV', 'Descarregar el CSV del gràfic', 'Descargar o CSV do gráfico', 'Deskargatu grafikoaren CSVa'],
  'Descargar las observaciones representadas en el rango visible': ['Download the figures shown in the visible range', "Descarregar les observacions representades a l'interval visible", 'Descargar as observacións representadas no intervalo visible', 'Deskargatu ikusgai dagoen tartean marraztutako datuak'],
  'Recorrer datos': ['Step through the data', 'Recórrer dades', 'Percorrer datos', 'Datuak banan-banan'],
  'Dato anterior': ['Previous figure', 'Dada anterior', 'Dato anterior', 'Aurreko datua'],
  'Dato siguiente': ['Next figure', 'Dada següent', 'Dato seguinte', 'Hurrengo datua'],
  'Recorrer las observaciones de la gráfica': ['Step through the figures in the chart', 'Recórrer les observacions del gràfic', 'Percorrer as observacións do gráfico', 'Grafikoko datuak banan-banan'],
  'Toca la gráfica o desliza el dedo por ella para leer cada dato. También puedes usar la barra o las flechas; Escape lo suelta.': ['Tap the chart or slide your finger along it to read each figure. You can also use the slider or the arrow keys; Escape lets go.', 'Toca el gràfic o fes-hi lliscar el dit per llegir cada dada. També pots fer servir la barra o les fletxes; Escape la deixa anar.', 'Toca a gráfica ou esvara o dedo por ela para ler cada dato. Tamén podes usar a barra ou as frechas; Escape sóltao.', 'Ukitu grafikoa edo pasatu hatza gainetik datu bakoitza irakurtzeko. Barra edo geziak ere erabil ditzakezu; Escape-k askatzen du.'],
  '{a}: sin dato cercano para este periodo': ['{a}: no figure close to this period', '{a}: sense dada propera per a aquest període', '{a}: sen dato próximo para este período', '{a}: ez dago aldi honetatik hurbileko daturik'],
  'periodo distinto': ['different period', 'període diferent', 'período distinto', 'aldi desberdina'],
  'Gobierno de {a} ({b})': ['{a} government ({b})', 'Govern de {a} ({b})', 'Goberno de {a} ({b})', '{a}ren gobernua ({b})'],
  'Observaciones representadas en el gráfico. Las series diarias largas se muestran por semanas; la descarga original conserva la serie completa.': ['Figures shown in the chart. Long daily series are shown by week; the original download keeps the full series.', 'Observacions representades al gràfic. Les sèries diàries llargues es mostren per setmanes; la descàrrega original conserva la sèrie completa.', 'Observacións representadas no gráfico. As series diarias longas móstranse por semanas; a descarga orixinal conserva a serie completa.', 'Grafikoan marraztutako datuak. Eguneko serie luzeak astez aste ageri dira; jatorrizko deskargak serie osoa gordetzen du.'],
  'Datos del rango visible': ['Data in the visible range', "Dades de l'interval visible", 'Datos do intervalo visible', 'Ikusgai dagoen tarteko datuak'],
  'Datos del gráfico': ['Chart data', 'Dades del gràfic', 'Datos do gráfico', 'Grafikoaren datuak'],
  'Sin dato': ['No figure', 'Sense dada', 'Sen dato', 'Daturik ez'],
  'En {a}': ['In {a}', 'En {a}', 'En {a}', 'Unitatea: {a}'],
  '{a} y {b}; cada cifra conserva su propio periodo': ['{a} and {b}; each figure keeps its own period', '{a} i {b}; cada xifra conserva el seu període', '{a} e {b}; cada cifra conserva o seu período', '{a} eta {b}; zifra bakoitzak bere aldia du'],
  ': estado': [': status', ': estat', ': estado', ': egoera'],
  ': marca Eurostat': [': Eurostat flag', ': marca Eurostat', ': marca Eurostat', ': Eurostaten marka'],
};
/** Un texto de la gráfica: en castellano si no hay `fmt`; si no, en su lengua, con sus huecos {a} y {b}. */
export function txG(f: FmtGrafica | undefined, es: string, h: Record<string, string> = {}): string {
  const s = f ? TG[es]?.[K[f.l]] ?? es : es;
  return s.replace(/\{(\w)\}/g, (y, k: string) => (k in h ? h[k] : y));
}
