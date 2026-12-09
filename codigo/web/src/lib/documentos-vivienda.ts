// Contrastes nacionales fechados. Estos valores pertenecen a los documentos citados.
// Las observaciones de la serie se siguen leyendo de su fichero habitual.
const carpeta = 'https://www.poderjudicial.es/stfls/ESTADISTICA/FICHEROS/Crisis/';
export const informeCGPJ = carpeta + 'Datos%20sobre%20el%20efecto%20de%20la%20crisis%20en%20los%20organos%20judiciales%202T-2026-%20con%20Microempresas.xlsx';
export const seriesCGPJ = carpeta + 'Series%20-%20Efecto%20de%20la%20crisis%20en%20los%20organos%20judiciales%20por%20TSJ%202T-2026.xlsx';
export const notaEH = 'https://www.ine.es/dyngs/Prensa/EH3T26.htm';
const serieEH = 'https://servicios.ine.es/wstempus/js/ES/DATOS_SERIE/EH1296?nult=12&tip=A';

const eh = {
  periodo: '2026-Q3', ambito: 'España',
  texto: 'En T3 de 2026 la nota del INE del 4 de diciembre publica 2.386 certificaciones de inicio sobre vivienda habitual (provisional) y un aumento anual del 15,8 %. Con los niveles de EH1296 consultados el 9 de diciembre de 2026, 2.386 frente a 2.066 definitivas en T3 de 2025, el aumento calculado es del 15,5 %. La nota no identifica el denominador de su tasa.',
  documentos: [{ nombre: 'Nota del INE, fila «Vivienda habitual»', url: notaEH }, { nombre: 'Serie EH1296 del INE', url: serieEH }],
};
const libros = [{ nombre: 'Informe trimestral del CGPJ, Resumen y detalle', url: informeCGPJ }, { nombre: 'Serie histórica por TSJ del CGPJ', url: seriesCGPJ }];
const cgpj = {
  periodo: '2026-Q2', ambito: 'España',
  texto: 'T2 de 2026. El detalle del CGPJ registra 4.474 lanzamientos practicados: 1.109 hipotecarios, 2.774 derivados de la LAU y 591 por otras causas. Coinciden las hojas de detalle (H23), Provincias (V57:Y57) y la serie por TSJ (BD25, BD24, BD24 y BD23). Frente a 5.299 LAU en T2 de 2025, el descenso calculado es del 47,7 %. La hoja Resumen da el mismo total y 2.244 LAU (G309), un 57,7 % menos (H309). Por diferencia quedarían 1.121 por otras causas. Falta el partido de Estella-Lizarra al cierre del informe, el 14 de octubre. La diferencia es de 530 lanzamientos LAU. La causa de la discrepancia no consta.',
  documentos: libros,
};
const historico = {
  periodo: '2024-Q2', ambito: 'España',
  texto: 'T2 de 2024. La serie histórica por TSJ registra 7.850 lanzamientos practicados (AV7 y AV25). En el informe de T2 de 2026, Resumen B301 dice «24-T2», pero C301 enlaza con D23 del detalle, correspondiente a T2 de 2025 (6.960). Para la evolución se usa la columna del periodo en la serie histórica.',
  documentos: libros,
};

export function notasVivienda(id: string) {
  switch (id) {
    case 'ejecuciones-hipotecarias': return [eh];
    case 'desahucios': return [cgpj, historico];
    case 'desahucios-alquiler':
    case 'desahucios-hipoteca': return [cgpj];
    default: return [];
  }
}
