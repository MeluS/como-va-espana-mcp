// Comunidades autónomas y provincias: nombres, direcciones y a qué comunidad pertenece cada provincia.
import { PROVINCIAS } from './data';

export const CCAA: Record<string, string> = {
  '01': 'Andalucía', '02': 'Aragón', '03': 'Asturias', '04': 'Baleares', '05': 'Canarias', '06': 'Cantabria', '07': 'Castilla y León', '08': 'Castilla-La Mancha', '09': 'Cataluña',
  '10': 'Comunidad Valenciana', '11': 'Extremadura', '12': 'Galicia', '13': 'Madrid', '14': 'Murcia', '15': 'Navarra', '16': 'País Vasco', '17': 'La Rioja', '18': 'Ceuta', '19': 'Melilla',
};

export const CCAA_PROV: Record<string, string[]> = {
  '01': ['04', '11', '14', '18', '21', '23', '29', '41'], '02': ['22', '44', '50'], '03': ['33'], '04': ['07'], '05': ['35', '38'], '06': ['39'],
  '07': ['05', '09', '24', '34', '37', '40', '42', '47', '49'], '08': ['02', '13', '16', '19', '45'], '09': ['08', '17', '25', '43'], '10': ['03', '12', '46'],
  '11': ['06', '10'], '12': ['15', '27', '32', '36'], '13': ['28'], '14': ['30'], '15': ['31'], '16': ['01', '20', '48'], '17': ['26'], '18': ['51'], '19': ['52'],
};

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
