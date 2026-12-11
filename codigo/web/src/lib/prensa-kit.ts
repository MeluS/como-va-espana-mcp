// Kit sobre la web para la prensa (/prensa/kit/): cómo nombrarla, logos, textos para presentarla, cómo se hace y cómo
// se financia. Lo comparten la página y el MCP (`sobre_los_datos` con `ver: "prensa"`, en `/mcp-datos/prensa.json`).
import { loadCatalog } from './data';
import { REGLAS_DINERO } from './apoyo';
import { LICENSE, SITE_NAME } from './reuse';
import { CONTACTO, RESPUESTA } from './contacto';
import { erroresMcp } from './prensa-errores';
import { fmtNumber } from './format';

const SITE = 'https://comovaespana.es';

export const MARCA = [
  { archivo: '/prensa/marca/comovaespana-horizontal-claro.png', nombre: 'Logo horizontal, fondo claro', formato: 'PNG, 1312 × 280' },
  { archivo: '/prensa/marca/comovaespana-horizontal-oscuro.png', nombre: 'Logo horizontal, fondo oscuro', formato: 'PNG, 1312 × 280' },
  { archivo: '/prensa/marca/comovaespana-simbolo.svg', nombre: 'Símbolo', formato: 'SVG' },
  { archivo: '/prensa/marca/comovaespana-simbolo-1024.png', nombre: 'Símbolo', formato: 'PNG, 1024 × 1024, fondo transparente' },
];

export const NOMBRE = {
  como_se_escribe: '¿Cómo va España? (con los signos de interrogación y la tilde). La dirección: comovaespana.es.',
  normas_del_logo: ['No cambies sus colores ni sus proporciones.', 'Deja alrededor un margen libre de, al menos, la mitad de la altura del símbolo.', 'Sobre fondos oscuros, usa la versión oscura.'],
};

/** Textos para presentar la web en una pieza, de una frase y de un párrafo. */
export function presentacion() {
  const n = fmtNumber(Math.floor(loadCatalog().length / 50) * 50, 0);
  return {
    una_frase: `${SITE_NAME} (comovaespana.es) es una web gratuita que reúne los datos oficiales de España, con su fuente y su fecha, sin opinión.`,
    un_parrafo: `${SITE_NAME} (comovaespana.es) reúne más de ${n} indicadores oficiales del INE, Eurostat, el Banco de España, los ministerios y otros organismos, con su serie histórica y el dato de cada comunidad, provincia y municipio. Recoge cada dato a los pocos minutos de que la fuente lo publique, marca su periodo y enlaza al original. Aplica la misma regla gobierne quien gobierne, corrige sus errores a la vista y no acepta dinero de partidos, gobiernos ni empresas, ni publicidad.`,
  };
}

export const COMO_SE_HACE = [
  'Solo datos de fuentes oficiales (y, cuando no son oficiales, se dice), tomados de quien los publica primero.',
  'Cada cifra va con su periodo y su fuente, y enlaza al original con el código de su serie.',
  'Los datos se recogen solos: los que tienen hora, a los pocos minutos; los demás, cada noche.',
  'La misma regla para todos los gobiernos. La web no atribuye causas a los datos.',
  'Los errores se corrigen a la vista, en la fe de erratas, y se registran las revisiones que hacen las fuentes.',
];

/** Lo que da el MCP con `sobre_los_datos` y `ver: "prensa"`. */
export function prensaMcp() {
  return {
    que_es: 'Lo que la web ofrece a periodistas y verificadores: la sala de prensa, la guía de los diez errores frecuentes al contar un dato (con un ejemplo con el último dato) y el kit sobre la web (cómo nombrarla, logos, textos para presentarla, cómo se hace y cómo se financia).',
    sala_de_prensa: `${SITE}/prensa/`,
    errores_frecuentes: { enlace: `${SITE}/prensa/errores/`, errores: erroresMcp() },
    kit: {
      enlace: `${SITE}/prensa/kit/`,
      como_se_escribe: NOMBRE.como_se_escribe, normas_del_logo: NOMBRE.normas_del_logo,
      logos: MARCA.map((m) => ({ nombre: m.nombre, formato: m.formato, url: `${SITE}${m.archivo}` })),
      presentacion: presentacion(),
      como_se_hace: COMO_SE_HACE, metodologia: `${SITE}/metodologia/`, neutralidad: `${SITE}/metodologia/#neutralidad`,
      como_se_financia: REGLAS_DINERO.map(([a, b]) => `${a}: ${b}`), cuentas_de_cada_mes: `${SITE}/cuentas/`,
      licencia: `${LICENSE.name}: gratis, también para medios con publicidad o de pago, citando el organismo que publica el dato y ${SITE_NAME}. En alquiler, la referencia es el Índice Inmobiliario Fotocasa y así se cita.`,
      contacto: { correo: CONTACTO, respuesta: RESPUESTA, erratas: `${SITE}/erratas/` },
    },
    para_cada_dato: 'El kit de cada dato (cita, gráfica, CSV, código para insertar y siguiente publicación) va en `ultimos_datos`, en `para_tu_pieza`. La agenda de publicaciones, en `proximas_publicaciones`.',
  };
}
