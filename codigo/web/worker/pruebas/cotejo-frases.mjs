// Frases reales para la batería de `comprobar_cifras` (worker/pruebas/cotejo.mjs).
//
// De dónde salen: de los textos publicados en las fichas de la web (data/ia/indicadores.json, con su fecha) y de titulares
// de prensa del 5 al 8 de diciembre de 2026 (data/noticias/titulares.json). La cita es literal. Los campos son los que
// sacaría un asistente al leer la frase, con el dato nombrado como lo nombra la frase y no por su identificador.
//
// Lo que se espera de cada una:
//   'cierta'   la cifra era la publicada: coincide, coincide con un dato ya superado o con una cifra revisada después.
//   [..]       los veredictos admitidos, cuando la frase no se puede cotejar sin más (otra estadística, otro ámbito).
// La regla que vigila la batería: ninguna de estas frases, que eran ciertas, puede salir como «no coincide».
// Con el tiempo llegan datos nuevos y un «coincide» pasa a «coincide con un dato ya superado»: por eso se espera la clase.

const V = (sentido, valor, unidad, desde, mas = {}) => ({ tipo: 'variacion', sentido, valor, unidad, desde, ...mas });

export const FRASES = [
  // --- Tasa de paro (ficha del 7-12-2026) ---
  ['2026-12-07', 'La tasa de paro fue del 10,18 % en el tercer trimestre de 2026', { dato: 'tasa de paro', valor: 10.18, unidad: '%', periodo: 'tercer trimestre de 2026' }, 'cierta'],
  ['2026-12-07', '0,27 puntos menos que un año antes', { dato: 'tasa de paro', periodo: '2026-T3', ...V('baja', 0.27, 'puntos', 'un año antes') }, 'cierta'],
  ['2026-12-07', 'En el segundo trimestre de 2026, España (9,90 %) tenía la segunda más alta de los 27 países de la UE', { dato: 'tasa de paro', valor: 9.9, unidad: '%', periodo: '2026-T2' }, 'cierta'],
  ['2026-12-07', 'cuya media era del 6,00 %', { dato: 'tasa de paro', valor: 6, unidad: '%', lugar: 'UE', periodo: '2026-T2' }, 'cierta'],
  ['2026-12-07', 'Por territorios, iba del 4,63 % de Baleares', { dato: 'tasa de paro', valor: 4.63, unidad: '%', lugar: 'Baleares' }, 'cierta'],
  ['2026-12-07', 'al 18,87 % de Melilla', { dato: 'tasa de paro', valor: 18.87, unidad: '%', lugar: 'Melilla' }, 'cierta'],
  // --- Paro registrado (2-12-2026) ---
  ['2026-12-02', 'En noviembre de 2026 había 2,4 millones de personas en paro registrado', { dato: 'paro registrado', valor: 2.4, unidad: 'millones de personas', periodo: 'noviembre de 2026' }, 'cierta'],
  ['2026-12-02', 'Son un 0,3 % menos que un año antes', { dato: 'paro registrado', ...V('baja', 0.3, '%', 'un año antes') }, 'cierta'],
  ['2026-12-02', 'un 24,0 % menos que en noviembre de 2021', { dato: 'paro registrado', periodo: '2026-11', ...V('baja', 24, '%', 'noviembre de 2021') }, 'cierta'],
  ['2026-12-02', 'cuando había 3,2 millones', { dato: 'paro registrado', valor: 3.2, unidad: 'millones', periodo: '2021-11' }, 'cierta'],
  ['2026-12-02', 'El máximo de la serie fue de 5,0 millones de personas, en febrero de 2013', { dato: 'paro registrado', valor: 5, unidad: 'millones de personas', periodo: 'febrero de 2013' }, 'cierta'],
  // --- Afiliación (2-12-2026) ---
  ['2026-12-02', 'En noviembre de 2026 había 22,6 millones de personas afiliadas a la Seguridad Social de media', { dato: 'afiliados a la Seguridad Social', valor: 22.6, unidad: 'millones de personas', periodo: '2026-11' }, 'cierta'],
  ['2026-12-02', 'un 3,6 % más que en noviembre de 2025', { dato: 'afiliados a la Seguridad Social', periodo: '2026-11', ...V('sube', 3.6, '%', 'noviembre de 2025') }, 'cierta'],
  ['2026-12-02', 'un 27,2 % más que en noviembre de 2016', { dato: 'afiliados a la Seguridad Social', periodo: '2026-11', ...V('sube', 27.2, '%', '2016-11') }, 'cierta'],
  ['2026-12-02', 'Cataluña tenía la cifra más alta, con 4,0 millones de personas', { dato: 'afiliados a la Seguridad Social', valor: 4, unidad: 'millones de personas', lugar: 'Cataluña' }, 'cierta'],
  ['2026-12-02', 'Melilla la más baja, con 26.571 personas', { dato: 'afiliados a la Seguridad Social', valor: 26571, unidad: 'personas', lugar: 'Melilla' }, 'cierta'],
  // --- Paro juvenil (7-12-2026) ---
  ['2026-12-07', 'El paro de los jóvenes menores de 25 años fue del 23,33 % en el tercer trimestre de 2026', { dato: 'paro juvenil', valor: 23.33, unidad: '%', periodo: '2026-T3' }, 'cierta'],
  ['2026-12-07', '2,09 puntos menos que un año antes', { dato: 'paro juvenil', ...V('baja', 2.09, 'puntos', 'un año antes') }, 'cierta'],
  ['2026-12-07', '18,61 puntos menos que hace diez años', { dato: 'paro juvenil', periodo: '2026-T3', ...V('baja', 18.61, 'puntos', '2016-T3') }, 'cierta'],
  ['2026-12-07', 'En el segundo trimestre de 2026, España tenía un 23,80 %', { dato: 'paro juvenil', valor: 23.8, unidad: '%', periodo: '2026-T2' }, 'cierta'],
  ['2026-12-07', 'frente a una media de la UE del 15,50 %', { dato: 'paro juvenil', valor: 15.5, unidad: '%', lugar: 'UE', periodo: '2026-T2' }, 'cierta'],
  // --- Ocupados (1-12-2026) ---
  ['2026-12-01', 'En el tercer trimestre de 2026 trabajaban en España 22.852,6 miles de personas', { dato: 'ocupados', valor: 22852.6, unidad: 'miles de personas', periodo: '2026-T3' }, 'cierta'],
  ['2026-12-01', 'Son un 2,1 % más que un año antes', { dato: 'ocupados', ...V('sube', 2.1, '%', 'un año antes') }, 'cierta'],
  ['2026-12-01', 'un 13,7 % más que en el tercer trimestre de 2021', { dato: 'ocupados', periodo: '2026-T3', ...V('sube', 13.7, '%', 'tercer trimestre de 2021') }, 'cierta'],
  ['2026-12-01', 'Frente a hace diez años, la cifra es un 23,3 % mayor', { dato: 'ocupados', periodo: '2026-T3', ...V('sube', 23.3, '%', '2016-T3') }, 'cierta'],
  // --- Salarios (8-12 y 4-12-2026) ---
  ['2026-12-08', 'El salario medio anual fue de 29.540,26 € brutos por trabajador en 2024', { dato: 'salario medio anual', valor: 29540.26, unidad: 'euros', periodo: '2024' }, 'cierta'],
  ['2026-12-08', 'Es un 5,3 % más que en 2023', { dato: 'salario medio anual', periodo: '2024', ...V('sube', 5.3, '%', '2023') }, 'cierta'],
  ['2026-12-08', 'un 29,2 % más que en 2014', { dato: 'salario medio anual', periodo: '2024', ...V('sube', 29.2, '%', '2014') }, 'cierta'],
  ['2026-12-08', 'el más alto fue el de País Vasco, con 35.170,28 €', { dato: 'salario medio', valor: 35170.28, unidad: '€', lugar: 'País Vasco', periodo: '2024' }, 'cierta'],
  ['2026-12-08', 'el más bajo, el de Extremadura, con 24.979,44 €', { dato: 'salario medio', valor: 24979.44, unidad: '€', lugar: 'Extremadura', periodo: '2024' }, 'cierta'],
  ['2026-12-04', 'El salario mínimo interprofesional fue de 1.221,00 €/mes en 14 pagas en diciembre de 2026', { dato: 'salario mínimo', valor: 1221, unidad: '€/mes', periodo: 'diciembre de 2026' }, 'cierta'],
  ['2026-12-04', 'Es un 3,1 % más que en diciembre de 2025', { dato: 'salario mínimo', periodo: '2026-12', ...V('sube', 3.1, '%', 'diciembre de 2025') }, 'cierta'],
  ['2026-12-04', 'cuando era de 1.184,00 €/mes', { dato: 'salario mínimo', valor: 1184, unidad: '€/mes', periodo: '2025-12' }, 'cierta'],
  ['2026-12-04', 'un 86,4 % más que en diciembre de 2016, cuando se situaba en 655,20 €/mes', { dato: 'SMI', periodo: '2026-12', ...V('sube', 86.4, '%', '2016-12') }, 'cierta'],
  // --- Precios (1-12-2026) ---
  ['2026-12-01', 'La inflación subyacente, que no cuenta los alimentos frescos ni la energía, fue del 2,6 % en noviembre de 2026', { dato: 'inflación subyacente', valor: 2.6, unidad: '%', periodo: '2026-11' }, 'cierta'],
  ['2026-12-01', 'Hace cinco años era del 1,7 %', { dato: 'inflación subyacente', valor: 1.7, unidad: '%', periodo: '2021-11' }, 'cierta'],
  ['2026-12-01', 'su máximo fue el 7,6 % de febrero de 2023', { dato: 'inflación subyacente', valor: 7.6, unidad: '%', periodo: 'febrero de 2023' }, 'cierta'],
  ['2026-12-01', 'su mínimo, el −0,1 % de abril de 2010', { dato: 'inflación subyacente', valor: -0.1, unidad: '%', periodo: 'abril de 2010' }, 'cierta'],
  // --- PIB, deuda y déficit (1, 7 y 8-12-2026) ---
  ['2026-12-08', 'La economía española creció un 2,7 % en el tercer trimestre de 2026 respecto al mismo trimestre del año anterior', { dato: 'PIB', periodo: '2026-T3', ...V('sube', 2.7, '%', 'mismo trimestre del año anterior') }, 'cierta'],
  ['2026-12-08', 'Son 0,3 puntos más que un año antes (2,4 %)', { dato: 'crecimiento del PIB', valor: 2.4, unidad: '%', periodo: '2025-T3' }, 'cierta'],
  ['2026-12-08', 'La media de la UE fue del 1,5 %', { dato: 'crecimiento del PIB', valor: 1.5, unidad: '%', lugar: 'UE' }, 'cierta'],
  ['2026-12-07', 'La deuda de todas las administraciones públicas era del 101,4 % del PIB en el segundo trimestre de 2026', { dato: 'deuda pública', valor: 101.4, unidad: '% del PIB', periodo: '2026-T2' }, 'cierta'],
  ['2026-12-07', '1,8 puntos menos que un año antes', { dato: 'deuda pública', ...V('baja', 1.8, 'puntos', 'un año antes') }, 'cierta'],
  ['2026-12-07', 'Su máximo fue del 124,2 % del PIB en el primer trimestre de 2021', { dato: 'deuda pública', valor: 124.2, unidad: '% del PIB', periodo: 'primer trimestre de 2021' }, 'cierta'],
  ['2026-12-07', 'La media de la UE es del 82,9 % del PIB', { dato: 'deuda pública', valor: 82.9, unidad: '% del PIB', lugar: 'UE' }, 'cierta'],
  ['2026-12-01', 'La deuda de las administraciones públicas españolas fue de 1.762,9 miles de millones € en el segundo trimestre de 2026', { dato: 'deuda pública', valor: 1762.9, unidad: 'miles de millones de euros', periodo: '2026-T2' }, 'cierta'],
  ['2026-12-01', 'Es un 4,3 % más que un año antes', { dato: 'deuda pública en euros', ...V('sube', 4.3, '%', 'un año antes') }, 'cierta'],
  ['2026-12-01', 'cuando era de 1.690,9 miles de millones €', { dato: 'deuda pública', valor: 1690.9, unidad: 'miles de millones €', periodo: '2025-T2' }, 'cierta'],
  ['2026-12-07', 'El déficit público de España fue del −2,4 % del PIB en 2025', { dato: 'déficit público', valor: -2.4, unidad: '% del PIB', periodo: '2025' }, 'cierta'],
  ['2026-12-07', 'frente al −3,2 % del PIB en 2024', { dato: 'déficit público', valor: 3.2, unidad: '% del PIB', periodo: '2024' }, 'cierta'],
  ['2026-12-07', 'La presión fiscal fue del 38,1 % del PIB en 2025', { dato: 'presión fiscal', valor: 38.1, unidad: '% del PIB', periodo: '2025' }, 'cierta'],
  ['2026-12-07', 'Son 0,9 puntos más que en 2024', { dato: 'presión fiscal', periodo: '2025', ...V('sube', 0.9, 'puntos', '2024') }, 'cierta'],
  ['2026-12-07', 'En 2025, las exportaciones de bienes y servicios de España equivalen al 36,5 % del PIB', { dato: 'exportaciones', valor: 36.5, unidad: '% del PIB', periodo: '2025' }, 'cierta'],
  // --- Mercados (1, 3 y 8-12-2026) ---
  ['2026-12-01', 'El euríbor a 12 meses se situó en el 3,314 % en noviembre de 2026', { dato: 'euríbor', valor: 3.314, unidad: '%', periodo: 'noviembre de 2026' }, 'cierta'],
  ['2026-12-01', 'Son 1,10 puntos más que un año antes, cuando estaba en el 2,217 %', { dato: 'euríbor', ...V('sube', 1.1, 'puntos', 'un año antes') }, 'cierta'],
  ['2026-12-01', 'cuando estaba en el 2,217 %', { dato: 'euríbor a 12 meses', valor: 2.217, unidad: '%', periodo: '2025-11' }, 'cierta'],
  ['2026-12-01', 'Su máximo desde 1994 fue el 8,020 % de marzo de 1995', { dato: 'euríbor', valor: 8.02, unidad: '%', periodo: 'marzo de 1995' }, 'cierta'],
  ['2026-12-08', 'La prima de riesgo fue de 65 puntos básicos de media en octubre de 2026', { dato: 'prima de riesgo', valor: 65, unidad: 'puntos básicos', periodo: 'octubre de 2026' }, 'cierta'],
  ['2026-12-08', 'Son 12 puntos más que en octubre de 2025', { dato: 'prima de riesgo', periodo: '2026-10', ...V('sube', 12, 'puntos', 'octubre de 2025') }, 'cierta'],
  ['2026-12-08', 'El máximo de la serie fueron 555 puntos básicos, en julio de 2012', { dato: 'prima de riesgo', valor: 555, unidad: 'puntos básicos', periodo: 'julio de 2012' }, 'cierta'],
  ['2026-12-01', 'El IBEX 35 cerró octubre de 2026 en 18.652,9 puntos', { dato: 'IBEX 35', valor: 18652.9, unidad: 'puntos', periodo: 'octubre de 2026' }, 'cierta'],
  ['2026-12-01', 'Es un 16,3 % más que en octubre de 2025', { dato: 'IBEX 35', periodo: '2026-10', ...V('sube', 16.3, '%', 'octubre de 2025') }, 'cierta'],
  // El Brent pasó a serie diaria el 11-12-2026: una media mensual ya no se coteja con los precios de cada día.
  ['2026-12-03', 'El barril de Brent costó de media 95,66 $/barril en noviembre de 2026', { dato: 'Brent', valor: 95.66, unidad: 'dólares por barril', periodo: '2026-11' }, ['no_comparable']],
  ['2026-12-03', 'Es un 49,9 % más que un año antes, cuando estaba en 63,80 $/barril', { dato: 'Brent', periodo: '2026-11', ...V('sube', 49.9, '%', 'un año antes') }, ['no_comparable']],
  // --- Vivienda (1, 4 y 8-12-2026) ---
  ['2026-12-04', 'El metro cuadrado de vivienda libre costó de media 2.355,0 €/m² en el segundo trimestre de 2026', { dato: 'precio de la vivienda', valor: 2355, unidad: '€/m²', periodo: '2026-T2' }, 'cierta'],
  ['2026-12-04', 'Es un 12,5 % más que un año antes', { dato: 'precio de la vivienda por metro cuadrado', ...V('sube', 12.5, '%', 'un año antes') }, 'cierta'],
  ['2026-12-04', 'Por comunidades, va de 4.089,6 €/m² en Madrid', { dato: 'precio de la vivienda por metro cuadrado', valor: 4089.6, unidad: '€/m²', lugar: 'Madrid', tipo_lugar: 'comunidad' }, 'cierta'],
  ['2026-12-04', 'a 996,6 €/m² en Extremadura', { dato: 'precio de la vivienda por metro cuadrado', valor: 996.6, unidad: '€/m²', lugar: 'Extremadura' }, 'cierta'],
  ['2026-12-08', 'En octubre de 2026, el alquiler que piden los anuncios de Fotocasa fue de 14,42 €/m² al mes', { dato: 'alquiler', valor: 14.42, unidad: '€/m² al mes', periodo: 'octubre de 2026', fuente_citada: 'Fotocasa' }, 'cierta'],
  ['2026-12-08', 'un 3,0 % más que un año antes', { dato: 'alquiler', fuente_citada: 'Fotocasa', periodo: '2026-10', ...V('sube', 3, '%', 'un año antes') }, 'cierta'],
  ['2026-12-08', 'El máximo se alcanzó en junio de 2026, con 14,79 €/m² al mes', { dato: 'alquiler', valor: 14.79, unidad: '€/m² al mes', periodo: 'junio de 2026', fuente_citada: 'Fotocasa' }, 'cierta'],
  ['2026-12-08', 'Por comunidades, va de 7,66 €/m² al mes en Extremadura', { dato: 'alquiler', valor: 7.66, unidad: '€/m² al mes', lugar: 'Extremadura', fuente_citada: 'Fotocasa' }, 'cierta'],
  ['2026-12-08', 'a 21,62 €/m² al mes en la Comunidad de Madrid', { dato: 'alquiler', valor: 21.62, unidad: '€/m² al mes', lugar: 'Comunidad de Madrid', fuente_citada: 'Fotocasa' }, 'cierta'],
  ['2026-12-01', 'En septiembre de 2026 se vendieron 54.548 viviendas en España', { dato: 'compraventas de vivienda', valor: 54548, unidad: 'viviendas', periodo: 'septiembre de 2026' }, 'cierta'],
  ['2026-12-01', 'un 13,4 % menos que en septiembre de 2025, cuando fueron 63.018 viviendas', { dato: 'compraventas de vivienda', periodo: '2026-09', ...V('baja', 13.4, '%', 'septiembre de 2025') }, 'cierta'],
  ['2026-12-01', 'cuando fueron 63.018 viviendas', { dato: 'compraventas de vivienda', valor: 63018, unidad: 'viviendas', periodo: '2025-09' }, 'cierta'],
  ['2026-12-01', 'Por comunidades, Andalucía registró la cifra más alta, con 11.115 viviendas', { dato: 'compraventas de vivienda', valor: 11115, unidad: 'viviendas', lugar: 'Andalucía', periodo: '2026-09' }, 'cierta'],
  ['2026-12-01', 'En septiembre de 2026 se firmaron 46.469 hipotecas sobre viviendas', { dato: 'hipotecas sobre viviendas', valor: 46469, unidad: 'hipotecas', periodo: '2026-09' }, 'cierta'],
  ['2026-12-01', 'la cifra queda lejos del máximo de 129.128 hipotecas de septiembre de 2005', { dato: 'hipotecas', valor: 129128, unidad: 'hipotecas', periodo: 'septiembre de 2005' }, 'cierta'],
  ['2026-12-01', 'Los juzgados practicaron 4.474 lanzamientos en el segundo trimestre de 2026', { dato: 'desahucios', valor: 4474, unidad: 'lanzamientos', periodo: '2026-T2' }, 'cierta'],
  ['2026-12-01', 'un 35,7 % menos que un año antes (6.960 lanzamientos)', { dato: 'desahucios', ...V('baja', 35.7, '%', 'un año antes') }, 'cierta'],
  // --- Población (1 y 5-12-2026) ---
  ['2026-12-01', 'España tenía 49,9 millones de residentes el 1 de octubre de 2026', { dato: 'población', valor: 49.9, unidad: 'millones de residentes', periodo: '1 de octubre de 2026' }, 'cierta'],
  ['2026-12-01', 'Son un 0,8 % más que hace un año', { dato: 'población', ...V('sube', 0.8, '%', 'hace un año') }, 'cierta'],
  ['2026-12-01', 'A 1 de enero de 2026, Andalucía era la comunidad más poblada, con 8,8 millones de personas', { dato: 'población', valor: 8.8, unidad: 'millones de personas', lugar: 'Andalucía', periodo: '1 de enero de 2026' }, 'cierta'],
  ['2026-12-01', 'Ceuta la menos, con 84.129 personas', { dato: 'población', valor: 84129, unidad: 'personas', lugar: 'Ceuta', tipo_lugar: 'comunidad', periodo: '2026-01-01' }, 'cierta'],
  ['2026-12-01', 'En septiembre de 2026 nacieron en España 28.606 personas', { dato: 'nacimientos', valor: 28606, unidad: 'personas', periodo: 'septiembre de 2026' }, 'cierta'],
  ['2026-12-01', 'Son un 1,1 % más que en septiembre de 2025', { dato: 'nacimientos', periodo: '2026-09', ...V('sube', 1.1, '%', 'septiembre de 2025') }, 'cierta'],
  ['2026-12-05', 'El 1 de octubre de 2026, el 15,1 % de la población de España tenía nacionalidad extranjera', { dato: 'población extranjera', valor: 15.1, unidad: '% de la población', periodo: '1 de octubre de 2026' }, 'cierta'],
  ['2026-12-05', 'Es 0,5 puntos más que un año antes', { dato: 'población extranjera', ...V('sube', 0.5, 'puntos', 'un año antes') }, 'cierta'],
  ['2026-12-05', 'Baleares tenía el porcentaje más alto, con un 22,0 % de la población', { dato: 'población extranjera', valor: 22, unidad: '% de la población', lugar: 'Baleares', periodo: '2026-01-01' }, 'cierta'],
  // --- Desigualdad, pensiones y servicios (3, 4 y 7-12-2026) ---
  ['2026-12-07', 'En 2025, el 25,7 % de la población estaba en riesgo de pobreza o exclusión', { dato: 'riesgo de pobreza o exclusión', valor: 25.7, unidad: '%', periodo: '2025' }, 'cierta'],
  ['2026-12-07', 'Son 0,1 puntos menos que en 2024', { dato: 'riesgo de pobreza', periodo: '2025', ...V('baja', 0.1, 'puntos', '2024') }, 'cierta'],
  ['2026-12-07', 'España supera la media de la UE (20,9 %)', { dato: 'riesgo de pobreza', valor: 20.9, unidad: '%', lugar: 'UE' }, 'cierta'],
  ['2026-12-07', 'Por comunidades, va del 14,7 % del País Vasco', { dato: 'riesgo de pobreza', valor: 14.7, unidad: '%', lugar: 'País Vasco' }, 'cierta'],
  ['2026-12-07', 'En 2024, las mujeres ganaron por hora un 7,3 % menos que los hombres', { dato: 'brecha salarial', valor: 7.3, unidad: '%', periodo: '2024' }, 'cierta'],
  ['2026-12-03', 'La pensión media fue de 1.379,05 €/mes en noviembre de 2026', { dato: 'pensión media', valor: 1379.05, unidad: '€/mes', periodo: 'noviembre de 2026' }, 'cierta'],
  ['2026-12-03', 'Es un 4,7 % más que hace un año', { dato: 'pensión media', ...V('sube', 4.7, '%', 'hace un año') }, 'cierta'],
  ['2026-12-03', 'Por comunidades autónomas, va de 1.690,78 €/mes en País Vasco', { dato: 'pensión media', valor: 1690.78, unidad: '€/mes', lugar: 'País Vasco' }, 'cierta'],
  ['2026-12-03', 'En noviembre de 2026 la Seguridad Social pagó 10,6 millones de pensiones contributivas', { dato: 'número de pensiones', valor: 10.6, unidad: 'millones de pensiones', periodo: '2026-11' }, 'cierta'],
  ['2026-12-04', 'La espera media para operarse en la sanidad pública era de 124 días en junio de 2026', { dato: 'lista de espera quirúrgica', valor: 124, unidad: 'días', periodo: 'junio de 2026' }, 'cierta'],
  ['2026-12-04', 'la espera iba de 176 días en Andalucía', { dato: 'espera para operarse', valor: 176, unidad: 'días', lugar: 'Andalucía', periodo: '2026-06' }, ['coincide', 'coincide_dato_superado', 'sin_dato']],
  ['2026-12-01', 'En el segundo trimestre de 2026 hubo 49,9 infracciones por 1.000 habitantes', { dato: 'tasa de criminalidad', valor: 49.9, unidad: 'infracciones por 1.000 habitantes', periodo: '2026-T2' }, 'cierta'],
  ['2026-12-01', 'En 2024 se registraron 0,72 homicidios intencionados por cada 100.000 habitantes', { dato: 'homicidios', valor: 0.72, unidad: 'por 100.000 habitantes', periodo: '2024' }, 'cierta'],
  ['2026-12-04', 'En 2025 murieron 614 personas en accidentes de trabajo durante la jornada', { dato: 'accidentes de trabajo mortales', valor: 614, unidad: 'personas', periodo: '2025' }, 'cierta'],
  ['2026-12-04', 'un 9,6 % menos que en 2024, cuando fueron 679 personas', { dato: 'accidentes de trabajo mortales', periodo: '2025', ...V('baja', 9.6, '%', '2024') }, 'cierta'],
  // --- Energía y turismo (2, 6, 7 y 8-12-2026) ---
  ['2026-12-06', 'El precio medio de la gasolina 95, con impuestos, fue de 1,497 €/litro el 30 de noviembre de 2026', { dato: 'gasolina 95', valor: 1.497, unidad: '€/litro', periodo: '30 de noviembre de 2026' }, 'cierta'],
  ['2026-12-06', 'Es un 0,9 % más que hace un año, cuando costaba 1,484 €/litro', { dato: 'gasolina 95', ...V('sube', 0.9, '%', 'hace un año') }, 'cierta'],
  ['2026-12-08', 'El 8 de diciembre de 2026, el precio medio de la electricidad en el mercado mayorista peninsular fue de 216,93 €/MWh', { dato: 'precio de la electricidad en el mercado mayorista', valor: 216.93, unidad: '€/MWh', periodo: '8 de diciembre de 2026' }, 'cierta'],
  ['2026-12-08', 'un 292,1 % más que un año antes (55,32 €/MWh)', { dato: 'precio de la electricidad en el mercado mayorista', periodo: '2026-12-08', ...V('sube', 292.1, '%', 'un año antes') }, 'cierta'],
  ['2026-12-07', 'En septiembre de 2026, el 51,1 % de la electricidad generada en España salió de fuentes renovables', { dato: 'electricidad renovable', valor: 51.1, unidad: '% de la generación', periodo: 'septiembre de 2026' }, 'cierta'],
  ['2026-12-07', '2,5 puntos menos que un año antes', { dato: 'electricidad renovable', periodo: '2026-09', ...V('baja', 2.5, 'puntos', 'un año antes') }, 'cierta'],
  ['2026-12-06', 'Los embalses de España guardaban el 1 de diciembre de 2026 el 58,5 % de su capacidad', { dato: 'agua embalsada', valor: 58.5, unidad: '% de la capacidad', periodo: '1 de diciembre de 2026' }, 'cierta'],
  ['2026-12-06', '4,5 puntos más que un año antes', { dato: 'agua embalsada', ...V('sube', 4.5, 'puntos', 'un año antes') }, 'cierta'],
  ['2026-12-02', 'En octubre de 2026 entraron en España 13,8 millones de visitantes internacionales', { dato: 'visitantes internacionales', valor: 13.8, unidad: 'millones', periodo: 'octubre de 2026' }, 'cierta'],
  ['2026-12-02', 'Son un 3,6 % más que en octubre de 2025', { dato: 'visitantes internacionales', periodo: '2026-10', ...V('sube', 3.6, '%', 'octubre de 2025') }, 'cierta'],
  ['2026-12-02', 'El máximo de la serie se alcanzó en agosto de 2026, con 18,5 millones de personas', { dato: 'visitantes internacionales', valor: 18.5, unidad: 'millones de personas', periodo: 'agosto de 2026' }, 'cierta'],
  ['2026-12-08', 'En noviembre de 2026 había 3,5 millones de personas afiliadas al régimen de autónomos (RETA) el último día del mes', { dato: 'autónomos', valor: 3.5, unidad: 'millones de personas', periodo: '2026-11' }, 'cierta'],
  ['2026-12-04', 'España tenía 3,3 millones de empresas activas, incluidos los autónomos, a 1 de enero de 2025', { dato: 'empresas activas', valor: 3.3, unidad: 'millones de empresas', periodo: '1 de enero de 2025' }, 'cierta'],

  // --- Titulares de prensa (5 a 8-12-2026) ---
  ['2026-12-08', 'El Euríbor sube al 3,314%: cuánto sube la cuota de las hipotecas en la Comunitat Valenciana', { dato: 'euríbor', valor: 3.314, unidad: '%' }, 'cierta'],
  ['2026-12-08', 'Melilla gana 1.082 habitantes en un año y llega a 87.067', { dato: 'población', valor: 87067, unidad: 'habitantes', lugar: 'Melilla' }, ['coincide', 'coincide_dato_superado', 'no_comparable', 'sin_dato']],
  ['2026-12-08', 'Melilla gana 1.082 habitantes en un año y llega a 87.067', { dato: 'población', lugar: 'Melilla', ...V('sube', 1082, 'habitantes', 'un año') }, ['coincide', 'coincide_dato_superado', 'no_comparable', 'sin_dato']],
  ['2026-12-07', 'Huesca rozaba los 56.000 habitantes a comienzos de este año', { dato: 'población', valor: 56000, unidad: 'habitantes', lugar: 'Huesca', tipo_lugar: 'municipio', periodo: '1 de enero de 2026', matiz: 'aproximada' }, ['coincide', 'coincide_dato_superado', 'no_comparable', 'sin_dato']],
  ['2026-12-05', 'Los 60.000 habitantes que acaba de superar Ávila no llenarían el Bernabéu', { dato: 'población', valor: 60000, unidad: 'habitantes', lugar: 'Ávila', tipo_lugar: 'municipio', matiz: 'mas_de' }, ['coincide', 'coincide_dato_superado', 'no_comparable', 'sin_dato']],
  ['2026-12-07', 'Mérida queda a un paso de rebajar la cifra de los 4.000 desempleados', { dato: 'paro registrado', valor: 4000, unidad: 'personas', lugar: 'Mérida', matiz: 'aproximada' }, ['coincide', 'coincide_dato_superado', 'no_comparable', 'sin_dato']],
  ['2026-12-06', 'La esperanza de vida en Melilla aumenta a los 81,5 años en este siglo, pero sigue a la cola de España', { dato: 'esperanza de vida', valor: 81.5, unidad: 'años', lugar: 'Melilla' }, ['coincide', 'coincide_dato_superado', 'no_comparable', 'sin_dato']],
  ['2026-12-07', 'España es el cuarto país de la Unión Europea con mayor pobreza energética: un 15,9% de las familias no pueden calentar su casa en invierno', { dato: 'hogares que no pueden calentar su casa', valor: 15.9, unidad: '%' }, ['coincide', 'coincide_dato_superado', 'no_comparable', 'sin_dato']],
  ['2026-12-08', 'Casi 27.000 millones de euros, el impacto de los 38 millones de turistas que visitan Andalucía', { dato: 'turistas', valor: 38, unidad: 'millones', lugar: 'Andalucía' }, ['no_comparable', 'sin_dato']],
  ['2026-12-08', 'Récord de maternidad a partir de los 50 en España con 311 nacimientos en 2025', { dato: 'nacimientos de madres de 50 años o más', valor: 311, unidad: 'nacimientos', periodo: '2025' }, ['no_comparable', 'sin_dato']],
  ['2026-12-07', 'Hernández de Cos reivindica ante la Eurocámara el objetivo del 2% con la inflación comunitaria en el 3,7%', { dato: 'inflación', valor: 3.7, unidad: '%', lugar: 'UE' }, ['coincide', 'coincide_dato_superado', 'no_comparable', 'sin_dato']],
  ['2026-12-07', 'El PIB de la eurozona sube un 0,4% el tercer trimestre', { dato: 'PIB', lugar: 'eurozona', periodo: '2026-T3', ...V('sube', 0.4, '%', 'trimestre anterior') }, ['no_comparable', 'sin_dato']],
  // Lo que una frase no deja cotejar: el asistente lo marca como «otra».
  ['2026-12-06', 'Precio de la luz hoy, domingo 6 de diciembre, por horas: el megavatio supera los 240 euros y toca mínimos al mediodía', { dato: 'precio de la luz', tipo: 'otra' }, ['no_comprobable']],
  ['2026-12-06', 'Madrid prevé cerrar el año con la visita de más de 9,5 millones de turistas', { dato: 'turistas', lugar: 'Madrid', tipo: 'otra' }, ['no_comprobable']],
  ['2026-12-07', 'La tasa de paro tenía la segunda más alta de los 27 países de la UE', { dato: 'tasa de paro', tipo: 'otra' }, ['no_comprobable']],
];

// Las mismas frases con la cifra cambiada, nombrando la serie por su identificador: aquí sí tiene que decir «no coincide».
export const CAMBIADAS = [
  ['2026-12-07', 'La tasa de paro fue del 12,18 % en el tercer trimestre de 2026', { dato: 'tasa-paro', valor: 12.18, unidad: '%', periodo: '2026-T3' }],
  ['2026-12-07', 'La tasa de paro es del 14 %', { dato: 'tasa de paro', valor: 14, unidad: '%' }],
  ['2026-12-02', 'En noviembre de 2026 había 3,4 millones de personas en paro registrado', { dato: 'paro registrado', valor: 3.4, unidad: 'millones de personas', periodo: '2026-11' }],
  ['2026-12-02', 'Son un 5,3 % menos que un año antes', { dato: 'paro-registrado', ...V('baja', 5.3, '%', 'un año antes') }],
  ['2026-12-01', 'La inflación subyacente fue del 4,6 % en noviembre de 2026', { dato: 'inflación subyacente', valor: 4.6, unidad: '%', periodo: '2026-11' }],
  ['2026-12-07', 'La deuda era del 91,4 % del PIB en el segundo trimestre de 2026', { dato: 'deuda-pib', valor: 91.4, unidad: '% del PIB', periodo: '2026-T2' }],
  ['2026-12-01', 'El euríbor se situó en el 2,3 % en noviembre de 2026', { dato: 'euríbor', valor: 2.3, unidad: '%', periodo: '2026-11' }],
  ['2026-12-01', 'España tenía 47 millones de residentes el 1 de octubre de 2026', { dato: 'población', valor: 47, unidad: 'millones de residentes', periodo: '1 de octubre de 2026' }],
  ['2026-12-03', 'La pensión media fue de 1.579 €/mes en noviembre de 2026', { dato: 'pensión media', valor: 1579, unidad: '€/mes', periodo: '2026-11' }],
  ['2026-12-07', 'La tasa de paro de Andalucía es del 20,5 %', { dato: 'tasa-paro', valor: 20.5, unidad: '%', lugar: 'Andalucía' }],
  ['2026-12-08', 'El salario medio anual fue de 35.000 € en 2024', { dato: 'salario medio anual', valor: 35000, unidad: 'euros', periodo: '2024' }],
  ['2026-12-07', 'La tasa de paro sube 0,27 puntos en un año', { dato: 'tasa-paro', ...V('sube', 0.27, 'puntos', 'un año antes') }],
];
