// Las piezas comunes de todos los correos de la web (boletín, avisos de datos y confirmaciones), con el diseño
// «Institucional» de la web: papel blanco, tinta, titulares con serifa, cifras en palo seco y el amarillo solo en el
// filete que va encima de la cifra protagonista, bajo la barra de la cabecera y sobre el pie.
// Lo usan el Worker (boletin.js, alertas.js, lo-tuyo.js) y la web al generar el boletín (src/lib/boletin.ts).
//
// Reglas de un correo que se ve bien en cualquier programa: tablas para colocar, estilos escritos en cada etiqueta,
// sin imágenes propias, SVG, degradados ni flex, y sin fuentes descargadas (cada programa usa la primera de la lista
// que tenga). Las clases `d-…` solo sirven para el modo oscuro de los programas que lo respetan (Apple Mail, Outlook
// para Mac y iOS); los demás las ignoran y enseñan el correo en claro.
//
// Reglas de la línea (como en la web): una cifra protagonista por correo, con el filete amarillo encima y el periodo
// al lado; el amarillo no subraya frases ni pinta bloques; el periodo va en negrita, y sobre amarillo («Dato de 2024»)
// si acabó hace más de un año; verde y rojo solo con la palabra del cambio; esquinas rectas.

export const MAIL = { ink: '#111111', paper: '#ffffff', yellow: '#ffd400', muted: '#55534d', rule: '#d9d6cd', soft: '#f5f4f0', good: '#0a6638', bad: '#a32018' };
/** Texto y cifras: IBM Plex Sans si está instalada; si no, la de palo seco del sistema. */
export const F = "font-family:'IBM Plex Sans','Helvetica Neue',Helvetica,Arial,sans-serif";
/** Titulares: Source Serif 4 si está instalada; si no, Georgia, que tienen todos los programas. */
export const SERIF = "font-family:'Source Serif 4',Georgia,'Times New Roman',serif";
export const MONO = "font-family:'IBM Plex Mono',Menlo,Consolas,'Courier New',monospace";
const TONE = { good: MAIL.good, bad: MAIL.bad, neutral: MAIL.muted };
const TONE_CLASS = { good: 'd-good', bad: 'd-bad', neutral: 'd-mut' };

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * En oscuro, como la web: fondo casi negro, texto claro, la cifra en tinta clara y el amarillo igual. Las dos llaves
 * del final van separadas: Brevo lee «}}» como el cierre de una de sus variables.
 */
export const MAIL_DARK = `<meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark">
<style>:root{color-scheme:light dark}
@media (prefers-color-scheme:dark){.d-bg{background:#0e0e0e!important}.d-paper{background:#161615!important}.d-soft{background:#21201e!important}.d-ink{color:#f2f1ec!important}.d-mut{color:#b0ada5!important}.d-rule{border-color:#3a3936!important}.d-bar{border-color:#f2f1ec!important}.d-good{color:#55d68b!important}.d-bad{color:#ff7777!important}.d-num{color:#f2f1ec!important}.d-btn{background:#ffd400!important;color:#111111!important}.d-logo{background:#ffd400!important;color:#111111!important} }</style>`;

/** La eñe del logotipo, sin imagen: un cuadrado con la letra. Los programas de correo no pintan SVG. */
export const mailLogo = (px = 34, sobreTinta = false) => `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td${sobreTinta ? '' : ' class="d-logo"'} width="${px}" height="${px}" align="center" valign="middle" bgcolor="${sobreTinta ? MAIL.yellow : MAIL.ink}" style="width:${px}px;height:${px}px;background:${sobreTinta ? MAIL.yellow : MAIL.ink};color:${sobreTinta ? MAIL.ink : MAIL.paper};${F};font-size:${Math.round(px * 0.72)}px;line-height:${px}px;font-weight:bold">ñ</td></tr></table>`;

/** Un periodo «acabó hace más de un año» si el último año que nombra es de hace dos o más (2024 en 2026). */
export function periodoAntiguo(t, hoy = new Date()) {
  const anos = String(t).match(/\b(19|20)\d{2}\b/g);
  return Boolean(anos) && Math.max(...anos.map(Number)) <= hoy.getUTCFullYear() - 2;
}
/** El periodo del dato, siempre junto a la cifra: en negrita y, si es antiguo, sobre amarillo. */
export const chip = (t, antiguo = periodoAntiguo(t)) => antiguo
  ? `<span style="display:inline-block;padding:2px 7px;background:${MAIL.yellow};color:${MAIL.ink};${F};font-size:13px;line-height:1.5;font-weight:bold">${esc(t)}</span>`
  : `<span class="d-ink" style="${F};font-size:13px;line-height:1.5;font-weight:bold;color:${MAIL.ink}">${esc(t)}</span>`;
/** «Máximo desde 2008»: la etiqueta de récord. */
export const recordTag = (t) => `<span class="d-ink d-bar" style="display:inline-block;padding:2px 7px;border:1px solid ${MAIL.ink};${F};font-size:11px;line-height:1.5;font-weight:bold;letter-spacing:.04em;text-transform:uppercase;color:${MAIL.ink}">${esc(t)}</span>`;
/** El cambio en un año, en verde, rojo o gris. */
export const tone = (t, k, px = 13) => `<span class="${TONE_CLASS[k] ?? 'd-mut'}" style="${F};font-size:${px}px;line-height:1.5;font-weight:bold;color:${TONE[k] ?? TONE.neutral}">${esc(t)}</span>`;
/** El botón principal: tinta con letra blanca (amarillo en oscuro), esquinas rectas. */
export const boton = (href, t) => `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td class="d-btn" bgcolor="${MAIL.ink}" style="background:${MAIL.ink}"><a class="d-btn" href="${esc(href)}" style="display:inline-block;background:${MAIL.ink};color:${MAIL.paper};${F};font-size:15px;line-height:1.3;font-weight:bold;text-decoration:none;padding:13px 22px">${esc(t)}</a></td></tr></table>`;
export const enlace = (href, t, fuerte = false) => `<a class="${fuerte ? 'd-ink' : 'd-mut'}" href="${esc(href)}" style="color:${fuerte ? MAIL.ink : MAIL.muted}${fuerte ? ';font-weight:bold' : ''}">${t}</a>`;
/** Un párrafo de texto corrido. */
export const parrafo = (html, suave = false) => `<p class="${suave ? 'd-mut' : 'd-ink'}" style="margin:0 0 16px;${F};font-size:${suave ? 13 : 16}px;line-height:1.55;color:${suave ? MAIL.muted : MAIL.ink}">${html}</p>`;

/** Los rótulos: mayúsculas pequeñas y espaciadas, como en la web. */
export const kicker = (t) => `<div class="d-mut" style="${F};font-size:11.5px;line-height:1.4;font-weight:bold;letter-spacing:.09em;text-transform:uppercase;color:${MAIL.muted}">${esc(t)}</div>`;
/** El título del correo, con serifa. */
export const h1 = (t) => `<h1 class="d-ink" style="margin:0 0 14px;${SERIF};font-size:28px;line-height:1.15;font-weight:600;color:${MAIL.ink}">${esc(t)}</h1>`;
/** El título de un apartado, como fila de tabla: serifa y la raya de tinta de las tablas de la web. */
export const h2Fila = (t) => `<tr><td class="d-ink d-bar" style="padding:30px 0 8px;border-bottom:2px solid ${MAIL.ink};${SERIF};font-size:21px;line-height:1.25;font-weight:600;color:${MAIL.ink}">${esc(t)}</td></tr>`;

/** El filete amarillo que va encima de la cifra protagonista. */
export const filete = (ancho = 44) => `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td width="${ancho}" height="8" bgcolor="${MAIL.yellow}" style="width:${ancho}px;height:8px;background:${MAIL.yellow};font-size:0;line-height:0">&nbsp;</td></tr></table>`;
/**
 * La cifra con su periodo al lado (debajo si la cifra es larga y no cabría en un móvil). La protagonista lleva el
 * filete amarillo encima; las demás, no. El tamaño baja con lo larga que sea la cifra, para que no se salga.
 * @param {string} valor
 * @param {string | null | undefined} periodo
 * @param {{ protagonista?: boolean, px?: number }} [opciones]
 */
export function cifraGrande(valor, periodo, { protagonista = true, px = undefined } = {}) {
  const n = String(valor).length;
  const t = px ?? (n > 16 ? 30 : n > 12 ? 36 : n > 9 ? 42 : 50);
  // ¿Caben la cifra y el periodo en una línea de un móvil (335 px de ancho útil)? Se calcula con el ancho medio de
  // las letras: un poco más de media letra por carácter.
  const alLado = n * t * 0.6 + String(periodo ?? '').length * 13 * 0.62 + 12 <= 335;
  const per = periodo ? chip(periodo) : '';
  return `${protagonista ? `${filete(Math.round(t * 0.85))}\n` : ''}<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:${protagonista ? 14 : 0}px"><tr><td class="d-num" valign="bottom" style="padding:0 ${alLado && per ? 12 : 0}px 0 0;${F};font-size:${t}px;line-height:1.05;font-weight:bold;letter-spacing:-.01em;color:${MAIL.ink}"><span style="white-space:nowrap">${esc(valor)}</span></td>${alLado && per ? `<td valign="bottom" style="padding:0 0 ${Math.round(t / 16)}px">${per}</td>` : ''}</tr></table>${!alLado && per ? `<div style="margin-top:6px">${per}</div>` : ''}`;
}
/** Una cifra secundaria: tinta, sin filete. */
export const cifra = (valor, px = 26) => `<div class="d-num" style="${F};font-size:${px}px;line-height:1.1;font-weight:bold;color:${MAIL.ink}">${esc(valor)}</div>`;

/** Para que la bandeja no rellene la vista previa con el principio del correo. */
export const PREHEADER_PAD = '&#847;&zwnj;&nbsp;'.repeat(60);

/** La barra de la cabecera, en tinta, con el filete amarillo debajo (como el menú de la web). */
export const barra = (sitio = 'https://comovaespana.es') => `<tr><td bgcolor="${MAIL.ink}" style="background:${MAIL.ink};padding:12px 20px"><a href="${sitio}/" style="color:${MAIL.paper};text-decoration:none"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td width="40" valign="middle" style="width:40px">${mailLogo(28, true)}</td><td valign="middle" style="${F};font-size:16px;line-height:1.2;font-weight:bold;color:${MAIL.paper}">¿Cómo va España?</td></tr></table></a></td></tr>
<tr><td height="4" bgcolor="${MAIL.yellow}" style="height:4px;background:${MAIL.yellow};font-size:0;line-height:0">&nbsp;</td></tr>`;

/** De qué es el correo, bajo la barra: el rótulo y una línea con la fecha o el motivo. */
export const cabecera = (titulo, linea) => `<tr><td class="d-rule" style="padding:16px 20px 14px;border-bottom:1px solid ${MAIL.rule}">${kicker(titulo)}${linea ? `<div class="d-mut" style="${F};font-size:13px;line-height:1.4;color:${MAIL.muted};margin-top:3px">${esc(linea)}</div>` : ''}</td></tr>`;

/** El pie: filete amarillo encima, la marca, la invitación a responder y el texto legal con los enlaces. */
export const pieCorreo = (pie, responder = true) => `<tr><td style="padding:32px 20px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td height="4" bgcolor="${MAIL.yellow}" style="height:4px;background:${MAIL.yellow};font-size:0;line-height:0">&nbsp;</td></tr><tr><td style="padding-top:16px">
<div class="d-ink" style="${SERIF};font-size:17px;line-height:1.3;font-weight:600;color:${MAIL.ink}">¿Cómo va España?</div>
<div class="d-mut" style="${F};font-size:12.5px;line-height:1.5;color:${MAIL.muted};margin-top:2px">Datos oficiales de España, con su fuente y su periodo.</div>
${responder ? `<p class="d-ink" style="margin:12px 0 0;${F};font-size:14px;line-height:1.5;color:${MAIL.ink}">¿Ves un error o echas algo en falta? <b>Responde a este correo</b>: lo lee una persona.</p>` : ''}
<p class="d-mut" style="margin:10px 0 0;${F};font-size:12px;line-height:1.6;color:${MAIL.muted}">${pie}</p>
</td></tr></table></td></tr>`;

/** El esqueleto de todos los correos: fondo, papel de 600 px, barra, cabecera, `filas` (filas de tabla) y pie. */
export const esqueleto = ({ asunto, vista = '', titulo, linea = '', filas, pie, responder = true, robots = 'noindex' }) => `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="${robots}">${MAIL_DARK}<title>${esc(asunto)}</title></head>
<body class="d-bg" style="margin:0;padding:0;background:${MAIL.soft}">
${vista ? `<div style="display:none;max-height:0;overflow:hidden;mso-hide:all">${esc(vista)}${PREHEADER_PAD}</div>` : ''}
<table class="d-bg" role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${MAIL.soft}" style="background:${MAIL.soft}"><tr><td align="center" style="padding:0">
<table class="d-paper" role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${MAIL.paper}" style="max-width:600px;background:${MAIL.paper}">
${barra()}
${cabecera(titulo, linea)}
<tr><td style="padding:0 20px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${filas}
</table></td></tr>
${pieCorreo(pie, responder)}
<tr><td style="padding:0 0 28px;font-size:0;line-height:0">&nbsp;</td></tr>
</table>
</td></tr></table>
</body></html>`;

/**
 * Un correo corto (confirmaciones, avisos). `cuerpo` es HTML ya escrito (bloques, no filas de tabla); `pie`, el texto
 * legal y los enlaces. `vista` es la línea que la bandeja enseña junto al asunto.
 */
export function marco({ asunto, vista = '', titulo, linea = '', cuerpo, pie, responder = true }) {
  return esqueleto({ asunto, vista, titulo, linea, pie, responder, filas: `<tr><td style="padding:24px 0 0">${cuerpo}</td></tr>` });
}

/**
 * «¿Le sirve a alguien más?» (plan para crecer, P4, 9-12-2026): un recuadro antes del pie del boletín y de los avisos
 * para que se reenvíe, con el enlace de alta para quien lo recibe reenviado. `medio` va en utm_medium para contar en
 * el panel cuántas altas llegan así. Los correos de confirmación no lo llevan.
 */
export function reenvio(sitio, medio) {
  const url = `${sitio}/boletin/?utm_source=correo&utm_medium=${encodeURIComponent(medio)}&utm_campaign=reenvio`;
  return `<table class="d-bar" role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${MAIL.ink};margin-top:24px"><tr><td style="padding:16px 18px">
<div class="d-ink" style="${SERIF};font-size:19px;line-height:1.3;font-weight:600;color:${MAIL.ink}">¿Le sirve a alguien más?</div>
<p class="d-ink" style="margin:6px 0 0;${F};font-size:14px;line-height:1.55;color:${MAIL.ink}">Reenvíale este correo. Si te lo han reenviado a ti, <a class="d-ink" href="${esc(url)}" style="color:${MAIL.ink};font-weight:bold">apúntate aquí</a> y te llegará cada lunes, gratis.</p>
</td></tr></table>`;
}
export const reenvioTexto = (sitio, medio) => `¿Le sirve a alguien más? Reenvíale este correo. Si te lo han reenviado, apúntate gratis en ${sitio}/boletin/?utm_source=correo&utm_medium=${encodeURIComponent(medio)}&utm_campaign=reenvio`;
