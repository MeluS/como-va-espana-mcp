type Paso = [accion: string, instruccion: string, ruta: string];
type Guia = {
  id: string; perfil: string; titulo: string; intro: string; pasos: Paso[];
  cuidado: string; consulta: string; entrega: string;
};

export const guias: Guia[] = [
  { id: 'chat', perfil: 'Chat para profesionales', titulo: 'Preparar y verificar un informe con el chat',
    intro: 'Si trabajas en prensa, investigación o en un ayuntamiento, prueba con un caso concreto. ¿Cómo ha cambiado el empleo en tu municipio?',
    pasos: [
      ['Elegir el lugar', 'Busca tu municipio en el mapa o en el listado. En el chat puedes cambiar Getafe por su nombre antes de enviar la pregunta.', '/territorios/municipios/'],
      ['Contrastar las cifras', 'Abre la ficha de Getafe y comprueba el mes del paro y el año de población. Para comparar meses, elige el mismo mes del año anterior.', '/municipio/getafe/'],
      ['Documentar el resultado', 'Anota en la plantilla el indicador, el territorio, el periodo y el enlace a la fuente. Comprueba los datos antes de citar el informe.', '/metodologia/'],
    ], cuidado: 'El paro registrado cuenta personas inscritas. Dividirlo entre toda la población no da la tasa de paro de la EPA.',
    consulta: 'Informe de Getafe (Madrid)',
    entrega: 'Un informe municipal con cifras que puedes contrastar y citar.' },
  { id: 'periodistas', perfil: 'Periodistas', titulo: 'Preparar una noticia de paro local con datos del SEPE',
    intro: 'Prepara el titular, el contexto y la cita de tu provincia el día que se publica el paro registrado.',
    pasos: [
      ['Elegir provincia', 'Entra en la nota de prensa de tu provincia y comprueba el mes del dato.', '/prensa-local/'],
      ['Contrastar el cambio', 'En el ejemplo de Las Palmas, compara con el mismo mes del año anterior y revisa el desglose municipal.', '/como-va/provincia-de-las-palmas/#prensa'],
      ['Preparar la pieza', 'Copia la cita con el periodo, enlaza el informe y añade la gráfica de la serie que corresponda.', '/prensa/'],
    ], cuidado: 'El paro registrado cuenta personas inscritas. La tasa de paro de la EPA se calcula con una encuesta sobre la población activa.',
    consulta: 'Busca el último paro registrado en Las Palmas, compáralo con el mismo mes del año anterior y dame la cita con la fuente.',
    entrega: 'Una noticia con variación anual, ámbito, fecha y fuente.' },
  { id: 'economistas', perfil: 'Economistas y consultores', titulo: 'Actualizar una serie del INE en Excel o Power BI',
    intro: 'Conecta tu hoja de cálculo al CSV de la tasa de paro y vuelve a cargar la serie cuando se publique una nueva EPA.',
    pasos: [
      ['Consultar la definición', 'Anota la unidad, la frecuencia trimestral y la fuente de la tasa de paro.', '/indicador/tasa-paro/'],
      ['Obtener el CSV', 'Copia la dirección de este enlace. En Excel o Power BI elige Obtener datos, Web, pega la dirección y revisa las columnas antes de cargar.', '/datos/tasa-paro.csv'],
      ['Actualizar el informe', 'Usa Actualizar todo y coteja el último trimestre con la ficha. Para otras series consulta el catálogo y su API.', '/datos-abiertos/'],
    ], cuidado: 'Revisa el separador decimal al importar. La diferencia entre dos tasas se expresa en puntos porcentuales.',
    consulta: 'Dame la tasa de paro en España y la UE en el último trimestre común, la diferencia en puntos y los enlaces a las series.',
    entrega: 'Una tabla actualizable con el periodo de referencia de cada cifra.' },
  { id: 'ayuntamientos', perfil: 'Ayuntamientos', titulo: 'Preparar un diagnóstico municipal con datos oficiales',
    intro: 'Reúne población, empleo y renta para una memoria municipal y compara el municipio con otros de su entorno.',
    pasos: [
      ['Localizar el informe', 'Busca tu municipio y revisa los periodos en la columna izquierda.', '/como-va/'],
      ['Comparar municipios', 'Elige dos municipios próximos con una población parecida y compara una misma variable.', '/territorios/municipios/'],
      ['Preparar el PDF', 'En el informe de ejemplo de Abáigar, usa Guardar en PDF. En tu memoria conserva la fuente de cada fila.', '/como-va/abaigar/'],
    ], cuidado: 'Que una cifra falte para un municipio pequeño no significa que sea cero. Evita elaborar un ranking con celdas vacías.',
    consulta: 'Prepara un informe de Abáigar, Navarra, con población, renta y empleo. Indica el periodo y qué datos faltan.',
    entrega: 'Una ficha municipal para adjuntar a la memoria anual.' },
  { id: 'arquitectura', perfil: 'Arquitectura y urbanismo', titulo: 'Justificar un diagnóstico urbano con población y vivienda',
    intro: 'Prepara el contexto de una memoria de planeamiento a partir de la evolución demográfica y la vivienda.',
    pasos: [
      ['Delimitar el ámbito', 'Identifica el municipio de actuación y la provincia. Anota si el dato solo existe para la provincia.', '/como-va/'],
      ['Revisar el entorno', 'Localiza la distribución territorial de la población y contrástala con los municipios vecinos.', '/mapa/'],
      ['Documentar vivienda', 'Selecciona la serie adecuada para el diagnóstico y guarda su ficha metodológica junto a la tabla.', '/vivienda/'],
    ], cuidado: 'Una media municipal no describe una parcela. Para un expediente comprueba además el planeamiento local vigente.',
    consulta: 'Compara la evolución de la población de Vigo y Pontevedra como municipios. Separa los datos provinciales y cita los años.',
    entrega: 'Una tabla de contexto territorial para la memoria del proyecto.' },
  { id: 'inmobiliario', perfil: 'Sector inmobiliario', titulo: 'Comparar alquiler de oferta, contratos e ingresos',
    intro: 'Documenta la diferencia entre precios anunciados, rentas de contratos y capacidad de compra.',
    pasos: [
      ['Anotar la oferta', 'Busca la zona en los anuncios y registra el portal, el mes y la unidad de precio.', '/vivienda/#anuncios'],
      ['Consultar contratos', 'Localiza el último periodo publicado de alquiler medio y verifica que comparas la misma unidad.', '/indicador/alquiler-medio/'],
      ['Añadir contexto europeo', 'Comprueba cómo cambia el precio de compra en relación con los ingresos en España y en la UE.', '/detras-del-dato/precio-frente-a-ingresos/'],
    ], cuidado: 'Separa anuncios, contratos y compra en columnas distintas. No calcules una subida restando fuentes o periodos incompatibles.',
    consulta: 'Para Málaga, separa precios de oferta y alquiler oficial, e indica fuente, periodo, unidad y ámbito de cada uno.',
    entrega: 'Un cuadro de mercado con la procedencia y el alcance de cada precio.' },
  { id: 'educacion', perfil: 'Docentes e investigadores', titulo: 'Estudiar la relación entre renta y paro con datos reales',
    intro: 'Organiza una práctica de estadística reproducible con datos provinciales, desde la hipótesis hasta la gráfica.',
    pasos: [
      ['Preparar la actividad', 'Descarga la actividad de regresión para 4.º de ESO. Pide una predicción antes de enseñar la nube de puntos.', '/docentes/regresion-renta-paro/'],
      ['Revisar las variables', 'Anota las unidades y periodos y comprueba qué observaciones se han excluido.', '/datos-abiertos/'],
      ['Discutir el resultado', 'Pide al grupo que proponga otra variable que pueda explicar la relación observada.', '/docentes/correlacion-causalidad/'],
    ], cuidado: 'Una asociación entre provincias no demuestra una causa ni describe la situación de cada persona.',
    consulta: 'Explica a una clase de secundaria qué se puede concluir al comparar renta y paro por provincia y qué habría que comprobar.',
    entrega: 'Una gráfica, una conclusión descriptiva y una limitación del análisis.' },
  { id: 'empresas', perfil: 'Empresas', titulo: 'Comparar mercados regionales antes de abrir una sede',
    intro: 'Contrasta población, renta y empleo para preparar una primera selección de territorios.',
    pasos: [
      ['Definir candidatos', 'Elige dos provincias y registra de antemano qué criterios importan para la decisión.', '/comparar/'],
      ['Contrastar la tendencia', 'Traza la evolución del indicador para distinguir un cambio reciente de una tendencia sostenida.', '/grafica-a-medida/'],
      ['Planificar la revisión', 'Anota en qué fecha se actualiza cada serie y programa una revisión tras la siguiente publicación.', '/calendario/'],
    ], cuidado: 'La renta media no mide la demanda de tu producto. Contrasta los datos con costes, clientes y competencia locales.',
    consulta: 'Compara las provincias de Valencia y Alicante en población y renta media por persona en el último año común disponible.',
    entrega: 'Una matriz de comparación con criterios y próxima fecha de revisión.' },
  { id: 'desarrolladores', perfil: 'Desarrolladores', titulo: 'Integrar datos oficiales de España mediante CSV y JSON',
    intro: 'Construye una importación verificable para alimentar un panel con series públicas.',
    pasos: [
      ['Elegir un indicador', 'Localiza el identificador de la serie y lee la documentación de la API.', '/datos-abiertos/#api'],
      ['Probar una descarga', 'Empieza por un CSV pequeño. Conserva el periodo como texto y valida la unidad antes de ordenar los valores.', '/datos/tasa-paro.csv'],
      ['Verificar la copia', 'Compara la huella de la descarga con el manifiesto de la misma edición antes de sustituir tu copia anterior.', '/datos-abiertos/#verificar'],
    ], cuidado: 'Las revisiones oficiales pueden cambiar valores históricos. Guarda la fecha de descarga y detecta cambios también en filas antiguas.',
    consulta: 'Indica la URL de descarga, unidad y periodicidad de la tasa de paro y cómo comprobar el último periodo.',
    entrega: 'Un proceso de actualización con verificación de integridad.' },
  { id: 'inteligencia-artificial', perfil: 'Profesionales de IA', titulo: 'Consultar estadísticas españolas con un asistente y MCP',
    intro: 'Obtén una respuesta con fuentes y comprueba la comparación antes de incluirla en un informe.',
    pasos: [
      ['Conectar el asistente', 'Copia la dirección del servidor y sigue las instrucciones de tu aplicación.', '/mcp/guia/conectar/'],
      ['Pedir la comparación', 'Usa la pregunta de ejemplo de esta página. Pide que la respuesta distinga la tendencia completa del último año.', '/mcp/guia/recetas/'],
      ['Verificar el resultado', 'Abre las fuentes y revisa que coinciden el periodo, la población de referencia y el sentido de los cambios.', '/detras-del-dato/infancia/'],
    ], cuidado: 'La respuesta del asistente puede contener errores. Conserva la dirección del informe y comprueba los datos originales.',
    consulta: 'Usa cruzar_datos con el cruce infancia. Explica qué pasó en España y en la UE, qué cambia al mirar solo el último año y cita las fuentes.',
    entrega: 'Un párrafo verificable con periodo, matiz y referencias.' },
];
export const rutaGuia = (id: string) => '/profesionales/' + id + '/';
