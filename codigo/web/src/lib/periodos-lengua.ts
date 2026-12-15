// Periodos de un dato en inglés, catalán, gallego y euskera («Q3 2026», «3r trimestre de 2026», «2026ko azaroa»), sin
// más dependencias: los usan en.ts y lenguas.ts al compilar y el navegador en las páginas que se pintan allí (como
// «España desde que naciste» en cada lengua), sin cargar las traducciones de todos los indicadores.
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function periodEn(t: string, moment?: string, short = false): string {
  const y = t.slice(0, 4);
  if (moment === 'inicio' && t.length === 4) return `1 January ${y}`;
  if (moment === 'inicio' && t[5] === 'Q') return `1 ${MONTHS[(Number(t[6]) - 1) * 3]} ${y}`;
  if (t.length === 4) return y;
  if (t[5] === 'Q') return `Q${t[6]} ${y}`;
  if (t[5] === 'S') return `H${t[6]} ${y}`;
  const m = MONTHS[Number(t.slice(5, 7)) - 1];
  if (t.length === 7) return short ? `${m.slice(0, 3)} ${y}` : `${m} ${y}`;
  return `${Number(t.slice(8, 10))} ${short ? m.slice(0, 3) : m} ${y}`;
}

export const CA_MES = ['gener', 'febrer', 'març', 'abril', 'maig', 'juny', 'juliol', 'agost', 'setembre', 'octubre', 'novembre', 'desembre'];
export const GL_MES = ['xaneiro', 'febreiro', 'marzo', 'abril', 'maio', 'xuño', 'xullo', 'agosto', 'setembro', 'outubro', 'novembro', 'decembro'];
export const EU_MES = ['urtarrila', 'otsaila', 'martxoa', 'apirila', 'maiatza', 'ekaina', 'uztaila', 'abuztua', 'iraila', 'urria', 'azaroa', 'abendua'];

const ORD_CA = ['1r', '2n', '3r', '4t'];
/** «de gener», «d'abril». */
export const deCa = (m: string) => (/^[aeiouàèéíòóú]/i.test(m) ? `d'${m}` : `de ${m}`);

export function periodoCa(t: string, moment?: string, short = false): string {
  const y = t.slice(0, 4);
  if (moment === 'inicio' && t.length === 4) return `1 de gener de ${y}`;
  if (moment === 'inicio' && t[5] === 'Q') return `1 ${deCa(CA_MES[(Number(t[6]) - 1) * 3])} de ${y}`;
  if (t.length === 4) return y;
  if (t[5] === 'Q') return short ? `T${t[6]} ${y}` : `${ORD_CA[Number(t[6]) - 1]} trimestre de ${y}`;
  if (t[5] === 'S') return short ? `S${t[6]} ${y}` : `${ORD_CA[Number(t[6]) - 1]} semestre de ${y}`;
  const m = CA_MES[Number(t.slice(5, 7)) - 1];
  if (t.length === 7) return short ? `${m.slice(0, 3)}. ${y}` : `${m} de ${y}`;
  return `${Number(t.slice(8, 10))} ${deCa(short ? `${m.slice(0, 3)}.` : m)} de ${y}`;
}
export function antiguoCa(p: string): string {
  if (/^\d{4}$/.test(p)) return `Dada de ${p}`;
  if (/^\d/.test(p)) return `Dada del ${p}`;
  return `Dada ${deCa(p)}`;
}

export function periodoGl(t: string, moment?: string, short = false): string {
  const y = t.slice(0, 4);
  if (moment === 'inicio' && t.length === 4) return `1 de xaneiro de ${y}`;
  if (moment === 'inicio' && t[5] === 'Q') return `1 de ${GL_MES[(Number(t[6]) - 1) * 3]} de ${y}`;
  if (t.length === 4) return y;
  if (t[5] === 'Q') return short ? `T${t[6]} ${y}` : `${t[6]}.º trimestre de ${y}`;
  if (t[5] === 'S') return short ? `S${t[6]} ${y}` : `${t[6]}.º semestre de ${y}`;
  const m = GL_MES[Number(t.slice(5, 7)) - 1];
  if (t.length === 7) return short ? `${m.slice(0, 3)}. ${y}` : `${m} de ${y}`;
  return `${Number(t.slice(8, 10))} de ${short ? `${m.slice(0, 3)}.` : m} de ${y}`;
}
export function antiguoGl(p: string): string {
  if (/^\d{4}$/.test(p)) return `Dato de ${p}`;
  if (/^\d/.test(p)) return `Dato do ${p}`;
  return `Dato de ${p}`;
}

/** Sufijo del año en euskera: «2026ko», «2021eko», «2010eko», «2011ko». Depende de cómo se lee el número. */
export function urteaEu(y: string | number): string {
  const n = Number(y), r = n % 100, u = n % 10;
  let eko = false;
  if (r === 11) eko = false;
  else if (u === 1 || u === 5) eko = true; // bat → bateko, bost → bosteko
  else if (u === 0 && r !== 0) eko = Math.floor(r / 10) % 2 === 1; // hamar, hogeita hamar… → hamarreko; hogei, berrogei… → hogeiko
  return `${n}${eko ? 'eko' : 'ko'}`;
}
/** El día en euskera va en absolutivo: «azaroaren 30a». */
const egunaEu = (d: number) => `${d}a`;

export function periodoEu(t: string, moment?: string, short = false): string {
  const y = t.slice(0, 4);
  if (moment === 'inicio' && t.length === 4) return `${urteaEu(y)} urtarrilaren 1a`;
  if (moment === 'inicio' && t[5] === 'Q') return `${urteaEu(y)} ${EU_MES[(Number(t[6]) - 1) * 3]}ren 1a`;
  if (t.length === 4) return y;
  if (t[5] === 'Q') return short ? `${y} H${t[6]}` : `${urteaEu(y)} ${t[6]}. hiruhilekoa`;
  if (t[5] === 'S') return short ? `${y} S${t[6]}` : `${urteaEu(y)} ${t[6]}. seihilekoa`;
  const m = EU_MES[Number(t.slice(5, 7)) - 1];
  if (t.length === 7) return short ? `${urteaEu(y)} ${m.slice(0, 3)}.` : `${urteaEu(y)} ${m}`;
  return `${urteaEu(y)} ${m}ren ${egunaEu(Number(t.slice(8, 10)))}`;
}

export const antiguoEu = (p: string) => `Datua: ${p}`;

export type IdiomaPeriodo = 'en' | 'ca' | 'gl' | 'eu';
/** El periodo en la lengua que toca. */
export const periodoLengua = (l: IdiomaPeriodo, t: string, moment?: string, short = false): string =>
  moment === 'curso' && t.length === 4 ? cursoLengua(l, t, short)
  : (l === 'en' ? periodEn(t, moment, short) : l === 'ca' ? periodoCa(t, moment, short) : l === 'gl' ? periodoGl(t, moment, short) : periodoEu(t, moment, short));
/** La etiqueta de un dato que acabó hace más de un año: «Data for 2024», «Dada de 2024», «Dato de 2024», «Datua: 2024». */
export const antiguoLengua = (l: IdiomaPeriodo, p: string) => (l === 'en' ? `Data for ${p}` : l === 'ca' ? antiguoCa(p) : l === 'gl' ? antiguoGl(p) : antiguoEu(p));

/** Un curso escolar: «2024-25» en corto; «2024-25 school year», «curs 2024-25», «curso 2024-25», «2024-25 ikasturtea». */
function cursoLengua(l: IdiomaPeriodo, t: string, short: boolean): string {
  const c = `${t}-${String((Number(t) + 1) % 100).padStart(2, '0')}`;
  if (short) return c;
  return l === 'en' ? `${c} school year` : l === 'ca' ? `curs ${c}` : l === 'gl' ? `curso ${c}` : `${c} ikasturtea`;
}

/** En catalán, «d'11.830 €», «l'1,5 %»: «de», «el», «del» y «al» se apostrofan ante «1» (un) y «11» (onze). */
export const apostrofaCa = (s: string) => s.replace(/\b(de|el|del|al) (?=(?:11(?=[,.\s%]|$)|1(?=[,\s%]|$)))/g, (_, w: string) => ({ de: "d'", el: "l'", del: "de l'", al: "a l'" } as Record<string, string>)[w]);

/** El nombre del mes (1 a 12): «November», «novembre», «novembro», «azaroa». */
export const mesLengua = (l: IdiomaPeriodo, m: number) => (l === 'en' ? MONTHS : l === 'ca' ? CA_MES : l === 'gl' ? GL_MES : EU_MES)[m - 1] ?? '';
