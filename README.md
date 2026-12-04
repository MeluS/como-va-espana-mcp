<p align="center">
  <a href="https://comovaespana.es/mcp/"><img src="assets/logo.svg" width="96" alt="¿Cómo va España?"></a>
</p>

<h1 align="center">¿Cómo va España? · Servidor MCP</h1>

<p align="center">
  <b>Los datos oficiales de España, dentro de tu asistente de IA.</b><br>
  Paro, PIB, inflación, vivienda, deuda, pensiones, elecciones, encuestas, leyes, Presupuestos y más,<br>
  por municipio, provincia y comunidad, siempre con su fuente oficial y su periodo.
</p>

<p align="center">
  <a href="https://comovaespana.es/mcp/">Web del MCP</a> ·
  <a href="#cómo-se-conecta">Cómo se conecta</a> ·
  <a href="#herramientas">Herramientas</a> ·
  <a href="#qué-puedes-preguntar">Ejemplos</a> ·
  <a href="#in-english">English</a>
</p>

```
https://comovaespana.es/mcp
```

**Gratis, sin registro y sin clave.** Es un servidor remoto (Streamable HTTP): no hay que instalar nada, solo añadir la dirección en tu asistente. Funciona con Claude, ChatGPT, Gemini, Claude Code, Cursor, VS Code y cualquier cliente compatible con MCP.

Está publicado en el [registro oficial de MCP](https://registry.modelcontextprotocol.io/v0.1/servers?search=es.comovaespana) como `es.comovaespana/como-va-espana`.

> Este repositorio es la guía pública del servidor. El servidor ya está en marcha en `comovaespana.es/mcp`; no hace falta descargar ni ejecutar nada de aquí.

---

## Qué es

[¿Cómo va España?](https://comovaespana.es) reúne en una sola web los datos oficiales del país, sin opinión: más de 350 indicadores con su serie histórica, el dato de cada municipio, provincia y comunidad, la comparación con la Unión Europea, el balance de cada presidente, el Gobierno, el Congreso, las elecciones, las encuestas, el CIS, las leyes del BOE y los Presupuestos.

El servidor MCP da todo eso a tu asistente. En lugar de contestar de memoria, consulta el dato de hoy y te dice de dónde sale.

- **Los mismos números que la web.** Lee los mismos ficheros que las páginas, que se actualizan cada día cuando publica cada organismo.
- **La fuente, siempre.** Cada respuesta lleva el organismo oficial (`fuente`), el enlace a la página del dato (`enlace`) y una frase lista para citar (`como_citar`).
- **El periodo junto a la cifra.** El campo `texto` lleva el periodo entre paréntesis y `antiguedad` avisa si el último dato es de un año anterior.
- **Comprobable en el origen.** `fuente.codigo_serie` da el código exacto de la serie en el organismo (serie del INE, conjunto de Eurostat con sus filtros, serie del Banco de España o del BCE) y su dirección. `ultimo_dato.estado` dice si la fuente lo da como provisional, avance o definitivo.
- **Historial de revisiones.** Con `publicado_el`, la serie tal como estaba publicada un día concreto.
- **Con gráfica.** En los programas que admiten MCP Apps la serie se dibuja dentro del chat; en los demás llega la dirección de la imagen PNG (y la imagen misma con `imagen: true`).
- **Sin opinión.** Las mismas reglas para todos los gobiernos. Los titulares de prensa van en herramientas aparte y nunca se mezclan con los datos.
- **Solo lectura y privado.** No pide cuenta, no guarda quién pregunta ni qué pregunta, y no puede cambiar nada.

<p align="center">
  <img src="https://comovaespana.es/grafica/tasa-paro.png" width="560" alt="Gráfica de la tasa de paro que devuelve consultar_indicador (se actualiza sola)">
  <br><sub>La gráfica que devuelve <code>consultar_indicador</code> para la tasa de paro. La imagen se genera con el último dato publicado.</sub>
</p>

## Fuentes

INE, Eurostat, Banco de España, BCE, Seguridad Social, SEPE, Ministerio de Trabajo, Ministerio de Vivienda, Ministerio de Hacienda e IGAE, AEAT, BOE, Congreso de los Diputados, La Moncloa, Ministerio del Interior, CIS, DGT, Red Eléctrica, MITECO, AENA, Puertos del Estado, OCDE, FMI, Banco Mundial y otros organismos públicos. En el alquiler, la referencia es el Índice Inmobiliario Fotocasa (con idealista al lado), siempre marcado como precio de anuncio y con el dato oficial del SERPAVI mencionado.

## Cómo se conecta

En todos los casos: dirección `https://comovaespana.es/mcp`, transporte HTTP (Streamable HTTP) y **sin autenticación**. Los menús de cada aplicación cambian a menudo; los pasos al día están en [comovaespana.es/mcp](https://comovaespana.es/mcp/#conectar).

### Claude (web, escritorio y móvil)

1. Abre [Personalizar → Conectores](https://claude.ai/customize/connectors).
2. Pulsa «Añadir» → «Añadir conector personalizado».
3. Nombre: «Cómo va España». URL: `https://comovaespana.es/mcp`.
4. Autenticación: «Sin inicio de sesión». Pulsa «Añadir».

El plan gratuito de Claude admite un conector personalizado. En los planes de equipo lo añade quien administra la organización.

### ChatGPT

1. En la web de ChatGPT, ajustes → «Aplicaciones» → «Crear».
2. Nombre y URL `https://comovaespana.es/mcp`; autenticación «Sin autenticación».
3. «Escanear herramientas» → «Crear». En una conversación, escribe @ para elegirlo.

Según la ayuda de OpenAI, Business, Enterprise y Edu usan todas las herramientas; Pro solo `search` y `fetch`. Plus y la versión gratuita no admiten servidores propios.

### Gemini

1. Abre [Conectores de Gemini con la interfaz en inglés](https://gemini.google.com/customize/connectors?hl=en) (en español aún no sale el botón).
2. «Custom» → pega la URL, deja vacíos «Client ID» y «Client secret» → «Next».
3. Acepta el aviso de Google → «Connect», y otra vez «Connect» al ver las herramientas.
4. En una conversación, escribe @ y elige «Cómo Va España». Usa el modo «Automático».

### Claude Code

```bash
claude mcp add --transport http como-va-espana https://comovaespana.es/mcp
```

### Cursor

`~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "como-va-espana": { "url": "https://comovaespana.es/mcp" }
  }
}
```

### VS Code (GitHub Copilot)

`.vscode/mcp.json`:

```json
{
  "servers": {
    "como-va-espana": { "type": "http", "url": "https://comovaespana.es/mcp" }
  }
}
```

### Otros clientes

Hay más configuraciones listas para copiar (Windsurf, Gemini CLI, Codex, prueba con `curl`) en la carpeta [`ejemplos/`](ejemplos/).

## Herramientas

32 herramientas, todas de solo lectura y con título. El asistente elige cuál usar; no hace falta saber sus nombres.

### Indicadores y territorios

| Herramienta | Qué hace |
|---|---|
| `resumen_de_espana` | Las cifras principales de España (o de una sección) con su último dato, su cambio en un año y lo último publicado. El punto de partida para «¿cómo va España?». |
| `buscar_indicadores` | Busca entre los indicadores y devuelve su identificador, último dato, fuente y a qué niveles existe (comunidad, provincia, municipio, UE). |
| `consultar_indicador` | Último dato, serie histórica, máximo y mínimo, récords sin causas, media de la UE, código de la serie de origen, estado provisional o definitivo, revisiones y gráfica. |
| `consultar_territorio` | La ficha de cualquiera de los 8.100 municipios, las provincias o las comunidades, con el dato de España al lado; en los municipios también las cuentas del ayuntamiento. |
| `comparar_territorios` | Clasificación de comunidades, provincias o los 27 países de la UE según un indicador. |
| `proximas_publicaciones` | Qué datos oficiales salen en los próximos días y a qué hora (INE, Banco de España, SEPE, Seguridad Social). |
| `ultimos_datos` | Lo publicado en los últimos días; con `territorio`, los datos nuevos de un lugar. |
| `informes_de_organismos` | Calendario y últimos informes del Banco de España, BCE, OCDE, FMI, Comisión Europea, AIReF, CNMC y Funcas, explicados y con los datos oficiales al lado. |

### Presidentes del Gobierno

| Herramienta | Qué hace |
|---|---|
| `comparar_presidentes` | Cómo se movió un indicador con Aznar, Zapatero, Rajoy y Sánchez, con las mismas reglas para todos y un aviso de contexto. |
| `balance_presidente` | El balance de un mandato: cómo estaba cada indicador al empezar y al acabar, por áreas y frente a la UE. |

### Gobierno, Congreso y elecciones

| Herramienta | Qué hace |
|---|---|
| `gobierno` | Presidente, vicepresidentes y ministros (La Moncloa), los gobiernos desde 1977 y quién gobierna cada comunidad. |
| `seguimiento_del_gobierno` | La nueva legislatura: pasos hasta tener Gobierno, días en funciones y sus datos desde la toma de posesión, también por ministerio. |
| `congreso_de_los_diputados` | Reparto de escaños, apoyos al Gobierno y cómo vota cada grupo. |
| `buscar_votaciones` | Votaciones del Pleno: qué votó cada grupo, resultado, recuento y enlace al Diario de Sesiones. |
| `resultados_elecciones` | Generales desde 1977 (también por comunidad, provincia y municipio), autonómicas, europeas y municipales. |
| `encuestas_electorales` | Últimas encuestas, media, cada empresa y cuál acertó más. |
| `barometro_cis` | Barómetros del CIS: principales problemas, situación económica, estimación de voto y valoración de líderes. |

### Leyes y Presupuestos

| Herramienta | Qué hace |
|---|---|
| `buscar_leyes` | Leyes, leyes orgánicas, decretos-leyes, la Constitución y los códigos, por asunto, año, Gobierno o estado. |
| `consultar_ley` | Ficha de una ley: fechas, qué deroga y modifica, enlace al BOE y explicación en llano (marcada como hecha con IA). |
| `iniciativas_legislativas` | Proyectos y proposiciones de ley del Congreso y en qué quedaron. |
| `presupuestos_del_estado` | Presupuestos Generales del Estado por políticas de gasto, ministerios y programas. |

### Actualidad y dinero público

| Herramienta | Qué hace |
|---|---|
| `titulares_de_prensa` | Cómo titulan 49 medios la misma noticia, con la orientación de cada medio según el CIS. Solo titulares y enlaces. |
| `medios_de_comunicacion` | Los medios y la orientación que les atribuye el público según el estudio 3511 del CIS (de 1 a 10). |
| `contratos_y_subvenciones` | Licitaciones, adjudicatarios, convocatorias de ayudas y mayores beneficiarios. |
| `datos_a_fondo` | Pirámide de población, alquiler, electricidad, mapa de la inflación, coste de vida real, embalses, precios de los alimentos, España en el mundo y previsiones del FMI. |
| `calculadoras` | Cuánto ha subido la vida, sueldo frente a precios, cuota de la hipoteca y años de sueldo para un piso. |
| `calcular_tu_inflacion` | La inflación de un hogar con su propia cesta, por provincia o comunidad. |
| `parametros_oficiales` | Salario mínimo, IPREM, IRAV, IRPH, interés legal, pensiones, IVA, butano y gas, con la norma y el enlace al BOE. |

### Para entender y citar

| Herramienta | Qué hace |
|---|---|
| `glosario` | Qué significa cada término: tasa de paro, IPC, déficit, prima de riesgo... |
| `sobre_los_datos` | Método, licencia, fuentes, fe de erratas, revisiones de las fuentes y contacto. |
| `search` | Búsqueda general, para los conectores de investigación (ChatGPT). |
| `fetch` | El documento completo de un resultado de `search`. |

Además trae cinco guiones (*prompts*): `como_va_espana`, `radiografia_de_un_lugar`, `comparar_presidentes`, `explicar_un_dato` y `que_dice_la_prensa`.

La lista al día, con lo que hace cada herramienta, está en [comovaespana.es/mcp](https://comovaespana.es/mcp/#herramientas).

## Qué puedes preguntar

- ¿Cómo está el paro en mi provincia frente a la media de España?
- ¿Cuánto ha subido el alquiler en Málaga en diez años?
- Compárame la deuda pública con cada presidente desde Aznar.
- ¿Qué leyes sobre vivienda se han aprobado desde 2020?
- ¿Qué dicen las últimas encuestas y cuánto acertaron en las elecciones?
- ¿Cuándo sale el próximo dato del IPC?
- ¿Cómo votó cada grupo la última ley de presupuestos?
- ¿Cuánto gasta el ayuntamiento de Soria por habitante?
- ¿Cuánto valen hoy 1.000 € de 2010?
- ¿Cómo están los embalses de Cáceres?

El asistente redacta la respuesta y puede equivocarse al interpretar. Por eso cada dato llega con el enlace a su página, donde se puede comprobar.

## Probarlo sin asistente

```bash
curl https://comovaespana.es/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"consultar_indicador","arguments":{"indicador":"tasa-paro"}}}'
```

¿Prefieres ficheros? Los mismos datos están en CSV y JSON en la [API abierta](https://comovaespana.es/datos-abiertos/#api).

## Detalles técnicos

- **Dirección:** `https://comovaespana.es/mcp`
- **Transporte:** Streamable HTTP, sin sesión. Admite las revisiones recientes del protocolo y las anteriores.
- **Autenticación:** ninguna. CORS abierto.
- **Respuestas:** JSON en español con `fuente`, `enlace`, `como_citar`, `ultimo_dato.estado` y `fuente.codigo_serie`.
- **Gráficas:** extensión MCP Apps (`ui://como-va-espana/grafica.html`) e imagen PNG en `/grafica/<indicador>.png`.
- **Uso razonable:** hay un tope de peticiones por minuto por dirección. Para descargas masivas, usa la [API abierta](https://comovaespana.es/datos-abiertos/#api).
- **Registro oficial:** [`server.json`](server.json), publicado como `es.comovaespana/como-va-espana`.

## Licencia y cita

Los datos y los textos de este repositorio se publican con licencia [Creative Commons Atribución 4.0 (CC BY 4.0)](LICENSE). Puedes usarlos libremente citando la fuente: el organismo oficial que publica cada dato y ¿Cómo va España?. Cada respuesta del servidor ya trae la cita escrita en `como_citar`.

## Privacidad

El servidor no guarda quién pregunta, ni la pregunta, ni la respuesta, ni la dirección IP. Solo suma uno a un contador por día, herramienta y tipo de programa, para saber qué se usa. Más en la [política de privacidad](https://comovaespana.es/privacidad/#mcp).

## Si algo falla

Si un dato no cuadra con su fuente, [avísanos en la web](https://comovaespana.es/erratas/#avisar) o abre una *issue* en este repositorio. Las correcciones se publican en la [fe de erratas](https://comovaespana.es/erratas/).

---

## In English

**¿Cómo va España?** ("How is Spain doing?") is a free, remote, read-only MCP server with Spain's official statistics, always with their source and period.

- **URL:** `https://comovaespana.es/mcp` (Streamable HTTP, no authentication, no API key)
- **What's inside:** 350+ indicators (unemployment, GDP, inflation, housing, debt, pensions, wages, energy...) with full history, for every municipality, province and region, compared with the EU; each Prime Minister's term; Government, Congress votes, election results, polls, CIS surveys, laws (BOE), the state budget, public contracts and grants, and press headlines kept in separate tools.
- **Sources:** INE, Eurostat, Bank of Spain, ECB, Social Security, SEPE, BOE, Congress, Ministry of the Interior, CIS, OECD, IMF and other public bodies. Updated daily.
- **Every answer** carries `fuente` (official source), `enlace` (link to the page), `como_citar` (ready-made citation), the exact source series code and whether the figure is provisional.
- **32 tools**, including `search` and `fetch` for ChatGPT research connectors, and charts rendered in-chat via MCP Apps.
- **Language:** responses are in Spanish; ask your assistant in any language and it will translate.

Quick setup:

```bash
# Claude Code
claude mcp add --transport http como-va-espana https://comovaespana.es/mcp
```

In Claude, ChatGPT or Gemini, add a custom connector with the URL above and no authentication. Data licensed under [CC BY 4.0](LICENSE). Website: [comovaespana.es](https://comovaespana.es).
