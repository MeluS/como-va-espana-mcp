// Un solo índice para descargas y MCP, antes de publicar cualquier activo.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
const dist = new URL('../dist/', import.meta.url);
const leer = (ruta) => JSON.parse(readFileSync(new URL(ruta, dist), 'utf8'));
const web = leer('datos/indicadores.json');
const mcp = leer('mcp-datos/indice.json');
const porId = new Map(mcp.ind.map((x) => [x.id, x]));
assert.match(mcp.version_catalogo, /^[a-f0-9]{20}$/);
assert.equal(porId.size, mcp.ind.length);
assert.equal(web.total, web.indicators.length);
assert.equal(porId.size, web.total);
for (const x of web.indicators) {
  const y = porId.get(x.id);
  assert.ok(y && porId.delete(x.id), x.id);
  assert.deepEqual([y.n, y.s, y.src, y.last], [x.name, x.section, x.source, [x.last.t, x.last.v]], x.id);
  const { points } = leer('datos/' + x.id + '.json');
  assert.equal(points.length, x.points, x.id);
  assert.ok(points.every((p, i) => Number.isFinite(p.v) && p.t && (!i || p.t > points[i - 1].t)), x.id);
  assert.deepEqual([points.at(-1).t, points.at(-1).v], y.last, x.id);
}
console.log(web.total, 'series verificadas. Catálogo', mcp.version_catalogo);
if (process.argv.includes('--registrar')) {
  const revision = randomUUID();
  const utc = new Date().toISOString();
  writeFileSync(new URL('revision.json', dist), JSON.stringify({ revision, utc, catalogo: mcp.version_catalogo }));
  const linea = [utc, revision, mcp.version_catalogo, process.env.GITHUB_SHA ?? 'local'].join(' · ');
  console.log(linea);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, linea + '\n');
}
