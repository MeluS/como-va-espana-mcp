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

En los nacimientos y defunciones mensuales, conserva la palabra «estimado» en la cifra y en cualquier cita cuando el INE la indique. Las marcas de los periodos devueltos figuran en `serie.estado_por_periodo`. En las consultas territoriales se conservan las marcas disponibles para cada lugar.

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

En `consultar_indicador` y `consultar_territorio` puedes indicar un semestre en `desde` y `hasta`. Por ejemplo, `2024-S1` abarca de enero a junio y `2024-S2` de julio a diciembre. Los dos límites están incluidos. Si la serie es mensual, recibirás los meses del intervalo.

En `consultar_indicador`, `desde` y `hasta` filtran los puntos de `serie`. Para citar el intervalo, usa `dato_del_intervalo` y `como_citar`. El primero contiene la última observación del tramo, su unidad y su fuente. Si el tramo está vacío, el campo vale `null` y la cita explica la ausencia. `serie.ultimo_del_intervalo` conserva su formato de periodo y valor. El campo general `ultimo_dato` identifica la última observación de la edición consultada.

Con `desde`, `consultar_indicador` y `consultar_territorio` devuelven también `cambio_en_el_intervalo`: cuánto ha cambiado el dato desde el mismo periodo del primer año pedido (el mismo semestre, trimestre o mes que el último) hasta el último del tramo. Lleva las dos cifras (`desde` y `hasta`), la `diferencia` (en puntos si es un porcentaje), `diferencia_pct` si no lo es, y una frase lista para citar («Baja 6,92 puntos del tercer trimestre de 2019 (21,83 %) al tercer trimestre de 2026 (14,91 %)»). No se da en los datos que ya son una variación anual.

En `consultar_territorio`, una consulta con fechas devuelve también `dato_del_intervalo.enlace`, que abre la observación del municipio, provincia o comunidad con su periodo exacto. Si el tramo está vacío, `dato_del_intervalo` vale `null`. La ficha general y el último dato publicado se conservan en `enlace` y `ultimo_dato`.

Para reconstruir los valores de España que el proyecto tenía al cierre de un día, usa `publicado_el`. La cobertura empieza en la fecha que indica el historial de cada serie. `como_estaba_el_dia.alcance` explica qué se conserva. El nombre, la unidad y la procedencia corresponden a la edición actual. Los estados de revisión y las series de la UE quedan fuera de esa reconstrucción.

## Para seguir

- `tambien_por`: a qué niveles existe el dato (comunidad, provincia, municipio, media de la UE, países de la UE). Con eso se sabe si tiene sentido `consultar_territorio` o `comparar_territorios`.
- `como_seguir`: en muchas herramientas, una frase que dice qué llamar después.
- `descargas`: el CSV y el JSON del dato.
- `grafica.imagen`: la imagen PNG de la gráfica, que se rehace con cada dato nuevo; `grafica.insertable`, la gráfica para insertar en otra web. En los programas que admiten MCP Apps, la gráfica se dibuja dentro del chat.
- `licencia` indica las condiciones de reutilización de lo elaborado por el proyecto. Para los materiales originales de terceros se aplican las condiciones de su fuente. [Condiciones de reutilización](https://comovaespana.es/datos-abiertos/#licencia).

## En las fichas de un lugar

En `consultar_territorio`, el parámetro `tipo` fija el ámbito. Al pedir por nombre una serie que tiene una alternativa municipal con otra definición, la respuesta identifica la alternativa. Para consultarla, pide su identificador o envía `aceptar_alternativa: true`. Los clientes que consultan por código INE de cinco cifras conservan el comportamiento anterior con un aviso. Para exigir la definición exacta también por código, pasa `aceptar_alternativa: false`.

La ficha de un lugar va por niveles. Sin más parámetros da los datos principales de cada sección, los mismos que su página enseña a la vista, y `mas_datos` dice cuántos hay en cada sección (`por_seccion`, con `datos` y cuántos van `aqui`). Con `seccion` salen todos los de una sección, y con `detalle: "todo"`, la ficha entera. En la ficha por defecto y en la entera de una comunidad o provincia, las filas incluyen el periodo dentro de `texto`. Si pides una `seccion`, también aparecen `valor`, `periodo`, `periodo_codigo` (en comunidades y provincias) y `codigo_serie`. En un municipio, la sección trae además su desglose: el paro por sexo, edad y sector (`empleo`), el alquiler de los contratos por distritos (`vivienda`), la renta de cada distrito (`territorios`) y las empresas que más se adjudican (`cuentas-publicas`); la ficha por defecto da de cada apartado la cifra principal y, en `mas`, dónde está el resto. Si pides un indicador concreto, usa `ultimo_dato.periodo`. Cuando aparezca `espana_ya_tiene`, España ya dispone de una observación posterior. Comprueba los dos periodos antes de comparar.

## En las consultas directas

Cuando aparezcan `modo: "consulta_directa"` y `curado: false`, indica que se trata de una consulta directa sin la revisión de los indicadores preparados. Si la respuesta enlaza un indicador revisado que mide la misma magnitud, puedes comprobar allí el dato.

En `consultar_eurostat`, `resultado` distingue una respuesta `completo` o `parcial`, una consulta válida `sin_observaciones`, un `filtro_invalido` y un `fallo_fuente`. Si faltan códigos y el catálogo oficial no permite verificarlos, puede aparecer `filtros_sin_verificar`. Una respuesta parcial conserva las series recibidas e indica los filtros sin observaciones. Para el paro armonizado de todas las edades en `une_rt_m`, usa `age=TOTAL`, `sex=T`, `unit=PC_ACT` y `s_adj=SA`.

En las peticiones que acceden a una fuente externa, `consulta_externa.solicitada_el` indica cuándo se hizo la petición. La fuente puede responder desde caché. `cache_max_segundos` indica el mayor plazo de caché solicitado al consultar las fuentes y `edad_copia` explica el alcance de ese dato. Para fechar la cifra, usa el periodo de la observación.

En `buscar_datasets`, `mostrados` cuenta los registros que recibes. `encontrados` solo se incluye si el portal europeo comunica el total de coincidencias. Puedes repetir la búsqueda con la misma URL en `fuente.consulta`. Al cambiar el catálogo pueden variar el total y los registros. Para citar un conjunto concreto, usa el organismo, la ficha y las fechas del propio conjunto. Los campos opcionales `fuente.fecha_respuesta_http` y `fuente.edad_cache_http_segundos` reproducen la fecha y la edad declaradas por el portal en las cabeceras de esa respuesta. El periodo de cada dato se consulta en su ficha.

## Contexto oficial de los informes

En el detalle de `informes_de_organismos` y en `informe_de_ultima_hora`, `contexto_indicadores_oficiales` contiene las series oficiales relacionadas con el artículo. Cada una conserva su identificador, nombre, unidad, decimales, frecuencia, fuente, enlace y nota de método; `relacion` explica el vínculo cuando está disponible. Este contexto se actualiza con las series de la web y se distingue de las previsiones o valoraciones del informe original.

`ultimo` lleva periodo, etiqueta legible, valor y estado. En `puntos`, cada observación mantiene su periodo canónico, valor numérico y estado: por ejemplo, `2026-11` o `2026-Q3`. Conserva las marcas de avance o provisionalidad. Un hueco no equivale a cero ni permite sustituir otro periodo. `fetch` incluye las mismas series y sus fuentes como texto.

## Estudios de consumo de OCU

`estudios_consumo` devuelve el catálogo y, con `estudio` o `edicion`, los resultados disponibles. `naturaleza` y `fuente.oficial: false` distinguen estos estudios de las estadísticas oficiales. Cada edición conserva `publicado_el`, el `periodo` observado, `trabajo_campo`, `muestra` y `metodologia`. No confundas el año de publicación con el de la observación.

`datos_disponibles: false` mantiene la ficha y el enlace; `motivos_sin_datos` explica qué falta. No significa cero. Las tablas y series de `estudios_consumo` requieren validación y autorización documentada para el canal consultado. `derechos` y `licencia` recogen las condiciones de la fuente, sin atribuirles automáticamente CC BY 4.0. Las observaciones publicadas conservan `fuente_url`, `localizador`, `grupo_comparable` y, cuando corresponda, cesta, denominador y subgrupo. Una muestra territorial o de usuarios no representa por sí sola a toda la población.

`desde` y `hasta` filtran el periodo observado; `territorio` y `entidad` seleccionan coincidencias explícitas. `limite` acota las observaciones devueltas entre todas las ediciones; `observaciones_omitidas` cuenta las que no caben. `search` devuelve IDs `estudio:ocu:<id>` que puede abrir `fetch`, también mediante la URL de la ficha.

Los resúmenes propios de informes públicos de OCU siguen el flujo editorial normal y se consultan con `informes_de_organismos`. No dependen de la autorización para redistribuir tablas. En la lista y el detalle, `tipo: "articulo"` identifica el resumen y `generado_con_ia` conserva cómo se elaboró. La fuente original sigue siendo OCU, no oficial; la licencia del texto propio no se traslada al informe original ni a sus tablas.

## En `comprobar_cifras`

Cada fila de `cifras` lleva la `cita`, el `veredicto` (y `veredicto_texto`, para enseñarlo), una `explicacion` con el periodo de cada cifra, `nuestro_dato`, la `fuente` con el código de la serie, el `enlace` y `como_citar`. El veredicto es sobre la cifra, no sobre el texto ni sobre quien lo dice.

| `veredicto` | Qué quiere decir |
|---|---|
| `coincide` | Es el último dato publicado, o el del periodo que cita el texto, redondeado como lo da el texto. |
| `coincide_dato_superado` | Fue el dato en su momento (uno de los periodos inmediatamente anteriores, o el de un año antes) y ya hay otro más reciente, que va en `ultimo_dato`. |
| `coincide_otro_periodo` | La cifra existe, pero es de un periodo vecino al que cita el texto. |
| `coincide_cifra_revisada` | Es la cifra que la fuente publicó primero y revisó después. |
| `no_coincide` | No es la cifra de la serie. Solo se da cuando la serie, el lugar y el periodo están claros. |
| `no_comparable` | No se puede cotejar sin elegir por el texto: otra unidad, una media anual frente a una serie trimestral, un nombre que vale para varias series o para varios lugares, una ruptura de serie, o el cambio sobre el mes o el trimestre anterior («el PIB creció un 0,6 %») frente a una serie que mide la variación en un año. La explicación dice qué falta. |
| `sin_dato` | No tenemos esa serie, ese lugar o ese periodo. No dice nada de la cifra. |
| `no_comprobable` | Una causa, una opinión, una previsión, una promesa, un récord o un puesto en una clasificación. |

- `avisos` dice cómo se ha entendido lo dudoso (qué serie, qué lugar) y si el dato no es oficial (los precios de anuncios de Fotocasa e idealista).
- `otras_series` aparece cuando la cifra sí es la de otra serie de nombre parecido («inflación» y la subyacente, el paro y el paro juvenil).
- `en_un_anio` acompaña a un «coincide»: una cifra exacta también necesita su contexto.
- `recuento` cuenta los veredictos; no es una nota. `sin_comprobar` lista las cifras que no han cabido en la llamada.
- No hay «verdadero» ni «falso». Una cifra coincide si, redondeada a los decimales que usa el texto, es la de la serie.

## Errores de consulta

Una herramienta puede devolver `isError: true` y explicar el problema en `error`. Si aparece `parecidos`, prueba con uno de los nombres sugeridos. Una consulta histórica anterior al primer día conservado indica desde cuándo hay historial. Una búsqueda sin coincidencias también puede devolver una lista vacía. El límite de uso se comunica mediante HTTP 429.

## Participación en las elecciones generales

En `resultados_elecciones`, los campos `participacion`, `votantes` y `censo` corresponden al mismo escrutinio. El 29 de noviembre de 2026, Interior contó 28.593.848 votantes sobre 35.958.965 residentes en España (79,52 %). El corte de la noche electoral es del 30 de noviembre a las 02:12 UTC. La ficha de Gobierno, el mapa y el resultado nacional utilizan ese corte. El calendario de Interior sitúa el escrutinio general del 4 al 7 de diciembre. En esa etapa las juntas incorporan el voto exterior. La proclamación y la publicación de resultados definitivos requieren su propio documento. Los escaños de una candidatura conservan la etapa indicada en la respuesta. [Calendario de Interior](https://infoelectoral.interior.gob.es/export/sites/default/pdf/procesos_electorales/Elecciones-Generales-29-N/Triptico.pdf) · [Resultados de Interior](https://resultados.29neleccionesgenerales.es/) · [Metodología](https://infoelectoral.interior.gob.es/export/sites/default/pdf/metodologia/Metodologia.pdf)

El INE anunció antes de la votación 38.728.356 electores, incluidos los residentes en el extranjero. La participación de la noche electoral se calcula con el censo del propio recuento. En las generales, Interior facilita detalle municipal y las juntas publican resultados por circunscripción. Para 2023 se puede consultar el acto de publicación de la Junta Electoral Central. [Censo previo del INE](https://www.ine.es/dyngs/Prensa/es/EG2026.htm) · [BOE de las elecciones de 2023](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-18907)
