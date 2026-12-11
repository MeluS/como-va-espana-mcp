// Fecha de última modificación de cada página para el mapa del sitio (lastmod).
// Sale de data/cambios.json (ingest/scripts/cambios.py), que apunta cuándo cambiaron de verdad los datos de cada
// indicador: los ficheros se reescriben cada noche aunque no traigan nada nuevo, y una fecha que cambia siempre
// hace que los buscadores dejen de hacerle caso. Las páginas que no dependen de las series van sin fecha.
import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve(process.env.DATA_DIR ?? '../data');
const read = (f) => { try { return JSON.parse(fs.readFileSync(path.join(DATA_DIR, f), 'utf8')); } catch { return null; } };

/** Los indicadores que enseñan las páginas de clasificación de municipios (los de METRICS en lib/municipios.ts). */
export const RANKING_IDS = ['poblacion', 'edad-media', 'mayores-65-pct', 'menores-16-pct', 'poblacion-nacida-extranjero', 'migracion-exterior', 'espanoles-extranjero', 'esperanza-vida', 'paro-registrado', 'tasa-paro-municipios', 'afiliados-ss-ultimo-dia', 'renta-media', 'renta-hogar', 'gini-renta', 'renta-p80-p20', 'alquiler-medio', 'alquiler-m2', 'precio-vivienda-m2', 'precio-compraventa-vivienda', 'transacciones-vivienda', 'criminalidad-tasa', 'viviendas-turisticas-pct', 'ayto-gasto-habitante', 'ayto-impuestos-habitante', 'ayto-saldo-habitante', 'ayto-gasto-social-habitante', 'ayto-deuda-habitante', 'sueldo-alcalde', 'ibi-tipo-urbana', 'ivtm-turismo', 'viviendas-vacias-pct', 'viviendas-no-principales-pct'];

/** Devuelve una función que da la fecha (ISO) de una dirección completa, o undefined si la página va sin fecha. */
export function lastmodFor() {
  const cambios = read('cambios.json') ?? {};
  const raw = read('catalog.json');
  const cat = Array.isArray(raw) ? raw : raw?.indicators ?? [];
  const fecha = (id) => cambios[id]?.fecha;
  const max = (ids) => ids.map(fecha).filter(Boolean).sort().pop();
  const all = max(cat.map((i) => i.id));
  const bySection = new Map();
  for (const i of cat) { if (!bySection.has(i.section)) bySection.set(i.section, []); bySection.get(i.section).push(i.id); }
  const territory = max(cat.filter((i) => i.has_ccaa || i.has_prov).map((i) => i.id));
  const muni = max([...cat.filter((i) => i.has_muni).map((i) => i.id), ...RANKING_IDS]);
  const ranking = max(RANKING_IDS);
  const eu = max(cat.filter((i) => i.has_eu || i.has_paises).map((i) => i.id));
  return (url) => {
    const p = new URL(url).pathname;
    const parts = p.split('/').filter(Boolean);
    if (!parts.length) return all;
    const [a, b] = parts;
    if (a === 'indicador' && b) return fecha(b);
    // Versión en inglés (/en/): la portada cambia con cualquier dato y cada ficha, con el suyo.
    if (a === 'en') return b === 'indicator' && parts[2] ? fecha(parts[2]) : b ? undefined : all;
    // Catalán, gallego y euskera (/ca/, /gl/, /eu/), igual: /ca/indicador/<id>/, /eu/adierazlea/<id>/.
    if (a === 'ca' || a === 'gl' || a === 'eu') return parts[2] ? fecha(parts[2]) : b ? undefined : all;
    if (a === 'noticias-de-datos' && b) return read(`articulos-datos/${b}.json`)?.publicado?.slice(0, 10);
    if (a === 'municipio' || (a === 'territorios' && b === 'municipios')) return muni;
    if (a === 'clasificacion') return ranking;
    if (a === 'territorios') return territory;
    if (a === 'europa') return eu;
    if (parts.length === 1 && bySection.has(a)) return max(bySection.get(a));
    return undefined;
  };
}
