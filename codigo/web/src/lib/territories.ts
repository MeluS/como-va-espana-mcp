// Comunidades autónomas y provincias: nombres, direcciones y a qué comunidad pertenece cada provincia.
import { PROVINCIAS } from './data';

import { CCAA, CCAA_PROV } from './ccaa-prov';
export { CCAA, CCAA_PROV };

export type Territory = { level: 'ccaa' | 'prov'; code: string; name: string; slug: string; kind: string; ccaa: string; provs: string[] };

export const slugify = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const PROV_CCAA: Record<string, string> = {};
for (const [c, ps] of Object.entries(CCAA_PROV)) for (const p of ps) PROV_CCAA[p] = c;

/** Las 19 comunidades y ciudades autónomas y las provincias de las comunidades con más de una. */
export function territories(): Territory[] {
  const out: Territory[] = [];
  for (const [code, name] of Object.entries(CCAA)) {
    out.push({ level: 'ccaa', code, name, slug: slugify(name), kind: Number(code) >= 18 ? 'Ciudad autónoma' : 'Comunidad autónoma', ccaa: code, provs: CCAA_PROV[code] });
  }
  for (const [code, name] of Object.entries(PROVINCIAS)) {
    const ccaa = PROV_CCAA[code];
    if (CCAA_PROV[ccaa].length > 1) out.push({ level: 'prov', code, name, slug: slugify(name), kind: 'Provincia', ccaa, provs: [code] });
  }
  return out;
}

/** Dirección de la ficha. Una provincia que es toda su comunidad (Madrid, Asturias...) lleva a la de la comunidad. */
export function territoryHref(level: 'ccaa' | 'prov', code: string): string | undefined {
  if (level === 'ccaa') return CCAA[code] ? `/territorios/${slugify(CCAA[code])}/` : undefined;
  const ccaa = PROV_CCAA[code];
  if (!ccaa) return undefined;
  return CCAA_PROV[ccaa].length > 1 ? `/territorios/${slugify(PROVINCIAS[code])}/` : `/territorios/${slugify(CCAA[ccaa])}/`;
}
