// Cuadro 17.1, columna 1 (BE_17_1.1). Captura conjunta de CSV y PDF del 9-12-2026.
// Los signos se refieren a los meses. La suma móvil de la web carece de signo oficial.
export const corteBde = '2026-09';
export const csvBdeSha = '7031515b3cf7755ac51df899e4f4e93ebc7bb83e229f6bf8b407fa5fc66c2d3f';
export const pdfBdeSha = 'e58d70c39fe0c99e3c96d73eba13bb35ffde05f53713cef9333170aa76d24fd1';
export const cuadroBde = 'https://www.bde.es/webbe/es/estadisticas/compartido/datos/pdf/a1701.pdf?origen=app';
export const signosBde = 'https://www.bde.es/wbe/es/estadisticas/relacionados/signos-utilizados.html';
const filas: [string,number,'P'|'A'][] = [
  ['2025-06',5970,'P'], ['2025-07',6441,'P'], ['2025-08',5656,'P'], ['2025-09',4503,'P'],
  ['2025-10',7919,'P'], ['2025-11',394,'P'], ['2025-12',3432,'P'], ['2026-01',3242,'P'],
  ['2026-02',3212,'P'], ['2026-03',3456,'P'], ['2026-04',1684,'P'], ['2026-05',3598,'P'],
  ['2026-06',3466,'P'], ['2026-07',5909,'A'], ['2026-08',5054,'A'], ['2026-09',2922,'A'],
];
export const limiteBde = 'El CSV del Banco de España no codifica los signos mensuales. El cuadro 17.1 los publica por mes. El acumulado de doce meses es un cálculo del portal y carece de marca oficial propia.';

export function edicionMensual(huella: string, periodo: string, millones: number) {
  return huella === csvBdeSha && filas.some(([t,v]) => t === periodo && v === millones) ? corteBde : undefined;
}

export function componentesBde(periodo: string, edicion?: string) {
  if (edicion !== corteBde || !filas.some(([t]) => t === periodo)) return null;
  const [a,m] = periodo.split('-').map(Number);
  const inicio = new Date(Date.UTC(a,m-12,1)).toISOString().slice(0,7);
  const meses = filas.filter(([t]) => t >= inicio && t <= periodo)
    .map(([periodo,millones,signo]) => ({periodo,millones,signo,estado:signo === 'A' ? 'avance' : 'provisional'}));
  const ultimo = meses[meses.length-1];
  const avances = meses.filter(x => x.signo === 'A').length;
  const texto = `En el cuadro 17.1 con último mes ${edicion}, el saldo mensual de ${periodo} es de ${ultimo.millones.toLocaleString('es-ES', {useGrouping:'always'})} millones de euros (${ultimo.signo}, ${ultimo.estado}). De los doce meses del acumulado, ${avances} figuran como avance y ${meses.length-avances} como provisionales.` + (meses.length<12 ? ` El cuadro consultado no muestra los otros ${12-meses.length} meses.` : '') + ' La suma móvil carece de marca oficial propia.';
  return {desde:inicio,hasta:periodo,ultimo_mes_del_cuadro:edicion,meses,fuente:cuadroBde,signos:signosBde,texto};
}
