// «Reto con tu municipio» en inglés, catalán, gallego y euskera. worker/mcp/reto-municipio.js elige las preguntas y
// hace las comparaciones con las cifras en castellano (la ficha de `consultarTerritorio`) y guarda lo que ha decidido
// (`RetoValores`); aquí solo se escribe en la lengua. Las cifras se reescriben por su forma («37.075 habitantes (2026)»,
// «+4,2 % desde 2016», «Por encima del 75 % de los 8.052 municipios de España con dato»…); si una no tiene forma
// conocida, se queda en castellano (la prueba de traducciones.test.mjs lo vigila). Textos en src/i18n/paginas/reto.ts.
import { RETO_TX, type TextosReto } from '../i18n/paginas/reto';
import { provinciaL, municipioHrefL } from '../i18n/territorios';
import { numeroL } from './cifras-lengua';
import { periodoLengua, antiguoLengua, deCa } from './periodos-lengua';
import { numeroEnLengua, periodoDeTexto } from './lo-tuyo-lengua';

type L4 = 'en' | 'ca' | 'gl' | 'eu';
type Cmp = 'mas' | 'menos' | 'igual';

export type RetoValor =
  | { k: 'pob'; dato: string; cambio?: string; gana: boolean; prov?: { pv: number; a: string; b: string; cmp: Cmp | null }; fuente?: string }
  | { k: 'edad-media' | 'mayores-65-pct' | 'renta-media' | 'viviendas-turisticas-pct'; dato: string; espana?: string; cmp: Cmp | null; en_espana?: string; antiguedad: boolean; fuente?: string }
  | { k: 'paro'; dato: string; ph?: string; cambio?: string; a: number; b: number; cmp: Cmp | null; fuente?: string }
  | { k: 'alquiler'; piso: string; periodo: string; lugar: string; espana: number; mas: boolean; fuente?: string };

export type RetoValores = {
  nombre: string; codigo: string; provincia?: string; enlace: string;
  retos: RetoValor[];
  tabla: Record<string, { texto: string; periodo: string; por_cada_100_habitantes?: string; dato_de?: string; alquiler?: { piso: string; periodo: string } }>;
};

const fill = (s: string, m: Record<string, string>) => s.replace(/\{(\w+)\}/g, (y, k) => m[k] ?? y);
/** En gallego, el artículo de un nombre se contrae: «de A Coruña» → «da Coruña», «en O Porriño» → «no Porriño». */
const CONTRAE: Record<string, string> = { 'de A': 'da', 'de O': 'do', 'de As': 'das', 'de Os': 'dos', 'en A': 'na', 'en O': 'no', 'en As': 'nas', 'en Os': 'nos' };
export const contraeGl = (s: string) => s.replace(/\b(de|en) (A|O|As|Os) (?=[A-ZÁÉÍÓÚÑ])/g, (x, p: string, a: string) => `${CONTRAE[`${p} ${a}`]} `);
const pct = (T: TextosReto, x: string) => fill(T.pct, { x });

/** «21,8 % de la población» o «1.184 € al mes» en la lengua; null si la unidad no se conoce. */
function cifraL(l: L4, es: string): string | null {
  const m = /^([+−-]?[\d.]+(?:,\d+)?)\s*(.*)$/.exec(es.trim());
  if (!m) return null;
  const u = RETO_TX[l].unidades[m[2]];
  return u ? fill(u, { x: numeroEnLengua(l, m[1]) }) : null;
}
/** Un periodo en castellano («mayo de 2026», «2024») en la lengua; null si no tiene forma conocida. */
function periodoL(l: L4, es: string): string | null {
  const t = periodoDeTexto(es);
  return t ? periodoLengua(l, t) : null;
}
/** «37.075 habitantes (2026)» en la lengua, o el texto en castellano si alguna parte no tiene forma conocida. */
export function datoRetoL(l: L4, es: string): { texto: string; periodo: string; t: string | null; ok: boolean } {
  const m = /^(.*?) \(([^()]+)\)$/.exec(es.trim());
  const c = m ? cifraL(l, m[1]) : null;
  const p = m ? periodoL(l, m[2]) : null;
  if (!m || !c || !p) return { texto: es, periodo: m?.[2] ?? '', t: null, ok: false };
  return { texto: `${c} (${p})`, periodo: p, t: periodoDeTexto(m[2]), ok: true };
}
/** «Por encima del 75 % de los 8.052 municipios de España con dato» en la lengua (null si no tiene esa forma). */
export function enEspanaL(l: L4, es: string): string | null {
  const T = RETO_TX[l];
  const m = /^Por (encima|debajo) del (\d+) % de los ([\d.]+) municipios de España con dato(, en parados por habitante)?$/.exec(es.trim());
  if (!m) return null;
  return fill(m[1] === 'encima' ? T.enEspana.encima : T.enEspana.debajo, { p: pct(T, m[2]), x: numeroEnLengua(l, m[3]) }) + (m[4] ? T.enEspana.porHab : '');
}
/** «+4,2 % desde 2016» en la lengua (null si no tiene esa forma). */
export function desdeL(l: L4, es: string): string | null {
  const m = /^([+−-]?[\d.]+(?:,\d+)?) % desde (\d{4})$/.exec(es.trim());
  return m ? fill(RETO_TX[l].desde, { x: pct(RETO_TX[l], numeroEnLengua(l, m[1])), p: m[2] }) : null;
}
/** «+65 personas en un año» (o «Igual que hace un año») como frase del cambio en la lengua. */
export function cambioParoL(l: L4, es: string): string | null {
  const T = RETO_TX[l];
  if (es.trim() === 'Igual que hace un año') return T.igualAno;
  const m = /^([+−-][\d.]+) personas en un año$/.exec(es.trim());
  return m ? fill(T.paro.cambio, { x: fill(T.personasAno, { x: numeroEnLengua(l, m[1]) }) }) : null;
}
/** «3,4 (España: 4,9)» en la lengua. */
export function porCienL(l: L4, es: string): string | null {
  const m = /^([\d.]+(?:,\d+)?) \(España: ([\d.]+(?:,\d+)?)\)$/.exec(es.trim());
  return m ? fill(RETO_TX[l].porCien, { x: numeroEnLengua(l, m[1]), p: numeroEnLengua(l, m[2]) }) : null;
}
const fuenteL = (l: L4, f?: string) => (f ? RETO_TX[l].fuentes[f] ?? f : f);

/** El reto entero en la lengua, con la misma forma que el de castellano. */
export function retoLengua(l: L4, v: RetoValores) {
  const T = RETO_TX[l];
  const n = v.nombre, dn = deCa(n);
  const provCod = v.codigo.slice(0, 2);
  const provL = v.provincia ? provinciaL(l, provCod, v.provincia) : undefined;
  const lugarL = (x: string) => (x === n ? n : x === v.provincia ? provL! : x === 'España' ? T.espana : x);
  const slug = /\/municipio\/([^/]+)\/$/.exec(v.enlace)?.[1];
  const enlace = slug ? `https://comovaespana.es${municipioHrefL(l, slug)}` : v.enlace;
  const retos: Record<string, unknown>[] = [];
  for (const r of v.retos) {
    if (r.k === 'pob') {
      const d = datoRetoL(l, r.dato);
      let respuesta = r.cambio ? fill(r.gana ? T.pob.gana : T.pob.pierde, { x: desdeL(l, r.cambio) ?? r.cambio }) : T.pob.sinCambio;
      if (r.prov) {
        const ano = (s: string) => /(\d{4})\s*$/.exec(s)?.[1] ?? s;
        const x = pct(T, `${r.prov.pv >= 0 ? '+' : '−'}${numeroL(l, Math.abs(r.prov.pv), 1)}`);
        respuesta += ` ${fill(T.pob.provincia, { p: provL ?? '', dp: deCa(provL ?? ''), x, a: ano(r.prov.a), b: ano(r.prov.b) })}`;
        if (r.prov.cmp) respuesta += ` ${fill(T.pob.cambio[r.prov.cmp], { n, dn })}`;
      }
      retos.push({ pregunta: fill(T.pob.pregunta, { n }), dato: d.texto, respuesta, fuente: fuenteL(l, r.fuente) });
    } else if (r.k === 'paro') {
      const ph = r.ph ? porCienL(l, r.ph) ?? r.ph : undefined;
      const partes = [r.cambio ? cambioParoL(l, r.cambio) ?? '' : ''];
      partes.push(r.ph && Number.isFinite(r.b) && r.cmp ? `${fill(T.paro.r[r.cmp], { a: numeroL(l, r.a, 1), b: numeroL(l, r.b, 1) })} ${T.paro.divide}` : T.paro.divide);
      retos.push({ pregunta: fill(T.paro.pregunta, { n }), dato: datoRetoL(l, r.dato).texto, ...(ph ? { por_cada_100_habitantes: ph } : {}), respuesta: partes.filter(Boolean).join(' '), fuente: fuenteL(l, r.fuente) });
    } else if (r.k === 'alquiler') {
      const piso = cifraL(l, r.piso) ?? r.piso, per = periodoL(l, r.periodo) ?? r.periodo, donde = lugarL(r.lugar);
      const es = Number.isFinite(r.espana) ? cifraL(l, `${String(Math.round(r.espana)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} € al mes`)! : null;
      retos.push({
        pregunta: fill(T.alquiler.pregunta, { n: donde }),
        dato: `${piso} (${per}), ${T.fotocasa}${r.lugar !== n ? fill(T.datoDe, { p: donde }) : ''}`,
        ...(es ? { espana: es } : {}),
        respuesta: [T.alquiler.anuncios, es ? `${fill(T.alquiler.espana, { x: es })} ${fill(r.mas ? T.alquiler.mas : T.alquiler.menos, { p: donde })}` : ''].filter(Boolean).join(' '),
        fuente: T.fotocasaFuente,
      });
    } else {
      const d = datoRetoL(l, r.dato);
      const P = r.k === 'edad-media' ? T.edad : r.k === 'mayores-65-pct' ? T.mayores : r.k === 'viviendas-turisticas-pct' ? T.turisticas : null;
      const frase = r.espana && r.cmp ? (P ? P.r[r.cmp] : r.cmp === 'menos' ? T.renta.debajo : T.renta.encima) : null;
      const en = r.en_espana ? enEspanaL(l, r.en_espana) : null;
      const pregunta = fill((P ?? T.renta).pregunta, { n, dn });
      retos.push({
        pregunta, dato: d.texto, ...(r.espana ? { espana: cifraL(l, r.espana) ?? r.espana } : {}),
        respuesta: [frase, en ? `${en}.` : ''].filter(Boolean).join(' ') || T.sinEspana,
        ...(r.antiguedad && d.t ? { antiguedad: fill(T.antiguo, { p: antiguoLengua(l, periodoLengua(l, d.t)), t: periodoLengua(l, d.t) }) } : {}),
        fuente: fuenteL(l, r.fuente),
      });
    }
  }
  const tabla: Record<string, Record<string, string>> = {};
  for (const [k, x] of Object.entries(v.tabla)) {
    if (x.alquiler) {
      const per = periodoL(l, x.alquiler.periodo) ?? x.alquiler.periodo;
      tabla[k] = { texto: `${cifraL(l, x.alquiler.piso) ?? x.alquiler.piso} (${per}), ${T.fotocasa}`, periodo: per, ...(x.dato_de ? { dato_de: lugarL(x.dato_de) } : {}) };
      continue;
    }
    const d = datoRetoL(l, x.texto);
    tabla[k] = { texto: d.texto, periodo: d.periodo, ...(x.por_cada_100_habitantes ? { por_cada_100_habitantes: porCienL(l, x.por_cada_100_habitantes) ?? x.por_cada_100_habitantes } : {}) };
  }
  if (l === 'gl') for (const x of retos) for (const k of ['pregunta', 'dato', 'respuesta'] as const) x[k] = contraeGl(String(x[k]));
  return {
    municipio: n, codigo_ine: v.codigo, ...(provL ? { provincia: provL } : {}), enlace_ficha: enlace,
    retos, tabla, para_la_clase: T.paraLaClase, nota: T.nota,
  };
}
