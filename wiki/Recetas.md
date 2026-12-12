# Recetas

Qué herramientas encajan con cada tipo de pregunta. El asistente las elige solo; esta página sirve para entender qué hace por debajo, para escribir mejores preguntas y para quien programe contra el servidor. Los argumentos son ejemplos: la lista completa de cada herramienta está en [Herramientas](Herramientas.md).

## Un dato de España

> ¿Cómo está el paro? ¿Cuánto ha subido la luz en un año?

1. `buscar_indicadores` con `{"consulta": "paro"}` da el identificador (`tasa-paro`), el último dato y a qué niveles existe.
2. `consultar_indicador` con `{"indicador": "tasa-paro"}` da el último dato con su periodo, el cambio en un año, el máximo y el mínimo, la media de la UE, la fuente con el código de la serie y la gráfica.

Para un tramo concreto: `{"indicador": "tasa-paro", "desde": "2008-T1", "hasta": "2014-T4"}`. Para comprobar una cita antigua: `{"indicador": "ipc-general", "publicado_el": "2026-12-01"}` da la serie tal como estaba publicada ese día (el historial se guarda desde el 30 de noviembre de 2026).

Para consultar solo el segundo semestre de 2024, usa `consultar_indicador` con `{"indicador": "precio-luz-hogares", "desde": "2024-S2", "hasta": "2024-S2"}`. Para el primer semestre, usa `2024-S1` en ambos campos.

## Una pregunta general

> ¿Cómo va España? ¿Cómo va la economía?

`resumen_de_espana` sin argumentos, o con `{"seccion": "economia"}`. Da las cifras principales con su último dato y su cambio en un año.

## Un lugar

> ¿Cómo está Soria? ¿Qué paro hay en mi pueblo?

- `consultar_territorio` con `{"lugar": "Soria", "tipo": "provincia"}` da la ficha del lugar con el dato de España al lado: por defecto, los datos principales de cada sección, y en `mas_datos` cuántos hay en cada una. Con `seccion` (`{"lugar": "Soria", "tipo": "provincia", "seccion": "vivienda"}`), todos los de esa sección con su cifra exacta y su desglose; con `detalle: "todo"`, la ficha entera; con `indicador`, la serie de un dato en ese lugar: `{"lugar": "Gijón", "indicador": "paro-registrado"}`.
- `ultimos_datos` con `{"territorio": "Cáceres"}` da lo que se ha publicado de ese lugar en los últimos días.
- Si el lugar se llama igual que otro (Soria municipio y Soria provincia), sin `tipo` se entiende el municipio; con `"tipo": "provincia"` sale la provincia.

## Comparar lugares

> ¿Qué comunidad tiene más paro? ¿Dónde está España en la UE en deuda?

`comparar_territorios` con `{"indicador": "tasa-paro", "nivel": "comunidades"}`, `"provincias"` o `"paises_ue"`, y `orden` si se quiere de menor a mayor.

Para los municipios, `{"indicador": "renta-media", "nivel": "municipios"}`: ordena los de más de 20.000 habitantes con el último dato, como las páginas de `/clasificacion/` de la web, y en `entre_todos_los_municipios` da los diez primeros y los diez últimos de todos. Si de ese indicador no hay clasificación de municipios, la respuesta dice de cuáles sí (`clasificaciones_de_municipios`).

Dentro de un territorio, `dentro_de`: con `"nivel": "municipios"`, todos los municipios de una provincia o comunidad, también los pequeños (`{"indicador": "poblacion", "nivel": "municipios", "dentro_de": "Teruel", "orden": "menor_a_mayor"}`); con `"nivel": "provincias"`, las provincias de una comunidad (`{"indicador": "tasa-paro", "nivel": "provincias", "dentro_de": "Andalucía"}`, para «¿qué provincia andaluza tiene más paro?»).

## Comprobar las cifras de un texto

> Comprueba las cifras de este artículo. ¿Es verdad que el paro está en el 10,5 %?

El asistente lee el texto (o el PDF que le hayas dado) y saca las cifras; el servidor no recibe el documento, solo la lista. `comprobar_cifras` las coteja con las series publicadas, sin IA, y devuelve un veredicto por cifra con el periodo y la fuente del dato.

```json
{
  "fecha_del_texto": "2026-12-01",
  "cifras": [
    {"cita": "El paro ha bajado hasta el 10,2 %", "dato": "tasa de paro", "valor": 10.2, "unidad": "%"},
    {"cita": "En Andalucía ronda el 15 %", "dato": "tasa de paro", "valor": 15, "unidad": "%", "lugar": "Andalucía", "matiz": "aproximada"},
    {"cita": "Hay 30.000 parados menos que hace un año", "dato": "paro registrado", "valor": 30000, "unidad": "personas", "tipo": "variacion", "sentido": "baja", "desde": "hace un año"}
  ]
}
```

- Una fila por cifra, con la frase literal en `cita`. Hasta 20 por llamada.
- `fecha_del_texto` importa: un texto de marzo citaba el dato de marzo. Sin ella se coteja como si fuera de hoy.
- `periodo` solo si el texto lo dice («en el tercer trimestre», «en 2024»).
- Pasa `estado_citado` si la frase califica el dato como avance, provisional, estimado, previsión o definitivo. Sin estado declarado o identificable, el cotejo es numérico. La explicación y la cita conservan la marca de la observación. Si el número coincide y la edición carece de estado documentado, la afirmación sobre su estado queda sin comprobar.
- Si el texto nombra la estadística («según la EPA»), va en `fuente_citada`, y lo mejor es pasar en `dato` el identificador exacto de `buscar_indicadores`.
- Las causas, las opiniones, las previsiones, las promesas, los récords y los puestos en una clasificación van con `tipo: "otra"` y salen como «no comprobable».
- No hay ningún campo para quién lo dice: el veredicto es sobre la cifra.

Los ocho veredictos y cómo presentarlos están en [Campos de las respuestas](Campos-de-las-respuestas.md). El guion `comprobar_un_texto` hace todo esto con una orden.

## Presidentes

> ¿Cómo evolucionó la deuda con cada presidente? ¿Qué España deja Sánchez?

- `comparar_presidentes` con `{"indicador": "deuda-publica-pib"}`: cómo se movió con cada presidente, con las mismas reglas para todos y un aviso de contexto que el asistente debe transmitir.
- `balance_presidente` con `{"presidente": "Rajoy"}`: cómo estaba cada indicador al empezar y al acabar el mandato, por áreas y frente a la UE.

## Política

| Pregunta | Herramienta y argumentos |
|---|---|
| ¿Quién es el ministro de Hacienda? | `gobierno` con `{"consulta": "Hacienda"}` |
| ¿Cuántos días lleva el Gobierno en funciones? | `seguimiento_del_gobierno` |
| ¿Cómo votó cada grupo la ley de vivienda? | `buscar_votaciones` con `{"consulta": "vivienda"}` |
| ¿Qué votó el PP en el Parlamento Europeo sobre Ucrania? | `parlamento_europeo` con `{"ver": "votaciones", "consulta": "Ucrania", "partido": "PP"}` |
| ¿Quién ganó en Cuenca en las últimas generales? | `resultados_elecciones` con `{"convocatoria": "generales", "lugar": "Cuenca"}` |
| ¿Cuántos escaños tendría el PP con el 36 % del voto? | `simular_escanos` con `{"porcentajes": ["PP=36"]}` (es una simulación, no una predicción) |
| ¿En qué provincias se decidió el último escaño por menos votos? | `simular_escanos` sin argumentos: mira `escanos_en_el_filo` |
| ¿Qué dicen las encuestas y quién acertó más? | `encuestas_electorales` con `{"ver": "media"}` y luego `{"ver": "acierto"}` |
| ¿Qué preocupa a los españoles según el CIS? | `barometro_cis` |

## Leyes y dinero público

| Pregunta | Herramienta y argumentos |
|---|---|
| ¿Qué leyes de vivienda se han aprobado desde 2020? | `buscar_leyes` con `{"consulta": "vivienda", "desde": "2020"}` |
| ¿Qué dice la ley de amnistía, en llano? | `consultar_ley` con `{"ley": "amnistía", "estilo": "coloquial"}` (la explicación va marcada como hecha con IA) |
| ¿En qué se gasta el Estado? | `presupuestos_del_estado` con `{"ver": "politicas"}` |
| ¿Quién recibe más contratos públicos? | `contratos_y_subvenciones` con `{"ver": "adjudicatarios"}` |
| ¿Cuánto es el salario mínimo o el IPREM? | `parametros_oficiales` con `{"parametro": "IPREM"}` |

## Calendario y novedades

- `proximas_publicaciones` con `{"dias": 7}`: qué datos salen y a qué hora. Con `indicador`, cuándo sale el siguiente de ese dato.
- `ultimos_datos`: lo publicado en los últimos días.
- `informes_de_organismos` con `{"organismo": "Banco de España"}`: los últimos informes y los próximos, con los datos oficiales al lado.

## Lo que cambia cada día

`en_directo` con `{"tipo": "boe_de_hoy"}`, `"avisos_meteorologicos"`, `"terremotos"`, `"precio_luz_mayorista"` o `"precio_luz_pvpc"`. Se lee de la fuente oficial en ese momento.

`problemas_de_suministro` con `{"medicamento": "amoxicilina"}` dice si hay un problema de suministro vigente según la AEMPS.

## Un dato que la web no tiene preparado

Si `buscar_indicadores` no encuentra el dato, el servidor puede ir a la fuente:

1. `buscar_catalogo` con `{"consulta": "hipotecas sobre viviendas"}` busca entre las tablas del INE, los conjuntos de Eurostat y las series del Banco de España, y avisa si ya hay un indicador revisado con ese dato.
2. `ver_dimensiones` con `{"fuente": "ine", "codigo": "<tabla>"}` da las variables y el filtro listo.
3. `consultar_ine`, `consultar_eurostat` o `consultar_bde` traen las cifras en ese momento.

Estas consultas directas no pasan por las comprobaciones de la web: el asistente debe decirlo y, si existe, preferir el indicador revisado. Para conjuntos de datos de ministerios, comunidades y ayuntamientos, `buscar_datasets` busca en datos.gob.es y data.europa.eu.

## Cuentas de bolsillo

- `calculadoras` con `{"calculo": "lo_que_ha_subido_la_vida", "desde_ano": 2010, "importe": 1000}`: cuánto valen hoy 1.000 € de 2010.
- `donde_vivir` con `{"nivel": "municipios", "comunidad": "Andalucía", "alquiler": 4, "invierno": 3}`: los municipios grandes ordenados por lo que se pide, con el porqué de cada uno.
- `desde_que_naciste` con `{"ano": 1990}`: cómo era España en 1990 frente al último dato, en 27 datos, con frases para leer y los euros de entonces en euros de hoy.
- `juego_mas_o_menos` sin nada: las cinco preguntas del juego de hoy; el asistente las hace de una en una y da la solución con su periodo.
- `calcular_tu_inflacion` con `{"lugar": "Valencia", "alimentos": 30, "vivienda_y_luz": 25, "transporte": 15}`: la inflación de una cesta propia (pesos en %).

## Para clase

- `actividades_de_clase` con `{"curso": "eso12", "materia": "Matemáticas"}`: las actividades de 1.º y 2.º de ESO de Matemáticas, con su tema y sus minutos.
- `actividades_de_clase` con `{"actividad": "porcentajes"}`: la actividad entera, con el saber del currículo, los pasos, las preguntas con respuesta modelo y la solución con las cifras de hoy y su periodo.
- `actividades_de_clase` con `{"municipio": "Teruel"}`: el reto con tu municipio, con las preguntas y las cifras de ese municipio frente a España.
- `actividades_de_clase` con `{"guia": "ia en clase"}`: cómo usar un asistente de IA en el aula, con la regla de comprobar cada cifra, las preguntas que funcionan y las actividades para trabajarlo.

## Estudios de consumo de OCU

1. `estudios_consumo` con `{"fuente":"ocu","consulta":"supermercados"}` encuentra las fichas y sus ediciones.
2. Usa el `id` devuelto como `estudio`, y una `edicion` si quieres una concreta. Añade `territorio` o `entidad` solo para observaciones de ese ámbito.
3. Conserva el periodo, la muestra, la cesta y el método al citar «según OCU». Si no hay autorización o validación, la respuesta ofrece ficha y enlace sin cifras. No representa una estadística oficial ni autoriza a unir ediciones incompatibles.

`search` con `{"query":"OCU solvencia familiar"}` y después `fetch` permite consultar las mismas fichas. `informes_de_organismos` con `{"organismo":"OCU"}` reúne las publicaciones y sus explicaciones. Los resúmenes propios de informes públicos siguen el flujo editorial normal, sin esperar el permiso para redistribuir tablas; `tipo` y `generado_con_ia` distinguen el artículo de la ficha y su elaboración.

## Titulares de prensa

`titulares_de_prensa` con `{"consulta": "presupuestos"}` da cómo titula cada medio la misma noticia, con la orientación que le atribuye el público según el CIS. `medios_de_comunicacion` da la lista de medios. Son herramientas aparte a propósito: los titulares nunca se mezclan con los datos.

## Para entender y citar

- `glosario` con `{"termino": "prima de riesgo"}`.
- `sobre_los_datos` con `{"ver": "erratas"}` o `{"ver": "revisiones"}`.
- En ChatGPT puedes pedir «Busca la tasa de paro y abre su ficha». `search` encuentra resultados y `fetch` abre la ficha por su identificador. También puedes pedir una herramienta especializada, como `consultar_indicador`, cuando esté habilitada en tu cuenta. [Conectar ChatGPT y comprobar los permisos](Conectar.md#chatgpt)
