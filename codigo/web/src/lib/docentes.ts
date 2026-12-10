// Actividades de clase de /docentes/: el texto de cada una (nivel, saber del currículo, pasos, preguntas y su respuesta
// modelo). Lo comparten las páginas y el servidor MCP (`actividades_de_clase`), así que no lee ficheros ni
// lleva cifras: las cifras de las soluciones salen de las series al compilar la página, siempre con su periodo.
// Los saberes básicos se copian tal cual del BOE: Real Decreto 243/2022 (Bachillerato) y 217/2022 (ESO).

export type Pregunta = { pregunta: string; respuesta: string };
/** Grupo de cursos para los filtros de la portada. */
export type Grupo = 'eso12' | 'eso34' | 'bach' | 'fp' | 'todos';
export const GRUPOS: { id: Grupo; nombre: string }[] = [
  { id: 'eso12', nombre: '1.º y 2.º de ESO' }, { id: 'eso34', nombre: '3.º y 4.º de ESO' }, { id: 'bach', nombre: 'Bachillerato' }, { id: 'fp', nombre: 'FP' }, { id: 'todos', nombre: 'Cualquier curso' },
];
export type Actividad = {
  id: string;
  /** Número en el catálogo del plan (1-40): ordena la lista. */
  num: number;
  grupo: Grupo;
  titulo: string;
  tema: string;
  nivel: string;
  materia: string;
  /** Saber básico del currículo estatal, copiado del BOE, y la norma de la que sale. */
  saber: { texto: string; norma: string; url: string };
  minutos: number;
  objetivo: string;
  pasos: { texto: string; minutos: number }[];
  preguntas: Pregunta[];
  indicadores: string[];
  /** Errores habituales del alumnado y variantes más fácil y más difícil (de `DIDACTICA`). */
  errores?: string[];
  facil?: string;
  dificil?: string;
};

export const RD_ESO = { norma: 'Real Decreto 217/2022 (ESO), saberes básicos', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-4975' };
export const RD_BACHILLERATO = { norma: 'Real Decreto 243/2022 (Bachillerato), saberes básicos', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-5521' };

export const ACTIVIDADES: Actividad[] = [
  {
    id: 'precios',
    num: 18,
    grupo: 'bach',
    titulo: '¿Ha subido tu dinero más que los precios?',
    tema: 'inflación y poder adquisitivo',
    nivel: '1.º de Bachillerato',
    materia: 'Economía',
    saber: { texto: 'La política monetaria y la estabilidad de precios. […] La inflación: teorías explicativas.', ...RD_BACHILLERATO },
    minutos: 50,
    objetivo: 'Distinguir entre subir en euros y ganar poder de compra, y calcular una variación real.',
    pasos: [
      { texto: 'En grupos, anotad la inflación del último mes publicado y su periodo. Explicad con vuestras palabras qué significa.', minutos: 10 },
      { texto: 'Buscad cuánto ha subido en un año el salario mínimo y la pensión media, en el mismo mes que la inflación (en la ficha, tabla «Todos los datos»).', minutos: 10 },
      { texto: 'Calculad la variación real: (1 + subida de la cuantía) ÷ (1 + inflación) − 1. ¿Se puede comprar más o menos que hace un año?', minutos: 15 },
      { texto: 'En la página de la inflación, apartado «Según el hogar», cada grupo elige un tipo de hogar (por ejemplo «Menos de 30 años», «Pareja con dos hijos» o «65 años o más») y compara su inflación con la general.', minutos: 15 },
    ],
    preguntas: [
      { pregunta: '¿Por qué el periodo del dato es tan importante como la cifra?', respuesta: 'Porque la cifra cambia cada mes: un «4 %» sin decir de cuándo no se puede comparar ni comprobar. Además, las fuentes revisan sus datos, y el periodo dice qué dato se está usando.' },
      { pregunta: 'Si los precios suben un 3 % y tu sueldo un 2 %, ¿eres más rico o más pobre? ¿Por qué?', respuesta: 'Más pobre en términos reales, aunque tengas más euros: (1,02 ÷ 1,03) − 1 ≈ −1,0 %. Con el sueldo nuevo se compra un 1 % menos que con el de hace un año.' },
      { pregunta: '¿Por qué la inflación de cada hogar puede ser distinta de la del IPC?', respuesta: 'Porque cada hogar reparte su gasto de forma distinta. Si un tipo de hogar gasta más en lo que más ha subido, su inflación es mayor. El IPC usa la cesta media de todos los hogares.' },
      { pregunta: '¿Sube la pensión de cada pensionista lo mismo que la pensión media?', respuesta: 'No. La media sube también porque las pensiones que empiezan a cobrarse son más altas que las que dejan de cobrarse (efecto composición). Lo que sube cada pensión contributiva lo fija una norma: la revalorización anual.' },
    ],
    indicadores: ['ipc-general', 'salario-minimo', 'pension-media'],
  },
  {
    id: 'paro',
    num: 19,
    grupo: 'bach',
    titulo: 'El paro de tu provincia',
    tema: 'mercado de trabajo',
    nivel: '1.º de Bachillerato y FP (Itinerario personal para la empleabilidad)',
    materia: 'Economía',
    saber: { texto: 'Economía laboral. El funcionamiento y las tendencias de los mercados de trabajo. Tipos de desempleo.', ...RD_BACHILLERATO },
    minutos: 50,
    objetivo: 'Leer una tasa de paro, situar la de tu provincia frente a España y la UE, y entender por qué el paro juvenil es distinto.',
    pasos: [
      { texto: 'Definid población activa, ocupados y parados. ¿Quién cuenta como parado en la EPA?', minutos: 10 },
      { texto: 'Buscad la tasa de paro de España, la de la UE y la de vuestra provincia, cada una con su periodo. Para comparar España y la UE, usad el mismo trimestre.', minutos: 15 },
      { texto: 'Mirad la gráfica de la tasa de paro: ¿en qué años fue más alta? Anotad el máximo y el mínimo de la serie y su periodo.', minutos: 10 },
      { texto: 'Comparad con la tasa de paro de los menores de 25 años y proponed dos preguntas que os gustaría responder con más datos, sin dar causas por supuestas.', minutos: 15 },
    ],
    preguntas: [
      { pregunta: '¿Por qué la tasa de paro (EPA) y el paro registrado (SEPE) no dan la misma cifra?', respuesta: 'Miden cosas distintas. La EPA es una encuesta del INE que usa la definición internacional de parado (sin trabajo, lo busca y está disponible). El paro registrado cuenta a quienes se apuntan como demandantes en las oficinas de empleo.' },
      { pregunta: '¿Qué diferencia hay entre «el paro baja» y «hay más empleo»?', respuesta: 'El paro puede bajar porque hay menos personas buscando trabajo, sin que haya más ocupados. Para saber si hay más empleo hay que mirar el número de ocupados o de afiliados.' },
      { pregunta: '¿En qué puesto está tu provincia?', respuesta: 'Depende de la provincia: la clasificación completa está en la ficha de la tasa de paro. La solución da los dos extremos del último trimestre.' },
    ],
    indicadores: ['tasa-paro', 'tasa-paro-juvenil'],
  },
  {
    id: 'estado',
    num: 20,
    grupo: 'bach',
    titulo: '¿Cuánto debe el Estado y de dónde saca el dinero?',
    tema: 'sector público',
    nivel: '1.º de Bachillerato',
    materia: 'Economía',
    saber: { texto: 'La política fiscal. El estado del bienestar y su financiación. […] El déficit público, la deuda pública y sus efectos.', ...RD_BACHILLERATO },
    minutos: 50,
    objetivo: 'Distinguir déficit y deuda, leer magnitudes en porcentaje del PIB y comparar España con la UE.',
    pasos: [
      { texto: 'Explicad la diferencia entre déficit (lo que falta en un año) y deuda (lo acumulado). Usad el ejemplo de una familia.', minutos: 10 },
      { texto: 'Anotad ingresos y gasto públicos en % del PIB del último año. Restadlos: ¿coincide con el déficit publicado?', minutos: 10 },
      { texto: 'Comparad la deuda y la presión fiscal de España con la media de la UE, en el mismo periodo.', minutos: 15 },
      { texto: 'Debate guiado: ¿qué preguntas habría que hacerse antes de decir si una deuda es «mucha»? (tipo de interés, plazo, crecimiento).', minutos: 15 },
    ],
    preguntas: [
      { pregunta: '¿Puede bajar la deuda en % del PIB aunque el Estado tenga déficit? ¿Cómo?', respuesta: 'Sí, si el PIB nominal (con la inflación) crece más deprisa que la deuda: la deuda sube en euros, pero pesa menos frente al tamaño de la economía.' },
      { pregunta: '¿Por qué se mide en porcentaje del PIB y no solo en euros?', respuesta: 'Para tener en cuenta el tamaño de la economía: la misma deuda en euros pesa mucho menos en una economía grande que en una pequeña. Así se puede comparar entre países y entre años con precios distintos.' },
      { pregunta: '¿Qué parte de los ingresos públicos son impuestos y cotizaciones?', respuesta: 'La presión fiscal (impuestos y cotizaciones sociales en % del PIB) dividida entre los ingresos públicos en % del PIB, del mismo año. El resto son otros ingresos, como rentas de la propiedad o ventas.' },
    ],
    indicadores: ['deuda-pib', 'deficit-pib', 'ingresos-publicos-pib', 'gasto-publico-pib', 'presion-fiscal'],
  },
  {
    id: 'tu-municipio',
    num: 1,
    grupo: 'eso12',
    titulo: 'Tu municipio en cinco cifras',
    tema: 'población y territorio',
    nivel: '1.º y 2.º de ESO',
    materia: 'Geografía e Historia',
    saber: { texto: 'Desafíos demográficos en el mundo actual. Causalidad y comparación en el estudio de la diversidad social y cultural y de las estructuras demográficas a distintas escalas (local, regional, nacional, europea y planetaria).', ...RD_ESO },
    minutos: 50,
    objetivo: 'Buscar cinco datos oficiales de tu municipio, con su periodo, y compararlos con los de España.',
    pasos: [
      { texto: 'Cada alumno busca su municipio en la web (buscador de la cabecera) y abre su ficha.', minutos: 5 },
      { texto: 'Anotad cinco cifras con su periodo: habitantes, edad media, porcentaje de mayores de 65 años, renta media por persona y paro registrado.', minutos: 15 },
      { texto: 'Buscad las mismas cifras de España y escribid si vuestro municipio está por encima o por debajo.', minutos: 15 },
      { texto: 'Juntad en la pizarra los municipios de toda la clase: ¿cuál es el más poblado? ¿y el más envejecido?', minutos: 15 },
    ],
    preguntas: [
      { pregunta: '¿Por qué hay que escribir el año de cada cifra?', respuesta: 'Porque cada dato se publica en una fecha distinta: la población del padrón, la renta o el paro no son del mismo año. Sin el año no se sabe si dos cifras se pueden comparar.' },
      { pregunta: '¿Por qué el paro registrado de un municipio se da en personas y no en porcentaje?', respuesta: 'Porque la tasa de paro sale de la EPA, una encuesta que no tiene muestra suficiente para cada municipio. El paro registrado cuenta a las personas apuntadas en las oficinas de empleo, y eso sí existe por municipio.' },
      { pregunta: 'Si tu municipio tiene más mayores de 65 años que España, ¿qué servicios crees que necesitará más? ¿Qué dato lo comprobaría?', respuesta: 'Respuesta abierta. Lo importante es que propongan un dato para comprobarlo (plazas de residencia, centros de salud, transporte) y no den la conclusión por segura.' },
    ],
    indicadores: ['poblacion', 'edad-media', 'mayores-65-pct', 'renta-media', 'paro-registrado'],
  },
  {
    id: 'despoblacion',
    num: 2,
    grupo: 'eso12',
    titulo: 'Pueblos que se vacían',
    tema: 'despoblación',
    nivel: '1.º y 2.º de ESO',
    materia: 'Geografía e Historia',
    saber: { texto: 'Aglomeraciones urbanas y ruralidad. La despoblación y el sostenimiento del mundo rural.', ...RD_ESO },
    minutos: 50,
    objetivo: 'Medir cuántos municipios pierden habitantes y cuántos son muy pequeños, y situar el tuyo.',
    pasos: [
      { texto: 'Explicad qué es el padrón municipal y cada cuánto se publica.', minutos: 5 },
      { texto: 'En la ficha de vuestro municipio, mirad la gráfica de la población: ¿ha crecido o ha bajado en los últimos diez años? Calculad el cambio en porcentaje.', minutos: 15 },
      { texto: 'Haced lo mismo con dos municipios de vuestra provincia: uno grande y uno pequeño.', minutos: 15 },
      { texto: 'Comparad con el dato de toda España de la solución: ¿qué parte de los municipios pierde habitantes?', minutos: 15 },
    ],
    preguntas: [
      { pregunta: 'Si un pueblo pasa de 500 a 450 habitantes, ¿cuánto ha bajado en porcentaje?', respuesta: 'Un 10 %: (450 − 500) ÷ 500 = −0,10.' },
      { pregunta: '¿Puede crecer la población de España y a la vez perder habitantes la mayoría de los municipios?', respuesta: 'Sí. Si los municipios que crecen son grandes, ganan más personas de las que pierden muchos municipios pequeños juntos.' },
      { pregunta: '¿Qué datos necesitarías para saber por qué se va la gente de un pueblo?', respuesta: 'Respuesta abierta: edad de la población, empleo, servicios, vivienda, transporte. Los datos de población dicen cuánto cambia, no por qué.' },
    ],
    indicadores: ['poblacion'],
  },
  {
    id: 'alquiler-media-mediana',
    num: 4,
    grupo: 'eso12',
    titulo: 'Media, mediana y moda con el alquiler de las provincias',
    tema: 'estadística y vivienda',
    nivel: '1.º y 2.º de ESO',
    materia: 'Matemáticas',
    saber: { texto: 'Medidas de localización: interpretación y cálculo con apoyo tecnológico en situaciones reales.', ...RD_ESO },
    minutos: 50,
    objetivo: 'Calcular la media y la mediana de un conjunto de datos reales y entender por qué no coinciden.',
    pasos: [
      { texto: 'Abrid la ficha del alquiler de un piso de 80 m², según el Índice Inmobiliario Fotocasa, y descargad la tabla por provincias en CSV.', minutos: 10 },
      { texto: 'Con la hoja de cálculo, ordenad las provincias de mayor a menor y calculad la media (PROMEDIO) y la mediana (MEDIANA).', minutos: 15 },
      { texto: 'Agrupad los precios en tramos de 200 € y contad cuántas provincias caen en cada uno: el tramo con más provincias es la clase modal.', minutos: 15 },
      { texto: 'Quitad las dos provincias más caras y volved a calcular la media y la mediana. ¿Cuál cambia más?', minutos: 10 },
    ],
    preguntas: [
      { pregunta: '¿Por qué la media sale más alta que la mediana?', respuesta: 'Porque unas pocas provincias tienen alquileres mucho más altos que el resto y tiran de la media hacia arriba. La mediana solo mira el valor del centro.' },
      { pregunta: '¿Por qué no tiene sentido buscar la moda de los precios uno a uno?', respuesta: 'Porque casi ningún precio se repite exactamente. Con datos continuos se agrupan en tramos y se busca el tramo más frecuente (clase modal).' },
      { pregunta: 'Para describir «el alquiler típico» de España, ¿qué usarías, la media o la mediana?', respuesta: 'La mediana describe mejor el caso típico cuando hay valores extremos. Lo correcto es decir cuál se usa y de qué periodo es.' },
    ],
    indicadores: ['alquiler-piso-fotocasa'],
  },
  {
    id: 'elegir-grafico',
    num: 5,
    grupo: 'eso12',
    titulo: '¿Barras, líneas o mapa? Elegir el gráfico adecuado',
    tema: 'gráficos estadísticos',
    nivel: '1.º y 2.º de ESO',
    materia: 'Matemáticas',
    saber: { texto: 'Gráficos estadísticos: representación mediante diferentes tecnologías (calculadora, hoja de cálculo, aplicaciones..) y elección del más adecuado.', ...RD_ESO },
    minutos: 50,
    objetivo: 'Elegir el gráfico que mejor cuenta cada tipo de dato: una evolución, una comparación o un reparto por territorios.',
    pasos: [
      { texto: 'Repartid tres datos entre los grupos: la inflación mes a mes, la tasa de paro por comunidad y la población por provincia.', minutos: 5 },
      { texto: 'Cada grupo decide qué gráfico usaría (líneas, barras o mapa) y lo justifica por escrito.', minutos: 15 },
      { texto: 'Con la gráfica a medida de la web o una hoja de cálculo, cada grupo dibuja su gráfico con título, unidades, periodo y fuente.', minutos: 20 },
      { texto: 'Puesta en común: ¿qué gráfico no funcionaría y por qué?', minutos: 10 },
    ],
    preguntas: [
      { pregunta: '¿Qué gráfico usarías para ver cómo cambia la inflación mes a mes? ¿Por qué?', respuesta: 'Uno de líneas: muestra la evolución en el tiempo, con los meses en el eje horizontal.' },
      { pregunta: '¿Y para comparar la tasa de paro de las comunidades en un mismo trimestre?', respuesta: 'Uno de barras ordenadas de mayor a menor, o un mapa si interesa ver dónde están. Una línea no tiene sentido porque las comunidades no siguen un orden.' },
      { pregunta: '¿Qué cuatro cosas no pueden faltar en ningún gráfico?', respuesta: 'Título, unidades, periodo y fuente.' },
    ],
    indicadores: ['ipc-general', 'tasa-paro', 'poblacion'],
  },
  {
    id: 'porcentajes',
    num: 6,
    grupo: 'eso12',
    titulo: 'Porcentajes que engañan: subir un 10 % y bajar un 10 %',
    tema: 'porcentajes',
    nivel: '1.º y 2.º de ESO',
    materia: 'Matemáticas',
    saber: { texto: 'Situaciones de proporcionalidad en diferentes contextos: análisis y desarrollo de métodos para la resolución de problemas (aumentos y disminuciones porcentuales, rebajas y subidas de precios, impuestos, escalas, cambio de divisas, velocidad y tiempo, etc.).', ...RD_ESO },
    minutos: 50,
    objetivo: 'Calcular aumentos y disminuciones porcentuales encadenados y distinguir puntos de porcentaje.',
    pasos: [
      { texto: 'Un producto de 100 € sube un 10 % y luego baja un 10 %. ¿Cuánto cuesta al final? Calculadlo antes de mirar la solución.', minutos: 10 },
      { texto: 'Con la ficha de la inflación, anotad la del último mes y la del mismo mes del año anterior. ¿Cuántos puntos ha cambiado? ¿Y en qué porcentaje?', minutos: 15 },
      { texto: 'Con la tasa de paro: si pasa del 10 % al 11 %, ¿ha subido un 1 % o un 10 %? Escribid las dos frases correctas.', minutos: 15 },
      { texto: 'Buscad en una noticia una subida en porcentaje y comprobad si habla de puntos o de porcentaje.', minutos: 10 },
    ],
    preguntas: [
      { pregunta: '¿Por qué subir un 10 % y bajar un 10 % no deja el precio igual?', respuesta: 'Porque el 10 % de bajada se calcula sobre un precio más alto: 100 × 1,10 = 110 y 110 × 0,90 = 99 €. Queda un 1 % por debajo.' },
      { pregunta: 'Si el paro pasa del 10 % al 11 %, ¿cuánto ha subido?', respuesta: 'Un punto porcentual, que es un 10 % más que antes (1 ÷ 10). Las dos frases son correctas si se dice cuál se usa.' },
      { pregunta: '¿Qué porcentaje hay que subir para recuperar una bajada del 20 %?', respuesta: 'Un 25 %: 80 × 1,25 = 100.' },
    ],
    indicadores: ['ipc-general', 'tasa-paro'],
  },
  {
    id: 'dispersion-paro',
    num: 9,
    grupo: 'eso34',
    titulo: 'Dispersión: ¿en qué comunidad se parecen más sus provincias?',
    tema: 'estadística y empleo',
    nivel: '3.º de ESO',
    materia: 'Matemáticas',
    saber: { texto: 'Variabilidad: interpretación y cálculo, con apoyo tecnológico, de medidas de dispersión en situaciones reales.', ...RD_ESO },
    minutos: 50,
    objetivo: 'Calcular el rango y la desviación típica de la tasa de paro de las provincias de cada comunidad y comparar su dispersión.',
    pasos: [
      { texto: 'Descargad en CSV la tasa de paro por provincias del último trimestre (ficha de la tasa de paro).', minutos: 5 },
      { texto: 'Cada grupo toma dos comunidades con varias provincias y calcula la media, el rango (máximo − mínimo) y la desviación típica (DESVEST.P).', minutos: 20 },
      { texto: 'Ordenad las comunidades de menor a mayor desviación típica en la pizarra.', minutos: 10 },
      { texto: 'Discutid: ¿una comunidad con la media alta tiene también más dispersión?', minutos: 15 },
    ],
    preguntas: [
      { pregunta: '¿Qué dice un rango grande?', respuesta: 'Que entre la provincia con más paro y la de menos de esa comunidad hay mucha distancia. Solo usa dos valores, así que un caso raro lo cambia mucho.' },
      { pregunta: '¿Por qué la desviación típica es mejor que el rango para medir la dispersión?', respuesta: 'Porque usa todos los valores, no solo los extremos: mide cuánto se separan, de media, de la media.' },
      { pregunta: '¿Por qué no se puede calcular la dispersión de Madrid o de Murcia?', respuesta: 'Porque son comunidades de una sola provincia: con un solo valor no hay dispersión.' },
    ],
    indicadores: ['tasa-paro'],
  },
  {
    id: 'regresion-renta-paro',
    num: 10,
    grupo: 'eso34',
    titulo: 'Nube de puntos y recta de regresión: renta y paro por provincia',
    tema: 'estadística bidimensional',
    nivel: '4.º de ESO',
    materia: 'Matemáticas',
    saber: { texto: 'Interpretación de la relación entre dos variables, valorando gráficamente con herramientas tecnológicas la pertinencia de realizar una regresión lineal. Ajuste lineal con herramientas tecnológicas.', ...RD_ESO },
    minutos: 100,
    objetivo: 'Dibujar la nube de puntos de dos variables reales, calcular la correlación y la recta de regresión, y explicar por qué correlación no es causa.',
    pasos: [
      { texto: 'Descargad en CSV la renta media por persona de las provincias y la tasa de paro por provincias. Usad el mismo año: la media de los cuatro trimestres del paro del año de la renta.', minutos: 20 },
      { texto: 'Juntad las dos columnas por provincia y dibujad la nube de puntos (renta en el eje X, paro en el Y).', minutos: 20 },
      { texto: 'Calculad el coeficiente de correlación (COEF.DE.CORREL) y la recta de regresión (PENDIENTE e INTERSECCION).', minutos: 25 },
      { texto: 'Buscad las provincias más alejadas de la recta y proponed qué otros datos ayudarían a entenderlas.', minutos: 20 },
      { texto: 'Escribid una conclusión de tres líneas que no diga que una cosa causa la otra.', minutos: 15 },
    ],
    preguntas: [
      { pregunta: '¿Qué significa que la correlación sea negativa?', respuesta: 'Que, en general, las provincias con más renta tienen menos paro: cuando una variable sube, la otra tiende a bajar. No dice cuál influye en cuál.' },
      { pregunta: '¿Por qué hay que usar el mismo año para las dos variables?', respuesta: 'Porque si no se comparan situaciones de momentos distintos: el paro de este trimestre con la renta de hace dos años.' },
      { pregunta: '¿Demuestra la nube de puntos que tener más renta baja el paro?', respuesta: 'No. La correlación no es causa: las dos pueden depender de otras cosas (la estructura productiva, la edad de la población…) o influirse en los dos sentidos.' },
    ],
    indicadores: ['renta-media', 'tasa-paro'],
  },
  {
    id: 'primer-presupuesto',
    num: 12,
    grupo: 'eso34',
    titulo: 'Mi primer presupuesto: sueldo neto, alquiler y precios',
    tema: 'finanzas personales',
    nivel: '4.º de ESO',
    materia: 'Economía y Emprendimiento',
    saber: { texto: 'Las finanzas personales y del proyecto emprendedor: control y gestión del dinero. Fuentes y control de ingresos y gastos.', ...RD_ESO },
    minutos: 50,
    objetivo: 'Pasar de sueldo bruto a neto, hacer un presupuesto mensual con el alquiler real y ver cuánto se lleva la vivienda.',
    pasos: [
      { texto: 'Con la calculadora «Tu sueldo neto» de la web, calculad el neto al mes de un sueldo igual al salario mínimo.', minutos: 10 },
      { texto: 'Anotad el alquiler de un piso de 80 m² en vuestra provincia, según el Índice Inmobiliario Fotocasa, y su periodo.', minutos: 10 },
      { texto: 'Haced un presupuesto mensual: vivienda, comida, transporte, suministros y ahorro. ¿Qué parte del sueldo se va en el alquiler?', minutos: 20 },
      { texto: 'Repetidlo para dos personas que comparten piso. ¿Cambia mucho?', minutos: 10 },
    ],
    preguntas: [
      { pregunta: '¿Qué diferencia hay entre sueldo bruto y neto?', respuesta: 'El bruto es lo que paga la empresa al trabajador antes de descuentos; el neto, lo que llega a la cuenta después de quitar las cotizaciones a la Seguridad Social y la retención del IRPF.' },
      { pregunta: '¿Por qué se dice que conviene no destinar más de un tercio del sueldo a la vivienda?', respuesta: 'Es una referencia habitual para que quede dinero para el resto de gastos y el ahorro. La Unión Europea cuenta como «sobrecarga» destinar más del 40 % de la renta disponible a la vivienda.' },
      { pregunta: '¿Por qué hay que decir de qué mes es el alquiler que usáis?', respuesta: 'Porque el precio de los anuncios cambia cada mes, y el sueldo y los precios también: el presupuesto solo vale para ese momento.' },
    ],
    indicadores: ['salario-minimo', 'alquiler-piso-fotocasa', 'ipc-general'],
  },
  {
    id: 'desigualdad',
    num: 14,
    grupo: 'eso34',
    titulo: 'Representar la desigualdad: el Gini y la ratio 80/20',
    tema: 'desigualdad',
    nivel: '3.º y 4.º de ESO',
    materia: 'Geografía e Historia',
    saber: { texto: 'Desigualdad e injusticia en el contexto local y global. Solidaridad, cohesión social y cooperación para el desarrollo.', ...RD_ESO },
    minutos: 50,
    objetivo: 'Entender dos medidas de la desigualdad de ingresos y comparar España con la Unión Europea en el mismo año.',
    pasos: [
      { texto: 'Con diez tarjetas que representan diez hogares y sus ingresos, ordenadlos y calculad cuánto tiene el 20 % de arriba frente al 20 % de abajo.', minutos: 15 },
      { texto: 'Leed qué es el índice de Gini en el glosario de la web: 0 es igualdad total; 100, que una sola persona lo tiene todo.', minutos: 10 },
      { texto: 'Anotad el Gini y la ratio 80/20 de España y de la UE, del mismo año, con su fuente.', minutos: 10 },
      { texto: 'Mirad la evolución en la gráfica: ¿ha subido o bajado la desigualdad desde el primer año de la serie? Anotad los años con el máximo y el mínimo.', minutos: 15 },
    ],
    preguntas: [
      { pregunta: '¿Qué significa una ratio 80/20 de 5?', respuesta: 'Que el 20 % de la población con más ingresos tiene, en total, cinco veces lo que tiene el 20 % con menos.' },
      { pregunta: '¿Mide el Gini de ingresos lo mismo que la desigualdad de riqueza?', respuesta: 'No. Los ingresos son lo que entra cada año (sueldos, pensiones, rentas); la riqueza es lo acumulado (viviendas, ahorros). La de riqueza suele ser mayor.' },
      { pregunta: '¿Qué otro dato añadirías para describir la desigualdad?', respuesta: 'Respuesta abierta si se justifica con un dato: por ejemplo, el riesgo de pobreza o exclusión (AROPE), la pobreza infantil o la desigualdad de riqueza.' },
    ],
    indicadores: ['gini', 'renta-s80-s20'],
  },
];

/** Ordenadas por su número de catálogo. */
/** Errores habituales y variantes de cada actividad. */
const DIDACTICA: Record<string, { errores: string[]; facil: string; dificil: string }> = {
  precios: {
    errores: ['Restar la inflación a la subida (2 % − 3 %) y dar el resultado como exacto: es una aproximación; la cuenta buena es (1,02 ÷ 1,03) − 1.', 'Comparar la subida del sueldo de un mes con la inflación de otro.', 'Tomar la subida de la pensión media como lo que sube la pensión de cada pensionista.'],
    facil: 'Solo el salario mínimo frente a la inflación, con la cuenta aproximada (subida menos inflación).',
    dificil: 'Calculad la variación real con la inflación del tipo de hogar de cada grupo, en vez de con la general.',
  },
  paro: {
    errores: ['Confundir la tasa de paro (un %) con el número de parados.', 'Comparar el último trimestre de España con otro distinto de la UE.', 'Restar dos porcentajes y llamar «por ciento» a lo que son puntos.'],
    facil: 'Solo España y tu provincia, sin la UE.',
    dificil: 'Calculad la tasa con los ocupados y los parados de la EPA y comparadla con la publicada.',
  },
  estado: {
    errores: ['Leer «101 % del PIB» como que se debe más de lo que hay en el país: el PIB es lo que se produce en un año, no la riqueza total.', 'Confundir déficit (lo que falta un año) con deuda (lo acumulado).', 'Comparar el déficit de un año con la deuda de un trimestre.'],
    facil: 'Solo ingresos, gasto y déficit del mismo año, con una cuenta de casa como ejemplo.',
    dificil: 'Con la serie de la deuda, buscad los años en que más subió y comparadlos con el déficit de esos años.',
  },
  'tu-municipio': {
    errores: ['Copiar la cifra sin su periodo: los datos del municipio no son todos del mismo año.', 'Comparar el municipio con España en años distintos.', 'Comparar el número de parados de un pueblo con el de España sin tener en cuenta el tamaño.'],
    facil: 'Solo habitantes y edad media, frente a España.',
    dificil: 'Comparad vuestro municipio con otro de tamaño parecido de otra comunidad y explicad qué dato pesa más en cada diferencia.',
  },
  despoblacion: {
    errores: ['Contar municipios y hablar de personas: que muchos municipios pierdan habitantes no quiere decir que la población baje.', 'Comparar años con municipios distintos (fusiones, municipios nuevos).', 'Decir por qué se despuebla un municipio sin datos que lo muestren.'],
    facil: 'Solo vuestro municipio o vuestra provincia: ¿gana o pierde habitantes en diez años?',
    dificil: 'Calculad qué parte de la población vive en los municipios que crecen y qué parte en los que pierden.',
  },
  'alquiler-media-mediana': {
    errores: ['Ordenar mal los datos antes de buscar la mediana.', 'Con un número par de datos, tomar uno de los dos centrales en vez de su media.', 'Pensar que la media de las provincias es el alquiler medio de España: cada provincia cuenta igual, tenga los pisos que tenga.'],
    facil: 'Solo las provincias de vuestra comunidad.',
    dificil: 'Calculad también los cuartiles y dibujad un diagrama de caja.',
  },
  'elegir-grafico': {
    errores: ['Usar un gráfico de sectores con muchas categorías o con datos que no suman un todo.', 'Cortar el eje vertical sin avisar y exagerar una subida pequeña.', 'Olvidar el periodo y la fuente en el título del gráfico.'],
    facil: 'Dos datos y dos gráficos: una serie en el tiempo (líneas) y una comparación (barras).',
    dificil: 'Rehaced un gráfico engañoso de una noticia con los mismos datos y explicad qué cambia.',
  },
  porcentajes: {
    errores: ['Pensar que subir un 10 % y bajar un 10 % deja el precio igual.', 'Llamar «por ciento» a una diferencia de puntos porcentuales.', 'Calcular el porcentaje sobre el valor nuevo en vez de sobre el de partida.'],
    facil: 'Solo la cuenta del precio que sube y baja, con varios ejemplos.',
    dificil: 'Calculad la subida acumulada de los precios en tres años con la inflación de cada año.',
  },
  'dispersion-paro': {
    errores: ['Confundir el rango con la desviación típica.', 'Comparar la dispersión de comunidades con distinto número de provincias sin decirlo.', 'Pensar que dos comunidades con la misma media tienen los mismos datos.'],
    facil: 'Solo el rango de dos comunidades.',
    dificil: 'Calculad el coeficiente de variación (desviación típica ÷ media) y ordenad las comunidades con él.',
  },
  'regresion-renta-paro': {
    errores: ['Concluir que la renta baja el paro (o al revés): la correlación no dice qué causa qué.', 'Mezclar la renta de un año con el paro de otro.', 'Usar la recta para provincias con valores muy lejos de los datos (extrapolar).'],
    facil: 'Solo la nube de puntos y si la relación es positiva, negativa o nula.',
    dificil: 'Repetid el cálculo sin Ceuta y Melilla y comparad el coeficiente de correlación.',
  },
  'primer-presupuesto': {
    errores: ['Hacer el presupuesto con el sueldo bruto en vez del neto.', 'Olvidar las pagas extra o repartirlas mal entre los meses.', 'Usar el alquiler de otra ciudad o de otro año sin decirlo.'],
    facil: 'Solo el neto y el alquiler: ¿qué parte del sueldo se lleva?',
    dificil: 'Rehaced el presupuesto con el alquiler de vuestra provincia y con el sueldo medio de vuestra edad.',
  },
  desigualdad: {
    errores: ['Leer el Gini como un porcentaje de pobres.', 'Pensar que un Gini más bajo quiere decir más renta.', 'Comparar el Gini de España y la UE de años distintos.'],
    facil: 'Solo el ratio 80/20 explicado con un reparto de 100 € entre cinco personas.',
    dificil: 'Calculad el Gini de un reparto inventado de cinco personas y comparadlo con el de España.',
  },
};
for (const a of ACTIVIDADES) Object.assign(a, DIDACTICA[a.id] ?? {});

/** Rúbrica común: lo que se evalúa en todas las actividades con datos. */
export const RUBRICA: { criterio: string; niveles: [string, string, string, string] }[] = [
  { criterio: 'Lee la cifra con su periodo y su fuente', niveles: ['Sin periodo', 'Periodo a veces', 'Siempre', 'Y compara solo el mismo periodo'] },
  { criterio: 'Hace bien las cuentas', niveles: ['Con errores', 'Con ayuda', 'Sin errores', 'Y explica qué significa el resultado'] },
  { criterio: 'Distingue tasa, número y puntos', niveles: ['Los confunde', 'Con ayuda', 'Sí', 'Y explica puntos frente a %'] },
  { criterio: 'Pregunta sin dar causas', niveles: ['Da causas', 'Mezcla', 'Pregunta', 'Y dice qué dato la respondería'] },
];

ACTIVIDADES.sort((a, b) => a.num - b.num);
