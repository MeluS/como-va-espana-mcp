// Herramientas de política: Gobierno, comunidades, Congreso y votaciones, elecciones, encuestas, CIS, leyes y Presupuestos.
// Como las de indicadores, solo leen los ficheros ya publicados y devuelven la fuente y el enlace de cada cosa.
import { z } from 'zod';
import { norm } from '../../src/lib/preguntas.ts';
import { SITE, SITE_NAME } from '../../src/lib/reuse.ts';
import { POSITION as VOTO } from '../../src/lib/votaciones.ts';
import { ESCANOS, MAYORIA, simular } from '../../src/lib/escanos.ts';
import { cargar, cargarLineas } from './datos.js';
import { Aviso, abs, VIA, n, pct, eur, fechaLarga, slug, sinVacios, terminos, metaDe, registroDe, buscarLineas, fechas, texto, fecha, limite, enLenguas } from './comun.js';
import { lugaresDe, tipoDe, cabeceraLugar, otrosLugares, IDIOMA_CONVERSACION } from './herramientas.js';
import { gobiernoHref } from '../../src/i18n/paginas/gobierno.ts';
import { sueldosHref } from '../../src/i18n/paginas/sueldos.ts';
import { comunidadesHref } from '../../src/i18n/paginas/comunidades.ts';
import { votacionesHref } from '../../src/i18n/paginas/votaciones.ts';
import { eleccionesHref } from '../../src/i18n/paginas/elecciones.ts';
import { otraEleccionHref } from '../../src/i18n/paginas/elecciones-otras.ts';
import { simuladorHref } from '../../src/i18n/paginas/simulador.ts';
import { encuestasHref, cisHref } from '../../src/i18n/paginas/encuestas.ts';
import { presupuestosHref } from '../../src/i18n/paginas/presupuestos.ts';
import { leyesHref } from '../../src/i18n/paginas/leyes.ts';
import { tramitacionHref } from '../../src/i18n/paginas/tramitacion.ts';
import { parlamentoHref } from '../../src/i18n/paginas/parlamento-europeo.ts';
import { legislaturaHref } from '../../src/i18n/paginas/legislatura.ts';

const leer = async (ctx, ruta, que) => {
  const v = await cargar(ctx, ruta);
  if (!v) throw new Aviso(`No se ha podido leer ${que}.`);
  return v;
};
const leerLineas = async (ctx, ruta, que) => {
  const L = await cargarLineas(ctx, ruta);
  if (!L) throw new Aviso(`No se ha podido leer ${que}.`);
  return L;
};
const fuente = (nombre, url) => sinVacios({ nombre, url });

// --- Gobierno ---------------------------------------------------------------------------------------------------

const FORMULA = { 'mayoria-absoluta': 'mayoría absoluta', coalicion: 'coalición', minoria: 'minoría', acuerdo: 'apoyo externo pactado' };

async function gobierno(ctx, args) {
  const G = await leer(ctx, '/mcp-datos/gobierno.json', 'la composición del Gobierno');
  const ver = args.ver ?? 'actual';
  if (ver === 'historico') {
    const h = G.historico;
    return {
      gobiernos_desde_1977: h.gobiernos.map((g) => sinVacios({ id: g.id, presidente: g.president, partido: g.party_short, partido_nombre: g.party, legislatura: g.legislatura, desde: g.start, hasta: g.end ?? 'hoy', como_llego: g.how })),
      nota: 'Cada fila es un Gobierno: un mismo presidente tiene varios si revalida el cargo tras unas elecciones.',
      como_seguir: '`balance_presidente` y `comparar_presidentes` dan los datos de cada mandato; `buscar_leyes` con `gobierno`, las leyes de cada uno.',
      fuente: fuente(h.fuente, h.fuente_url), enlace: `${SITE}/gobierno/#gobiernos`,
      como_citar: `Gobiernos de España desde 1977. Fuente: ${h.fuente}, ${VIA} (${SITE}/gobierno/).`,
    };
  }
  if (ver === 'comunidades') {
    const c = G.ccaa;
    if (!c) throw new Aviso('No se ha podido leer la lista de gobiernos autonómicos.');
    let regiones = c.regions;
    if (args.consulta) {
      const q = norm(args.consulta);
      regiones = regiones.filter((r) => norm(r.name).includes(q) || norm(r.president).includes(q) || norm(r.party_short) === q || norm(r.party ?? '').includes(q));
      if (!regiones.length) throw new Aviso(`Ninguna comunidad, presidente o partido coincide con «${args.consulta}».`, { comunidades: c.regions.map((r) => r.name) });
    }
    return {
      gobiernos_autonomicos: regiones.map((r) => sinVacios({
        comunidad: r.name, presidente: r.president, partido: r.party_short, partido_nombre: r.party, preside_desde: r.since, fuente_toma_de_posesion: r.since_url,
        partidos_en_el_gobierno: r.government_parties, tipo_de_gobierno: FORMULA[r.formula_kind] ?? r.formula_kind, como_gobierna: r.formula,
        ultimas_elecciones: r.last_election, proximas_elecciones: r.next_election, pendiente_de_contrastar: r.to_verify ? true : null, web_oficial: r.source_url,
      })),
      ...(args.consulta ? {} : { presidencias_por_partido: c.by_party.map((p) => ({ partido: p.party_short, comunidades: p.regions })) }),
      comprobado_el: c.checked, fuente: fuente(c.source), enlace: `${SITE}/gobierno/comunidades/`, ...enLenguas(args.idioma, comunidadesHref),
      como_citar: `Gobiernos de las comunidades autónomas (comprobado el ${fechaLarga(c.checked)}). ${c.source}, ${VIA} (${SITE}/gobierno/comunidades/).`,
    };
  }
  if (ver === 'sueldos') return sueldosCargos(G.sueldos, args.idioma);
  const g = G.gobierno;
  if (!g) throw new Aviso('No se ha podido leer la composición del Gobierno.');
  const fila = (m) => sinVacios({
    nombre: m.nombre, cargo: m.cargo, partido: m.partido, en_el_cargo_desde: m.en_el_cargo_desde,
    en_el_gobierno_desde: m.en_el_gobierno_desde && m.en_el_gobierno_desde !== m.en_el_cargo_desde ? m.en_el_gobierno_desde : null,
    portavoz: m.portavoz ? true : null, biografia_oficial: m.biografia,
  });
  let miembros = g.miembros;
  if (args.consulta) {
    const ws = terminos(args.consulta).filter((w) => !/^ministr/.test(w));
    const en = (m) => norm(`${m.nombre} ${m.cargo} ${m.partido ?? ''}`);
    miembros = [g.presidente, ...g.miembros].filter((m) => ws.length && ws.every((w) => en(m).includes(w)));
    if (!miembros.length) throw new Aviso(`Nadie del Gobierno coincide con «${args.consulta}».`, { ministerios: g.miembros.map((m) => m.ministerio).filter(Boolean), vacantes: g.vacantes.map((v) => v.ministerio) });
  }
  return {
    legislatura: g.legislatura,
    situacion: g.en_funciones ? `Gobierno en funciones desde el ${fechaLarga(g.en_funciones_desde)}. ${g.motivo ?? ''}`.trim() : 'Gobierno en ejercicio.',
    ...(args.consulta ? { coincidencias: miembros.map(fila) } : { presidente: fila(g.presidente), vicepresidentes_y_ministros: miembros.map(fila) }),
    ...(g.vacantes.length ? { ministerios_sin_titular: g.vacantes.map((v) => sinVacios({ ministerio: v.ministerio, desde: v.desde, lo_asume: v.lo_asume, nota: v.nota })) } : {}),
    ...(args.consulta ? {} : {
      partidos: g.partidos.map((p) => ({ partido: p.partido, nombre: p.nombre, escanos_en_el_congreso: p.escanos, en_el_gobierno: p.en_el_gobierno })),
      cambios_de_gobierno: g.cambios.map((c) => ({ fecha: c.fecha, que_paso: c.que_paso })),
    }),
    datos_actualizados: G.updated_at, fuente: fuente(g.fuente, g.fuente_url), ...(g.atribucion ? { atribucion: g.atribucion } : {}),
    como_seguir: '`ver: "historico"` da todos los gobiernos desde 1977; `ver: "comunidades"`, los gobiernos autonómicos; `congreso_de_los_diputados`, el reparto de escaños; `seguimiento_del_gobierno`, los pasos hasta el nuevo Gobierno y sus datos desde la toma de posesión.',
    enlace: `${SITE}/gobierno/`, ...enLenguas(args.idioma, gobiernoHref),
    como_citar: `Composición del Gobierno de España. Fuente: ${g.fuente}, ${VIA} (${SITE}/gobierno/).`,
  };
}

/** Lo que cobran los cargos públicos (/gobierno/sueldos/): Hacienda para el Gobierno y los altos cargos, el Congreso para los diputados. */
function sueldosCargos(S, idioma) {
  if (!S) throw new Aviso('No se han podido leer los sueldos de los cargos públicos.');
  const enlace = `${SITE}/gobierno/sueldos/`;
  const sal = S.salario_medio;
  const veces = (v) => (sal ? `${n(v / sal.euros, 1)} veces el salario medio` : null);
  const C = S.congreso;
  const E = S.estado;
  const cargos = [
    ...E.cargos.map((c) => sinVacios({ cargo: c.cargo, texto: `${c.cargo}: ${n(c.anual)} € brutos al año (${E.periodo})`, euros_al_ano: c.anual, pagas: c.pagas, periodo: E.periodo, frente_al_salario_medio: veces(c.anual), desglose: c.desglose, fuente: fuente('Ministerio de Hacienda, cuantías retributivas', E.source_url) })),
    sinVacios({ cargo: 'Diputado o diputada', texto: `Diputado: ${n(C.diputado_anual)} € brutos al año de asignación constitucional (${C.periodo}), más la indemnización por gastos`, euros_al_ano: C.diputado_anual, pagas: C.pagas, periodo: C.periodo, frente_al_salario_medio: veces(C.diputado_anual),
      al_mes: `${n(C.asignacion_mes, 2)} €`, indemnizacion_por_gastos_al_mes: { elegidos_fuera_de_madrid: `${n(C.indemnizacion_mes.resto, 2)} €`, elegidos_por_madrid: `${n(C.indemnizacion_mes.madrid, 2)} €`, nota: 'No tributa en el IRPF.' },
      complementos_por_cargo_al_mes: C.complementos_mes, confirmado_el: C.confirmado, fuente: fuente(C.fuente, C.source_url) }),
    S.alcalde_media ? { cargo: 'Alcalde con dedicación exclusiva (media de España)', texto: `Alcalde con dedicación exclusiva, media de España: ${n(S.alcalde_media.euros)} € al año (${S.alcalde_media.periodo})`, euros_al_ano: S.alcalde_media.euros, periodo: S.alcalde_media.periodo, frente_al_salario_medio: veces(S.alcalde_media.euros), fuente: fuente('Función Pública, Información Salarial de Puestos de la Administración (ISPA)', `${SITE}/indicador/sueldo-alcalde/`) } : null,
  ].filter(Boolean).sort((a, b) => b.euros_al_ano - a.euros_al_ano);
  const A = S.autonomias;
  const presidentes_autonomicos = A ? A.presidentes.map((a) => sinVacios(a.anual == null
    ? { comunidad: a.comunidad, texto: `${a.comunidad}: sin cifra oficial publicada (no es cero)`, euros_al_ano: null, sin_dato: a.norma, donde_mirar: a.source_url }
    : { comunidad: a.comunidad, texto: `Presidente de ${a.comunidad}: ${n(a.anual)} € brutos al año (${a.periodo})`, euros_al_ano: a.anual, periodo: a.periodo, frente_al_salario_medio: veces(a.anual), nota: a.nota, fuente: fuente(a.norma, a.source_url) })) : null;
  return sinVacios({
    sueldos: cargos,
    presidentes_autonomicos,
    nota_autonomias: A ? `${A.nota} Revisado el ${A.confirmado}.` : null,
    salario_medio: sal ? { euros_al_ano: sal.euros, periodo: sal.periodo, fuente: 'INE, salario medio bruto anual' } : null,
    nota: `${E.nota} ${C.nota}`,
    como_seguir: 'Lo que cobró el alcalde de un municipio: `consultar_territorio` con el municipio (dato `sueldo-alcalde`); la clasificación, `comparar_territorios` con `indicador: "sueldo-alcalde"`.',
    enlace, ...enLenguas(idioma, sueldosHref),
    como_citar: `Sueldos de los cargos públicos (${E.periodo}). Ministerio de Hacienda, Congreso de los Diputados y cada comunidad autónoma, ${VIA} (${enlace}).`,
  });
}

// --- Nueva legislatura y seguimiento del Gobierno ---------------------------------------------------------------

const DIA = 86400000;
const ESTADO_PASO = { hecho: 'hecho', ahora: 'es el paso en curso', pendiente: 'pendiente' };

async function seguimientoGobierno(ctx, args) {
  const S = await leer(ctx, '/mcp-datos/legislatura.json', 'el seguimiento de la legislatura');
  const ver = args.ver ?? 'resumen';
  const hoy = new Date().toISOString().slice(0, 10);
  const dias = S.en_funciones_desde && !S.inicio_gobierno ? Math.floor((Date.parse(hoy) - Date.parse(S.en_funciones_desde)) / DIA) + 1 : null;
  const esperaHoy = Math.round((Date.parse(S.inicio_gobierno ?? hoy) - Date.parse(S.elecciones)) / DIA);
  const situacion = S.inicio_gobierno
    ? `El nuevo Gobierno tomó posesión el ${fechaLarga(S.inicio_gobierno)}, ${esperaHoy} días después de las elecciones. El marcador cuenta desde ese día.`
    : `Gobierno en funciones desde el ${fechaLarga(S.en_funciones_desde)} (día ${dias}). Las elecciones fueron el ${fechaLarga(S.elecciones)}: van ${esperaHoy} días sin Gobierno nuevo. El marcador empezará a contar el día en que tome posesión el presidente.`;
  const pasos = S.pasos.map((p) => sinVacios({ paso: p.nombre, fecha: p.fecha, hora: p.hora, prevista: p.previsto && p.estado !== 'hecho' ? true : null, estado: ESTADO_PASO[p.estado], que_es: p.que_es, candidato: p.candidato, resultado: p.resultado, fuente: fuente(p.fuente, p.url) }));
  const dato = (x) => sinVacios({ ...x, enlace: abs(x.enlace) });
  const base = {
    legislatura: S.legislatura, situacion, ...(dias ? { dias_en_funciones: dias } : {}),
    ...(S.inicio_gobierno ? { gobierno_desde: S.inicio_gobierno } : {}),
  };
  const pie = {
    datos_actualizados: S.updated_at,
    aviso: 'Los datos dicen qué ha pasado, no por qué: los de cada área no dependen solo del Gobierno ni de su ministerio (influyen las comunidades autónomas, la UE, la economía y la época del año). No atribuyas causas.',
    enlace: `${SITE}/legislatura/${ver === 'ministerios' ? '#ministerios' : ver === 'diario' ? '#diario' : ''}`,
    como_citar: `Seguimiento del Gobierno de la ${S.legislatura} legislatura, ${VIA} (${SITE}/legislatura/).`,
    ...enLenguas(args.idioma, legislaturaHref, ver === 'ministerios' ? '#ministerios' : ver === 'diario' ? '#diario' : ''),
  };
  if (ver === 'ministerios') {
    let mins = S.ministerios;
    if (args.consulta) {
      const ws = terminos(args.consulta).filter((w) => !/^ministr/.test(w));
      mins = mins.filter((m) => ws.length && ws.every((w) => norm(`${m.ministerio} ${m.titular ?? ''} ${m.partido ?? ''}`).includes(w)));
      if (!mins.length) throw new Aviso(`Ningún ministerio coincide con «${args.consulta}».`, { ministerios: S.ministerios.map((m) => m.ministerio) });
    }
    return {
      ...base,
      ministerios: mins.map((m) => sinVacios({ ministerio: m.ministerio, titular: m.titular, partido: m.partido, en_funciones: m.en_funciones || null, nota: m.nota, datos: m.datos.map(dato), sin_datos: m.sin_datos })),
      fuente: fuente('La Moncloa (composición del Gobierno) y los organismos de cada dato'),
      ...pie,
    };
  }
  if (ver === 'diario') {
    const desde = args.desde ? String(args.desde) : null;
    const entradas = S.diario.filter((e) => !desde || e.fecha >= desde).slice(0, args.limite ?? 20);
    return {
      ...base,
      diario: entradas.map((e) => sinVacios({ fecha: e.fecha, tipo: e.tipo, que_paso: e.titulo, detalle: e.texto, fuente: e.fuente, enlace: e.url ? abs(e.url) : null })),
      fuente: fuente('BOE, Ministerio del Interior y los organismos de cada dato', 'https://www.boe.es/'),
      ...pie,
    };
  }
  return {
    ...base,
    pasos_hasta_el_gobierno: pasos,
    ...(S.regla_dos_meses && !S.inicio_gobierno ? { si_no_hay_investidura: S.regla_dos_meses } : {}),
    dias_hasta_tener_gobierno: {
      ahora: { elecciones: S.elecciones.slice(0, 4), dias: esperaHoy, terminado: !!S.inicio_gobierno },
      antes: S.espera.slice().sort((a, b) => b.dias - a.dias).map((e) => sinVacios({ elecciones: e.elecciones, dias: e.dias, nota: e.nota })),
      como_se_cuenta: 'Días desde las elecciones hasta la toma de posesión del presidente del Gobierno.', fuente: S.espera_fuente,
    },
    marcador: {
      que_es: S.inicio_gobierno ? `Cada dato, desde el último publicado antes de la toma de posesión (${fechaLarga(S.inicio_gobierno)}) hasta el último.` : 'El punto de partida: el último dato publicado. Empieza a contar el día en que tome posesión el presidente.',
      datos: S.marcador.map(dato),
    },
    ...(S.inicio_gobierno ? { desde_la_toma_de_posesion: { leyes: S.contadores.leyes, reales_decretos_ley: S.contadores.decretos_ley, cambios_en_el_gobierno: S.contadores.cambios_en_el_gobierno, normas: S.normas.slice(0, 10) } } : {}),
    fuente: fuente('Boletín Oficial del Estado y los organismos de cada dato', S.convocatoria?.url),
    como_seguir: '`ver: "ministerios"` da los datos de cada ministerio con su titular; `ver: "diario"`, lo que ha pasado cada día; `gobierno`, la composición; `congreso_de_los_diputados`, los escaños.',
    ...pie,
  };
}

// --- Congreso y votaciones ------------------------------------------------------------------------------------

const COMO_VOTA = 'El voto de un grupo es «sí», «no» o «abstención» cuando al menos el 80 % de sus diputados que votaron lo hicieron igual. «Dividido» indica que no llegaron a ese acuerdo. «No votó» significa que todos sus diputados figuran como ausentes. «Sin datos» indica que falta el desglose nominal del grupo.';

async function congreso(ctx) {
  const [G, V] = await Promise.all([leer(ctx, '/mcp-datos/gobierno.json', 'la composición del Congreso'), cargar(ctx, '/mcp-datos/votaciones.json')]);
  const c = G.congreso;
  if (!c) throw new Aviso('No se ha podido leer la composición del Congreso.');
  const out = {
    legislatura: c.legislatura, estado: c.status, ...(c.note ? { nota: c.note } : {}),
    elecciones: c.election_date, escanos: c.total_seats, mayoria_absoluta: c.majority,
    ...(typeof c.turnout_pct === 'number' ? { participacion: `${n(c.turnout_pct, 2)} %${c.status === 'provisional' ? ' de los residentes en España (escrutinio provisional de Interior, sin el voto exterior)' : ''}` } : {}),
    reparto: c.seats.map((s) => sinVacios({ partido: s.party, nombre: s.name, escanos: s.seats, votos: s.votes, voto_pct: s.pct, cambio_de_escanos: s.change, en_el_gobierno: s.in_government, apoyo_al_gobierno: s.support })),
    ...(c.turnout_source_url ? { fuente_participacion: c.turnout_source_url } : {}),
    fuente: fuente(c.source, c.source_url),
  };
  // UPN-PP es la coalición del PP en Navarra: va aparte, pero las encuestas y muchos medios la suman al PP.
  const pp = c.seats.find((s) => s.party === 'PP'), upn = c.seats.find((s) => s.party === 'UPN-PP');
  if (pp && upn) out.pp_con_upn = { escanos: pp.seats + upn.seats, ...(pp.pct != null && upn.pct != null ? { voto_pct: Number((pp.pct + upn.pct).toFixed(2)) } : {}), nota: `UPN-PP es la coalición del PP con UPN en Navarra y va aparte en el reparto. Sumada, el PP tiene ${pp.seats + upn.seats} escaños: es la cifra que dan las encuestas y \`encuestas_electorales\`. Al dar los escaños del PP, di si cuentas los de UPN-PP.` };
  if (c.previous) {
    const p = c.previous;
    out.legislatura_anterior = sinVacios({
      legislatura: p.legislatura, elecciones: p.election_date, disuelta_el: p.dissolved,
      reparto: p.seats.map((s) => sinVacios({ partido: s.party, nombre: s.name, escanos: s.seats, en_el_gobierno: s.in_government, voto_a_favor_en_la_investidura: s.support })),
      nota: p.support_note, fuente: p.source,
    });
  }
  if (V) {
    out.votaciones_del_pleno = {
      legislatura: V.legislatura, periodo: `${V.from} a ${V.to}`, total: V.count, aprobadas: V.approved, rechazadas: V.rejected,
      grupos: V.groups.map((g) => sinVacios({ grupo: g.code, nombre: g.name, escanos: g.seats, en_el_gobierno: g.in_government, votaciones: g.votes, si: g.yes, no: g.no, abstencion: g.abstain, voto_dividido: g.split, ausente: g.absent, sin_datos: g.unknown, del_lado_del_resultado_pct: g.with_result_pct, asistencia_pct: g.attendance_pct })),
      coincidencia_entre_grupos_pct: V.agreement,
      como_leer_la_coincidencia: 'Porcentaje de votaciones en las que dos grupos votaron lo mismo.',
      como_leer_el_voto: COMO_VOTA, del_lado_del_resultado: 'Porcentaje de votaciones en las que el grupo votó lo que acabó saliendo.',
      fuente: fuente(V.source, V.source_url), licencia: V.license, datos_oficiales: V.official_url,
    };
  }
  out.como_seguir = '`buscar_votaciones` da cada votación del Pleno con lo que votó cada grupo; `resultados_elecciones`, el detalle de cada elección.';
  out.enlace = `${SITE}/gobierno/#congreso`;
  out.como_citar = `Composición del Congreso de los Diputados (legislatura ${c.legislatura}). Fuente: ${c.source}, ${VIA} (${SITE}/gobierno/).`;
  return out;
}

async function buscarVotaciones(ctx, args) {
  const [V, L] = await Promise.all([leer(ctx, '/mcp-datos/votaciones.json', 'las votaciones'), leerLineas(ctx, '/mcp-datos/votaciones.txt', 'las votaciones')]);
  const grupos = V.groups.map((g) => g.code);
  const tipos = V.types.map((t) => t.type);
  const r = fechas(args);
  let tiposOk = null;
  if (args.tipo) {
    const q = norm(args.tipo);
    tiposOk = new Set(tipos.map((t, k) => (norm(t).includes(q) ? String(k) : null)).filter(Boolean));
    if (!tiposOk.size) throw new Aviso(`Ningún tipo de votación coincide con «${args.tipo}».`, { tipos: V.types.map((t) => `${t.type} (${t.count})`) });
  }
  let gi = -1;
  if (args.grupo) {
    const q = norm(args.grupo).replace(/[^a-z]/g, '');
    gi = V.groups.findIndex((g) => norm(g.code) === q || norm(g.name).replace(/[^a-z]/g, '').includes(q));
    if (gi < 0) throw new Aviso(`Ningún grupo parlamentario coincide con «${args.grupo}».`, { grupos: V.groups.map((g) => `${g.code}: ${g.name}`) });
  }
  const letra = args.voto ? { si: 'S', no: 'N', abstencion: 'A' }[args.voto] : null;
  if (letra && gi < 0) throw new Aviso('`voto` necesita también `grupo`: de quién es ese voto.');
  const res = args.resultado ? (args.resultado === 'aprobada' ? '1' : '0') : null;
  const filtro = (m) => m[0] >= r.a && m[0] <= r.b && (!tiposOk || tiposOk.has(m[1])) && (!res || m[2] === res) && (!letra || m[3][gi] === letra);
  const { lineas, exacto } = buscarLineas(L, { palabras: terminos(args.consulta), filtro });
  let regs = lineas.map(registroDe);
  if (args.ajustadas) regs = regs.filter((v) => v[10] !== null && v[10] <= 5);
  const max = args.limite ?? 15;
  const out = {
    legislatura: V.legislatura, periodo_con_datos: `${V.from} a ${V.to}`,
    encontradas: regs.length,
    votaciones: regs.slice(0, max).map((v) => sinVacios({
      id: v[0], fecha: v[1], tipo: tipos[v[2]], asunto: v[3], parte: v[4], resultado: v[9] ? 'aprobada' : 'rechazada',
      votos: { si: v[5], no: v[6], abstenciones: v[7], ...(v[8] ? { ausentes: v[8] } : {}) }, diferencia_entre_si_y_no: v[10],
      voto_de_cada_grupo: Object.fromEntries(grupos.map((g, k) => [g, VOTO[v[11][k]] ?? 'sin datos'])), expediente: v[13], documento_oficial: v[12],
    })),
  };
  if (regs.length > max) out.nota = `Hay ${regs.length}: se muestran ${max}, de la más reciente a la más antigua. Sube \`limite\` o acota con fechas, \`tipo\` o \`resultado\`.`;
  if (!regs.length) { out.nota = 'Ninguna votación coincide. Prueba con menos palabras o sin filtros.'; out.tipos_de_votacion = V.types.slice(0, 15).map((t) => `${t.type} (${t.count})`); } else if (!exacto) out.nota = 'Ninguna votación tiene todas las palabras de la consulta: estas son las más parecidas.';
  if (V.status === 'cerrada') out.aviso = `Son las votaciones del Pleno de la legislatura ${V.legislatura}, ya cerrada. La nueva todavía no tiene votaciones.`;
  out.como_leer_el_voto = COMO_VOTA;
  out.fuente = fuente(V.source, V.source_url);
  out.licencia = V.license;
  out.datos_oficiales = V.official_url;
  out.enlace = `${SITE}/gobierno/votaciones/`;
  Object.assign(out, enLenguas(args.idioma, votacionesHref));
  out.como_citar = `Votaciones del Pleno del Congreso (legislatura ${V.legislatura}). Fuente: ${V.source}, ${VIA} (${SITE}/gobierno/votaciones/).`;
  return out;
}

// --- Parlamento Europeo ---------------------------------------------------------------------------------------

const VOTO_PE = 'El voto de un partido español es «sí», «no» o «abstención» cuando al menos el 80 % de sus eurodiputados que votaron lo hicieron igual; «dividido» si no llegaron a ese acuerdo, y «no votó» si ninguno votó; si ese día no tenía eurodiputados, no aparece. `votaciones_con_escano` cuenta las votaciones en que el partido tenía eurodiputados y `no_voto_en`, en cuántas de ellas no votó ninguno. Solo se cuentan las votaciones nominales finales de cada punto (el conjunto del texto, el acuerdo provisional con el Consejo, la votación única o la resolución legislativa), no las enmiendas.';

async function parlamentoEuropeo(ctx, args) {
  const P = await leer(ctx, '/mcp-datos/parlamento-europeo.json', 'el Parlamento Europeo');
  const codigos = P.partidos.map((p) => p.code);
  const enlace = `${SITE}/europa/parlamento/`;
  const base = { legislatura: `${P.legislatura}.ª (desde el ${fechaLarga(P.desde)})`, periodo_con_datos: `${P.desde} a ${P.hasta}` };
  const cita = `Votaciones del Pleno del Parlamento Europeo. Fuente: ${P.fuente}, ${VIA} (${enlace}).`;
  let pi = -1;
  if (args.partido) {
    const q = norm(args.partido).replace(/[^a-z0-9ñ]/g, '');
    pi = P.partidos.findIndex((p) => norm(p.code).replace(/[^a-z0-9ñ]/g, '') === q || norm(p.name).replace(/[^a-z0-9ñ]/g, '').includes(q));
    if (pi < 0) throw new Aviso(`Ningún partido español en el Parlamento Europeo coincide con «${args.partido}».`, { partidos: P.partidos.map((p) => `${p.code}: ${p.name}`) });
  }
  const conVotaciones = args.ver === 'votaciones' || args.consulta || args.desde || args.hasta || args.voto || args.resultado;
  if (!conVotaciones) {
    const meps = P.eurodiputados.filter((m) => !m.hasta && (pi < 0 || m.partido === codigos[pi]));
    return sinVacios({
      ...base,
      eurodiputados_espanoles: meps.length,
      partidos: P.partidos.filter((p, k) => pi < 0 || k === pi).map((p) => sinVacios({
        partido: p.code, nombre: p.name, escanos: p.seats, grupo_del_parlamento: p.grupos_pe.join(', '),
        votaciones: p.votes, votaciones_con_escano: p.possible, no_voto_en: p.absent, si: pct(p.yes / Math.max(p.votes, 1) * 100), no: pct(p.no / Math.max(p.votes, 1) * 100), abstencion: pct(p.abstain / Math.max(p.votes, 1) * 100), dividido: p.split ? pct(p.split / Math.max(p.votes, 1) * 100) : null,
        con_el_resultado: p.with_result_pct == null ? null : pct(p.with_result_pct),
        coincide_con: P.acuerdo[p.code] ? Object.fromEntries(Object.entries(P.acuerdo[p.code]).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, pct(v)])) : null,
      })),
      eurodiputados: meps.map((m) => ({ nombre: m.nombre, partido: m.partido, grupo: `${m.grupo} (${m.grupo_nombre})`, desde: m.desde, voto_en: m.posibles ? pct(m.votos / m.posibles * 100) : null, ficha_oficial: m.url })),
      dejaron_el_escano: pi < 0 ? P.eurodiputados.filter((m) => m.hasta).map((m) => `${m.nombre} (${m.partido}), hasta el ${m.hasta}`) : null,
      votaciones_finales: P.votaciones_finales, aprobadas: P.aprobadas, rechazadas: P.rechazadas,
      como_leer_el_voto: VOTO_PE,
      como_seguir: '`ver: "votaciones"` (o una `consulta`) busca entre las votaciones con lo que votó cada partido español; `partido` y `voto` filtran por el voto de uno.',
      fuente: fuente(P.fuente, P.fuente_url), licencia: P.licencia, enlace, ...enLenguas(args.idioma, parlamentoHref), como_citar: cita,
    });
  }
  const letra = args.voto ? { si: 'S', no: 'N', abstencion: 'A' }[args.voto] : null;
  if (letra && pi < 0) throw new Aviso('`voto` necesita también `partido`: de quién es ese voto.');
  const r = fechas(args);
  const palabras = terminos(args.consulta);
  let regs = P.votaciones.filter((v) => v.fecha >= r.a && v.fecha <= r.b && (!args.resultado || v.aprobada === (args.resultado === 'aprobada')) && (!letra || v.posiciones[codigos[pi]] === letra));
  let exacto = true;
  if (palabras.length) {
    const txt = (v) => norm(`${v.titulo} ${v.documento ?? ''} ${v.que}`);
    const todas = regs.filter((v) => palabras.every((w) => txt(v).includes(w)));
    if (todas.length) regs = todas;
    else { exacto = false; regs = regs.map((v) => [v, palabras.filter((w) => txt(v).includes(w)).length]).filter(([, k]) => k > 0).sort((a, b) => b[1] - a[1]).map(([v]) => v); }
  }
  const max = args.limite ?? 15;
  const out = {
    ...base, encontradas: regs.length,
    votaciones: regs.slice(0, max).map((v) => sinVacios({
      fecha: v.fecha, asunto: v.titulo, que_se_vota: v.que, documento: v.documento, resultado: v.aprobada ? 'aprobada' : 'rechazada',
      votos_de_todo_el_parlamento: { si: v.si, no: v.no, abstenciones: v.abstencion },
      voto_de_cada_partido_espanol: Object.fromEntries(codigos.filter((c) => v.posiciones[c] && !'X-'.includes(v.posiciones[c])).map((c) => [c, VOTO[v.posiciones[c]]])),
      votaciones_nominales: v.url,
    })),
  };
  if (regs.length > max) out.nota = `Hay ${regs.length}: se muestran ${max}, de la más reciente a la más antigua. Sube \`limite\` o acota con fechas o \`resultado\`.`;
  if (!regs.length) out.nota = 'Ninguna votación coincide. Prueba con menos palabras (los títulos son los del Parlamento, en español) o sin filtros.';
  else if (!exacto) out.nota = 'Ninguna votación tiene todas las palabras de la consulta: estas son las más parecidas.';
  out.como_leer_el_voto = VOTO_PE;
  out.fuente = fuente(P.fuente, P.fuente_url);
  out.licencia = P.licencia;
  out.enlace = enlace;
  Object.assign(out, enLenguas(args.idioma, parlamentoHref));
  out.como_citar = cita;
  return out;
}

// --- Elecciones generales -------------------------------------------------------------------------------------

/** La elección que se pide: una fecha exacta, un mes o un año. Sin nada, la más reciente. */
function eleccionDe(E, texto0, filtro = () => true) {
  const lista = E.elecciones.filter(filtro);
  if (texto0 === undefined || texto0 === null || texto0 === '') return { e: lista[0] ?? null, otras: [] };
  const t = String(texto0).trim();
  const m = t.match(/((?:19|20)\d\d)(?:-(\d{1,2}))?(?:-(\d{1,2}))?/);
  if (!m) throw new Aviso(`No se entiende la fecha «${t}». Usa el año de las elecciones (2023) o la fecha (2019-11-10).`, { elecciones: E.elecciones.map((e) => e.fecha) });
  const pre = [m[1], m[2]?.padStart(2, '0'), m[3]?.padStart(2, '0')].filter(Boolean).join('-');
  const todas = E.elecciones.filter((e) => e.fecha.startsWith(pre));
  if (!todas.length) throw new Aviso(`No hubo elecciones generales en ${pre}.`, { elecciones: E.elecciones.map((e) => e.fecha) });
  const ok = todas.filter(filtro);
  return { e: ok[0] ?? null, otras: todas.filter((e) => e !== ok[0]), pedida: todas[0] };
}

const NIVEL_TXT = { ccaa: 'comunidades autónomas', prov: 'provincias', muni: 'municipios' };

// Autonómicas (las últimas de cada comunidad), europeas (desde 1987) y municipales (desde 1979, suma de España).
const OTRAS = {
  autonomicas: { nombre: 'elecciones autonómicas', que: 'escanos', txt: 'escaños', ruta: '/gobierno/elecciones/autonomicas/' },
  europeas: { nombre: 'elecciones al Parlamento Europeo', que: 'escanos', txt: 'escaños', ruta: '/gobierno/elecciones/europeas/' },
  municipales: { nombre: 'elecciones municipales', que: 'concejales', txt: 'concejales', ruta: '/gobierno/elecciones/municipales/' },
};

async function eleccionesOtras(ctx, args) {
  const tipo = args.convocatoria;
  const O = OTRAS[tipo];
  const D = await leer(ctx, '/mcp-datos/elecciones-otras.json', `los resultados de las ${O.nombre}`);
  const F = D[tipo];
  if (!F?.elecciones?.length) throw new Aviso(`Todavía no hay resultados de las ${O.nombre}.`);
  const enlace = `${SITE}${O.ruta}`;
  const fuenteDe = (e) => ({ fuente: fuente(F.fuente, e?.fuente_url), licencia: F.licencia, atribucion: F.atribucion });
  const corto = (e) => sinVacios({
    comunidad: e.comunidad, fecha: e.fecha, fecha_texto: fechaLarga(e.fecha), participacion: pct(e.participacion, 2), [`${O.que}_en_juego`]: e.puestos, mayoria_absoluta: e.mayoria,
    mas_votados: e.resultados.slice().sort((a, b) => (tipo === 'municipales' ? b[2] - a[2] : 0)).slice(0, 3).map((x) => `${x[0]}: ${n(x[3], 2)} % y ${n(x[4])} ${O.txt}`),
  });
  const completo = (e, ancla) => {
    const max = args.limite ?? 20;
    const enl = ancla ? `${enlace}#${ancla}` : enlace;
    const donde = e.comunidad ? ` de ${e.comunidad}` : tipo === 'europeas' ? ' en España' : '';
    return {
      eleccion: sinVacios({ convocatoria: O.nombre, comunidad: e.comunidad, camara: e.camara, fecha: e.fecha, fecha_texto: fechaLarga(e.fecha) }),
      participacion: pct(e.participacion, 2), censo: e.censo, votantes: e.votantes, [`${O.que}_en_juego`]: e.puestos, ...sinVacios({ mayoria_absoluta: e.mayoria }),
      [tipo === 'municipales' ? 'candidatura_con_mas_votos' : 'candidatura_con_mas_escanos']: e.ganador,
      resultados: e.resultados.slice(0, max).map((x) => sinVacios({ candidatura: x[0], nombre: x[1] !== x[0] ? x[1] : null, votos: x[2], voto_pct: x[3], [O.que]: x[4], [`cambio_en_${O.que}`]: x[5], no_se_presento_la_vez_anterior: x[6] ? true : null })),
      ...(e.resultados.length > max ? { nota_limite: `Se muestran ${max} candidaturas de ${e.resultados.length}.` } : {}),
      ...(e.otros?.votos ? { resto_de_candidaturas: sinVacios({ votos: e.otros.votos, voto_pct: e.otros.pct, candidaturas: tipo === 'municipales' ? null : e.otros.candidaturas, [O.que]: e.otros.puestos || null }) } : {}),
      votos_en_blanco: e.blancos, votos_en_blanco_pct: e.blancos_pct, votos_nulos: e.nulos,
      ...sinVacios({ nota: e.nota, proclamacion_de_la_junta_electoral: e.proclamacion, ampliacion_posterior: e.ampliacion_posterior }),
      como_leer: tipo === 'municipales'
        ? 'Es la suma de todos los municipios de España. El porcentaje es sobre el voto válido. Van ordenadas por concejales: tener más concejales no es tener más votos. No hay aquí resultados de cada ayuntamiento.'
        : `El porcentaje de voto es sobre el voto válido. El cambio en escaños es respecto a las elecciones anteriores, según la fuente.${tipo === 'autonomicas' ? ' Tener más escaños no es gobernar: depende de los pactos (`gobierno` con `ver: comunidades` dice quién gobierna).' : ''}`,
      ...fuenteDe(e), enlace: enl, ...enLenguas(args.idioma, (l) => otraEleccionHref(l, tipo), ancla ? `#${ancla}` : ''),
      como_citar: `${O.nombre.charAt(0).toUpperCase()}${O.nombre.slice(1)}${donde} del ${fechaLarga(e.fecha)}. Fuente: ${F.atribucion}, ${VIA} (${enl}).`,
    };
  };

  if (tipo === 'autonomicas') {
    if (!args.lugar) {
      return {
        elecciones_autonomicas: F.elecciones.map(corto),
        nota: 'Las últimas elecciones de cada comunidad y ciudad autónoma: no son todas del mismo día.',
        como_seguir: 'Pasa `lugar` con el nombre de la comunidad para su resultado completo.',
        ...fuenteDe(null), enlace, ...enLenguas(args.idioma, (l) => otraEleccionHref(l, tipo)),
        como_citar: `Últimas elecciones autonómicas de cada comunidad. Fuente: ${F.atribucion}, ${VIA} (${enlace}).`,
      };
    }
    const clave = norm(args.lugar);
    let e = F.elecciones.find((x) => norm(x.comunidad) === clave);
    let aviso = null;
    if (!e) {
      const { lista } = await lugaresDe(ctx, args.lugar, args.tipo === 'comunidad' ? 'comunidad' : undefined);
      const c = lista.find((l) => l.nivel === 'ccaa');
      const p = lista.find((l) => l.nivel === 'prov' && l.padre);
      if (c) e = F.elecciones.find((x) => x.ccaa === c.codigo);
      else if (p) { e = F.elecciones.find((x) => norm(x.comunidad) === norm(p.padre)); if (e) aviso = `Las autonómicas se dan por comunidad: ${p.nombre} está en ${e.comunidad} y este es el resultado de toda la comunidad.`; }
    }
    if (!e) throw new Aviso(`Las elecciones autonómicas se dan por comunidad autónoma y «${args.lugar}» no es una.`, { comunidades: F.elecciones.map((x) => x.comunidad) });
    if (args.fecha && !e.fecha.startsWith(String(args.fecha).slice(0, 4))) aviso = `Solo están las últimas elecciones de cada comunidad: las de ${e.comunidad} son las del ${fechaLarga(e.fecha)}.`;
    return { ...(aviso ? { aviso } : {}), ...completo(e, slug(e.comunidad)) };
  }

  if (args.todas) {
    return {
      [`elecciones_${tipo}`]: F.elecciones.map(corto),
      como_seguir: 'Pasa `fecha` con el año para el resultado completo de una de ellas.',
      ...fuenteDe(null), enlace, ...enLenguas(args.idioma, (l) => otraEleccionHref(l, tipo)),
      como_citar: `${O.nombre.charAt(0).toUpperCase()}${O.nombre.slice(1)} en España desde ${F.elecciones[F.elecciones.length - 1].fecha.slice(0, 4)}. Fuente: ${F.atribucion}, ${VIA} (${enlace}).`,
    };
  }
  let e = F.elecciones[0];
  if (args.fecha !== undefined && args.fecha !== null && args.fecha !== '') {
    const m = String(args.fecha).match(/(?:19|20)\d\d/);
    e = m ? F.elecciones.find((x) => x.fecha.startsWith(m[0])) : null;
    if (!e) throw new Aviso(`No hubo ${O.nombre} en ${m ? m[0] : `«${args.fecha}»`}.`, { elecciones: F.elecciones.map((x) => x.fecha) });
  }
  return {
    ...(args.lugar ? { aviso: `De las ${O.nombre} solo está el resultado del conjunto de España, no el de cada territorio.` } : {}),
    ...completo(e, e === F.elecciones[0] ? 'ultimas' : `e-${e.fecha.slice(0, 4)}`),
    otras_elecciones: F.elecciones.filter((x) => x !== e).map((x) => x.fecha),
  };
}

async function resultadosElecciones(ctx, args) {
  if (args.convocatoria && args.convocatoria !== 'generales') return eleccionesOtras(ctx, args);
  const E = await leer(ctx, '/mcp-datos/elecciones.json', 'los resultados electorales');
  const enlace = `${SITE}/gobierno/elecciones/`;
  const cabecera = (e) => sinVacios({ fecha: e.fecha, fecha_texto: fechaLarga(e.fecha), legislatura: e.legislatura, escrutinio: e.estado, corte_noche: e.corte_noche });
  if (!args.lugar) {
    if (args.todas) {
      return {
        elecciones_generales: E.elecciones.map((e) => ({
          ...cabecera(e), participacion: pct(e.participacion, 2), ganador: e.ganador, ...(e.residentes ? { nota_participacion: e.nota_participacion, fuente_participacion: e.residentes.fuente_url } : {}),
          mas_votados: e.resultados.slice(0, 4).map((x) => `${x[0]}: ${n(x[3], 2)} % y ${x[4]} escaños`),
          por_territorio: e.territorios.length ? e.territorios.map((k) => NIVEL_TXT[k]) : 'solo el total nacional',
        })),
        como_seguir: 'Pasa `fecha` para el resultado completo de una elección y `lugar` para verlo en una comunidad, provincia o municipio.',
        fuente: fuente(E.fuente, E.fuente_url), licencia: E.licencia, atribucion: E.atribucion, enlace,
        como_citar: `Resultados de las elecciones generales desde 1977. Fuente: ${E.atribucion ?? E.fuente}, ${VIA} (${enlace}).`,
      };
    }
    const { e, otras } = eleccionDe(E, args.fecha);
    if (!e) throw new Aviso('No hay elecciones con esa fecha.');
    const max = args.limite ?? 20;
    return {
      eleccion: cabecera(e),
      ...(e.estado === 'provisional' ? { aviso: `Escrutinio provisional: las cifras pueden cambiar con el recuento definitivo.${e.escanos_con_voto_exterior ? ` Son los escaños de la noche electoral. Con el voto exterior cambiaron estos: ${Object.entries(e.escanos_con_voto_exterior).map(([p, s]) => `${p}, ${s}`).join('; ')}. El reparto del Congreso de hoy está en \`congreso_de_los_diputados\`.` : ''}` } : {}),
      participacion: pct(e.participacion, 2), censo: e.censo, votantes: e.votantes, escanos_en_juego: e.escanos, mayoria_absoluta: e.mayoria, candidatura_mas_votada: e.ganador,
      resultados: e.resultados.slice(0, max).map((x) => ({ candidatura: x[0], nombre: x[1], votos: x[2], voto_pct: x[3], escanos: x[4] })),
      ...(e.otros ? { resto_de_candidaturas: sinVacios({ votos: e.otros.votes, voto_pct: e.otros.pct, candidaturas: e.otros.lists }) } : {}),
      ...sinVacios({ votos_en_blanco: e.blancos, votos_en_blanco_pct: e.blancos_pct, votos_nulos: e.nulos, nota_participacion: e.nota_participacion }),
      ...(e.residentes ? { fuente_participacion: fuente(e.residentes.fuente, e.residentes.fuente_url), participacion_de_los_residentes_en_espana: { participacion: pct(e.residentes.participacion, 2), censo: e.residentes.censo, votantes: e.residentes.votantes, fuente: fuente(e.residentes.fuente, e.residentes.fuente_url), nota: 'Es la participación que da Interior la noche electoral: sobre el censo de residentes en España, sin el voto exterior. Es la misma que dan `lugar` y la página de la web.' } } : {}),
      como_leer: 'El porcentaje de voto es sobre el voto válido (candidaturas más votos en blanco).',
      ...(otras.length ? { otras_elecciones_de_esa_fecha: otras.map((o) => o.fecha) } : {}),
      resultados_por_territorio: e.territorios.length ? `Hay resultados por ${e.territorios.map((k) => NIVEL_TXT[k]).join(', ')}: pasa \`lugar\`.` : 'Todavía no hay resultados por territorio de estas elecciones.',
      como_seguir: '`todas: true` lista todas las elecciones generales desde 1977.',
      fuente: fuente(E.fuente, e.fuente_url ?? E.fuente_url), licencia: E.licencia, atribucion: E.atribucion, enlace,
      ...(e === E.elecciones[0] ? enLenguas(args.idioma, eleccionesHref) : {}),
      como_citar: `Elecciones generales del ${fechaLarga(e.fecha)}. ${e.residentes ? `Participación provisional de residentes en España: ${pct(e.participacion, 2)}, sin CERA. Fuente: ${e.residentes.fuente} (${e.residentes.fuente_url}). ` : ''}Resultados por candidatura: ${E.atribucion ?? E.fuente}, ${VIA} (${enlace}).`,
    };
  }

  const { lista, nota } = await lugaresDe(ctx, args.lugar, args.tipo);
  const { e: pedida, pedida: primera } = eleccionDe(E, args.fecha);
  // El lugar más pequeño de ese nombre con resultados en la elección pedida (o en alguna, si no se pide ninguna).
  const conDato = (l) => E.elecciones.filter((e) => e.territorios.includes(l.nivel));
  const l = lista.find((c) => (args.fecha ? (pedida ?? primera)?.territorios.includes(c.nivel) : conDato(c).length)) ?? lista[0];
  const e = args.fecha ? (pedida ?? primera) : conDato(l)[0];
  const avisos = [nota].filter(Boolean);
  if (!e || !e.territorios.includes(l.nivel)) {
    throw new Aviso(`No hay resultados por ${NIVEL_TXT[l.nivel]} de las elecciones ${e ? `del ${fechaLarga(e.fecha)}` : 'pedidas'}.`, {
      elecciones_con_ese_detalle: conDato(l).map((x) => x.fecha),
      ...(l.nivel === 'muni' ? { como_seguir: 'Por municipio están las tres últimas elecciones (la de 2026, con el escrutinio provisional). Pide la provincia o la comunidad para las anteriores.' } : {}),
    });
  }
  if (!args.fecha && E.elecciones[0] !== e) avisos.push(`Las elecciones más recientes (${fechaLarga(E.elecciones[0].fecha)}) todavía no tienen resultados por ${NIVEL_TXT[l.nivel]}: se dan las del ${fechaLarga(e.fecha)}.`);
  const T = await leer(ctx, `/mcp-datos/elecciones/${e.fecha}.json`, 'los resultados por territorio');
  let fila;
  let cand = T.candidaturas;
  let nombres = T.nombres;
  let origen = T;
  if (l.nivel === 'muni') {
    const M = await leer(ctx, `/mcp-datos/elecciones/${e.fecha}-${l.codigo.slice(0, 2)}.json`, 'los resultados por municipio');
    fila = M.filas.find((x) => x[0] === l.codigo);
    cand = M.candidaturas; nombres = M.nombres; origen = M;
  } else fila = (l.nivel === 'ccaa' ? T.ccaa : T.prov).find((x) => x[0] === l.codigo);
  if (!fila || !fila[3]) throw new Aviso(`No hay resultados de ${l.nombre} en las elecciones del ${fechaLarga(e.fecha)}.`);
  const [, censo, votantes, validos, votos] = fila;
  const es = T.total && T.total[3] ? new Map(T.candidaturas.map((c, k) => [c, (T.total[4][k] / T.total[3]) * 100])) : null;
  const filas = cand.map((c, k) => ({ c, nombre: nombres[k] ?? c, v: votos[k] ?? 0 })).filter((x) => x.v > 0);
  const otros = filas.filter((x) => x.c === 'Otros');
  const orden = [...filas.filter((x) => x.c !== 'Otros').sort((a, b) => b.v - a.v), ...otros];
  const max = args.limite ?? 12;
  const blancos = Math.max(0, validos - votos.reduce((s, v) => s + v, 0));
  const enl = l.href ? abs(l.href) : enlace;
  const provisional = (origen.estado ?? T.estado) === 'provisional';
  if (provisional) {
    const hora = origen.hora_escrutinio ?? T.hora_escrutinio;
    avisos.unshift(`Escrutinio provisional de la noche electoral${T.escrutado_pct != null ? ` (${n(T.escrutado_pct, 2)} % escrutado` : ' ('}${hora ? `${T.escrutado_pct != null ? ', ' : ''}datos del ${fechaLarga(hora.slice(0, 10))}` : ''}), del Ministerio del Interior: sin el voto de los residentes en el extranjero y con la participación sobre el censo de residentes en España. Los definitivos los proclaman las juntas electorales tras el escrutinio general.`);
  }
  if (l.nivel === 'muni') avisos.push('Detalle municipal de Interior. Las juntas electorales publican las actas de las generales por circunscripción. El voto exterior se cuenta por provincia.');
  // La elección anterior en el mismo lugar, sobre el mismo censo (sin voto exterior si esta es la provisional).
  let ant = null;
  const A = T.anterior;
  if (A) {
    let filaA = null;
    let candA = A.candidaturas;
    if (l.nivel === 'muni') {
      const MA = await leer(ctx, `/mcp-datos/elecciones/${A.fecha}-${l.codigo.slice(0, 2)}.json`, 'los resultados anteriores por municipio').catch(() => null);
      filaA = MA?.filas.find((x) => x[0] === l.codigo) ?? null;
      candA = MA?.candidaturas ?? [];
    } else filaA = (l.nivel === 'ccaa' ? A.ccaa : A.prov).find((x) => x[0] === l.codigo) ?? null;
    if (filaA && filaA[3]) {
      const pctA = new Map(candA.map((c, k) => [c, (filaA[4][k] / filaA[3]) * 100]));
      ant = { fecha: A.fecha, participacion: filaA[1] ? (filaA[2] / filaA[1]) * 100 : null, pctA };
    }
  }
  const pctAhora = (x) => (x.v / validos) * 100;
  const partAhora = censo ? (votantes / censo) * 100 : 0;
  return {
    lugar: cabeceraLugar(l), eleccion: cabecera(e), ...(avisos.length ? { avisos } : {}),
    participacion: pct(partAhora, 2), participacion_en_espana: pct(T.participacion_espana ?? e.participacion, 2), censo, votantes, votos_validos: validos,
    resultados: orden.slice(0, max).map((x) => sinVacios({ candidatura: x.c, nombre: x.nombre !== x.c ? x.nombre : null, votos: x.v, voto_pct: Number(pctAhora(x).toFixed(2)), en_espana_pct: es?.has(x.c) && x.c !== 'Otros' ? Number(es.get(x.c).toFixed(2)) : null, cambio_desde_anterior_puntos: ant && x.c !== 'Otros' && ant.pctA.has(x.c) ? Number((pctAhora(x) - ant.pctA.get(x.c)).toFixed(2)) : null })),
    ...(ant ? {
      comparado_con: sinVacios({
        elecciones: ant.fecha, fecha_texto: fechaLarga(ant.fecha),
        participacion: ant.participacion != null ? pct(ant.participacion, 2) : null,
        cambio_participacion_puntos: ant.participacion != null ? Number((partAhora - ant.participacion).toFixed(2)) : null,
        como_se_compara: `Cada candidatura con la de la misma sigla en ${ant.fecha.slice(0, 4)}; las nuevas o con otro nombre no tienen comparación.${provisional && A.sin_voto_exterior ? ` Las cifras de ${ant.fecha.slice(0, 4)} también van sin el voto exterior, para comparar sobre el mismo censo.` : ''}`,
      }),
    } : {}),
    ...(orden.length > max ? { nota: `Se muestran las ${max} candidaturas más votadas de ${orden.length}.` } : {}),
    votos_en_blanco: blancos, votos_nulos: Math.max(0, votantes - validos),
    como_leer: 'El porcentaje de voto es sobre el voto válido. Las candidaturas de un mismo partido en distintos territorios (PSC, confluencias) van sumadas bajo la sigla nacional. Aquí no se dan escaños: se reparten por provincia.',
    ...otrosLugares(lista, l),
    otras_elecciones_con_este_detalle: conDato(l).map((x) => x.fecha).filter((f) => f !== e.fecha),
    fuente: fuente(origen.fuente, origen.fuente_url), ...(origen.via ? { recogido_de: fuente(origen.via, origen.via_url) } : {}),
    enlace: enl,
    como_citar: `Elecciones generales del ${fechaLarga(e.fecha)} en ${l.nombre}. Fuente: ${origen.fuente}, ${VIA} (${enl}).`,
  };
}

// --- Encuestas electorales ------------------------------------------------------------------------------------

const TIPO_ENCUESTA = { privada: 'empresa privada', cis: 'CIS', cis_alternativa: 'recálculo de terceros con datos del CIS', partido: 'sondeo difundido por un partido' };
const escanos = (a, b) => (a === null || a === undefined ? null : b === null || b === undefined || a === b ? String(a) : `${a}-${b}`);

async function encuestas(ctx, args) {
  const D = await leer(ctx, '/mcp-datos/encuestas.json', 'las encuestas');
  const enlace = `${SITE}/encuestas/`;
  const nombre = new Map(D.partidos.map((p) => [p[0], p[1]]));
  const pie = {
    fuente: fuente(D.fuente, D.fuente_url), licencia: D.licencia, atribucion: D.atribucion, alcance: D.alcance, enlace, ...enLenguas(args.idioma, encuestasHref),
    como_citar: `Encuestas electorales recopiladas en Wikipedia (${D.licencia}), ${VIA} (${enlace}). Cada encuesta enlaza a quien la publicó.`,
  };
  const ciclo = args.ciclo ? D.ciclos.find((c) => c.id === String(args.ciclo)) : D.ciclos[D.ciclos.length - 1];
  if (!ciclo) throw new Aviso(`No hay encuestas del ciclo «${args.ciclo}».`, { ciclos: D.ciclos.map((c) => ({ id: c.id, elecciones: c.elecciones })) });
  const notaResultado = D.notas.find((t) => /^En el resultado de \d{4}/.test(t)) ?? null;
  const resultado = (r) => (r ? sinVacios({ fecha: r.date, escrutinio: r.count_status, participacion: pct(r.turnout_pct, 1), resultados: r.results.slice(0, 10).map((x) => ({ partido: nombre.get(x.party) ?? x.party, voto_pct: x.pct, escanos: x.seats })), nota: notaResultado && notaResultado.includes(r.date.slice(0, 4)) ? `${notaResultado} Por eso puede no coincidir con \`resultados_elecciones\`, que da cada candidatura por separado.` : null }) : null);
  const largo = new Map(D.partidos.map((p) => [p[1], p[2]]));
  /** Qué partido es cada sigla que no se explica sola. */
  const siglas = (lista) => { const o = Object.fromEntries([...new Set(lista)].filter((s0) => largo.has(s0) && largo.get(s0) !== s0).map((s0) => [s0, largo.get(s0)])); return Object.keys(o).length ? o : null; };
  const ver = args.ver ?? 'ultimas';
  const consultaEmpresa = norm(args.empresa ?? '').trim();
  const empresaExacta = consultaEmpresa && D.empresas.find((e) => norm(e.nombre) === consultaEmpresa || e.id === consultaEmpresa);
  const palabrasEmpresa = terminos(consultaEmpresa);
  const coincideEmpresa = (nombre, medios) => {
    if (!consultaEmpresa) return true;
    if (empresaExacta) return norm(nombre) === norm(empresaExacta.nombre);
    const palabras = terminos([nombre, ...medios].filter(Boolean).join(' '));
    return palabrasEmpresa.length > 0 && palabrasEmpresa.every((p) => palabras.some((w) => w.startsWith(p)));
  };
  const r = fechas(args);

  if (ver === 'media') {
    if (consultaEmpresa) throw new Aviso('La media reúne a todas las empresas. Para consultar una empresa usa `ver: "ultimas"` o `ver: "acierto"`.');
    const partidos = Object.keys(ciclo.media[ciclo.media.length - 1]?.values ?? {}).slice(0, 9);
    return {
      ciclo: ciclo.id, elecciones: ciclo.elecciones, metodo: ciclo.metodo_media,
      columnas: ['fecha', 'encuestas', ...partidos.map((p) => nombre.get(p) ?? p)],
      media: ciclo.media.filter((m) => m.date >= r.a && m.date <= r.b).map((m) => [m.date, m.polls, ...partidos.map((p) => m.values[p] ?? null)]),
      nota: 'Media de las encuestas en cada fecha, en porcentaje de voto. Se dan hasta 80 fechas repartidas por el ciclo.',
      resultado_de_las_elecciones: resultado(ciclo.resultado), ...pie,
    };
  }
  if (ver === 'acierto') {
    if (!ciclo.acierto.length) throw new Aviso(`No hay comparación con el resultado para el ciclo ${ciclo.id}.`);
    return {
      ciclo: ciclo.id, elecciones: ciclo.elecciones,
      que_se_compara: 'La última encuesta de cada empresa en los 30 días previos con el resultado. El error de los cuatro grandes es la diferencia media, en puntos, entre el voto estimado y el real de los cuatro partidos más votados.',
      empresas: ciclo.acierto.filter((a) => coincideEmpresa(a.empresa, [a.medio]) && a.fin_campo >= r.a && a.fin_campo <= r.b)
        .sort((a, b) => (a.error_cuatro_grandes_pct ?? 99) - (b.error_cuatro_grandes_pct ?? 99)).slice(0, args.limite ?? 40).map((a) => sinVacios({
        empresa: a.empresa, medio: a.medio, tipo: TIPO_ENCUESTA[a.tipo] ?? a.tipo, fin_del_trabajo_de_campo: a.fin_campo, dias_antes_de_votar: a.dias_antes, tras_la_veda: a.tras_veda ? true : null,
        error_cuatro_grandes_puntos: a.error_cuatro_grandes_pct, error_medio_puntos: a.error_medio_pct, error_medio_escanos: a.error_medio_escanos,
        partidos_con_escanos_dentro_de_la_horquilla: a.escanos_en_horquilla !== null && a.partidos_con_escanos ? `${a.escanos_en_horquilla} de ${a.partidos_con_escanos}` : null,
        acerto_el_ganador: a.acerto_ganador,
        detalle: a.partidos.filter((x) => x[1] !== null && x[2] !== null).map((x) => `${[nombre.get(x[0]) ?? x[0], ...(x[7] ?? [])].join(' + ')}: estimó ${n(x[1], 1)} % y sacó ${n(x[2], 1)} % (${x[3] > 0 ? '+' : x[3] < 0 ? '−' : ''}${n(Math.abs(x[3] ?? 0), 1)} puntos)`), url: a.url,
      })),
      ...(ciclo.resultado?.count_status === 'provisional' ? { aviso: 'Comparado con el escrutinio provisional.' } : {}),
      resultado_de_las_elecciones: resultado(ciclo.resultado), ...pie, enlace: `${enlace}#acierto`,
    };
  }
  if (ver === 'empresas') {
    return {
      empresas: D.empresas.filter((e) => coincideEmpresa(e.nombre, e.medios)).map((e) => sinVacios({ id: e.id, empresa: e.nombre, tipo: e.tipo, encuestas: e.encuestas, primera: e.primera, ultima: e.ultima, medios: e.medios })),
      como_seguir: 'Pasa `empresa` para ver las encuestas de una.', ...pie,
    };
  }
  if (ver === 'lideres') {
    const coincide = (v) => coincideEmpresa(v.pollster, [v.commissioned_by]) && v.fieldwork_end >= r.a && v.fieldwork_end <= r.b;
    return {
      nota: D.lideres.nota,
      valoracion_de_lideres: D.lideres.valoraciones.filter(coincide).map((v) => sinVacios({ empresa: v.pollster, medio: v.commissioned_by, trabajo_de_campo: [v.fieldwork_start, v.fieldwork_end].filter(Boolean).join(' a '), muestra: v.sample, notas: v.ratings.map((x) => ({ lider: x.name, partido: x.party, nota: x.score })), url: v.url })),
      presidente_preferido: D.lideres.presidente_preferido.filter(coincide).map((v) => sinVacios({ empresa: v.pollster, medio: v.commissioned_by, trabajo_de_campo: [v.fieldwork_start, v.fieldwork_end].filter(Boolean).join(' a '), muestra: v.sample, preferencias: v.preferred.map((x) => ({ lider: x.name, partido: x.party, pct: x.pct })), url: v.url })),
      como_seguir: '`barometro_cis` da la valoración de líderes y ministros según el CIS.', ...pie, enlace: `${enlace}#lideres`,
    };
  }

  const L = await leerLineas(ctx, '/mcp-datos/encuestas.txt', 'las encuestas');
  const filtro = (m) => m[0] >= r.a && m[0] <= r.b && (!args.ciclo || m[2] === String(args.ciclo)) && (args.hipotesis || m[4] === '1') && (!empresaExacta || m[1] === empresaExacta.id);
  let { lineas } = buscarLineas(L, { filtro });
  if (consultaEmpresa && !empresaExacta) lineas = lineas.filter((l) => { const p = registroDe(l); return coincideEmpresa(p[2], [p[3]]); });
  if (args.empresa && !lineas.length) throw new Aviso(`Ninguna empresa de encuestas coincide con «${args.empresa}».`, { como_seguir: '`ver: "empresas"` da la lista.' });
  const max = args.limite ?? 8;
  const votacion = D.ultimas_elecciones?.date ?? null;
  const encuestas = lineas.slice(0, max).map(registroDe).map((p) => sinVacios({
    empresa: p[2], medio: p[3], trabajo_de_campo: [p[4], p[5]].filter(Boolean).join(' a '), publicada: p[6], muestra: p[7], tipo: TIPO_ENCUESTA[p[8]] ?? p[8],
    tras_la_veda: p[9] ? true : null, hipotesis: p[10] && p[10] !== 1 ? p[10] : null, participacion_estimada_pct: p[12],
    // Hecha después de las últimas elecciones: ya no es un sondeo previo a ellas (pedido al ver que el chat lo decía).
    despues_de_las_elecciones: votacion && p[4] && p[4] > votacion ? true : null,
    estimacion: p[13].map((x) => sinVacios({ partido: nombre.get(x[0]) ?? x[0], estimacion_conjunta_con: x[4], voto_pct: x[1], escanos: escanos(x[2], x[3]) })), url: p[11],
  }));
  const ultima = ciclo.media[ciclo.media.length - 1];
  const sinFiltro = !args.empresa && !args.desde && !args.hasta && !args.ciclo;
  return {
    ...(sinFiltro ? {
      ultimas_elecciones: resultado(D.ultimas_elecciones),
      ...(ultima ? { media_de_encuestas: { fecha: ultima.date, encuestas: ultima.polls, voto_pct: Object.fromEntries(Object.entries(ultima.values).slice(0, 10).map(([p, v]) => [nombre.get(p) ?? p, v])), metodo: ciclo.metodo_media } } : {}),
    } : {}),
    encontradas: lineas.length,
    encuestas,
    ...(lineas.length > max ? { nota: `Hay ${lineas.length}: se muestran ${max}, de la más reciente a la más antigua. Sube \`limite\` o acota con \`empresa\`, \`desde\` y \`hasta\`.` } : {}),
    ...sinVacios({ siglas: siglas([...encuestas.flatMap((p) => (p.estimacion ?? []).map((e) => e.partido)), ...(sinFiltro ? D.ultimas_elecciones?.results.slice(0, 10).map((x) => nombre.get(x.party) ?? x.party) ?? [] : [])]) }),
    como_leer: 'El voto es la estimación sobre voto válido que publica cada empresa. Los escaños van como horquilla cuando la empresa la da. Si aparece `estimacion_conjunta_con`, los votos y escaños de esa fila corresponden al conjunto de candidaturas indicadas. Las encuestas hechas en los cinco días anteriores a la votación, cuando la ley prohíbe publicarlas en España, van marcadas con `tras_la_veda`; las hechas después de las últimas elecciones, con `despues_de_las_elecciones` (no son sondeos previos a esa votación).',
    como_seguir: '`ver: "media"` da la media de encuestas en el tiempo; `ver: "acierto"`, qué empresa se acercó más al resultado; `ver: "lideres"`, la valoración de líderes; `barometro_cis`, el CIS.',
    ...pie,
  };
}

// --- Barómetros del CIS -----------------------------------------------------------------------------------------

async function barometroCis(ctx, args) {
  const C = await leer(ctx, '/mcp-datos/cis.json', 'los barómetros del CIS');
  const enlace = `${SITE}/encuestas/cis/`;
  const catalogo = 'https://www.cis.es/es/estudios/catalogo?catalogo=estudio';
  const cobertura = 'El catálogo del MCP reúne una selección de estudios. El catálogo oficial del CIS permite consultar otros meses y cuestionarios.';
  const alcanceExtremos = 'Los máximos y mínimos son los de los barómetros incorporados con dato para esa pregunta.';
  const pie = { cobertura, catalogo_del_cis: catalogo, fuente: fuente(C.fuente, C.fuente_url), atribucion: C.atribucion, enlace, ...enLenguas(args.idioma, cisHref), como_citar: `Barómetros del CIS. Fuente: Centro de Investigaciones Sociológicas, ${VIA} (${enlace}).` };
  const ver = args.ver ?? 'resumen';
  if (ver === 'lista') {
    return { barometros: C.barometros.map((b) => sinVacios({ estudio: b.id, titulo: b.titulo, fecha: b.fecha, muestra: b.muestra, valora_lideres: b.lideres || null, valora_ministros: b.ministros || null, documento_oficial: b.url })), como_seguir: 'Pasa `estudio` para ver uno.', ...pie };
  }
  const H = C.historico;
  if (ver === 'historico') {
    if (!H) throw new Aviso('No se han podido leer los barómetros de 1996 a 2019.');
    return {
      que_es: 'Selección histórica de barómetros del CIS de 1996 a 2019 con los principales problemas de España o la nota del presidente del Gobierno de entonces.',
      cobertura, catalogo_del_cis: catalogo, alcance_de_los_extremos: alcanceExtremos,
      notas: H.notas,
      presidentes: H.presidentes.map((p) => sinVacios({ presidente: p.nombre, valoraciones: p.notas, primera: p.primera, ultima: p.ultima, nota_minima: p.minima, nota_maxima: p.maxima, ultima_nota: p.ultima_nota })),
      barometros: H.barometros.map((b) => sinVacios({ estudio: b.id, titulo: b.titulo, fecha: b.fecha, trabajo_de_campo: b.campo?.join(' a '), principales_problemas: b.problemas.slice(0, 5).map(([, nm, v]) => `${nm}: ${n(v, 1)} %`), nota_del_presidente: b.presidente?.nota != null ? `${b.presidente.nombre}: ${n(b.presidente.nota, 2)}` : null, aviso: b.incompleto ? 'Avance con respuestas sin clasificar.' : null, documento_oficial: b.url })),
      como_seguir: 'Pasa `estudio` para ver uno entero, o `problema` para ver su evolución desde 1996.',
      fuente: fuente(H.fuente, H.fuente_url), atribucion: H.atribucion, enlace, como_citar: `Barómetros del CIS de 1996 a 2019. Fuente: Centro de Investigaciones Sociológicas, ${VIA} (${enlace}).`,
    };
  }
  if (args.problema || ver === 'problemas_en_el_tiempo') {
    // Los índices de la ingesta mensual comienzan en 2018; incorpora el archivo histórico
    // al mismo alcance que la serie que se entrega. El índice de build ya deduplica estudios.
    const problemas = new Map(C.problemas.map((p) => [p.key, { ...p }]));
    for (const b of H?.barometros ?? []) {
      if (b.incompleto) continue;
      for (const [key, name, valor] of b.problemas) {
        const p = problemas.get(key) ?? { key, name, barometers: 0 };
        p.barometers++;
        if (p.max_pct == null || valor > p.max_pct || (valor === p.max_pct && b.fecha < p.max_date)) {
          p.max_pct = valor; p.max_date = b.fecha;
        }
        if (!p.last_date || b.fecha > p.last_date) { p.last_pct = valor; p.last_date = b.fecha; }
        problemas.set(key, p);
      }
    }
    const indice = [...problemas.values()];
    if (!args.problema) {
      return {
        problemas: indice.sort((a, b) => (b.last_pct ?? 0) - (a.last_pct ?? 0)).slice(0, 40).map((p) => ({ problema: p.name, clave: p.key, ultimo_pct: p.last_pct, ultimo_barometro: p.last_date, maximo_pct: p.max_pct, fecha_del_maximo: p.max_date, barometros: p.barometers })),
        alcance_de_los_extremos: alcanceExtremos, como_seguir: 'Pasa `problema` (el nombre o la clave) para ver su evolución barómetro a barómetro.', ...pie,
      };
    }
    const q = norm(args.problema);
    const ws = terminos(args.problema);
    const p = indice.find((x) => x.key === slug(args.problema) || norm(x.name) === q)
      ?? indice.filter((x) => ws.every((w) => norm(`${x.name} ${x.key}`).includes(w))).sort((a, b) => b.barometers - a.barometers)[0];
    if (!p) throw new Aviso(`Ningún problema de los estudios incorporados coincide con «${args.problema}».`, { catalogo_del_cis: catalogo, los_mas_citados: C.problemas.slice().sort((a, b) => (b.last_pct ?? 0) - (a.last_pct ?? 0)).slice(0, 20).map((x) => `${x.name} (${x.key})`) });
    const s = C.series.problemas[p.key] ?? [];
    // Antes de diciembre de 2019, los barómetros históricos (la misma pregunta), cuando recogen ese problema.
    const antes = (H?.barometros ?? []).filter((b) => !b.incompleto).map((b) => [b.fecha, b.problemas.find((x) => x[0] === p.key)?.[2] ?? null]).filter((x) => x[1] !== null).reverse();
    const puntos = [...antes, ...C.barometros.map((b, k) => [b.fecha, s[k]]).filter((x) => x[1] != null)].sort((a, b) => a[0].localeCompare(b[0]));
    return {
      problema: p.name, clave: p.key,
      que_mide: 'Porcentaje de personas que lo citan entre los tres principales problemas de España (respuesta espontánea).',
      ultimo: { fecha: p.last_date, pct: p.last_pct }, maximo: { fecha: p.max_date, pct: p.max_pct },
      alcance_de_los_extremos: alcanceExtremos,
      serie: { columnas: ['fecha_del_barometro', 'pct'], puntos, barometros_con_dato: puntos.length, nota: 'Cada punto corresponde a un estudio incorporado con respuesta disponible para este problema. Se excluyen los avances con respuestas pendientes de clasificar.' },
      ...pie, enlace: `${enlace}#problemas`,
    };
  }
  let b = C.barometros[0];
  if (args.estudio) {
    const id = String(args.estudio).replace(/\D/g, '');
    b = C.barometros.find((x) => x.id === id);
    const h = !b && H?.barometros.find((x) => x.id === id);
    if (h) {
      return sinVacios({
        barometro: sinVacios({ estudio: h.id, titulo: h.titulo, fecha: h.fecha, trabajo_de_campo: h.campo?.join(' a '), documento_oficial: h.url, ficha_tecnica: h.ficha_tecnica }),
        principales_problemas_de_espana: h.problemas.map(([clave, problema, pct]) => ({ problema, clave, lo_citan_pct: pct })),
        aviso_problemas: h.incompleto ? 'Avance con respuestas todavía sin clasificar: no usar estos porcentajes en una serie.' : null,
        nota_del_presidente: h.presidente?.nota != null ? { nombre: h.presidente.nombre, nota: h.presidente.nota } : null,
        como_leer: 'Los problemas son de respuesta espontánea, hasta tres por persona: los porcentajes no suman 100.',
        ...pie, fuente: fuente(H.fuente, H.fuente_url), como_citar: `${h.titulo} del CIS (estudio ${h.id}). Fuente: Centro de Investigaciones Sociológicas, ${VIA} (${enlace}).`,
      });
    }
    if (!b) throw new Aviso(`El catálogo del MCP no contiene el estudio ${args.estudio}.`, { cobertura, catalogo_del_cis: catalogo });
  } else if (args.fecha) {
    const t = String(args.fecha).trim();
    const candidatos = C.barometros.filter((x) => x.fecha.startsWith(t));
    b = candidatos.find((x) => /^barómetro/i.test(x.titulo)) ?? candidatos[0];
    const h = !b && H?.barometros.find((x) => x.fecha.startsWith(t));
    if (h) return barometroCis(ctx, { ...args, fecha: undefined, estudio: h.id });
    if (!b) throw new Aviso(`El catálogo del MCP no contiene una ficha de ${t}.`, { cobertura, catalogo_del_cis: catalogo });
  }
  const B = await leer(ctx, `/mcp-datos/cis/${b.id}.json`, 'el barómetro');
  const k = C.barometros.indexOf(b);
  // Líderes y ministros no se preguntan todos los meses: se da el último barómetro que los tiene.
  const conLideres = B.leaders ? null : C.barometros.slice(k).find((x) => x.lideres);
  const conMinistros = B.ministers ? null : C.barometros.slice(k).find((x) => x.ministros);
  const [BL, BM] = await Promise.all([conLideres ? cargar(ctx, `/mcp-datos/cis/${conLideres.id}.json`) : null, conMinistros ? cargar(ctx, `/mcp-datos/cis/${conMinistros.id}.json`) : null]);
  const sit = B.situation;
  const todo = ver === 'completo';
  const out = {
    barometro: sinVacios({ estudio: b.id, titulo: b.titulo, fecha: b.fecha, publicado: b.publicado, trabajo_de_campo: b.campo.filter(Boolean).join(' a '), muestra: b.muestra, documento_oficial: b.url }),
    principales_problemas_de_espana: (B.problems ?? []).slice(0, todo ? 30 : 10).map((p) => ({ problema: p.name, clave: p.key, lo_citan_pct: p.pct, en_primer_lugar_pct: p.first_pct })),
    ...(B.problems_incomplete ? { aviso_problemas: 'Avance con respuestas todavía sin clasificar: no usar estos porcentajes en una serie.' } : {}),
    problemas_que_mas_afectan_personalmente: (B.personal_problems ?? []).slice(0, todo ? 20 : 6).map((p) => ({ problema: p.name, lo_citan_pct: p.pct })),
    ...(sit ? { situacion_economica: sinVacios({ de_espana_buena_o_muy_buena_pct: sit.economy_good_pct, de_espana_mala_o_muy_mala_pct: sit.economy_bad_pct, personal_buena_o_muy_buena_pct: sit.personal_good_pct, personal_mala_o_muy_mala_pct: sit.personal_bad_pct, nota: sit.economy_note }) } : {}),
    ...(B.vote_estimate ? { estimacion_de_voto_del_cis: B.vote_estimate.slice(0, 12).map((v) => ({ partido: v.party, voto_pct: v.pct })) } : {}),
    ...(B.preferred_pm ? { presidente_preferido: B.preferred_pm.slice(0, 8).map((v) => ({ nombre: v.name, pct: v.pct })) } : {}),
    ...(B.trust ? { confianza: B.trust.map((t) => ({ nombre: t.name, papel: t.role === 'oposicion' ? 'líder de la oposición' : 'presidente del Gobierno', mucha_pct: t.a_lot, bastante_pct: t.quite, poca_pct: t.little, ninguna_pct: t.none })) } : {}),
  };
  const lid = B.leaders ?? BL?.leaders;
  if (lid) out.valoracion_de_lideres = { ...(conLideres ? { del_barometro: `${conLideres.fecha} (estudio ${conLideres.id}), último incorporado con valoración hasta esa fecha` } : {}), escala: 'Nota media de 1 a 10 entre quienes los conocen.', notas: lid.map((x) => sinVacios({ nombre: x.name, partido: x.party, nota: x.score, lo_conoce_pct: x.known_pct })) };
  const min = B.ministers ?? BM?.ministers;
  if (min) out.valoracion_de_ministros = { ...(conMinistros ? { del_barometro: `${conMinistros.fecha} (estudio ${conMinistros.id}), último incorporado con valoración hasta esa fecha` } : {}), escala: 'Nota media de 1 a 10 entre quienes los conocen.', notas: min.slice(0, todo ? 40 : 25).map((x) => sinVacios({ nombre: x.name, nota: x.score, lo_conoce_pct: x.known_pct })) };
  out.como_leer = 'Los problemas son de respuesta espontánea, hasta tres por persona: los porcentajes no suman 100.';
  out.como_seguir = 'Pasa `problema` para ver su evolución, `estudio` o `fecha` para una ficha, `ver: "lista"` para la colección principal o `ver: "historico"` para la selección histórica.';
  return { ...out, ...pie, como_citar: `${b.titulo} del CIS (estudio ${b.id}). Fuente: Centro de Investigaciones Sociológicas, ${VIA} (${enlace}).` };
}

// --- Leyes ------------------------------------------------------------------------------------------------------

const TIPO_LEY = { ley: 'Ley', 'ley-organica': 'Ley orgánica', 'real-decreto-ley': 'Real decreto-ley', 'real-decreto-legislativo': 'Real decreto legislativo', constitucion: 'Constitución', 'real-decreto': 'Real decreto', decreto: 'Decreto' };
const ESTADO_LEY = { vigente: 'vigente', derogada: 'derogada', anulada: 'anulada', 'vigencia-agotada': 'vigencia agotada' };
const enlaceLey = (id) => `${SITE}/leyes/${id}/`;

/** El nombre de cada Gobierno por su identificador: «sanchez-3» es «Gobierno de Pedro Sánchez (2023-hoy)». */
async function gobiernosPorId(ctx) {
  const G = await cargar(ctx, '/mcp-datos/gobierno.json');
  const m = new Map();
  for (const g of G?.historico?.gobiernos ?? []) m.set(g.id, { presidente: g.president, partido: g.party_short, texto: `${g.president} (${g.start.slice(0, 4)}-${g.end ? g.end.slice(0, 4) : 'hoy'})`, desde: g.start, hasta: g.end ?? null });
  return m;
}
const leyCorta = (v, gobs) => sinVacios({ id: v[0], titulo: v[1], tipo: TIPO_LEY[v[2]] ?? v[2], numero: v[3], fecha: v[4], estado: ESTADO_LEY[v[5]] ?? v[5], derogada_el: v[7], gobierno: gobs.get(v[6])?.texto ?? null, enlace: enlaceLey(v[0]) });

/** Los gobiernos que nombra el texto: «Sánchez», «rajoy-1», «Zapatero II». */
function gobiernosDe(gobs, textoGob) {
  const q = slug(textoGob);
  if (gobs.has(q)) return new Set([q]);
  const ids = [...gobs].filter(([id, g]) => id.replace(/-\d+$/, '') === q || slug(g.presidente).split('-').includes(q) || slug(g.presidente) === q).map(([id]) => id);
  return ids.length ? new Set(ids) : null;
}

async function buscarLeyes(ctx, args) {
  const [R, L, gobs] = await Promise.all([leer(ctx, '/mcp-datos/leyes.json', 'las leyes'), leerLineas(ctx, '/mcp-datos/leyes.txt', 'las leyes'), gobiernosPorId(ctx)]);
  const enlace = `${SITE}/leyes/`;
  // La portada y el buscador de leyes están en otras lenguas; cada ley, en castellano.
  const pie = { fuente: fuente(R.fuente, R.fuente_url), alcance: R.alcance, enlace, ...enLenguas(args.idioma, leyesHref), como_citar: `Leyes de España. Fuente: ${R.fuente}, ${VIA} (${enlace}).` };
  const sinNada = !args.consulta && !args.tipo && !args.ano && !args.gobierno && !args.estado && !args.materia && !args.desde && !args.hasta;
  if (sinNada) {
    const N = R.normas;
    return {
      leyes_en_la_legislacion_consolidada: R.total,
      ...(N ? {
        normas_con_rango_de_ley_aprobadas: {
          total: N.total, alcance: N.alcance,
          por_gobierno: Object.entries(N.por_gobierno).filter(([id]) => gobs.has(id)).map(([id, c]) => ({ gobierno: gobs.get(id).texto, id, partido: gobs.get(id).partido, total: c.total, leyes_organicas: c['ley-organica'], leyes: c.ley, reales_decretos_leyes: c['real-decreto-ley'], reales_decretos_legislativos: c['real-decreto-legislativo'] })),
          por_ano: N.por_ano.slice(-12).map((y) => ({ ano: y.year, total: y.total, leyes_organicas: y['ley-organica'], leyes: y.ley, reales_decretos_leyes: y['real-decreto-ley'], reales_decretos_legislativos: y['real-decreto-legislativo'] })),
          fuente: fuente(N.fuente, N.fuente_url),
        },
      } : {}),
      ultimas_aprobadas: L.slice(0, 8).map((l) => leyCorta(registroDe(l), gobs)),
      materias_con_mas_leyes: R.materias.slice(0, 40).map((m) => `${m.name} (${m.laws})`),
      como_seguir: 'Pasa `consulta` («vivienda», «amnistía», «27/2026»), `materia`, `tipo`, `ano`, `gobierno` o `estado` para buscar. `consultar_ley` da la ficha de una.',
      ...pie,
    };
  }
  const r = fechas(args.ano ? { desde: args.ano, hasta: args.ano } : args);
  let govs = null;
  if (args.gobierno) {
    govs = gobiernosDe(gobs, args.gobierno);
    if (!govs) throw new Aviso(`Ningún Gobierno coincide con «${args.gobierno}».`, { gobiernos: [...gobs].map(([id, g]) => `${id}: ${g.texto}`) });
  }
  const filtro = (m) => m[0] >= r.a && m[0] <= r.b && (!args.tipo || m[1] === args.tipo) && (!args.estado || m[2] === args.estado) && (!govs || govs.has(m[3]));
  const ws = terminos(args.consulta);
  const { lineas: halladas, exacto } = buscarLineas(L, { palabras: [...ws, ...terminos(args.materia)], filtro });
  // Primero las que llevan las palabras en el título; después, las que solo las tienen entre sus materias.
  const enTitulo = (l) => { const t = ` ${norm(registroDe(l)[1])}`; return ws.every((w) => t.includes(` ${w}`)); };
  const lineas = ws.length && halladas.length <= 600 ? [...halladas.filter(enTitulo), ...halladas.filter((l) => !enTitulo(l))] : halladas;
  const max = args.limite ?? 15;
  const out = { encontradas: lineas.length, leyes: lineas.slice(0, max).map((l) => leyCorta(registroDe(l), gobs)) };
  if (lineas.length > max) out.nota = `Hay ${lineas.length}: se muestran ${max}. Sube \`limite\` o afina la búsqueda.`;
  if (!lineas.length) out.nota = 'Ninguna ley coincide. Prueba con menos palabras; la búsqueda mira el título y las materias de cada ley.';
  else if (!exacto) out.nota = 'Ninguna ley tiene todas las palabras de la consulta: estas son las más parecidas.';
  if (govs) out.gobiernos = [...govs].map((id) => gobs.get(id).texto);
  out.como_seguir = '`consultar_ley` con el `id` da la ficha: a qué leyes deroga o modifica, sus materias y, cuando existe, una explicación en llano.';
  return { ...out, ...pie };
}

/** El rango que nombra una consulta («ley orgánica», «decreto-ley»), o null. */
function rangoDe(q) {
  return /decreto legislativo/.test(q) ? ['real-decreto-legislativo'] : /decreto[- ]ley/.test(q) ? ['real-decreto-ley'] : /organica/.test(q) ? ['ley-organica'] : /\bley(es)?\b/.test(q) ? ['ley', 'ley-organica'] : null;
}
/** Las leyes que mejor responden a un nombre: las que llevan las palabras en el título y son del rango pedido, de la más reciente a la más antigua. */
const VACIAS_LEY = new Set(['para', 'sobre', 'entre', 'como', 'desde', 'hasta', 'otras', 'otros', 'esta', 'este', 'materia', 'medidas', 'regula', 'aprueba', 'texto', 'refundido', 'general']);

/**
 * Nombres con los que se conoce a algunas leyes y que no salen en su título. Solo sirven para encontrarlas:
 * la respuesta lleva siempre el título oficial. Cada uno apunta al rango y al número de la norma.
 */
const APODOS = [
  ['extranjeria', 'ley-organica', '4/2000'], ['mordaza', 'ley-organica', '4/2015'], ['ley trans', 'ley', '4/2023'],
  ['solo si es si', 'ley-organica', '10/2022'], ['libertad sexual', 'ley-organica', '10/2022'],
  ['ley del aborto', 'ley-organica', '2/2010'], ['ley de plazos', 'ley-organica', '2/2010'], ['interrupcion voluntaria del embarazo', 'ley-organica', '2/2010'],
  ['lomloe', 'ley-organica', '3/2020'], ['celaa', 'ley-organica', '3/2020'], ['lomce', 'ley-organica', '8/2013'], ['ley wert', 'ley-organica', '8/2013'],
  ['lopd', 'ley-organica', '3/2018'], ['proteccion de datos', 'ley-organica', '3/2018'],
  ['ley del suelo', 'real-decreto-legislativo', '7/2015'], ['loreg', 'ley-organica', '5/1985'], ['lopj', 'ley-organica', '6/1985'],
  ['estatuto de los trabajadores', 'real-decreto-legislativo', '2/2015'], ['ley general de la seguridad social', 'real-decreto-legislativo', '8/2015'],
  ['contratos del sector publico', 'ley', '9/2017'], ['procedimiento administrativo', 'ley', '39/2015'], ['regimen juridico del sector publico', 'ley', '40/2015'],
  ['ley rider', 'ley', '12/2021'], ['segunda oportunidad', 'ley', '25/2015'], ['memoria historica', 'ley', '52/2007'],
  ['startups', 'ley', '28/2022'], ['crea y crece', 'ley', '18/2022'], ['bienestar animal', 'ley', '7/2023'], ['ley de paridad', 'ley-organica', '2/2024'],
  ['ley ela', 'ley', '3/2024'], ['losu', 'ley-organica', '2/2023'], ['violencia de genero', 'ley-organica', '1/2004'],
  ['ley de igualdad', 'ley-organica', '3/2007'], ['reforma laboral', 'real-decreto-ley', '32/2021'],
  ['antitabaco', 'ley', '28/2005'], ['ley concursal', 'real-decreto-legislativo', '1/2020'], ['sociedades de capital', 'real-decreto-legislativo', '1/2010'],
  ['ley de trafico', 'real-decreto-legislativo', '6/2015'], ['ley del irpf', 'ley', '35/2006'], ['ley del iva', 'ley', '37/1992'],
  ['impuesto sobre sociedades', 'ley', '27/2014'], ['impuesto de sociedades', 'ley', '27/2014'], ['ley de dependencia', 'ley', '39/2006'],
  ['ingreso minimo vital', 'ley', '19/2021'], ['ley de vivienda', 'ley', '12/2023'], ['ley de la vivienda', 'ley', '12/2023'],
  ['ley de eutanasia', 'ley-organica', '3/2021'], ['ley de la eutanasia', 'ley-organica', '3/2021'], ['seguridad ciudadana', 'ley-organica', '4/2015'],
  ['ley de universidades', 'ley-organica', '2/2023'], ['ley de cambio climatico', 'ley', '7/2021'], ['ley de transparencia', 'ley', '19/2013'],
  // La Constitución y los códigos no tienen número: apuntan al identificador del BOE.
  ['constitucion', 'id', 'BOE-A-1978-31229'], ['carta magna', 'id', 'BOE-A-1978-31229'], ['ce', 'id', 'BOE-A-1978-31229'],
  ['codigo civil', 'id', 'BOE-A-1889-4763'], ['codigo de comercio', 'id', 'BOE-A-1885-6627'],
  ['ley de enjuiciamiento criminal', 'id', 'BOE-A-1882-6036'], ['lecrim', 'id', 'BOE-A-1882-6036'], ['ley hipotecaria', 'id', 'BOE-A-1946-2453'],
];

/** La ley a la que apunta un nombre corriente, si la consulta lo lleva y la norma está en la lista. */
export function leyPorApodo(L, consulta) {
  const q = ` ${norm(consulta).replace(/[^a-z0-9ñ ]+/g, ' ').replace(/ +/g, ' ').trim()} `;
  if (/\d/.test(q)) return null;
  const a = APODOS.filter(([k]) => q.includes(` ${k} `)).sort((x, y) => y[0].length - x[0].length)[0];
  if (!a) return null;
  if (a[1] === 'id') return lineaDeLey(L, a[2]);
  const ano = a[2].split('/')[1];
  return L.find((l) => l.startsWith(ano) && l.includes(`"${a[2]}"`) && (() => { const v = registroDe(l); return v[3] === a[2] && v[2] === a[1]; })()) ?? null;
}

export function mejoresLeyes(lineas, consulta) {
  if (lineas.length > 600) return lineas;
  const q = norm(consulta);
  const rango = rangoDe(q);
  const ws = terminos(consulta).filter((w) => !/^(ley|leye|decreto|decreto-ley|real|organica|legislativo|norma)$/.test(w));
  // Por delante, las que llevan las palabras en el título; después, las que no son una reforma de otra ley,
  // las del rango pedido, las que siguen en vigor y las de título más ceñido a lo que se pide.
  // Cuántas palabras con contenido le sobran al título, quitada la fecha: «del Código Penal» gana a «del Código Penal Militar».
  const sobran = (t) => {
    const resto = t.replace(/^.*?\d+\/\d{4},? de \d+ de [a-z]+,?/, ' ').replace(/[^a-z0-9ñ ]+/g, ' ').split(' ').filter((w) => w.length > 3 && !VACIAS_LEY.has(w));
    return resto.filter((w) => !ws.some((x) => w.startsWith(x))).length;
  };
  // Las palabras tal como se han escrito: «trans» es antes «personas trans» que «transacciones».
  const enteras = norm(consulta).replace(/[^a-z0-9ñ ]+/g, ' ').split(' ').filter((w) => w.length > 2 && !/^(ley|leyes|del|los|las|una|decreto|real|organica|legislativo|norma)$/.test(w));
  const nota = (l) => {
    const v = registroDe(l);
    const t = ` ${norm(v[1])}`;
    return [
      ws.every((w) => t.includes(` ${w}`)) ? 0 : 1,
      enteras.every((w) => new RegExp(` ${w}[ ,.]|${w}$`).test(t)) ? 0 : 1,
      /\b(modific|reforma de la ley|prorrog|correccion de errores)/.test(t) ? 1 : 0,
      rango && !rango.includes(v[2]) && !(rango.includes('ley') && t.includes('texto refundido de la ley')) ? 1 : 0,
      v[5] === 'derogada' ? 1 : 0,
      sobran(t),
    ];
  };
  const notas = new Map(lineas.map((l) => [l, nota(l)]));
  // La lista ya viene de la más reciente a la más antigua, y la ordenación conserva ese orden en los empates.
  return lineas.slice().sort((a, b) => { const x = notas.get(a); const y = notas.get(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; });
}

/** La línea de una ley por su identificador del BOE. */
function lineaDeLey(L, id) {
  L.porId ??= new Map(L.map((l) => { const a = l.indexOf('\t'); return [l.slice(l.lastIndexOf('|', a) + 1, a), l]; }));
  return L.porId.get(id) ?? null;
}

async function consultarLey(ctx, args) {
  const [L, gobs] = await Promise.all([leerLineas(ctx, '/mcp-datos/leyes.txt', 'las leyes'), gobiernosPorId(ctx)]);
  const raw = String(args.ley ?? '').trim();
  let linea = null;
  let otras = [];
  const boe = raw.toUpperCase().match(/BOE-A-\d{4}-\d+/);
  if (boe) linea = lineaDeLey(L, boe[0]);
  else {
    const num = raw.match(/(\d{1,3})\s*\/\s*((?:19|20)\d\d)/);
    const q = norm(raw);
    if (num) {
      const numero = `${Number(num[1])}/${num[2]}`;
      const tipo = rangoDe(q)?.[0] ?? null;
      const mismas = L.filter((l) => l.startsWith(num[2]) && l.includes(`"${numero}"`)).filter((l) => { const v = registroDe(l); return v[3] === numero && (!tipo || v[2] === tipo); });
      linea = mismas[0] ?? null;
      otras = mismas.slice(1);
    }
    if (!linea) {
      // Las palabras que solo dicen el rango («ley», «decreto») no cuentan para buscar: sirven para ordenar.
      const ws = terminos(raw).filter((w) => !/^(ley|leye|decreto|decreto-ley|real|organica|legislativo|norma)$/.test(w));
      const { lineas, exacto } = ws.length ? buscarLineas(L, { palabras: ws }) : { lineas: [], exacto: false };
      const orden = mejoresLeyes(lineas, raw);
      const apodo = leyPorApodo(L, raw);
      if (apodo) { linea = apodo; otras = orden.filter((l) => l !== apodo).slice(0, 5); }
      else if (orden.length && exacto) { linea = orden[0]; otras = orden.slice(1, 6); } else otras = orden.slice(0, 6);
    }
  }
  if (!linea) {
    throw new Aviso(`No se ha encontrado ninguna ley «${raw}».`, { ...(otras.length ? { parecidas: otras.map((l) => leyCorta(registroDe(l), gobs)) } : {}), como_seguir: 'Usa `buscar_leyes` y pasa aquí el `id` (por ejemplo «BOE-A-2023-12203») o el tipo y el número («Ley 12/2023»).' });
  }
  const v = registroDe(linea);
  const Y = await leer(ctx, `/mcp-datos/leyes/${v[4].slice(0, 4)}.json`, 'la ficha de la ley');
  const x = Y[v[0]];
  if (!x) throw new Aviso(`No se ha podido leer la ficha de ${v[0]}.`);
  const rel = (ids) => {
    const lista = ids.slice(0, 12).map((id) => { const l = lineaDeLey(L, id); return l ? { id, titulo: registroDe(l)[1], enlace: enlaceLey(id) } : { id, enlace_boe: `https://www.boe.es/buscar/act.php?id=${id}` }; });
    return ids.length ? { total: ids.length, ...(ids.length > 12 ? { nota: 'Se muestran 12.' } : {}), leyes: lista } : null;
  };
  const enlace = enlaceLey(v[0]);
  return sinVacios({
    id: v[0], titulo: x.titulo, tipo: TIPO_LEY[x.tipo] ?? x.tipo, numero: x.numero, fecha: x.fecha, publicada_en_el_boe: x.publicada, en_vigor_desde: x.en_vigor_desde,
    alcance_fecha_vigencia: x.en_vigor_desde ? 'Fecha general de entrada en vigor publicada por el BOE. Las disposiciones de la norma pueden establecer fechas distintas para artículos concretos.' : null,
    estado: ESTADO_LEY[x.estado] ?? x.estado, derogada_el: x.derogada_el,
    derogada_por: x.derogada_por ? (lineaDeLey(L, x.derogada_por) ? { id: x.derogada_por, titulo: registroDe(lineaDeLey(L, x.derogada_por))[1], enlace: enlaceLey(x.derogada_por) } : { id: x.derogada_por }) : null,
    aprobada_con_el_gobierno_de: gobs.get(x.gobierno)?.texto ?? null,
    deroga: rel(x.deroga), deroga_en_parte: rel(x.deroga_en_parte), modifica: rel(x.modifica), materias: x.materias.slice(0, 30),
    explicacion_en_llano: x.explicacion ? {
      aviso: `Texto de ${SITE_NAME}, generado con inteligencia artificial a partir del texto del BOE${x.explicacion.parcial ? ' (solo de una parte de la norma, por su extensión)' : ''}. Puede contener errores: lo que vale es el texto oficial.`,
      ...(args.estilo === 'coloquial' && x.explicacion.coloquial
        ? { estilo: 'coloquial', resumen: x.explicacion.coloquial.resumen, que_cambia: x.explicacion.coloquial.que_cambia, a_quien_afecta: x.explicacion.coloquial.a_quien_afecta }
        : { estilo: 'normal', resumen: x.explicacion.resumen, que_cambia: x.explicacion.que_cambia, a_quien_afecta: x.explicacion.a_quien_afecta,
          ...(x.explicacion.coloquial ? { otra_version: 'Hay también una versión coloquial, para quien no sabe nada de leyes: pasa `estilo: "coloquial"`.' } : {}) }),
    } : null,
    ...(otras.length ? { tambien_coinciden: otras.slice(0, 5).map((l) => leyCorta(registroDe(l), gobs)) } : {}),
    texto_oficial: x.boe, eli: x.eli,
    fuente: fuente('Agencia Estatal Boletín Oficial del Estado, legislación consolidada', x.boe), enlace,
    como_citar: `${x.titulo}. Fuente: Boletín Oficial del Estado (${x.boe}), ${VIA} (${enlace}).`,
  });
}

const ESTADO_INI = { aprobada: 'aprobada', rechazada: 'rechazada', retirada: 'retirada', decaida: 'decaída', inadmitida: 'inadmitida', subsumida: 'subsumida en otra', cerrada: 'cerrada', caducada: 'caducada', 'en-tramitacion': 'en tramitación' };
const TIPO_INI = { 'proyecto-de-ley': 'Proyecto de ley (del Gobierno)', 'proposicion-de-ley': 'Proposición de ley' };

async function iniciativas(ctx, args) {
  const [R, L] = await Promise.all([leer(ctx, '/mcp-datos/tramitacion.json', 'las iniciativas legislativas'), leerLineas(ctx, '/mcp-datos/tramitacion.txt', 'las iniciativas legislativas')]);
  const enlace = `${SITE}/leyes/tramitacion/`;
  const tipo = args.tipo ? (args.tipo === 'proyecto' ? 'proyecto-de-ley' : 'proposicion-de-ley') : null;
  const r = fechas(args);
  const filtro = (m) => m[0] >= r.a && m[0] <= r.b && (!tipo || m[1] === tipo) && (!args.estado || m[2] === args.estado);
  const { lineas, exacto } = buscarLineas(L, { palabras: [...terminos(args.consulta), ...terminos(args.autor)], filtro });
  const max = args.limite ?? 12;
  const sinNada = !args.consulta && !args.autor && !tipo && !args.estado && !args.desde && !args.hasta;
  const out = {
    legislatura: R.legislatura, en_tramitacion_ahora: R.in_progress, ...(R.note ? { aviso: R.note } : {}),
    ...(sinNada ? {
      resumen: Object.fromEntries(Object.entries(R.summary).map(([k, c]) => [TIPO_INI[k] ?? k, c])),
      quien_presenta_mas: R.bills_by_author.slice(0, 12).map((a) => ({ autor: a.author, iniciativas: a.count })),
    } : {}),
    encontradas: lineas.length,
    iniciativas: lineas.slice(0, max).map((l) => { const v = registroDe(l); return sinVacios({ expediente: v[0], tipo: TIPO_INI[v[1]] ?? v[1], titulo: v[2], autor: v[3], presentada: v[4], estado: ESTADO_INI[v[5]] ?? v[5], resultado: v[6], fecha_de_aprobacion: v[14], boletin_de_aprobacion: v[15], inicio_de_la_fase_concluida: v[13], cierre_administrativo_del_expediente: v[7], procedimiento: v[8], comision: v[9], ultimo_tramite: v[10], ficha_en_el_congreso: v[11], boletin_oficial: v[12] }); }),
  };
  if (lineas.length > max) out.nota = `Hay ${lineas.length}: se muestran ${max}, de la más reciente a la más antigua.`;
  if (!lineas.length) out.nota = 'Ninguna iniciativa coincide. Prueba con menos palabras.';
  else if (!exacto) out.nota = 'Ninguna iniciativa tiene todas las palabras de la consulta: estas son las más parecidas.';
  return { ...out, fuente: fuente(R.source, R.source_url), enlace, ...enLenguas(args.idioma, tramitacionHref), como_citar: `Iniciativas legislativas del Congreso (legislatura ${R.legislatura}). Fuente: ${R.source}, ${VIA} (${enlace}).` };
}

// --- Presupuestos Generales del Estado ------------------------------------------------------------------------

async function presupuestos(ctx, args) {
  const I = await leer(ctx, '/mcp-datos/presupuestos.json', 'los Presupuestos');
  const anos = I.years.map((y) => y.year);
  const ano = args.ano ?? Math.max(...anos);
  if (!anos.includes(ano)) throw new Aviso(`No hay Presupuestos de ${ano}.`, { anos_disponibles: anos });
  const P = await leer(ctx, `/mcp-datos/presupuestos/${ano}.json`, `los Presupuestos de ${ano}`);
  const enlace = `${SITE}/presupuestos/${ano}/`;
  const parte = (v) => Number(((v / P.total) * 100).toFixed(2));
  // Lo comparable entre años es el total sin la Seguridad Social: las prórrogas no la publican.
  const sinSS = (y) => y.total_without_social_security ?? (y.includes_social_security ? null : y.total);
  const sinSSP = P.total_sin_seguridad_social ?? sinSS(I.years.find((y) => y.year === ano) ?? {});
  const origen = P.prorroga_de ? I.years.find((y) => y.year === P.prorroga_de) : null;
  const cab = sinVacios({
    ano: P.ano, situacion: P.estado === 'prorrogado' ? `Prorrogado: sigue en vigor el de ${P.prorroga_de}, salvo los créditos de actuaciones que terminaban ese año.` : `Aprobado${P.ley ? ` (${P.ley})` : ''}.`,
    total: P.total, total_texto: eur(P.total), que_incluye: P.alcance, incluye_la_seguridad_social: P.incluye_seguridad_social,
    total_sin_seguridad_social: sinSSP, total_sin_seguridad_social_texto: sinSSP == null ? null : eur(sinSSP),
  });
  const pie = {
    otros_anos: I.years.filter((y) => y.year !== ano).map((y) => sinVacios({ ano: y.year, situacion: y.status, total_texto: eur(y.total), incluye_la_seguridad_social: y.includes_social_security, total_sin_seguridad_social_texto: sinSS(y) == null ? null : eur(sinSS(y)) })),
    aviso_al_comparar_anos: 'Los totales de los años aprobados incluyen la Seguridad Social y los de los prorrogados no: entre unos y otros se compara `total_sin_seguridad_social`, nunca `total`.'
      + (origen && sinSS(origen) != null ? ` El de ${ano} (${eur(P.total)}) se compara con los ${eur(sinSS(origen))} de la ley de ${origen.year} sin la Seguridad Social, no con su total de ${eur(origen.total)}. La prórroga no arrastra los créditos de actuaciones que terminaban en ${origen.year}, sobre todo de los fondos europeos de recuperación (artículo 38 de la Ley General Presupuestaria).` : ''),
    fuente: fuente(P.fuente, P.fuente_url), enlace,
    // La página en otras lenguas es la del último año con ley aprobada, como /presupuestos/.
    ...(ano === Math.max(...I.years.filter((y) => y.status === 'aprobado').map((y) => y.year)) ? enLenguas(args.idioma, presupuestosHref) : {}),
    como_citar: `Presupuestos Generales del Estado de ${P.ano}. Fuente: ${P.fuente}, ${VIA} (${enlace}).`,
  };
  const nodo = (x) => sinVacios({ codigo: x[0], nombre: x[1], importe: x[2], importe_texto: eur(x[2]), parte_del_total_pct: parte(x[2]) });
  if (args.partida) {
    const ws = terminos(args.partida);
    const cod = String(args.partida).trim().toUpperCase();
    const hallados = [];
    const andar = (lista, camino, clase) => {
      for (const x of lista) {
        const en = norm(x[1]);
        if (x[0] === cod || (ws.length && ws.every((w) => en.startsWith(w) || en.includes(` ${w}`)))) hallados.push({ x, camino, clase: clase[0] });
        if (x[3]?.length) andar(x[3], [...camino, x[1]], clase.slice(1).length ? clase.slice(1) : clase);
      }
    };
    andar(P.politicas, [], ['área de gasto', 'política de gasto', 'programa']);
    andar(P.ministerios, [], ['ministerio o sección', 'programa']);
    if (!hallados.length) throw new Aviso(`Ninguna partida de ${ano} coincide con «${args.partida}».`, { politicas_de_gasto: P.politicas.flatMap((a) => a[3].map((p) => p[1])), como_seguir: 'Busca por el nombre de una política («pensiones», «defensa», «sanidad»), de un ministerio o por el código de un programa.' });
    hallados.sort((a, b) => b.x[2] - a.x[2]);
    const max = args.limite ?? 8;
    return {
      ...cab, buscado: args.partida, encontradas: hallados.length,
      partidas: hallados.slice(0, max).map(({ x, camino, clase }) => ({
        ...nodo(x), que_es: clase, ...(camino.length ? { dentro_de: camino.join(' › ') } : {}),
        ...(x[3]?.length ? { desglose: x[3].slice().sort((a, b) => b[2] - a[2]).slice(0, 15).map(nodo), ...(x[3].length > 15 ? { nota: `Se muestran las 15 mayores de ${x[3].length}.` } : {}) } : {}),
      })),
      nota: 'Un mismo programa puede salir dos veces: dentro de su política de gasto y dentro del ministerio que lo gestiona.',
      ...pie,
    };
  }
  if (args.ver === 'ministerios') {
    return { ...cab, por_ministerios_y_secciones: P.ministerios.slice().sort((a, b) => b[2] - a[2]).map(nodo), como_seguir: 'Pasa `partida` con el nombre de un ministerio para ver sus programas.', ...pie };
  }
  return {
    ...cab,
    por_politicas_de_gasto: P.politicas.map((a) => ({ ...nodo(a), politicas: a[3].slice().sort((x, y) => y[2] - x[2]).map(nodo) })),
    como_seguir: 'Pasa `partida` («pensiones», «defensa», «vivienda») para ver una política con sus programas; `ver: "ministerios"`, el reparto por ministerios; `ano`, otro ejercicio.',
    ...pie,
  };
}

// --- La lista ---------------------------------------------------------------------------------------------------

// --- Simulador de escaños (/gobierno/elecciones/simulador/) ------------------------------------------------------

/** «PP=35», «PSOE: 27,5 %» o «Vox 12» → [texto de la candidatura, porcentaje]. */
function porcentajePedido(t) {
  const m = String(t).trim().match(/^(.+?)\s*[=:]?\s*(-?\d+(?:[.,]\d+)?)\s*%?$/);
  if (!m) throw new Aviso(`No se entiende «${t}». Cada elemento de \`porcentajes\` es una candidatura y su porcentaje de voto en España: "PP=35".`);
  return [m[1].replace(/[=:]\s*$/, '').trim(), Number(m[2].replace(',', '.'))];
}

async function simularEscanos(ctx, args) {
  const E = await leer(ctx, '/mcp-datos/elecciones.json', 'los resultados electorales');
  const e = E.elecciones.find((x) => ESCANOS[x.fecha] && x.territorios.includes('prov'));
  if (!e) throw new Aviso('Todavía no hay resultados por provincia de las últimas elecciones generales para simular el reparto.');
  const T = await leer(ctx, `/mcp-datos/elecciones/${e.fecha}.json`, 'los resultados por provincia');
  const P = await leer(ctx, '/mcp-datos/territorios/prov.json', 'las provincias');
  const anexo = ESCANOS[e.fecha];
  const cand = T.candidaturas;
  const sin = cand.map((c) => c === 'Otros');
  const enlace = `${SITE}/gobierno/elecciones/simulador/`;
  const nombreProv = (c) => P.regions?.[c]?.n ?? c;
  const buscar = (t) => {
    const q = norm(t);
    const k = cand.findIndex((c, i) => !sin[i] && (norm(c) === q || norm(T.nombres[i] ?? '') === q));
    return k >= 0 ? k : cand.findIndex((c, i) => !sin[i] && (norm(c).startsWith(q) || norm(T.nombres[i] ?? '').includes(q)));
  };

  const base = simular(T.prov, anexo.reparto, sin, []);
  const pedidos = [];
  const lista = [];
  for (const t of args.porcentajes ?? []) {
    const [quien, v] = porcentajePedido(t);
    const k = buscar(quien);
    if (k < 0 || !base.reglas.includes(k)) {
      throw new Aviso(`${k < 0 ? `No hay ninguna candidatura «${quien}»` : `${cand[k]} no llegó al 1 % del voto de España ni tuvo escaño, y no se puede mover`} en las elecciones del ${fechaLarga(e.fecha)}.`, { candidaturas_que_se_pueden_mover: base.reglas.map((i) => `${cand[i]} (${pct(base.base[i], 2)})`) });
    }
    if (!(v >= 0 && v <= 100)) throw new Aviso(`El porcentaje de ${cand[k]} tiene que estar entre 0 y 100.`);
    pedidos[k] = v; lista.push(k);
  }
  const tope = base.reglas.reduce((s, i) => s + base.base[i], 0);
  const pedido = lista.reduce((s, k) => s + pedidos[k], 0);
  if (pedido > tope + 1e-9) {
    throw new Aviso(`Los porcentajes pedidos suman ${pct(pedido, 1)} y las candidaturas que se pueden mover suman ${pct(tope, 1)} del voto válido (el resto es voto en blanco y candidaturas pequeñas, que no cambian).`);
  }
  const S = lista.length ? simular(T.prov, anexo.reparto, sin, pedidos) : base;
  const simulado = lista.length > 0;
  const signo = (d) => (d === 0 ? '=' : `${d > 0 ? '+' : '−'}${Math.abs(d)}`);
  const orden = cand.map((_, i) => i).filter((i) => !sin[i] && (S.total[i] > 0 || S.real.total[i] > 0 || lista.includes(i))).sort((a, b) => S.total[b] - S.total[a] || S.pct[b] - S.pct[a]);
  const primera = orden[0];
  const filoDe = (p) => (p.filo ? sinVacios({
    ultimo_escano: cand[p.filo.gana],
    se_quedo_cerca: p.filo.pierde >= 0 ? cand[p.filo.pierde] : null,
    votos_que_le_faltaron: p.filo.pierde >= 0 ? p.filo.faltan : null,
    ...(p.filo.pierde < 0 ? { nota: 'Ninguna otra candidatura pasa del 3 % de los votos válidos.' } : {}),
  }) : {});
  const cuando = simulado ? 'con los votos de la simulación' : `con los votos del ${fechaLarga(e.fecha)}`;

  let suma;
  if (args.suman?.length) {
    const ks = [...new Set(args.suman.map((t) => { const k = buscar(t); if (k < 0) throw new Aviso(`No hay ninguna candidatura «${t}» en las elecciones del ${fechaLarga(e.fecha)}.`); return k; }))];
    const total = ks.reduce((s, k) => s + S.total[k], 0);
    suma = {
      candidaturas: ks.map((k) => `${cand[k]} (${S.total[k]})`), escanos: total, llega_a_la_mayoria_absoluta: total >= MAYORIA,
      texto: `${ks.map((k) => cand[k]).join(' + ')} suman ${total} escaños ${cuando}: ${total >= MAYORIA ? `mayoría absoluta${total > MAYORIA ? `, con ${total - MAYORIA} de margen` : ' justa'}` : `${MAYORIA - total === 1 ? 'falta 1' : `faltan ${MAYORIA - total}`} para la mayoría absoluta (${MAYORIA})`}.`,
    };
  }

  let provincia;
  if (args.provincia) {
    const q = norm(args.provincia);
    const codigos = T.prov.map((r) => r[0]);
    const c = codigos.find((x) => x === args.provincia.trim()) ?? codigos.find((x) => norm(nombreProv(x)) === q) ?? codigos.find((x) => norm(nombreProv(x)).includes(q));
    if (!c) throw new Aviso(`No se encontró la circunscripción «${args.provincia}». Son las 50 provincias, Ceuta y Melilla.`);
    const k = T.prov.findIndex((r) => r[0] === c);
    const f = S.votos[k]; const p = S.provincias[k]; const r = S.real.provincias[k];
    provincia = {
      provincia: nombreProv(c), codigo_ine: c, escanos_en_juego: p.escanos, votos_validos: f[3], votos_en_blanco: f[3] - f[4].reduce((s, v) => s + v, 0),
      minimo_para_entrar_en_el_reparto: `${n(Math.ceil(f[3] * 0.03))} votos (el 3 % de los válidos)`,
      candidaturas: cand.map((_, i) => i).filter((i) => !sin[i] && f[4][i] > 0).sort((a, b) => f[4][b] - f[4][a]).slice(0, 12)
        .map((i) => sinVacios({ candidatura: cand[i], votos: f[4][i], voto_pct: Math.round((f[4][i] / f[3]) * 10000) / 100, escanos: p.porPartido[i], ...(simulado ? { escanos_reales: r.porPartido[i], cambio: signo(p.porPartido[i] - r.porPartido[i]) } : {}) })),
      ...filoDe(p),
      enlace: P.regions?.[c]?.h ? `${abs(P.regions[c].h)}#elecciones` : undefined,
    };
  }

  const filo = S.provincias.filter((p) => p.filo && p.filo.pierde >= 0).sort((a, b) => a.filo.faltan - b.filo.faltan);
  const cambios = orden.filter((i) => S.total[i] !== S.real.total[i]);
  return sinVacios({
    que_es: simulado ? 'Simulación: no es un resultado real ni una predicción. Es el reparto que saldría con la ley D\'Hondt si cada candidatura tuviera en España el porcentaje indicado, repartiendo el cambio en la misma proporción en todas las provincias.' : 'Reparto real, rehecho provincia a provincia con la ley D\'Hondt a partir de los votos. Pasa `porcentajes` para simular otro resultado.',
    elecciones_de_partida: sinVacios({ fecha: e.fecha, fecha_texto: fechaLarga(e.fecha), escrutinio: e.estado }),
    ...(e.estado === 'provisional' ? { aviso: 'Los votos de partida son los del escrutinio provisional de la noche electoral, sin el voto de los residentes en el extranjero.' } : {}),
    ...(simulado ? { porcentajes_pedidos: lista.map((k) => `${cand[k]}: ${pct(pedidos[k], 1)} (tuvo el ${pct(S.base[k], 2)})`) } : {}),
    texto: simulado
      ? `Con ${lista.map((k) => `${cand[k]} en el ${pct(pedidos[k], 1)}`).join(' y ')} (simulación a partir del resultado del ${fechaLarga(e.fecha)}${e.estado === 'provisional' ? ', provisional' : ''}): ${cambios.length ? cambios.map((i) => `${cand[i]} ${S.total[i]} (${signo(S.total[i] - S.real.total[i])})`).join(', ') : 'el reparto de escaños no cambiaría'}. ${cand[primera]} tendría ${S.total[primera]} escaños${S.total[primera] >= MAYORIA ? ', mayoría absoluta' : `, a ${MAYORIA - S.total[primera]} de la mayoría absoluta`}.`
      : `Escaños del ${fechaLarga(e.fecha)}${e.estado === 'provisional' ? ' (provisional)' : ''}: ${orden.slice(0, 6).map((i) => `${cand[i]} ${S.total[i]}`).join(', ')}.`,
    escanos_en_juego: 350, mayoria_absoluta: MAYORIA,
    escanos: orden.map((i) => sinVacios({ candidatura: cand[i], nombre: T.nombres[i], voto_pct: Math.round(S.pct[i] * 100) / 100, escanos: S.total[i], ...(simulado ? { voto_pct_real: Math.round(S.base[i] * 100) / 100, escanos_reales: S.real.total[i], cambio: signo(S.total[i] - S.real.total[i]) } : {}) })),
    suma,
    provincia,
    escanos_en_el_filo: {
      que_es: `El último escaño de cada circunscripción ${cuando} y los votos más que habría necesitado la candidatura que se quedó más cerca de quitárselo, con los votos de las demás igual. De menos a más votos.`,
      por_menos_de_1000_votos: filo.filter((p) => p.filo.faltan < 1000).length,
      circunscripciones: filo.slice(0, args.limite ?? 10).map((p) => ({ provincia: nombreProv(p.codigo), escanos_en_juego: p.escanos, ...filoDe(p) })),
    },
    candidaturas_que_se_pueden_mover: simulado ? undefined : base.reglas.map((i) => `${cand[i]} (${pct(base.base[i], 2)})`),
    como_se_calcula: 'En cada una de las 52 circunscripciones solo cuentan las candidaturas con al menos el 3 % de los votos válidos; los votos de cada una se dividen entre 1, 2, 3… y los escaños van a los cocientes más altos (artículo 163 de la Ley Orgánica 5/1985). Al fijar el porcentaje de unas candidaturas, las demás que tienen escaño o más del 1 % se ajustan en proporción para que la suma no cambie; el voto en blanco y las candidaturas pequeñas no cambian.',
    como_seguir: 'Con `provincia`, el reparto de una circunscripción. Con `suman`, si varias candidaturas llegan juntas a la mayoría absoluta. Los resultados reales, con `resultados_elecciones`.',
    fuente: fuente(T.fuente, T.fuente_url),
    diputados_por_circunscripcion: fuente(anexo.norma, anexo.url),
    enlace, ...enLenguas(args.idioma, simuladorHref),
    como_citar: `${simulado ? 'Simulación del reparto de escaños' : 'Reparto de escaños'} a partir de los votos de las elecciones generales del ${fechaLarga(e.fecha)} (${T.fuente}), ${VIA} (${enlace}).`,
  });
}

export const POLITICA = [
  {
    nombre: 'gobierno',
    titulo: 'Gobierno de España y gobiernos autonómicos',
    descripcion: 'Quién gobierna: el presidente, los vicepresidentes y los ministros del Gobierno de España con su cartera, su partido y desde cuándo están (según La Moncloa), si el Gobierno está en funciones, los ministerios sin titular y los cambios de Gobierno. Con `ver: "historico"`, todos los gobiernos desde 1977; con `ver: "comunidades"`, el presidente y la fórmula de gobierno de cada comunidad autónoma; con `ver: "sueldos"`, lo que cobran el presidente, los ministros, los altos cargos, los diputados (Hacienda y Congreso) y los presidentes autonómicos (la norma de cada comunidad) frente al salario medio. Úsalo para «¿quién es el ministro de Sanidad?», «¿quién preside Aragón?», «¿cuántos gobiernos tuvo González?», «¿cuánto cobra el presidente del Gobierno?» o «¿qué presidente autonómico cobra más?».',
    entrada: z.object({
      ver: z.enum(['actual', 'historico', 'comunidades', 'sueldos']).optional().describe('`actual` (por defecto): el Gobierno de hoy. `historico`: los gobiernos desde 1977. `comunidades`: los gobiernos autonómicos. `sueldos`: lo que cobran el presidente, los ministros, los altos cargos, los diputados, los presidentes autonómicos y los alcaldes.'),
      consulta: texto(80).optional().describe('Para filtrar: un ministerio o una persona («sanidad», «Robles») en `actual`; una comunidad, un presidente o un partido en `comunidades`.'),
      idioma: IDIOMA_CONVERSACION,
    }),
    hacer: gobierno,
  },
  {
    nombre: 'seguimiento_del_gobierno',
    titulo: 'Nueva legislatura y seguimiento del Gobierno',
    descripcion: 'El seguimiento del Gobierno de la nueva legislatura: los pasos hasta tenerlo (resultados, constitución de las Cortes, consultas, investidura, toma de posesión) con su fecha y su fuente, cuántos días lleva en funciones frente a otras legislaturas, el marcador de doce datos (paro, afiliación, inflación, PIB, deuda, déficit, salario mínimo, pensiones, alquiler, vivienda, euríbor) desde la toma de posesión, sus leyes y decretos-ley, y con `ver: "ministerios"` los datos del área de cada ministerio. `ver: "diario"` da lo que ha pasado cada día. Úsalo para «¿cuándo habrá Gobierno?», «¿cuántos días lleva en funciones?», «¿cómo ha cambiado el paro desde que gobierna?» o «¿qué datos tiene el Ministerio de Sanidad?».',
    entrada: z.object({
      ver: z.enum(['resumen', 'ministerios', 'diario']).optional().describe('`resumen` (por defecto): pasos, días y marcador. `ministerios`: cada ministerio con su titular y sus datos. `diario`: lo que ha pasado cada día, del más reciente al más antiguo.'),
      consulta: texto(80).optional().describe('Con `ver: "ministerios"`: un ministerio o su titular («sanidad», «vivienda», «Robles»).'),
      desde: fecha.describe('Con `ver: "diario"`: desde qué fecha (2026-12 o 2026-12-15).'),
      limite: limite(60, 20),
      idioma: IDIOMA_CONVERSACION,
    }),
    hacer: seguimientoGobierno,
  },
  {
    nombre: 'congreso_de_los_diputados',
    titulo: 'Congreso: escaños y grupos',
    descripcion: 'El reparto de escaños del Congreso de los Diputados (la legislatura actual y la anterior), qué partidos están en el Gobierno o lo apoyaron, y el resumen de las votaciones del Pleno: cuánto vota cada grupo a favor o en contra, su asistencia y con qué frecuencia coinciden dos grupos. Úsalo para «¿cuántos diputados tiene cada partido?» o «¿cuánto coinciden PP y Vox al votar?».',
    entrada: z.object({}),
    hacer: congreso,
  },
  {
    nombre: 'buscar_votaciones',
    titulo: 'Votaciones del Pleno del Congreso',
    descripcion: 'Busca entre las votaciones del Pleno del Congreso y dice qué votó cada grupo parlamentario (sí, no o abstención), el resultado y el recuento, con el enlace al Diario de Sesiones. Se puede buscar por texto, fechas, tipo de votación, resultado o por el voto de un grupo. Úsalo para «¿qué votó cada partido en el decreto de vivienda?» o «votaciones que el PSOE perdió en 2025».',
    entrada: z.object({
      consulta: texto().optional().describe('Palabras del asunto votado: «vivienda», «amnistía», «presupuestos», «27/2026».'),
      desde: fecha.describe('Desde qué fecha: un año (2025), un mes (2025-03) o un día (2025-03-15).'),
      hasta: fecha.describe('Hasta qué fecha, con el mismo formato.'),
      tipo: texto(80).optional().describe('Tipo de votación, por alguna palabra de su nombre: «decretos-leyes», «proposición no de ley», «mociones», «totalidad», «dictamen».'),
      resultado: z.enum(['aprobada', 'rechazada']).optional().describe('Solo las aprobadas o solo las rechazadas.'),
      grupo: texto(40).optional().describe('Un grupo parlamentario, por sigla o nombre (PP, PSOE, VOX, SUMAR, ERC, JUNTS, BILDU, PNV, MIXTO), para filtrar por su voto con `voto`.'),
      voto: z.enum(['si', 'no', 'abstencion']).optional().describe('Con `grupo`: solo las votaciones en las que ese grupo votó así.'),
      ajustadas: z.boolean().optional().describe('Solo las que se decidieron por cinco votos o menos.'),
      limite: limite(50, 15),
      idioma: IDIOMA_CONVERSACION,
    }),
    hacer: buscarVotaciones,
  },
  {
    nombre: 'parlamento_europeo',
    titulo: 'Parlamento Europeo: eurodiputados españoles y votaciones',
    descripcion: 'Los 61 eurodiputados elegidos en España en el Parlamento Europeo (partido, grupo del Parlamento y en qué parte de las votaciones votó cada uno) y lo que votó cada partido español en las votaciones finales del Pleno desde julio de 2024 (sí, no, abstención o dividido), con el resultado, el recuento de todo el Parlamento y el enlace a las votaciones nominales oficiales. Sin argumentos, el resumen por partido: escaños, cómo vota y con quién coincide. Con `consulta`, fechas o `ver: "votaciones"`, busca votaciones. Úsalo para «¿qué votó el PP en el Parlamento Europeo sobre Ucrania?», «¿quiénes son los eurodiputados de Vox?» o «¿cuánto coinciden PSOE y PP en Europa?». `en_ingles` y `otras_lenguas` enlazan la misma página en inglés, catalán, gallego y euskera.',
    entrada: z.object({
      ver: z.enum(['resumen', 'votaciones']).optional().describe('`resumen` (por defecto): partidos y eurodiputados; `votaciones`: la lista de votaciones, de la más reciente a la más antigua.'),
      consulta: texto().optional().describe('Palabras del asunto votado, como las escribe el Parlamento: «Ucrania», «migración», «presupuesto», «Mercosur».'),
      desde: fecha.describe('Desde qué fecha: un año (2025), un mes (2025-03) o un día (2025-03-15).'),
      hasta: fecha.describe('Hasta qué fecha, con el mismo formato.'),
      partido: texto(40).optional().describe('Un partido español, por sigla o nombre (PP, PSOE, VOX, SALF, Sumar, Podemos, ERC, Junts, PNV…): filtra los eurodiputados y, con `voto`, las votaciones.'),
      voto: z.enum(['si', 'no', 'abstencion']).optional().describe('Con `partido`: solo las votaciones en las que ese partido votó así.'),
      resultado: z.enum(['aprobada', 'rechazada']).optional().describe('Solo las aprobadas o solo las rechazadas.'),
      limite: limite(50, 15),
      idioma: IDIOMA_CONVERSACION,
    }),
    hacer: parlamentoEuropeo,
  },
  {
    nombre: 'resultados_elecciones',
    titulo: 'Resultados de las elecciones',
    descripcion: 'Resultados de las elecciones generales al Congreso desde 1977: votos, porcentaje, escaños y participación. Con `lugar`, el resultado en una comunidad autónoma o provincia (desde 1986) o en un municipio (2019, 2023 y 2026), con el de España al lado y el cambio desde la elección anterior. Las de 2026 son el escrutinio provisional de Interior hasta que haya definitivo. Sin `fecha`, las más recientes. Con `convocatoria`, también las últimas autonómicas de cada comunidad (`lugar`: la comunidad), las europeas desde 1987 y las municipales desde 1979 (suma de España). Úsalo para «¿quién ganó en 2011?», «resultados en Cádiz», «¿qué se votó en Getafe en 2023?», «resultado de las últimas elecciones andaluzas» o «europeas de 2019».',
    entrada: z.object({
      convocatoria: z.enum(['generales', 'autonomicas', 'europeas', 'municipales']).optional().describe('Qué elecciones: `generales` (por defecto), `autonomicas` (las últimas de cada comunidad; con `lugar`, las de esa comunidad), `europeas` o `municipales` (el conjunto de España; `fecha` elige el año y `todas` las lista).'),
      fecha: fecha.describe('El año de las elecciones (2023) o su fecha (2019-11-10; en 2019 hubo dos). Sin ella, las más recientes.'),
      lugar: texto(120).optional().describe('Una comunidad autónoma, una provincia o un municipio (nombre o código INE). Sin él, el resultado nacional con escaños.'),
      tipo: z.enum(['municipio', 'provincia', 'comunidad']).optional().describe('Para elegir cuando el nombre vale para varios (Málaga es municipio y provincia).'),
      todas: z.boolean().optional().describe('`true` para la lista de todas las elecciones generales desde 1977 (o de las europeas o municipales, con `convocatoria`) con su ganador y su participación.'),
      limite: limite(40, 20),
      idioma: IDIOMA_CONVERSACION,
    }),
    hacer: resultadosElecciones,
  },
  {
    nombre: 'simular_escanos',
    titulo: 'Simulador de escaños',
    descripcion: 'El simulador de escaños de la web: cuántos diputados tendría cada candidatura si su porcentaje de voto en España fuera otro, repartiendo cada provincia con la ley D\'Hondt y el mínimo del 3 %, a partir de los votos de las últimas elecciones generales. Sin `porcentajes` rehace el reparto real. Da también los «escaños en el filo»: el último escaño de cada provincia y los votos que le faltaron a la siguiente candidatura. Es una simulación, no una predicción: dilo al contarlo. Úsalo para «¿cuántos escaños tendría el PP con el 36 %?», «¿sumarían PP y Vox si Vox baja al 12 %?», «¿en qué provincias se decidió el último escaño por menos votos?» o «¿cómo se repartieron los escaños de Valencia?».',
    entrada: z.object({
      porcentajes: z.array(z.string().trim().min(3).max(60)).max(12).optional().describe('El porcentaje de voto en España de las candidaturas que quieras cambiar, una por elemento: ["PP=36", "PSOE=26.5"]. Las demás se ajustan en proporción. Sin él, el reparto real.'),
      suman: z.array(texto(40)).max(10).optional().describe('Candidaturas cuya suma de escaños quieres comparar con la mayoría absoluta: ["PP", "Vox"].'),
      provincia: texto(60).optional().describe('Una circunscripción (provincia, Ceuta o Melilla; nombre o código INE de dos cifras) para ver su reparto, candidatura a candidatura.'),
      limite: limite(52, 10),
      idioma: IDIOMA_CONVERSACION,
    }),
    hacer: simularEscanos,
  },
  {
    nombre: 'encuestas_electorales',
    titulo: 'Encuestas electorales',
    descripcion: 'Las encuestas de intención de voto para las elecciones generales: las últimas publicadas con su estimación de voto y escaños, la media de encuestas, las de una empresa concreta y, tras unas elecciones, qué empresa se acercó más al resultado. También la valoración de líderes según las encuestas privadas. Úsalo para «¿qué dicen las encuestas?», «últimas encuestas de 40dB» o «¿qué encuestadora acertó más en 2023?».',
    entrada: z.object({
      ver: z.enum(['ultimas', 'media', 'acierto', 'empresas', 'lideres']).optional().describe('`ultimas` (por defecto): las encuestas más recientes y la media. `media`: la media en el tiempo. `acierto`: cada empresa frente al resultado. `empresas`: la lista de empresas. `lideres`: valoración de líderes y presidente preferido.'),
      empresa: texto(80).optional().describe('Solo las encuestas de una empresa o de un medio: «GAD3», «40dB», «Sigma Dos», «El País».'),
      ciclo: z.coerce.string().trim().max(6).optional().describe('El año de las elecciones a las que se refieren las encuestas: 2023 o 2026. Por defecto, el último.'),
      desde: fecha.describe('Encuestas con trabajo de campo desde esa fecha (2026, 2026-10 o 2026-10-15).'),
      hasta: fecha.describe('Hasta esa fecha.'),
      hipotesis: z.boolean().optional().describe('Incluir también las hipótesis alternativas de una misma encuesta (por defecto, solo la principal).'),
      limite: limite(40, 8),
      idioma: IDIOMA_CONVERSACION,
    }),
    hacer: encuestas,
  },
  {
    nombre: 'barometro_cis',
    titulo: 'Barómetros del CIS',
    descripcion: 'Principales problemas de España, valoración de la economía, estimación de voto, notas y confianza en líderes y ministros según los barómetros incorporados del Centro de Investigaciones Sociológicas. Por defecto devuelve la última ficha disponible. Con `problema` devuelve la evolución según los estudios con dato, y con `ver: "historico"` la selección de 1996 a 2019. Úsalo para «¿cuál es el principal problema según el CIS?» o «¿cómo ha evolucionado la preocupación por la vivienda?».',
    entrada: z.object({
      ver: z.enum(['resumen', 'completo', 'lista', 'problemas_en_el_tiempo', 'historico']).optional().describe('`resumen` (por defecto), `completo` (detalle), `lista` (colección principal), `problemas_en_el_tiempo` (máximo y último valor de los barómetros incorporados con dato) o `historico` (selección de 1996 a 2019).'),
      problema: texto(80).optional().describe('Un problema para ver su evolución: «vivienda», «paro», «inmigración», «corrupción».'),
      estudio: z.coerce.string().trim().max(10).optional().describe('Número de estudio del CIS (por ejemplo 3587) para ver ese barómetro.'),
      fecha: z.string().trim().max(10).optional().describe('Año y mes del barómetro (2025-06) en vez del número de estudio.'),
      idioma: IDIOMA_CONVERSACION,
    }),
    hacer: barometroCis,
  },
  {
    nombre: 'buscar_leyes',
    titulo: 'Buscar leyes',
    descripcion: 'Busca entre las leyes estatales del BOE (leyes, leyes orgánicas, reales decretos-leyes y reales decretos legislativos, más la Constitución, el Código Civil, el Código de Comercio, la Ley de Enjuiciamiento Criminal y la Ley Hipotecaria) por palabras del título, materia, tipo, año, Gobierno que la aprobó o estado (vigente o derogada). Sin argumentos, da cuántas normas con rango de ley aprobó cada Gobierno y cada año, y las últimas aprobadas. Úsalo para «leyes de vivienda», «decretos-leyes de 2025» o «¿cuántas leyes aprobó cada Gobierno?».',
    entrada: z.object({
      consulta: texto().optional().describe('Palabras del título o de la materia: «vivienda», «protección de datos», «amnistía»; o el número: «12/2023».'),
      materia: texto(80).optional().describe('Una materia del BOE: «Arrendamientos urbanos», «Impuestos», «Seguridad Social».'),
      tipo: z.enum(['ley', 'ley-organica', 'real-decreto-ley', 'real-decreto-legislativo', 'constitucion', 'real-decreto', 'decreto']).optional().describe('El rango de la norma. «constitucion», «real-decreto» y «decreto» solo traen la Constitución y los códigos clásicos (Civil, de Comercio, Enjuiciamiento Criminal, Ley Hipotecaria).'),
      ano: z.coerce.number().int().min(1850).max(2100).optional().describe('Año de la norma.'),
      desde: fecha.describe('Desde qué fecha (2020, 2020-06 o 2020-06-15), en vez de `ano`.'),
      hasta: fecha.describe('Hasta qué fecha.'),
      gobierno: texto(60).optional().describe('El Gobierno que la aprobó: un presidente («Rajoy», «Sánchez») o un Gobierno concreto («sanchez-2», «aznar-1»).'),
      estado: z.enum(['vigente', 'derogada', 'anulada', 'vigencia-agotada']).optional().describe('Solo las que están en ese estado.'),
      limite: limite(50, 15),
      idioma: IDIOMA_CONVERSACION,
    }),
    hacer: buscarLeyes,
  },
  {
    nombre: 'consultar_ley',
    titulo: 'Ficha de una ley',
    descripcion: 'La ficha de una ley estatal: título, rango, fechas de aprobación y de entrada en vigor, si sigue vigente, con qué Gobierno se aprobó, qué leyes deroga o modifica, sus materias, el enlace al texto oficial del BOE y, cuando la web la tiene, una explicación en llano de qué cambia y a quién afecta (normal por defecto; con `estilo: "coloquial"`, la versión para quien no sabe nada de leyes). Úsalo después de `buscar_leyes` o directamente con «Ley 12/2023» o un identificador del BOE.',
    entrada: z.object({
      ley: texto(240).describe('El identificador del BOE («BOE-A-2023-12203»), el rango y el número («Ley Orgánica 3/2018», «Real Decreto-ley 44/2026») o palabras del título.'),
      estilo: z.enum(['normal', 'coloquial']).optional().describe('La versión de la explicación en llano: «normal» (por defecto, clara y neutra) o «coloquial» (como se le contaría a un amigo, sin palabras legales). Pide «coloquial» solo si el usuario quiere que se lo expliquen de forma muy sencilla o coloquial.'),
    }),
    hacer: consultarLey,
  },
  {
    nombre: 'iniciativas_legislativas',
    titulo: 'Leyes en tramitación en el Congreso',
    descripcion: 'Los proyectos de ley del Gobierno y las proposiciones de ley de los grupos en el Congreso: quién los presentó, cuándo, en qué estado están (aprobada, rechazada, retirada, caducada...) y su último trámite. Sin argumentos, el resumen de la legislatura. Úsalo para «¿qué leyes presentó Sumar?» o «¿qué pasó con la ley de vivienda turística?». `en_ingles` y `otras_lenguas` enlazan la misma página en inglés, catalán, gallego y euskera.',
    entrada: z.object({
      consulta: texto().optional().describe('Palabras del título: «vivienda», «familias», «función pública».'),
      autor: texto(80).optional().describe('Quién la presentó: «Gobierno», «Popular», «Socialista», «Sumar», «Vox», «Junts»...'),
      tipo: z.enum(['proyecto', 'proposicion']).optional().describe('`proyecto`: proyectos de ley del Gobierno. `proposicion`: proposiciones de ley de los grupos, el Senado o las comunidades.'),
      estado: z.enum(['aprobada', 'rechazada', 'retirada', 'decaida', 'inadmitida', 'subsumida', 'cerrada', 'caducada']).optional().describe('Solo las que acabaron así.'),
      desde: fecha.describe('Presentadas desde esa fecha (2025, 2025-03).'),
      hasta: fecha.describe('Presentadas hasta esa fecha.'),
      limite: limite(50, 12),
      idioma: IDIOMA_CONVERSACION,
    }),
    hacer: iniciativas,
  },
  {
    nombre: 'presupuestos_del_estado',
    titulo: 'Presupuestos Generales del Estado',
    descripcion: 'Los Presupuestos Generales del Estado partida a partida: el total, si están aprobados o prorrogados, el reparto por políticas de gasto (pensiones, deuda, defensa, sanidad, educación...) y por ministerios, y los programas de cada una. Con `partida`, busca una política, un ministerio o un programa y da su importe y su desglose. Úsalo para «¿cuánto se gasta en pensiones?», «presupuesto de Defensa» o «¿están prorrogados los Presupuestos?».',
    entrada: z.object({
      ano: z.coerce.number().int().min(2000).max(2100).optional().describe('Ejercicio. Por defecto, el más reciente.'),
      ver: z.enum(['politicas', 'ministerios']).optional().describe('`politicas` (por defecto): por políticas de gasto. `ministerios`: por ministerios y secciones.'),
      partida: texto(120).optional().describe('Nombre de una política, un ministerio o un programa («pensiones», «defensa», «vivienda»), o el código de un programa («941M»).'),
      limite: limite(20, 8),
      idioma: IDIOMA_CONVERSACION,
    }),
    hacer: presupuestos,
  },
];
