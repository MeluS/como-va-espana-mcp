// Podcast «La semana en datos»: el boletín de los lunes leído en voz alta por dos voces sintéticas de ElevenLabs (Gabo y Laura López).
// El guion sale del mismo número que el correo (buildIssue), así que no hay ninguna cifra que no esté en el boletín.
// Cada bloque lleva dos textos: `texto`, el que se lee en la web (transcripción, con cifras), y `habla`, el que se
// manda a la voz (números en letra, siglas y unidades como se dicen). /podcast/guion.json lo entrega a
// ingest/podcast/episodio.py, que graba el episodio el lunes.
import type { Issue } from './boletin';
import { readData } from './data';

export type Turno = { voz: 'a' | 'b'; texto: string; habla: string };
export type Bloque = { id: string; titulo: string; texto: string; habla: string; turnos: Turno[] };
/** Un dato que suena en el episodio, con su enlace, para la transcripción de la web. */
export type DatoEpisodio = { bloque: string; nombre: string; cifra: string; periodo: string; href: string };
export type Guion = { generado: string; valido_hasta: string; rango: string; titulo: string; asunto: string; bloques: Bloque[]; datos: DatoEpisodio[]; caracteres: number; vacio: boolean };

/** Caracteres de voz por episodio, como mucho (unos 4 minutos; decisión de coste). */
export const TOPE_CARACTERES = 4000;
const MAX_TAMBIEN = 4;
const MAX_FILAS = 4;
const MAX_LEYES = 3;
const MAX_AGENDA = 4;

// ---------- Números en letra ----------
const UNI = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
  'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco',
  'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const DEC = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
const CEN = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];

function hasta999(n: number): string {
  if (n === 100) return 'cien';
  const c = Math.floor(n / 100), r = n % 100;
  const resto = r < 30 ? (r ? UNI[r] : '') : DEC[Math.floor(r / 10)] + (r % 10 ? ` y ${UNI[r % 10]}` : '');
  return [CEN[c], resto].filter(Boolean).join(' ');
}

/** 21 → «veintiuno»; con `apocope`, «veintiún» y «un» (delante de un nombre: «un millón», «veintiún mil»). */
export function enLetras(n: number, apocope = false): string {
  if (!Number.isFinite(n)) return String(n);
  if (n < 0) return `menos ${enLetras(-n, apocope)}`;
  n = Math.floor(n);
  if (n === 0) return 'cero';
  const ap = (s: string) => s.replace(/veintiuno$/, 'veintiún').replace(/(^| )uno$/, '$1un');
  const partes: string[] = [];
  const millones = Math.floor(n / 1e6), miles = Math.floor((n % 1e6) / 1000), resto = n % 1000;
  if (millones >= 1e6) return n.toLocaleString('es-ES');
  if (millones) partes.push(millones === 1 ? 'un millón' : `${enLetras(millones, true)} millones`);
  if (miles) partes.push(miles === 1 ? 'mil' : `${ap(hasta999(miles))} mil`);
  if (resto) partes.push(apocope ? ap(hasta999(resto)) : hasta999(resto));
  return partes.join(' ');
}

/** «3,08» → «tres coma cero ocho»; «57,1» → «cincuenta y siete coma uno»; «19.953.529» → letras. */
export function cifraEnLetras(s: string, apocope = false): string {
  const [ent, dec] = s.replace(/\./g, '').split(',');
  const e = enLetras(Number(ent), apocope && !dec);
  if (!dec) return e;
  const ceros = dec.match(/^0*/)![0].length;
  const resto = dec.slice(ceros);
  if (!resto) return e; // «73,0» se dice «setenta y tres»
  return `${e} coma ${[...Array(ceros).fill('cero'), resto ? enLetras(Number(resto)) : ''].filter(Boolean).join(' ')}`;
}

// ---------- Del texto escrito al hablado ----------
const SIGLAS: [RegExp, string][] = [
  [/\bINE\b/g, 'el ine'], [/\bPVPC\b/g, 'pe uve pe ce'], [/\bOMIE\b/g, 'Omie'], [/\bIPC\b/g, 'i pe ce'], [/\bPIB\b/g, 'pib'],
  [/\bBOE\b/g, 'boe'], [/\bEPA\b/g, 'epa'], [/\bCIS\b/g, 'cis'], [/\bIGAE\b/g, 'igae'], [/\bSEPE\b/g, 'sepe'], [/\bAEAT\b/g, 'a e a te'],
  [/\bCNMC\b/g, 'ce ene eme ce'], [/\bBCE\b/g, 'be ce e'], [/\bFMI\b/g, 'efe eme i'], [/\bOCDE\b/g, 'o ce de e'], [/\bUE\b/g, 'u e'],
  [/\bIMV\b/g, 'ingreso mínimo vital'], [/\bMWh\b/g, 'megavatio hora'], [/\bkWh\b/g, 'kilovatio hora'], [/\b2\.0TD\b/g, 'dos punto cero te de'],
  [/\bAIReF\b/g, 'airef'], [/\bDGT\b/g, 'de ge te'], [/\bCGPJ\b/g, 'ce ge pe jota'], [/\bSAE\b/g, 'sae'],
];
const UNIDADES: [RegExp, string][] = [
  [/€\s*\/\s*MWh/g, 'euros el megavatio hora'], [/€\s*\/\s*litro/g, 'euros el litro'], [/€\s*\/\s*mes/g, 'euros al mes'],
  [/€\s*\/\s*m²/g, 'euros el metro cuadrado'], [/€\s*\/\s*m2\b/g, 'euros el metro cuadrado'], [/€\s*\/\s*año/g, 'euros al año'],
  [/(\d)\s*M\s*€/g, '$1 millones de euros'], [/(\d)\s*mil millones de €/g, '$1 mil millones de euros'], [/(\d) M (?=[a-záéíóú])/g, '$1 millones de '],
  [/(millones|millón|miles) de €/g, '$1 de euros'], [/(\d)\s*€/g, '$1 euros'], [/€/g, 'euros'],
  [/(\d)\s*%/g, '$1 por ciento'], [/\bm²/g, 'metros cuadrados'],
];
// Los nombres que van detrás de un número y se dicen en femenino («veintiuna viviendas»).
const FEMENINO = /^(viviendas?|personas?|pensiones|horas?|semanas?|empresas?|hipotecas?|plazas?|víctimas|defunciones|muertes|compraventas)\b/;

/** El texto que se manda a la voz. */
export function paraHablar(s: string): string {
  let t = ` ${s} `;
  t = t.replace(/[▲▼→·]/g, ' ').replace(/ /g, ' ');
  t = t.replace(/comovaespana\.es/gi, 'comovaespana punto es');
  t = t.replace(/¿Cómo va España\?\.?/g, 'Cómo va España.');
  for (const [re, v] of UNIDADES) t = t.replace(re, v);
  for (const [re, v] of SIGLAS) t = t.replace(re, v);
  // «el el ine» tras un artículo ya escrito
  t = t.replace(/\b(el|del|al|según el) el ine\b/g, (_, a) => `${a} ine`).replace(/\bdel el\b/g, 'del');
  // Horas: «9:00» → «las nueve», «10:15» → «las diez y cuarto».
  t = t.replace(/\b(?:las? )?(\d{1,2}):(\d{2})\b/g, (_, h, m) => {
    const hh = Number(h), mm = Number(m);
    const hs = hh === 1 ? 'la una' : `las ${enLetras(hh)}`;
    return mm === 0 ? hs : mm === 15 ? `${hs} y cuarto` : mm === 30 ? `${hs} y media` : `${hs} y ${enLetras(mm)}`;
  });
  // «1/2026» (número de ley) → «uno barra dos mil veintiséis».
  t = t.replace(/\b(\d+)\/(\d{4})\b/g, (_, a, b) => `${enLetras(Number(a))} barra ${enLetras(Number(b))}`);
  // Cifras: miles con punto y decimales con coma.
  t = t.replace(/(\d{1,3}(?:\.\d{3})+|\d+)(,\d+)?(\s+)?(?=(\S*))/g, (m, ent, dec, esp, sig) => {
    const fem = !dec && FEMENINO.test(sig ?? '');
    const delante = !dec && /^(mil|millones|millón)\b/.test(sig ?? '');
    let w = cifraEnLetras(`${ent}${dec ?? ''}`, delante || (!!esp && /^[a-záéíóúñ]/.test(sig ?? '') && !/^(por|de|del|y|a|en|coma)\b/.test(sig ?? '')));
    if (fem) w = w.replace(/veintiún$/, 'veintiuna').replace(/(^| )un$/, '$1una').replace(/ientos\b/g, 'ientas');
    return w + (esp ?? '');
  });
  // «(avance)» y «(provisional)» se dicen como frase propia, no entre comas.
  t = t.replace(/\s*\(avance\)\s*([.,;:]?)/g, '. Es un avance, un dato adelantado$1 ').replace(/\s*\(provisional\)\s*([.,;:]?)/g, '. Es un dato provisional$1 ');
  t = t.replace(/\.\s*([.,;:])/g, '.');
  for (const f of ['. Es un avance, un dato adelantado.', '. Es un dato provisional.']) {
    const i = t.indexOf(f);
    if (i >= 0) t = t.slice(0, i + f.length) + t.slice(i + f.length).split(f).join('.');
  }
  t = t.replace(/\(([^)]*)\)/g, ', $1,').replace(/\s+,/g, ',').replace(/,\s*([.,])/g, '$1').replace(/\s{2,}/g, ' ');
  return t.trim();
}

// ---------- El guion ----------
const DIAS: Record<string, string> = { Lun: 'el lunes', Mar: 'el martes', 'Mié': 'el miércoles', Jue: 'el jueves', Vie: 'el viernes', 'Sáb': 'el sábado', Dom: 'el domingo' };
const frasesDe = (s: string) => s.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚ¿«])/).map((x) => x.trim()).filter(Boolean);
// Solo baja la inicial si la segunda letra es minúscula: «IPC» y «PIB» se quedan como están.
const minus = (s: string) => (s && !/^.[A-ZÁÉÍÓÚ]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
const numEs = (x: string) => Number(x.replace(/\./g, '').replace(',', '.'));
const decimales = (x: string) => (x.split(',')[1] ?? '').length;
/** «El 1 de octubre de 2025, el dato era de 19.709.515 hogares.» detrás del dato de ahora → se dice la diferencia:
 *  «Son 244.014 hogares más que el 1 de octubre de 2025, cuando el dato era de 19.709.515 hogares.»
 *  Así nadie tiene que restar dos cifras gigantes de oído. Si no casan las unidades, se deja la frase como estaba. */
export function conDiferencia(ahora: string, antes: string): string {
  const m = /^(.*?), el dato era de ([\d.,]+)\s*(.*?)(\s*\((?:provisional|avance)\))?\.$/.exec(antes);
  if (!m) return antes;
  const [, cuando, previo, unidad] = m;
  const esc = unidad.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
  const a = new RegExp(`([\\d.,]*\\d)\\s*${esc}(?=[\\s.,(]|$)`).exec(ahora);
  if (!a) return antes;
  const dec = Math.max(decimales(a[1]), decimales(previo));
  const dif = Math.round((numEs(a[1]) - numEs(previo)) * 10 ** dec) / 10 ** dec;
  const porc = /^(%|por ciento)$/.test(unidad);
  const u = porc ? (Math.abs(dif) === 1 ? 'punto' : 'puntos') : unidad;
  const cifra = Math.abs(dif).toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: true });
  const fecha = minus(cuando);
  const era = unidad ? `${previo} ${unidad}` : previo;
  if (!dif) return `Igual que ${fecha}.`;
  return `${dif === 1 || dif === -1 ? 'Es' : 'Son'} ${cifra}${u ? ` ${u}` : ''} ${dif > 0 ? 'más' : 'menos'} que ${fecha}, cuando el dato era de ${era}.`;
}
/** Frases de un dato con la del año anterior convertida en diferencia. */
const frasesHabladas = (s: string) => { const fr = frasesDe(s); return fr.map((f, i) => (i && /, el dato era de /.test(f) ? conDiferencia(fr[0], f) : f)); };
const trimestre = (p: string) => /^(primer|segundo|tercer|cuarto) trimestre|^(primer|segundo) semestre/.test(p);
/** «Tercer trimestre de 2026» → «en el tercer trimestre de 2026»; «Octubre de 2026» → «en octubre de 2026». */
const enPeriodo = (p: string) => { const q = minus(p); return trimestre(q) ? `en el ${q}` : `en ${q}`; };
const dePeriodo = (p: string) => { const q = minus(p); return trimestre(q) ? `del ${q}` : `de ${q}`; };
const sinPunto = (s: string) => s.replace(/[.\s]+$/, '');
const fuenteCorta = (s: string) => s.split(',')[0].split('(')[0].trim();
const conArticulo = (f: string) => {
  if (/^(INE|SEPE|Banco|Ministerio|CIS|BCE|Instituto|Consejo|Observatorio|Gobierno|Servicio)/.test(f)) return `el ${f}`;
  if (/^(Seguridad|Agencia|AEAT|Intervención|IGAE|CNMC|Dirección|Comisión|Red|Tesorería|Plataforma)/.test(f)) return `la ${f}`;
  return f;
};
// «▲ Sube 15,5 %» → «sube un 15,5 % en un año»; «▼ Baja 0,9 puntos» → «baja 0,9 puntos en un año».
function cambioHablado(delta: string): string {
  const d = delta.replace(/[▲▼]\s*/g, '').trim();
  if (!d) return '';
  const m = /^(Sube|Baja)\s+(.*)$/.exec(d);
  if (!m) return minus(d);
  const resto = m[2].replace(/^(\d[\d.,]*\s*%)/, 'un $1');
  return `${minus(m[1])} ${resto}${/en un año|doce meses/.test(resto) ? '' : ' en un año'}`;
}

/** Las dos voces del episodio: «a», Gabo; «b», Laura López (ElevenLabs). Se turnan para que no suene todo igual. */
export type Voz = 'a' | 'b';
type T = [Voz, string, string?];
// Con el modelo v3, una etiqueta entre corchetes al principio da el tono (no se lee en voz alta).
function bloque(id: string, titulo: string, turnos: T[]): Bloque {
  const ts = turnos.filter(([, t]) => t).map(([voz, texto, tono]) => ({ voz, texto, habla: `${tono ? `[${tono}] ` : ''}${paraHablar(texto)}` }));
  return { id, titulo, texto: ts.map((t) => t.texto).join(' '), habla: ts.map((t) => t.habla).join(' '), turnos: ts };
}
const otra = (v: Voz): Voz => (v === 'a' ? 'b' : 'a');

export function guionDe(n: Issue, asunto = n.subject): Guion {
  const bloques: Bloque[] = [];
  const datos: DatoEpisodio[] = [];
  const titulo = `La semana en datos. ${n.range}`;
  // Cada voz lleva un bloque entero (todos sus datos) y la otra el siguiente: nunca se completan la una a la otra.
  let v: Voz = 'b';
  const turno = (): Voz => { const x = v; v = otra(v); return x; };
  bloques.push(bloque('apertura', 'Apertura', [
    ['a', `Esto es «La semana en datos», de ¿Cómo va España?. ${n.range}. Las cifras oficiales de la semana, cada una con su fecha y su fuente, y sin opinión. Nuestras voces están generadas con inteligencia artificial; los datos, no.`, 'warmly'],
  ]));

  const [lead, ...otros] = n.points;
  if (lead) {
    const fr = frasesHabladas(lead.text);
    const partes = [fr[0], ...fr.slice(1, 3)];
    if (lead.record) partes.push(`Es el ${minus(sinPunto(lead.record))}.`);
    partes.push(`Lo publica ${conArticulo(fuenteCorta(lead.source.name))}.`);
    datos.push({ bloque: 'cifra', nombre: cap1(lead.what), cifra: lead.num, periodo: lead.period, href: lead.href });
    bloques.push(bloque('cifra', 'La cifra de la semana', [[turno(), `Empezamos con la cifra de la semana. ${partes.join(' ')}`, 'serious']]));
  }
  if (otros.length) {
    const voz = turno();
    const turnos: T[] = [];
    otros.slice(0, MAX_TAMBIEN).forEach((p, i) => {
      datos.push({ bloque: 'tambien', nombre: cap1(p.what), cifra: p.num, periodo: p.period, href: p.href });
      const fr = frasesHabladas(p.text);
      const extra = p.change && !/dato era|más que|menos que|Igual que/.test(fr.slice(1, 2).join(' ')) ? ` ${cap1(cambioHablado(p.change))}.` : '';
      const cuerpo = `${fr[0]}${fr[1] && /dato era|antes|^Igual que/.test(fr[1]) ? ` ${fr[1]}` : ''}${extra}`;
      // La fuente cierra la misma frase del dato («…, según el INE.»), no queda suelta.
      turnos.push([voz, `${i === 0 ? 'También esta semana. ' : ''}${sinPunto(cuerpo)}, según ${conArticulo(fuenteCorta(p.source.name))}.`, i === 0 ? 'curious' : undefined]);
    });
    bloques.push(bloque('tambien', 'También esta semana', turnos));
  }
  if (n.luz) {
    const l = n.luz;
    const media = minus(l.period).replace(/^media /, '');
    datos.push({ bloque: 'luz', nombre: l.what, cifra: l.value, periodo: l.period, href: l.href });
    bloques.push(bloque('luz', 'La luz', [
      [turno(), `Y la luz. La tarifa regulada, el PVPC, costó de media ${l.value} en su término de energía, ${media}.${l.change ? ` ${cap1(cambioHablado(l.change).replace(/ en un año$/, ''))}.` : ''} Sin impuestos, y la factura depende también de la potencia y de a qué horas se consume.`, 'curious'],
    ]));
  }
  if (n.rows.length) {
    const voz = turno();
    const turnos: T[] = [];
    n.rows.slice(0, MAX_FILAS).forEach((r, i) => {
      datos.push({ bloque: 'publicado', nombre: r.name, cifra: r.value, periodo: r.period, href: r.href });
      const c = r.delta ? `, y ${cambioHablado(r.delta)}` : '';
      const rec = r.record ? `. ${sinPunto(r.record)}` : '';
      turnos.push([voz, `${i === 0 ? 'Más datos publicados esta semana. ' : ''}${r.name}: ${r.value} ${enPeriodo(r.period)}${c}${rec}.`]);
    });
    const mas = n.rows.length + n.more - Math.min(n.rows.length, MAX_FILAS);
    if (mas > 0) turnos[turnos.length - 1][1] += ` Y ${mas} más en la web, en novedades.`;
    bloques.push(bloque('publicado', 'Publicado esta semana', turnos));
  }
  if (n.laws.length) {
    const leyes = n.laws.slice(0, MAX_LEYES).map((l) => `${sinPunto(cortaLey(l.title))}, del ${l.date}.`);
    bloques.push(bloque('leyes', 'Leyes nuevas', [[turno(), `En el Boletín Oficial del Estado. ${leyes.join(' ')}`]]));
  }
  if (n.agenda.length) {
    const ag = n.agenda.slice(0, MAX_AGENDA).map((a) => {
      const [d, num] = a.day.split(' ');
      const quien = a.sub.split(' · ')[0];
      const de = a.sub.split(' · ')[1];
      return `${cap1(DIAS[d] ?? d)} ${num}, a las ${a.time}, ${quien ? conArticulo(quien) : 'se'} publica ${minus(a.name)}${de ? ` ${dePeriodo(de)}` : ''}.`;
    });
    bloques.push(bloque('agenda', 'Próximos días', [[turno(), `Lo que llega en los próximos días, en hora peninsular. ${ag.join(' ')}`, 'curious']]));
  }
  bloques.push(bloque('cierre', 'Cierre', [
    [turno(), 'Cada cifra, con su gráfica y su fuente, está en comovaespana.es. Y si lo prefieres por escrito, el boletín llega cada lunes al correo. Hasta la semana que viene.', 'warmly'],
  ]));

  // Si pasa del tope, se quitan filas del final de «Publicado» y después la agenda.
  let g: Guion = { generado: n.generated, valido_hasta: n.valid_until, rango: n.range, titulo, asunto, bloques, datos, caracteres: 0, vacio: n.empty };
  g.caracteres = bloques.reduce((s, b) => s + b.habla.length, 0);
  for (const quitar of ['leyes', 'agenda', 'publicado']) {
    if (g.caracteres <= TOPE_CARACTERES) break;
    g.bloques = g.bloques.filter((b) => b.id !== quitar);
    g.caracteres = g.bloques.reduce((s, b) => s + b.habla.length, 0);
  }
  const quedan = new Set(g.bloques.map((b) => b.id));
  g.datos = datos.filter((d) => quedan.has(d.bloque));
  return g;
}

function cap1(s: string) { return s ? s[0].toUpperCase() + s.slice(1) : s; }
// «Ley 5/2026, de 3 de diciembre, por la que se modifica…» → hasta la primera coma tras «por la que»… se deja corto.
function cortaLey(t: string) {
  const m = /^(.*?),\s*de \d{1,2} de [a-z]+,\s*(.*)$/i.exec(t);
  const cuerpo = m ? `${m[1]}, ${m[2]}` : t;
  return cuerpo.length > 220 ? `${cuerpo.slice(0, cuerpo.lastIndexOf(' ', 200))}…` : cuerpo;
}


// ---------- Los episodios publicados (data/podcast/episodios.json, lo escribe ingest/podcast/episodio.py) ----------

export type Capitulo = { id: string; titulo: string; inicio: number };
export type Episodio = {
  numero: number; fecha: string; publicado: string; boletin: string; rango: string; titulo: string; audio: string; bytes: number;
  duracion: number; caracteres: number; voz: string; modelo: string; capitulos: Capitulo[]; bloques: { id: string; titulo: string; texto: string }[];
  datos: DatoEpisodio[];
};

export const PODCAST = {
  titulo: 'La semana en datos',
  descripcion: 'Las cifras oficiales de la semana en España, cada una con su fecha y su fuente, y sin opinión. El boletín de los lunes de ¿Cómo va España?, leído en unos cuatro minutos. Las voces son sintéticas (ElevenLabs); los datos, no.',
  portada: 'https://comovaespana.es/podcast/portada.jpg',
  feed: 'https://comovaespana.es/podcast/feed.xml',
  // Se rellenan cuando el podcast esté dado de alta en cada plataforma.
  plataformas: [] as { nombre: string; url: string }[],
};

export function loadEpisodios(): Episodio[] {
  const d = readData('podcast/episodios.json') as { episodios?: Episodio[] } | null;
  return [...(d?.episodios ?? [])].sort((a, b) => b.numero - a.numero);
}

/** 259.6 → «4:19»; 3725 → «1:02:05». */
export function minutos(s: number): string {
  const t = Math.round(s), h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), x = t % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}` : `${m}:${String(x).padStart(2, '0')}`;
}
