// Buscar un municipio por su nombre: sin tildes, por el principio de cualquiera de sus palabras. Vienen de más a menos
// habitantes, y el nombre exacto va antes.
export const llano = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
export function filtrar<X extends readonly [string, string, ...unknown[]]>(nombres: X[], q: string, tope = 4): X[] {
  const w = llano(q);
  if (!w) return [];
  const casan = nombres.filter(([, n]) => ` ${llano(n)}`.includes(` ${w}`));
  // «València/Valencia», «Alacant / Alicante»: cada mitad vale como nombre exacto.
  const exacto = (n: string) => n.split('/').some((x) => llano(x) === w);
  return [...casan.filter(([, n]) => exacto(n)), ...casan.filter(([, n]) => !exacto(n))].slice(0, tope);
}
