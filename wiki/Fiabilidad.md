# Fiabilidad

Un dato viejo o mal copiado es peor que no tener dato. Esta página cuenta qué se hace para que lo que da el servidor sea lo mismo que ha publicado el organismo, y lo más reciente.

## Una sola copia de los datos

El servidor MCP no tiene datos propios: lee los mismos ficheros que las páginas de [comovaespana.es](https://comovaespana.es). Lo que se ve en la web y lo que recibe el asistente es lo mismo, con el mismo periodo. Una prueba diaria lo comprueba contra la web en producción y avisa si algo de la web no llega al MCP o llega con otro periodo.

## Cuándo se actualiza

- **En cuanto se publica.** Para los datos con fecha en el calendario oficial (INE, Banco de España, SEPE, Seguridad Social...), el dato se recoge a la hora de su publicación, sin esperar a la noche.
- **Cada noche.** Se vuelve a descargar todo de su fuente: las series estadísticas y cada script de las fuentes que no tienen API.
- **En directo.** Las herramientas de consulta directa (`consultar_ine`, `consultar_eurostat`, `consultar_bde`, `en_directo`, `problemas_de_suministro`) leen la fuente en el momento de la pregunta.

## Ningún dato viejo si la fuente ya ha publicado otro

- **Cada fuente tiene un plazo.** Cada serie sabe cada cuánto publica su fuente y cuánto suele tardar. Si pasa el plazo y no ha llegado el dato nuevo, se abre un aviso que se atiende el mismo día.
- **La fuente original primero.** Si un intermediario (Eurostat, el Banco de España) va por detrás del organismo que publica primero (el INE, un ministerio), los periodos que faltan se toman del original.
- **Reintentos.** Si una fuente falla (una página caída, una tabla que aún no está), el dato entra en una lista y se vuelve a pedir solo, primero a la hora y luego con esperas que crecen, durante una semana. Lo que lleva 20 horas fallando abre una incidencia; cuando se recupera, se cierra sola.
- **El periodo, siempre a la vista.** Cada cifra va con su periodo, y `antiguedad` avisa cuando el último dato publicado es de un año anterior. Así, aunque la fuente tarde, nadie lo confunde con un dato de este año.

## Comprobaciones

| Qué | Cada cuánto |
|---|---|
| Cada script comprueba lo que descarga antes de guardarlo: que estén todas las comunidades y provincias, que sumen lo mismo que España y que la cifra esté en un rango razonable. Si algo no cuadra, no escribe nada. | En cada descarga |
| Contraste con una segunda fuente oficial (por ejemplo, la tasa de paro del INE frente a la de Eurostat). | Cada noche |
| Las cifras de la web en producción frente a los ficheros de datos, en una muestra de páginas e indicadores, también por el MCP. | Cada día |
| El MCP da todo lo que enseña la web, con el mismo periodo. | Cada día |
| Más de 800 llamadas de prueba a las herramientas, con los enlaces que devuelven. | En cada cambio |
| Ninguna página con texto roto («NaN», «undefined», gráficas vacías). | En cada cambio |

## Cuando la fuente corrige

Los organismos revisan cifras ya publicadas. Cada noche se guarda qué ha cambiado y cuándo: `revisiones_de_la_fuente` lo cuenta en `consultar_indicador`, y con `publicado_el` se ve la serie tal como estaba un día concreto. Las correcciones de errores propios se publican en la [fe de erratas](https://comovaespana.es/erratas/), también accesible con `sobre_los_datos` (`{"ver": "erratas"}`).

## Lo que no hace

- **No explica causas.** Los datos dicen qué pasó, no por qué. Los récords (`contexto_historico`) se dan sin causas.
- **No opina.** Las mismas reglas para todos los gobiernos. Las comparaciones entre presidentes llevan un aviso de contexto.
- **No mezcla prensa y datos.** Los titulares van en herramientas aparte, y la orientación de cada medio es la que le atribuye el público según el CIS, no una etiqueta propia.
- **Los textos hechos con IA van marcados.** Los resúmenes de las fichas y las explicaciones de las leyes se generan solo a partir de los datos y del texto del BOE, y lo dicen.

## Si un dato no cuadra

[Avísanos en la web](https://comovaespana.es/erratas/#avisar) o abre una [*issue*](https://github.com/MeluS/como-va-espana-mcp/issues) con el dato, el periodo y la fuente con la que no coincide.
