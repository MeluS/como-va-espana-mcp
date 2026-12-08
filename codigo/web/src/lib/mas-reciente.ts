/**
 * Indicadores cuya fuente publica con mucho retraso y que tienen, en otra estadística del mismo organismo, cifras
 * más recientes que miden lo mismo de otra manera. La ficha y el MCP (`datos_mas_recientes` de `consultar_indicador`)
 * remiten a ellas sin sustituir la serie, porque no se comparan cifra a cifra.
 *
 * Petición de Daniel (2026-12-03), al ver el salario medio de 2024: «no hay datos de salarios más recientes?».
 */
export interface MasReciente { nota: string; ids: { id: string; que_es: string }[] }

export const MAS_RECIENTE: Record<string, MasReciente> = {
  'salario-medio': {
    nota: 'La Encuesta Anual de Estructura Salarial sale con un año y medio de retraso. El INE da antes otras dos cifras de salarios; miden de otra manera, así que sirven para ver cómo evolucionan los sueldos, no para restarlas de esta:',
    ids: [
      { id: 'salario-medio-epa', que_es: 'salario bruto al mes de los asalariados, de la Encuesta de Población Activa; sale cada noviembre con el año anterior' },
      { id: 'coste-salarial-trabajador', que_es: 'lo que pagan las empresas en sueldos por trabajador y mes, pagas extra incluidas; sale cada trimestre' },
    ],
  },
  'emisiones-gei': {
    nota: 'Las emisiones del año completo salen con el avance del inventario del MITECO. El INE da cada trimestre las de la economía y los hogares residentes, con unos cinco meses de retraso; se cuentan de otra manera (por quién emite y no por dónde), así que sirven para ver hacia dónde van, no para compararlas cifra a cifra:',
    ids: [{ id: 'emisiones-gei-trimestre', que_es: 'emisiones de cada trimestre según la cuenta de emisiones a la atmósfera del INE' }],
  },
  // El alquiler: la referencia de la web, el buscador, los mapas y el MCP son los portales (decisión de Daniel, 3 y 8-12-2026).
  ...Object.fromEntries(['alquiler-medio', 'alquiler-m2', 'alquiler-indice', 'precio-alquiler'].map((id) => [id, {
    nota: 'Este es un dato oficial que mide los contratos firmados y sale con mucho retraso, así que solo se menciona. El alquiler que da ¿Cómo va España? en toda la web es el de los anuncios, mes a mes. No es oficial ni se compara cifra con cifra con este:',
    ids: [
      { id: 'alquiler-piso-fotocasa', que_es: 'lo que piden de media los anuncios por un piso de 80 m², en € al mes, según el Índice Inmobiliario Fotocasa (la referencia; también en € por m²)' },
      { id: 'alquiler-piso-idealista', que_es: 'lo mismo según el informe de precios de idealista' },
    ],
  }])),
};
