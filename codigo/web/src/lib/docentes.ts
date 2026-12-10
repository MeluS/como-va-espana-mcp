// Actividades de clase de /docentes/: el texto de cada una (nivel, saber del currículo, pasos, preguntas y su respuesta
// modelo). Lo comparten la página y el servidor MCP (`sobre_los_datos.material_docente`), así que no lee ficheros ni
// lleva cifras: las cifras de las soluciones salen de las series al compilar la página, siempre con su periodo.
// Los saberes básicos se copian tal cual del BOE: Real Decreto 243/2022 (Bachillerato) y 217/2022 (ESO).

export type Pregunta = { pregunta: string; respuesta: string };
export type Actividad = {
  id: string;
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
};

export const RD_BACHILLERATO = { norma: 'Real Decreto 243/2022 (Bachillerato), Economía, saberes básicos', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2022-5521' };

export const ACTIVIDADES: Actividad[] = [
  {
    id: 'precios',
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
];
