# Fiabilidad

Para comprobar una cifra, busca el periodo que describe, el lugar al que corresponde y el enlace al original. Una consulta hecha hoy puede devolver un dato de otro año si es el último que ha publicado el organismo. La [verificación del 6 de diciembre de 2026](Verificacion.md) recoge ejemplos de las 41 herramientas con las fuentes que se usaron para contrastarlos.

## De dónde sale la respuesta

Los indicadores del catálogo se preparan antes de la consulta. La web y el MCP usan los mismos ficheros. La recogida nocturna y las recogidas previstas al publicarse ciertos datos buscan novedades. Cuando una descarga falla, el sistema vuelve a intentarlo y puede seguir mostrando el último periodo disponible. [Estado de los datos](https://comovaespana.es/estado/)

Algunas herramientas consultan directamente al INE, Eurostat, el Banco de España u otros organismos. Pueden reutilizar respuestas recientes. Si una pregunta necesita varias peticiones, `consulta_externa.cache_max_segundos` indica el mayor plazo de reutilización que ha solicitado el MCP. La fecha del dato se comprueba en la propia fuente. [Campos de las respuestas](Campos-de-las-respuestas.md)

El buscador de conjuntos de datos pregunta al portal en cada consulta, sin caché propia. `mostrados` cuenta las fichas que recibes. `encontrados` aparece cuando el portal comunica el total de coincidencias. El 6 de diciembre de 2026, dos consultas a data.europa.eu sobre incendios forestales devolvieron los mismos tres primeros conjuntos y totales de 52.131 y 52.134. El portal europeo servía dos copias con fechas diferentes según la compresión negociada. Abre `fuente.consulta` para repetir la búsqueda. Si el portal las comunica, `fuente.fecha_respuesta_http` y `fuente.edad_cache_http_segundos` identifican la hora y la antigüedad de la respuesta recibida. [Búsqueda en el portal europeo](https://data.europa.eu/api/hub/search/search?q=forest+fires&filter=dataset&limit=3)

## Cómo citar una serie o un territorio

Anota el indicador, la unidad, el territorio, el periodo y la fuente de ese desglose. Para la **ciudad de Madrid** en 2024, el INE publicó una esperanza de vida al nacer de **85,30 años** para ambos sexos. El código `IDB411819` identifica esa serie municipal. El organismo que publica el dato nacional puede ser otro. [Serie municipal del INE para 2024](https://servicios.ine.es/wstempus/js/ES/DATOS_SERIE/IDB411819?date=20240101:20241231&tip=A)

Si un valor lleva la marca **provisional**, el organismo puede revisarlo. Conserva esa marca al citarlo. Si comparas dos series, escoge periodos y unidades comunes. En los indicadores con historial, `publicado_el` recupera los valores de España que constaban al cierre del día elegido. La descripción de la serie y el organismo corresponden al catálogo actual. El campo `revisiones_de_la_fuente` recoge los cambios registrados. [Cómo leer las cifras](https://comovaespana.es/metodologia/#leer-las-cifras)

## Cómo se calcula el precio diario de la luz

El indicador mide el precio **mayorista** del mercado diario de OMIE, en euros por megavatio hora. Suma los precios de la **zona española** y divide por el número de intervalos del día de entrega, según la hora peninsular. Hasta el 30 de septiembre de 2025 los intervalos eran horas. Desde el 1 de octubre son cuartos de hora, normalmente 96 por día, 92 al adelantar el reloj y 100 al atrasarlo. [Precios por zona y periodo en OMIE](https://www.omie.es/es/market-results/daily/daily-market/day-ahead-price)

El **6 de diciembre de 2026** la media se muestra como **210,25 €/MWh** y un año antes como **33,07 €/MWh**. Para calcular la variación se divide la media de 2026 por la de 2025, se resta uno y se multiplica por cien. Usando los 96 precios de cada día y redondeando solo al final, el resultado es **+535,7 %**. [Fichero de OMIE de 2025](https://www.omie.es/es/file-download?parents=marginalpdbc&filename=marginalpdbc_20251206.1) · [Fichero de OMIE de 2026](https://www.omie.es/es/file-download?parents=marginalpdbc&filename=marginalpdbc_20261206.1)

## Qué cubren los barómetros del CIS

El 6 de diciembre de 2026 el proyecto reunía **185 estudios distintos**. Había 99 en el archivo histórico y 90 en la colección principal, con cuatro en ambas. Un máximo se calcula entre los **barómetros incorporados con dato para esa pregunta**. Por ejemplo, 163 recogían menciones al paro. De ellos, la proporción más alta fue el **83,6 %** del estudio 2229, con entrevistas del 22 de noviembre al 1 de diciembre de 1996. Para buscar un mes o una pregunta que falte, consulta el catálogo oficial. [Resultados del estudio 2229](https://www.cis.es/documents/20117/1551761/es2229marpdf.pdf/7e6b4716-5d1c-ce14-2222-f2fc2e75bb5d?version=1.0&t=1696343780782) · [Ficha técnica con las fechas](https://www.cis.es/documents/d/cis/ft2229pdf) · [Catálogo del CIS](https://www.cis.es/es/estudios/catalogo?catalogo=estudio)

En el balance de un presidente cuentan las fechas en que se hicieron las entrevistas. El primer barómetro del segundo Gobierno de Rajoy fue el **3159**, realizado del 1 al 11 de noviembre de 2016, después de su toma de posesión el 31 de octubre. Las entrevistas del **3217** se hicieron del 1 al 10 de junio de 2018. Como el Gobierno cambió el día 2, ese estudio queda fuera del balance de ambos presidentes. [CIS de noviembre de 2016](https://www.cis.es/documents/d/cis/es3159mar_a) · [CIS de junio de 2018](https://www.cis.es/documents/d/cis/es3217mar_a)

## Qué fecha cuenta en política

- **Escaños.** Los resultados electorales muestran los escaños que se eligieron en esa convocatoria. En las europeas del 26 de mayo de 2019 España eligió 54. Los cinco adicionales entraron en vigor el 1 de febrero de 2020, tras la salida del Reino Unido de la UE. [Proclamación de 2019](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2019-8954) · [Acuerdo sobre los cinco escaños adicionales](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2020-1104)
- **Leyes.** El Congreso aprobó definitivamente la ley sobre desperdicio alimentario el 20 de marzo de 2025. El BOE la publicó el 2 de abril y el expediente se cerró el 6 de mayo. Si solo consta el cierre administrativo, la fecha de aprobación queda sin determinar. [Aprobación en las Cortes](https://www.congreso.es/es/busqueda-de-publicaciones?_publicaciones_id_texto=BOCG-15-A-4-9.CODI.&_publicaciones_legislatura=XV&_publicaciones_mode=mostrarTextoIntegro&p_p_id=publicaciones&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal) · [Publicación en el BOE](https://www.boe.es/eli/es/l/2025/04/01/1) · [Expediente del Congreso](https://www.congreso.es/es/busqueda-de-iniciativas?_iniciativas_id=121%2F000004&_iniciativas_legislatura=XV&_iniciativas_mode=mostrarDetalle&p_p_id=iniciativas&p_p_lifecycle=0&p_p_mode=view&p_p_state=normal)
- **Presidencias autonómicas.** El inicio del mandato se fecha con la toma de posesión. El Parlamento de Canarias eligió a Fernando Clavijo el 12 de julio de 2023 y tomó posesión el día 14. [Votación en el Parlamento](https://www.parcan.es/noticias/2895/) · [Toma de posesión](https://www3.gobiernodecanarias.org/noticias/fernando-clavijo-aboga-por-construir-un-futuro-mejor-para-canarias/)

## Cómo leer una noticia con varios titulares

La herramienta de prensa agrupa titulares sobre un mismo suceso y enlaza al artículo de cada medio. El total cuenta las cabeceras que figuran en el grupo, aunque pidas ver solo dos titulares. La orientación de un medio procede de una encuesta del CIS. Para comprobar qué afirma cada periódico, abre su artículo. [Cómo se clasifican los medios y qué mide la encuesta](https://comovaespana.es/metodologia/#noticias)

## Qué se comprueba y cómo avisar

Antes de publicar se comprueban periodos, unidades y valores de las series. En determinados indicadores se contrasta el resultado con una segunda fuente. Las pruebas del MCP revisan también las respuestas y sus enlaces. Los balances describen cambios durante un mandato. Las explicaciones generadas con IA llevan una etiqueta y enlazan al dato o texto utilizado. [Metodología](https://comovaespana.es/metodologia/)

Si encuentras una diferencia, indica qué preguntaste, el lugar, el periodo, la cifra recibida y el enlace al original. Puedes consultar las correcciones o enviar un aviso en la [fe de erratas](https://comovaespana.es/erratas/#avisar), o [abrir una incidencia en GitHub](https://github.com/MeluS/como-va-espana-mcp/issues).

## Estudios de consumo de OCU

Los estudios de OCU se identifican como fuentes no oficiales y conservan la muestra, la metodología y el periodo observado de cada edición. Una ficha puede estar disponible sin resultados numéricos: los campos de derechos y validación explican el motivo. Los permisos se comprueban por canal y sus datos no se incorporan a las comparaciones de presidentes ni al catálogo de indicadores oficiales. No se presupone que una muestra de usuarios o establecimientos represente a toda la población.

Los resúmenes propios de informes públicos de OCU siguen el flujo editorial normal, con atribución y comprobación de sus cifras y citas. No necesitan que esté resuelta la redistribución de las tablas del estudio. La marca `generado_con_ia` describe cómo se elaboró cada resumen.

## Fuentes LGTBI+
Usa `fuentes_lgtbi` para encontrar fuentes por consulta, tipo, estado o id.
`search("lgtbi")` y `fetch("lgtbi:interior-hechos")` conservan las limitaciones.
En cada ficha, `tipo`, `estado_verificacion`, `alcance`, `limitacion` y `aviso`
acompañan a la cita. `observaciones` queda vacío si no hay cifra publicable.
No sustituyas esos avisos por una etiqueta genérica de dato oficial.
Interior cuenta registros policiales; victimizaciones no son personas únicas.
FRA y FELGTBI usan muestras voluntarias/no probabilísticas: no extrapoles.
Rainbow Map mide leyes y políticas, no seguridad. Los directorios no acreditan cobertura exhaustiva.
La fecha de consulta, el periodo del dato, la calidad de evidencia y la provisionalidad son conceptos distintos.
