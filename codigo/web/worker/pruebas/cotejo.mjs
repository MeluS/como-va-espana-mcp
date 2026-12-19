// Batería de `comprobar_cifras` (worker/mcp/cotejo.js): el Worker en memoria contra web/dist, sin red.
//
//   node web/worker/pruebas/cotejo.mjs            (necesita web/dist compilada)
//   node web/worker/pruebas/cotejo.mjs --ver      enseña el veredicto de cada frase
//
// Qué vigila (regla del proyecto: «no coincide» exige certeza):
//  1. Cada indicador, cotejado con su propio último dato, coincide: tal cual, redondeado y por su nombre.
//  2. Ninguna de las frases reales de cotejo-frases.mjs, que eran ciertas, sale como «no coincide».
//  3. Con la cifra cambiada y la serie bien nombrada, sí lo dice: la herramienta no se calla por sistema.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { FRASES, CAMBIADAS } from './cotejo-frases.mjs';

const raiz = new URL('../../../', import.meta.url).pathname;
const ver = process.argv.includes('--ver');
const temporal = await fs.mkdtemp(path.join(os.tmpdir(), 'cotejo-'));
const salida = path.join(temporal, 'cotejo.mjs');
await build({ entryPoints: [path.join(raiz, 'web/worker/mcp/cotejo.js')], bundle: true, format: 'esm', platform: 'neutral', conditions: ['workerd', 'import', 'default'], outfile: salida, logLevel: 'silent' });
const { COTEJO, MAX_CIFRAS } = await import(pathToFileURL(salida));
const dist = path.join(raiz, 'web/dist');
const ASSETS = { async fetch(r) {
  const ruta = decodeURIComponent(new URL(r.url).pathname);
  try { return new Response(await fs.readFile(path.join(dist, ruta)), { headers: { 'content-type': ruta.endsWith('.json') ? 'application/json' : 'text/plain' } }); }
  catch { return new Response('', { status: 404 }); }
} };
const herramienta = COTEJO[0];
const AHORA = Date.now();
/** Una llamada, como la haría un asistente: el esquema valida los argumentos y la respuesta tiene que ser JSON limpio. */
async function llamar(args) {
  const ctx = { env: { ASSETS }, origen: 'https://comovaespana.es', ahora: AHORA };
  const r = await herramienta.hacer(ctx, herramienta.entrada.parse(args));
  const texto = JSON.stringify(r);
  assert.ok(!/undefined|\[object Object\]|NaN/.test(texto), `texto roto: ${texto.match(/.{0,80}(undefined|\[object Object\]|NaN).{0,40}/)?.[0]}`);
  return r;
}
const una = async (cifra, fecha) => (await llamar({ cifras: [{ cita: 'prueba', ...cifra }], ...(fecha ? { fecha_del_texto: fecha } : {}) })).cifras[0];

const fallos = [];
let hechas = 0;
const anota = (nombre, mensaje) => fallos.push(`${nombre}: ${mensaje}`);
const BIEN = new Set(['coincide', 'coincide_dato_superado', 'coincide_cifra_revisada']);

// Estas citas territoriales no tienen archivo de ediciones. Las tres noticias nacionales
// citaban datos el día anterior al inicio del archivo. Contrastamos además el número
// en la edición actual, manteniendo las expectativas numéricas originales.
const sinArchivo = (c, fecha) => !!c.lugar || (fecha === '2026-12-04' &&
  /accidentes de trabajo|empresas activas/.test(c.dato));

async function comprobarEdiciones(fecha, cita, cifra) {
  const fila = await una({ cita, ...cifra }, fecha);
  if (cifra.tipo === 'otra' || !sinArchivo(cifra, fecha) || fila.veredicto === 'sin_dato') return fila;
  assert.equal(fila.veredicto, 'no_comprobable', cita);
  assert.equal(fila.motivo, 'sin_edicion', cita);
  assert.equal(fila.fecha_de_corte, fecha);
  assert.ok(fila.dato_actual && !fila.nuestro_dato, cita);
  return una({ cita, ...cifra });
}

try {
  // ---------- 1. Cada indicador, con su propio dato ----------
  const indice = JSON.parse(await fs.readFile(path.join(dist, 'mcp-datos/indice.json'), 'utf8'));
  const redondo = (v, d) => Number(v.toFixed(Math.max(0, d)));
  let propios = 0;
  let firmes = 0;
  let cambiadas = 0;
  for (const x of indice.ind) {
    const [t, v] = x.last;
    const d = x.d ?? 1;
    // Tal cual se publica, nombrado por su identificador y sin decir el periodo.
    const exacto = await una({ dato: x.id, valor: redondo(v, d), unidad: x.u });
    hechas++;
    if (exacto.veredicto !== 'coincide') anota(x.id, `su último dato (${redondo(v, d)} ${x.u}) sale «${exacto.veredicto}»: ${exacto.explicacion}`);
    else propios++;
    if (exacto.veredicto === 'coincide') {
      assert.equal(exacto.nuestro_dato.periodo, t, `${x.id}: periodo`);
      assert.ok(exacto.explicacion.includes(exacto.nuestro_dato.periodo_texto), `${x.id}: la explicación no lleva el periodo`);
      assert.ok(exacto.fuente?.nombre && exacto.enlace?.startsWith('https://comovaespana.es/') && exacto.como_citar, `${x.id}: sin fuente, enlace o cita`);
    }
    // Con el periodo dicho y un decimal menos, como lo daría un texto.
    if (d >= 1) {
      const r = await una({ dato: x.id, valor: redondo(v, d - 1), unidad: x.u, periodo: t });
      hechas++;
      if (r.veredicto !== 'coincide') anota(x.id, `redondeado a ${d - 1} decimales (${redondo(v, d - 1)}) sale «${r.veredicto}»: ${r.explicacion}`);
    }
    // Por su nombre: puede no ser seguro que sea esta serie, pero nunca «no coincide» ni «sin dato».
    const nombre = await una({ dato: x.n, valor: redondo(v, d), unidad: x.u });
    hechas++;
    if (!BIEN.has(nombre.veredicto) && nombre.veredicto !== 'no_comparable') anota(x.id, `por su nombre («${x.n}») sale «${nombre.veredicto}»: ${nombre.explicacion}`);
    // El de un año antes, sin periodo: es un dato que ya fue.
    if (x.prev && x.prev[1] !== v) {
      const r = await una({ dato: x.id, valor: redondo(x.prev[1], d), unidad: x.u });
      hechas++;
      if (r.veredicto === 'no_coincide' || r.veredicto === 'sin_dato') anota(x.id, `el dato de un año antes (${x.prev[0]}) sale «${r.veredicto}»: ${r.explicacion}`);
    }
    // Una cifra claramente distinta, con el periodo dicho: tiene que decir que no coincide (o que mide otra cosa).
    if (Math.abs(v) > 0) {
      // Alejándose del cero, y sin que el número pierda los decimales al escribirse (1,00 sería «1», un redondeo amplio).
      const distinta = (base) => {
        let o = redondo(base * 1.37 + Math.sign(base) * 10 ** -d, d);
        if (d > 0 && Number.isInteger(o)) o = redondo(o + Math.sign(base) * 10 ** -d, d);
        return o;
      };
      let otra = distinta(v);
      let r = await una({ dato: x.id, valor: otra, unidad: x.u, periodo: t });
      hechas++;
      // Si la cifra inventada es justo una que la fuente publicó antes para ese periodo (un provisional que
      // luego revisó), «coincide_cifra_revisada» es la respuesta correcta: se prueba con otra más alejada.
      // Lo mismo si la cifra inventada es justo la que Eurostat publica para España en su comparación europea
      // (por ejemplo 0,1 → 0,2 en precios industriales de bienes de consumo): es un dato publicado de verdad.
      if (r.veredicto === 'coincide_cifra_revisada' || (r.veredicto === 'coincide' && /comparación europea de Eurostat/.test(r.explicacion ?? ''))) {
        otra = distinta(otra);
        r = await una({ dato: x.id, valor: otra, unidad: x.u, periodo: t });
        hechas++;
      }
      cambiadas++;
      if (r.veredicto === 'no_coincide') firmes++;
      else if (BIEN.has(r.veredicto)) anota(x.id, `una cifra un 37 % distinta (${otra}) sale «${r.veredicto}»: ${r.explicacion}`);
    }
  }
  if (firmes < cambiadas * 0.9) anota('cifras cambiadas', `solo ${firmes} de ${cambiadas} salen como «no coincide»`);

  // ---------- 2. El mismo dato en un lugar ----------
  let lugares = 0;
  for (const x of indice.ind.filter((i) => i.lv & 1)) {
    const d = JSON.parse(await fs.readFile(path.join(dist, `datos/${x.id}.ccaa.json`), 'utf8'));
    for (const codigo of ['01', '16']) {
      const reg = d.regions.find((g) => g.code === codigo);
      const p = reg?.points?.at(-1);
      if (!p) continue;
      const r = await una({ dato: x.id, valor: redondo(p.v, x.d ?? 1), unidad: x.u, lugar: reg.name, tipo_lugar: 'comunidad' });
      hechas++;
      lugares++;
      if (r.veredicto !== 'coincide') anota(x.id, `el dato de ${reg.name} sale «${r.veredicto}»: ${r.explicacion}`);
      else assert.ok(r.enlace.includes('/territorio/') || r.enlace.includes('comovaespana.es/'), `${x.id}: enlace del lugar`);
    }
  }

  // ---------- 3. Frases reales ----------
  const cuenta = {};
  let falsos = 0;
  for (const [fecha, cita, cifra, espera] of FRASES) {
    const r = await comprobarEdiciones(fecha, cita, cifra);
    hechas++;
    cuenta[r.veredicto] = (cuenta[r.veredicto] ?? 0) + 1;
    if (ver) console.log(`[${r.veredicto}] ${cita}\n    ${r.explicacion}${r.avisos ? `\n    avisos: ${r.avisos.join(' | ')}` : ''}`);
    assert.equal(r.cita, cita);
    if (r.veredicto === 'no_coincide') { falsos++; anota('FALSO «no coincide»', `${cita}\n    ${r.explicacion}`); continue; }
    const admitidos = espera === 'cierta' ? [...BIEN] : espera;
    if (!admitidos.includes(r.veredicto)) anota('frase', `${cita}\n    se esperaba ${admitidos.join(' o ')} y sale «${r.veredicto}»: ${r.explicacion}`);
  }
  assert.ok(FRASES.length >= 100, `solo hay ${FRASES.length} frases reales`);

  // ---------- 4. Con la cifra cambiada ----------
  for (const [fecha, cita, cifra] of CAMBIADAS) {
    const r = await comprobarEdiciones(fecha, cita, cifra);
    hechas++;
    if (ver) console.log(`[${r.veredicto}] (cambiada) ${cita}\n    ${r.explicacion}`);
    if (r.veredicto !== 'no_coincide') anota('cifra cambiada', `${cita}\n    sale «${r.veredicto}»: ${r.explicacion}`);
    else {
      assert.ok(r.dato.que_mide?.length > 20, 'un «no coincide» dice qué mide la serie');
      assert.ok(r.avisos?.some((a) => a.includes('que_mide')), 'un «no coincide» pide comprobar que el texto habla de lo mismo');
    }
  }

  // ---------- 5. La respuesta entera ----------
  const caso = async (nombre, fn) => { try { await fn(); hechas++; } catch (e) { anota(nombre, e.message.split('\n')[0]); } };
  await caso('forma de la respuesta', async () => {
    const r = await llamar({ fecha_del_texto: '2026-12-07', cifras: [
      { cita: 'El paro está en el 10,2 %', dato: 'paro', valor: 10.2, unidad: '%' },
      { cita: 'El paro baja por la reforma laboral', dato: 'paro', tipo: 'otra' },
      { cita: 'Hay 300 librerías independientes', dato: 'librerías independientes', valor: 300 },
    ] });
    assert.deepEqual(r.cifras.map((f) => f.veredicto), ['coincide', 'no_comprobable', 'sin_dato']);
    assert.deepEqual(r.cifras.map((f) => f.n), [1, 2, 3]);
    assert.deepEqual(r.recuento, { coincide: 1, sin_dato: 1, no_comprobable: 1 });
    assert.equal(r.fecha_del_texto, '2026-12-07');
    assert.ok(r.cifras[0].en_un_anio, 'un «coincide» lleva el cambio en un año');
    assert.ok(r.cifras[0].fuente.codigo_serie?.length, 'lleva el código de la serie de origen');
    assert.ok(r.cifras[1].dato_relacionado?.ultimo_dato.includes('('), 'el dato relacionado lleva su periodo');
    // Ni nota global, ni «verdadero» o «falso», ni nada sobre quien lo dice.
    const texto = JSON.stringify(r);
    assert.ok(!/"(nota|puntuacion|calificacion|autor|partido|medio)"/.test(texto));
    assert.ok(!/"veredicto(_texto)?":"(verdadero|falso)/i.test(texto));
    assert.ok(r.como_presentarlo.includes('verdadero'));
  });
  await caso('la fecha del texto', async () => {
    const r = await una({ dato: 'tasa-paro', valor: 9.93, unidad: '%' }, '2026-03-15');
    assert.equal(r.veredicto, 'no_comprobable');
    assert.ok(r.historial_desde > '2026-03-15' && r.dato_actual && !r.nuestro_dato);
    await assert.rejects(() => llamar({ cifras: [{ cita: 'x', dato: 'paro', valor: 1 }], fecha_del_texto: '2031-01-01' }), /futura/);
    await assert.rejects(() => llamar({ cifras: [{ cita: 'x', dato: 'paro', valor: 1 }], fecha_del_texto: 'ayer' }), /AAAA-MM-DD/);
  });
  await caso('IPV antes y después de su publicación por el INE el 4 de diciembre', async () => {
    const cifra = { dato: 'precio-vivienda', valor: 11.9, unidad: '%' };
    for (const periodo of [undefined, '2026-T3']) {
      const antes = await una({ ...cifra, periodo }, '2026-12-03');
      assert.ok(!BIEN.has(antes.veredicto));
      assert.ok(antes.dato_actual.periodo >= '2026-Q3');
      assert.equal(antes.nuestro_dato.periodo, '2026-Q2');
      const despues = await una({ ...cifra, periodo }, '2026-12-04');
      assert.equal(despues.veredicto, 'coincide');
      assert.equal(despues.nuestro_dato.valor, 11.9);
    }
    const anterior = await una({ ...cifra, valor: 12.2 }, '2026-12-03');
    assert.equal(anterior.veredicto, 'coincide');
    assert.equal(anterior.nuestro_dato.periodo, '2026-Q2');
  });
  await caso('ETCL sin edición y coste salarial contemporáneo exacto o redondeado', async () => {
    const cifra = { dato: 'coste-salarial-trabajador', valor: 2512.68, unidad: 'euros al mes', fuente_citada: 'INE, ETCL' };
    for (const periodo of [undefined, '2026-T2']) {
      const antes = await una({ ...cifra, periodo }, '2026-09-16');
      assert.equal(antes.veredicto, 'no_comprobable');
      assert.ok(!antes.nuestro_dato && antes.dato_actual);
    }
    for (const valor of [2512.68, 2513]) {
      const resultado = await una({ ...cifra, valor, periodo: '2026-T2' }, '2026-12-09');
      assert.equal(resultado.veredicto, 'coincide');
      assert.equal(resultado.nuestro_dato.valor, 2512.68);
    }
  });
  await caso('estado del IPC en la edición de la cifra, incluso sin revisión numérica', async () => {
    // INE, indicador adelantado del 27-11-2026: https://www.ine.es/dyngs/Prensa/es/adIPC1126.htm
    // El estado final del día 15 es SINTÉTICO: mismo valor para aislar el cambio de marca.
    const punto = { t: '2026-11', v: 4.1 };
    const historia = { since: '2026-11-30', events: [], status_editions: [
      { fecha: '2026-12-09', marcas: { '2026-11': 'avance' } },
      { fecha: '2026-12-15', marcas: { '2026-11': 'definitivo' } },
    ] };
    async function comprobar(fecha, cita, estado_citado) {
      const leidos = new Map([
        ['/datos/ipc-general.json', { points: [punto], status: { '2026-11': 'definitivo' } }],
        ['/datos/historial/ipc-general.json', historia],
      ]);
      const ctx = { leidos, env: { ASSETS }, origen: 'https://comovaespana.es', ahora: Date.parse('2026-12-16T12:00Z') };
      const a = { cita, dato: 'ipc-general', periodo: '2026-11', unidad: '%', valor: 4.1, estado_citado };
      return (await herramienta.hacer(ctx, herramienta.entrada.parse({ fecha_del_texto: fecha, cifras: [a] }))).cifras[0];
    }
    const final = 'El dato definitivo del IPC de noviembre fue del 4,1 %.';
    for (const [fecha, cita, peticion, veredicto, marca] of [
      ['2026-12-09', final, undefined, 'no_coincide', 'avance'],
      ['2026-12-09', 'El avance de la inflación fue del 4,1 %.', undefined, 'coincide', 'avance'],
      ['2026-12-09', 'El IPC fue del 4,1 %.', undefined, 'coincide', 'avance'],
      ['2026-12-09', final, 'avance', 'no_comprobable', 'avance'],
      ['2026-12-15', final, 'definitivo', 'coincide', 'definitivo'],
      ['2026-12-16', final, undefined, 'coincide', 'definitivo'],
      ['2026-12-08', final, undefined, 'no_comprobable', undefined],
    ]) {
      const r = await comprobar(fecha, cita, peticion);
      assert.equal(r.veredicto, veredicto);
      assert.equal(r.nuestro_dato.valor, 4.1);
      assert.equal(r.nuestro_dato.estado, marca);
      if (marca) for (const k of ['explicacion', 'como_citar']) assert.ok(r[k].includes(marca), r[k]);
      else assert.doesNotMatch(r.como_citar, /definitivo/);
    }
    const sinArchivo = await comprobar('2026-11-29', final);
    assert.equal(sinArchivo.motivo, 'sin_edicion');
    assert.equal(sinArchivo.veredicto, 'no_comprobable');
  });
  await caso('vivienda: la nota, la serie y el resumen judicial identifican su propia medida', async () => {
    const eh = { dato: 'ejecuciones-hipotecarias', periodo: '2026-T3', unidad: '%', tipo: 'variacion', desde: 'hace un año', sentido: 'sube' };
    const lau = { dato: 'desahucios-alquiler', periodo: '2026-T2', unidad: 'lanzamientos' };
    for (const [dato, fuente, valor, esperado] of [
      [eh, 'INE', 15.8, 'no_comparable'], [eh, 'INE, nota de prensa EH3T26', 15.8, 'coincide'],
      [eh, 'INE, serie EH1296', 15.5, 'coincide'], [eh, 'INE, serie EH1296', 15.8, 'no_coincide'],
      [eh, 'INE, nota de prensa EH3T26', 15.5, 'no_coincide'], [lau, 'CGPJ', 2244, 'no_comparable'],
      [lau, 'CGPJ, hoja Resumen', 2244, 'coincide'], [lau, 'CGPJ, serie por TSJ', 2774, 'coincide'],
      [lau, 'CGPJ, serie por TSJ', 2244, 'no_coincide'],
      [{ ...lau, tipo: 'variacion', desde: 'hace un año', sentido: 'baja', unidad: '%' }, 'CGPJ, hoja Resumen', 57.7, 'coincide'],
    ]) {
      const r = await una({ ...dato, fuente_citada: fuente, valor }, '2026-12-09');
      assert.equal(r.veredicto, esperado, fuente + ' ' + valor + ': ' + r.explicacion);
      assert.equal(r.nota_documental.ambito, 'España');
      assert.match(r.como_citar, /EH1296|530 lanzamientos/);
    }
    const otro = await una({ ...eh, desde: 'trimestre anterior', fuente_citada: 'INE, nota de prensa', valor: 15.8 });
    assert.ok(!otro.cifra_del_documento && otro.veredicto !== 'coincide');
    const fuera = await una({ ...lau, lugar: 'Canarias', tipo_lugar: 'comunidad', valor: 2244 });
    assert.ok(!fuera.nota_documental && !fuera.cifra_del_documento);
  });
  await caso('ECV distingue AROPE, umbral monetario, edad, ingresos y carencias', async () => {
    const cotejar = (dato,cita,valor,periodo='2025') => una({dato,cita,valor,periodo,unidad:'%',lugar:'España'});
    for (const [dato,cita,valor,tabla] of [
      ['riesgo-pobreza','Pobreza monetaria de toda la población',19.5,'ilc_li02'],
      ['pobreza-infantil','Pobreza monetaria de menores de 18 años',33.8,'ilc_li02'],
      ['pobreza-infantil','Pobreza monetaria de menores de 18 años',28.4,'ilc_li02'],
      ['riesgo-pobreza','Ingresos inferiores al 60 % de la mediana nacional',25.7,'ilc_li02'],
      ['pobreza-infantil','Tasa AROPE en menores de 16 años',33.8,'ilc_peps01n'],
      ['riesgo-pobreza','Tasa AROPE de 16 a 64 años',25.7,'ilc_peps01n'],
      ['pobreza-infantil','Tasa AROPE de adultos',33.8,'ilc_peps01n'],
      ['comida-proteinas-no-puede','Carencia material y social severa',5.4,'ilc_mdsd11'],
      ['riesgo-pobreza','Hogares con muy baja intensidad en el empleo',8.0,'ilc_lvhl11n'],
    ]) {
      const r=await cotejar(dato,cita,valor);
      assert.equal(r.veredicto,'no_comparable',cita);
      assert.ok(r.enlace.includes(tabla) && !r.nuestro_dato && !r.como_citar);
    }
    // Los tres componentes de la tasa AROPE para toda la población tienen ficha propia desde el 17-12-2026: se cotejan
    // con ella, y una cifra de la AROPE presentada como pobreza monetaria ya no es «no comparable», sino que no coincide.
    for (const [dato,cita,valor,veredicto,id] of [
      ['riesgo de pobreza monetaria','En riesgo de pobreza monetaria, sin contar exclusión social',19.5,'coincide','riesgo-pobreza-monetaria'],
      ['riesgo de pobreza monetaria','En riesgo de pobreza monetaria, sin contar exclusión social',25.7,'no_coincide','riesgo-pobreza-monetaria'],
      ['carencia material y social severa','Población en carencia material y social severa',8.1,'coincide','carencia-material-severa'],
      ['baja intensidad en el empleo','Hogares con muy baja intensidad en el empleo',8.0,'coincide','baja-intensidad-trabajo'],
    ]) {
      const r=await cotejar(dato,cita,valor);
      assert.equal(r.veredicto,veredicto,`${cita} (${valor})`);
      assert.ok(r.enlace.endsWith(`/indicador/${id}/`) && r.nuestro_dato?.periodo === '2025', `${cita}: ${r.enlace}`);
    }
    const otro = await cotejar('pobreza-infantil','Menores de 18 años con ingresos inferiores al 50 % de la mediana nacional',28.4);
    assert.equal(otro.operacion.seleccion.umbral_solicitado_pct,50);
    assert.equal(otro.operacion.seleccion.age,'Y_LT18');
    assert.equal(otro.operacion.seleccion.rskpovth,undefined);
    assert.equal((await cotejar('riesgo-pobreza','Riesgo de pobreza',25.7)).veredicto,'no_comparable');
    assert.equal((await cotejar('riesgo-pobreza','La tasa AROPE en la ECV 2025, con ingresos de 2024',25.7,'2024')).veredicto,'no_comparable');
    for (const [id,cita,v] of [
      ['riesgo-pobreza','La tasa AROPE, que incluye la pobreza monetaria, fue del 25,7 % en la ECV 2025 con ingresos de 2024',25.7],
      ['pobreza-infantil','El riesgo de pobreza o exclusión social en menores de 18 años fue del 33,8 %',33.8],
      ['comida-proteinas-no-puede','No pudieron permitirse una comida de carne o pescado cada dos días',5.4],
    ]) assert.equal((await cotejar(id,cita,v)).veredicto,'coincide',cita);
  });
  await caso('ICLA y ETCL son operaciones diferentes aunque ambas sean del INE', async () => {
    for (const [dato, fuente_citada, cita, valor, unidad] of [
      ['coste laboral armonizado', 'INE', 'Coste laboral armonizado', 2512.68, 'euros al mes'],
      ['coste-salarial-trabajador', 'INE, Índice de Coste Laboral Armonizado', 'Coste laboral', 2512.68, 'euros al mes'],
      ['coste laboral', 'INE', 'ICLA corregido', 3.5, '%'],
      ['ICLA sin ajustar', 'INE', 'Serie original', 2.8, '%'],
    ]) {
      const f = await una({ dato, cita, fuente_citada, valor, unidad, periodo: '2026-T3' }, '2026-12-09');
      assert.equal(f.veredicto, 'no_comparable');
      assert.equal(f.operacion.catalogo.herramienta, 'buscar_catalogo');
      assert.ok(!f.nuestro_dato && !f.como_citar);
    }
  });
  await caso('lugares', async () => {
    // Un nombre que vale para varios lugares no da «no coincide» sin decir cuál.
    const dudoso = await una({ dato: 'tasa-paro', valor: 30, unidad: '%', lugar: 'Valencia' });
    assert.equal(dudoso.veredicto, 'no_comparable');
    assert.match(dudoso.explicacion, /tipo_lugar/);
    assert.equal((await una({ dato: 'tasa-paro', valor: 30, unidad: '%', lugar: 'Valencia', tipo_lugar: 'provincia' })).veredicto, 'no_coincide');
    // No se da el dato de la provincia por el del municipio.
    const muni = await una({ dato: 'tasa-paro', valor: 30, unidad: '%', lugar: 'Getafe' });
    assert.equal(muni.veredicto, 'sin_dato');
    assert.match(muni.explicacion, /No se sustituye/);
    assert.equal((await una({ dato: 'paro', valor: 7, unidad: '%', lugar: 'Francia' })).veredicto, 'sin_dato');
  });
  await caso('otra serie, otra unidad, otra fuente', async () => {
    const juvenil = await una({ dato: 'paro', valor: 23.33, unidad: '%' });
    assert.equal(juvenil.veredicto, 'no_comparable');
    assert.equal(juvenil.otras_series[0].id, 'tasa-paro-juvenil');
    // La frase nombra el matiz de una serie hermana («juvenil», «subyacente») que `dato` calla: la serie ya no es segura.
    const matiz = (await llamar({ cifras: [{ cita: 'El paro juvenil está en el 55 %', dato: 'paro', valor: 55, unidad: '%' }] })).cifras[0];
    assert.equal(matiz.veredicto, 'no_comparable');
    assert.match(matiz.explicacion, /juvenil/);
    assert.equal((await llamar({ cifras: [{ cita: 'El paro está en el 55 %', dato: 'paro', valor: 55, unidad: '%' }] })).cifras[0].veredicto, 'no_coincide');
    assert.equal((await llamar({ cifras: [{ cita: 'La inflación subyacente fue del 19 %', dato: 'inflación', valor: 19, unidad: '%' }] })).cifras[0].veredicto, 'no_comparable');
    assert.equal((await una({ dato: 'tasa-paro', valor: 2.4, unidad: 'millones de personas' })).veredicto, 'no_comparable');
    // Una variación anual que sale cada mes o cada trimestre (el PIB, la inflación): si la frase da el cambio sobre el
    // periodo anterior, o habla de un cambio sin decir que es en un año, no hay «no coincide».
    const plazo = async (cita, mas) => (await llamar({ cifras: [{ cita, valor: 19.9, unidad: '%', ...mas }] })).cifras[0];
    const trimestral = await plazo('El PIB creció un 19,9 % en el tercer trimestre', { dato: 'PIB', tipo: 'variacion', sentido: 'sube', desde: 'trimestre anterior' });
    assert.equal(trimestral.veredicto, 'no_comparable');
    assert.match(trimestral.explicacion, /trimestre anterior/);
    assert.equal((await plazo('El PIB creció un 19,9 % en el tercer trimestre', { dato: 'crecimiento del PIB' })).veredicto, 'no_comparable');
    assert.equal((await plazo('Los precios subieron un 19,9 % en noviembre', { dato: 'IPC', tipo: 'variacion', sentido: 'sube' })).veredicto, 'no_comparable');
    assert.equal((await plazo('La inflación mensual fue del 19,9 %', { dato: 'inflación' })).veredicto, 'no_comparable');
    // Con «interanual», con la tasa dicha como nivel o con «sube al», sí es la misma medida.
    assert.equal((await plazo('El PIB creció un 19,9 % interanual', { dato: 'PIB', tipo: 'variacion', sentido: 'sube' })).veredicto, 'no_coincide');
    assert.equal((await plazo('La inflación está en el 19,9 %', { dato: 'inflación' })).veredicto, 'no_coincide');
    assert.equal((await plazo('La inflación subió al 19,9 % en noviembre', { dato: 'inflación' })).veredicto, 'no_coincide');
    assert.equal((await plazo('La inflación subyacente fue del 19,9 %', { dato: 'inflación subyacente' })).veredicto, 'no_coincide');
    // Una serie de niveles (el paro registrado) sí da el cambio sobre el mes anterior.
    assert.equal((await plazo('El paro bajó un 19,9 % en un mes', { dato: 'paro registrado', tipo: 'variacion', sentido: 'baja', desde: 'mes anterior' })).veredicto, 'no_coincide');
    // Los parados «según la EPA» van con la serie de la EPA (parados-epa, en miles), no con el paro registrado; una cifra
    // redondeada a millones coincide, pero con el aviso de que el redondeo es grueso.
    const epa = await una({ dato: 'parados', valor: 3, unidad: 'millones', fuente_citada: 'EPA' });
    assert.equal(epa.dato.id, 'parados-epa');
    assert.equal(epa.veredicto, 'coincide');
    assert.match(epa.explicacion, /redondea mucho/);
    assert.equal((await una({ dato: 'parados', valor: 4, unidad: 'millones', fuente_citada: 'EPA' })).veredicto, 'no_coincide');
    // Una cifra a años luz de la serie mide otra cosa.
    assert.equal((await una({ dato: 'turistas-internacionales', valor: 97, unidad: 'millones' })).veredicto, 'no_comparable');
    // Un año frente a una serie mensual: puede ser el total.
    assert.equal((await una({ dato: 'turistas-internacionales', valor: 13, unidad: 'millones', periodo: '2025' })).veredicto, 'no_comparable');
  });
  await caso('el déficit en positivo', async () => {
    const d = indice.ind.find((x) => x.id === 'deficit-pib');
    const r = await una({ dato: 'déficit público', valor: Math.abs(d.last[1]), unidad: '% del PIB', periodo: d.last[0] });
    assert.equal(r.veredicto, 'coincide');
    assert.ok(r.avisos.some((a) => a.includes('saldo')));
  });
  await caso('periodos escritos a mano', async () => {
    for (const p of ['2026-T3', '2026-Q3', 'tercer trimestre de 2026', '3T 2026', 'T3 2026']) assert.equal((await una({ dato: 'tasa-paro', valor: 10.18, unidad: '%', periodo: p })).nuestro_dato.periodo, '2026-Q3', p);
    const raro = await una({ dato: 'tasa-paro', valor: 10.18, unidad: '%', periodo: 'el otoño pasado' });
    assert.equal(raro.veredicto, 'no_comparable');
    assert.match(raro.explicacion, /periodo/);
  });
  await caso('INSS: euros corrientes y pensiones en vigor a día 1', async () => {
    const jubilacion = { dato: 'pension-media-jubilacion', unidad: '€/mes', periodo: '2025-12', valor: 1512.73 };
    const ejemplos = [
      ['A 31 de diciembre de 2025 la pensión media fue de 1.512,73 €.', 'no_comparable'],
      ['La pensión media al 31/12/2025 fue de 1.512,73 €.', 'no_comparable'],
      ['La pensión media al cierre de diciembre fue de 1.512,73 €.', 'no_comparable'],
      ['A 1 de noviembre de 2025 la pensión fue de 1.512,73 €.', 'no_comparable'],
      ['La pensión media ajustada por inflación fue de 1.512,73 euros constantes.', 'no_comparable'],
      ['La pensión de jubilación a 1 de diciembre de 2025 fue de 1.512,73 euros corrientes.', 'coincide'],
      ['El artículo publicado el 31 de diciembre de 2025 da la pensión a 1 de diciembre de 2025 sin ajustar por inflación.', 'coincide'],
    ];
    for (const [cita, esperado] of ejemplos) {
      const r = await una({ ...jubilacion, cita }, '2026-12-09');
      assert.equal(r.veredicto, esperado, cita);
      if (esperado === 'coincide') assert.match(r.como_citar, /euros corrientes.*día 1/);
      else assert.match(r.enlace, /seg-social/);
    }
    for (const [dia, esperado] of [['01','coincide'],['31','no_comparable']]) {
      const r = await una({ ...jubilacion, periodo: '2025-12-' + dia }, '2026-12-09');
      assert.equal(r.veredicto, esperado);
    }
  });
  await caso('veinte cifras caben en una respuesta', async () => {
    const muchas = indice.ind.filter((x) => x.lv & 1).slice(0, MAX_CIFRAS).map((x) => ({ cita: `«${x.n}» en Andalucía es de ${x.last[1]} ${x.u}, según el texto que se comprueba, con una frase larga para medir el tamaño`, dato: x.id, valor: 1, unidad: x.u, lugar: 'Andalucía' }));
    const r = await llamar({ cifras: muchas, fecha_del_texto: '2026-12-01' });
    assert.equal(r.cifras.length + (r.sin_comprobar?.cifras.length ?? 0), MAX_CIFRAS);
    assert.ok(JSON.stringify(r).length < 60_000, `la respuesta pesa ${JSON.stringify(r).length}`);
    assert.throws(() => herramienta.entrada.parse({ cifras: [...muchas, muchas[0]] }), 'más de veinte se rechazan');
  });

  console.log(`comprobar_cifras: ${hechas} cotejos. Indicadores con su propio dato: ${propios} de ${indice.ind.length}; en dos comunidades: ${lugares}; cifras cambiadas que salen «no coincide»: ${firmes} de ${cambiadas}.`);
  console.log(`Frases reales: ${FRASES.length} (${Object.entries(cuenta).map(([v, n]) => `${v} ${n}`).join(', ')}). Falsos «no coincide»: ${falsos}.`);
} finally {
  await fs.rm(temporal, { recursive: true, force: true });
}
if (fallos.length) {
  console.error(`\n${fallos.length} fallos:\n- ${fallos.slice(0, 60).join('\n- ')}${fallos.length > 60 ? `\n… y ${fallos.length - 60} más` : ''}`);
  process.exit(1);
}
