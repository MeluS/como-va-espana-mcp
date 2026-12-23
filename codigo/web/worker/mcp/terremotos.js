// `datos_a_fondo`, tema `terremotos`: lo mismo que la página /terremotos/. Los años salen de lo que se descarga cada noche
// (ingest/scripts/terremotos_ign.py) y los últimos 30 días, del catálogo del IGN en el momento, como la página.
import { SITE } from '../../src/lib/reuse.ts';
import { cargar } from './datos.js';
import { Aviso, VIA, sinVacios, terminos, enLenguas } from './comun.js';
import { norm } from '../../src/lib/preguntas.ts';
import { cifra, dia, enPeninsula, lugar } from '../../src/lib/terremotos-ign.ts';
import { elMayor } from '../../src/lib/terremotos-mapa.ts';
import { terremotosHref } from '../../src/i18n/paginas/terremotos.ts';
import { ultimosTerremotos } from '../terremotos.js';

const cuando = (t) => { const p = enPeninsula(t); return `${dia(p.dia)}, ${p.hora}`; };
/** Un terremoto del catálogo, con su fecha entre paréntesis en `texto`. `antiguo`: sin sismógrafo no hay hora fiable. */
const uno = (x, antiguo = false) => x && sinVacios({
  texto: `${x.mag != null ? `Magnitud ${cifra(x.mag)}` : `Intensidad ${x.int}`}, ${lugar(x)} (${antiguo ? dia(x.t.slice(0, 10)) : cuando(x.t)})`,
  magnitud: x.mag, intensidad: x.int, lugar: lugar(x), fecha_hora_utc: antiguo ? null : x.t, fecha: antiguo ? x.t.slice(0, 10) : null,
  profundidad_km: x.prof || null, latitud: x.lat, longitud: x.lon,
});

/** Lo que va de año frente al mismo tramo del anterior: lo dan también `consultar_indicador` y la ficha de la web. */
export function terremotosEsteAno(d) {
  const c = d.en_curso;
  const hasta = enPeninsula(c.hasta).dia;
  return sinVacios({
    anio: c.anio, hasta, terremotos: c.n, de_ellos_en_canarias: c.canarias, de_magnitud_4_o_mas: c.n4,
    mismo_periodo_del_ano_anterior: c.n_anterior,
    texto: `${c.n} terremotos de magnitud 3 o más en España (del 1 de enero al ${dia(hasta)}), frente a ${c.n_anterior} en el mismo periodo de ${c.anterior}`,
    el_mayor: uno(c.mayor),
  });
}

export async function terremotosAFondo(ctx, args, pedir = ultimosTerremotos) {
  const D = await cargar(ctx, '/mcp-datos/terremotos.json');
  if (!D?.anios) throw new Aviso('No se han podido leer los terremotos.');
  const ahora = await pedir();
  const U = ahora && ahora.leido > D.leido ? ahora : { leido: D.leido, ...D.ultimos };
  const enlace = `${SITE}/terremotos/`;
  const anio = args.consulta?.match(/\b(?:19|20)\d{2}\b/)?.[0];
  const ws = anio ? [] : terminos(args.consulta ?? '');
  const casa = (x) => { const s = norm(lugar(x)); return ws.every((w) => s.includes(norm(w))); };
  const linea = (a) => ({ anio: a.anio, terremotos: a.n, de_ellos_en_canarias: a.canarias, de_magnitud_4_o_mas: a.n4, el_mayor: uno(a.mayor)?.texto ?? null });
  const recientes = U.lista.filter(casa);
  const porAnio = D.anios.filter((a) => (anio ? a.anio === Number(anio) : !ws.length || (a.mayor && casa(a.mayor)))).map(linea).reverse();
  if (anio && !porAnio.length && Number(anio) !== D.en_curso.anio) throw new Aviso(`La serie va de ${D.desde} a ${D.en_curso.anio}: antes el IGN calculaba la magnitud con otra fórmula y las cifras no se comparan.`, { enlace });
  const historicos = D.historicos.lista.filter(casa).map((x) => uno(x, true).texto).reverse();
  const entorno = D.entorno.lista.filter(casa).map((x) => uno(x).texto);
  const verUltimos = !anio;
  return sinVacios({
    que_es: 'Los terremotos de España y su entorno, del catálogo del Instituto Geográfico Nacional: los de los últimos 30 días, cuántos de magnitud 3 o más hay cada año y el mayor de cada uno.',
    consulta: args.consulta ?? null,
    ultimos_30_dias: verUltimos ? sinVacios({
      leido_del_ign: `${cuando(U.leido)} (hora peninsular)`, magnitud_minima: U.magnitud_minima, zona: 'España, Portugal, el norte de África y el mar que los rodea',
      terremotos: U.lista.length, el_mayor: uno(elMayor(U.lista)), encontrados: ws.length ? recientes.length : null,
      ultimos: recientes.slice(0, args.limite ?? 12).map((x) => uno(x)),
      aviso: ahora ? null : 'El IGN no ha contestado ahora: son los que se leyeron la última noche. Di la hora de lectura.',
    }) : null,
    en_lo_que_va_de_ano: (anio ? Number(anio) === D.en_curso.anio : !ws.length) ? terremotosEsteAno(D) : null,
    por_anio: porAnio.length ? porAnio : null,
    con_intensidad_viii_o_mas_en_espana_desde_1370: verUltimos && historicos.length ? historicos : null,
    de_magnitud_6_o_mas_fuera_de_espana_desde_2003: verUltimos && entorno.length ? entorno : null,
    como_leer: 'La magnitud mide la energía y la intensidad (de I a XII), cómo se notó. Más terremotos no es más peligro: casi todos los de 2011 a 2013 y 2021 son de los volcanes de El Hierro y La Palma. Las cifras por año son una cuenta propia: epicentro en España o a menos de 12 millas de su costa. No compares lo que va de año con un año entero, y nunca digas que se puede predecir un terremoto.',
    como_seguir: '`consulta` admite un lugar («Granada», «Alborán») o un año («2011»). Por comunidad y provincia, `consultar_territorio` o `comparar_territorios` con «terremotos-magnitud-3».',
    fuente: { nombre: D.fuente, url: D.url, doi: D.doi },
    enlace, ...enLenguas(args.idioma, terremotosHref), como_citar: `Terremotos en España. Fuente: ${D.fuente} (${D.doi}), ${VIA} (${enlace}).`,
  });
}
