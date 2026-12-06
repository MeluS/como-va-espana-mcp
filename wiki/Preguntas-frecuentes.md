# Preguntas frecuentes

## ¿Cuesta algo? ¿Hace falta cuenta o clave?

No. Es gratis, sin registro y sin clave. Basta con añadir `https://comovaespana.es/mcp` en el asistente ([Conectar](Conectar.md)).

## ¿Qué guarda de mí?

El servidor cuenta las consultas por día, herramienta y tipo de programa. Para limitar el uso calcula una huella diaria de la conexión y registra su consumo por minuto hasta la limpieza de las ventanas vencidas. La dirección IP completa, las preguntas y las respuestas quedan fuera de estos registros. Más en la [política de privacidad](https://comovaespana.es/privacidad/#mcp).

## ¿Puede cambiar algo?

No. Todas las herramientas son de solo lectura.

## ¿En qué idioma responde?

Las respuestas del servidor van en español, porque los datos y sus fuentes lo están. Puedes preguntar al asistente en cualquier idioma y él traduce.

## ¿Cada cuánto se actualiza?

Cada dato, en cuanto lo publica su organismo, y todo se vuelve a descargar cada noche. Algunas herramientas leen la fuente en el momento de la pregunta. Detalle en [Fiabilidad](Fiabilidad.md).

## El asistente me ha dado una cifra sin periodo, ¿es buena?

Pídele el periodo y el enlace. Cada respuesta del servidor los lleva (`texto` trae el periodo entre paréntesis y `enlace` la página del dato). Si no los da, puede que haya contestado de memoria: pídele que use «Cómo va España».

## ¿Por qué el dato es de hace dos años?

Porque es el último que ha publicado el organismo. Algunas estadísticas salen con mucho retraso (la Encuesta de Estructura Salarial, la renta por municipio). En ese caso la respuesta lo avisa con `antiguedad` y, si el organismo ya tiene cifras más recientes en otra estadística, las trae en `datos_mas_recientes`.

## ¿Por qué el dato de mi municipio va un mes por detrás del de España?

Porque la fuente lo publica más tarde (el paro registrado por municipio sale una semana después que el de España). `espana_ya_tiene` lo avisa.

## ¿Puedo usar los datos en un artículo, un trabajo o una aplicación?

Sí, con licencia [CC BY 4.0](https://github.com/MeluS/como-va-espana-mcp/blob/main/LICENSE): cita el organismo oficial y ¿Cómo va España?. El campo `como_citar` trae la frase hecha.

## ¿Hay límite de uso?

Cada conexión dispone de **450 unidades por minuto**, compartidas entre los procesos del servidor. Eso permite hasta **450 consultas sencillas o 75 consultas a fuentes externas** por conexión y minuto.

En uso mixto se descuenta todo del mismo presupuesto: una consulta sencilla, que lee datos ya preparados, consume **1 unidad**; una consulta externa consume **6 unidades**. Por ejemplo, **10 consultas externas consumen 60 unidades y dejan 390 para consultas sencillas** ese minuto. Las operaciones MCP de inicio (`initialize`) y listado de herramientas (`tools/list`) también consumen una unidad.

El presupuesto se comparte entre los programas que salen por la misma conexión. Si se agota, el servidor devuelve un aviso (HTTP 429); espera al siguiente minuto para reintentar. Para descargar mucho, usa la [API abierta](https://comovaespana.es/datos-abiertos/#api) en CSV y JSON.

## ¿Qué versión del protocolo usa?

*Streamable HTTP* sin sesión, con las revisiones recientes del protocolo MCP y las anteriores. CORS abierto. Las gráficas usan la extensión MCP Apps (`ui://como-va-espana/grafica.html`) y, en los programas que no la tienen, una imagen PNG en `/grafica/<indicador>.png`.

## ¿Por qué no hay un dato que busco?

Prueba `buscar_catalogo`, que busca entre todas las tablas del INE, los conjuntos de Eurostat y las series del Banco de España, o `buscar_datasets`, en los datos abiertos de ministerios, comunidades y ayuntamientos ([Recetas](Recetas.md#un-dato-que-la-web-no-tiene-preparado)). Si crees que debería estar en la web, [escríbenos](https://comovaespana.es/contacto/) o abre una [*issue*](https://github.com/MeluS/como-va-espana-mcp/issues).

## Un dato no cuadra con su fuente, ¿qué hago?

[Avísanos en la web](https://comovaespana.es/erratas/#avisar) o abre una [*issue*](https://github.com/MeluS/como-va-espana-mcp/issues) con el dato, el periodo y la fuente. Las correcciones se publican en la [fe de erratas](https://comovaespana.es/erratas/).

## ¿El código del servidor es abierto?

Este repositorio es la guía pública del servidor: README, ejemplos de configuración, la ficha del registro oficial y esta wiki. El servidor funciona en `comovaespana.es/mcp` y no hace falta ejecutar nada de aquí.
