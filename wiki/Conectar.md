# Conectar

En todos los programas es lo mismo: dirección `https://comovaespana.es/mcp`, transporte HTTP (*Streamable HTTP*) y **sin autenticación**. Los menús de cada aplicación cambian a menudo; si algo no coincide, los pasos al día están en [comovaespana.es/mcp](https://comovaespana.es/mcp/#conectar).

## Claude (web, escritorio y móvil)

¿Cómo va España? está en el directorio de conectores de Claude desde el 16 de diciembre de 2026.

1. Abre [¿Cómo va España? en Claude](https://claude.ai/directory/connectors/como-va-espana), o búscalo en [el directorio de Claude](https://claude.ai/directory).
2. Pulsa **Conectar**. No pide cuenta ni contraseña.
3. En una conversación nueva, pregúntale por un dato de España.

Si tu cuenta no lo encuentra en el directorio, añádelo a mano:

1. Abre [Personalizar → Conectores](https://claude.ai/customize/connectors).
2. Pulsa «Añadir» → «Añadir conector personalizado».
3. Nombre: «Cómo va España». URL: `https://comovaespana.es/mcp`.
4. Autenticación: «Sin inicio de sesión». Pulsa «Añadir».

El plan gratuito admite un conector personalizado. En los planes de equipo lo añade quien administra la organización. Lo que se añade en la web aparece también en el escritorio y en el móvil.

## ChatGPT

¿Cómo va España? está en el directorio oficial de complementos de ChatGPT desde el 11 de diciembre de 2026.

1. Abre [¿Cómo va España? en ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6b1acd0a3a888191ba2ee658f53356ae), o busca «Cómo va España» en [Complementos](https://chatgpt.com/plugins).
2. Pulsa **+** (o **Añadir**) y acepta la conexión. No pide cuenta ni contraseña.
3. En una conversación nueva, escribe `@` y selecciona **¿Cómo va España?**, o pregúntale directamente por un dato de España.

Si tu cuenta no lo encuentra en el directorio, añádelo a mano: en Complementos, pulsa **Añadir**, elige *Add custom MCP server*, pega `https://comovaespana.es/mcp` y elige **Ninguna** en autenticación. En las cuentas de empresa o educación, quien administra el espacio de trabajo decide qué complementos se pueden usar. [Ayuda oficial de OpenAI](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)

## Gemini

1. Abre [los conectores de Gemini con la interfaz en inglés](https://gemini.google.com/customize/connectors?hl=en) (en español aún no sale el botón).
2. «Custom» → pega la URL y deja vacíos «Client ID» y «Client secret» → «Next».
3. Acepta el aviso de Google sobre las aplicaciones que no ha revisado → «Connect», y otra vez «Connect» al ver las herramientas.
4. En una conversación, escribe @ y elige «Cómo Va España». Funciona mejor con el modo «Automático».

## Claude Code

```bash
claude mcp add --transport http como-va-espana https://comovaespana.es/mcp
```

## Cursor

[Añadir en un clic](https://cursor.com/install-mcp?name=como-va-espana&config=eyJ1cmwiOiJodHRwczovL2NvbW92YWVzcGFuYS5lcy9tY3AifQ%3D%3D), o a mano en `~/.cursor/mcp.json`:

```json
{ "mcpServers": { "como-va-espana": { "url": "https://comovaespana.es/mcp" } } }
```

## VS Code (GitHub Copilot)

[Añadir en un clic](https://vscode.dev/redirect/mcp/install?name=como-va-espana&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcomovaespana.es%2Fmcp%22%7D), o a mano en `.vscode/mcp.json`:

```json
{ "servers": { "como-va-espana": { "type": "http", "url": "https://comovaespana.es/mcp" } } }
```

## Otros programas

En la carpeta [`ejemplos/`](https://github.com/MeluS/como-va-espana-mcp/tree/main/ejemplos) hay configuraciones listas para Windsurf, Gemini CLI y Codex, y un puente (`mcp-remote`, necesita Node.js) para los programas que solo admiten servidores locales.

## Comprobar que funciona

Pregunta algo que obligue a consultar el dato de hoy, por ejemplo: «¿Cuál es la última tasa de paro de España y de qué trimestre es?». La respuesta debe decir el trimestre, citar al INE y enlazar a `comovaespana.es/indicador/tasa-paro/`. Si responde sin periodo ni enlace, probablemente ha contestado de memoria: pídele que use «Cómo va España».

Sin asistente, desde un terminal:

```bash
curl https://comovaespana.es/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"consultar_indicador","arguments":{"indicador":"tasa-paro","max_puntos":3}}}'
```

## Si no conecta

| Lo que pasa | Qué hacer |
|---|---|
| El programa pide iniciar sesión o una clave | Elige «sin autenticación» o deja vacíos los campos de OAuth: el servidor no tiene cuenta ni clave. |
| «No se han encontrado herramientas» | Comprueba que la dirección termina en `/mcp`, sin barra final ni `/sse`. |
| ChatGPT solo usa `search` y `fetch` | Esas dos herramientas permiten buscar y abrir fichas. Para una consulta especializada, selecciona **Cómo va España** con `@` en un chat nuevo y revisa las herramientas habilitadas en tu espacio. |
| Gemini no muestra el botón para añadir | Abre los conectores con `?hl=en` (interfaz en inglés). |
| Límite de consultas alcanzado | Cada conexión comparte 450 unidades por minuto: hasta 450 consultas sencillas o 75 externas; en uso mixto consumen 1 y 6 unidades, respectivamente. Espera al siguiente minuto. [Detalle y ejemplo](Preguntas-frecuentes.md#hay-límite-de-uso). Para descargas masivas, usa la [API abierta](https://comovaespana.es/datos-abiertos/#api). |
| El asistente no usa el servidor | Nómbralo en la pregunta («según Cómo va España...») o, en ChatGPT y Gemini, elígelo con @. |
