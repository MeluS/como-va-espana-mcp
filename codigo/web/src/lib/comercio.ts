// Con quién comercia cada territorio (data/comercio/socios.json, de ingest/scripts/comercio_exterior.py). Lo comparten la
// ficha de las exportaciones e importaciones de bienes y el MCP (`datos_a_fondo`, tema `comercio_exterior`).
export type SociosFila = { codigo?: string; pais?: string; capitulo?: string; producto?: string; millones: number; pct: number };
export type SociosFlujo = { millones: number; union_europea_pct: number; paises: (SociosFila & { codigo: string; pais: string })[]; productos: (SociosFila & { capitulo: string; producto: string })[] };
export type SociosTerritorio = { nivel: 'es' | 'ccaa' | 'prov'; codigo: string | null; nombre: string; exportaciones?: SociosFlujo; importaciones?: SociosFlujo };
export type ComercioSocios = {
  actualizado: string; desde: string; hasta: string; meses: number; provisional: boolean; fuente: string; url: string; que_es: string;
  territorios: Record<string, SociosTerritorio>;
};

const llano = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

/** El territorio cuyo nombre (o una de sus partes, «Alicante» en «Alicante/Alacant») casa con la consulta; España si no hay. */
export function buscarSocios(S: ComercioSocios, consulta?: string | null): SociosTerritorio[] {
  const q = llano(consulta ?? '');
  if (!q || q === 'espana') return [S.territorios.es];
  const todos = Object.values(S.territorios).filter((t) => t.nivel !== 'es');
  const partes = (t: SociosTerritorio) => [llano(t.nombre), ...t.nombre.split(/[/,]/).map(llano)].filter(Boolean);
  const exactos = todos.filter((t) => partes(t).some((p) => p === q || p.split(' ').reverse().join(' ') === q));
  if (exactos.length) return exactos;
  return todos.filter((t) => partes(t).some((p) => p.includes(q) || q.includes(p)));
}
