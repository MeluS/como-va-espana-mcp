// `datos_a_fondo`, tema `riesgos_naturales`: lo mismo que la página /riesgos-naturales/. Lo que paga el Consorcio de
// Compensación de Seguros por inundaciones, terremotos, erupciones y temporales, quién vive en zona inundable y los volcanes.
import { SITE } from '../../src/lib/reuse.ts';
import { cargar } from './datos.js';
import { Aviso, VACIAS, VIA, eur, fechaLarga, n, pct, sinVacios, enLenguas } from './comun.js';
import { ERUPCIONES, IGN_VOLCANES, cuando, donde, mes, parteInundaciones, pctZona, porCoste, queFue } from '../../src/lib/riesgos-naturales.ts';
import { filtrar, llano } from '../../src/lib/riesgos-busca.ts';
import { riesgosHref } from '../../src/i18n/paginas/riesgos.ts';
import { datoAntiguo } from '../../src/lib/format.ts';

const CAUSAS = [['inundacion', 'inundaciones'], ['terremoto', 'terremotos'], ['erupcion', 'erupciones volcánicas'], ['temporal', 'temporales de viento']];
const mayuscula = (s) => s[0].toUpperCase() + s.slice(1);

// Quien pregunta no escribe solo el lugar: «volcán de La Palma», «zona inundable en la provincia de Murcia», «DANA de Valencia».
const DE_CAUSA = [
  ['inundacion', /\b(?:inundacion(?:es)?|inundables?|riadas?|crecidas?|gota fria)\b/g],
  ['terremoto', /\b(?:terremotos?|seismos?|sismos?)\b/g],
  ['erupcion', /\b(?:volcan(?:es)?|volcanic[oa]s?|erupcion(?:es)?)\b/g],
  ['temporal', /\b(?:temporal(?:es)?|vientos?|borrascas?|tornados?|vendavales|vendaval)\b/g],
];
const DE_RELLENO = /\b(?:zonas?|riesgos?|natural(?:es)?|desastres?|catastrofes?|danos?|ultim[oa]s?|peor(?:es)?|mayor(?:es)?|mas|car[oa]s?|grandes?|gente|personas?|habitantes|poblacion|viven?|cuant[oa]s?|cuando|donde|cual(?:es)?|que|fue|fueron|hay|ha|hubo|habido|costo|costaron|pago|pagado|activ[oa]s?|provincia|municipio|comunidad|autonoma|isla|espana|consorcio|indemnizaciones)\b/g;
/** La causa que nombra la consulta, si nombra una, y lo que queda: un lugar, un volcán o el nombre de un temporal. */
export function entender(consulta) {
  const q = llano(consulta ?? '');
  const causas = DE_CAUSA.filter(([, re]) => q.search(re) >= 0).map(([c]) => c);
  let resto = DE_CAUSA.reduce((t, [, re]) => t.replace(re, ' '), q).replace(DE_RELLENO, ' ').replace(/\s+/g, ' ').trim();
  for (let antes = ''; antes !== resto;) {
    antes = resto;
    resto = resto.replace(/^(?:de|del|en|por|a|y|e|(?:el|la|los|las)(?= (?:de|del|en|y|por)\b)) /, '').replace(/ (?:de|del|en|por|a|y|e|el|la|los|las)$/, '').replace(/^(?:de|del|en|por|a|y|e|el|la|los|las)$/, '');
  }
  return { q, causa: causas.length === 1 ? causas[0] : null, resto };
}

/** La gente en zona inundable de un municipio, que la serie solo da por comunidad y provincia; null si no sale en los mapas. */
export async function inundableDeMunicipio(ctx, codigo) {
  const R = await cargar(ctx, '/mcp-datos/riesgos-naturales.json');
  const z = R?.zonas?.municipios?.find((m) => m.c === codigo);
  return z ? { ...z, pct: pctZona(z), periodo: R.zonas.actualizada.slice(0, 4) } : null;
}

export async function riesgosAFondo(ctx, args) {
  const R = await cargar(ctx, '/mcp-datos/riesgos-naturales.json');
  if (!R?.danos?.causas || !R.zonas?.municipios) throw new Aviso('No se han podido leer los riesgos naturales.');
  const { danos: D, zonas: Z } = R;
  const enlace = `${SITE}/riesgos-naturales/`;
  const tope = args.limite ?? 12;
  const anioZona = Z.actualizada.slice(0, 4);
  // El nombre entero de un lugar no se toca: «Mas de las Matas» no es una pregunta sobre qué hay más.
  const nombre = llano(args.consulta ?? '');
  const esLugar = [...Z.provincias, ...Z.municipios].some((z) => llano(z.nombre) === nombre);
  const { q, causa, resto } = esLugar ? { q: nombre, causa: null, resto: nombre } : entender(args.consulta);
  const pago = (x, que) => ({
    expedientes: x.expedientes, euros: x.euros,
    texto: x.expedientes ? `${eur(x.euros)} por ${n(x.expedientes)} ${x.expedientes === 1 ? 'expediente' : 'expedientes'} de ${que} (${x.anio})` : `Ningún expediente por ${que} (${x.anio})`,
  });
  const suceso = (s) => sinVacios({
    texto: `${mayuscula(queFue(s))} en ${donde(s).replace(/^Gran/, 'gran')}${s.nombre ? ` (${s.nombre})` : ''}: ${eur(s.euros)} y ${n(s.expedientes)} ${s.expedientes === 1 ? 'expediente' : 'expedientes'} (${cuando(s)})`,
    anio: s.anio, meses: s.meses, lugares: s.lugares, causas: s.causas, nombre: s.nombre, expedientes: s.expedientes, euros: s.euros,
  });
  const zona = (z) => {
    const p = pctZona(z);
    return sinVacios({
      texto: !z.n100 && !z.n500 ? `${z.nombre}: nadie vive en los tramos estudiados, que no quiere decir que no haya riesgo (${anioZona})` : `${z.nombre}: ${n(z.n100)} personas viven en zona inundable${p === null ? '' : `, el ${pct(p)} de sus habitantes`} (${anioZona})`,
      lugar: z.nombre, provincia: z.provincia, codigo_ine: z.c, en_zona_inundable: z.n100, porcentaje_de_sus_habitantes: p === null ? null : Math.round(p * 10) / 10,
      en_crecidas_excepcionales: z.n500, periodo: anioZona,
    });
  };
  const volcan = (e) => sinVacios({ texto: `${e.nombre}, ${e.isla}${e.submarina ? ', bajo el mar' : ''}${e.dias ? `: ${n(e.dias)} días` : ''} (${e.anio})`, volcan: e.nombre, isla: e.isla, anios: e.anio, dias: e.dias, submarina: e.submarina });
  const pie = {
    como_leer: `Todo en euros de ${D.euros_de}. El Consorcio paga lo asegurado: el daño real es mayor, y las ayudas públicas no entran. Los pagos por año son solo de bienes; los desastres suman también la pérdida de negocio y los daños a personas, y no se pueden comparar con los de su año. Los mapas de zona inundable cubren solo los ríos y solo los tramos estudiados: nunca digas que un sitio que no sale está a salvo. Los estudios se hicieron entre 2011 y 2024.`,
    antiguedad: datoAntiguo(anioZona) ? `La población en zona inundable es de ${anioZona}, el último mapa publicado: dilo junto a la cifra.` : null,
    como_seguir: '`consulta` admite un municipio («Paiporta»), una provincia («Murcia»), un año («2011»), una isla o un volcán («La Palma», «Timanfaya»), un temporal con nombre («DANA», «Gloria») o una causa («inundaciones», «volcanes»), sola o con el lugar («DANA de Valencia»). Las series: `consultar_indicador` con «ccs-inundaciones-indemnizaciones», «ccs-terremotos-indemnizaciones», «ccs-temporales-indemnizaciones» o «poblacion-zona-inundable»; por comunidad y provincia, `comparar_territorios` con «poblacion-zona-inundable». Los terremotos uno a uno, con `tema: "terremotos"`.',
    fuentes: [{ nombre: D.fuente, url: D.url }, { nombre: Z.fuente, url: Z.url }, { nombre: 'Instituto Geográfico Nacional, erupciones históricas (C. Romero)', url: IGN_VOLCANES }],
    enlace, ...enLenguas(args.idioma, riesgosHref),
    como_citar: `Riesgos naturales en España. Fuentes: ${D.fuente}; ${Z.fuente}, ${VIA} (${enlace}).`,
  };

  if (q) {
    const anio = q.match(/\b(?:1[4-9]|20)\d{2}\b/)?.[0];
    if (anio) {
      const a = Number(anio);
      const pagos = Object.fromEntries(CAUSAS.filter(([c]) => !causa || c === causa).map(([c, que]) => [c, que, D.causas[c].find((x) => x.anio === a)]).filter(([, , x]) => x).map(([c, que, x]) => [c, pago(x, que)]));
      const erupciones = ERUPCIONES.filter((e) => { const [x, y = x] = e.anio.split('-').map(Number); return a >= x && a <= y; }).map(volcan);
      if (!Object.keys(pagos).length && !erupciones.length) throw new Aviso(`No hay datos de ${anio}: los pagos del Consorcio van de ${D.desde} a ${D.hasta}.`, { enlace });
      return sinVacios({ consulta: args.consulta, pagado_por_danos_en_bienes: Object.keys(pagos).length ? pagos : null, desastres: porCoste(D).filter((s) => s.anio === a && (!causa || s.causas.includes(causa))).map(suceso), erupciones, ...pie });
    }
  }
  if (resto) {
    const deAgua = !causa || causa === 'inundacion';
    // «Paiporta (Valencia)»: si el texto entero no es un lugar, el nombre sin su provincia.
    const lugares = Z.municipios.map((z) => [z.c, z.nombre, z]);
    const provincia = deAgua ? Z.provincias.find((p) => llano(p.nombre) === resto) : null;
    let casan = deAgua ? filtrar(lugares, resto, 5) : [];
    const suya = !casan.length && deAgua ? Z.provincias.find((p) => resto.endsWith(` ${llano(p.nombre)}`)) : null;
    if (suya) casan = filtrar(lugares.filter(([c]) => c.slice(0, 2) === suya.c), resto.slice(0, -llano(suya.nombre).length), 5);
    const municipios = casan.map((x) => zona(x[2]));
    const erupciones = !causa || causa === 'erupcion' ? ERUPCIONES.filter((e) => ` ${llano(`${e.nombre} ${e.isla}`)} `.includes(` ${resto} `) || (resto === 'canarias' && causa)).map(volcan) : [];
    const ws = resto.split(' ').filter((w) => !VACIAS.has(w));
    const deLaCausa = porCoste(D).filter((s) => !causa || s.causas.includes(causa));
    let desastres = deLaCausa.filter((s) => { const t = ` ${llano(`${s.lugares.join(' ')} ${s.causas.join(' ')} ${s.nombre ?? ''}`)} `; return ws.length && ws.every((w) => t.includes(` ${w}`)); });
    // Los de esa causa se dan enteros si el lugar no sale: el Consorcio los apunta por comunidad («Región de Murcia», no «Lorca»).
    const nada = !provincia && !municipios.length && !erupciones.length && !desastres.length;
    if (nada && (causa === 'terremoto' || causa === 'erupcion')) desastres = deLaCausa;
    if (nada && !desastres.length) {
      throw new Aviso(`Sin dato de «${args.consulta}»: no sale en los mapas de zona inundable de los ríos ni en los desastres del Consorcio, o se escribe de otra forma. No quiere decir que no haya riesgo.`, { enlace });
    }
    return sinVacios({
      consulta: args.consulta,
      provincia: provincia ? zona({ ...provincia, nombre: `Provincia de ${provincia.nombre}`, provincia: null }) : null,
      municipios_en_zona_inundable: municipios,
      municipios_de_la_provincia: provincia ? Z.municipios.filter((z) => z.c.slice(0, 2) === provincia.c).slice(0, tope).map((z) => zona(z).texto) : null,
      erupciones, desastres: desastres.slice(0, tope).map(suceso),
      aviso: nada ? `«${args.consulta}» no sale con ese nombre: van todos los desastres de esa causa, que el Consorcio apunta por comunidad o isla.${causa === 'terremoto' ? ' Cada terremoto, con su sitio exacto, en `tema: "terremotos"`.' : ''}` : null,
      ...pie,
    });
  }

  // Solo la causa («volcanes», «inundaciones»): lo de esa causa.
  if (causa) {
    const i = CAUSAS.findIndex(([c]) => c === causa), que = CAUSAS[i][1], anios = D.causas[causa];
    return sinVacios({
      consulta: args.consulta,
      pagado_el_ultimo_ano: pago(anios.at(-1), que),
      los_anos_mas_caros: [...anios].sort((a, b) => b.euros - a.euros).filter((x) => x.euros).slice(0, 5).map((x) => pago(x, que).texto),
      en_zona_inundable: causa === 'inundacion' ? sinVacios({ personas: Z.total['100'], en_crecidas_excepcionales: Z.total['500'], periodo: anioZona, texto: `${n(Z.total['100'])} personas viven en zona inundable (${anioZona})`, municipios_con_mas_gente: Z.municipios.slice(0, tope).map((z) => zona(z).texto) }) : null,
      erupciones: causa === 'erupcion' ? ERUPCIONES.map(volcan) : null,
      nota: causa === 'temporal' ? 'Hasta 1986 los temporales incluyen también la lluvia directa, el pedrisco y la nieve.' : null,
      desastres: porCoste(D).filter((s) => s.causas.includes(causa)).slice(0, tope).map(suceso),
      ...pie,
    });
  }

  const M = D.inundaciones_por_mes;
  const parte = parteInundaciones(D);
  return sinVacios({
    que_es: 'Los riesgos naturales en España: lo que ha pagado el Consorcio de Compensación de Seguros por inundaciones, terremotos, erupciones y temporales, cuánta gente vive en zona inundable y las erupciones de Canarias.',
    pagado_el_ultimo_ano: Object.fromEntries(CAUSAS.map(([c, que]) => [c, pago(D.causas[c].at(-1), que)])),
    parte_de_las_inundaciones: { porcentaje: Math.round(parte * 10) / 10, texto: `De lo pagado por inundaciones, terremotos, volcanes y temporales, el ${pct(parte)} fue por inundaciones (${D.desde}-${D.hasta})` },
    inundaciones_los_anos_mas_caros: [...D.causas.inundacion].sort((a, b) => b.euros - a.euros).slice(0, 5).map((x) => pago(x, 'inundaciones').texto),
    inundaciones_por_mes: { periodo: `${M.desde}-${M.hasta}`, millones_de_euros: Object.fromEntries(M.meses.map((x) => [mes(x.mes), Math.round(x.euros / 1e6)])), [`de_ellos_en_${M.peor_anio}`]: Object.fromEntries(M.meses.filter((x) => x.del_peor_anio >= 1e7).map((x) => [mes(x.mes), Math.round(x.del_peor_anio / 1e6)])) },
    en_zona_inundable: {
      personas: Z.total['100'], en_crecidas_excepcionales: Z.total['500'], periodo: anioZona, mapa_actualizado_el: fechaLarga(Z.actualizada),
      texto: `${n(Z.total['100'])} personas viven en zona inundable, con un 1 % de probabilidad de crecida cada año, y ${n(Z.total['500'])} en crecidas excepcionales (${anioZona})`,
      provincias_con_mas_parte_de_sus_habitantes: Z.provincias.slice(0, 5).map((z) => zona(z).texto), municipios_con_mas_gente: Z.municipios.slice(0, tope).map((z) => zona(z).texto),
    },
    desastres_que_mas_costaron: porCoste(D).slice(0, tope).map((s) => suceso(s).texto),
    erupciones_desde_el_siglo_xv: ERUPCIONES.map((e) => volcan(e).texto),
    ...pie,
  });
}
