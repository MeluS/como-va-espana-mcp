// Lo que comparten el índice de /tablas/ (página compilada) y las páginas que escribe el Worker (worker/tablas.js):
// las fuentes, los capítulos del Boletín Estadístico y las direcciones de cada tabla y cada familia.
export const FAMILIA: Record<string, string> = { ine: 'operacion', eurostat: 'tema', bde: 'capitulo' };
export const FUENTES_TABLAS: Record<string, { corto: string; nombre: string; una: string; familia: string }> = {
  ine: { corto: 'INE', nombre: 'Instituto Nacional de Estadística', una: 'Tabla', familia: 'Operación' },
  eurostat: { corto: 'Eurostat', nombre: 'Eurostat', una: 'Conjunto de datos', familia: 'Tema' },
  bde: { corto: 'Banco de España', nombre: 'Banco de España', una: 'Cuadro', familia: 'Capítulo del Boletín Estadístico' },
};
// Nombres descriptivos de los capítulos del Boletín Estadístico (el catálogo del Banco de España no los trae).
export const CAPITULOS_BDE: Record<string, string> = {
  '01': 'Principales indicadores de la zona euro', '02': 'Principales indicadores de España', '03': 'Cuentas financieras y financiación de la economía',
  '04': 'Entidades de crédito y establecimientos financieros de crédito', '05': 'Cuentas financieras (SEC 95)', '06': 'Instituciones financieras monetarias',
  '07': 'Banco de España', '08': 'Otras instituciones financieras monetarias', '09': 'Instituciones financieras no monetarias y sociedades de tasación',
  '10': 'Seguros y fondos de pensiones', '11': 'Administraciones públicas', '12': 'Administración central', '13': 'Comunidades autónomas',
  '14': 'Corporaciones locales', '15': 'Sociedades no financieras', '16': 'Hogares', '17': 'Balanza de pagos y posición de inversión internacional',
  '18': 'Comercio exterior', '19': 'Tipos de interés', '20': 'Tipos de cambio e índices de competitividad', '21': 'Emisiones de valores',
  '22': 'Mercados de valores', '23': 'Producción y demanda', '24': 'Empleo y salarios', '25': 'Precios', '26': 'Economía internacional',
};
export const hrefTabla = (fuente: string, codigo: string | number) => `/tablas/${fuente}/${encodeURIComponent(String(codigo).toLowerCase())}/`;
export const hrefFamilia = (fuente: string, clave: string | number) => `/tablas/${fuente}/${FAMILIA[fuente]}/${encodeURIComponent(fuente === 'ine' ? String(clave).toLowerCase() : String(clave))}/`;

