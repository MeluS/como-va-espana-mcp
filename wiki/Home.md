# Guía del servidor MCP

El servidor MCP de [¿Cómo va España?](https://comovaespana.es) lleva los datos oficiales de España a tu asistente de IA: indicadores con su serie histórica, cada municipio, provincia y comunidad, la comparación con la Unión Europea, el balance de cada presidente, el Gobierno, el Congreso, las elecciones, las encuestas, las leyes y los Presupuestos. Cada respuesta trae la fuente, el periodo y el enlace para comprobarla.

Gratis, sin registro y sin clave. No hay que instalar nada.

```
https://comovaespana.es/mcp
```

## Empieza en tres pasos

1. **Conéctalo.** Añade el servidor en Claude, ChatGPT, Gemini o tu editor de código: [Conectar a tu asistente](Conectar.md).
2. **Pregunta con tus palabras.** El asistente elige la herramienta. Si quieres afinar, mira qué encaja con cada tipo de pregunta en [Recetas](Recetas.md).
3. **Comprueba y cita.** Cada cifra lleva su periodo, su fuente y una cita preparada. Qué significa cada campo: [Campos de las respuestas](Campos-de-las-respuestas.md).

## Para consultar

| Página | Para qué |
|---|---|
| [Herramientas](Herramientas.md) | Todas las herramientas, explicadas en pocas palabras y con su descripción completa y sus parámetros. Siempre al día con el servidor. |
| [Campos de las respuestas](Campos-de-las-respuestas.md) | Qué significa cada campo (`texto`, `fuente`, `como_citar`, `estado`, `codigo_serie`...) y cómo citarlo bien. |
| [Recetas](Recetas.md#comprobar-las-cifras-de-un-texto) | Qué herramienta encaja con cada pregunta, y cómo comprobar las cifras de un artículo o un discurso con `comprobar_cifras`. |
| [Preguntas frecuentes](Preguntas-frecuentes.md) | Coste, límites, privacidad, idioma y qué hacer si un dato no cuadra. |

## Por qué fiarse

| Página | Para qué |
|---|---|
| [Fiabilidad](Fiabilidad.md) | Cómo se mantienen los datos al día y cómo se comprueban contra sus fuentes cada noche. |
| [Verificación del 6 de diciembre](Verificacion.md) | Qué consultas se probaron aquel día, cómo repetirlas y qué se corrigió al cotejarlas con los originales. |

## Enlaces

- Página del MCP, con los pasos al día para cada programa: [comovaespana.es/mcp](https://comovaespana.es/mcp/)
- Código del servidor (licencia MIT) y ejemplos de configuración: [github.com/MeluS/como-va-espana-mcp](https://github.com/MeluS/como-va-espana-mcp)
- Registro oficial de MCP: `es.comovaespana/como-va-espana`
- Datos en CSV y JSON, sin MCP: [API abierta](https://comovaespana.es/datos-abiertos/#api)
- Fe de erratas: [comovaespana.es/erratas](https://comovaespana.es/erratas/)
- Para reutilizar contenido, consulta la [licencia del proyecto](https://github.com/MeluS/como-va-espana-mcp/blob/main/LICENSE) y las condiciones del organismo que publica el original.
