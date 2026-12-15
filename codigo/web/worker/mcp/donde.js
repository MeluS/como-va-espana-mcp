// «¿Dónde vivirías mejor?» en el servidor MCP: lo mismo que la página /donde-vivir/, con los mismos datos
// (/donde-vivir/datos.json) y la misma cuenta. La web no dice dónde se vive mejor: sin pesos no hay clasificación, solo
// la lista de cosas que se pueden pesar, y cada lugar dice por qué sale donde sale. Sin causas.
import { z } from 'zod';
import { fmtNumber } from '../../src/lib/format.ts';
import { SITE } from '../../src/lib/reuse.ts';
import { CCAA } from '../../src/lib/ccaa-prov.ts';
import { cargar } from './datos.js';
import { Aviso, VIA, texto, sinVacios, enLenguas } from './comun.js';
import { IDIOMA_CONVERSACION } from './herramientas.js';
import { dondeVivirHref } from '../../src/i18n/paginas/donde-vivir.ts';

const CLAVES = ['alquiler', 'comprar', 'paro', 'renta', 'sueldo', 'seguridad', 'sanidad', 'internet', 'aire', 'sol', 'invierno', 'verano'];
const NOMBRE = {
  alquiler: 'alquiler más barato (anunciado, según el Índice Inmobiliario Fotocasa)', comprar: 'vivienda más barata para comprar (valor tasado)',
  paro: 'menos paro', renta: 'más renta por persona', sueldo: 'sueldos más altos (de la comunidad; solo entre provincias)', seguridad: 'menos delitos',
  sanidad: 'menos espera para operarse (de la comunidad; solo entre provincias)', internet: 'más fibra de 1 Gbps', aire: 'aire más limpio (PM2,5)',
  sol: 'más horas de sol', invierno: 'inviernos más suaves', verano: 'veranos más frescos',
};
const NEUTRAL = '¿Cómo va España? no dice dónde se vive mejor: ordena los lugares solo con los pesos que se le dan, y cada puesto se explica con sus datos. No atribuyas causas ni presentes el resultado como una clasificación de la web.';
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ]+/g, ' ').trim();

function origenTexto(D, o, nivel) {
  if (!o || o === nivel) return null;
  if (o === 'ccaa') return 'dato de la comunidad autónoma';
  const e = D.estaciones[o];
  return e ? `estación de AEMET de ${e.n} (${e.periodo})` : null;
}

function valorTexto(c, v, nivel) {
  const p = c.periodo[nivel];
  const fc = c.k === 'alquiler' ? ' según el Índice Inmobiliario Fotocasa' : '';
  return `${fmtNumber(v, c.d)} ${c.u}${fc} (${p.texto})`;
}

function enlaceCon(nivel, comunidad, pesos) {
  const u = new URL('/donde-vivir/', SITE);
  if (nivel === 'muni') u.searchParams.set('n', 'muni');
  if (comunidad) u.searchParams.set('zona', comunidad);
  for (const k of CLAVES) if (pesos[k] > 0) u.searchParams.set(k, String(pesos[k]));
  return u.toString();
}

async function dondeVivir(ctx, args) {
  const D = await cargar(ctx, '/donde-vivir/datos.json');
  if (!D?.criterios?.length) throw new Aviso('Los datos de «¿Dónde vivirías mejor?» no están disponibles ahora mismo.');
  const nivel = args.nivel === 'municipios' ? 'muni' : 'prov';
  const pesos = Object.fromEntries(CLAVES.map((k) => [k, Math.max(0, Math.min(4, Math.round(Number(args[k] ?? 0)) || 0))]));
  const validas = D.criterios.filter((c) => (c.niveles ?? ['prov', 'muni']).includes(nivel));
  const noValen = D.criterios.filter((c) => !validas.includes(c) && pesos[c.k] > 0).map((c) => c.t);
  const cosas = validas.map((c) => ({
    cosa: c.k, nombre: c.t, que_se_mide: c.medida, fuente: c.periodo[nivel].fuente, enlace_fuente: c.periodo[nivel].enlace || null,
    periodo: c.periodo[nivel].texto, ...(c.periodo[nivel].antiguo ? { antiguedad: `Dato de ${c.periodo[nivel].texto}: es el último que ha publicado la fuente. Di siempre el periodo junto a la cifra.` } : {}),
    ...(c.nota ? { nota: c.nota } : {}),
  }));
  const pie = {
    metodo: D.metodo, neutralidad: NEUTRAL,
    como_citar: `«¿Dónde vivirías mejor?», ${VIA} (${SITE}/donde-vivir/), con los datos de cada organismo y su periodo. El alquiler, según el Índice Inmobiliario Fotocasa.`,
  };
  let comunidad = '';
  if (args.comunidad) {
    const q = norm(args.comunidad);
    comunidad = Object.entries(CCAA).find(([, n]) => norm(n) === q || norm(n).includes(q) || q.includes(norm(n)))?.[0] ?? '';
    if (!comunidad) throw new Aviso(`No conozco la comunidad «${args.comunidad}». Prueba con su nombre: «Galicia», «Castilla y León», «Madrid».`);
  }
  const elegidas = D.criterios.map((c, i) => ({ c, i, w: validas.includes(c) ? pesos[c.k] : 0 })).filter((x) => x.w > 0);
  const avisoNivel = noValen.length ? `${noValen.join(' y ')} solo se ${noValen.length > 1 ? 'publican' : 'publica'} por comunidad: entre municipios no se pesa (sí entre provincias).` : null;
  if (!elegidas.length) {
    return sinVacios({
      ...(avisoNivel ? { no_se_pesa: avisoNivel } : {}),
      sin_pesos: 'Sin pesos no hay clasificación: la web no ordena los lugares por su cuenta. Pregunta a la persona qué le importa y pasa cada cosa con un peso de 1 (poco) a 4 (lo que más); 0 o sin pasar, no cuenta.',
      cosas_que_se_pueden_pesar: cosas, niveles_de_peso: D.niveles.map((n, i) => `${i} = ${n}`),
      lugares: nivel === 'prov' ? `las ${D.lugares.prov.length} provincias` : `los ${D.lugares.muni.length} municipios de 20.000 habitantes o más`,
      enlace: `${SITE}/donde-vivir/`, ...enLenguas(args.idioma, dondeVivirHref), ...pie,
    });
  }
  const todos = D.lugares[nivel];
  const base = todos.filter((l) => !comunidad || l.ccaa === comunidad);
  // Como encaje() de lib/donde-vivir.ts: solo entran en el orden los lugares con dato en todo lo que se pesa; un
  // municipio nunca toma el dato de su provincia o su comunidad.
  const res = []; const fuera = [];
  for (const l of base) {
    const faltan = elegidas.filter(({ i }) => l.p[i] == null).map(({ c }) => c.t);
    if (faltan.length) { fuera.push({ l, faltan }); continue; }
    let s = 0; let sw = 0;
    for (const { i, w } of elegidas) { s += w * l.p[i]; sw += w; }
    res.push({ l, s: Math.round(s / sw) });
  }
  res.sort((a, b) => b.s - a.s || a.l.n.localeCompare(b.l.n, 'es'));
  const puesto = (i, l) => {
    const xs = todos.map((x) => x.p[i]).filter((x) => x != null);
    return { puesto: xs.filter((x) => x > l.p[i]).length + 1, de: xs.length };
  };
  const ficha = (x, j) => sinVacios({
    puesto: j + 1, lugar: x.l.n, provincia: x.l.pv ?? null, comunidad: CCAA[x.l.ccaa] ?? null, codigo_ine: x.l.c, encaje: x.s,
    enlace: x.l.href ? new URL(x.l.href, SITE).toString() : null,
    por_que: elegidas.map(({ c, i }) => {
      const v = x.l.v[i];
      const p = puesto(i, x.l);
      // La fuente y el periodo de cada cosa van una vez en `cosas_pesadas`; aquí, la cifra con su periodo en `texto`.
      return sinVacios({ cosa: c.t, valor: v, texto: valorTexto(c, v, nivel),
        ...(c.periodo[nivel].antiguo ? { antiguedad: `Dato de ${c.periodo[nivel].texto}, el último publicado` } : {}),
        origen: origenTexto(D, x.l.o[i], nivel), puesto: `${p.puesto} de ${p.de}` });
    }),
  });
  const limite = Math.max(1, Math.min(30, Math.round(Number(args.limite ?? 10)) || 10));
  let buscado = null;
  if (args.lugar) {
    const q = norm(args.lugar);
    const busca = (xs) => { const e = xs.findIndex((x) => norm(x.l.n) === q); return e >= 0 ? e : xs.findIndex((x) => norm(x.l.n).startsWith(q)); };
    const j = busca(res);
    const f = j < 0 ? busca(fuera) : -1;
    if (f >= 0) {
      const x = fuera[f];
      buscado = sinVacios({ lugar: x.l.n, provincia: x.l.pv ?? null, codigo_ine: x.l.c, fuera_del_orden: `No entra en el orden: no tiene dato de ${x.faltan.join(', ')}. No se rellena con el de su provincia ni con una media.`, enlace: x.l.href ? new URL(x.l.href, SITE).toString() : null });
    } else if (j < 0) {
      const otro = (nivel === 'prov' ? D.lugares.muni : D.lugares.prov).some((l) => norm(l.n) === q);
      throw new Aviso(`«${args.lugar}» no está entre ${nivel === 'prov' ? 'las provincias' : 'los municipios de 20.000 habitantes o más'}${comunidad ? ` de ${CCAA[comunidad]}` : ''}.${otro ? ` Prueba con \`nivel: "${nivel === 'prov' ? 'municipios' : 'provincias'}"\`.` : ''}`);
    } else buscado = ficha(res[j], j);
  }
  const enlace = enlaceCon(nivel, comunidad, pesos);
  const lenguas = enLenguas(args.idioma, dondeVivirHref, new URL(enlace).search);
  const fueraTexto = fuera.length ? `${fuera.length} ${nivel === 'prov' ? 'provincias' : 'municipios'} no entran en el orden porque les falta el dato de algo que se ha pesado (no se rellena con el de la provincia ni con una media): ${fuera.slice(0, 15).map((x) => `${x.l.n} (sin ${x.faltan.join(', ')})`).join('; ')}${fuera.length > 15 ? '…' : ''}.` : null;
  if (!res.length) {
    return sinVacios({ pesos: elegidas.map(({ c, w }) => ({ cosa: c.t, peso: w, nivel: D.niveles[w] })), sin_resultado: `Ningún lugar${comunidad ? ` de ${CCAA[comunidad]}` : ''} tiene dato de todo lo que se ha pesado. Quita alguna cosa.`, fuera_del_orden: fueraTexto, no_se_pesa: avisoNivel, cosas_pesadas: cosas.filter((x) => pesos[x.cosa] > 0), enlace, ...lenguas, ...pie });
  }
  return sinVacios({
    pesos: elegidas.map(({ c, w }) => ({ cosa: c.t, peso: w, nivel: D.niveles[w] })),
    lugares_comparados: `${res.length} ${nivel === 'prov' ? 'provincias' : 'municipios de 20.000 habitantes o más'}${comunidad ? ` de ${CCAA[comunidad]}` : ''} con dato de todo lo pesado`,
    resumen: `Con esos pesos, ${res[0].l.n} es el lugar que más encaja (${res[0].s} de 100)${res[1] ? `, seguido de ${res[1].l.n} (${res[1].s})` : ''}${res[2] ? ` y ${res[2].l.n} (${res[2].s})` : ''}. Es el orden según lo que se ha pedido, no una clasificación de la web.`,
    fuera_del_orden: fueraTexto,
    no_se_pesa: avisoNivel,
    lugar_buscado: buscado,
    primeros: res.slice(0, limite).map(ficha),
    cosas_pesadas: cosas.filter((x) => pesos[x.cosa] > 0),
    enlace, ...lenguas, ...pie,
  });
}

const peso = (k) => z.coerce.number().int().min(0).max(4).optional().describe(`Peso de «${NOMBRE[k]}», de 0 (nada) a 4 (lo que más).`);

export const DONDE = [{
  nombre: 'donde_vivir',
  titulo: '¿Dónde vivirías mejor? Ordenar lugares con tus prioridades',
  descripcion: 'Lo mismo que la herramienta «¿Dónde vivirías mejor?» de la web: ordena las 52 provincias o los municipios de 20.000 habitantes o más con los pesos que se le dan (0 a 4) a alquiler (según el Índice Inmobiliario Fotocasa), precio de compra, paro, renta, sueldo, delitos, espera para operarse, fibra, aire, horas de sol, inviernos suaves y veranos frescos. Solo entran en el orden los lugares con dato de todo lo pesado (los demás se dicen aparte; un municipio no toma el dato de su provincia, así que sueldo y espera solo valen entre provincias). Cada lugar trae su encaje (0 a 100) y el porqué: el valor, el periodo, la fuente y el puesto en cada cosa. Sin pesos no hay clasificación (la web no la hace por su cuenta): da la lista de cosas. Úsalo para «¿dónde me conviene vivir si quiero alquiler barato y sol?» o «¿qué tal queda Valladolid si me importa la sanidad?». Presenta el resultado como el orden según lo pedido, nunca como «el mejor sitio para vivir». `en_ingles` y `otras_lenguas` enlazan la misma herramienta con los mismos pesos en inglés, catalán, gallego y euskera.',
  entrada: z.object({
    nivel: z.enum(['provincias', 'municipios']).optional().describe('`provincias` (por defecto) o `municipios` (los de 20.000 habitantes o más).'),
    ...Object.fromEntries(CLAVES.map((k) => [k, peso(k)])),
    comunidad: texto(60).optional().describe('Solo los lugares de una comunidad autónoma («Andalucía», «Galicia»).'),
    lugar: texto(80).optional().describe('Un lugar del que se quiere el puesto y el porqué con esos pesos («Valladolid», «Getafe»).'),
    limite: z.coerce.number().int().min(1).max(30).optional().describe('Cuántos lugares como mucho en `primeros` (10 por defecto).'),
    idioma: IDIOMA_CONVERSACION,
  }),
  hacer: dondeVivir,
}];
