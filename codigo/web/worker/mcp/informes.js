// informe_de_lugar: el informe «Cómo va <lugar> en <año>» de un municipio, una provincia o una comunidad, el mismo
// que sirve la web en /como-va/<lugar>/ (worker/como-va.js, src/lib/informe-lugar.ts): doce cifras con su periodo,
// su cambio en un año y España, las cuentas del ayuntamiento frente a los municipios de su tamaño y, en provincias y
// comunidades, las notas para la prensa local.
import { z } from 'zod';
import { cargar } from './datos.js';
import { Aviso, texto, enLenguas } from './comun.js';
import { placeKey } from '../../src/lib/preguntas.ts';
import { SITE, SITE_NAME } from '../../src/lib/reuse.ts';
import { comoVaHref } from '../../src/i18n/paginas/como-va.ts';

const NIVEL = { municipio: 'muni', provincia: 'prov', comunidad: 'ccaa' };
// Nombres de provincia en otra lengua o en su forma antigua.
const ALIAS = { vizcaya: 'bizkaia', guipuzcoa: 'gipuzkoa', araba: 'alava', 'la coruna': 'a-coruna', coruna: 'a-coruna', gerona: 'girona', lerida: 'lleida', orense: 'ourense', 'castellon de la plana': 'castellon', castello: 'castellon', alacant: 'alicante', 'valencia valencia': 'valencia', tenerife: 'santa-cruz-de-tenerife' };
const TIPO = { muni: 'municipio', prov: 'provincia', ccaa: 'comunidad' };

/** Quita «provincia de», «comunidad de», «región de» para comparar con el nombre a secas. */
const limpio = (s) => placeKey(s).replace(/^(la |el )?(provincia|comunidad( autonoma)?|region|ciudad autonoma) (de |del )?(la |las |los |el )?/, '').trim();

async function buscar(ctx, lugar, tipo) {
  const q = placeKey(lugar);
  const ql = limpio(lugar);
  const candidatos = [];
  if (!tipo || tipo === 'muni') {
    const nombres = await cargar(ctx, '/como-va/datos/nombres.json');
    if (!nombres) throw new Error('No se ha podido leer la lista de informes.');
    // «Palencia, Palencia» o «Villanueva (Córdoba)»: el nombre y, si viene, la provincia para desempatar.
    const [n, p] = lugar.split(/[,(]/).map((s) => placeKey(s.replace(')', '')));
    for (const [nombre, prov, slug, hab] of nombres) {
      if (placeKey(nombre) === n && (!p || placeKey(prov) === p)) candidatos.push({ slug, nivel: 'muni', nombre, provincia: prov, hab });
    }
  }
  if (!tipo || tipo === 'prov') {
    // Las provincias están en el fichero de su provincia: se buscan por su dirección, provincia-de-<nombre>.
    const indice = await cargar(ctx, '/como-va/datos/indice.json');
    const s = ALIAS[ql] ?? ql.replace(/ /g, '-');
    const slug = `provincia-de-${s}`;
    if (indice?.[slug]) candidatos.push({ slug, nivel: 'prov', nombre: `provincia de ${lugar.replace(/^\s*(la\s+)?provincia\s+de\s+/i, '')}`, hab: 0 });
  }
  if (!tipo || tipo === 'ccaa') {
    const com = await cargar(ctx, '/como-va/datos/comunidades.json');
    if (!com) throw new Error('No se ha podido leer la lista de informes.');
    for (const i of Object.values(com.informes)) {
      const k = placeKey(i.nombre);
      if (k === q || k === ql || limpio(i.nombre) === ql) candidatos.push({ slug: i.slug, nivel: i.nivel, nombre: i.nombre, hab: 0 });
    }
  }
  // Primero el municipio más poblado; después, la provincia y la comunidad del mismo nombre.
  const orden = { muni: 0, prov: 1, ccaa: 2 };
  candidatos.sort((a, b) => orden[a.nivel] - orden[b.nivel] || b.hab - a.hab);
  return candidatos;
}

async function informeDeLugar(ctx, args) {
  const tipo = args.tipo ? NIVEL[args.tipo] : undefined;
  let c = await buscar(ctx, args.lugar, tipo);
  // Las comunidades de una sola provincia (Madrid, Asturias, Murcia…) tienen solo el informe de la comunidad.
  if (!c.length && tipo === 'prov') c = await buscar(ctx, args.lugar, 'ccaa');
  if (!c.length) throw new Aviso(`No hay informe de «${args.lugar}». Escribe el nombre oficial del municipio, la provincia o la comunidad (por ejemplo «Palencia», «provincia de Palencia» o «Castilla y León»); si hay varios municipios con ese nombre, añade la provincia: «Villanueva, Córdoba».`);
  const elegido = c[0];
  const indice = await cargar(ctx, '/como-va/datos/indice.json');
  const f = indice?.[elegido.slug];
  const datos = f ? await cargar(ctx, `/como-va/datos/${f}.json`) : null;
  const inf = datos?.informes?.[elegido.slug];
  if (!inf) throw new Error(`No se ha podido leer el informe de ${elegido.nombre}.`);
  const enlace = `${SITE}/como-va/${inf.slug}/`;
  const out = {
    lugar: inf.nombre, tipo: TIPO[inf.nivel], titulo: inf.titulo, entradilla: inf.entradilla,
    provincia: inf.provincia?.nombre ?? undefined, comunidad: inf.comunidad?.nombre ?? undefined,
    actualizado: datos.hoy,
    cifras: inf.filas.map((x) => ({
      id: x.id, nombre: x.nombre, valor: x.valor, unidad: x.unidad,
      texto: `${x.texto} (${x.etiqueta})`, periodo: x.periodo,
      antiguedad: x.antiguo ? `Es un ${x.etiqueta.toLowerCase()}, no del año en curso: la fuente no ha publicado otro más reciente.` : undefined,
      estado: x.estado, cambio_en_un_ano: x.cambio?.texto, comparado_con_el_periodo: x.cambio?.desde,
      espana: x.espana?.texto, fuente: x.fuente,
    })),
    sin_dato: inf.sin.length ? inf.sin : undefined,
    cuentas_del_ayuntamiento: inf.cuentas ? {
      comparado_con: `${inf.cuentas.comparados} municipios ${inf.cuentas.tramo}`,
      cifras: [...inf.cuentas.filas, ...inf.cuentas.impuestos].map((x) => ({
        id: x.id, nombre: x.nombre, valor: x.valor, texto: `${x.texto} (${x.etiqueta})`, periodo: x.periodo,
        mediana_de_su_tamano: x.mediana_texto || undefined, puesto: x.puesto ? `${x.puesto} de ${x.total}, de más a menos` : undefined,
        antiguedad: x.antiguo ? `Es un ${x.etiqueta.toLowerCase()}.` : undefined,
      })),
    } : undefined,
    notas_de_prensa: inf.prensa.length ? inf.prensa.map((n) => ({ id: n.id, titular: n.titular, texto: n.parrafos.join('\n\n'), periodo: n.periodo, fuente: n.fuente })) : undefined,
    otros_lugares_con_ese_nombre: c.length > 1 ? c.slice(1, 6).map((x) => `${x.nombre}${x.provincia ? ` (${x.provincia})` : ''}, ${TIPO[x.nivel]}`) : undefined,
    ficha_completa: `${SITE}${inf.ficha}`,
    enlace,
    // El informe en otra lengua: solo el enlace (las cifras van una vez, arriba); con `idioma`, solo esa lengua.
    ...enLenguas(args.idioma, (l) => comoVaHref(l, inf.slug)),
    como_citar: `${inf.titulo}, ${SITE_NAME} (${enlace}). Cada cifra con su periodo y su fuente oficial.`,
  };
  return JSON.parse(JSON.stringify(out));
}

export const INFORMES = [{
  nombre: 'informe_de_lugar',
  titulo: 'Informe de un municipio, provincia o comunidad',
  descripcion: 'El informe «Cómo va <lugar> en <año>»: doce cifras clave de un municipio, provincia o comunidad (población, paro, afiliados, renta, alquiler según el Índice Inmobiliario Fotocasa, vivienda, criminalidad, edad, cuentas del ayuntamiento…), cada una con su periodo, su cambio en un año y el dato de España; en los municipios, las cuentas del ayuntamiento frente a la mediana de los de su tamaño; en provincias y comunidades, notas listas para la prensa local. Para un dato suelto o la serie, `consultar_territorio`.',
  entrada: z.object({
    lugar: texto(120).describe('Nombre del lugar: «Palencia», «provincia de Palencia», «Castilla y León». Si hay varios municipios con el mismo nombre, añade la provincia: «Villanueva, Córdoba».'),
    tipo: z.enum(['municipio', 'provincia', 'comunidad']).optional().describe('Si el nombre es a la vez municipio y provincia (Palencia, Soria…), cuál quieres. Sin él, el municipio.'),
    idioma: z.enum(['es', 'en', 'ca', 'gl', 'eu']).optional().describe('Lengua en la que habla la persona (`es`, `en`, `ca`, `gl` o `eu`). Con ella, el informe en otra lengua (`en_ingles`, `otras_lenguas`) va solo en esa lengua, o no va si es `es`; sin ella, van las cuatro.'),
  }),
  salida: z.object({
    lugar: z.string(), tipo: z.string(), titulo: z.string(), enlace: z.string(), como_citar: z.string(),
    cifras: z.array(z.object({ id: z.string(), nombre: z.string(), valor: z.number(), texto: z.string(), periodo: z.string() }).passthrough()),
  }).passthrough(),
  hacer: informeDeLugar,
}];
