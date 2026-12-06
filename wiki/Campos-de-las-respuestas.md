# Campos de las respuestas

Las respuestas son JSON en español. Cada herramienta da lo suyo, pero los campos que importan para citar bien se repiten en todas. Esta página los explica con la respuesta de `consultar_indicador` para la tasa de paro como ejemplo.

## Lo que hay que decir siempre

| Campo | Qué es | Ejemplo |
|---|---|---|
| `texto` | La cifra redondeada como en la web, **con su periodo entre paréntesis**. Es lo que conviene repetir tal cual. | `10,18 % (tercer trimestre de 2026)` |
| `fuente.nombre` | El organismo oficial que publica el dato y su estadística. | `INE, Encuesta de Población Activa` |
| `enlace` | La página del dato en comovaespana.es, donde se puede comprobar. | `https://comovaespana.es/indicador/tasa-paro/` |
| `como_citar` | Una frase hecha con la cifra, el periodo, la fuente y el enlace. | `Tasa de paro: 10,18 % (tercer trimestre de 2026). Fuente: INE, Encuesta de Población Activa, vía ¿Cómo va España?...` |

## El último dato

`ultimo_dato` trae:

- `periodo`: el periodo en formato de máquina (`2026-Q3`, `2026-10`, `2025`, `2026-12-04`).
- `periodo_texto`: el mismo periodo dicho en palabras (`tercer trimestre de 2026`).
- `meses`: en los datos trimestrales y semestrales, qué meses cubre (`julio a septiembre de 2026`).
- `valor`: el número exacto, sin redondear. `texto` es el redondeado.
- `estado` y `sobre_el_estado`: si la fuente da el dato como `provisional`, `avance`, `estimado` o `definitivo`. Si no es definitivo, hay que decirlo.
- `antiguedad`: solo aparece cuando el último dato publicado es de un año anterior. Avisa de que es el último que hay, pero no de este año. Hay que decir el año junto a la cifra.

## Para comprobar en el origen

- `fuente.url`: la tabla o página de la fuente.
- `fuente.codigo_serie`: el código exacto de la serie en el organismo (serie del INE, conjunto de Eurostat con sus filtros, serie del Banco de España o del BCE) y su dirección. Cuando los meses más recientes llegan antes por la fuente original que por un intermediario, aparece también esa fuente (por ejemplo, la página del SEPE o el real decreto del salario mínimo en el BOE).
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
- `resumen`: un párrafo generado con inteligencia artificial solo a partir de los datos de la ficha, marcado con `aviso` y con la fecha en que se generó. Si se usa, hay que decir que es un texto hecho con IA.

## La serie

`serie.columnas` y `serie.puntos` traen la serie (60 puntos por defecto, los más recientes). `total_puntos` dice cuántos hay. Para otro tramo: `desde`, `hasta` y `max_puntos`.

En `consultar_indicador`, `desde` y `hasta` filtran los puntos de `serie`. Para citar el valor al final de ese intervalo, usa `serie.ultimo_del_intervalo`, con su periodo y valor. El campo general `ultimo_dato` identifica la última observación de la edición consultada. Para reconstruir lo que se conocía en una fecha, usa `publicado_el`. La respuesta indica qué datos se conservan de esa edición.

## Para seguir

- `tambien_por`: a qué niveles existe el dato (comunidad, provincia, municipio, media de la UE, países de la UE). Con eso se sabe si tiene sentido `consultar_territorio` o `comparar_territorios`.
- `como_seguir`: en muchas herramientas, una frase que dice qué llamar después.
- `descargas`: el CSV y el JSON del dato.
- `grafica.imagen`: la imagen PNG de la gráfica, que se rehace con cada dato nuevo; `grafica.insertable`, la gráfica para insertar en otra web. En los programas que admiten MCP Apps, la gráfica se dibuja dentro del chat.
- `licencia`: CC BY 4.0, citando la fuente original y ¿Cómo va España?.

## En las fichas de un lugar

En `consultar_territorio`, cada fila lleva `texto` con el periodo entre paréntesis. Cuando se pide la ficha entera sin `seccion`, el periodo va solo dentro de `texto` (para que la respuesta quepa); con `seccion` o `indicador` también va aparte en `periodo`. `espana_ya_tiene` avisa cuando España ya tiene un mes más reciente que el lugar (el paro por municipio sale una semana después que el de España).

## En las consultas directas

`consultar_ine`, `consultar_eurostat`, `consultar_bde`, `en_directo` y `problemas_de_suministro` leen la fuente en ese momento. Llevan `modo: "consulta_directa"` y `curado: false`: son cifras sin las comprobaciones que pasan los indicadores de la web. Si hay un indicador revisado con el mismo dato, la respuesta lo dice y conviene usar ese.

## Errores

Si algo no se encuentra o un argumento no vale, la respuesta lleva `isError: true` y un campo `error` que dice qué pasa, a menudo con qué probar: `parecidos` sugiere indicadores con un nombre cercano, y el historial de una serie dice desde qué día se guarda.
