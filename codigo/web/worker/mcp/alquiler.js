// El alquiler en el servidor MCP: la referencia de ¿Cómo va España? es el Índice Inmobiliario Fotocasa (lo que
// piden hoy los anuncios), con idealista al lado. El dato oficial (SERPAVI) llega con unos dos años de retraso y
// mide contratos firmados: se sigue dando, pero como mención. Decisión (3-12-2026). Los dos portales
// dieron permiso por escrito para reproducir sus cifras citando la fuente y el periodo y enlazando su página: cada
// cifra lleva «según…», su periodo, `fuente` con la dirección que pide cada uno y `como_citar`. No es oficial.
import { fmtNumber, periodOf } from '../../src/lib/format.ts';
import { SITE, SITE_NAME } from '../../src/lib/reuse.ts';
import { cargar } from './datos.js';
import { VIA, abs } from './comun.js';

/** Los datos oficiales del alquiler (con retraso): se dan, pero con `alquiler_anunciado` delante y una nota. */
export const ALQUILER = new Set(['alquiler-medio', 'alquiler-m2', 'precio-alquiler', 'alquiler-indice']);
/** Los del alquiler anunciado, ya en el catálogo (8-12-2026): llevan también `alquiler_anunciado`, con los dos portales. */
export const ANUNCIOS = new Set(['alquiler-piso-fotocasa', 'alquiler-piso-idealista', 'alquiler-fotocasa', 'alquiler-idealista']);
const FC = 'Índice Inmobiliario Fotocasa';
const mes = (t) => periodOf(null, t);
const eur = (v, d = 2) => `${fmtNumber(v, d)} €/m² al mes`;
const pct = (v) => `${v >= 0 ? '+' : '−'}${fmtNumber(Math.abs(v), 1)} %`;

/** Serie de Fotocasa de un nivel, como [{t, v}]. */
const serieDe = (fc, arr) => (arr ?? []).map((v, k) => ({ t: fc.p[k], v })).filter((x) => x.v != null);
const haceUnAnio = (pts, t) => pts.find((x) => x.t === `${Number(t.slice(0, 4)) - 1}${t.slice(4)}`) ?? null;

/**
 * El alquiler anunciado de un lugar según Fotocasa e idealista. `nivel` es 'es', 'ccaa', 'prov' o 'muni'.
 * Si Fotocasa no da ese municipio, se usa su provincia (o su comunidad) y se dice. Devuelve null si no hay datos.
 */
export async function alquilerAnunciado(ctx, nivel, codigo = '', nombre = 'España', href = null) {
  const fc = await cargar(ctx, '/alquiler-fotocasa.json');
  if (!fc?.p?.length) return null;
  let lv = nivel; let cd = codigo; let donde = nombre; let nota = null;
  const tiene = (k, c) => (fc[k]?.[c] ?? []).some((v) => v != null);
  let pvNombre = null;
  if (nivel === 'muni' && !fc.muni?.[codigo]) {
    const P = await cargar(ctx, '/mcp-datos/territorios/prov.json');
    const pv = codigo.slice(0, 2);
    const prov = P?.regions[pv];
    pvNombre = prov?.n ?? null;
    if (tiene('prov', pv)) { lv = 'prov'; cd = pv; donde = prov?.n ?? pv; nota = `Fotocasa no da ${nombre} en su nota mensual: es el dato de la provincia de ${donde}.`; }
    else if (prov?.c && tiene('ccaa', prov.c)) { lv = 'ccaa'; cd = prov.c; donde = prov.p ?? prov.c; nota = `Fotocasa no da ${nombre} en su nota mensual: es el dato de ${donde}.`; }
    else { lv = 'es'; cd = ''; donde = 'España'; nota = `Fotocasa no da ${nombre} en su nota mensual: es el dato de toda España.`; }
  } else if (nivel !== 'es' && nivel !== 'muni' && !tiene(nivel, codigo)) {
    lv = 'es'; cd = ''; donde = 'España'; nota = `Fotocasa no da ${nombre} en su nota mensual: es el dato de toda España.`;
  }
  const es = serieDe(fc, fc.es);
  let last; let anual = null; let antes = null;
  if (lv === 'muni') {
    const m = fc.muni[cd];
    last = { t: m.t, v: m.v }; anual = m.ya;
  } else {
    const pts = lv === 'es' ? es : serieDe(fc, fc[lv][cd]);
    last = pts[pts.length - 1];
    antes = haceUnAnio(pts, last.t);
    anual = antes ? (last.v / antes.v - 1) * 100 : (fc[`${lv}_var`]?.[cd] ?? null);
  }
  const enlace = nivel === 'es' || !href ? `${SITE}/vivienda/#anuncios`
    : nivel !== 'muni' || href.startsWith('/municipio/') ? `${abs(href)}#alquiler-anunciado` : `${SITE}/vivienda/#anuncios`;
  const deEs = lv !== 'es' ? es.find((x) => x.t === last.t) : null;
  const segunFotocasa = {
    lugar: donde,
    valor: last.v, unidad: '€/m² al mes', periodo: mes(last.t),
    texto: `${eur(last.v)} (${mes(last.t)}), según el ${FC}`,
    ...(anual != null ? { variacion_anual: `${pct(anual)} en un año` } : {}),
    ...(antes ? { hace_un_anio: `${eur(antes.v)} (${mes(antes.t)})` } : {}),
    // En los municipios la variación es la que publica Fotocasa en su nota; la serie de la web empieza más tarde, y su
    // primer dato no es el de un año antes (el chat los juntaba como si lo fuera).
    ...(lv === 'muni' && anual != null ? { variacion_anual_frente_a: `${mes(last.t.replace(/^\d{4}/, (a) => String(Number(a) - 1)))}, según la nota de Fotocasa; esa cifra de partida no se publica para este municipio, así que no la des ni uses otra en su lugar` } : {}),
    piso_de_80_m2: `${fmtNumber(Math.round(last.v * 80), 0)} € al mes`,
    ...(deEs ? { espana: `${eur(deEs.v)} (${mes(deEs.t)})` } : {}),
    ...(nota ? { aviso: nota } : {}),
    oficial: false,
    medida: 'Precio medio del alquiler anunciado en Fotocasa, en € por m² al mes. Es lo que piden los anuncios, no lo que se firma.',
    fuente: { nombre: FC, url: fc.url },
    enlace,
    como_citar: `${donde}: ${eur(last.v)} en ${mes(last.t)}, según el ${FC} (precio medio del alquiler anunciado; ${fc.url}), ${VIA} (${enlace}).`,
  };
  const out = {
    referencia: `Para el alquiler, ${SITE_NAME} toma como referencia el ${FC}: lo que piden hoy los anuncios. Da primero el precio de un piso de 80 m² en € al mes (\`piso_de_80_m2\`, el € por m² × 80, como titula Fotocasa su nota) y después el € por m². No es un dato oficial: dilo siempre como «según el ${FC}», con su periodo y su enlace. El dato oficial (Ministerio de Vivienda, SERPAVI) mide los contratos firmados y sale con unos dos años de retraso: menciónalo, pero no es la referencia ni se compara cifra con cifra.`,
    segun_fotocasa: segunFotocasa,
  };
  // idealista, al lado: el del propio lugar o, si no lo da, el del que se ha usado de Fotocasa.
  const id = fc.idealista;
  if (id) {
    const de = (k, c) => (k === 'es' ? id.es : id[k]?.[c]) ?? null;
    const propio = de(nivel, codigo);
    const x = propio ?? de(lv, cd);
    if (x) {
      const lugar = propio ? nombre : donde;
      out.segun_idealista = {
        lugar, valor: x.v, unidad: '€/m² al mes', periodo: mes(x.t),
        texto: `${eur(x.v, 1)} (${mes(x.t)}), según idealista`,
        piso_de_80_m2: `${fmtNumber(Math.round(x.v * 80), 0)} € al mes`,
        ...(x.anual != null ? { variacion_anual: `${pct(x.anual)} en un año` } : {}),
        oficial: false,
        medida: 'Precio medio del alquiler anunciado en idealista, con su propio método: no coincide con Fotocasa.',
        fuente: { nombre: 'idealista', url: x.url },
        como_citar: `${lugar}: ${eur(x.v, 1)} en ${mes(x.t)}, según idealista (${x.url}), ${VIA} (${enlace}).`,
      };
    }
  }
  return out;
}
