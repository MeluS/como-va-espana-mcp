// Lo que cuesta mantener la web cada mes y cómo se paga: la página /apoya/ y `sobre_los_datos` del MCP.
// Cifras dadas el 4-12-2026. Al cambiar un gasto, cambiar también `REVISADO`.
// Dónde se apoya la web (Stripe, en /apoya/ y /socios/). Buy Me a Coffee se quitó el 11-12-2026.
export const SUPPORT_URL = 'https://comovaespana.es/apoya/';
export const REVISADO = '2026-12-09';

export type Gasto = { que: string; para: string; euros_mes: number; estimado?: boolean; nota?: string };

export const GASTOS: Gasto[] = [
  { que: 'Cloudflare', para: 'Servidores, publicación de la web y servidor MCP', euros_mes: 10 },
  { que: 'Google Workspace', para: 'La dirección boletin@comovaespana.es', euros_mes: 8.1 },
  { que: 'Brevo', para: 'Envío del boletín semanal y de los avisos por correo', euros_mes: 7 },
  { que: 'Inteligencia artificial', para: 'Los resúmenes «En pocas palabras» y la explicación de las leyes', euros_mes: 8, estimado: true, nota: 'Depende de cuántos textos se escriben cada mes.' },
  // Chat con IA (chat.comovaespana.es): se cuenta el tope que se permite gastar (BUSCADOR_IA_PRESUPUESTO_MES_USD en
  // wrangler.jsonc, 100 $ desde el 9-12-2026), pasado a euros. Al cambiar el tope, cambiar esta línea.
  { que: 'IA del chat', para: 'Las respuestas de chat.comovaespana.es, redactadas por la IA con los datos de la web', euros_mes: 86, estimado: true, nota: 'Es el tope de 100 $ al mes: se paga lo que se usa, como mucho eso.' },
  { que: 'API de X', para: 'Los posts automáticos de cada dato nuevo', euros_mes: 2, estimado: true, nota: 'Se paga por post publicado.' },
  { que: 'Dominio', para: 'La dirección de la web', euros_mes: 16 / 12, nota: '16 € al año.' },
  { que: 'Personal', para: 'Parte del trabajo de quien hace la web', euros_mes: 20 },
];

// Suma con el tope de la IA del chat: lo más que puede costar un mes. Solo para «total_estimado» del MCP y el panel.
export const TOTAL_MES = GASTOS.reduce((s, g) => s + g.euros_mes, 0);
export const eurosTexto = (v: number) => `${v.toLocaleString('es-ES', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 })} €`;

// La IA del chat se cuenta en dólares (BUSCADOR_IA_PRESUPUESTO_MES_USD): este cambio pasa lo gastado a euros en
// /cuentas/. Es el mismo que da los 86 € de la línea «IA del chat» (100 $). Revisado el 9-12-2026.
export const EUR_POR_USD = 0.86;
export const GASTO_IA_CHAT = 'IA del chat';

// Lo que cuesta la web antes de saber lo gastado en la IA del chat (las tablas de /apoya/ y /cuentas/ lo cambian por lo
// real al cargar): nunca se enseña el tope.
export const COSTE_SIN_IA_CHAT = GASTOS.filter((g) => g.que !== GASTO_IA_CHAT).reduce((s, g) => s + g.euros_mes, 0);
// La única cuota fija es la de socio (/socios/, worker/socios.js); en /apoya/ queda la aportación de una vez.
export const CUOTA_SOCIO = { mes: 3, ano: 30 };
// La meta de cada mes (decidida el 11-12-2026): una cifra redonda, algo por encima de lo que
// cuesta la web con el tope de la IA del chat. Es la que enseñan la franja, /apoya/, /socios/, el aviso y el MCP.
export const META_MES = 150;
export const EXCEDENTE = `La meta es de ${META_MES} € al mes, algo más de lo que cuesta la web. Lo que sobre un mes se guarda para los meses en que no se llegue.`;
/** Cuántos socios a 3 € al mes llegan a `euros` (por defecto, la meta): 50 en la franja, /apoya/, /socios/ y el MCP. */
export const sociosParaPagar = (euros: number = META_MES) => Math.max(1, Math.ceil(euros / CUOTA_SOCIO.mes));

// De quién se acepta dinero (P6 del plan para crecer, 9-12-2026). Lo enseñan /cuentas/ y el MCP
// (`sobre_los_datos.financiacion.reglas_del_dinero`). Decidido el 9-12-2026 («Mantener la regla tal cual»):
// ni partidos, ni gobiernos, ni empresas, ni publicidad (la misma que «Sin dueño político» de /apoya/).
export const REGLAS_DINERO: [string, string][] = [
  ['Sí', 'aportaciones voluntarias de los lectores, la cuota de los socios (solo personas) y la de quien paga el Pro del chat, al mismo precio para todos.'],
  ['Nunca', 'dinero de partidos, gobiernos ni empresas, ni publicidad.'],
  ['Pague quien pague', 'no decide qué datos salen ni cómo se cuentan, y no sabe nada de los lectores.'],
];
export const REGLAS_DINERO_TEXTO = REGLAS_DINERO.map(([a, b]) => `${a}: ${b}`);
