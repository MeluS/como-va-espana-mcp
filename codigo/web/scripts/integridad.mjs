// Se leen bytes finales, con BOM y saltos de línea. La huella nunca se calcula
// volviendo a serializar la serie desde el Worker.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const dist = fileURLToPath(new URL('../dist', import.meta.url));
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
const leer = (ruta) => JSON.parse(readFileSync(dist + ruta, 'utf8'));
const guardar = (ruta, objeto) => writeFileSync(dist + ruta, JSON.stringify(objeto));
const web = leer('/datos/indicadores.json');
const mcp = leer('/mcp-datos/indice.json');
const revision = leer('/revision.json');
assert.equal(revision.catalogo, mcp.version_catalogo);
const archivos = Object.create(null);
const nacionales = Object.create(null);
function registrar(ruta) {
  assert.ok(!archivos[ruta], ruta);
  const bytes = readFileSync(dist + ruta);
  assert.ok(bytes.length > 0, ruta);
  archivos[ruta] = { bytes: bytes.length, sha256: sha(bytes) };
}
for (const x of web.indicators) {
  assert.match(x.id, /^[a-z0-9-]+$/);
  for (const url of Object.values(x.files).sort()) {
    const ruta = new URL(url).pathname;
    assert.equal(url, 'https://comovaespana.es' + ruta);
    assert.match(ruta, /^\/datos\/(historial\/)?[a-z0-9-]+(\.[a-z]+)?\.(csv|json)$/);
    registrar(ruta);
  }
  nacionales[x.id] = archivos['/datos/' + x.id + '.json'].sha256;
}
// Fuera de ind: version_catalogo identifica los metadatos. La serie puede
// cambiar en un periodo antiguo sin que cambie el último dato del índice.
guardar('/mcp-datos/indice.json', { ...mcp, sha256_json: nacionales });
for (const ruta of ['/datos/indicadores.json', '/datos/indicadores.csv', '/mcp-datos/indice.json',
  '/mcp-datos/previsiones.json', '/mcp-datos/panorama.json', '/mcp-datos/informes.json']) registrar(ruta);
const ruta = '/datos/integridad.json';
guardar(ruta, { formato: 1, catalogo: revision.catalogo, archivos });
const integridad = sha(readFileSync(dist + ruta));
guardar('/revision.json', { ...revision, integridad });
const linea = Object.keys(archivos).length + ' archivos · SHA-256 de integridad.json ' + integridad;
console.log(linea);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, linea + '\n');
