// Casos de contrato y permisos con datos ficticios: nunca se publican ni usan red.
import assert from 'node:assert/strict';

export async function probarConsumo({ caso, consultarEstudiosConsumo, SALIDA_ESTUDIOS_CONSUMO }) {
  const edicion = {
    id: 'muestra-2025', estudio: 'muestra', titulo: 'Estudio de prueba', url: 'https://www.ocu.org/estudio',
    publicado_el: '2026-03-01', periodo: '2025', periodo_texto: '2025', trabajo_campo: { desde: '2025-01-01', hasta: '2025-12-31' },
    muestra: [{ tipo: 'hogares', n: 30 }], metodologia: { descripcion: 'Muestra ficticia', url: 'https://www.ocu.org/metodo', limitaciones: ['No representa a la población nacional.'], version: 'a' },
    derechos: { estado: 'autorizado', evidencia_url: 'https://www.ocu.org/permiso', canales: { web: false, mcp: true, descarga: false, social: false } },
    validacion: { estado: 'validado', motivos: [], revisado_el: '2026-03-02' }, canal: 'mcp', datos_disponibles: true, motivos_sin_datos: [],
    observaciones: [
      { id: 'a', metrica: 'coste', etiqueta: 'Cadena A', valor: 123.45, unidad: 'euros', periodo: '2025', entidad: 'Cadena A', territorio: 'Madrid', cesta: 'cesta-a', fuente_url: 'https://www.ocu.org/estudio', localizador: 'Tabla 1', grupo_comparable: 'cesta-a' },
      { id: 'b', metrica: 'coste', etiqueta: 'Cadena B', valor: 0, unidad: 'euros', periodo: '2025', entidad: 'Cadena B', territorio: 'Madrid', cesta: 'cesta-b', fuente_url: 'https://www.ocu.org/estudio', localizador: 'Tabla 2', grupo_comparable: 'cesta-b' },
    ], graficas: [],
  };
  const fixture = () => ({ updated_at: '2026-03-02', fuente: { id: 'ocu', nombre: 'OCU', url: 'https://www.ocu.org/', oficial: false }, estudios: [{
    id: 'muestra', titulo: 'Supermercados de prueba', tema: 'precios', resumen: 'Estudio de la cesta de la compra', palabras_clave: ['supermercados baratos'],
    frecuencia: 'anual', ultima_edicion: edicion.id, ediciones: [edicion.id], ediciones_detalle: [structuredClone(edicion)], relacionados: [], acceso: 'publico', url: edicion.url,
  }] });
  const leer = (d, args = {}, canal = 'mcp') => consultarEstudiosConsumo(d, { estudio: 'muestra', ...args }, canal);
  await caso('OCU: fuente no oficial, periodo observado y procedencia por observación', async () => {
    const r = leer(fixture());
    SALIDA_ESTUDIOS_CONSUMO.parse(r);
    assert.equal(r.oficial, false); assert.equal(r.fuente.oficial, false);
    const e = r.estudios[0].ediciones[0];
    assert.equal(e.publicado_el, '2026-03-01'); assert.equal(e.periodo, '2025');
    assert.match(e.observaciones[0].texto, /123\.45 euros \(2025\)/);
    assert.equal(e.observaciones[0].localizador, 'Tabla 1');
    assert.notEqual(r.licencia, 'CC BY 4.0');
    assert.equal(e.observaciones[1].valor, 0, 'cero es un dato y no una ausencia');
    assert.notEqual(e.observaciones[0].grupo_comparable, e.observaciones[1].grupo_comparable);
    const antiguo = fixture();
    antiguo.estudios[0].ediciones_detalle[0].periodo = '2020';
    antiguo.estudios[0].ediciones_detalle[0].periodo_texto = '2020';
    assert.match(leer(antiguo).estudios[0].ediciones[0].antiguedad, /Estudio de 2020/);
  });
  await caso('OCU: todos los permisos y la validación son necesarios', async () => {
    for (const cambiar of [
      e => { e.derechos.estado = 'pendiente'; }, e => { e.derechos.evidencia_url = null; },
      e => { e.derechos.evidencia_url = 'javascript:123.45'; }, e => { e.derechos.canales.mcp = false; },
      e => { e.validacion.estado = 'inconsistente'; }, e => { e.validacion.estado = 'pendiente'; },
      e => { e.datos_disponibles = false; }, e => { e.canal = 'web'; },
    ]) {
      const d = fixture(); cambiar(d.estudios[0].ediciones_detalle[0]);
      const e = leer(d).estudios[0].ediciones[0];
      assert.deepEqual(e.observaciones, []); assert.equal(e.datos_disponibles, false); assert.ok(e.motivos_sin_datos.length);
      assert.ok(e.fuente_url); assert.ok(e.metodologia.descripcion);
    }
    const web = leer(fixture(), {}, 'web').estudios[0].ediciones[0];
    assert.deepEqual(web.observaciones, [], 'el permiso MCP no autoriza el buscador web');
  });
  await caso('OCU: filtros no inventan cobertura ni usan fecha de publicación', async () => {
    const d = fixture();
    assert.equal(leer(d, { territorio: 'Madrid', entidad: 'Cadena A' }).estudios[0].ediciones[0].observaciones.length, 1);
    const ausente = leer(d, { territorio: 'Mad' }).estudios[0].ediciones[0];
    assert.deepEqual(ausente.observaciones, []); assert.match(ausente.motivos_sin_datos.join(' '), /Sin dato publicado para ese territorio/);
    assert.equal(leer(d, { desde: '2026', hasta: '2026' }).estudios[0].ediciones.length, 0);
    assert.equal(leer(d, { desde: '2025', hasta: '2025' }).estudios[0].ediciones[0].observaciones.length, 2);
    const limitado = leer(d, { limite: 1 }).estudios[0].ediciones[0];
    assert.equal(limitado.observaciones.length, 1); assert.equal(limitado.observaciones_omitidas, 1);
    assert.throws(() => leer(d, { desde: '2026', hasta: '2025' }), /inicio del periodo/);
  });
  await caso('OCU: catálogo, búsqueda vacía e identificadores desconocidos', async () => {
    const d = fixture();
    const catalogo = consultarEstudiosConsumo(d, { consulta: 'supermercados baratos' });
    assert.equal(catalogo.estudios.length, 1); assert.equal(catalogo.estudios[0].ediciones[0].observaciones, undefined);
    assert.deepEqual(consultarEstudiosConsumo(d, { consulta: 'zzzqqq' }).estudios, []);
    assert.throws(() => leer(d, { fuente: 'otra' }), /No hay una fuente/);
    assert.throws(() => leer(d, { estudio: 'desconocido' }), /No hay ningún estudio/);
    assert.throws(() => leer(d, { edicion: 'inexistente' }), /No hay una edición/);
  });
}
