// Las cuatro cifras de un lugar de «Lo tuyo» (las del widget, worker/widget-lugar.js, que llegan en castellano) en
// inglés, catalán, gallego o euskera. Se traduce lo que tiene forma conocida («78.414 habitantes», «noviembre de 2026»,
// «+251 personas en un año», «España: 1.184 €»…); lo que no, se queda en castellano y lo dice (`es`). Sin más
// dependencias: lo usa el navegador. Textos en src/i18n/paginas/lo-tuyo.ts.
import { CIFRAS_LUGAR_L } from '../i18n/paginas/lo-tuyo';
import { numeroL } from './cifras-lengua';
import { periodoLengua, antiguoLengua } from './periodos-lengua';

type L4 = 'en' | 'ca' | 'gl' | 'eu';
const K: Record<L4, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const TRIM = ['primer', 'segundo', 'tercer', 'cuarto'];

/** «78.414» o «−0,9» escrito en la lengua (con los mismos decimales y el mismo signo). */
export function numeroEnLengua(l: L4, es: string): string {
  const m = /^([+−-]?)([\d.]+)(?:,(\d+))?$/.exec(es.trim());
  if (!m) return es;
  const v = Number(m[2].replace(/\./g, '') + (m[3] ? `.${m[3]}` : ''));
  return `${m[1]}${numeroL(l, v, m[3]?.length ?? 0)}`;
}

/** «noviembre de 2026» → «2026-11», «tercer trimestre de 2026» → «2026-Q3», «2026» → «2026»; si no, null. */
export function periodoDeTexto(es: string): string | null {
  const s = es.trim().toLowerCase();
  if (/^\d{4}$/.test(s)) return s;
  let m = /^([a-z]+) de (\d{4})$/.exec(s);
  if (m && MESES.includes(m[1])) return `${m[2]}-${String(MESES.indexOf(m[1]) + 1).padStart(2, '0')}`;
  m = /^([a-z]+) trimestre de (\d{4})$/.exec(s);
  if (m && TRIM.includes(m[1])) return `${m[2]}-Q${TRIM.indexOf(m[1]) + 1}`;
  return null;
}

/** «858 € al mes» → «€858 a month»; «3.611 personas» → «3,611 people». */
export function cifraConUnidad(l: L4, es: string): string | null {
  const m = /^([+−-]?[\d.]+(?:,\d+)?)(?: (.+))?$/.exec(es.trim());
  if (!m) return null;
  if (!m[2]) return numeroEnLengua(l, m[1]);
  if (m[2] === '€') return l === 'en' ? `€${numeroEnLengua(l, m[1])}` : `${numeroEnLengua(l, m[1])} €`;
  const u = CIFRAS_LUGAR_L.unidades[m[2]]?.[K[l]];
  if (!u) return null;
  // En inglés el euro va delante: «€858 a month».
  return l === 'en' && u.startsWith('€ ') ? `€${numeroEnLengua(l, m[1])} ${u.slice(2)}` : `${numeroEnLengua(l, m[1])} ${u}`;
}

const pct = (l: L4, x: string) => { const n = numeroEnLengua(l, x); return l === 'en' ? `${n}%` : l === 'eu' ? `% ${n}` : `${n} %`; };
const fill = (s: string, m: Record<string, string>) => s.replace(/\{(\w+)\}/g, (y, k) => m[k] ?? y);

/** Un trozo del detalle («−0,9 % desde 2016», «Hace un año: 3.360 personas»…) en la lengua, o null si no tiene forma conocida. */
function trozo(l: L4, es: string): string | null {
  const T = CIFRAS_LUGAR_L;
  let m = /^([+−-][\d.,]+) % desde (\d{4})$/.exec(es);
  if (m) return fill(T.desde[K[l]], { x: pct(l, m[1]), y: m[2] });
  m = /^(.+) en un año$/.exec(es);
  if (m) { const c = cifraConUnidad(l, m[1]); return c ? fill(T.enUnAno[K[l]], { x: c }) : null; }
  m = /^Hace un año: (.+)$/.exec(es);
  if (m) { const c = cifraConUnidad(l, m[1]); return c ? fill(T.haceUnAno[K[l]], { x: c }) : null; }
  m = /^España: (.+)$/.exec(es);
  if (m) { const c = cifraConUnidad(l, m[1]); return c ? fill(T.espana[K[l]], { x: c }) : null; }
  m = /^Dato de (.+)$/.exec(es);
  if (m) return fill(T.datoDe[K[l]], { x: m[1] });
  if (es === 'según el Índice Inmobiliario Fotocasa') return T.fotocasa[K[l]];
  return null;
}

export type CifraLugar = { indicador: string; nombre: string; cifra: string; periodo: string; antiguo: boolean; detalle: string; fuente: string };
/** La cifra en la lengua; `es` dice qué partes se han quedado en castellano. */
export function cifraLugarL(l: L4, c: CifraLugar) {
  const nombre = CIFRAS_LUGAR_L.nombres[c.indicador]?.[K[l]];
  const cifra = cifraConUnidad(l, c.cifra);
  const t = periodoDeTexto(c.periodo);
  const per = t ? periodoLengua(l, t) : null;
  const trozos = c.detalle ? c.detalle.split(' · ').map((x) => trozo(l, x)) : [];
  const detalle = trozos.every(Boolean) ? trozos.join(' · ') : null;
  return {
    nombre: nombre ?? c.nombre, cifra: cifra ?? c.cifra, detalle: detalle ?? c.detalle,
    periodo: per ? (c.antiguo && t!.length === 4 ? antiguoLengua(l, per) : per) : c.periodo,
    es: { nombre: !nombre, cifra: !cifra, periodo: !per, detalle: detalle === null },
  };
}

/** El tipo del lugar («municipio», «provincia», «comunidad») en la lengua. */
export const tipoLugarL = (l: L4, tipo: string) => CIFRAS_LUGAR_L.tipos[tipo.toLowerCase()]?.[K[l]] ?? tipo;
