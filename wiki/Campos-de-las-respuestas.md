# Campos de las respuestas

Cada herramienta tiene sus propios campos. Esta página usa como ejemplo la respuesta de `consultar_indicador` para la tasa de paro. Para citar otra herramienta, busca la fuente, el periodo y la unidad en su propia respuesta.

## Lo que hay que decir siempre

| Campo | Qué es | Ejemplo |
|---|---|---|
| `texto` | La cifra redondeada como en la web, **con su periodo entre paréntesis**. Es lo que conviene repetir tal cual. | `10,18 % (tercer trimestre de 2026)` |
| `fuente.nombre` | El organismo o la entidad que publica el dato. Puede incluir el nombre de la estadística. | `INE, Encuesta de Población Activa` |
| `enlace` | La página del dato en comovaespana.es, donde se puede comprobar. | `https://comovaespana.es/indicador/tasa-paro/` |
| `como_citar` | Frase de atribución que puedes usar para esa consulta. | `Tasa de paro: 10,18 % (tercer trimestre de 2026). Fuente: INE, Encuesta de Población Activa, vía ¿Cómo va España?...` |

Para el precio anunciado del alquiler, cita el Índice Inmobiliario Fotocasa o idealista, la unidad y el periodo del índice. En los contratos declarados a Hacienda, cita el SERPAVI y el año de los contratos. En una comparación territorial, usa la fuente del territorio consultado.

## El último dato

`ultimo_dato` trae:

- `periodo`: el periodo en formato de máquina (`2026-Q3`, `2026-10`, `2025`, `2026-12-04`).
- `periodo_texto`: el mismo periodo dicho en palabras (`tercer trimestre de 2026`).
- `meses`: en los datos trimestrales y semestrales, qué meses cubre (`julio a septiembre de 2026`).
- `valor` contiene la cifra numérica con la precisión conservada en la serie. `texto` aplica el formato de presentación.
- `estado` y `sobre_el_estado` recogen la calificación disponible. Menciona `provisional`, `avance` o `estimado` cuando aparezca. `sin indicar` significa que la fuente no especifica el estado.
- `antiguedad` avisa cuando han pasado unos doce meses desde el final del periodo. Indica el año junto a la cifra.

Junto a `ultimo_dato` puede venir `ayuda`: solo en los datos que la web da con un teléfono o un aviso al lado, como el suicidio (024). Hay que decirla siempre junto a la cifra, como hace la web.

## Para comprobar en el origen

- `fuente.url`: la tabla o página de la fuente.
- `fuente.codigo_serie` puede identificar una serie concreta, una tabla o un conjunto con filtros y enlaces. El nivel de detalle depende de la fuente. En algunas fichas se documenta también quién aporta los periodos más recientes.
- `medida.nombre_en_la_fuente`: cómo llama el organismo a la serie.
- `ruptura_de_serie`: si la serie cambió de definición en algún momento, desde cuándo y por qué. Los datos de antes y de después no se comparan sin más.
- `revisiones_de_la_fuente`: las cifras ya publicadas que la fuente ha cambiado y cuándo, con el enlace al historial completo. Con el parámetro `publicado_el` se ve la serie tal como estaba un día concreto.

## Contexto

- `variacion_anual`: cuánto ha cambiado en un año, en palabras, y si sube o baja.
- `contexto_historico`: si el último dato es un récord («el más bajo en un tercer trimestre desde 2007»), solo con datos comparables y sin causas.
- `maximo`, `minimo` y `primer_dato`: con su periodo.
- `media_ue`: el mismo dato en la Unión Europea, con su propio periodo, que puede ir por detrás del de España.
- `mejor_si`: si para la gente es mejor que suba o que baje. Sirve para colorear, no para juzgar a nadie.
- `datos_mas_recientes`: cuando la fuente va con mucho retraso y el organismo ya da cifras más recientes en otra estadística (el salario medio anual remite al de la EPA y al coste salarial trimestral).
- `resumen` puede ser un texto calculado directamente con las observaciones o generado con IA. Consulta `resumen.aviso` y conserva la atribución a la IA cuando aparezca. La fecha de generación figura en `generado_el` cuando está disponible.

## La serie

`serie.columnas` y `serie.puntos` contienen los puntos devueltos. Sin fechas se incluyen hasta 60 de los más recientes por defecto. Con `desde` o `hasta`, si los puntos exceden `max_puntos`, se ofrece una selección distribuida por el intervalo. `serie.total_puntos` cuenta toda la serie y `serie.puntos_en_el_rango` indica cuántas observaciones hay en el tramo.

En `consultar_indicador`, `desde` y `hasta` filtran los puntos de `serie`. Para citar el valor al final de ese intervalo, usa `serie.ultimo_del_intervalo`, con su periodo y valor. Puede ser nulo si el intervalo está vacío. El campo general `ultimo_dato` identifica la última observación de la edición consultada.

Para reconstruir los valores de España que el proyecto tenía al cierre de un día, usa `publicado_el`. La cobertura empieza en la fecha que indica el historial de cada serie. `como_estaba_el_dia.alcance` explica qué se conserva. El nombre, la unidad y la procedencia corresponden a la edición actual. Los estados de revisión y las series de la UE quedan fuera de esa reconstrucción.

## Para seguir

- `tambien_por`: a qué niveles existe el dato (comunidad, provincia, municipio, media de la UE, países de la UE). Con eso se sabe si tiene sentido `consultar_territorio` o `comparar_territorios`.
- `como_seguir`: en muchas herramientas, una frase que dice qué llamar después.
- `descargas`: el CSV y el JSON del dato.
- `grafica.imagen`: la imagen PNG de la gráfica, que se rehace con cada dato nuevo; `grafica.insertable`, la gráfica para insertar en otra web. En los programas que admiten MCP Apps, la gráfica se dibuja dentro del chat.
- `licencia` indica las condiciones de reutilización de lo elaborado por el proyecto. Para los materiales originales de terceros se aplican las condiciones de su fuente. [Condiciones de reutilización](https://comovaespana.es/datos-abiertos/#licencia).

## En las fichas de un lugar

En la ficha completa de una comunidad o provincia, las filas de indicadores incluyen el periodo dentro de `texto`. Si pides una `seccion`, también aparecen `periodo` y `periodo_codigo`. En la ficha municipal, las filas incluyen `periodo`. Si pides un indicador concreto, usa `ultimo_dato.periodo`. Cuando aparezca `espana_ya_tiene`, España ya dispone de una observación posterior. Comprueba los dos periodos antes de comparar.

## En las consultas directas

Cuando aparezcan `modo: "consulta_directa"` y `curado: false`, indica que se trata de una consulta directa sin la revisión de los indicadores preparados. Si la respuesta enlaza un indicador revisado que mide la misma magnitud, puedes comprobar allí el dato.

En las peticiones que acceden a una fuente externa, `consulta_externa.solicitada_el` indica cuándo se hizo la petición. La fuente puede responder desde caché. `cache_max_segundos` indica el mayor plazo de caché solicitado al consultar las fuentes y `edad_copia` explica el alcance de ese dato. Para fechar la cifra, usa el periodo de la observación.

En `buscar_datasets`, `mostrados` cuenta los registros que recibes. `encontrados` solo se incluye si el portal europeo comunica el total de coincidencias. Puedes repetir la búsqueda con la misma URL en `fuente.consulta`. Al cambiar el catálogo pueden variar el total y los registros. Para citar un conjunto concreto, usa el organismo, la ficha y las fechas del propio conjunto. Los campos opcionales `fuente.fecha_respuesta_http` y `fuente.edad_cache_http_segundos` reproducen la fecha y la edad declaradas por el portal en las cabeceras de esa respuesta. El periodo de cada dato se consulta en su ficha.

## Errores

Una herramienta puede devolver `isError: true` y explicar el problema en `error`. Si aparece `parecidos`, prueba con uno de los nombres sugeridos. Una consulta histórica anterior al primer día conservado indica desde cuándo hay historial. Una búsqueda sin coincidencias también puede devolver una lista vacía. El límite de uso se comunica mediante HTTP 429.
