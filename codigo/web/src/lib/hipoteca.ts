// La misma cuenta para la ficha, las calculadoras y el MCP. Los tipos se expresan en porcentaje anual.
export const EJEMPLO_HIPOTECA = { capital: 150000, anos: 25, diferencial: 1 };
export const SIMULADOR_HIPOTECA = '/docentes/politica-monetaria/#simulador-hipotecario';

export function cuota(capital: number, anos: number, tipo: number) {
  const i = tipo / 1200, meses = anos * 12;
  return i === 0 ? capital / meses : capital * i / -Math.expm1(-meses * Math.log1p(i));
}

type Mes = { t: string; v: number };
type Prestamo = typeof EJEMPLO_HIPOTECA;
const centimos = (euros: number) => Math.round(euros * 100);

function escenario({ capital, anos, diferencial }: Prestamo, mes: Mes) {
  const tipo = Math.max(0, mes.v + diferencial);
  const pago = cuota(capital, anos, tipo);
  const mensual = centimos(pago);
  const intereses = centimos(capital * tipo / 1200);
  const total = centimos(pago * anos * 12);
  return {
    periodo: mes.t, euribor: mes.v, tipo, cuota: mensual / 100,
    interesesPrimera: intereses / 100, capitalPrimera: (mensual - intereses) / 100,
    total: total / 100, intereses: (total - centimos(capital)) / 100,
  };
}

export function compararHipoteca(prestamo: Prestamo, mesA: Mes, mesB: Mes) {
  const a = escenario(prestamo, mesA), b = escenario(prestamo, mesB);
  // El alumnado resta las dos cuotas que ve, ya redondeadas a céntimos.
  return { a, b, diferencia: (centimos(b.cuota) - centimos(a.cuota)) / 100 };
}
