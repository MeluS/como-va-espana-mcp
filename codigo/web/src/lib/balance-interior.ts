import type { Point } from './format';

type Par = { anterior: number | null; actual: number | null };
export type Ediciones = Record<string, { edicion: string; mes_fin: number; fuente: string; estado: string;
  nota_fuente?: string; territorios: Record<string, Par> }>;

function ventana(year: number, month: number, months: number) {
  const fecha = (y:number, m:number) => `${y}-${String(m).padStart(2,'0')}`;
  return { desde: month >= months ? fecha(year, month-months+1) : fecha(year-1, month-months+13), hasta:fecha(year, month) };
}

function cambio(par: Par) {
  const { anterior, actual } = par;
  return { ...par, diferencia: anterior === null || actual === null ? null : actual - anterior,
    variacion_pct: anterior === null || actual === null || anterior === 0 ? null : (actual-anterior)/anterior*100 };
}

/** Vincula dos comparaciones independientes por código de territorio y corte, sin completar huecos. */
export function conBalance(puntos: Point[], ediciones: Ediciones, codigo: string, tasa: boolean): Point[] {
  const porPeriodo = new Map(puntos.map(p => [p.t, p]));
  return puntos.map(p => {
    const e = ediciones[p.t];
    const par = e?.territorios[codigo];
    if (!par) return p;
    const year = Number(p.t.slice(0,4)), m = e.mes_fin;
    const previo = porPeriodo.get(`${year-1}${p.t.slice(4)}`);
    if (!tasa && m === 12 && par.actual !== null && p.v !== par.actual)
      throw new Error(`Interior ${codigo}/${p.t}: el recuento anual difiere de su edición`);
    return { ...p, ...(!tasa && m === 12 && par.actual !== null && e.estado === 'provisional' ? {s:'provisional' as const} : {}), comparacion_interior: {
      edicion: e.edicion, codigo_territorio: codigo, fuente: e.fuente, nota_fuente:e.nota_fuente,
      misma_edicion: { ...cambio(par), periodo_anterior: ventana(year-1,m,m), periodo_actual: ventana(year,m,m),
        unidad:'infracciones', estado:e.estado },
      cierres_publicados: { ...cambio({ anterior:previo?.v ?? null, actual:p.v }),
        periodo_anterior:ventana(year-1,m,12), periodo_actual:ventana(year,m,12),
        unidad:tasa ? 'infracciones por 1.000 habitantes' : 'infracciones',
        ...(tasa ? { calculo_tasa_anterior: previo?.calculo ?? null, calculo_tasa_actual: p.calculo ?? null } : {}) },
    }};
  });
}

export type ComparacionInterior = {
  edicion: string; codigo_territorio:string; fuente:string; nota_fuente?:string;
  misma_edicion: ReturnType<typeof cambio> & { periodo_anterior:ReturnType<typeof ventana>; periodo_actual:ReturnType<typeof ventana>; unidad:string; estado:string };
  cierres_publicados: ReturnType<typeof cambio> & { periodo_anterior:ReturnType<typeof ventana>; periodo_actual:ReturnType<typeof ventana>; unidad:string; calculo_tasa_actual?:Point['calculo'] | null; calculo_tasa_anterior?:Point['calculo'] | null };
};

export function citaBalance(b: ComparacionInterior) {
  const v = b.misma_edicion;
  const c = b.cierres_publicados;
  const n = (value:number|null) => value === null ? 'sin dato' : value.toLocaleString('es-ES',{useGrouping:'always'});
  return `Balance de Interior ${b.edicion}. De ${v.periodo_anterior.desde} a ${v.periodo_anterior.hasta}: ${n(v.anterior)} infracciones. De ${v.periodo_actual.desde} a ${v.periodo_actual.hasta}: ${n(v.actual)}. Diferencia en la misma edición: ${n(v.diferencia)} infracciones. Estado de esta edición: ${v.estado}. Entre cierres de doce meses, la serie pasa de ${n(c.anterior)} a ${n(c.actual)} ${c.unidad}. Fuente: ${b.fuente}.`;
}
