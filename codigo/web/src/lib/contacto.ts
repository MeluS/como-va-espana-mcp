// Correo de contacto y lo que se busca en colaboradores: la página /contacto/, el pie, /apoya/, /medios-y-centros/,
// la privacidad y `sobre_los_datos` del MCP (campo `contacto`). Pedido el 4-12-2026.
// contacto@ es un alias del usuario boletin@ de Google Workspace: lo que llega se copia al correo del responsable de la web.
export const CONTACTO = 'contacto@comovaespana.es';
export const mailto = (asunto?: string) => `mailto:${CONTACTO}${asunto ? `?subject=${encodeURIComponent(asunto)}` : ''}`;

export type Motivo = { id: string; titulo: string; texto: string; asunto: string };

// Para qué escribir. El asunto va hecho en el enlace para que se vea de un vistazo en la bandeja.
export const MOTIVOS: Motivo[] = [
  { id: 'prensa', titulo: 'Prensa y medios', texto: 'Una entrevista, una consulta sobre un dato o cómo citarnos. Si es para una pieza con fecha, dinos cuándo cierras.', asunto: 'Prensa: ' },
  { id: 'colabora', titulo: 'Colaborar', texto: 'Quieres echar una mano con los datos, el código, el diseño o la difusión. Abajo está lo que más falta hace.', asunto: 'Colaborar: ' },
  { id: 'propuestas', titulo: 'Propuestas de datos', texto: 'Un dato oficial que echas en falta, una fuente que conoces o una sección que te gustaría ver.', asunto: 'Propuesta: ' },
  { id: 'centros', titulo: 'Centros educativos y universidades', texto: 'Usar la web en clase, un trabajo de fin de grado o una actividad con los datos.', asunto: 'Centro educativo: ' },
  { id: 'otro', titulo: 'Cualquier otra cosa', texto: 'Una idea, una crítica o una pregunta. Todo se lee.', asunto: '' },
];

export type Perfil = { titulo: string; texto: string };

// Lo que se busca en colaboradores. Revisar cuando cambien las necesidades.
export const BUSCAMOS: Perfil[] = [
  { titulo: 'Gente que sepa de datos', texto: 'Economistas, estadísticos o periodistas de datos que revisen cómo se presenta cada indicador y propongan fuentes oficiales nuevas.' },
  { titulo: 'Quien conozca una fuente por dentro', texto: 'Si trabajas con los datos de un ministerio, una comunidad o un organismo, ayúdanos a llegar a la serie buena y a saber cuándo se publica.' },
  { titulo: 'Desarrollo', texto: 'Personas con experiencia en Astro, TypeScript, Python o Cloudflare Workers para descargar fuentes nuevas, mejorar la web o el servidor MCP.' },
  { titulo: 'Diseño y gráficos', texto: 'Ideas para que una gráfica, un mapa o una página se entiendan mejor, sobre todo en el móvil.' },
  { titulo: 'Difusión', texto: 'Medios, divulgadores y docentes que quieran usar o compartir los datos, y quien quiera ayudar en redes.' },
];

// Lo que no cambia aunque alguien colabore (las reglas de /metodologia/).
export const CONDICION = 'Quien colabore sigue las mismas reglas que la web: solo fuentes oficiales, cada cifra con su fuente y su fecha, y las mismas reglas gobierne quien gobierne. Las colaboraciones no cambian lo que dicen los datos.';

export const RESPUESTA = 'Lo lee una persona. Intentamos contestar en unos días; si es de prensa y tiene fecha, antes.';
