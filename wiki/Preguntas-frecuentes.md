# Preguntas frecuentes

## ¿Cuesta algo? ¿Hace falta cuenta o clave?

No. Es gratis, sin registro y sin clave. Basta con añadir `https://comovaespana.es/mcp` en el asistente ([Conectar](Conectar.md)).

## ¿Qué guarda de mí?

El servidor cuenta las consultas por día, herramienta y tipo de programa. Para limitar el uso calcula una huella diaria de la conexión y registra su consumo por minuto hasta la limpieza de las ventanas vencidas. La dirección IP completa, las preguntas y las respuestas quedan fuera de estos registros. Más en la [política de privacidad](https://comovaespana.es/privacidad/#mcp).

## ¿Puede cambiar algo?

No. Todas las herramientas son de solo lectura.

## ¿En qué idioma responde?

Las explicaciones del servidor están en español. Los títulos, las etiquetas y los nombres que proceden de otras fuentes pueden conservar su idioma original.

## ¿Cada cuánto se actualiza?

Cada organismo tiene su calendario. El servicio programa recogidas para determinadas publicaciones y revisa series durante la noche. Para saber de cuándo es una cifra, consulta su periodo y el último dato disponible en la fuente. En una consulta directa, el servidor puede recibir una respuesta en caché. [Cómo se actualizan los datos](Fiabilidad.md).

## El asistente me ha dado una cifra sin periodo, ¿es buena?

Pídele que abra la ficha y dé el indicador, el territorio, el periodo y la fuente. En `consultar_indicador`, `ultimo_dato.texto` reúne la cifra y su periodo, y `enlace` lleva a la ficha. Si solo tienes un resultado de búsqueda, abre el resultado antes de citarlo.

## ¿Por qué el dato es de hace dos años?

Algunas estadísticas, como la renta por municipio, se publican con retraso. Comprueba el periodo que muestra la ficha y contrástalo con la última publicación del organismo. En los indicadores con el campo `antiguedad`, el aviso aparece cuando han pasado unos doce meses desde el final del periodo. Algunas fichas incluyen en `datos_mas_recientes` otra estadística relacionada que puede medir algo distinto.

## ¿Por qué el dato de mi municipio va un mes por detrás del de España?

El dato nacional y el desglose municipal pueden publicarse en fechas distintas. Cuando aparezca `espana_ya_tiene`, comprueba el periodo de cada cifra. Para comparar ambos lugares, busca un periodo que compartan.

## ¿Puedo usar los datos en un artículo, un trabajo o una aplicación?

Las tablas, gráficas y textos elaborados por ¿Cómo va España? se publican bajo CC BY 4.0. Cita la fuente y el proyecto, enlaza la página del dato e indica si has hecho un cálculo propio. Los contenidos originales de terceros conservan sus condiciones de uso. Por ejemplo, las estadísticas de telecomunicaciones de la CNMC indican CC BY-SA 4.0. Si aparece `como_citar`, puedes partir de esa frase. [Condiciones de reutilización](https://comovaespana.es/datos-abiertos/#licencia).

## ¿Hay límite de uso?

Cada conexión dispone de **450 unidades por minuto**, compartidas entre los procesos del servidor. Eso permite hasta **450 consultas sencillas o 75 consultas a fuentes externas** por conexión y minuto.

En uso mixto se descuenta todo del mismo presupuesto: una consulta sencilla, que lee datos ya preparados, consume **1 unidad**; una consulta externa consume **6 unidades**. Por ejemplo, **10 consultas externas consumen 60 unidades y dejan 390 para consultas sencillas** ese minuto. Las operaciones MCP de inicio (`initialize`) y listado de herramientas (`tools/list`) también consumen una unidad.

El presupuesto se comparte entre los programas que salen por la misma conexión. Si se agota, el servidor devuelve un aviso (HTTP 429); espera al siguiente minuto para reintentar. Para descargar mucho, usa la [API abierta](https://comovaespana.es/datos-abiertos/#api) en CSV y JSON.

Las herramientas que cuestan seis unidades son `ver_dimensiones`, `consultar_ine`, `consultar_eurostat`, `consultar_bde`, `buscar_datasets`, `en_directo` y `problemas_de_suministro`. `buscar_catalogo` consulta un índice ya preparado y cuesta una unidad.

## ¿Qué versión del protocolo usa?

Usa *Streamable HTTP* sin sesión. La revisión del protocolo se negocia durante `initialize`. El servidor implementa la revisión `2026-07-28`. Un cliente compatible con MCP Apps puede mostrar la gráfica en el chat. En una consulta que incluya gráfica, `grafica.imagen` lleva al PNG cuando está disponible.

## ¿Por qué no hay un dato que busco?

Prueba `buscar_catalogo` para localizar una tabla del INE, un conjunto de Eurostat o un cuadro del Boletín Estadístico del Banco de España. `buscar_datasets` también localiza conjuntos de datos abiertos. Un resultado vacío puede deberse al texto de búsqueda o a la cobertura del catálogo. [Ejemplos de consultas](Recetas.md#un-dato-que-la-web-no-tiene-preparado). Si crees que falta un dato, [escríbenos](https://comovaespana.es/contacto/) o abre una [*issue*](https://github.com/MeluS/como-va-espana-mcp/issues).

## ¿Puede comprobar las cifras de un artículo, un informe o un discurso?

Sí. Dale el texto o el PDF a tu asistente y pídele que compruebe sus cifras. El asistente saca las cifras y `comprobar_cifras` las coteja, sin IA, con las series publicadas. El servidor no recibe el documento, solo la lista de cifras. Devuelve un veredicto por cifra, con el periodo y la fuente del dato: coincide, coincide con un dato ya superado, con otro periodo o con una cifra que la fuente revisó después, no coincide, no comparable, sin dato o no comprobable. El veredicto habla de la cifra, no de quien la dice, y no hay nota global. Un «no coincide» solo sale cuando es seguro de qué serie y de qué lugar habla el texto. [Cómo usarla](Recetas.md#comprobar-las-cifras-de-un-texto).

## Un dato no cuadra con su fuente, ¿qué hago?

[Avísanos en la web](https://comovaespana.es/erratas/#avisar) o abre una [*issue*](https://github.com/MeluS/como-va-espana-mcp/issues) con el dato, el periodo y la fuente. Las correcciones se publican en la [fe de erratas](https://comovaespana.es/erratas/).

## ¿El código del servidor es abierto?

El [repositorio público](https://github.com/MeluS/como-va-espana-mcp) tiene la guía del servidor: README, ejemplos de configuración y la ficha del registro oficial. El servidor funciona en `comovaespana.es/mcp` y no hace falta ejecutar nada de aquí.
