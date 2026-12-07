# Herramientas

> Esta página se rehace sola cada día preguntando al servidor (`scripts/actualizar_wiki.py`). Cada descripción es la misma que lee el asistente.

El servidor tiene **43 herramientas**, todas de solo lectura: no cambian nada, no guardan nada y dan siempre lo mismo con los mismos datos. El asistente elige cuál usar; no hace falta saber sus nombres. Si quieres ver qué combinación de herramientas encaja con cada tipo de pregunta, mira [Recetas](Recetas.md).

## Índice

- **Indicadores y territorios:** [`resumen_de_espana`](#resumen_de_espana), [`buscar_indicadores`](#buscar_indicadores), [`consultar_indicador`](#consultar_indicador), [`consultar_territorio`](#consultar_territorio), [`comparar_territorios`](#comparar_territorios), [`proximas_publicaciones`](#proximas_publicaciones), [`ultimos_datos`](#ultimos_datos), [`informes_de_organismos`](#informes_de_organismos)
- **Todo el INE y Eurostat, en directo:** [`buscar_catalogo`](#buscar_catalogo), [`ver_dimensiones`](#ver_dimensiones), [`consultar_ine`](#consultar_ine), [`consultar_eurostat`](#consultar_eurostat), [`consultar_bde`](#consultar_bde), [`buscar_datasets`](#buscar_datasets)
- **En directo:** [`en_directo`](#en_directo), [`problemas_de_suministro`](#problemas_de_suministro)
- **Presidentes del Gobierno:** [`comparar_presidentes`](#comparar_presidentes), [`balance_presidente`](#balance_presidente)
- **Gobierno, Congreso y elecciones:** [`gobierno`](#gobierno), [`seguimiento_del_gobierno`](#seguimiento_del_gobierno), [`congreso_de_los_diputados`](#congreso_de_los_diputados), [`buscar_votaciones`](#buscar_votaciones), [`resultados_elecciones`](#resultados_elecciones), [`encuestas_electorales`](#encuestas_electorales), [`barometro_cis`](#barometro_cis), [`parlamento_europeo`](#parlamento_europeo)
- **Leyes y Presupuestos:** [`buscar_leyes`](#buscar_leyes), [`consultar_ley`](#consultar_ley), [`iniciativas_legislativas`](#iniciativas_legislativas), [`presupuestos_del_estado`](#presupuestos_del_estado)
- **Actualidad y dinero público:** [`titulares_de_prensa`](#titulares_de_prensa), [`medios_de_comunicacion`](#medios_de_comunicacion), [`contratos_y_subvenciones`](#contratos_y_subvenciones), [`datos_a_fondo`](#datos_a_fondo), [`calculadoras`](#calculadoras), [`calcular_tu_inflacion`](#calcular_tu_inflacion), [`parametros_oficiales`](#parametros_oficiales)
- **Para entender y citar:** [`glosario`](#glosario), [`sobre_los_datos`](#sobre_los_datos), [`search`](#search), [`fetch`](#fetch)
- **Otras:** [`estudios_consumo`](#estudios_consumo), [`fuentes_lgtbi`](#fuentes_lgtbi)

## Indicadores y territorios

### `resumen_de_espana`

**¿Cómo va España? Resumen**

El punto de partida para una pregunta general («¿cómo va España?», «¿cómo va la economía?»): las cifras principales (paro, PIB, inflación, deuda, déficit, vivienda, euríbor, afiliación, salarios...) con su último dato y su cambio en un año, lo último que se ha publicado y la lista de secciones. Con `seccion`, el resumen de esa sección y sus datos principales.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `seccion` | texto | no | Una sección: empleo, economia, precios, vivienda, cuentas-publicas, demografia, desigualdad, servicios-publicos, energia-clima, mercados, empresas-hogares, infraestructuras... |

### `buscar_indicadores`

**Buscar indicadores de España**

Busca entre los indicadores oficiales de España que reúne ¿Cómo va España? (paro, afiliación, salarios, PIB, inflación, precio de la vivienda y del alquiler, deuda y déficit, pensiones, población, pobreza, sanidad, educación, criminalidad, energía...). Devuelve el identificador de cada indicador, su último dato, su fuente oficial y a qué niveles existe (comunidades, provincias, municipios, UE). Es el primer paso: los demás usan ese identificador. La consulta va en español y con pocas palabras («paro juvenil», «alquiler», «deuda pública»). Sin argumentos, lista las secciones.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `consulta` | texto | no | Qué se busca, en español: «paro», «precio de la vivienda», «pensiones». Opcional si se pasa `seccion`. |
| `seccion` | texto | no | Solo los indicadores de una sección: empleo, economia, empresas-hogares, precios, vivienda, cuentas-publicas, infraestructuras, mercados, demografia, desigualdad, servicios-publicos, energia-clima, territorios, europa. |
| `limite` | número entero, de 1 a 100 | no | Cuántos resultados como mucho (10 por defecto; 60 con solo `seccion`). |
| `saltar` | número entero, de 0 a 1000 | no | Cuántos resultados saltar, para ver los siguientes cuando hay más que `limite` (0 por defecto): con `limite: 100`, `saltar: 100` da del 101 en adelante. |

### `consultar_indicador`

**Serie y último dato de un indicador**

Da un indicador para el conjunto de España: su último dato, cuánto ha cambiado en un año, si es un récord (`contexto_historico`: «el más bajo en un tercer trimestre desde 2007», «máximo de toda la serie», solo con datos comparables y sin causas), el máximo y el mínimo de la serie, la serie histórica (con la media de la UE al lado cuando existe), la fuente oficial con el código exacto de la serie de origen (serie del INE, conjunto y filtros de Eurostat, serie del Banco de España o del BCE) para comprobarlo, si el dato es provisional, avance o definitivo cuando la fuente lo marca, cómo está medida la serie (ajuste estacional, precios, base), si la parte un cambio de definición, las cifras ya publicadas que la fuente ha revisado, el enlace a su página y una frase lista para citar. Si la fuente sale con mucho retraso y el organismo ya da cifras más recientes en otra estadística, `datos_mas_recientes` las trae con su periodo (el salario medio anual de 2024 remite al salario de la EPA de 2025 y al coste salarial del último trimestre). En `muertes-trafico` (la cifra oficial a 30 días, que tarda año y medio), `en_lo_que_va_de_ano` da los fallecidos de este año hasta ayer, a 24 horas, frente al mismo periodo del anterior y por comunidad (DGT, provisional); en los `accidentes-trabajo-*`, los accidentes y muertos en el trabajo de este año hasta el último mes publicado, frente al mismo periodo del anterior (avance del Ministerio de Trabajo, provisional). En `victimas-mortales-violencia-genero` y `huerfanos-violencia-genero` la serie trae los años cerrados y `fecha_de_corte`, lo que va del año en curso y por comunidad, con la fecha de la última actualización de la Delegación del Gobierno contra la Violencia de Género. En `agua-embalsada`, `sequia_y_escasez` da la parte del territorio con escasez de agua en emergencia y en alerta y los párrafos del informe mensual de sequía del ministerio. En `poblacion`, `mayores-65-pct` y `edad-media`, `proyeccion_ine` da la proyección del INE (cuántos habitantes habría, qué parte con 65 años o más y su edad media, en España hasta dentro de 50 años y en cada comunidad a 15): es una proyección, no un dato, y así hay que decirlo; con `consultar_territorio` sale la de una comunidad o provincia. En `personal-administraciones` y `personal-administraciones-por-mil` (Registro Central de Personal, a 1 de enero y a 1 de julio), `por_administracion` da cuántos trabajan para el Estado, las comunidades autónomas y la administración local, en España (con su serie) y en cada comunidad y provincia. En `fondos-cohesion-pagado` y `fondos-cohesion-pagado-pct`, `por_programa` da lo asignado y lo pagado de cada fondo europeo 2021-2027 (FEDER, FSE+, FEADER…) y de cada programa, regional o nacional. En `superficie-quemada` (hectáreas quemadas al año por satélite, el año en curso como avance), `mayores_incendios` da los mayores incendios del año y del anterior con su municipio, fecha y hectáreas. En `importaciones-crudo`, `importaciones-gas` y `consumo-gas-natural`, `origen_por_pais` dice de qué países vienen el petróleo y el gas, el último mes y en los últimos doce. En los indicadores del presupuesto de la UE (`ue-saldo-presupuesto`, `ue-gasto-espana`…), `presupuesto_ue` da en qué gasta la UE en España por rúbrica (política agraria, cohesión…) y el saldo de los 27 países el último año. En `pasajeros-aeropuertos`, `por_aeropuerto` da los pasajeros del último mes en cada uno de los aeropuertos de AENA, de mayor a menor y con su variación en un año; en `mercancias-puertos`, `pasajeros-puertos` y `cruceristas`, `por_autoridad_portuaria` da lo mismo para cada autoridad portuaria (Puertos del Estado). Si la serie tiene al menos dos observaciones, la dirección de la imagen va en `grafica.imagen`; la imagen en sí (un PNG de unos 30 KB) solo se adjunta con `imagen: true`. En los programas que admiten MCP Apps la gráfica se dibuja igualmente dentro del chat. Si el dato trae `ayuda` (como el suicidio, con el teléfono 024), dila siempre junto a la cifra. Úsalo para «¿cuál es la tasa de paro?», «¿cómo ha evolucionado la deuda desde 2008?» o «¿cuánto ha subido el alquiler?», «¿cuál es el salario medio?» o «¿cuántos pasajeros tiene el aeropuerto de Barajas?» o «¿cuántos funcionarios hay en Extremadura?» o «¿cuántas hectáreas se han quemado este año?» o «¿es España contribuyente neto a la UE?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `indicador` | texto | sí | Identificador del indicador (por ejemplo «tasa-paro»), tal como lo devuelve `buscar_indicadores`. También vale su nombre. |
| `desde` | texto | no | Primer periodo de la serie: un año (2008), un trimestre (2008-T1), un mes (2008-01) o un día (2008-01-15). |
| `hasta` | texto | no | Último periodo de la serie, con el mismo formato que `desde`. Con cualquiera de los dos límites, cita dato_del_intervalo y como_citar. ultimo_dato conserva el último de toda la edición. |
| `max_puntos` | número entero, de 1 a 500 | no | Cuántos puntos de la serie como mucho (60 por defecto). Sin fechas se dan los más recientes; con fechas, repartidos por el rango. |
| `publicado_el` | texto | no | Un día (AAAA-MM-DD) para ver la serie tal como estaba publicada ese día, antes de las revisiones posteriores de la fuente. Reconstruye los valores españoles; omite UE, estados e imágenes no historizados y etiqueta los metadatos como actuales. Sirve para comprobar una cita antigua. |
| `imagen` | sí o no (`true`/`false`) | no | `true` para adjuntar la imagen PNG de la gráfica (unos 30 KB) dentro de la respuesta. Por defecto no va: la respuesta queda en unos 13 KB y la dirección de la imagen sigue en `grafica.imagen`. |

### `consultar_territorio`

**Datos de un municipio, provincia o comunidad**

Da los datos de un lugar de España: un municipio (los 8.100 que hay), una provincia o una comunidad autónoma. Sin `indicador`, devuelve su ficha: población, paro, renta, desigualdad, alquiler, criminalidad y el resto de datos que se publican de ese lugar, con el de España al lado; en los municipios, también las cuentas del ayuntamiento por habitante (gasto, impuestos y tasas, superávit o déficit, gasto social), el tipo del IBI y el impuesto de circulación, el paro por sexo, edad y sector, los contratos del mes, la renta de sus distritos y secciones censales, `contratos_del_ayuntamiento` (lo que adjudicó en los doce últimos meses, los contratos menores y las empresas que más se adjudican), `alquiler_en_contratos` (lo que se pagó de alquiler en los contratos declarados a Hacienda, SERPAVI: cuánto paga la mitad, uno de cada cuatro por abajo y por arriba, y por distritos y secciones; la referencia del precio de hoy sigue siendo `alquiler_anunciado`) y `zona_tensionada`: si es zona de mercado residencial tensionado de la Ley de Vivienda, desde cuándo, hasta cuándo y si es solo una parte (Ministerio de Vivienda); en las comunidades, `europa`: su puesto entre las regiones de la UE en PIB por habitante, paro, pobreza, esperanza de vida y abandono escolar. En comunidades y provincias, `muertes_en_carretera_este_ano`: los fallecidos en lo que va de año frente al mismo periodo del anterior (DGT, a 24 horas, provisional). Con `indicador`, devuelve ese dato en ese lugar con su evolución; si pides un tipo de territorio explícito, respeta ese ámbito. Por nombre, una serie municipal con otra definición requiere aceptar_alternativa. Sin tipo explícito, puede ofrecer el dato de la provincia o comunidad con un aviso. Úsalo para «¿cuánto paro hay en Málaga?», «datos de Getafe», «¿cuánto gasta el ayuntamiento de Soria por habitante?», «alquiler en Baleares desde 2015», «¿es Gijón zona tensionada?», «¿cuánto se pagaba de alquiler en cada distrito de Valladolid?» o «¿qué puesto tiene Andalucía entre las regiones europeas?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `lugar` | texto | sí | Nombre del municipio, la provincia o la comunidad autónoma («Getafe», «Málaga», «Castilla y León»), o el código INE de cinco cifras de un municipio. |
| `aceptar_alternativa` | sí o no (`true`/`false`) | no | Acepta una serie municipal con otra definición si la pedida no existe. Por compatibilidad, un código INE de cinco cifras la acepta por defecto; false exige la serie exacta. |
| `tipo` | uno de: `municipio`, `provincia`, `comunidad`, `isla` | no | Para elegir cuando el nombre vale para varios (Málaga es municipio y provincia; Madrid, municipio y comunidad). Sin él se elige el más pequeño que tenga el dato. |
| `indicador` | texto | no | Identificador del indicador (por ejemplo «tasa-paro»), tal como lo devuelve `buscar_indicadores`. También vale su nombre. Opcional: sin él se devuelve la ficha del lugar. |
| `seccion` | texto | no | En la ficha de una comunidad o provincia, solo los datos de una sección (empleo, vivienda, demografia...), con la fuente completa y el código de cada serie en su fuente (`codigo_serie`). Sin sección, la ficha da todos los datos y en `fuente` solo el organismo. |
| `desde` | texto | no | Con `indicador`: primer periodo de la serie (2015, 2015-T1, 2015-01). |
| `hasta` | texto | no | Con indicador: último periodo de la serie. Con un intervalo, cita dato_del_intervalo y como_citar. ultimo_dato conserva el último de toda la edición. |
| `max_puntos` | número entero, de 1 a 500 | no | Con `indicador`: cuántos puntos de la serie como mucho (40 por defecto). |

### `comparar_territorios`

**Clasificación por comunidades, provincias o países de la UE**

Ordena las comunidades autónomas, las provincias o los 27 países de la UE según un indicador, con su último dato. Úsalo para «¿qué comunidad tiene más paro?», «provincias con la vivienda más cara» o «¿qué puesto ocupa España en la UE en deuda pública?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `indicador` | texto | sí | Identificador del indicador (por ejemplo «tasa-paro»), tal como lo devuelve `buscar_indicadores`. También vale su nombre. |
| `periodo` | texto | no | Corte exacto de la clasificación, por ejemplo 2026-11, 2025-Q2 o 2024. Si falta, se indica sin sustituir el periodo. |
| `nivel` | uno de: `comunidades`, `provincias`, `paises_ue` | sí | Qué se compara: comunidades autónomas, provincias o países de la Unión Europea. |
| `orden` | uno de: `mayor_a_menor`, `menor_a_mayor` | no | De mayor a menor por defecto. |
| `limite` | número entero, de 1 a 60 | no | Cuántos territorios mostrar como máximo (todos por defecto). Al poner un límite, la referencia nacional se da aparte. |

### `proximas_publicaciones`

**Calendario: próximos datos oficiales**

Qué datos oficiales se publican en los próximos días y a qué hora: paro registrado, afiliación, IPC, EPA, PIB, hipotecas, deuda... según los calendarios del INE, el Banco de España, el SEPE y la Seguridad Social. Úsalo para «¿cuándo sale el dato del paro?» o «¿qué se publica esta semana?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `dias` | número entero, de 1 a 120 | no | Cuántos días hacia delante (14 por defecto). |
| `indicador` | texto | no | Solo las próximas publicaciones de un indicador (identificador o nombre). |
| `fuente` | texto | no | Solo un organismo: INE, Banco de España, SEPE o Seguridad Social. |

### `ultimos_datos`

**Últimos datos publicados**

Qué datos oficiales se han publicado en los últimos días y cómo han quedado los indicadores afectados. Con `territorio`, los datos nuevos de ese municipio, provincia o comunidad (paro registrado, población, renta, alquiler, criminalidad...), cada uno con la cifra de ese lugar, su periodo y cuándo llegó: lo mismo que avisa el botón «Avísame de este lugar» de su ficha. Úsalo para «¿qué datos han salido esta semana?», «¿cuál es el último dato de inflación publicado?» o «¿qué datos nuevos hay de Palencia?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `dias` | número entero, de 1 a 45 | no | Cuántos días hacia atrás (7 por defecto). |
| `limite` | número entero, de 1 a 40 | no | Cuántas publicaciones (o datos del lugar) como mucho (15 por defecto). |
| `territorio` | texto | no | Solo los datos nuevos de un lugar: nombre del municipio, la provincia o la comunidad autónoma («Palencia», «Getafe», «Castilla y León»), o el código INE de cinco cifras de un municipio. |
| `tipo` | uno de: `municipio`, `provincia`, `comunidad`, `isla` | no | Con `territorio`, para elegir cuando el nombre vale para varios (Palencia es municipio y provincia). Sin él, el más pequeño. |

### `informes_de_organismos`

**Informes del Banco de España, el FMI, la OCDE...**

Cuándo publican sus informes el Banco de España (estabilidad financiera, proyecciones), el BCE (decisiones de tipos), la OCDE (Perspectivas Económicas), el FMI, la Comisión Europea (previsiones) y Funcas, y los últimos que han publicado ellos, la AIReF y la CNMC, con su enlace y los datos oficiales relacionados. Incluye resúmenes propios de informes públicos de OCU, fuente no oficial, por el mismo flujo editorial. Su publicación no depende del permiso de redistribución de tablas. También hay fichas de estudios OCU con método, muestra y periodo observado; sus tablas sí requieren autorización y validación por canal. La lista `articulos` distingue `tipo` (articulo o ficha_estudio) y `generado_con_ia`. Con `articulo` da el texto o la ficha completa. `contexto_indicadores_oficiales` contiene las series oficiales relacionadas con cada informe, con unidad, frecuencia, periodos, estado y fuente; son contexto de sus conclusiones, no previsiones del organismo. Úsalo para «¿cuándo publica la OCDE sus previsiones?», «¿qué ha dicho hoy el Banco de España?», «informes de OCU» o «¿qué informes han salido esta semana?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `organismo` | texto | no | Solo una fuente: Banco de España, BCE, OCDE, FMI, Comisión Europea, Funcas, AIReF, CNMC u OCU (estudios de consumo, fuente no oficial). |
| `dias` | número entero, de 1 a 400 | no | Cuántos días hacia delante (90 por defecto). |
| `articulo` | texto | no | El artículo de un informe: su identificador (campo `articulo` de la lista `articulos`), su dirección en la web o unas palabras de su título. |

## Todo el INE y Eurostat, en directo

### `buscar_catalogo`

**Buscar en todas las tablas del INE, Eurostat y el Banco de España**

Busca entre las unas 7.000 tablas del INE, 7.600 conjuntos de Eurostat y 500 cuadros del Banco de España (14.000 series del Boletín Estadístico: tipos de interés, crédito, balanza de pagos, deuda...), también los que ¿Cómo va España? no tiene preparados (el índice se rehace cada noche). Devuelve el código de cada tabla, su título, su operación o tema y si ya hay un indicador curado de la web con ese dato. Úsalo cuando `buscar_indicadores` no encuentre lo que se busca: «defunciones por causa», «turistas por país de residencia», «encuesta de presupuestos familiares», «créditos dudosos», «youth unemployment». Después, `ver_dimensiones` y `consultar_ine`, `consultar_eurostat` o `consultar_bde`. Los títulos de Eurostat están en inglés; la consulta puede ir en español (se traducen las palabras corrientes) o en inglés.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `consulta` | texto | sí | Qué se busca, con pocas palabras: «defunciones causa», «hipotecas», «gasto en I+D», o el código de una tabla (50913, une_rt_m, be0403). |
| `fuente` | uno de: `todas`, `ine`, `eurostat`, `bde` | no | Solo una fuente: «ine», «eurostat» o «bde» (Banco de España); «todas» por defecto. |
| `limite` | número entero, de 1 a 40 | no | Cuántas tablas como mucho (12 por defecto). |

### `ver_dimensiones`

**Variables de una tabla del INE o de Eurostat, o series de un cuadro del Banco de España**

Dice cómo se filtra una tabla del INE o un conjunto de Eurostat antes de consultarlo: sus variables (sexo, edad, comunidad, unidad...) y los valores de cada una con el `filtro` listo para `consultar_ine` («18:451») o `consultar_eurostat` («unit=PC_ACT»). Con un cuadro del Banco de España (fuente «bde»), da sus series con el código para `consultar_bde`, su descripción y su unidad. Con `buscar` encuentra un valor en las listas largas (los 8.000 municipios, por ejemplo). Es una consulta directa a la fuente: las cifras no las ha revisado ¿Cómo va España? (`modo: "consulta_directa"`, `curado: false`). Si la respuesta trae `indicadores_curados`, usa antes esos con `consultar_indicador`.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `fuente` | uno de: `ine`, `eurostat`, `bde` | sí | «ine», «eurostat» o «bde» (Banco de España). |
| `codigo` | texto | sí | El número de la tabla del INE (50913), el código del conjunto de Eurostat (une_rt_m) o el cuadro del Banco de España (be0403), como lo da `buscar_catalogo`. |
| `buscar` | texto | no | Solo los valores que contienen estas palabras: «Madrid», «mujeres», «Spain». |

### `consultar_ine`

**Consultar en directo una tabla o serie del INE**

Pide al INE, en ese momento, las cifras de cualquier tabla (por su número) o serie (por su código, como «EPA452434»), con sus últimos periodos (hasta 24). En una tabla grande hay que filtrar con los `filtro` de `ver_dimensiones`: si salen más de 40 series, responde `necesita_filtro`. Cada serie trae su nombre, su unidad, sus variables y sus datos con el periodo y si el dato es provisional. Si la tabla lleva tiempo sin actualizarse, `antiguedad` lo avisa. Es una consulta directa a la fuente: las cifras no las ha revisado ¿Cómo va España? (`modo: "consulta_directa"`, `curado: false`). Si la respuesta trae `indicadores_curados`, usa antes esos con `consultar_indicador`.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `tabla` | texto | no | El número de la tabla del INE (como «65334»), de `buscar_catalogo`. |
| `serie` | texto | no | O el código de una serie del INE (como «EPA452434»). |
| `filtros` | lista de texto (hasta 8) | no | Filtros «variable:valor» de `ver_dimensiones`, uno por variable: ["18:451", "349:16473"]. |
| `ultimos` | número entero, de 1 a 24 | no | Cuántos periodos, los más recientes (12 por defecto, 24 como mucho). |

### `consultar_eurostat`

**Consultar en directo un conjunto de Eurostat**

Pide a Eurostat, en ese momento, las cifras de cualquier conjunto de datos (por su código, como «une_rt_m»), por defecto de España y la media de la UE (`paises` cambia los países o regiones). Hay que fijar con `filtros` las dimensiones que tienen varios valores (`ver_dimensiones` las da): si salen más de 40 series, responde `necesita_filtro` con las dimensiones que faltan. Cada dato trae su periodo y su marca (provisional, estimado, ruptura de serie). Las etiquetas están en inglés. Es una consulta directa a la fuente: las cifras no las ha revisado ¿Cómo va España? (`modo: "consulta_directa"`, `curado: false`). Si la respuesta trae `indicadores_curados`, usa antes esos con `consultar_indicador`.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `conjunto` | texto | sí | El código del conjunto de Eurostat (une_rt_m, prc_hicp_manr, nama_10_gdp), de `buscar_catalogo`. |
| `filtros` | lista de texto (hasta 10) | no | Filtros «dimensión=código» de `ver_dimensiones`: ["unit=PC_ACT", "sex=T", "age=TOTAL", "s_adj=SA"]. |
| `paises` | lista de texto (hasta 10) | no | Países o regiones (códigos de Eurostat): ["ES", "EU27_2020"] por defecto; también "DE", "FR", "ES30" (Madrid)... |
| `ultimos` | número entero, de 1 a 24 | no | Cuántos periodos, los más recientes (12 por defecto, 24 como mucho). |

### `consultar_bde`

**Consultar en directo series del Banco de España**

Pide al Banco de España, en ese momento, las cifras de hasta 10 series de su Boletín Estadístico por su código (como «D_BEEA2020», la ratio de créditos dudosos), con sus últimos periodos (hasta 24): tipos de interés de préstamos y depósitos, crédito y morosidad, balanza de pagos, deuda de las administraciones, cuentas financieras... Los códigos salen de `ver_dimensiones` (fuente «bde») con el cuadro que da `buscar_catalogo`. Cada serie trae su nombre, su unidad, su frecuencia y sus datos con el periodo. Es una consulta directa a la fuente: las cifras no las ha revisado ¿Cómo va España? (`modo: "consulta_directa"`, `curado: false`). Si la respuesta trae `indicadores_curados`, usa antes esos con `consultar_indicador`.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `series` | lista de texto (hasta 10) | sí | Códigos de serie del Banco de España: ["D_BEEA2020", "DN_1TI2T0135"]. |
| `ultimos` | número entero, de 1 a 24 | no | Cuántos periodos, los más recientes (12 por defecto, 24 como mucho). |

### `buscar_datasets`

**Buscar conjuntos de datos abiertos en datos.gob.es y data.europa.eu**

Busca en los catálogos de datos abiertos de España (datos.gob.es, con los portales de ministerios, comunidades y ayuntamientos) y de Europa (data.europa.eu): qué conjuntos hay sobre un tema, quién los publica, cuándo se modificaron por última vez, en qué formatos y dónde descargarlos. Sirve para lo que no es una tabla del INE, Eurostat o el Banco de España: «calidad del aire Gijón», «aparcamientos Madrid», «contratos menores ayuntamiento», «presupuestos Diputación de Valencia». Da fichas de catálogo, no cifras. Es una consulta directa a la fuente: las cifras no las ha revisado ¿Cómo va España? (`modo: "consulta_directa"`, `curado: false`). Si la respuesta trae `indicadores_curados`, usa antes esos con `consultar_indicador`.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `consulta` | texto | sí | Qué se busca, con pocas palabras y el lugar si importa: «calidad del aire Gijón», «bicicletas Barcelona». |
| `ambito` | uno de: `espana`, `europa` | no | «espana» (por defecto): solo los catálogos de España; «europa»: todos los de data.europa.eu. |
| `limite` | número entero, de 1 a 20 | no | Cuántos conjuntos como mucho (10 por defecto). |

## En directo

### `en_directo`

**En directo: BOE de hoy, avisos meteorológicos, terremotos y precio de la luz (mayorista y regulado)**

Lo que cambia cada día, leído en ese momento de la fuente oficial: `boe_de_hoy` (el sumario del BOE de hoy o de una `fecha`, con las disposiciones generales o, con `consulta`, las que traten de algo: «oposiciones», «Hacienda»), `avisos_meteorologicos` (los avisos de AEMET en vigor o previstos, por zona y nivel; con `consulta`, los de una provincia o un fenómeno: «Valencia», «nieve»), `terremotos` (los últimos que da el IGN, con su magnitud y su zona) `precio_luz_mayorista` (el precio del mercado diario de OMIE hora a hora, de mañana si ya está o de hoy; es el mayorista, no la factura) y `precio_luz_pvpc` (la tarifa regulada de los hogares, PVPC, hora a hora, con la hora más barata y la más cara: «¿a qué hora es más barata la luz hoy?»; la de mañana sale hacia las 20:30). Es una consulta directa a la fuente: las cifras no las ha revisado ¿Cómo va España? (`modo: "consulta_directa"`, `curado: false`). Si la respuesta trae `indicadores_curados`, usa antes esos con `consultar_indicador`.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `tipo` | uno de: `boe_de_hoy`, `avisos_meteorologicos`, `terremotos`, `precio_luz_mayorista`, `precio_luz_pvpc` | sí | Qué consultar. |
| `consulta` | texto | no | Filtro de texto: en el BOE, palabras del título o el departamento («oposiciones»); en los avisos, provincia, zona o fenómeno («Asturias», «viento»); en los terremotos, la zona («Granada»). |
| `fecha` | texto | no | AAAA-MM-DD, para el BOE o el precio de la luz de otro día. Por defecto, hoy (y la luz de mañana si ya está). |
| `limite` | número entero, de 1 a 60 | no | Cuántas filas como mucho. |

### `problemas_de_suministro`

**Medicamentos con problemas de suministro (AEMPS)**

Dice, en ese momento, si un medicamento tiene un problema de suministro vigente según la Agencia Española de Medicamentos (AEMPS): cada presentación afectada (dosis y envase) con su código nacional, desde cuándo, cuándo prevé la AEMPS que se resuelva y si hay alternativas. Sin `medicamento`, cuántos avisos hay vigentes hoy. Ejemplos: «ibuprofeno», «Ozempic», «amoxicilina». Es una consulta directa a la fuente: las cifras no las ha revisado ¿Cómo va España? (`modo: "consulta_directa"`, `curado: false`). Si la respuesta trae `indicadores_curados`, usa antes esos con `consultar_indicador`.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `medicamento` | texto | no | Nombre comercial o principio activo, como aparece en el envase («amoxicilina», «Ozempic»). Vacío: el total de avisos vigentes. |

## Presidentes del Gobierno

### `comparar_presidentes`

**Comparar los mandatos de los presidentes**

Compara cómo se movió un indicador con cada presidente del Gobierno (Aznar, Zapatero, Rajoy y Sánchez): el valor al empezar el mandato, al acabar y el cambio, con las mismas reglas para todos. Sin `indicador`, devuelve la tabla resumen de los mandatos (paro, afiliación, PIB, inflación, deuda, déficit, salario mínimo, pensiones, vivienda y prima de riesgo) y la lista de indicadores que se pueden comparar. La respuesta incluye un aviso de contexto: cada presidente recibió un país distinto y le tocó un mundo distinto.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `indicador` | texto | no | Identificador del indicador (por ejemplo «tasa-paro»), tal como lo devuelve `buscar_indicadores`. También vale su nombre. Opcional: sin él se devuelve la tabla resumen. |

### `balance_presidente`

**Balance de mandato de un presidente**

El balance de mandato de un presidente del Gobierno (Aznar, Zapatero, Rajoy o Sánchez): cómo estaba cada indicador al empezar y cómo al acabar (o ahora), cuántos mejoran y cuántos empeoran por áreas, y la comparación con la media de la UE. Es un cálculo con datos oficiales y reglas públicas, las mismas para todos; no es una opinión. Por defecto devuelve los indicadores principales.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `presidente` | texto | sí | Apellido o nombre del presidente: Sánchez, Rajoy, Zapatero o Aznar. |
| `area` | texto | no | Todos los indicadores de un área: Empleo, Economía, Precios, Vivienda, Cuentas públicas... |
| `valoracion` | uno de: `mejor`, `peor`, `sin_cambio`, `sin_valorar` | no | Solo los indicadores con esa valoración. |
| `todos` | sí o no (`true`/`false`) | no | Todos los indicadores del balance (más de 200 en los mandatos recientes) en vez de los principales. |
| `desde_gobierno` | texto | no | Año en que empezó uno de sus gobiernos (por ejemplo 2020 o 2023 para Sánchez), para contar el balance desde ahí y no desde el principio. |

## Gobierno, Congreso y elecciones

### `gobierno`

**Gobierno de España y gobiernos autonómicos**

Quién gobierna: el presidente, los vicepresidentes y los ministros del Gobierno de España con su cartera, su partido y desde cuándo están (según La Moncloa), si el Gobierno está en funciones, los ministerios sin titular y los cambios de Gobierno. Con `ver: "historico"`, todos los gobiernos desde 1977; con `ver: "comunidades"`, el presidente y la fórmula de gobierno de cada comunidad autónoma. Úsalo para «¿quién es el ministro de Sanidad?», «¿quién preside Aragón?» o «¿cuántos gobiernos tuvo González?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `ver` | uno de: `actual`, `historico`, `comunidades` | no | `actual` (por defecto): el Gobierno de hoy. `historico`: los gobiernos desde 1977. `comunidades`: los gobiernos autonómicos. |
| `consulta` | texto | no | Para filtrar: un ministerio o una persona («sanidad», «Robles») en `actual`; una comunidad, un presidente o un partido en `comunidades`. |

### `seguimiento_del_gobierno`

**Nueva legislatura y seguimiento del Gobierno**

El seguimiento del Gobierno de la nueva legislatura: los pasos hasta tenerlo (resultados, constitución de las Cortes, consultas, investidura, toma de posesión) con su fecha y su fuente, cuántos días lleva en funciones frente a otras legislaturas, el marcador de doce datos (paro, afiliación, inflación, PIB, deuda, déficit, salario mínimo, pensiones, alquiler, vivienda, euríbor) desde la toma de posesión, sus leyes y decretos-ley, y con `ver: "ministerios"` los datos del área de cada ministerio. `ver: "diario"` da lo que ha pasado cada día. Úsalo para «¿cuándo habrá Gobierno?», «¿cuántos días lleva en funciones?», «¿cómo ha cambiado el paro desde que gobierna?» o «¿qué datos tiene el Ministerio de Sanidad?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `ver` | uno de: `resumen`, `ministerios`, `diario` | no | `resumen` (por defecto): pasos, días y marcador. `ministerios`: cada ministerio con su titular y sus datos. `diario`: lo que ha pasado cada día, del más reciente al más antiguo. |
| `consulta` | texto | no | Con `ver: "ministerios"`: un ministerio o su titular («sanidad», «vivienda», «Robles»). |
| `desde` | texto | no | Con `ver: "diario"`: desde qué fecha (2026-12 o 2026-12-15). |
| `limite` | número entero, de 1 a 60 | no | Cuántos resultados como mucho (20 por defecto). |

### `congreso_de_los_diputados`

**Congreso: escaños y grupos**

El reparto de escaños del Congreso de los Diputados (la legislatura actual y la anterior), qué partidos están en el Gobierno o lo apoyaron, y el resumen de las votaciones del Pleno: cuánto vota cada grupo a favor o en contra, su asistencia y con qué frecuencia coinciden dos grupos. Úsalo para «¿cuántos diputados tiene cada partido?» o «¿cuánto coinciden PP y Vox al votar?».

No lleva parámetros.

### `buscar_votaciones`

**Votaciones del Pleno del Congreso**

Busca entre las votaciones del Pleno del Congreso y dice qué votó cada grupo parlamentario (sí, no o abstención), el resultado y el recuento, con el enlace al Diario de Sesiones. Se puede buscar por texto, fechas, tipo de votación, resultado o por el voto de un grupo. Úsalo para «¿qué votó cada partido en el decreto de vivienda?» o «votaciones que el PSOE perdió en 2025».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `consulta` | texto | no | Palabras del asunto votado: «vivienda», «amnistía», «presupuestos», «27/2026». |
| `desde` | texto | no | Desde qué fecha: un año (2025), un mes (2025-03) o un día (2025-03-15). |
| `hasta` | texto | no | Hasta qué fecha, con el mismo formato. |
| `tipo` | texto | no | Tipo de votación, por alguna palabra de su nombre: «decretos-leyes», «proposición no de ley», «mociones», «totalidad», «dictamen». |
| `resultado` | uno de: `aprobada`, `rechazada` | no | Solo las aprobadas o solo las rechazadas. |
| `grupo` | texto | no | Un grupo parlamentario, por sigla o nombre (PP, PSOE, VOX, SUMAR, ERC, JUNTS, BILDU, PNV, MIXTO), para filtrar por su voto con `voto`. |
| `voto` | uno de: `si`, `no`, `abstencion` | no | Con `grupo`: solo las votaciones en las que ese grupo votó así. |
| `ajustadas` | sí o no (`true`/`false`) | no | Solo las que se decidieron por cinco votos o menos. |
| `limite` | número entero, de 1 a 50 | no | Cuántos resultados como mucho (15 por defecto). |

### `resultados_elecciones`

**Resultados de las elecciones**

Resultados de las elecciones generales al Congreso desde 1977: votos, porcentaje, escaños y participación. Con `lugar`, el resultado en una comunidad autónoma o provincia (desde 1986) o en un municipio (2019, 2023 y 2026), con el de España al lado y el cambio desde la elección anterior. Las de 2026 son el escrutinio provisional de Interior hasta que haya definitivo. Sin `fecha`, las más recientes. Con `convocatoria`, también las últimas autonómicas de cada comunidad (`lugar`: la comunidad), las europeas desde 1987 y las municipales desde 1979 (suma de España). Úsalo para «¿quién ganó en 2011?», «resultados en Cádiz», «¿qué se votó en Getafe en 2023?», «resultado de las últimas elecciones andaluzas» o «europeas de 2019».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `convocatoria` | uno de: `generales`, `autonomicas`, `europeas`, `municipales` | no | Qué elecciones: `generales` (por defecto), `autonomicas` (las últimas de cada comunidad; con `lugar`, las de esa comunidad), `europeas` o `municipales` (el conjunto de España; `fecha` elige el año y `todas` las lista). |
| `fecha` | texto | no | El año de las elecciones (2023) o su fecha (2019-11-10; en 2019 hubo dos). Sin ella, las más recientes. |
| `lugar` | texto | no | Una comunidad autónoma, una provincia o un municipio (nombre o código INE). Sin él, el resultado nacional con escaños. |
| `tipo` | uno de: `municipio`, `provincia`, `comunidad` | no | Para elegir cuando el nombre vale para varios (Málaga es municipio y provincia). |
| `todas` | sí o no (`true`/`false`) | no | `true` para la lista de todas las elecciones generales desde 1977 (o de las europeas o municipales, con `convocatoria`) con su ganador y su participación. |
| `limite` | número entero, de 1 a 40 | no | Cuántos resultados como mucho (20 por defecto). |

### `encuestas_electorales`

**Encuestas electorales**

Las encuestas de intención de voto para las elecciones generales: las últimas publicadas con su estimación de voto y escaños, la media de encuestas, las de una empresa concreta y, tras unas elecciones, qué empresa se acercó más al resultado. También la valoración de líderes según las encuestas privadas. Úsalo para «¿qué dicen las encuestas?», «últimas encuestas de 40dB» o «¿qué encuestadora acertó más en 2023?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `ver` | uno de: `ultimas`, `media`, `acierto`, `empresas`, `lideres` | no | `ultimas` (por defecto): las encuestas más recientes y la media. `media`: la media en el tiempo. `acierto`: cada empresa frente al resultado. `empresas`: la lista de empresas. `lideres`: valoración de líderes y presidente preferido. |
| `empresa` | texto | no | Solo las encuestas de una empresa o de un medio: «GAD3», «40dB», «Sigma Dos», «El País». |
| `ciclo` | texto | no | El año de las elecciones a las que se refieren las encuestas: 2023 o 2026. Por defecto, el último. |
| `desde` | texto | no | Encuestas con trabajo de campo desde esa fecha (2026, 2026-10 o 2026-10-15). |
| `hasta` | texto | no | Hasta esa fecha. |
| `hipotesis` | sí o no (`true`/`false`) | no | Incluir también las hipótesis alternativas de una misma encuesta (por defecto, solo la principal). |
| `limite` | número entero, de 1 a 40 | no | Cuántos resultados como mucho (8 por defecto). |

### `barometro_cis`

**Barómetros del CIS**

Principales problemas de España, valoración de la economía, estimación de voto, notas y confianza en líderes y ministros según los barómetros incorporados del Centro de Investigaciones Sociológicas. Por defecto devuelve la última ficha disponible. Con `problema` devuelve la evolución según los estudios con dato, y con `ver: "historico"` la selección de 1996 a 2019. Úsalo para «¿cuál es el principal problema según el CIS?» o «¿cómo ha evolucionado la preocupación por la vivienda?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `ver` | uno de: `resumen`, `completo`, `lista`, `problemas_en_el_tiempo`, `historico` | no | `resumen` (por defecto), `completo` (detalle), `lista` (colección principal), `problemas_en_el_tiempo` (máximo y último valor de los barómetros incorporados con dato) o `historico` (selección de 1996 a 2019). |
| `problema` | texto | no | Un problema para ver su evolución: «vivienda», «paro», «inmigración», «corrupción». |
| `estudio` | texto | no | Número de estudio del CIS (por ejemplo 3587) para ver ese barómetro. |
| `fecha` | texto | no | Año y mes del barómetro (2025-06) en vez del número de estudio. |

### `parlamento_europeo`

**Parlamento Europeo: eurodiputados españoles y votaciones**

Los 61 eurodiputados elegidos en España en el Parlamento Europeo (partido, grupo del Parlamento y en qué parte de las votaciones votó cada uno) y lo que votó cada partido español en las votaciones finales del Pleno desde julio de 2024 (sí, no, abstención o dividido), con el resultado, el recuento de todo el Parlamento y el enlace a las votaciones nominales oficiales. Sin argumentos, el resumen por partido: escaños, cómo vota y con quién coincide. Con `consulta`, fechas o `ver: "votaciones"`, busca votaciones. Úsalo para «¿qué votó el PP en el Parlamento Europeo sobre Ucrania?», «¿quiénes son los eurodiputados de Vox?» o «¿cuánto coinciden PSOE y PP en Europa?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `ver` | uno de: `resumen`, `votaciones` | no | `resumen` (por defecto): partidos y eurodiputados; `votaciones`: la lista de votaciones, de la más reciente a la más antigua. |
| `consulta` | texto | no | Palabras del asunto votado, como las escribe el Parlamento: «Ucrania», «migración», «presupuesto», «Mercosur». |
| `desde` | texto | no | Desde qué fecha: un año (2025), un mes (2025-03) o un día (2025-03-15). |
| `hasta` | texto | no | Hasta qué fecha, con el mismo formato. |
| `partido` | texto | no | Un partido español, por sigla o nombre (PP, PSOE, VOX, SALF, Sumar, Podemos, ERC, Junts, PNV…): filtra los eurodiputados y, con `voto`, las votaciones. |
| `voto` | uno de: `si`, `no`, `abstencion` | no | Con `partido`: solo las votaciones en las que ese partido votó así. |
| `resultado` | uno de: `aprobada`, `rechazada` | no | Solo las aprobadas o solo las rechazadas. |
| `limite` | número entero, de 1 a 50 | no | Cuántos resultados como mucho (15 por defecto). |

## Leyes y Presupuestos

### `buscar_leyes`

**Buscar leyes**

Busca entre las leyes estatales del BOE (leyes, leyes orgánicas, reales decretos-leyes y reales decretos legislativos, más la Constitución, el Código Civil, el Código de Comercio, la Ley de Enjuiciamiento Criminal y la Ley Hipotecaria) por palabras del título, materia, tipo, año, Gobierno que la aprobó o estado (vigente o derogada). Sin argumentos, da cuántas normas con rango de ley aprobó cada Gobierno y cada año, y las últimas aprobadas. Úsalo para «leyes de vivienda», «decretos-leyes de 2025» o «¿cuántas leyes aprobó cada Gobierno?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `consulta` | texto | no | Palabras del título o de la materia: «vivienda», «protección de datos», «amnistía»; o el número: «12/2023». |
| `materia` | texto | no | Una materia del BOE: «Arrendamientos urbanos», «Impuestos», «Seguridad Social». |
| `tipo` | uno de: `ley`, `ley-organica`, `real-decreto-ley`, `real-decreto-legislativo`, `constitucion`, `real-decreto`, `decreto` | no | El rango de la norma. «constitucion», «real-decreto» y «decreto» solo traen la Constitución y los códigos clásicos (Civil, de Comercio, Enjuiciamiento Criminal, Ley Hipotecaria). |
| `ano` | número entero, de 1850 a 2100 | no | Año de la norma. |
| `desde` | texto | no | Desde qué fecha (2020, 2020-06 o 2020-06-15), en vez de `ano`. |
| `hasta` | texto | no | Hasta qué fecha. |
| `gobierno` | texto | no | El Gobierno que la aprobó: un presidente («Rajoy», «Sánchez») o un Gobierno concreto («sanchez-2», «aznar-1»). |
| `estado` | uno de: `vigente`, `derogada`, `anulada`, `vigencia-agotada` | no | Solo las que están en ese estado. |
| `limite` | número entero, de 1 a 50 | no | Cuántos resultados como mucho (15 por defecto). |

### `consultar_ley`

**Ficha de una ley**

La ficha de una ley estatal: título, rango, fechas de aprobación y de entrada en vigor, si sigue vigente, con qué Gobierno se aprobó, qué leyes deroga o modifica, sus materias, el enlace al texto oficial del BOE y, cuando la web la tiene, una explicación en llano de qué cambia y a quién afecta (normal por defecto; con `estilo: "coloquial"`, la versión para quien no sabe nada de leyes). Úsalo después de `buscar_leyes` o directamente con «Ley 12/2023» o un identificador del BOE.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `ley` | texto | sí | El identificador del BOE («BOE-A-2023-12203»), el rango y el número («Ley Orgánica 3/2018», «Real Decreto-ley 44/2026») o palabras del título. |
| `estilo` | uno de: `normal`, `coloquial` | no | La versión de la explicación en llano: «normal» (por defecto, clara y neutra) o «coloquial» (como se le contaría a un amigo, sin palabras legales). Pide «coloquial» solo si el usuario quiere que se lo expliquen de forma muy sencilla o coloquial. |

### `iniciativas_legislativas`

**Leyes en tramitación en el Congreso**

Los proyectos de ley del Gobierno y las proposiciones de ley de los grupos en el Congreso: quién los presentó, cuándo, en qué estado están (aprobada, rechazada, retirada, caducada...) y su último trámite. Sin argumentos, el resumen de la legislatura. Úsalo para «¿qué leyes presentó Sumar?» o «¿qué pasó con la ley de vivienda turística?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `consulta` | texto | no | Palabras del título: «vivienda», «familias», «función pública». |
| `autor` | texto | no | Quién la presentó: «Gobierno», «Popular», «Socialista», «Sumar», «Vox», «Junts»... |
| `tipo` | uno de: `proyecto`, `proposicion` | no | `proyecto`: proyectos de ley del Gobierno. `proposicion`: proposiciones de ley de los grupos, el Senado o las comunidades. |
| `estado` | uno de: `aprobada`, `rechazada`, `retirada`, `decaida`, `inadmitida`, `subsumida`, `cerrada`, `caducada` | no | Solo las que acabaron así. |
| `desde` | texto | no | Presentadas desde esa fecha (2025, 2025-03). |
| `hasta` | texto | no | Presentadas hasta esa fecha. |
| `limite` | número entero, de 1 a 50 | no | Cuántos resultados como mucho (12 por defecto). |

### `presupuestos_del_estado`

**Presupuestos Generales del Estado**

Los Presupuestos Generales del Estado partida a partida: el total, si están aprobados o prorrogados, el reparto por políticas de gasto (pensiones, deuda, defensa, sanidad, educación...) y por ministerios, y los programas de cada una. Con `partida`, busca una política, un ministerio o un programa y da su importe y su desglose. Úsalo para «¿cuánto se gasta en pensiones?», «presupuesto de Defensa» o «¿están prorrogados los Presupuestos?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `ano` | número entero, de 2000 a 2100 | no | Ejercicio. Por defecto, el más reciente. |
| `ver` | uno de: `politicas`, `ministerios` | no | `politicas` (por defecto): por políticas de gasto. `ministerios`: por ministerios y secciones. |
| `partida` | texto | no | Nombre de una política, un ministerio o un programa («pensiones», «defensa», «vivienda»), o el código de un programa («941M»). |
| `limite` | número entero, de 1 a 20 | no | Cuántos resultados como mucho (8 por defecto). |

## Actualidad y dinero público

### `titulares_de_prensa`

**Titulares: la misma noticia en cada medio**

Herramienta aparte, solo de prensa: los datos oficiales nunca llevan titulares mezclados. Los titulares de las últimas horas de 49 medios españoles, agrupados por noticia: cómo titula cada medio el mismo asunto, con el enlace a cada uno y la orientación del medio según el CIS (de 1, izquierda, a 10, derecha). Solo titulares y enlaces, sin resúmenes. Cuando hay una relación concreta añade contexto_estadistico con fuente, periodo y enlace al indicador nacional; no verifica los titulares. Sin argumentos, las noticias que cuentan más medios a la vez. Úsalo para «¿de qué habla hoy la prensa?», «¿cómo titulan los medios lo de X?» o «titulares de El País».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `consulta` | texto | no | Un asunto para buscar en los titulares: «vivienda», «presupuestos», un nombre propio. |
| `tema` | uno de: `actualidad`, `politica`, `economia`, `internacional`, `sociedad`, `justicia` | no | Solo las noticias de un tema. |
| `medio` | texto | no | Los últimos titulares de un medio: «El País», «ABC», «elDiario.es», «RTVE»... |
| `limite` | número entero, de 1 a 25 | no | Cuántos resultados como mucho (6 por defecto). |
| `titulares_por_noticia` | número entero, de 1 a 30 | no | Cuántos titulares de cada noticia como mucho, repartidos por orientación (8 por defecto). |

### `medios_de_comunicacion`

**Medios y su orientación según el CIS**

La lista de medios que sigue la web con la orientación ideológica que les atribuye el público según el estudio 3511 del CIS: una nota de 1 (izquierda) a 10 (derecha), cómo se calcula y con cuántas respuestas. Es una percepción medida por una encuesta oficial, no una etiqueta de la web. Úsalo para «¿qué orientación tiene tal periódico?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `consulta` | texto | no | Para filtrar: el nombre de un medio, «prensa», «radio», «televisión», «regional» o una comunidad. |

### `contratos_y_subvenciones`

**Contratos públicos y subvenciones**

A quién contrata y a quién subvenciona el sector público: todo lo adjudicado en los doce últimos meses según la Plataforma de Contratación y las plataformas autonómicas (importe, contratos menores, contratos con una sola oferta, por procedimiento y tipo de órgano, las empresas que más se adjudican y los órganos que más adjudican), las licitaciones más recientes (objeto, órgano, importe y adjudicatario), las convocatorias de subvenciones por año, las mayores concesiones recientes y los mayores beneficiarios de cada año. Úsalo para «contratos de limpieza», «¿quién recibe más subvenciones?» o «últimas convocatorias de ayudas».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `ver` | uno de: `resumen`, `doce_meses`, `licitaciones`, `adjudicatarios`, `organos`, `convocatorias`, `concesiones`, `beneficiarios` | no | `resumen` (por defecto sin `consulta`), `doce_meses` (todo lo adjudicado en los doce últimos meses: importe, contratos menores, ofertas únicas, por procedimiento, tipo de órgano y tipo de contrato), `licitaciones` (por defecto con `consulta`), `adjudicatarios` (las empresas que más se adjudican en doce meses), `organos` (los que más adjudican), `convocatorias` de subvenciones, mayores `concesiones` recientes o mayores `beneficiarios` de un año. |
| `consulta` | texto | no | Palabras para buscar en el objeto, el órgano o el nombre: «limpieza», «Ayuntamiento de Madrid», «hidrógeno». |
| `adjudicadas` | sí o no (`true`/`false`) | no | En `licitaciones`: solo las ya adjudicadas. |
| `ano` | número entero, de 2000 a 2100 | no | En `beneficiarios`: el año (por defecto, el último). |
| `limite` | número entero, de 1 a 50 | no | Cuántos resultados como mucho (12 por defecto). |

### `datos_a_fondo`

**Apartados a fondo: población, inversión, alquiler, zonas tensionadas, electricidad, inflación, coste de vida real, embalses, precios y consumo de los alimentos, comercio exterior, compañías de teléfono e internet, España en el mundo y previsiones**

Datos que no son una serie simple y que la web trata en un apartado propio: la pirámide de población por edad y sexo, los nacidos en el extranjero por país de nacimiento, cuánto de la inversión presupuestada por el Estado se llega a ejecutar cada año, quién es el dueño de las viviendas en alquiler (particulares, empresas y fondos, según las estimaciones públicas), las viviendas sin residentes y las vacías por provincia (Censo 2021; por municipio, en `consultar_territorio`), quién vive de alquiler por nacionalidad, España frente a los países de la OCDE y del G20 (PIB por habitante, paro, salarios, deuda, esperanza de vida y otros indicadores del Banco Mundial, la OCDE y el FMI, con la clasificación de 46 países) las previsiones del FMI para España a cinco años (PIB, paro, inflación, deuda y déficit), que son previsiones y no datos, con qué tecnologías se produce la electricidad (eólica, solar, nuclear, gas, hidráulica...) en España y en cada comunidad autónoma, según Red Eléctrica, y la inflación de cada tipo de hogar (por renta, edad, composición y vivienda en propiedad o alquiler), un cálculo propio con los índices del IPC y la Encuesta de Presupuestos Familiares del INE, el mapa de la inflación (la subida de los precios en cada provincia y comunidad, en general y por grupos, con el adelanto del INE) y lo que se lleva el alquiler (qué parte de la renta se va en pagarlo, por renta, edad, nacionalidad y comunidad, un cálculo propio con los microdatos de la Encuesta de Condiciones de Vida), y el coste de vida real según cómo se paga la casa (quien busca alquiler, con el Índice Inmobiliario Fotocasa; quien compra ahora con hipoteca, con la Estadística de Hipotecas del INE; quien la tiene pagada), también un cálculo propio, por provincia; y cada uno de los 375 embalses del Boletín Hidrológico (MITECO) en la última semana, con su provincia, su cuenca, su capacidad y cómo estaba hace un año, para contestar «¿cómo está el embalse de Almendra?» o «¿cómo están los embalses de Cáceres?»; y los precios de los alimentos del campo a la mesa (Ministerio de Agricultura): lo que cobra quien produce por unos cien productos agrarios cada semana y, en una treintena de alimentos frescos, el precio en origen frente al de los mercados mayoristas de Mercas, para «¿cuánto cobra el agricultor por la naranja?»; lo que compran los hogares para comer en casa en los últimos doce meses (panel de consumo del Ministerio de Agricultura): unos 700 productos en España, con el gasto y la cantidad por persona y el precio medio pagado, y las grandes categorías en cada comunidad, para «¿cuánto aceite de oliva se compra por persona?» o «¿cuánto gasta en comida un gallego?»; las zonas de mercado residencial tensionado de la Ley de Vivienda (qué municipios, o qué barrios, lo son, desde cuándo y hasta cuándo, por comunidad, según el Ministerio de Vivienda; la de un municipio también en `consultar_territorio`); y el comercio exterior de bienes de la Agencia Tributaria en los últimos doce meses publicados: a qué países vende y de cuáles compra España, cada comunidad y cada provincia, y qué productos, para «¿a qué países exporta Huelva?» o «¿qué vende Navarra fuera?»; y las compañías de teléfono e internet según la CNMC (licencia CC BY-SA 4.0): qué parte de las líneas de internet fijo y de móvil tiene cada una en el último mes y cuántos números de móvil ganó y perdió cada una por portabilidad en los doce últimos meses, para «¿qué compañía tiene más clientes de móvil?» o «¿quién gana clientes con la portabilidad?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `tema` | uno de: `piramide_de_poblacion`, `nacidos_en_el_extranjero`, `ejecucion_de_la_inversion`, `propiedad_del_alquiler`, `viviendas_sin_residentes`, `inquilinos_por_nacionalidad`, `espana_en_el_mundo`, `previsiones_del_fmi`, `generacion_electrica`, `inflacion_por_hogar`, `mapa_de_la_inflacion`, `lo_que_se_lleva_el_alquiler`, `coste_de_vida`, `embalses`, `precios_de_los_alimentos`, `consumo_de_alimentos`, `zonas_tensionadas`, `comercio_exterior`, `telecomunicaciones` | sí | Qué apartado. |
| `consulta` | texto | no | En `zonas_tensionadas`: una comunidad («Cataluña») o un municipio («Gijón»); sin ella, todas. En `espana_en_el_mundo`: el indicador del que se quiere la clasificación de países («esperanza de vida», «salario medio», «deuda pública»); sin ella, la lista de indicadores con el puesto de España. En `generacion_electrica`: la comunidad autónoma de la que se quiere el reparto por tecnología («Galicia»); sin ella, España y el resumen de las 19. En `inflacion_por_hogar`: el tipo de hogar del que se quiere la serie mes a mes («alquiler», «65 años o más»); sin ella, todos los tipos en el último mes. En `mapa_de_la_inflacion`: el grupo del IPC («alimentos», «vivienda y luz», «transporte»); sin ella, el índice general. En `coste_de_vida`: la provincia («Madrid»); sin ella, España, las provincias donde más sube y la serie. En `embalses`: un embalse («Almendra»), una provincia («Cáceres»), una comunidad («Aragón») o una cuenca («cuenca del Ebro»); sin ella, España, los más llenos y los más vacíos y cada cuenca. En `precios_de_los_alimentos`: un producto («aceite», «naranja», «huevos», «trigo», «porcino»); sin ella, los alimentos frescos en origen y en Mercas y los precios en origen que más suben y bajan. En `consumo_de_alimentos`: un producto («aceite de oliva», «leche», «merluza»), una comunidad («Galicia») o los dos («aceite en Andalucía»); sin ella, el total y las grandes categorías de España y el gasto de cada comunidad. En `comercio_exterior`: una provincia («Huelva») o una comunidad («Aragón»); sin ella, España y las provincias que más exportan. |
| `limite` | número entero, de 1 a 60 | no | Cuántas filas como mucho en los apartados con lista (años o provincias). |

### `calculadoras`

**Calculadoras: subida de precios, sueldo, hipoteca y piso**

Las cuatro cuentas de la página de calculadoras de la web, con los datos oficiales de hoy: cuánto ha subido la vida desde un año (IPC), si un sueldo ha subido más o menos que los precios, la cuota de una hipoteca con el euríbor actual (o a tipo fijo) y cuántos años de sueldo cuesta un piso. Úsalo para «¿cuánto valen hoy 1.000 € de 2010?», «¿he perdido poder de compra?» o «¿cuánto pagaría de hipoteca por 200.000 € a 30 años?».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `calculo` | uno de: `lo_que_ha_subido_la_vida`, `sueldo_frente_a_precios`, `cuota_hipoteca`, `anos_de_sueldo_para_un_piso` | sí | Qué cuenta. |
| `desde_ano` | número entero, de 1950 a 2100 | no | Subida de precios y sueldo: el año de partida (el mismo mes del último IPC). |
| `importe` | número, de 0 a 100000000 | no | Subida de precios: la cantidad en euros (1.000 por defecto). Hipoteca: lo que se pide prestado (150.000 por defecto). |
| `sueldo_entonces` | número, desde 0 | no | Sueldo del año de partida, en euros. |
| `sueldo_ahora` | número, desde 0 | no | Sueldo de hoy, en euros (en la misma unidad que el de entonces). |
| `anos` | número entero, de 1 a 40 | no | Hipoteca: plazo en años (25 por defecto). |
| `diferencial` | número, de 0 a 10 | no | Hipoteca variable: puntos que se suman al euríbor (1 por defecto). |
| `tipo_fijo` | número, de 0 a 20 | no | Hipoteca fija: el interés anual en %. Sin él, variable con el euríbor. |
| `metros` | número, de 10 a 1000 | no | Piso: superficie en m² (90 por defecto). |
| `precio_m2` | número, desde 0 | no | Piso: precio del metro cuadrado (por defecto, la media de España). |
| `sueldo` | número, desde 0 | no | Piso: sueldo bruto al año (por defecto, el salario medio). |

### `calcular_tu_inflacion`

**Calcular tu inflación**

La misma cuenta que la calculadora «Tu inflación» de la web: cuánto ha subido en un año lo que gasta un hogar, con la subida oficial de cada grupo del IPC (INE) en su provincia o comunidad. Se le pasa lo que se gasta al mes en cada grupo (en euros) o un tipo de hogar («alquiler», «65 años o más», «el 20 % con menos renta»), cuyo gasto medio sale de la Encuesta de Presupuestos Familiares. Sin gastos ni tipo de hogar, usa el gasto medio de todos los hogares. Es un cálculo, no una estadística oficial: da siempre el IPC oficial al lado.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `lugar` | texto | no | Provincia o comunidad autónoma («Soria», «Galicia»); sin él, toda España. |
| `tipo_de_hogar` | texto | no | Un tipo de hogar para usar su gasto medio («alquiler», «65 años o más», «pareja con hijos», «el 20 % con menos renta»). Los gastos que se pasen aparte lo sustituyen en su grupo. |
| `alimentos` | número, de 0 a 100000 | no | Euros al mes en alimentos. |
| `alcohol_y_tabaco` | número, de 0 a 100000 | no | Euros al mes en alcohol y tabaco. |
| `ropa_y_calzado` | número, de 0 a 100000 | no | Euros al mes en ropa y calzado. |
| `vivienda_y_luz` | número, de 0 a 100000 | no | Euros al mes en vivienda y luz. |
| `muebles_y_hogar` | número, de 0 a 100000 | no | Euros al mes en muebles y hogar. |
| `sanidad` | número, de 0 a 100000 | no | Euros al mes en sanidad. |
| `transporte` | número, de 0 a 100000 | no | Euros al mes en transporte. |
| `telefono_e_internet` | número, de 0 a 100000 | no | Euros al mes en telefono e internet. |
| `ocio_y_cultura` | número, de 0 a 100000 | no | Euros al mes en ocio y cultura. |
| `ensenanza` | número, de 0 a 100000 | no | Euros al mes en ensenanza. |
| `bares_y_hoteles` | número, de 0 a 100000 | no | Euros al mes en bares y hoteles. |
| `seguros_y_bancos` | número, de 0 a 100000 | no | Euros al mes en seguros y bancos. |
| `cuidado_personal` | número, de 0 a 100000 | no | Euros al mes en cuidado personal. |

### `parametros_oficiales`

**Parámetros oficiales: IPREM, salario mínimo, IRAV, IRPH, interés legal, pensiones y precios regulados**

Las cifras que fija una norma y que hacen falta para calcular cosas de la vida diaria, con la norma y el enlace al BOE o al organismo de cada una: el salario mínimo (con el del año que viene si ya está aprobado y el puesto de España en la UE), el IPREM (ayudas, becas, subsidio), el IRAV (lo más que puede subir el alquiler al actualizarlo), el IRPH, el euríbor oficial y los demás tipos de referencia de las hipotecas, el interés legal del dinero y el de demora (Hacienda y facturas), el ingreso mínimo vital, la pensión máxima, la no contributiva y la subida de las pensiones, la base máxima de cotización, el IVA, el precio máximo del butano y la tarifa de último recurso del gas. Sin argumentos, todos por grupos; con `parametro`, el detalle de uno.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `parametro` | texto | no | El parámetro: «IPREM», «IRPH», «IRAV», «interés legal», «salario mínimo», «butano». |
| `grupo` | uno de: `salario-y-alquiler`, `rentas-y-prestaciones`, `pensiones`, `cotizacion`, `intereses`, `hipotecas`, `impuestos`, `energia` | no | Solo un grupo, sin `parametro`. |

## Para entender y citar

### `glosario`

**Glosario: qué significa cada término**

Explica en llano los términos que aparecen en los datos: variación interanual, punto porcentual, mediana, PIB, EPA, paro registrado frente a paro de la EPA, IPC, déficit y deuda, euríbor, prima de riesgo, AROPE, real decreto-ley, presupuestos prorrogados... Sin argumentos, lista los términos.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `termino` | texto | no | El término: «prima de riesgo», «EPA», «punto porcentual». |

### `sobre_los_datos`

**Sobre los datos: método, licencia y erratas**

De dónde salen los datos de ¿Cómo va España? y cómo usarlos: las reglas de la web, la licencia (CC BY 4.0), cómo citar, los organismos de origen, la fe de erratas y las revisiones que hacen las fuentes oficiales de datos ya publicados. Úsalo cuando haga falta explicar la fiabilidad, el origen o la licencia de un dato, cuánto cuesta la web y cómo se paga, o cómo escribir a la web (correo de contacto para prensa, propuestas y colaboradores, y qué perfiles se buscan).

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `ver` | uno de: `general`, `fuentes`, `erratas`, `revisiones` | no | `general` (por defecto), `fuentes` (organismos), `erratas` (correcciones de la web) o `revisiones` (cambios de las fuentes). |
| `limite` | número entero, de 1 a 50 | no | Cuántos resultados como mucho (20 por defecto). |

### `search`

**Search Spain data (¿Cómo va España?)**

Busca en todo lo que ofrece ¿Cómo va España? y devuelve una lista de documentos con su título y su dirección: indicadores, municipios, provincias y comunidades, balances de mandato, leyes, Gobierno, elecciones, encuestas, CIS, Presupuestos, noticias y glosario. Es la herramienta genérica para conectores de investigación; después se lee cada documento con `fetch`. La consulta va en español. / Generic search over Spain's official statistics, laws, government, elections and polls (query in Spanish); read each result with `fetch`.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `query` | texto | sí | Qué se busca, en español: «paro», «alquiler en Málaga», «balance de Rajoy», «ley de vivienda», «encuestas». |

### `fetch`

**Fetch a document (¿Cómo va España?)**

Devuelve el documento completo de un resultado de `search`: los datos, su fuente y la dirección de su página para citarla. Los estudios de OCU se identifican como no oficiales y conservan sus condiciones de uso. / Returns the full document for a `search` result id.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `id` | texto | sí | El `id` de un resultado de `search`, por ejemplo «indicador:tasa-paro» o «ley:BOE-A-2023-12203». También vale la dirección de una página de la web. |

## Otras

### `estudios_consumo`

**Estudios de consumo de OCU**

Catálogo y resultados publicados de los estudios de consumo de OCU: supermercados, cesta de la compra, solvencia familiar, alimentos navideños y satisfacción. Son estudios y encuestas de una organización de consumidores, no estadísticas oficiales. Sin estudio devuelve las fichas; con estudio o edicion, observaciones con periodo, unidad, muestra, método y fuente. Las ediciones sin autorización y validación para este canal conservan la ficha y el enlace, sin cifras. No supone representatividad nacional, no completa territorios sin muestra ni une cestas o métodos diferentes. Úsalo para «datos de OCU», «supermercados baratos» o «solvencia familiar».

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `fuente` | texto | no | La fuente: OCU. Sin ella, todas las fuentes incorporadas. |
| `estudio` | texto | no | Identificador o título de un estudio del catálogo. |
| `edicion` | texto | no | Identificador exacto de una edición del estudio. |
| `consulta` | texto | no | Palabras para buscar en el título, tema o descripción: supermercados, cesta de la compra, solvencia familiar. |
| `territorio` | texto | no | Solo observaciones explícitas de ese territorio; no se aproxima con la provincia o España. |
| `entidad` | texto | no | Cadena, operador o entidad que figura en la observación. |
| `desde` | texto | no | Inicio del periodo observado: AAAA, AAAA-MM o AAAA-MM-DD. |
| `hasta` | texto | no | Final inclusivo del periodo observado, con el mismo formato. |
| `limite` | número entero, de 1 a 100 | no | Cuántos resultados como mucho (24 por defecto). |

### `fuentes_lgtbi`

**Fuentes y datos LGTBI+**

Busca registros oficiales, encuestas, estudios, índices y directorios LGTBI+. Sin id devuelve fichas breves; con id, detalle completo y procedencia; pregunta permite elegir un bloque del CIS (P4, P6–P11, P10a, P10b). Conserva base, método, verificación, alcance, límites y cita; las referencias sin base suficiente no ofrecen cifras.

| Parámetro | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `consulta` | texto | no |  |
| `tipo` | texto | no |  |
| `estado` | uno de: `verificado`, `parcial` | no |  |
| `id` | texto | no |  |
| `pregunta` | texto | no | Código del bloque de encuesta, por ejemplo P9 del CIS 3568. Conserva su base y todas las categorías. |
| `periodo` | texto | no |  |

## Guiones (*prompts*)

Algunos programas (Claude, VS Code) los ofrecen como atajos: piden lo que falta y lanzan la consulta.

| Guion | Qué hace | Pide |
|---|---|---|
| `como_va_espana` | Un repaso de las cifras principales de España con su fuente. | nada |
| `radiografia_de_un_lugar` | Los datos de un municipio, una provincia o una comunidad, comparados con España. | `lugar` |
| `comparar_presidentes` | Cómo se movió un indicador con cada presidente, con las mismas reglas y el aviso de contexto. | `indicador` (opcional) |
| `explicar_un_dato` | Un indicador explicado: qué mide, cuánto vale, cómo ha cambiado y cómo queda frente a la UE. | `indicador` |
| `que_dice_la_prensa` | Cómo titula cada medio un asunto, con la orientación de cada uno según el CIS. | `asunto` (opcional) |
