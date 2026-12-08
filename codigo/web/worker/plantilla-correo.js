// Las piezas comunes de todos los correos de la web (boletín, avisos de datos y confirmaciones), con el diseño
// «Anuario»: papel blanco, tinta negra y el amarillo solo en la cifra protagonista, el periodo y el botón.
// Lo usan el Worker (boletin.js, alertas.js, lo-tuyo.js) y la web al generar el boletín (src/lib/boletin.ts).
//
// Reglas de un correo que se ve bien en cualquier programa: tablas para colocar, estilos escritos en cada etiqueta,
// sin imágenes propias, SVG, degradados ni flex. Las clases `d-…` solo sirven para el modo oscuro de los programas
// que lo respetan (Apple Mail, Outlook para Mac y iOS); los demás las ignoran y enseñan el correo en claro.

export const MAIL = { ink: '#111111', paper: '#ffffff', yellow: '#ffd400', muted: '#5c5c5c', rule: '#d6d6d2', soft: '#f5f5f2', good: '#137a43', bad: '#bf3039' };
export const F = 'font-family:Helvetica,Arial,sans-serif';
export const MONO = "font-family:'Courier New',Courier,monospace";
const TONE = { good: MAIL.good, bad: MAIL.bad, neutral: MAIL.muted };
const TONE_CLASS = { good: 'd-good', bad: 'd-bad', neutral: 'd-mut' };

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** En oscuro, como la web: fondo neutro, y la cifra protagonista en amarillo y sin subrayar. */
export const MAIL_DARK = `<meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark">
<style>:root{color-scheme:light dark}
@media (prefers-color-scheme:dark){.d-bg{background:#0e0e0e!important}.d-paper{background:#171717!important}.d-soft{background:#222222!important}.d-ink{color:#f2f2ee!important}.d-mut{color:#aaaaa5!important}.d-rule{border-color:#3a3a38!important}.d-bar{border-color:#f2f2ee!important}.d-good{color:#4fd08a!important}.d-bad{color:#ff8a90!important}.d-num{color:#ffd400!important;border-color:#171717!important}.d-logo{background:#ffd400!important;color:#111111!important}}</style>`;

/** La eñe del logotipo, sin imagen: un recuadro de tinta con la letra. Los programas de correo no pintan SVG. */
export const mailLogo = (px = 34) => `<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:separate"><tr><td class="d-logo" width="${px}" height="${px}" align="center" valign="middle" bgcolor="${MAIL.ink}" style="width:${px}px;height:${px}px;background:${MAIL.ink};color:${MAIL.paper};${F};font-size:${Math.round(px * 0.7)}px;line-height:${px}px;font-weight:bold;border-radius:${Math.round(px / 5)}px">ñ</td></tr></table>`;

/** El periodo del dato: siempre junto a la cifra, en amarillo. */
export const chip = (t) => `<span style="display:inline-block;padding:2px 7px;background:${MAIL.yellow};color:${MAIL.ink};${F};font-size:12px;line-height:1.5;font-weight:bold">${esc(t)}</span>`;
/** «Máximo desde 2008»: la etiqueta de récord. */
export const recordTag = (t) => `<span class="d-ink d-bar" style="display:inline-block;padding:2px 7px;border:1px solid ${MAIL.ink};${MONO};font-size:11px;line-height:1.5;color:${MAIL.ink}">${esc(t)}</span>`;
/** El cambio en un año, en verde, rojo o gris. */
export const tone = (t, k, px = 13) => `<span class="${TONE_CLASS[k] ?? 'd-mut'}" style="${F};font-size:${px}px;line-height:1.5;font-weight:bold;color:${TONE[k] ?? TONE.neutral}">${esc(t)}</span>`;
/** El botón principal: un bloque amarillo de lado a lado. */
export const boton = (href, t) => `<a href="${esc(href)}" style="display:block;text-align:center;background:${MAIL.yellow};color:${MAIL.ink};${F};font-size:15px;font-weight:bold;text-decoration:none;padding:15px 20px">${esc(t)}</a>`;
export const enlace = (href, t, fuerte = false) => `<a class="${fuerte ? 'd-ink' : 'd-mut'}" href="${esc(href)}" style="color:${fuerte ? MAIL.ink : MAIL.muted}${fuerte ? ';font-weight:bold' : ''}">${t}</a>`;
/** Un párrafo de texto corrido. */
export const parrafo = (html, suave = false) => `<p class="${suave ? 'd-mut' : 'd-ink'}" style="margin:0 0 16px;${F};font-size:${suave ? 13 : 16}px;line-height:1.55;color:${suave ? MAIL.muted : MAIL.ink}">${html}</p>`;

/** El título del correo. */
export const h1 = (t) => `<h1 class="d-ink" style="margin:0 0 14px;${F};font-size:26px;line-height:1.15;font-weight:bold;color:${MAIL.ink}">${esc(t)}</h1>`;

/** Para que la bandeja no rellene la vista previa con el principio del correo. */
export const PREHEADER_PAD = '&#847;&zwnj;&nbsp;'.repeat(60);

/** La cabecera de todos los correos: el logotipo, de qué es el correo y una línea debajo. */
export const cabecera = (titulo, linea, sitio = 'https://comovaespana.es') => `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td width="44" valign="middle" style="width:44px"><a href="${sitio}/" style="color:${MAIL.paper};text-decoration:none">${mailLogo(34)}</a></td><td valign="middle"><div class="d-ink" style="${F};font-size:16px;line-height:1.2;font-weight:bold;color:${MAIL.ink}">${esc(titulo)}</div>${linea ? `<div class="d-mut" style="${F};font-size:12px;line-height:1.4;color:${MAIL.muted};margin-top:2px">${esc(linea)}</div>` : ''}</td></tr></table>`;

/**
 * Un correo entero. `cuerpo` es HTML ya escrito (bloques, no filas de tabla); `pie`, el texto legal y los enlaces.
 * `vista` es la línea que la bandeja enseña junto al asunto.
 */
export function marco({ asunto, vista = '', titulo, linea = '', cuerpo, pie, responder = true }) {
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">${MAIL_DARK}<title>${esc(asunto)}</title></head>
<body class="d-bg" style="margin:0;padding:0;background:${MAIL.soft}">
${vista ? `<div style="display:none;max-height:0;overflow:hidden;mso-hide:all">${esc(vista)}${PREHEADER_PAD}</div>` : ''}
<table class="d-bg" role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${MAIL.soft}" style="background:${MAIL.soft}"><tr><td align="center" style="padding:0">
<table class="d-paper" role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${MAIL.paper}" style="max-width:600px;background:${MAIL.paper}"><tr><td style="padding:22px 20px 28px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
<tr><td class="d-bar" style="padding-bottom:14px;border-bottom:3px solid ${MAIL.ink}">${cabecera(titulo, linea)}</td></tr>
<tr><td style="padding:22px 0 0">${cuerpo}</td></tr>
<tr><td style="padding:28px 0 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td class="d-bar" style="padding-top:18px;border-top:3px solid ${MAIL.ink}">
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td width="38" valign="middle" style="width:38px">${mailLogo(28)}</td><td class="d-ink" valign="middle" style="${F};font-size:15px;font-weight:bold;color:${MAIL.ink}">¿Cómo va España?</td></tr></table>
${responder ? `<p class="d-ink" style="margin:12px 0 0;${F};font-size:14px;line-height:1.5;color:${MAIL.ink}">¿Ves un error o echas algo en falta? <b>Responde a este correo</b>: lo lee una persona.</p>` : ''}
<p class="d-mut" style="margin:10px 0 0;${F};font-size:12px;line-height:1.55;color:${MAIL.muted}">${pie}</p>
</td></tr></table></td></tr>
</table>
</td></tr></table>
</td></tr></table>
</body></html>`;
}
