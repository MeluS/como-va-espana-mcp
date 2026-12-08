# Código del servidor MCP

*[English](LEEME.en.md)*

Este es el código con el que funciona el servidor MCP de ¿Cómo va España? en `https://comovaespana.es/mcp`. Se publica por transparencia: para que cualquiera pueda ver de dónde sale cada respuesta, cómo se calcula y qué se guarda de quien lo usa.

**Es una copia automática.** El código vive en el repositorio de la web, que es privado, y cada vez que cambia algo del MCP se copia aquí solo, con las mismas rutas. Lo que ves es lo que está publicado. Antes de cada copia se comprueba que no se cuela ningún secreto, clave ni dato privado, y se quitan los nombres de personas de los comentarios. [`ficheros.json`](ficheros.json) lista lo que se copia y las versiones de los paquetes de npm.

## Qué hay

| Carpeta | Qué hace |
| --- | --- |
| [`web/worker/mcp/`](web/worker/mcp/) | El servidor: un Worker de Cloudflare. [`index.js`](web/worker/mcp/index.js) registra las herramientas, las instrucciones y el límite de uso; cada fichero agrupa unas herramientas (`herramientas.js` indicadores y territorios, `politica.js` Gobierno, Congreso, elecciones y leyes, `actualidad.js` resumen, prensa y apartados, `directo.js` consultas directas al INE, Eurostat y el Banco de España, `conectores.js` `search` y `fetch` para ChatGPT). |
| [`web/src/lib/mcp-data.ts`](web/src/lib/mcp-data.ts), [`mcp-apartados.ts`](web/src/lib/mcp-apartados.ts), [`mcp-grupos.ts`](web/src/lib/mcp-grupos.ts) y [`web/src/pages/mcp-datos/`](web/src/pages/mcp-datos/) | Preparan los datos que lee el servidor. El servidor no calcula cifras: lee ficheros que se generan al compilar la web, los mismos que alimentan sus páginas, para que el MCP y la web digan siempre lo mismo. |
| [`web/src/lib/`](web/src/lib/) (resto) | Funciones compartidas con la web (formato de cifras, territorios, balances, encuestas…) que el servidor importa. |
| [`ingest/`](ingest/) | Las pocas piezas de la descarga de datos que el servidor importa: la referencia de cada serie a su fuente original y algunas tablas auxiliares. |
| [`web/worker/pruebas/`](web/worker/pruebas/) | Pruebas: `mcp.mjs` hace cientos de llamadas y comprueba cada enlace devuelto; `cobertura.mjs` falla si la web enseña algo que el MCP no da, o con otro periodo. |

## Qué no hay

- Los datos: se descargan cada noche de las fuentes oficiales y están en la [API abierta](https://comovaespana.es/datos-abiertos/#api).
- La descarga de datos, el resto de la web y la configuración de la cuenta, que siguen en el repositorio privado.

Por eso esta copia no se ejecuta sola: le faltan los datos compilados de la web. Para usar el servidor no hace falta nada de aquí, basta con la dirección `https://comovaespana.es/mcp`.

## Qué guarda de quien lo usa

Lo hace [`index.js`](web/worker/mcp/index.js) (contador por día, herramienta y tipo de programa) y [`control.js`](web/worker/mcp/control.js) (límite por minuto con una huella diaria de la conexión, que no permite saber la dirección IP). No se guardan las preguntas ni las respuestas. Más en la [política de privacidad](https://comovaespana.es/privacidad/#mcp).

## Licencia

El código de esta carpeta se publica con licencia [MIT](LICENSE): puedes usarlo, copiarlo y modificarlo citando la procedencia. Los datos y textos del proyecto siguen con licencia [CC BY 4.0](../LICENSE).

¿Ves un error? Abre una *issue* en este repositorio o [avísanos en la web](https://comovaespana.es/erratas/#avisar).
