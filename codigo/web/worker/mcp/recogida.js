// Vigilancia de la recogida para sobre_los_datos (control_de_calidad.recogida). Va aparte, sin depender de la web,
// para poder probarlo en node (worker/pruebas/vigilancia.mjs).
const HORA = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' });
const fechaHora = (iso) => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? iso : HORA.format(d); };
const sinVacios = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== undefined && v !== ''));

/** Vigilancia de la recogida (worker/vigilancia.js la apunta cada hora en `meta`): última descarga nocturna completa
 *  y hora de los titulares, con su límite. Lo mismo que enseña /estado/#recogida. Nada si no hay base de datos. */
export async function recogida(ctx) {
  try {
    const f = await ctx.env?.DB?.prepare('SELECT valor FROM meta WHERE clave = ?1').bind('vigilancia:estado').first();
    if (!f) return null;
    const e = JSON.parse(f.valor);
    const una = (x, que) => x?.ultima ? sinVacios({ el: fechaHora(x.ultima), hace_horas: x.horas, al_dia: x.al_dia, aviso: x.al_dia === false ? `${que} lleva ${Math.floor(x.horas)} horas sin actualizarse (el límite es ${x.limite_horas}): los datos pueden no estar al día.` : null }) : null;
    return sinVacios({
      ultima_descarga_completa: una(e.noche, 'La descarga nocturna'),
      titulares_recogidos: una(e.titulares, 'La recogida de titulares'),
      comprobado: fechaHora(e.comprobado),
      que_es: 'Cada hora se comprueba que la recogida no se ha parado: los titulares, cada hora (aviso a las 3 horas), y la descarga de todos los datos, cada noche (aviso a las 30 horas).',
    });
  } catch { return null; }
}
