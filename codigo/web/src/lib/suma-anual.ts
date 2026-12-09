// Flujos que se publican por meses o trimestres y cuyo año es la suma de sus periodos (nacimientos, compraventas…).
// Los niveles (afiliados, población, paro) no se suman. Lo usan el motor del chat y el MCP.
export const SUMA_ANUAL = new Set(['nacimientos', 'defunciones', 'compraventas-vivienda', 'hipotecas-vivienda', 'sociedades-creadas', 'sociedades-disueltas', 'turistas-internacionales', 'pernoctaciones-hoteleras', 'gasto-turistico', 'concursos-acreedores', 'concursos-empresas', 'concursos-personas', 'desahucios-hipoteca', 'llegadas-irregulares', 'llegadas-irregulares-canarias']);
