// «Reto con tu municipio» de /docentes/ (fase 5 del plan): una ficha de clase con las cifras reales de un municipio y
// preguntas que se responden con ellas. Sale de la misma ficha que da el MCP (`consultarTerritorio`), así que la web
// (/docentes/reto/, que pide /api/docentes/reto/<ine>.json al Worker), el MCP (`actividades_de_clase` con `municipio`) y la
// ficha del municipio dicen lo mismo. Solo entran los datos que tiene el municipio: si falta uno, su pregunta no sale
// (nunca un cero). Cada cifra lleva su periodo, y las respuestas comparan con España en el periodo que da la ficha.

import { consultarTerritorio } from './herramientas.js';
import { retoLengua } from '../../src/lib/reto-lengua.ts';

/** El primer número de un texto en formato español («-1.234,5 € al año» → -1234.5). */
const num = (s) => { const m = /-?[\d.]+(?:,\d+)?/.exec(String(s ?? '')); return m ? Number(m[0].replace(/\./g, '').replace(',', '.')) : NaN; };
const periodoDe = (texto) => /\(([^()]+)\)\s*$/.exec(texto ?? '')?.[1] ?? '';
const sinPeriodo = (texto) => String(texto ?? '').replace(/\s*\([^()]+\)\s*$/, '');
const f1 = (v) => v.toFixed(1).replace('.', ',');
/** Entero con punto de miles también en las cifras de cuatro dígitos (toLocaleString no lo pone en es-ES). */
const miles = (v) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/** Más, menos o igual que otra cifra, con un margen para no llamar «más» a una décima de redondeo. */
function frente(a, b, { mas = 'más', menos = 'menos', igual = 'lo mismo que', margen = 0 } = {}) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  if (Math.abs(a - b) <= margen) return igual;
  return a > b ? mas : menos;
}
/** Lo mismo que `frente`, como clave ('mas', 'menos' o 'igual') para escribirlo en otra lengua. */
const cmp = (a, b, margen = 0) => frente(a, b, { mas: 'mas', menos: 'menos', igual: 'igual', margen });

/** El reto de un municipio. Con `l` (en, ca, gl o eu), escrito en esa lengua (src/lib/reto-lengua.ts) con las mismas
 *  preguntas y comparaciones que el de castellano. */
export async function retoMunicipio(ctx, lugar, l = 'es') {
  const f = await consultarTerritorio(ctx, { lugar: String(lugar), tipo: 'municipio' });
  if (f?.lugar?.tipo !== 'municipio') return null;
  const nombre = f.lugar.nombre, prov = f.lugar.provincia;
  const fila = (k) => f.datos?.find((d) => d.indicador === k);
  const retos = [];
  const tabla = {};
  // Lo que se decide aquí, para escribirlo después en otra lengua.
  const v = { nombre, codigo: f.lugar.codigo_ine ?? f.lugar.codigo, provincia: prov, enlace: f.lugar.enlace, retos: [], tabla: {} };
  const pon = (clave, d, extra = {}) => { if (d) { tabla[clave] = { texto: d.texto, periodo: periodoDe(d.texto), ...extra }; v.tabla[clave] = { texto: d.texto, periodo: periodoDe(d.texto), ...extra }; } };

  // 1. Población y cambio en diez años, frente a su provincia en los mismos años.
  const pob = fila('poblacion');
  if (pob) {
    pon('poblacion', pob);
    const m = /([+\-−]?[\d.,]+)\s*%\s*desde\s*(\d{4})/.exec(pob.cambio ?? '');
    const gana = num(m?.[1]?.replace('−', '-')) >= 0;
    const vp = { k: 'pob', dato: pob.texto, ...(pob.cambio ? { cambio: pob.cambio } : {}), gana, fuente: pob.fuente };
    let respuesta = pob.cambio ? `Ha ${gana ? 'ganado' : 'perdido'} habitantes: ${pob.cambio}.` : 'La ficha no da el cambio en diez años: buscad la población de hace diez años en la ficha del municipio.';
    if (m && prov) {
      try {
        const p = await consultarTerritorio(ctx, { lugar: prov, tipo: 'provincia', indicador: 'poblacion', desde: m[2], max_puntos: 2 });
        const c = p?.cambio_en_el_intervalo;
        if (c?.diferencia_pct != null) {
          const muni = num(m[1].replace('−', '-')), pv = c.diferencia_pct;
          respuesta += ` La provincia de ${prov}: ${pv >= 0 ? '+' : '−'}${f1(Math.abs(pv))} % del ${c.desde.periodo_texto} al ${c.hasta.periodo_texto}. El cambio de ${nombre} es ${frente(muni, pv, { mas: 'mayor que', menos: 'menor que', igual: 'igual que', margen: 0.1 })} el de su provincia.`;
          vp.prov = { pv, a: c.desde.periodo_texto, b: c.hasta.periodo_texto, cmp: cmp(muni, pv, 0.1) };
        }
      } catch { /* sin la provincia, la pregunta sale solo con el municipio */ }
    }
    v.retos.push(vp);
    retos.push({ pregunta: `¿Cuántos habitantes tiene ${nombre}? ¿Ha crecido en los últimos diez años? ¿Más o menos que su provincia?`, dato: pob.texto, respuesta, fuente: pob.fuente });
  }

  // 2-7. Cada dato frente a España, si la ficha lo tiene.
  const COMPARA = [ // [indicador, clave de la tabla, pregunta, respuesta, margen de la comparación]
    ['edad-media', 'edad_media', (n) => `¿Es ${n} más joven o más mayor que España? Mirad la edad media.`, (a, b) => `La edad media es ${frente(a, b, { mas: 'más alta', menos: 'más baja', igual: 'igual', margen: 0.05 })} que la de España: la población es ${frente(a, b, { mas: 'más mayor', menos: 'más joven', igual: 'igual de mayor', margen: 0.05 })}.`, 0.05],
    ['mayores-65-pct', 'mayores_65', (n) => `¿Qué parte de los vecinos de ${n} tiene 65 años o más? ¿Más que en España?`, (a, b) => `Hay ${frente(a, b, { margen: 0.05 })} mayores de 65, en proporción, que en España.`, 0.05],
    ['renta-media', 'renta', (n) => `¿La renta media por persona de ${n} está por encima o por debajo de la de España?`, (a, b) => `Está por ${a >= b ? 'encima' : 'debajo'} de la de España. Recordad que es una media: no dice cuánto tiene cada hogar.`, null],
    ['viviendas-turisticas-pct', 'viviendas_turisticas', (n) => `¿Qué porcentaje de las viviendas de ${n} son turísticas? ¿Más que en España?`, (a, b) => `Hay ${frente(a, b, { margen: 0.005 })} viviendas turísticas, en proporción, que en España.`, 0.005],
  ];
  for (const [ind, clave, pregunta, respuesta, margen] of COMPARA) {
    const d = fila(ind);
    if (!d) continue;
    pon(clave, d);
    const a = num(d.texto), b = num(d.espana);
    v.retos.push({ k: ind, dato: d.texto, ...(d.espana ? { espana: d.espana } : {}), cmp: !d.espana ? null : margen == null ? (a >= b ? 'mas' : 'menos') : cmp(a, b, margen), ...(d.en_espana ? { en_espana: d.en_espana } : {}), antiguedad: !!d.antiguedad, fuente: d.fuente });
    const r = d.espana ? respuesta(num(d.texto), num(d.espana)) : null;
    retos.push({ pregunta: pregunta(nombre), dato: d.texto, ...(d.espana ? { espana: d.espana } : {}), respuesta: [r, d.en_espana ? `${d.en_espana}.` : ''].filter(Boolean).join(' ') || 'Comparadlo con el dato de España en su ficha.', ...(d.antiguedad ? { antiguedad: d.antiguedad } : {}), fuente: d.fuente });
  }

  // El paro registrado se compara por habitante: el número de parados depende del tamaño del municipio.
  const paro = fila('paro-registrado');
  if (paro) {
    pon('paro', paro, paro.por_cada_100_habitantes ? { por_cada_100_habitantes: paro.por_cada_100_habitantes } : {});
    const ph = paro.por_cada_100_habitantes, a = num(ph), b = num(/España:\s*([\d.,]+)/.exec(ph ?? '')?.[1]);
    v.retos.push({ k: 'paro', dato: paro.texto, ...(ph ? { ph } : {}), ...(paro.cambio ? { cambio: paro.cambio } : {}), a, b, cmp: cmp(a, b, 0.05), fuente: paro.fuente });
    retos.push({
      pregunta: `¿Cuántas personas hay en el paro registrado en ${nombre}? Para compararlo con España, ¿por qué hay que dividir entre los habitantes?`,
      dato: paro.texto, ...(ph ? { por_cada_100_habitantes: ph } : {}),
      respuesta: [paro.cambio ? `Cambio en un año: ${paro.cambio.replace(/\s*en un año\s*$/, '')}.` : '', ph && Number.isFinite(b) ? `Por cada 100 habitantes hay ${frente(a, b, { margen: 0.05 })} parados registrados que en España: ${f1(a)}, frente a ${f1(b)}. Se divide porque un municipio grande tiene más parados solo por tener más gente.` : 'Se divide porque un municipio grande tiene más parados solo por tener más gente.'].filter(Boolean).join(' '),
      fuente: paro.fuente,
    });
  }

  // El alquiler, siempre según el Índice Inmobiliario Fotocasa.
  const fc = f.alquiler_anunciado?.segun_fotocasa;
  if (fc?.piso_de_80_m2) {
    const es = num(fc.espana) * 80;
    tabla.alquiler = { texto: `${fc.piso_de_80_m2} (${fc.periodo}), según el Índice Inmobiliario Fotocasa`, periodo: fc.periodo, ...(fc.aviso ? { dato_de: fc.lugar } : {}) };
    v.tabla.alquiler = { ...tabla.alquiler, alquiler: { piso: fc.piso_de_80_m2, periodo: fc.periodo } };
    v.retos.push({ k: 'alquiler', piso: fc.piso_de_80_m2, periodo: fc.periodo, lugar: fc.lugar, espana: es, mas: num(fc.piso_de_80_m2) >= es });
    retos.push({
      pregunta: `¿Cuánto se pide por alquilar un piso de 80 m² en ${fc.lugar}? ¿Y en España?`,
      dato: `${fc.piso_de_80_m2} (${fc.periodo}), según el Índice Inmobiliario Fotocasa${fc.lugar !== nombre ? ` (dato de ${fc.lugar})` : ''}`,
      ...(Number.isFinite(es) ? { espana: `${miles(es)} € al mes` } : {}),
      respuesta: `Es lo que piden los anuncios, no lo que se firma. ${Number.isFinite(es) ? `En España, un piso de 80 m² se anuncia por unos ${miles(es)} € al mes: en ${fc.lugar}, ${num(fc.piso_de_80_m2) >= es ? 'más' : 'menos'}.` : ''}`.trim(),
      fuente: 'Índice Inmobiliario Fotocasa',
    });
  }

  if (!retos.length) return null;
  if (l && l !== 'es') return retoLengua(l, v);
  return {
    municipio: nombre, codigo_ine: f.lugar.codigo_ine ?? f.lugar.codigo, provincia: prov, enlace_ficha: f.lugar.enlace,
    retos, tabla,
    para_la_clase: 'Cada alumno hace el reto con su municipio y la clase junta las cifras en una tabla común (población, edad media, paro por 100 habitantes, renta). ¿Qué municipio es el más joven? ¿Cuál tiene más paro por habitante? Comparad siempre el mismo periodo.',
    nota: 'Solo salen los datos que tiene el municipio: los pequeños tienen menos. Cada cifra lleva su periodo; si es de hace más de un año, es la última que ha publicado la fuente.',
  };
}

export { num as numeroDeTexto, sinPeriodo };
