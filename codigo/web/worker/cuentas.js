// Las cuentas de la web, mes a mes (P6 del plan para crecer, opción B «página propia», elegida el
// 9-12-2026): lo que entra por origen, lo que cuesta y la diferencia. Lo leen /cuentas/ y el MCP
// (`sobre_los_datos.financiacion.cuentas_por_mes`).
//
//   GET /api/apoyo/cuentas            {"meses":[{"mes":"2026-12","entra":{…},"cuesta":{…},"diferencia":-136}], …}
//   GET /api/apoyo/cuentas?formato=csv  lo mismo, una fila por mes
//
// Entra: las aportaciones (tabla apoyo_bmc: socios y aportaciones por Stripe, y las cuotas viejas de Buy Me a Coffee, sin pruebas) y el Pro del chat, que aún no
// cobra (sale a 0 con la nota). No hay más orígenes: la web no acepta dinero de partidos, gobiernos ni empresas. Cuesta: 150 € cada mes, la suma de GASTOS
// de src/lib/apoyo.ts (con el tope de la IA del chat y la reserva). `cuesta.real` (fijos + IA gastada de verdad, de
// buscador_plan_reservas en dólares) solo lo usa el panel privado.
import { aportacionesPorMes } from './apoyo.js';
import { GASTOS, TOTAL_MES, REVISADO, EUR_POR_USD, GASTO_IA_CHAT, GASTO_RESERVA } from '../src/lib/apoyo.ts';

const PRIMER_MES = '2026-12'; // el primer mes con aportaciones (Buy Me a Coffee, 4-12-2026)
const r2 = (n) => Math.round(n * 100) / 100;
const mesMadrid = (d = new Date()) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit' }).format(d);

/** Los meses de PRIMER_MES a `hasta`, del más reciente al más antiguo. */
export function mesesEntre(desde, hasta) {
  const out = [];
  let [y, m] = hasta.split('-').map(Number);
  for (let i = 0; i < 240; i++) {
    const k = `${y}-${String(m).padStart(2, '0')}`;
    if (k < desde) break;
    out.push(k);
    if (--m === 0) { m = 12; y--; }
  }
  return out;
}

/** Lo gastado en IA del chat cada mes (UTC), en dólares; vacío si la tabla aún no existe. */
async function iaChatPorMes(env) {
  try {
    const { results } = await env.DB.prepare("SELECT mes, SUM(coste_microusd) AS c FROM buscador_plan_reservas WHERE estado <> 'liberada' GROUP BY mes").all();
    return new Map((results ?? []).map((f) => [f.mes, (Number(f.c) || 0) / 1e6]));
  } catch { return new Map(); }
}

/** Arma las cuentas. `aportes` y `ia` se pasan en las pruebas; si no, se leen de D1. */
export function armarCuentas({ aportes = [], ia = new Map(), proActivo = false, hoy = new Date() } = {}) {
  const fijos = GASTOS.filter((g) => g.que !== GASTO_IA_CHAT && g.que !== GASTO_RESERVA);
  const fijosMes = fijos.reduce((s, g) => s + g.euros_mes, 0);
  const porMes = new Map(aportes.map((a) => [a.mes, a]));
  const actual = mesMadrid(hoy);
  const meses = mesesEntre(PRIMER_MES, actual).map((mes) => {
    const a = porMes.get(mes) ?? { euros: 0, aportaciones: 0, devueltas: 0 };
    const iaEur = r2((ia.get(mes) ?? 0) * EUR_POR_USD);
    const entra = { apoyos: r2(a.euros), aportaciones: a.aportaciones, devueltas: a.devueltas, pro_del_chat: 0 };
    const totalEntra = r2(entra.apoyos + entra.pro_del_chat);
    const totalCuesta = r2(TOTAL_MES);
    return {
      mes, en_curso: mes === actual, entra: { ...entra, total: totalEntra },
      cuesta: { fijos: r2(fijosMes), ia_del_chat: iaEur, real: r2(fijosMes + iaEur), total: totalCuesta },
      diferencia: r2(totalEntra - totalCuesta),
    };
  });
  return {
    meses,
    gastos_fijos: fijos.map((g) => ({ que: g.que, para: g.para, euros_mes: r2(g.euros_mes), estimado: !!g.estimado })),
    ia_del_chat: { que: GASTO_IA_CHAT, como: `Lo gastado de verdad cada mes en las respuestas de chat.comovaespana.es, pasado de dólares a euros a ${String(EUR_POR_USD).replace('.', ',')} € por dólar. El tope es de 100 $ al mes.`, tope_euros_mes: r2(GASTOS.find((g) => g.que === GASTO_IA_CHAT)?.euros_mes ?? 0) },
    notas: {
      pro_del_chat: proActivo ? 'El Pro del chat cobra, pero sus cobros aún no se suman aquí.' : 'El Pro del chat (5,99 € al mes) todavía no cobra.',
      en_curso: 'El mes en curso suma lo que ha entrado hasta hoy frente a los 150 € del mes entero.',
      lo_que_falta: 'Lo que falta lo pone quien hace la web. Si un mes sobra, se guarda para los meses en que no se llegue.',
    },
    gastos_estimados_al_mes: Math.round(TOTAL_MES),
    gastos_revisados_el: REVISADO,
    enlace: 'https://comovaespana.es/cuentas/',
  };
}

export async function cuentas(env) {
  if (!env.DB) return armarCuentas({ proActivo: env.BUSCADOR_PAGOS_ACTIVOS === '1' });
  const [aportes, ia] = await Promise.all([aportacionesPorMes(env), iaChatPorMes(env)]);
  return armarCuentas({ aportes, ia, proActivo: env.BUSCADOR_PAGOS_ACTIVOS === '1' });
}

const csvCampo = (v) => (/[",\n;]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
export function cuentasCsv(c) {
  const cab = ['mes', 'en_curso', 'apoyos_eur', 'aportaciones', 'pro_del_chat_eur', 'entra_eur', 'gastos_fijos_eur', 'ia_del_chat_eur', 'cuesta_eur', 'diferencia_eur'];
  const filas = c.meses.map((m) => [m.mes, m.en_curso ? 'si' : 'no', m.entra.apoyos, m.entra.aportaciones, m.entra.pro_del_chat, m.entra.total, m.cuesta.fijos, m.cuesta.ia_del_chat, m.cuesta.total, m.diferencia]);
  return [cab, ...filas].map((f) => f.map(csvCampo).join(',')).join('\n') + '\n';
}

export async function rutaCuentas(request, env, url) {
  if (url.pathname !== '/api/apoyo/cuentas' || request.method !== 'GET') return null;
  const c = await cuentas(env);
  if (url.searchParams.get('formato') === 'csv') {
    return new Response(cuentasCsv(c), { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'inline; filename="cuentas-comovaespana.csv"', 'cache-control': 'public, max-age=300', 'access-control-allow-origin': '*' } });
  }
  return new Response(JSON.stringify(c), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=300', 'access-control-allow-origin': '*' } });
}
