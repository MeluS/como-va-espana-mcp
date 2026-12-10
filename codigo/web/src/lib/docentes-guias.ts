// Guías «Cómo leer…» de /docentes/: una página cada una, para imprimir o proyectar en clase. Aquí va el texto, que
// comparten la web y el servidor MCP (`actividades_de_clase` con `guia`); el ejemplo con un dato de hoy se calcula al
// compilar en `docentes-datos.ts` (`ejemploGuia`), siempre con su periodo.

export type Guia = {
  id: string;
  titulo: string;
  /** La idea en una frase. */
  idea: string;
  /** Cómo se lee, paso a paso. */
  pasos: string[];
  errores: string[];
  /** Indicador del ejemplo y, si lleva, la figura de la página. */
  indicador: string;
  figura?: 'lineas' | 'mapa';
  /** Actividades de /docentes/ en las que se practica. */
  actividades: string[];
};

export const GUIAS: Guia[] = [
  {
    id: 'grafica-de-lineas',
    titulo: 'Cómo leer una gráfica de líneas',
    idea: 'Una gráfica de líneas cuenta cómo cambia un dato con el tiempo: el eje horizontal es el tiempo y el vertical, el valor.',
    pasos: [
      'Lee el título y la unidad: qué se mide y en qué (%, euros, miles de personas).',
      'Mira el eje horizontal: desde qué fecha hasta cuál, y cada cuánto hay un dato (mes, trimestre, año).',
      'Mira dónde empieza el eje vertical. Si no empieza en cero, los cambios parecen más grandes.',
      'Busca el último punto, el más alto y el más bajo, cada uno con su fecha.',
      'Describe la forma: sube, baja, se mantiene o va en dientes de sierra (que suele ser estacional).',
      'Di lo que se ve, no por qué pasa: la gráfica no da causas.',
    ],
    errores: ['Leer la pendiente sin mirar la escala del eje vertical.', 'Tomar un pico de un mes por una tendencia.', 'Dar una causa porque coincide en el tiempo con otra cosa.'],
    indicador: 'tasa-paro',
    figura: 'lineas',
    actividades: ['elegir-grafico', 'graficos-tramposos', 'paro'],
  },
  {
    id: 'mapa-de-colores',
    titulo: 'Cómo leer un mapa de colores',
    idea: 'En un mapa de colores (de coropletas) cada territorio se pinta según su valor: el color dice en qué tramo está, no el valor exacto.',
    pasos: [
      'Lee la leyenda: cuántos tramos hay y qué valores entran en cada uno.',
      'Mira el periodo del mapa: todos los territorios deberían ser del mismo.',
      'Busca los territorios del tramo más alto y del más bajo.',
      'Busca el valor de España en la leyenda y mira qué territorios quedan por encima y por debajo.',
      'Recuerda que el tamaño engaña: una provincia grande y poco poblada ocupa mucho mapa y pesa poco en el total.',
      'Para el valor exacto, pasa el cursor o mira la tabla.',
    ],
    errores: ['Pensar que dos territorios del mismo color tienen el mismo valor.', 'Confundir territorio grande con mucha población.', 'Comparar mapas con tramos distintos como si fueran iguales.'],
    indicador: 'tasa-paro',
    figura: 'mapa',
    actividades: ['paro', 'dispersion-paro', 'desequilibrios-territoriales'],
  },
  {
    id: 'porcentaje-y-punto',
    titulo: 'Cómo leer un porcentaje y un punto porcentual',
    idea: 'Cuando un dato ya es un porcentaje, la resta de dos se da en puntos; el cambio en % es otra cuenta y da otra cifra.',
    pasos: [
      'Comprueba si el dato es un porcentaje (una tasa de paro, una inflación) o una cantidad (personas, euros).',
      'Si son dos porcentajes, réstalos: la diferencia son puntos porcentuales.',
      'Si quieres el cambio relativo, divide la diferencia entre el valor de partida y multiplica por 100: eso es un %.',
      'Fíjate en qué dice la noticia: «sube un punto» y «sube un 1 %» no son lo mismo.',
    ],
    errores: ['Llamar «por ciento» a una diferencia de puntos.', 'Calcular el % sobre el valor final en vez del de partida.', 'Pensar que subir un 10 % y bajar un 10 % deja todo igual.'],
    indicador: 'tasa-paro',
    actividades: ['porcentajes', 'paro', 'tipos-desempleo'],
  },
  {
    id: 'tasa-interanual',
    titulo: 'Cómo leer una tasa interanual',
    idea: 'Una tasa interanual compara un mes (o trimestre) con el mismo del año anterior; así no influyen las estaciones.',
    pasos: [
      'Mira qué compara la cifra: con el mes anterior (variación mensual) o con el mismo mes del año anterior (interanual).',
      'Si es interanual, recuerda que resume doce meses de cambios, no lo que ha pasado en el último.',
      'Para comparar dos interanuales, usa el mismo mes de cada año.',
      'Si la tasa baja pero sigue siendo positiva, el dato sigue subiendo, solo que más despacio.',
    ],
    errores: ['Leer «la inflación baja» como «los precios bajan».', 'Comparar la variación mensual de un mes con la interanual de otro.', 'Olvidar la estacionalidad al comparar con el mes anterior.'],
    indicador: 'paro-registrado',
    actividades: ['precios', 'porcentajes', 'comprobar-noticia'],
  },
  {
    id: 'porcentaje-del-pib',
    titulo: 'Cómo leer un dato en % del PIB',
    idea: 'Dar la deuda o el gasto en % del PIB los compara con lo que produce el país en un año, para poder comparar años y países.',
    pasos: [
      'Recuerda que el PIB es lo que se produce en un año, no la riqueza ni el dinero que hay.',
      'Una deuda del 100 % del PIB equivale a lo que se produce en un año entero, no a «todo el país».',
      'El % puede bajar aunque la cantidad en euros suba, si el PIB crece más deprisa.',
      'Compara con la UE en el mismo periodo.',
    ],
    errores: ['Pensar que más del 100 % del PIB es imposible o que el país «debe más de lo que tiene».', 'Confundir el déficit (un año) con la deuda (lo acumulado).', 'Comparar la deuda de un trimestre con el PIB de otro año.'],
    indicador: 'deuda-pib',
    actividades: ['estado', 'flujo-circular'],
  },
  {
    id: 'encuesta-y-margen',
    titulo: 'Cómo leer una encuesta y su margen de error',
    idea: 'Una encuesta pregunta a una muestra y estima el total: otra muestra daría una cifra algo distinta, y el margen de error dice cuánto.',
    pasos: [
      'Busca a cuántas personas u hogares se preguntó y cuándo.',
      'Busca el margen de error: la cifra real está, con mucha probabilidad, entre la estimación menos el margen y la estimación más el margen.',
      'Si dos cifras se diferencian menos que su margen, no se puede decir que una sea mayor que la otra.',
      'Distingue encuesta (EPA, CIS) de registro (paro registrado, afiliación): el registro no tiene error de muestreo, pero mide otra cosa.',
    ],
    errores: ['Dar por cambio real una variación más pequeña que el margen de error.', 'Creer que una muestra pequeña bien elegida es igual de precisa que una grande.', 'Pensar que un registro es «más verdadero» que una encuesta.'],
    indicador: 'tasa-paro',
    actividades: ['muestras-epa', 'tipos-desempleo'],
  },
  {
    id: 'indice-base-100',
    titulo: 'Cómo leer un índice (base 100)',
    idea: 'Un índice compara un valor con una referencia a la que se da el valor 100: 120 quiere decir un 20 % más que la referencia.',
    pasos: [
      'Busca cuál es la referencia (base 100): un año, o la media de la UE.',
      'Resta 100 al índice para saber cuánto por encima o por debajo está, en %.',
      'Entre dos índices de la misma base, la resta da puntos, no %.',
      'No compares índices con bases distintas sin cambiarlos antes a la misma base.',
    ],
    errores: ['Leer el índice como una cantidad en euros.', 'Restar dos índices y llamar % a la diferencia.', 'Comparar índices con base en años distintos.'],
    indicador: 'pib-per-capita-ue100',
    actividades: ['espana-en-el-mundo', 'desequilibrios-territoriales'],
  },
  {
    id: 'periodo-junto-a-la-cifra',
    titulo: 'Por qué el periodo va junto a la cifra',
    idea: 'Un dato sin su periodo no se puede comprobar ni comparar: la misma estadística da una cifra distinta cada mes.',
    pasos: [
      'Copia siempre la cifra con su periodo, como en el ejemplo de abajo, y nunca la cifra sola.',
      'Distingue el periodo del dato (de qué mes habla) del día en que se publicó.',
      'Compara solo cifras del mismo periodo: España y la UE, el sueldo y la inflación.',
      'Si el dato es de hace más de un año, dilo: puede ser el último publicado, pero no es de este año.',
    ],
    errores: ['Copiar la cifra sin el periodo.', 'Comparar datos de periodos distintos.', 'Confundir el día de publicación con el periodo del dato.'],
    indicador: 'ipc-general',
    actividades: ['de-donde-sale-un-dato', 'acierta-la-ia', 'detectives-de-cifras'],
  },
];
