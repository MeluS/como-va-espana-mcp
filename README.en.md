<p align="center">
  <a href="https://comovaespana.es/mcp/"><img src="assets/logo.svg" width="96" alt="¿Cómo va España?"></a>
</p>

<h1 align="center">¿Cómo va España? · MCP server</h1>

<p align="center">
  <b>Spain's official statistics, inside your AI assistant.</b><br>
  Unemployment, GDP, inflation, housing, debt, pensions, elections, polls, laws, the state budget and more,<br>
  by municipality, province and region, always with their official source and period.
</p>

<p align="center">
  <a href="https://comovaespana.es/mcp/">MCP page</a> ·
  <a href="#how-to-connect">How to connect</a> ·
  <a href="#tools">Tools</a> ·
  <a href="#what-you-can-ask">Examples</a> ·
  <a href="codigo/LEEME.en.md">Source code</a> ·
  <a href="README.md">Español</a>
</p>

```
https://comovaespana.es/mcp
```

<p align="center">
  <a href="https://cursor.com/install-mcp?name=como-va-espana&config=eyJ1cmwiOiJodHRwczovL2NvbW92YWVzcGFuYS5lcy9tY3AifQ%3D%3D"><img src="https://img.shields.io/badge/Cursor-Add_in_one_click-111111?style=for-the-badge" alt="Add to Cursor"></a>
  <a href="https://vscode.dev/redirect/mcp/install?name=como-va-espana&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcomovaespana.es%2Fmcp%22%7D"><img src="https://img.shields.io/badge/VS_Code-Add_in_one_click-0098FF?style=for-the-badge" alt="Add to VS Code"></a>
  <a href="https://claude.ai/directory/connectors/como-va-espana"><img src="https://img.shields.io/badge/Claude-Add_connector-D97757?style=for-the-badge&logo=claude&logoColor=white" alt="Add to Claude"></a>
  <a href="https://chatgpt.com/plugins/plugin_asdk_app_6b1acd0a3a888191ba2ee658f53356ae"><img src="https://img.shields.io/badge/ChatGPT-Install_plugin-10A37F?style=for-the-badge&logo=openai&logoColor=white" alt="Install in ChatGPT"></a>
  <a href="https://glama.ai/mcp/connectors/es.comovaespana/como-va-espana"><img src="https://img.shields.io/badge/Glama-verified_listing-FFD60A?style=for-the-badge" alt="Listing on Glama"></a>
</p>

**Free, no sign-up and no API key.** It is a remote server (Streamable HTTP): there is nothing to install, you just add the address to your assistant. It works with Claude, ChatGPT, Gemini, Claude Code, Cursor, VS Code and any client that supports remote MCP servers.

It is in [Claude's connector directory](https://claude.ai/directory/connectors/como-va-espana) (approved by Anthropic on 16 December 2026), in [ChatGPT's official plugin directory](https://chatgpt.com/plugins/plugin_asdk_app_6b1acd0a3a888191ba2ee658f53356ae) (approved by OpenAI on 11 December 2026) and published in the [official MCP registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=es.comovaespana) as `es.comovaespana/como-va-espana`.

> This repository is the server's public guide and, for transparency, its [source code](codigo/LEEME.en.md). The server is already running at `comovaespana.es/mcp`; you don't need to download or run anything from here.

> **Language:** the server answers in Spanish, and indicator and source names are in Spanish. Ask your assistant in any language and it will translate. The website is in Spanish, English, Catalan, Galician and Basque: tools that support it take `idioma` (`es`, `en`, `ca`, `gl`, `eu`) and add the link to the same page in that language.

---

## What it is

[¿Cómo va España?](https://comovaespana.es) ("How is Spain doing?") brings together the country's official data on a single website, without opinion: <!-- inicio:n_en -->3760+<!-- fin:n_en --> indicators with their full history, the figure for every municipality, province and region, the comparison with the European Union, each Prime Minister's record, the Government, Congress, elections, polls, the CIS, the laws in the BOE and the state budget.

The MCP server gives all of that to your assistant. Instead of answering from memory, it looks up today's figure and tells you where it comes from.

- **The same numbers as the website.** It reads the same files as the pages, which are updated every day as each body publishes.
- **Always the source.** Every answer carries the official body (`fuente`), the link to the figure's page (`enlace`) and a ready-made citation (`como_citar`).
- **The period next to the figure.** The `texto` field carries the period in brackets, and `antiguedad` warns when the latest figure is from a previous year.
- **Checkable at the origin.** `fuente.codigo_serie` gives the exact series code at the source (INE series, Eurostat dataset with its filters, Bank of Spain or ECB series) and its address. `ultimo_dato.estado` says whether the source gives it as provisional, flash or final.
- **Figures as the source gives them.** With the same decimals and, when the source asks for more than attribution (CNMC, Red Eléctrica), its terms in `licencia_fuente`.
- **Checked every night.** Before publishing, each series is compared with the one already published, and key figures with those of a second official body ([data status](https://comovaespana.es/estado/)).
- **Revision history.** With `publicado_el`, the series as it was published on a given day.
- **Checks the figures in a text.** Give your assistant an article, a report or a speech and `comprobar_cifras` checks each figure against the published series, with no AI on the server: it says whether it matches, is a superseded figure, belongs to another period or was later revised, or cannot be compared, always with the period and the source. The verdict is about the figure, not about who said it, and the server never receives the document.
- **With charts.** In clients that support MCP Apps the series is drawn inside the chat; elsewhere you get the PNG image's address (and the image itself with `imagen: true`).
- **No opinion.** The same rules for every government. Press headlines live in separate tools and are never mixed with the data.
- **Read-only and private.** No account is required. The server does not store questions or answers. It uses the IP address temporarily in memory and a daily fingerprint to count usage per minute. The limit is 450 units per minute. A simple request costs one unit and a direct query to an external source costs six. Send one message per request. Its code is open, under the MIT licence, in [`codigo/`](codigo/LEEME.md), copied automatically from the website on every change.

<p align="center">
  <img src="https://comovaespana.es/grafica/tasa-paro.png" width="560" alt="Unemployment rate chart returned by consultar_indicador (updates itself)">
  <br><sub>The chart <code>consultar_indicador</code> returns for the unemployment rate. The image is generated with the latest published figure.</sub>
</p>

## What data there is

The list is rebuilt every day from the server itself, so it always matches what it gives.

<!-- inicio:datos -->
**3767 indicators** in 14 sections. Click a section to see its indicators, their official source, how often they are published, since when there is a series and at which levels they are given. Each name links to its page on the website, with the latest value and its period. Indicator and source names are in Spanish, as the server gives them.

<details><summary><b>Employment</b> (901)</summary>

| Indicator | Source | Frequency | Since | Also by |
|---|---|---|---|---|
| [Tasa de paro](https://comovaespana.es/indicador/tasa-paro/) | INE, Encuesta de Población Activa | quarterly | 1976-Q3 | region, province, EU average, EU countries |
| [Afiliados a la Seguridad Social](https://comovaespana.es/indicador/afiliados-ss/) | Ministerio de Inclusión, Seguridad Social y Migraciones, serie de afiliación media por regímenes | monthly | 2001-01 | region, province |
| [Afiliados a la Seguridad Social el último día del mes](https://comovaespana.es/indicador/afiliados-ss-ultimo-dia/) | Ministerio de Inclusión, Seguridad Social y Migraciones (el último mes, de su banco de datos; la serie larga, vía Banco de España, Boletín Estadístico 24.19) | monthly | 1982-01 | region, province, municipality |
| [Salario medio anual en las industrias extractivas](https://comovaespana.es/indicador/salario-anual-industrias-extractivas/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en la industria manufacturera](https://comovaespana.es/indicador/salario-anual-industria-manufacturera/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en el suministro de energía](https://comovaespana.es/indicador/salario-anual-energia/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en agua, saneamiento y residuos](https://comovaespana.es/indicador/salario-anual-agua-residuos/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en la construcción](https://comovaespana.es/indicador/salario-anual-construccion/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en el comercio](https://comovaespana.es/indicador/salario-anual-comercio/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en el transporte y el almacenamiento](https://comovaespana.es/indicador/salario-anual-transporte/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en la hostelería](https://comovaespana.es/indicador/salario-anual-hosteleria/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en información y comunicaciones](https://comovaespana.es/indicador/salario-anual-informacion-comunicaciones/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en la banca y los seguros](https://comovaespana.es/indicador/salario-anual-financieras/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en las actividades inmobiliarias](https://comovaespana.es/indicador/salario-anual-inmobiliarias/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/salario-anual-profesionales/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/salario-anual-administrativas/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en la Administración pública y defensa](https://comovaespana.es/indicador/salario-anual-administracion-publica/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en la educación](https://comovaespana.es/indicador/salario-anual-educacion/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en la sanidad y los servicios sociales](https://comovaespana.es/indicador/salario-anual-sanidad-servicios-sociales/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en actividades artísticas, recreativas y deportivas](https://comovaespana.es/indicador/salario-anual-actividades-artisticas/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual en otros servicios](https://comovaespana.es/indicador/salario-anual-otros-servicios/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los directores y gerentes](https://comovaespana.es/indicador/salario-anual-ocupacion-directivos/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los profesionales de la salud y la enseñanza](https://comovaespana.es/indicador/salario-anual-ocupacion-profesionales-salud-ensenanza/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de otros profesionales científicos e intelectuales](https://comovaespana.es/indicador/salario-anual-ocupacion-otros-profesionales/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los técnicos y profesionales de apoyo](https://comovaespana.es/indicador/salario-anual-ocupacion-tecnicos-apoyo/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los empleados de oficina que no atienden al público](https://comovaespana.es/indicador/salario-anual-ocupacion-oficina-sin-publico/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los empleados de oficina que atienden al público](https://comovaespana.es/indicador/salario-anual-ocupacion-oficina-con-publico/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los trabajadores de restauración y comercio](https://comovaespana.es/indicador/salario-anual-ocupacion-restauracion-comercio/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los trabajadores de salud y cuidado de personas](https://comovaespana.es/indicador/salario-anual-ocupacion-cuidados/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los trabajadores de protección y seguridad](https://comovaespana.es/indicador/salario-anual-ocupacion-seguridad/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los trabajadores cualificados del campo y la pesca](https://comovaespana.es/indicador/salario-anual-ocupacion-cualificados-campo/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los obreros cualificados de la construcción](https://comovaespana.es/indicador/salario-anual-ocupacion-cualificados-construccion/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los obreros cualificados de la industria](https://comovaespana.es/indicador/salario-anual-ocupacion-cualificados-industria/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los operadores de instalaciones y montadores](https://comovaespana.es/indicador/salario-anual-ocupacion-operadores-instalaciones/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los conductores y operadores de maquinaria móvil](https://comovaespana.es/indicador/salario-anual-ocupacion-conductores/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los trabajadores no cualificados de los servicios](https://comovaespana.es/indicador/salario-anual-ocupacion-no-cualificados-servicios/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los peones del campo, la industria, la construcción y el transporte](https://comovaespana.es/indicador/salario-anual-ocupacion-peones/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los hombres](https://comovaespana.es/indicador/salario-anual-hombres/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de las mujeres](https://comovaespana.es/indicador/salario-anual-mujeres/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual con jornada completa](https://comovaespana.es/indicador/salario-anual-jornada-completa/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual con jornada parcial](https://comovaespana.es/indicador/salario-anual-jornada-parcial/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual con contrato indefinido](https://comovaespana.es/indicador/salario-anual-contrato-indefinido/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual con contrato temporal](https://comovaespana.es/indicador/salario-anual-contrato-temporal/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los menores de 20 años](https://comovaespana.es/indicador/salario-anual-edad-menos-20/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los asalariados de 20 a 24 años](https://comovaespana.es/indicador/salario-anual-edad-20-24/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los asalariados de 25 a 29 años](https://comovaespana.es/indicador/salario-anual-edad-25-29/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los asalariados de 30 a 34 años](https://comovaespana.es/indicador/salario-anual-edad-30-34/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los asalariados de 35 a 39 años](https://comovaespana.es/indicador/salario-anual-edad-35-39/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los asalariados de 40 a 44 años](https://comovaespana.es/indicador/salario-anual-edad-40-44/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los asalariados de 45 a 49 años](https://comovaespana.es/indicador/salario-anual-edad-45-49/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los asalariados de 50 a 54 años](https://comovaespana.es/indicador/salario-anual-edad-50-54/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los asalariados de 55 a 59 años](https://comovaespana.es/indicador/salario-anual-edad-55-59/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los asalariados de 60 a 64 años](https://comovaespana.es/indicador/salario-anual-edad-60-64/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los asalariados de 65 años o más](https://comovaespana.es/indicador/salario-anual-edad-65-mas/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los asalariados españoles](https://comovaespana.es/indicador/salario-anual-nacionalidad-espanoles/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los asalariados de otros países de la UE](https://comovaespana.es/indicador/salario-anual-nacionalidad-ue/) | INE, Encuesta Anual de Estructura Salarial | annual | 2020 | Spain |
| [Salario medio anual de los asalariados del resto de Europa](https://comovaespana.es/indicador/salario-anual-nacionalidad-resto-europa/) | INE, Encuesta Anual de Estructura Salarial | annual | 2020 | Spain |
| [Salario medio anual de los asalariados africanos](https://comovaespana.es/indicador/salario-anual-nacionalidad-africa/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los asalariados americanos](https://comovaespana.es/indicador/salario-anual-nacionalidad-america/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual de los asalariados de otros países](https://comovaespana.es/indicador/salario-anual-nacionalidad-otros-paises/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Asalariados que ganan hasta 1 salarios mínimos](https://comovaespana.es/indicador/asalariados-smi-hasta-1/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Asalariados que ganan de 1 a 2 salarios mínimos](https://comovaespana.es/indicador/asalariados-smi-1-2/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Asalariados que ganan de 2 a 3 salarios mínimos](https://comovaespana.es/indicador/asalariados-smi-2-3/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Asalariados que ganan de 3 a 4 salarios mínimos](https://comovaespana.es/indicador/asalariados-smi-3-4/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Asalariados que ganan de 4 a 5 salarios mínimos](https://comovaespana.es/indicador/asalariados-smi-4-5/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Asalariados que ganan de 5 a 6 salarios mínimos](https://comovaespana.es/indicador/asalariados-smi-5-6/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Asalariados que ganan de 6 a 7 salarios mínimos](https://comovaespana.es/indicador/asalariados-smi-6-7/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Asalariados que ganan de 7 a 8 salarios mínimos](https://comovaespana.es/indicador/asalariados-smi-7-8/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Asalariados que ganan más de 8 salarios mínimos](https://comovaespana.es/indicador/asalariados-smi-mas-8/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Desigualdad de los salarios (índice de Gini)](https://comovaespana.es/indicador/gini-salarios/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Asalariados con salario bajo](https://comovaespana.es/indicador/salario-bajo-pct/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Mujeres entre los asalariados con salario bajo](https://comovaespana.es/indicador/salario-bajo-mujeres-pct/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Distancia entre los salarios altos y los bajos (D9/D1)](https://comovaespana.es/indicador/salarios-d9-d1/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Distancia entre los salarios altos y la mediana (D9/D5)](https://comovaespana.es/indicador/salarios-d9-d5/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Distancia entre la mediana y los salarios bajos (D5/D1)](https://comovaespana.es/indicador/salarios-d5-d1/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | Spain |
| [Salario medio anual](https://comovaespana.es/indicador/salario-medio/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | region |
| [Salario medio mensual (EPA)](https://comovaespana.es/indicador/salario-medio-epa/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | region |
| [Salario medio mensual (EPA): hombres](https://comovaespana.es/indicador/salario-epa-hombres/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | region |
| [Salario medio mensual (EPA): mujeres](https://comovaespana.es/indicador/salario-epa-mujeres/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | region |
| [Salario medio mensual (EPA): de 16 a 24 años](https://comovaespana.es/indicador/salario-epa-edad-16-24/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | Spain |
| [Salario medio mensual (EPA): de 25 a 34 años](https://comovaespana.es/indicador/salario-epa-edad-25-34/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | Spain |
| [Salario medio mensual (EPA): de 35 a 44 años](https://comovaespana.es/indicador/salario-epa-edad-35-44/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | Spain |
| [Salario medio mensual (EPA): de 45 a 54 años](https://comovaespana.es/indicador/salario-epa-edad-45-54/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | Spain |
| [Salario medio mensual (EPA): de 55 años o más](https://comovaespana.es/indicador/salario-epa-edad-55-mas/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | Spain |
| [Salario medio mensual (EPA): nacionalidad española](https://comovaespana.es/indicador/salario-epa-nacionalidad-espanola/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | Spain |
| [Salario medio mensual (EPA): doble nacionalidad](https://comovaespana.es/indicador/salario-epa-doble-nacionalidad/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | Spain |
| [Salario medio mensual (EPA): nacionalidad extranjera](https://comovaespana.es/indicador/salario-epa-nacionalidad-extranjera/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | Spain |
| [Salario medio mensual (EPA): nacidos en España](https://comovaespana.es/indicador/salario-epa-nacidos-espana/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | Spain |
| [Salario medio mensual (EPA): nacidos en el extranjero](https://comovaespana.es/indicador/salario-epa-nacidos-extranjero/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | Spain |
| [Salario medio mensual (EPA): estudios primarios o menos](https://comovaespana.es/indicador/salario-epa-estudios-primarios/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2014 | Spain |
| [Salario medio mensual (EPA): ESO o similar](https://comovaespana.es/indicador/salario-epa-estudios-eso/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2014 | Spain |
| [Salario medio mensual (EPA): bachillerato](https://comovaespana.es/indicador/salario-epa-estudios-bachillerato/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2014 | Spain |
| [Salario medio mensual (EPA): FP de grado medio y similar](https://comovaespana.es/indicador/salario-epa-estudios-fp-medio/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2014 | Spain |
| [Salario medio mensual (EPA): estudios superiores](https://comovaespana.es/indicador/salario-epa-estudios-superiores/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2014 | Spain |
| [Salario medio mensual (EPA): estudios de formación general](https://comovaespana.es/indicador/salario-epa-campo-generales/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2016 | Spain |
| [Salario medio mensual (EPA): estudios de educación](https://comovaespana.es/indicador/salario-epa-campo-educacion/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2016 | Spain |
| [Salario medio mensual (EPA): estudios de artes, humanidades y lenguas](https://comovaespana.es/indicador/salario-epa-campo-artes-humanidades/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2016 | Spain |
| [Salario medio mensual (EPA): estudios de ciencias sociales y periodismo](https://comovaespana.es/indicador/salario-epa-campo-ciencias-sociales/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2016 | Spain |
| [Salario medio mensual (EPA): estudios de empresa, administración y derecho](https://comovaespana.es/indicador/salario-epa-campo-negocios-derecho/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2016 | Spain |
| [Salario medio mensual (EPA): estudios de ciencias y matemáticas](https://comovaespana.es/indicador/salario-epa-campo-ciencias/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2016 | Spain |
| [Salario medio mensual (EPA): estudios de informática y telecomunicaciones](https://comovaespana.es/indicador/salario-epa-campo-tic/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2016 | Spain |
| [Salario medio mensual (EPA): estudios de ingeniería, industria y construcción](https://comovaespana.es/indicador/salario-epa-campo-ingenieria/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2016 | Spain |
| [Salario medio mensual (EPA): estudios de agricultura y veterinaria](https://comovaespana.es/indicador/salario-epa-campo-agricultura/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2016 | Spain |
| [Salario medio mensual (EPA): estudios de salud y servicios sociales](https://comovaespana.es/indicador/salario-epa-campo-salud/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2016 | Spain |
| [Salario medio mensual (EPA): estudios de servicios (turismo, transporte, seguridad)](https://comovaespana.es/indicador/salario-epa-campo-servicios/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2016 | Spain |
| [Salario medio mensual (EPA): jornada completa](https://comovaespana.es/indicador/salario-epa-jornada-completa/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | Spain |
| [Salario medio mensual (EPA): jornada parcial](https://comovaespana.es/indicador/salario-epa-jornada-parcial/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | Spain |
| [Salario medio mensual (EPA): contrato indefinido](https://comovaespana.es/indicador/salario-epa-contrato-indefinido/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | Spain |
| [Salario medio mensual (EPA): contrato temporal](https://comovaespana.es/indicador/salario-epa-contrato-temporal/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2006 | Spain |
| [Salario medio mensual (EPA): directores y gerentes](https://comovaespana.es/indicador/salario-epa-ocupacion-directivos/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2011 | Spain |
| [Salario medio mensual (EPA): profesionales científicos e intelectuales](https://comovaespana.es/indicador/salario-epa-ocupacion-profesionales-cientificos/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2011 | Spain |
| [Salario medio mensual (EPA): técnicos y profesionales de apoyo](https://comovaespana.es/indicador/salario-epa-ocupacion-tecnicos-apoyo/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2011 | Spain |
| [Salario medio mensual (EPA): empleados administrativos y de oficina](https://comovaespana.es/indicador/salario-epa-ocupacion-administrativos/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2011 | Spain |
| [Salario medio mensual (EPA): trabajadores de restauración, servicios personales, seguridad y ventas](https://comovaespana.es/indicador/salario-epa-ocupacion-servicios-vendedores/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2011 | Spain |
| [Salario medio mensual (EPA): trabajadores cualificados del campo y la pesca](https://comovaespana.es/indicador/salario-epa-ocupacion-cualificados-campo/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2011 | Spain |
| [Salario medio mensual (EPA): obreros cualificados de la industria y la construcción](https://comovaespana.es/indicador/salario-epa-ocupacion-obreros-cualificados/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2011 | Spain |
| [Salario medio mensual (EPA): operadores de maquinaria y montadores](https://comovaespana.es/indicador/salario-epa-ocupacion-operadores-maquinaria/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2011 | Spain |
| [Salario medio mensual (EPA): ocupaciones elementales (peones, limpieza)](https://comovaespana.es/indicador/salario-epa-ocupacion-ocupaciones-elementales/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2011 | Spain |
| [Salario medio mensual (EPA): militares](https://comovaespana.es/indicador/salario-epa-ocupacion-militares/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2011 | Spain |
| [Salario medio mensual (EPA): centros de 1 a 5 trabajadores](https://comovaespana.es/indicador/salario-epa-centro-1-5/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2021 | Spain |
| [Salario medio mensual (EPA): centros de 6 a 9 trabajadores](https://comovaespana.es/indicador/salario-epa-centro-6-9/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2021 | Spain |
| [Salario medio mensual (EPA): centros de 10 a 19 trabajadores](https://comovaespana.es/indicador/salario-epa-centro-10-19/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2021 | Spain |
| [Salario medio mensual (EPA): centros de 20 a 49 trabajadores](https://comovaespana.es/indicador/salario-epa-centro-20-49/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2021 | Spain |
| [Salario medio mensual (EPA): centros de 50 a 249 trabajadores](https://comovaespana.es/indicador/salario-epa-centro-50-249/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2021 | Spain |
| [Salario medio mensual (EPA): centros de 250 trabajadores o más](https://comovaespana.es/indicador/salario-epa-centro-250-mas/) | INE, Encuesta de Población Activa (salarios del empleo principal) | annual | 2021 | Spain |
| [Coste salarial por trabajador al mes](https://comovaespana.es/indicador/coste-salarial-trabajador/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2000-Q1 | region |
| [Tasa de actividad de las personas con discapacidad](https://comovaespana.es/indicador/discapacidad-tasa-actividad/) | INE, El Empleo de las Personas con Discapacidad | annual | 2014 | Spain |
| [Tasa de empleo de las personas con discapacidad](https://comovaespana.es/indicador/discapacidad-tasa-empleo/) | INE, El Empleo de las Personas con Discapacidad | annual | 2014 | Spain |
| [Tasa de paro de las personas con discapacidad](https://comovaespana.es/indicador/discapacidad-tasa-paro/) | INE, El Empleo de las Personas con Discapacidad | annual | 2014 | Spain |
| [Tasa de paro de las personas sin discapacidad](https://comovaespana.es/indicador/sin-discapacidad-tasa-paro/) | INE, El Empleo de las Personas con Discapacidad | annual | 2014 | Spain |
| [Salario medio anual de las personas con discapacidad](https://comovaespana.es/indicador/discapacidad-salario-medio/) | INE, Salario de las Personas con Discapacidad | annual | 2011 | Spain |
| [Salario de las personas con discapacidad frente a las que no la tienen](https://comovaespana.es/indicador/discapacidad-salario-ratio/) | INE, Salario de las Personas con Discapacidad | annual | 2011 | Spain |
| [Paro juvenil (menores de 25)](https://comovaespana.es/indicador/tasa-paro-juvenil/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, EU average, EU countries |
| [Afiliados extranjeros a la Seguridad Social](https://comovaespana.es/indicador/afiliados-extranjeros/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Mujeres afiliadas a la Seguridad Social](https://comovaespana.es/indicador/afiliados-mujeres/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Empleados de hogar afiliados a la Seguridad Social](https://comovaespana.es/indicador/afiliados-empleados-hogar/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Asalariados del campo afiliados a la Seguridad Social](https://comovaespana.es/indicador/afiliados-agrario/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Asalariados del campo en periodos sin actividad](https://comovaespana.es/indicador/afiliados-agrario-inactivos/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados con contrato temporal](https://comovaespana.es/indicador/afiliados-temporales/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Afiliados con contrato temporal (% del Régimen General)](https://comovaespana.es/indicador/afiliados-temporales-pct/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Temporalidad de los afiliados en la agricultura](https://comovaespana.es/indicador/afiliados-temporales-pct-agricultura/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en la industria](https://comovaespana.es/indicador/afiliados-temporales-pct-industria/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en la construcción](https://comovaespana.es/indicador/afiliados-temporales-pct-construccion/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en el comercio](https://comovaespana.es/indicador/afiliados-temporales-pct-comercio/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en el transporte](https://comovaespana.es/indicador/afiliados-temporales-pct-transporte/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en la hostelería](https://comovaespana.es/indicador/afiliados-temporales-pct-hosteleria/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en información y comunicaciones](https://comovaespana.es/indicador/afiliados-temporales-pct-informacion-comunicaciones/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en banca y seguros](https://comovaespana.es/indicador/afiliados-temporales-pct-financieras/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en actividades inmobiliarias](https://comovaespana.es/indicador/afiliados-temporales-pct-inmobiliarias/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/afiliados-temporales-pct-profesionales/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/afiliados-temporales-pct-administrativas/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en la Administración pública](https://comovaespana.es/indicador/afiliados-temporales-pct-administracion-publica/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en la educación](https://comovaespana.es/indicador/afiliados-temporales-pct-educacion/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en la sanidad y los servicios sociales](https://comovaespana.es/indicador/afiliados-temporales-pct-sanidad-servicios-sociales/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en actividades artísticas, recreativas y deportivas](https://comovaespana.es/indicador/afiliados-temporales-pct-actividades-artisticas/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Temporalidad de los afiliados en otros servicios](https://comovaespana.es/indicador/afiliados-temporales-pct-otros-servicios/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | Spain |
| [Afiliados en la agricultura, la ganadería y la pesca](https://comovaespana.es/indicador/afiliados-agricultura/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2008-01 | Spain |
| [Afiliados en la industria](https://comovaespana.es/indicador/afiliados-industria/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2008-01 | Spain |
| [Afiliados en la construcción](https://comovaespana.es/indicador/afiliados-construccion/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2008-01 | Spain |
| [Afiliados en los servicios](https://comovaespana.es/indicador/afiliados-servicios/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2008-01 | Spain |
| [Afiliados asalariados](https://comovaespana.es/indicador/afiliados-asalariados/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2008-01 | Spain |
| [Afiliados a la Seguridad Social desestacionalizados](https://comovaespana.es/indicador/afiliados-ss-desestacionalizado/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2008-01 | Spain |
| [Afiliados en las industrias extractivas](https://comovaespana.es/indicador/afiliados-industrias-extractivas/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en la industria manufacturera](https://comovaespana.es/indicador/afiliados-industria-manufacturera/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en el suministro de energía](https://comovaespana.es/indicador/afiliados-energia/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en agua, saneamiento y residuos](https://comovaespana.es/indicador/afiliados-agua-residuos/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en el comercio](https://comovaespana.es/indicador/afiliados-comercio/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en el transporte y almacenamiento](https://comovaespana.es/indicador/afiliados-transporte/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en la hostelería](https://comovaespana.es/indicador/afiliados-hosteleria/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en información y comunicaciones](https://comovaespana.es/indicador/afiliados-informacion-comunicaciones/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en banca y seguros](https://comovaespana.es/indicador/afiliados-financieras/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en actividades inmobiliarias](https://comovaespana.es/indicador/afiliados-inmobiliarias/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/afiliados-profesionales/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/afiliados-administrativas/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en la Administración pública y defensa](https://comovaespana.es/indicador/afiliados-administracion-publica/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en la educación](https://comovaespana.es/indicador/afiliados-educacion/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en la sanidad y los servicios sociales](https://comovaespana.es/indicador/afiliados-sanidad-servicios-sociales/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en actividades artísticas, recreativas y deportivas](https://comovaespana.es/indicador/afiliados-actividades-artisticas/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en otros servicios](https://comovaespana.es/indicador/afiliados-otros-servicios/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados en el empleo público](https://comovaespana.es/indicador/afiliados-empleo-publico/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2013-10 | region |
| [Afiliados en el empleo público estatal](https://comovaespana.es/indicador/afiliados-empleo-publico-estatal/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2013-10 | region |
| [Afiliados en el empleo público autonómico](https://comovaespana.es/indicador/afiliados-empleo-publico-autonomico/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2013-10 | region |
| [Afiliados en el empleo público local](https://comovaespana.es/indicador/afiliados-empleo-publico-local/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2013-10 | region |
| [Empleo público en la administración general y la defensa](https://comovaespana.es/indicador/afiliados-empleo-publico-administracion/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2013-10 | Spain |
| [Empleo público en educación](https://comovaespana.es/indicador/afiliados-empleo-publico-educacion/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2013-10 | Spain |
| [Empleo público en sanidad](https://comovaespana.es/indicador/afiliados-empleo-publico-sanidad/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2013-10 | Spain |
| [Empleo público en servicios sociales](https://comovaespana.es/indicador/afiliados-empleo-publico-servicios-sociales/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2013-10 | Spain |
| [Afiliados con contrato indefinido](https://comovaespana.es/indicador/afiliados-indefinidos/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados con contrato fijo discontinuo](https://comovaespana.es/indicador/afiliados-fijos-discontinuos/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados con contrato a tiempo parcial](https://comovaespana.es/indicador/afiliados-tiempo-parcial/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2009-01 | region |
| [Afiliados menores de 30 años](https://comovaespana.es/indicador/afiliados-menores-30/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados de 55 años o más](https://comovaespana.es/indicador/afiliados-mayores-55/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Hombres afiliados a la Seguridad Social](https://comovaespana.es/indicador/afiliados-hombres/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados de 30 a 44 años](https://comovaespana.es/indicador/afiliados-30-44/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados de 45 a 54 años](https://comovaespana.es/indicador/afiliados-45-54/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados extranjeros de países de la Unión Europea](https://comovaespana.es/indicador/afiliados-extranjeros-ue/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados extranjeros de fuera de la Unión Europea](https://comovaespana.es/indicador/afiliados-extranjeros-no-ue/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Mujeres extranjeras afiliadas a la Seguridad Social](https://comovaespana.es/indicador/afiliadas-extranjeras/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Autónomos extranjeros](https://comovaespana.es/indicador/autonomos-extranjeros/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Empleados de hogar extranjeros afiliados](https://comovaespana.es/indicador/afiliados-extranjeros-hogar/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Asalariados del campo extranjeros afiliados](https://comovaespana.es/indicador/afiliados-extranjeros-agrario/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados extranjeros en la industria](https://comovaespana.es/indicador/afiliados-extranjeros-industria/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados extranjeros en la construcción](https://comovaespana.es/indicador/afiliados-extranjeros-construccion/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados extranjeros en el comercio](https://comovaespana.es/indicador/afiliados-extranjeros-comercio/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados extranjeros en el transporte](https://comovaespana.es/indicador/afiliados-extranjeros-transporte/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados extranjeros en la hostelería](https://comovaespana.es/indicador/afiliados-extranjeros-hosteleria/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados extranjeros en información y comunicaciones](https://comovaespana.es/indicador/afiliados-extranjeros-informacion-comunicaciones/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados extranjeros en actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/afiliados-extranjeros-profesionales/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados extranjeros en actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/afiliados-extranjeros-administrativas/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados extranjeros en la educación](https://comovaespana.es/indicador/afiliados-extranjeros-educacion/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados extranjeros en la sanidad y los servicios sociales](https://comovaespana.es/indicador/afiliados-extranjeros-sanidad-servicios-sociales/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados extranjeros en actividades artísticas, recreativas y deportivas](https://comovaespana.es/indicador/afiliados-extranjeros-actividades-artisticas/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados extranjeros en otros servicios](https://comovaespana.es/indicador/afiliados-extranjeros-otros-servicios/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | region |
| [Afiliados de nacionalidad marroquí](https://comovaespana.es/indicador/afiliados-nacionalidad-marruecos/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Afiliados de nacionalidad colombiana](https://comovaespana.es/indicador/afiliados-nacionalidad-colombia/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Afiliados de nacionalidad rumana](https://comovaespana.es/indicador/afiliados-nacionalidad-rumania/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Afiliados de nacionalidad venezolana](https://comovaespana.es/indicador/afiliados-nacionalidad-venezuela/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Afiliados de nacionalidad italiana](https://comovaespana.es/indicador/afiliados-nacionalidad-italia/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Afiliados de nacionalidad peruana](https://comovaespana.es/indicador/afiliados-nacionalidad-peru/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Afiliados de nacionalidad china](https://comovaespana.es/indicador/afiliados-nacionalidad-china/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Afiliados de nacionalidad hondureña](https://comovaespana.es/indicador/afiliados-nacionalidad-honduras/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Afiliados de nacionalidad ucraniana](https://comovaespana.es/indicador/afiliados-nacionalidad-ucrania/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Afiliados de nacionalidad ecuatoriana](https://comovaespana.es/indicador/afiliados-nacionalidad-ecuador/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Bajas de afiliación a la Seguridad Social](https://comovaespana.es/indicador/bajas-afiliacion/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Bajas por dimisión](https://comovaespana.es/indicador/bajas-afiliacion-dimision/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Bajas por despido](https://comovaespana.es/indicador/bajas-afiliacion-despido/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Bajas por fin de contrato temporal](https://comovaespana.es/indicador/bajas-afiliacion-fin-contrato/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Bajas por no superar el periodo de prueba](https://comovaespana.es/indicador/bajas-afiliacion-periodo-prueba/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Bajas de fijos discontinuos que pasan a la inactividad](https://comovaespana.es/indicador/bajas-afiliacion-fijos-discontinuos/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Bajas por paso a pensionista](https://comovaespana.es/indicador/bajas-afiliacion-jubilacion/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2012-01 | Spain |
| [Trabajadores en ERTE](https://comovaespana.es/indicador/afiliados-erte/) | Seguridad Social, afiliados en ERTE (banco de datos) | monthly | 2022-04 | region |
| [Días cotizados en baja por incapacidad temporal](https://comovaespana.es/indicador/dias-cotizados-it-pct/) | Seguridad Social, días cotizados (banco de datos) | monthly | 2019-01 | Spain |
| [Días cotizados en ERTE](https://comovaespana.es/indicador/dias-cotizados-erte-pct/) | Seguridad Social, días cotizados (banco de datos) | monthly | 2019-01 | Spain |
| [Días cotizados en otras prestaciones](https://comovaespana.es/indicador/dias-cotizados-otras-prestaciones-pct/) | Seguridad Social, días cotizados (banco de datos) | monthly | 2019-01 | Spain |
| [Días cotizados con contrato temporal](https://comovaespana.es/indicador/dias-cotizados-temporales-pct/) | Seguridad Social, días cotizados (banco de datos) | monthly | 2019-01 | Spain |
| [Días cotizados como fijo discontinuo](https://comovaespana.es/indicador/dias-cotizados-fijos-discontinuos-pct/) | Seguridad Social, días cotizados (banco de datos) | monthly | 2019-01 | Spain |
| [Días cotizados a tiempo parcial](https://comovaespana.es/indicador/dias-cotizados-tiempo-parcial-pct/) | Seguridad Social, días cotizados (banco de datos) | monthly | 2019-01 | Spain |
| [Trabajadores en ERTE por causas económicas, técnicas, organizativas o de producción](https://comovaespana.es/indicador/afiliados-erte-etop/) | Seguridad Social, afiliados en ERTE (banco de datos) | monthly | 2022-04 | Spain |
| [Trabajadores en ERTE por fuerza mayor](https://comovaespana.es/indicador/afiliados-erte-fuerza-mayor/) | Seguridad Social, afiliados en ERTE (banco de datos) | monthly | 2022-04 | Spain |
| [Trabajadores en ERTE del Mecanismo RED](https://comovaespana.es/indicador/afiliados-erte-mecanismo-red/) | Seguridad Social, afiliados en ERTE (banco de datos) | monthly | 2022-04 | Spain |
| [Trabajadores en ERTE con reducción de jornada](https://comovaespana.es/indicador/afiliados-erte-reduccion-jornada/) | Seguridad Social, afiliados en ERTE (banco de datos) | monthly | 2022-04 | Spain |
| [Base media de cotización](https://comovaespana.es/indicador/base-cotizacion-media/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | region |
| [Base media de cotización de los empleados de hogar](https://comovaespana.es/indicador/base-cotizacion-media-hogar/) | Seguridad Social, bases de cotización y cotizantes del Sistema Especial para Empleados de Hogar (banco de datos) | monthly | 2022-01 | Spain |
| [Base media de cotización de los autónomos](https://comovaespana.es/indicador/base-cotizacion-media-autonomos/) | Seguridad Social, bases de cotización y cotizantes del Régimen de Autónomos (banco de datos) | monthly | 2018-01 | region |
| [Base media de cotización de los indefinidos a tiempo completo](https://comovaespana.es/indicador/base-cotizacion-media-indefinidos-completo/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización de los indefinidos a tiempo parcial](https://comovaespana.es/indicador/base-cotizacion-media-indefinidos-parcial/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización de los temporales a tiempo completo](https://comovaespana.es/indicador/base-cotizacion-media-temporales-completo/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización de los temporales a tiempo parcial](https://comovaespana.es/indicador/base-cotizacion-media-temporales-parcial/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización de ingenieros y licenciados](https://comovaespana.es/indicador/base-cotizacion-media-ingenieros-licenciados/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización de ingenieros técnicos, peritos y ayudantes titulados](https://comovaespana.es/indicador/base-cotizacion-media-ingenieros-tecnicos/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización de jefes administrativos y de taller](https://comovaespana.es/indicador/base-cotizacion-media-jefes-administrativos-taller/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización de ayudantes, oficiales y auxiliares administrativos y subalternos](https://comovaespana.es/indicador/base-cotizacion-media-administrativos-auxiliares/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización de oficiales de oficio, especialistas y peones](https://comovaespana.es/indicador/base-cotizacion-media-oficiales-peones/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en la agricultura, la ganadería y la pesca](https://comovaespana.es/indicador/base-cotizacion-media-agricultura/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en las industrias extractivas](https://comovaespana.es/indicador/base-cotizacion-media-industrias-extractivas/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en la industria manufacturera](https://comovaespana.es/indicador/base-cotizacion-media-industria-manufacturera/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en la energía (electricidad, gas y vapor)](https://comovaespana.es/indicador/base-cotizacion-media-energia/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en el agua, el saneamiento y los residuos](https://comovaespana.es/indicador/base-cotizacion-media-agua-residuos/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en la construcción](https://comovaespana.es/indicador/base-cotizacion-media-construccion/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en el comercio](https://comovaespana.es/indicador/base-cotizacion-media-comercio/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en el transporte y el almacenamiento](https://comovaespana.es/indicador/base-cotizacion-media-transporte/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en la hostelería](https://comovaespana.es/indicador/base-cotizacion-media-hosteleria/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en las actividades financieras y de seguros](https://comovaespana.es/indicador/base-cotizacion-media-financieras/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en las actividades inmobiliarias](https://comovaespana.es/indicador/base-cotizacion-media-inmobiliarias/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en las actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/base-cotizacion-media-profesionales/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en las actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/base-cotizacion-media-administrativas/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en la Administración pública y la defensa](https://comovaespana.es/indicador/base-cotizacion-media-administracion-publica/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en la educación](https://comovaespana.es/indicador/base-cotizacion-media-educacion/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en la sanidad y los servicios sociales](https://comovaespana.es/indicador/base-cotizacion-media-sanidad-servicios-sociales/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización en las actividades artísticas, recreativas y deportivas](https://comovaespana.es/indicador/base-cotizacion-media-actividades-artisticas/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización de los trabajadores extranjeros](https://comovaespana.es/indicador/base-cotizacion-media-extranjeros/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización de los autónomos extranjeros](https://comovaespana.es/indicador/base-cotizacion-media-autonomos-extranjeros/) | Seguridad Social, bases de cotización y cotizantes del Régimen de Autónomos (banco de datos) | monthly | 2018-01 | Spain |
| [Paro registrado](https://comovaespana.es/indicador/paro-registrado/) | SEPE (el último mes, de sus datos de avance; la serie larga, vía Banco de España, Boletín Estadístico 24.15) | monthly | 1933-07 | region, province, municipality |
| [Paro registrado, mujeres](https://comovaespana.es/indicador/paro-registrado-mujeres/) | SEPE, paro registrado (series de sus datos de avance) | monthly | 2001-01 | region, province |
| [Paro registrado, hombres](https://comovaespana.es/indicador/paro-registrado-hombres/) | SEPE, paro registrado (series de sus datos de avance) | monthly | 2001-01 | region, province |
| [Paro registrado de menores de 25 años](https://comovaespana.es/indicador/paro-registrado-menores-25/) | SEPE, paro registrado (series de sus datos de avance) | monthly | 2001-01 | region, province |
| [Paro registrado en los servicios](https://comovaespana.es/indicador/paro-registrado-servicios/) | SEPE, paro registrado (series de sus datos de avance) | monthly | 2001-01 | region, province |
| [Paro registrado en la industria](https://comovaespana.es/indicador/paro-registrado-industria/) | SEPE, paro registrado (series de sus datos de avance) | monthly | 2001-01 | region, province |
| [Paro registrado en la construcción](https://comovaespana.es/indicador/paro-registrado-construccion/) | SEPE, paro registrado (series de sus datos de avance) | monthly | 2001-01 | region, province |
| [Paro registrado en la agricultura](https://comovaespana.es/indicador/paro-registrado-agricultura/) | SEPE, paro registrado (series de sus datos de avance) | monthly | 2001-01 | region, province |
| [Parados registrados sin empleo anterior](https://comovaespana.es/indicador/paro-registrado-sin-empleo-anterior/) | SEPE, paro registrado (series de sus datos de avance) | monthly | 2001-01 | region, province |
| [Paro registrado, de 25 a 44 años](https://comovaespana.es/indicador/paro-registrado-25-44/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones | monthly | 2006-01 | region, province |
| [Paro registrado, de 45 años o más](https://comovaespana.es/indicador/paro-registrado-mayores-45/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones | monthly | 2006-01 | region, province |
| [Parados registrados de larga duración](https://comovaespana.es/indicador/paro-registrado-larga-duracion/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones | monthly | 2006-01 | region, province |
| [Parados registrados que llevan más de un año](https://comovaespana.es/indicador/paro-registrado-larga-duracion-pct/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones | monthly | 2006-01 | region, province |
| [Parados registrados que llevan más de dos años](https://comovaespana.es/indicador/paro-registrado-mas-dos-anos/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones | monthly | 2006-01 | Spain |
| [Paro registrado, hasta estudios primarios](https://comovaespana.es/indicador/paro-registrado-estudios-primarios/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones | monthly | 2006-01 | region, province |
| [Paro registrado, con estudios secundarios](https://comovaespana.es/indicador/paro-registrado-estudios-secundarios/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones | monthly | 2006-01 | region, province |
| [Paro registrado, con estudios superiores](https://comovaespana.es/indicador/paro-registrado-estudios-superiores/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones | monthly | 2006-01 | region, province |
| [Paro registrado de universitarios](https://comovaespana.es/indicador/paro-registrado-universitarios/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones | monthly | 2006-01 | region, province |
| [Paro registrado con formación profesional](https://comovaespana.es/indicador/paro-registrado-fp/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones | monthly | 2006-01 | region, province |
| [Paro registrado, extranjeros](https://comovaespana.es/indicador/paro-registrado-extranjeros/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones | monthly | 2020-01 | Spain |
| [Demandantes de empleo extranjeros](https://comovaespana.es/indicador/demandantes-empleo-extranjeros/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones | monthly | 2020-01 | region, province |
| [Demandantes de empleo](https://comovaespana.es/indicador/demandantes-empleo/) | SEPE (el último mes, de sus datos de avance; la serie larga, vía Banco de España, Boletín Estadístico 24.15) | monthly | 1996-01 | region, province |
| [Demandantes de empleo no ocupados (DENOS)](https://comovaespana.es/indicador/demandantes-empleo-no-ocupados/) | SEPE (el último mes, de sus datos de avance; la serie larga, vía Banco de España, Boletín Estadístico 24.15) | monthly | 2001-02 | region, province |
| [Demandantes de empleo ocupados](https://comovaespana.es/indicador/demandantes-empleo-ocupados/) | SEPE (el último mes, de sus datos de avance; la serie larga, vía Banco de España, Boletín Estadístico 24.15) | monthly | 2001-02 | Spain |
| [Demandantes de empleo con disponibilidad limitada](https://comovaespana.es/indicador/demandantes-disponibilidad-limitada/) | SEPE (el último mes, de sus datos de avance; la serie larga, vía Banco de España, Boletín Estadístico 24.15) | monthly | 2001-02 | Spain |
| [Otros demandantes de empleo no ocupados](https://comovaespana.es/indicador/demandantes-otros-no-ocupados/) | SEPE (el último mes, de sus datos de avance; la serie larga, vía Banco de España, Boletín Estadístico 24.15) | monthly | 2001-02 | Spain |
| [Tasa de paro de los municipios grandes](https://comovaespana.es/indicador/tasa-paro-municipios/) | INE, Indicadores Urbanos | annual | 2010 | municipality |
| [Salario mínimo (SMI)](https://comovaespana.es/indicador/salario-minimo/) | Ministerio de Trabajo (vía Banco de España, Boletín Estadístico 24.25); los meses más recientes, cuantía vigente del real decreto del año (BOE) | monthly | 1980-06 | Spain |
| [Personas que cobran el paro](https://comovaespana.es/indicador/prestaciones-desempleo/) | Ministerio de Trabajo, estadística de Prestaciones por Desempleo (datos del SEPE) | monthly | 2013-09 | region, province |
| [Personas que cobran la prestación contributiva](https://comovaespana.es/indicador/prestaciones-desempleo-contributiva/) | Ministerio de Trabajo, estadística de Prestaciones por Desempleo (datos del SEPE) | monthly | 2013-09 | region, province |
| [Tasa de cobertura del paro](https://comovaespana.es/indicador/prestaciones-desempleo-cobertura/) | Ministerio de Trabajo, estadística de Prestaciones por Desempleo (datos del SEPE) | monthly | 2013-09 | Spain |
| [Subida salarial pactada en convenio](https://comovaespana.es/indicador/convenios-subida-salarial/) | Ministerio de Trabajo, Estadística de Convenios Colectivos de Trabajo (avance mensual) | annual | 2013 | Spain |
| [Jornada anual pactada en convenio](https://comovaespana.es/indicador/convenios-jornada/) | Ministerio de Trabajo, Estadística de Convenios Colectivos de Trabajo (avance mensual) | annual | 2013 | Spain |
| [Trabajadores afectados por despidos colectivos](https://comovaespana.es/indicador/despidos-colectivos/) | Ministerio de Trabajo, Estadística de Regulación de Empleo | monthly | 2022-01 | Spain |
| [Trabajadores afectados por nuevos ERTE](https://comovaespana.es/indicador/erte-trabajadores/) | Ministerio de Trabajo, Estadística de Regulación de Empleo | monthly | 2022-01 | Spain |
| [Jornadas de trabajo perdidas por huelgas](https://comovaespana.es/indicador/huelgas-jornadas/) | Ministerio de Trabajo, Estadística de Huelgas y Cierres Patronales | monthly | 2013-01 | Spain |
| [Trabajadores que hicieron huelga](https://comovaespana.es/indicador/huelgas-participantes/) | Ministerio de Trabajo, Estadística de Huelgas y Cierres Patronales | monthly | 2013-01 | Spain |
| [Huelgas](https://comovaespana.es/indicador/huelgas-numero/) | Ministerio de Trabajo, Estadística de Huelgas y Cierres Patronales | monthly | 2013-01 | Spain |
| [Muertos en accidente de trabajo](https://comovaespana.es/indicador/accidentes-trabajo-mortales/) | Ministerio de Trabajo, Estadística de Accidentes de Trabajo (datos anuales definitivos) | annual | 2019 | region, province |
| [Muertes en el trabajo por 100.000 trabajadores](https://comovaespana.es/indicador/accidentes-trabajo-mortales-incidencia/) | Ministerio de Trabajo, Estadística de Accidentes de Trabajo (datos anuales definitivos) | annual | 2019 | region, province |
| [Bajas laborales nuevas](https://comovaespana.es/indicador/bajas-incidencia/) | Seguridad Social, estadística de incapacidad temporal | monthly | 2024-01 | region, province |
| [Trabajadores de baja](https://comovaespana.es/indicador/bajas-prevalencia/) | Seguridad Social, estadística de incapacidad temporal | monthly | 2024-01 | region, province |
| [Duración media de las bajas laborales](https://comovaespana.es/indicador/bajas-duracion/) | Seguridad Social, estadística de incapacidad temporal | monthly | 2024-01 | region, province |
| [Accidentes de trabajo por 100.000 trabajadores](https://comovaespana.es/indicador/accidentes-trabajo-incidencia/) | Ministerio de Trabajo, Estadística de Accidentes de Trabajo (datos anuales definitivos) | annual | 2019 | region, province |
| [Tasa de empleo (20 a 64 años)](https://comovaespana.es/indicador/tasa-empleo/) | Eurostat | annual | 2009 | EU average, EU countries |
| [Paro de larga duración](https://comovaespana.es/indicador/paro-larga-duracion/) | Eurostat | annual | 2009 | EU average, EU countries |
| [Horas que se trabajan a la semana](https://comovaespana.es/indicador/horas-habituales-semana/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Horas que trabajan a la semana los asalariados](https://comovaespana.es/indicador/horas-habituales-semana-asalariados/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Horas que trabajan a la semana los autónomos](https://comovaespana.es/indicador/horas-habituales-semana-cuenta-propia/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Horas que trabajan a la semana los empleados públicos](https://comovaespana.es/indicador/horas-habituales-semana-sector-publico/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Horas que trabajan a la semana los asalariados del sector privado](https://comovaespana.es/indicador/horas-habituales-semana-sector-privado/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Horas trabajadas de verdad en la semana](https://comovaespana.es/indicador/horas-efectivas-semana/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Asalariados que hacen horas extra](https://comovaespana.es/indicador/asalariados-horas-extra/) | INE, Encuesta de Población Activa | quarterly | 2005-Q1 | Spain |
| [Asalariados que hacen horas extra sin cobrarlas](https://comovaespana.es/indicador/asalariados-horas-extra-no-pagadas/) | INE, Encuesta de Población Activa | quarterly | 2005-Q1 | Spain |
| [Horas extra que se hacen a la semana](https://comovaespana.es/indicador/horas-extra-semana/) | INE, Encuesta de Población Activa | quarterly | 2005-Q1 | Spain |
| [Horas extra sin pagar que se hacen a la semana](https://comovaespana.es/indicador/horas-extra-no-pagadas-semana/) | INE, Encuesta de Población Activa | quarterly | 2005-Q1 | Spain |
| [Ocupados a tiempo parcial porque estudian](https://comovaespana.es/indicador/parcial-estudios/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Ocupados a tiempo parcial para cuidar a hijos o mayores](https://comovaespana.es/indicador/parcial-cuidados/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Ocupados a tiempo parcial por otras obligaciones familiares](https://comovaespana.es/indicador/parcial-obligaciones-familiares/) | INE, Encuesta de Población Activa | quarterly | 2005-Q1 | Spain |
| [Ocupados a tiempo parcial por enfermedad o discapacidad](https://comovaespana.es/indicador/parcial-enfermedad/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Ocupados a tiempo parcial porque no quieren jornada completa](https://comovaespana.es/indicador/parcial-no-quiere-completa/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Ocupados que no trabajaron en la semana por estar de vacaciones o con días de permiso](https://comovaespana.es/indicador/ocupados-ausentes-vacaciones/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Ocupados que no trabajaron en la semana por estar de permiso por nacimiento de un hijo](https://comovaespana.es/indicador/ocupados-ausentes-permiso-nacimiento/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Ocupados que no trabajaron en la semana por estar de baja por enfermedad, accidente o incapacidad temporal](https://comovaespana.es/indicador/ocupados-ausentes-baja-enfermedad/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Empleo temporal](https://comovaespana.es/indicador/temporalidad/) | Eurostat | annual | 2009 | EU average, EU countries |
| [Jóvenes que ni estudian ni trabajan](https://comovaespana.es/indicador/ninis/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Ocupados que trabajan 49 horas o más a la semana](https://comovaespana.es/indicador/jornadas-largas-pct/) | INE, Indicadores de Calidad de Vida (Encuesta de Condiciones de Vida) | annual | 2006 | region |
| [Expedientes abonados por FOGASA](https://comovaespana.es/indicador/fogasa-expedientes/) | FOGASA, prestaciones abonadas por provincia | monthly | 2025-01 | region, province |
| [Trabajadores con pagos de FOGASA](https://comovaespana.es/indicador/fogasa-trabajadores/) | FOGASA, prestaciones abonadas por provincia | monthly | 2025-01 | region, province |
| [Salarios abonados por FOGASA](https://comovaespana.es/indicador/fogasa-salarios/) | FOGASA, prestaciones abonadas por provincia | monthly | 2025-01 | region, province |
| [Indemnizaciones abonadas por FOGASA](https://comovaespana.es/indicador/fogasa-indemnizaciones/) | FOGASA, prestaciones abonadas por provincia | monthly | 2025-01 | region, province |
| [Importe total abonado por FOGASA](https://comovaespana.es/indicador/fogasa-importe/) | FOGASA, prestaciones abonadas por provincia | monthly | 2025-01 | region, province |
| [Tasa de paro de los hombres](https://comovaespana.es/indicador/tasa-paro-hombres/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Tasa de paro de las mujeres](https://comovaespana.es/indicador/tasa-paro-mujeres/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Tasa de paro de 25 a 54 años](https://comovaespana.es/indicador/tasa-paro-25-54/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de paro de los mayores de 55](https://comovaespana.es/indicador/tasa-paro-mayores-55/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Ocupados que querrían trabajar más horas](https://comovaespana.es/indicador/subempleo/) | INE, Encuesta de Población Activa | quarterly | 2005-Q1 | Spain |
| [Tasa de actividad](https://comovaespana.es/indicador/tasa-actividad/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Población activa](https://comovaespana.es/indicador/activos/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Parados (EPA)](https://comovaespana.es/indicador/parados-epa/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Población inactiva](https://comovaespana.es/indicador/inactivos/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Tasa de salarización](https://comovaespana.es/indicador/tasa-salarizacion/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de salarización: hombres](https://comovaespana.es/indicador/tasa-salarizacion-hombres/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de salarización: mujeres](https://comovaespana.es/indicador/tasa-salarizacion-mujeres/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de salarización en la agricultura, la ganadería y la pesca](https://comovaespana.es/indicador/tasa-salarizacion-agricultura/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en las industrias extractivas](https://comovaespana.es/indicador/tasa-salarizacion-industrias-extractivas/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en la industria manufacturera](https://comovaespana.es/indicador/tasa-salarizacion-industria-manufacturera/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en el suministro de energía](https://comovaespana.es/indicador/tasa-salarizacion-energia/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en agua, saneamiento y residuos](https://comovaespana.es/indicador/tasa-salarizacion-agua-residuos/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en la construcción](https://comovaespana.es/indicador/tasa-salarizacion-construccion/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en el comercio](https://comovaespana.es/indicador/tasa-salarizacion-comercio/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en el transporte y el almacenamiento](https://comovaespana.es/indicador/tasa-salarizacion-transporte/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en la hostelería](https://comovaespana.es/indicador/tasa-salarizacion-hosteleria/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en información y comunicaciones](https://comovaespana.es/indicador/tasa-salarizacion-informacion-comunicaciones/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en la banca y los seguros](https://comovaespana.es/indicador/tasa-salarizacion-financieras/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en las actividades inmobiliarias](https://comovaespana.es/indicador/tasa-salarizacion-inmobiliarias/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/tasa-salarizacion-profesionales/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/tasa-salarizacion-administrativas/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en la educación](https://comovaespana.es/indicador/tasa-salarizacion-educacion/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en la sanidad y los servicios sociales](https://comovaespana.es/indicador/tasa-salarizacion-sanidad-servicios-sociales/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en actividades artísticas, recreativas y deportivas](https://comovaespana.es/indicador/tasa-salarizacion-actividades-artisticas/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Tasa de salarización en otros servicios](https://comovaespana.es/indicador/tasa-salarizacion-otros-servicios/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Inactivos que estudian](https://comovaespana.es/indicador/inactivos-estudiantes/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Inactivos jubilados o prejubilados](https://comovaespana.es/indicador/inactivos-jubilados/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Inactivos que se dedican a las labores del hogar](https://comovaespana.es/indicador/inactivos-labores-hogar/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Inactivos con incapacidad permanente](https://comovaespana.es/indicador/inactivos-incapacitados/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Inactivos que cobran una pensión que no es de jubilación](https://comovaespana.es/indicador/inactivos-otra-pension/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Inactivos por otros motivos](https://comovaespana.es/indicador/inactivos-otros/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Ocupados a tiempo parcial](https://comovaespana.es/indicador/tiempo-parcial-pct/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Trabajan a tiempo parcial porque no encuentran jornada completa](https://comovaespana.es/indicador/parcial-involuntario-pct/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de paro de los extranjeros](https://comovaespana.es/indicador/tasa-paro-extranjeros/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de paro de los españoles](https://comovaespana.es/indicador/tasa-paro-espanoles/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de actividad de los españoles](https://comovaespana.es/indicador/tasa-actividad-espanoles/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de actividad de los extranjeros](https://comovaespana.es/indicador/tasa-actividad-extranjeros/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de actividad de los extranjeros de la UE](https://comovaespana.es/indicador/tasa-actividad-extranjeros-ue/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de actividad de los extranjeros de fuera de la UE](https://comovaespana.es/indicador/tasa-actividad-extranjeros-no-ue/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de empleo de los españoles](https://comovaespana.es/indicador/tasa-empleo-espanoles/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de empleo de los extranjeros](https://comovaespana.es/indicador/tasa-empleo-extranjeros/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de empleo de los extranjeros de la UE](https://comovaespana.es/indicador/tasa-empleo-extranjeros-ue/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de empleo de los extranjeros de fuera de la UE](https://comovaespana.es/indicador/tasa-empleo-extranjeros-no-ue/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de paro de los extranjeros de la UE](https://comovaespana.es/indicador/tasa-paro-extranjeros-ue/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de paro de los extranjeros de fuera de la UE](https://comovaespana.es/indicador/tasa-paro-extranjeros-no-ue/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Coste laboral por trabajador al mes](https://comovaespana.es/indicador/coste-laboral-trabajador/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2000-Q1 | region |
| [Horas trabajadas al mes por trabajador](https://comovaespana.es/indicador/horas-efectivas-mes/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | region |
| [Puestos de trabajo vacantes](https://comovaespana.es/indicador/vacantes/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | region |
| [Coste laboral por trabajador en la industria](https://comovaespana.es/indicador/coste-laboral-trabajador-industria/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | region |
| [Coste laboral por trabajador en la construcción](https://comovaespana.es/indicador/coste-laboral-trabajador-construccion/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | region |
| [Coste laboral por trabajador en los servicios](https://comovaespana.es/indicador/coste-laboral-trabajador-servicios/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | region |
| [Coste laboral por trabajador en las industrias extractivas](https://comovaespana.es/indicador/coste-laboral-trabajador-industrias-extractivas/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en la industria manufacturera](https://comovaespana.es/indicador/coste-laboral-trabajador-industria-manufacturera/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en el suministro de energía](https://comovaespana.es/indicador/coste-laboral-trabajador-energia/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en agua, saneamiento y residuos](https://comovaespana.es/indicador/coste-laboral-trabajador-agua-residuos/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en el comercio](https://comovaespana.es/indicador/coste-laboral-trabajador-comercio/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en el transporte y el almacenamiento](https://comovaespana.es/indicador/coste-laboral-trabajador-transporte/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en la hostelería](https://comovaespana.es/indicador/coste-laboral-trabajador-hosteleria/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en información y comunicaciones](https://comovaespana.es/indicador/coste-laboral-trabajador-informacion-comunicaciones/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en la banca y los seguros](https://comovaespana.es/indicador/coste-laboral-trabajador-financieras/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en las actividades inmobiliarias](https://comovaespana.es/indicador/coste-laboral-trabajador-inmobiliarias/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/coste-laboral-trabajador-profesionales/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/coste-laboral-trabajador-administrativas/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en la Administración pública y defensa](https://comovaespana.es/indicador/coste-laboral-trabajador-administracion-publica/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en la educación](https://comovaespana.es/indicador/coste-laboral-trabajador-educacion/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en la sanidad y los servicios sociales](https://comovaespana.es/indicador/coste-laboral-trabajador-sanidad-servicios-sociales/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en actividades artísticas, recreativas y deportivas](https://comovaespana.es/indicador/coste-laboral-trabajador-actividades-artisticas/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por trabajador en otros servicios](https://comovaespana.es/indicador/coste-laboral-trabajador-otros-servicios/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Puestos vacantes en la industria](https://comovaespana.es/indicador/vacantes-industria/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en la construcción](https://comovaespana.es/indicador/vacantes-construccion/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en los servicios](https://comovaespana.es/indicador/vacantes-servicios/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en la industria manufacturera](https://comovaespana.es/indicador/vacantes-industria-manufacturera/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en agua, saneamiento y residuos](https://comovaespana.es/indicador/vacantes-agua-residuos/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en el comercio](https://comovaespana.es/indicador/vacantes-comercio/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en el transporte y el almacenamiento](https://comovaespana.es/indicador/vacantes-transporte/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en la hostelería](https://comovaespana.es/indicador/vacantes-hosteleria/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en información y comunicaciones](https://comovaespana.es/indicador/vacantes-informacion-comunicaciones/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en la banca y los seguros](https://comovaespana.es/indicador/vacantes-financieras/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/vacantes-profesionales/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/vacantes-administrativas/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en la Administración pública y defensa](https://comovaespana.es/indicador/vacantes-administracion-publica/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en la educación](https://comovaespana.es/indicador/vacantes-educacion/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en la sanidad y los servicios sociales](https://comovaespana.es/indicador/vacantes-sanidad-servicios-sociales/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en actividades artísticas, recreativas y deportivas](https://comovaespana.es/indicador/vacantes-actividades-artisticas/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Puestos vacantes en otros servicios](https://comovaespana.es/indicador/vacantes-otros-servicios/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2013-Q3 | Spain |
| [Coste laboral por hora trabajada en la industria](https://comovaespana.es/indicador/coste-laboral-hora-industria/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2000-Q1 | region |
| [Coste laboral por hora trabajada en la construcción](https://comovaespana.es/indicador/coste-laboral-hora-construccion/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2000-Q1 | region |
| [Coste laboral por hora trabajada en los servicios](https://comovaespana.es/indicador/coste-laboral-hora-servicios/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2000-Q1 | region |
| [Coste laboral por hora trabajada en las industrias extractivas](https://comovaespana.es/indicador/coste-laboral-hora-industrias-extractivas/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en la industria manufacturera](https://comovaespana.es/indicador/coste-laboral-hora-industria-manufacturera/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en el suministro de energía](https://comovaespana.es/indicador/coste-laboral-hora-energia/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en agua, saneamiento y residuos](https://comovaespana.es/indicador/coste-laboral-hora-agua-residuos/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en el comercio](https://comovaespana.es/indicador/coste-laboral-hora-comercio/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en el transporte y el almacenamiento](https://comovaespana.es/indicador/coste-laboral-hora-transporte/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en la hostelería](https://comovaespana.es/indicador/coste-laboral-hora-hosteleria/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en información y comunicaciones](https://comovaespana.es/indicador/coste-laboral-hora-informacion-comunicaciones/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en la banca y los seguros](https://comovaespana.es/indicador/coste-laboral-hora-financieras/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en las actividades inmobiliarias](https://comovaespana.es/indicador/coste-laboral-hora-inmobiliarias/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/coste-laboral-hora-profesionales/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/coste-laboral-hora-administrativas/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en la Administración pública y defensa](https://comovaespana.es/indicador/coste-laboral-hora-administracion-publica/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en la educación](https://comovaespana.es/indicador/coste-laboral-hora-educacion/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en la sanidad y los servicios sociales](https://comovaespana.es/indicador/coste-laboral-hora-sanidad-servicios-sociales/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en actividades artísticas, recreativas y deportivas](https://comovaespana.es/indicador/coste-laboral-hora-actividades-artisticas/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada en otros servicios](https://comovaespana.es/indicador/coste-laboral-hora-otros-servicios/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en la industria](https://comovaespana.es/indicador/horas-efectivas-mes-industria/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | region |
| [Horas trabajadas al mes por trabajador en la construcción](https://comovaespana.es/indicador/horas-efectivas-mes-construccion/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | region |
| [Horas trabajadas al mes por trabajador en los servicios](https://comovaespana.es/indicador/horas-efectivas-mes-servicios/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | region |
| [Horas trabajadas al mes por trabajador en las industrias extractivas](https://comovaespana.es/indicador/horas-efectivas-mes-industrias-extractivas/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en la industria manufacturera](https://comovaespana.es/indicador/horas-efectivas-mes-industria-manufacturera/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en el suministro de energía](https://comovaespana.es/indicador/horas-efectivas-mes-energia/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en agua, saneamiento y residuos](https://comovaespana.es/indicador/horas-efectivas-mes-agua-residuos/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en el comercio](https://comovaespana.es/indicador/horas-efectivas-mes-comercio/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en el transporte y el almacenamiento](https://comovaespana.es/indicador/horas-efectivas-mes-transporte/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en la hostelería](https://comovaespana.es/indicador/horas-efectivas-mes-hosteleria/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en información y comunicaciones](https://comovaespana.es/indicador/horas-efectivas-mes-informacion-comunicaciones/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en la banca y los seguros](https://comovaespana.es/indicador/horas-efectivas-mes-financieras/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en las actividades inmobiliarias](https://comovaespana.es/indicador/horas-efectivas-mes-inmobiliarias/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/horas-efectivas-mes-profesionales/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/horas-efectivas-mes-administrativas/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en la Administración pública y defensa](https://comovaespana.es/indicador/horas-efectivas-mes-administracion-publica/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en la educación](https://comovaespana.es/indicador/horas-efectivas-mes-educacion/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en la sanidad y los servicios sociales](https://comovaespana.es/indicador/horas-efectivas-mes-sanidad-servicios-sociales/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en actividades artísticas, recreativas y deportivas](https://comovaespana.es/indicador/horas-efectivas-mes-actividades-artisticas/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Horas trabajadas al mes por trabajador en otros servicios](https://comovaespana.es/indicador/horas-efectivas-mes-otros-servicios/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste laboral por hora trabajada](https://comovaespana.es/indicador/coste-laboral-hora-euros/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | region |
| [Coste salarial por trabajador a jornada completa](https://comovaespana.es/indicador/coste-salarial-jornada-completa/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste salarial por trabajador a tiempo parcial](https://comovaespana.es/indicador/coste-salarial-jornada-parcial/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Cotizaciones sociales de la empresa por trabajador](https://comovaespana.es/indicador/cotizaciones-empresa-trabajador/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste de los despidos por trabajador](https://comovaespana.es/indicador/coste-despido-trabajador/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Indemnización media por trabajador despedido](https://comovaespana.es/indicador/indemnizacion-trabajador-despedido/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Coste de una hora extra](https://comovaespana.es/indicador/coste-hora-extra/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Pago de la empresa por cada día de baja](https://comovaespana.es/indicador/pago-empresa-dia-baja/) | INE, Encuesta Trimestral de Coste Laboral | quarterly | 2008-Q1 | Spain |
| [Ocupados que teletrabajan la mayoría de los días](https://comovaespana.es/indicador/teletrabajo-habitual-pct/) | INE, Encuesta de Población Activa (media anual) | annual | 2006 | region |
| [Ocupados que teletrabajan alguna vez](https://comovaespana.es/indicador/teletrabajo-pct/) | INE, Encuesta de Población Activa (media anual) | annual | 2006 | region |
| [Hogares con todos sus activos en paro](https://comovaespana.es/indicador/hogares-todos-parados/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Ocupados que trabajan algún sábado](https://comovaespana.es/indicador/trabajo-sabados-pct/) | INE, Encuesta de Población Activa (media anual) | annual | 2006 | region |
| [Ocupados que trabajan algún domingo](https://comovaespana.es/indicador/trabajo-domingos-pct/) | INE, Encuesta de Población Activa (media anual) | annual | 2006 | region |
| [Ocupados que trabajan al final de la tarde](https://comovaespana.es/indicador/trabajo-tarde-pct/) | INE, Encuesta de Población Activa (media anual) | annual | 2006 | region |
| [Ocupados que trabajan de noche](https://comovaespana.es/indicador/trabajo-noche-pct/) | INE, Encuesta de Población Activa (media anual) | annual | 2006 | region |
| [Asalariados que trabajan a turnos](https://comovaespana.es/indicador/asalariados-turnos-pct/) | INE, Encuesta de Población Activa (media anual) | annual | 2006 | region |
| [Hogares con todos sus activos trabajando](https://comovaespana.es/indicador/hogares-todos-ocupados/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Hogares con al menos la mitad de sus activos en paro](https://comovaespana.es/indicador/hogares-mitad-parados/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de paro con estudios superiores](https://comovaespana.es/indicador/paro-estudios-superiores/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de paro con estudios hasta la ESO](https://comovaespana.es/indicador/paro-estudios-basicos/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de paro sin haber terminado la primaria](https://comovaespana.es/indicador/paro-estudios-sin-primaria/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de empleo (20 a 64 años) sin haber terminado la primaria](https://comovaespana.es/indicador/empleo-estudios-sin-primaria/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de paro de larga duración sin haber terminado la primaria](https://comovaespana.es/indicador/paro-larga-duracion-estudios-sin-primaria/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de empleo (20 a 64 años) con estudios hasta la ESO](https://comovaespana.es/indicador/empleo-estudios-basicos/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de paro de larga duración con estudios hasta la ESO](https://comovaespana.es/indicador/paro-larga-duracion-estudios-basicos/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de paro con bachillerato o FP de grado medio](https://comovaespana.es/indicador/paro-estudios-secundaria-superior/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de empleo (20 a 64 años) con bachillerato o FP de grado medio](https://comovaespana.es/indicador/empleo-estudios-secundaria-superior/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de paro de larga duración con bachillerato o FP de grado medio](https://comovaespana.es/indicador/paro-larga-duracion-estudios-secundaria-superior/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de empleo (20 a 64 años) con estudios superiores](https://comovaespana.es/indicador/empleo-estudios-superiores/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de paro de larga duración con estudios superiores](https://comovaespana.es/indicador/paro-larga-duracion-estudios-superiores/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de paro de larga duración de 16 a 24 años](https://comovaespana.es/indicador/paro-larga-duracion-16-24/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de paro de larga duración de 25 a 54 años](https://comovaespana.es/indicador/paro-larga-duracion-25-54/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de paro de larga duración de 55 a 74 años](https://comovaespana.es/indicador/paro-larga-duracion-55-74/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de empleo de 20 a 24 años](https://comovaespana.es/indicador/tasa-empleo-20-24/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de empleo de 25 a 29 años](https://comovaespana.es/indicador/tasa-empleo-25-29/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de empleo de 30 a 34 años](https://comovaespana.es/indicador/tasa-empleo-30-34/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de empleo de 35 a 39 años](https://comovaespana.es/indicador/tasa-empleo-35-39/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de empleo de 40 a 44 años](https://comovaespana.es/indicador/tasa-empleo-40-44/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de empleo de 45 a 49 años](https://comovaespana.es/indicador/tasa-empleo-45-49/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de empleo de 50 a 54 años](https://comovaespana.es/indicador/tasa-empleo-50-54/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Tasa de empleo de 55 a 64 años](https://comovaespana.es/indicador/tasa-empleo-55-64/) | INE, Encuesta de Población Activa | quarterly | 2021-Q1 | Spain |
| [Personas con empleo](https://comovaespana.es/indicador/ocupados/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Parados de larga duración](https://comovaespana.es/indicador/parados-larga-duracion/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Parados por fin de contrato](https://comovaespana.es/indicador/parados-causa-fin-contrato/) | INE, Encuesta de Población Activa | quarterly | 2020-Q2 | region |
| [Parados por despido](https://comovaespana.es/indicador/parados-causa-despido/) | INE, Encuesta de Población Activa | quarterly | 2020-Q2 | region |
| [Parados que dejaron el empleo por enfermedad](https://comovaespana.es/indicador/parados-causa-enfermedad/) | INE, Encuesta de Población Activa | quarterly | 2020-Q2 | region |
| [Parados que dejaron el empleo para cuidar a otros](https://comovaespana.es/indicador/parados-causa-cuidados/) | INE, Encuesta de Población Activa | quarterly | 2020-Q2 | Spain |
| [Parados que dejaron el empleo por obligaciones familiares](https://comovaespana.es/indicador/parados-causa-obligaciones-familiares/) | INE, Encuesta de Población Activa | quarterly | 2020-Q2 | region |
| [Parados que dejaron el empleo para estudiar](https://comovaespana.es/indicador/parados-causa-estudios/) | INE, Encuesta de Población Activa | quarterly | 2020-Q2 | region |
| [Parados que dejaron el empleo por otras razones](https://comovaespana.es/indicador/parados-causa-otras-razones/) | INE, Encuesta de Población Activa | quarterly | 2020-Q2 | region |
| [Parados que llevan tres años o más sin trabajar](https://comovaespana.es/indicador/parados-causa-hace-3-anos/) | INE, Encuesta de Población Activa | quarterly | 2020-Q2 | region |
| [Subempleados en la agricultura](https://comovaespana.es/indicador/subempleados-agricultura/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Subempleados en la industria](https://comovaespana.es/indicador/subempleados-industria/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Subempleados en la construcción](https://comovaespana.es/indicador/subempleados-construccion/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Subempleados en los servicios](https://comovaespana.es/indicador/subempleados-servicios/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Asalariados subempleados](https://comovaespana.es/indicador/subempleados-asalariados/) | INE, Encuesta de Población Activa | quarterly | 2005-Q1 | Spain |
| [Trabajadores por cuenta propia subempleados](https://comovaespana.es/indicador/subempleados-cuenta-propia/) | INE, Encuesta de Población Activa | quarterly | 2005-Q1 | Spain |
| [Ocupados en la agricultura](https://comovaespana.es/indicador/ocupados-agricultura/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | region, province |
| [Ocupados en la industria](https://comovaespana.es/indicador/ocupados-industria/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | region, province |
| [Ocupados en la construcción](https://comovaespana.es/indicador/ocupados-construccion/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | region, province |
| [Ocupados en los servicios](https://comovaespana.es/indicador/ocupados-servicios/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | region, province |
| [Ocupados en las industrias extractivas](https://comovaespana.es/indicador/ocupados-epa-industrias-extractivas/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Ocupados en la industria manufacturera](https://comovaespana.es/indicador/ocupados-epa-industria-manufacturera/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | region |
| [Ocupados en el suministro de energía](https://comovaespana.es/indicador/ocupados-epa-energia/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Ocupados en agua, saneamiento y residuos](https://comovaespana.es/indicador/ocupados-epa-agua-residuos/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Ocupados en el comercio](https://comovaespana.es/indicador/ocupados-epa-comercio/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Ocupados en el transporte y el almacenamiento](https://comovaespana.es/indicador/ocupados-epa-transporte/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Ocupados en la hostelería](https://comovaespana.es/indicador/ocupados-epa-hosteleria/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Ocupados en información y comunicaciones](https://comovaespana.es/indicador/ocupados-epa-informacion-comunicaciones/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | region |
| [Ocupados en la banca y los seguros](https://comovaespana.es/indicador/ocupados-epa-financieras/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | region |
| [Ocupados en las actividades inmobiliarias](https://comovaespana.es/indicador/ocupados-epa-inmobiliarias/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | region |
| [Ocupados en actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/ocupados-epa-profesionales/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Ocupados en actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/ocupados-epa-administrativas/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Ocupados en la Administración pública y defensa](https://comovaespana.es/indicador/ocupados-epa-administracion-publica/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Ocupados en la educación](https://comovaespana.es/indicador/ocupados-epa-educacion/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Ocupados en la sanidad y los servicios sociales](https://comovaespana.es/indicador/ocupados-epa-sanidad-servicios-sociales/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Ocupados en actividades artísticas, recreativas y deportivas](https://comovaespana.es/indicador/ocupados-epa-actividades-artisticas/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Ocupados en otros servicios](https://comovaespana.es/indicador/ocupados-epa-otros-servicios/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Ocupados en los hogares como empleadores (servicio doméstico)](https://comovaespana.es/indicador/ocupados-epa-hogares/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | Spain |
| [Ocupados: directores y gerentes](https://comovaespana.es/indicador/ocupados-ocupacion-directores/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | region |
| [Ocupados: técnicos y profesionales científicos e intelectuales](https://comovaespana.es/indicador/ocupados-ocupacion-profesionales-cientificos/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | region |
| [Ocupados: técnicos y profesionales de apoyo](https://comovaespana.es/indicador/ocupados-ocupacion-tecnicos-apoyo/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | region |
| [Ocupados: empleados de oficina, contables y administrativos](https://comovaespana.es/indicador/ocupados-ocupacion-empleados-oficina/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | region |
| [Ocupados: trabajadores de restauración, servicios personales, seguridad y comercio](https://comovaespana.es/indicador/ocupados-ocupacion-servicios-vendedores/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | region |
| [Ocupados: trabajadores cualificados del campo, la ganadería y la pesca](https://comovaespana.es/indicador/ocupados-ocupacion-agricolas-cualificados/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | region |
| [Ocupados: artesanos y trabajadores cualificados de la industria y la construcción](https://comovaespana.es/indicador/ocupados-ocupacion-artesanos-cualificados/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | region |
| [Ocupados: operadores de instalaciones y maquinaria y montadores](https://comovaespana.es/indicador/ocupados-ocupacion-operadores-maquinaria/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | region |
| [Ocupados: ocupaciones elementales (peones, limpieza, empleo doméstico)](https://comovaespana.es/indicador/ocupados-ocupacion-elementales/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | region |
| [Ocupados: ocupaciones militares](https://comovaespana.es/indicador/ocupados-ocupacion-militares/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | Spain |
| [Ocupados: profesionales de la salud (medicina, enfermería, farmacia…)](https://comovaespana.es/indicador/ocupados-ocupacion-profesionales-salud/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | Spain |
| [Ocupados: profesores de infantil, primaria, secundaria, FP y universidad](https://comovaespana.es/indicador/ocupados-ocupacion-profesores/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | Spain |
| [Ocupados: profesionales de las tecnologías de la información](https://comovaespana.es/indicador/ocupados-ocupacion-profesionales-tic/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | Spain |
| [Ocupados: técnicos de las tecnologías de la información y las comunicaciones](https://comovaespana.es/indicador/ocupados-ocupacion-tecnicos-tic/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | Spain |
| [Ocupados: trabajadores de los cuidados a las personas (auxiliares sanitarios, cuidadores)](https://comovaespana.es/indicador/ocupados-ocupacion-cuidados-personas/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | Spain |
| [Ocupados: conductores de vehículos (camión, autobús, taxi, reparto)](https://comovaespana.es/indicador/ocupados-ocupacion-conductores/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | Spain |
| [Ocupados: empleados domésticos](https://comovaespana.es/indicador/ocupados-ocupacion-empleados-domesticos/) | INE, Encuesta de Población Activa | quarterly | 2011-Q1 | Spain |
| [Ocupados por cuenta propia](https://comovaespana.es/indicador/ocupados-cuenta-propia/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Empleadores](https://comovaespana.es/indicador/ocupados-empleadores/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Autónomos sin asalariados](https://comovaespana.es/indicador/ocupados-autonomos-sin-asalariados/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Miembros de cooperativas](https://comovaespana.es/indicador/ocupados-cooperativistas/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Ayudas familiares](https://comovaespana.es/indicador/ocupados-ayuda-familiar/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Asalariados (EPA)](https://comovaespana.es/indicador/ocupados-asalariados/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Asalariados del sector privado](https://comovaespana.es/indicador/ocupados-asalariados-privado/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Ocupados de 16 a 24 años de edad](https://comovaespana.es/indicador/ocupados-16-24/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Parados de 16 a 24 años de edad](https://comovaespana.es/indicador/parados-16-24/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Ocupados de 25 a 34 años de edad](https://comovaespana.es/indicador/ocupados-25-34/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Parados de 25 a 34 años de edad](https://comovaespana.es/indicador/parados-25-34/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Ocupados de 35 a 44 años de edad](https://comovaespana.es/indicador/ocupados-35-44/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Parados de 35 a 44 años de edad](https://comovaespana.es/indicador/parados-35-44/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Ocupados de 45 a 54 años de edad](https://comovaespana.es/indicador/ocupados-45-54/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Parados de 45 a 54 años de edad](https://comovaespana.es/indicador/parados-45-54/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Ocupados de 55 a 64 años de edad](https://comovaespana.es/indicador/ocupados-55-64/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Parados de 55 a 64 años de edad](https://comovaespana.es/indicador/parados-55-64/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Ocupados de 65 años o más de edad](https://comovaespana.es/indicador/ocupados-65-mas/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Ocupados de nacionalidad española](https://comovaespana.es/indicador/ocupados-espanoles/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Ocupados de nacionalidad extranjera](https://comovaespana.es/indicador/ocupados-extranjeros/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Ocupados con nacionalidad de otro país de la UE](https://comovaespana.es/indicador/ocupados-extranjeros-ue/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Ocupados con nacionalidad de un país de fuera de la UE](https://comovaespana.es/indicador/ocupados-extranjeros-no-ue/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Número de ocupados con estudios primarios o menos](https://comovaespana.es/indicador/ocupados-formacion-hasta-primaria/) | INE, Encuesta de Población Activa | quarterly | 2014-Q1 | region |
| [Número de parados con estudios primarios o menos](https://comovaespana.es/indicador/parados-formacion-hasta-primaria/) | INE, Encuesta de Población Activa | quarterly | 2014-Q1 | Spain |
| [Número de ocupados con la ESO o similar](https://comovaespana.es/indicador/ocupados-formacion-secundaria-primera/) | INE, Encuesta de Población Activa | quarterly | 2014-Q1 | region |
| [Número de parados con la ESO o similar](https://comovaespana.es/indicador/parados-formacion-secundaria-primera/) | INE, Encuesta de Población Activa | quarterly | 2014-Q1 | region |
| [Número de ocupados con bachillerato](https://comovaespana.es/indicador/ocupados-formacion-bachillerato/) | INE, Encuesta de Población Activa | quarterly | 2014-Q1 | region |
| [Número de parados con bachillerato](https://comovaespana.es/indicador/parados-formacion-bachillerato/) | INE, Encuesta de Población Activa | quarterly | 2014-Q1 | region |
| [Número de ocupados con FP de grado medio](https://comovaespana.es/indicador/ocupados-formacion-fp/) | INE, Encuesta de Población Activa | quarterly | 2014-Q1 | region |
| [Número de parados con FP de grado medio](https://comovaespana.es/indicador/parados-formacion-fp/) | INE, Encuesta de Población Activa | quarterly | 2014-Q1 | region |
| [Número de ocupados con estudios superiores](https://comovaespana.es/indicador/ocupados-formacion-superior/) | INE, Encuesta de Población Activa | quarterly | 2014-Q1 | region |
| [Número de parados con estudios superiores](https://comovaespana.es/indicador/parados-formacion-superior/) | INE, Encuesta de Población Activa | quarterly | 2014-Q1 | region |
| [Asalariados de la Administración central](https://comovaespana.es/indicador/asalariados-publico-central/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Asalariados de las comunidades autónomas](https://comovaespana.es/indicador/asalariados-publico-autonomica/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Asalariados de los ayuntamientos y demás administración local](https://comovaespana.es/indicador/asalariados-publico-local/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Asalariados de las empresas e instituciones públicas](https://comovaespana.es/indicador/asalariados-publico-empresas-publicas/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de paro de 16 a 19 años](https://comovaespana.es/indicador/tasa-paro-16-19/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de paro de 20 a 24 años](https://comovaespana.es/indicador/tasa-paro-20-24/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de paro de 25 a 29 años](https://comovaespana.es/indicador/tasa-paro-25-29/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de paro de 30 a 34 años](https://comovaespana.es/indicador/tasa-paro-30-34/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de paro de 35 a 39 años](https://comovaespana.es/indicador/tasa-paro-35-39/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de paro de 40 a 44 años](https://comovaespana.es/indicador/tasa-paro-40-44/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de paro de 45 a 49 años](https://comovaespana.es/indicador/tasa-paro-45-49/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de paro de 50 a 54 años](https://comovaespana.es/indicador/tasa-paro-50-54/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de paro de 55 a 59 años](https://comovaespana.es/indicador/tasa-paro-55-59/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de paro de 60 a 64 años](https://comovaespana.es/indicador/tasa-paro-60-64/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de paro de 65 a 69 años](https://comovaespana.es/indicador/tasa-paro-65-69/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de actividad de los hombres](https://comovaespana.es/indicador/tasa-actividad-hombres/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Tasa de actividad de las mujeres](https://comovaespana.es/indicador/tasa-actividad-mujeres/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Tasa de actividad de 16 a 19 años](https://comovaespana.es/indicador/tasa-actividad-16-19/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de actividad de 20 a 24 años](https://comovaespana.es/indicador/tasa-actividad-20-24/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de actividad de 25 a 29 años](https://comovaespana.es/indicador/tasa-actividad-25-29/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de actividad de 30 a 34 años](https://comovaespana.es/indicador/tasa-actividad-30-34/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de actividad de 35 a 39 años](https://comovaespana.es/indicador/tasa-actividad-35-39/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de actividad de 40 a 44 años](https://comovaespana.es/indicador/tasa-actividad-40-44/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de actividad de 45 a 49 años](https://comovaespana.es/indicador/tasa-actividad-45-49/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de actividad de 50 a 54 años](https://comovaespana.es/indicador/tasa-actividad-50-54/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de actividad de 55 a 59 años](https://comovaespana.es/indicador/tasa-actividad-55-59/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de actividad de 60 a 64 años](https://comovaespana.es/indicador/tasa-actividad-60-64/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de actividad de 65 a 69 años](https://comovaespana.es/indicador/tasa-actividad-65-69/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de empleo (EPA)](https://comovaespana.es/indicador/tasa-empleo-epa/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Tasa de empleo de los hombres](https://comovaespana.es/indicador/tasa-empleo-hombres/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Tasa de empleo de las mujeres](https://comovaespana.es/indicador/tasa-empleo-mujeres/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region, province |
| [Tasa de empleo de los menores de 25 años](https://comovaespana.es/indicador/tasa-empleo-menores-25/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de empleo de 25 a 54 años](https://comovaespana.es/indicador/tasa-empleo-25-54/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de empleo de los mayores de 55 años](https://comovaespana.es/indicador/tasa-empleo-mayores-55/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Hombres ocupados](https://comovaespana.es/indicador/ocupados-hombres/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Mujeres ocupadas](https://comovaespana.es/indicador/ocupados-mujeres/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Hombres en paro (EPA)](https://comovaespana.es/indicador/parados-hombres/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Mujeres en paro (EPA)](https://comovaespana.es/indicador/parados-mujeres/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Parados que vienen de la agricultura](https://comovaespana.es/indicador/parados-sector-agricultura/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | region |
| [Parados que vienen de la industria](https://comovaespana.es/indicador/parados-sector-industria/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | region |
| [Parados que vienen de la construcción](https://comovaespana.es/indicador/parados-sector-construccion/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | region |
| [Parados que vienen de los servicios](https://comovaespana.es/indicador/parados-sector-servicios/) | INE, Encuesta de Población Activa | quarterly | 2008-Q1 | region |
| [Parados sin empleo en el último año](https://comovaespana.es/indicador/parados-sin-empleo-reciente/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Parados que ya han encontrado empleo](https://comovaespana.es/indicador/parados-busqueda-ya-encontrado/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Parados que llevan menos de un mes buscando](https://comovaespana.es/indicador/parados-busqueda-menos-1-mes/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Parados que llevan de 1 a 3 meses buscando](https://comovaespana.es/indicador/parados-busqueda-1-3-meses/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Parados que llevan de 3 a 6 meses buscando](https://comovaespana.es/indicador/parados-busqueda-3-6-meses/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Parados que llevan de 6 meses a 1 año buscando](https://comovaespana.es/indicador/parados-busqueda-6-12-meses/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Parados que llevan de 1 a 2 años buscando](https://comovaespana.es/indicador/parados-busqueda-1-2-anos/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Parados que llevan 2 años o más buscando](https://comovaespana.es/indicador/parados-busqueda-mas-2-anos/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Asalariados del sector público](https://comovaespana.es/indicador/empleados-publicos/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Personal de las administraciones públicas](https://comovaespana.es/indicador/personal-administraciones/) | Ministerio para la Transformación Digital y de la Función Pública, Registro Central de Personal | half-yearly | 2019-07 | region, province |
| [Personal de las administraciones por cada 1.000 habitantes](https://comovaespana.es/indicador/personal-administraciones-por-mil/) | Ministerio para la Transformación Digital y de la Función Pública, Registro Central de Personal; INE, Estadística Continua de Población | half-yearly | 2019-07 | region, province |
| [Contratos de trabajo firmados](https://comovaespana.es/indicador/contratos-firmados/) | SEPE, Estadística de contratos (el último mes, de sus datos de avance; la serie larga, vía Banco de España) | monthly | 1985-01 | Spain |
| [Contratos indefinidos firmados](https://comovaespana.es/indicador/contratos-indefinidos/) | SEPE, Estadística de contratos (el último mes, de sus datos de avance; la serie larga, vía Banco de España) | monthly | 1985-01 | Spain |
| [Contratos temporales firmados](https://comovaespana.es/indicador/contratos-temporales/) | SEPE, Estadística de contratos (el último mes, de sus datos de avance; la serie larga, vía Banco de España) | monthly | 1985-01 | Spain |
| [Contratos que son indefinidos](https://comovaespana.es/indicador/contratos-indefinidos-pct/) | SEPE, Estadística de contratos (el último mes, de sus datos de avance; la serie larga, vía Banco de España) | monthly | 1985-01 | Spain |
| [Contratos fijos discontinuos firmados](https://comovaespana.es/indicador/contratos-fijos-discontinuos/) | SEPE, Estadística de contratos (el último mes, de sus datos de avance; la serie larga, vía Banco de España) | monthly | 1999-01 | Spain |
| [Contratos a jornada completa firmados](https://comovaespana.es/indicador/contratos-jornada-completa/) | SEPE, Estadística de contratos (el último mes, de sus datos de avance; la serie larga, vía Banco de España) | monthly | 1985-01 | Spain |
| [Contratos a jornada parcial firmados](https://comovaespana.es/indicador/contratos-jornada-parcial/) | SEPE, Estadística de contratos (el último mes, de sus datos de avance; la serie larga, vía Banco de España) | monthly | 1999-01 | Spain |
| [Contratos temporales convertidos en indefinidos](https://comovaespana.es/indicador/contratos-conversiones-indefinido/) | SEPE, Estadística de contratos (el último mes, de sus datos de avance; la serie larga, vía Banco de España) | monthly | 1992-05 | Spain |
| [Contratos temporales por circunstancias de la producción](https://comovaespana.es/indicador/contratos-circunstancias-produccion/) | SEPE, Estadística de contratos (el último mes, de sus datos de avance; la serie larga, vía Banco de España) | monthly | 1984-12 | Spain |
| [Contratos temporales de sustitución](https://comovaespana.es/indicador/contratos-sustitucion/) | SEPE, Estadística de contratos (el último mes, de sus datos de avance; la serie larga, vía Banco de España) | monthly | 1984-12 | Spain |
| [Contratos formativos firmados](https://comovaespana.es/indicador/contratos-formativos/) | SEPE, Estadística de contratos (el último mes, de sus datos de avance; la serie larga, vía Banco de España) | monthly | 1981-08 | Spain |
| [Altas de demandas de empleo](https://comovaespana.es/indicador/altas-demandas-empleo/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones (el último mes, de su estadística mensual; la serie larga, vía Banco de España, Boletín Estadístico 24.16) | monthly | 2005-05 | Spain |
| [Bajas de demandas de empleo](https://comovaespana.es/indicador/bajas-demandas-empleo/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones (el último mes, de su estadística mensual; la serie larga, vía Banco de España, Boletín Estadístico 24.16) | monthly | 2005-05 | Spain |
| [Puestos de trabajo ofrecidos a los servicios públicos de empleo](https://comovaespana.es/indicador/puestos-trabajo-ofrecidos/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones (el último mes, de su estadística mensual; la serie larga, vía Banco de España, Boletín Estadístico 24.16) | monthly | 2005-05 | Spain |
| [Colocaciones registradas](https://comovaespana.es/indicador/colocaciones/) | SEPE, Estadística de demandantes de empleo, puestos de trabajo y colocaciones (el último mes, de su estadística mensual; la serie larga, vía Banco de España, Boletín Estadístico 24.16) | monthly | 2005-05 | Spain |
| [Subida del salario anual de quienes siguen trabajando](https://comovaespana.es/indicador/subida-sueldo-siguen-trabajando/) | Agencia Tributaria, Movilidad del mercado de trabajo en las fuentes tributarias | annual | 2014 | region, province |
| [Subida del salario anual de quienes siguen trabajando, de 18 a 25 años](https://comovaespana.es/indicador/subida-sueldo-siguen-trabajando-18-25/) | Agencia Tributaria, Movilidad del mercado de trabajo en las fuentes tributarias | annual | 2016 | Spain |
| [Subida del salario anual de quienes siguen trabajando, de 26 a 35 años](https://comovaespana.es/indicador/subida-sueldo-siguen-trabajando-26-35/) | Agencia Tributaria, Movilidad del mercado de trabajo en las fuentes tributarias | annual | 2016 | Spain |
| [Subida del salario anual de quienes siguen trabajando, de 36 a 45 años](https://comovaespana.es/indicador/subida-sueldo-siguen-trabajando-36-45/) | Agencia Tributaria, Movilidad del mercado de trabajo en las fuentes tributarias | annual | 2016 | Spain |
| [Subida del salario anual de quienes siguen trabajando, de 46 a 55 años](https://comovaespana.es/indicador/subida-sueldo-siguen-trabajando-46-55/) | Agencia Tributaria, Movilidad del mercado de trabajo en las fuentes tributarias | annual | 2016 | Spain |
| [Subida del salario anual de quienes siguen trabajando, de 56 a 65 años](https://comovaespana.es/indicador/subida-sueldo-siguen-trabajando-56-65/) | Agencia Tributaria, Movilidad del mercado de trabajo en las fuentes tributarias | annual | 2016 | Spain |
| [Personas que empiezan a cobrar un salario](https://comovaespana.es/indicador/nuevos-asalariados-hacienda/) | Agencia Tributaria, Movilidad del mercado de trabajo en las fuentes tributarias | annual | 2014 | region, province |
| [Asalariados que el año anterior no lo eran](https://comovaespana.es/indicador/nuevos-asalariados-hacienda-pct/) | Agencia Tributaria, Movilidad del mercado de trabajo en las fuentes tributarias | annual | 2014 | region, province |
| [Asalariados que al año siguiente ya no cobran un salario](https://comovaespana.es/indicador/dejan-ser-asalariados-pct/) | Agencia Tributaria, Movilidad del mercado de trabajo en las fuentes tributarias | annual | 2014 | region, province |
| [Asalariados que llegan de otra comunidad](https://comovaespana.es/indicador/llegan-asalariados-otra-comunidad/) | Agencia Tributaria, Movilidad del mercado de trabajo en las fuentes tributarias | annual | 2014 | region, province |
| [Asalariados que se van a otra comunidad](https://comovaespana.es/indicador/asalariados-cambian-comunidad-pct/) | Agencia Tributaria, Movilidad del mercado de trabajo en las fuentes tributarias | annual | 2014 | region, province |
| [Asalariados que se van a otra provincia](https://comovaespana.es/indicador/asalariados-cambian-provincia-pct/) | Agencia Tributaria, Movilidad del mercado de trabajo en las fuentes tributarias | annual | 2014 | region, province |
| [Personas que cobraron un salario en el año, según Hacienda](https://comovaespana.es/indicador/asalariados-hacienda/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual declarado a Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual de los hombres, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-hombres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual de las mujeres, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-mujeres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual de los asalariados de hasta 25 años de edad, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-hasta-25/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de los asalariados de 26 a 35 años de edad, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-26-35/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de los asalariados de 36 a 45 años de edad, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-36-45/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de los asalariados de 46 a 55 años de edad, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-46-55/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de los asalariados de 56 a 65 años de edad, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-56-65/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de los asalariados de más de 65 años de edad, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-mas-65/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de los asalariados españoles, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-espanoles/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de los asalariados extranjeros, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-extranjeros/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Asalariados que cobran en el año menos del salario mínimo anual](https://comovaespana.es/indicador/asalariados-menos-smi-pct/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio a año completo, según Hacienda](https://comovaespana.es/indicador/salario-anual-completo-hacienda/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2019 | region |
| [Salario medio a año completo de los hombres, según Hacienda](https://comovaespana.es/indicador/salario-anual-completo-hacienda-hombres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2019 | region |
| [Salario medio a año completo de las mujeres, según Hacienda](https://comovaespana.es/indicador/salario-anual-completo-hacienda-mujeres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2019 | region |
| [Personas que cobraron el paro en el año, según Hacienda](https://comovaespana.es/indicador/desempleados-prestacion-hacienda/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Prestación por desempleo media cobrada en el año, según Hacienda](https://comovaespana.es/indicador/prestacion-desempleo-media-hacienda/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual en la agricultura, la ganadería y la pesca, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-agricultura/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Asalariados en la agricultura, la ganadería y la pesca, según Hacienda](https://comovaespana.es/indicador/asalariados-hacienda-agricultura/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual de los hombres en la agricultura, la ganadería y la pesca, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-agricultura-hombres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de las mujeres en la agricultura, la ganadería y la pesca, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-agricultura-mujeres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual en la energía, el agua y las minas, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-energia-agua/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Asalariados en la energía, el agua y las minas, según Hacienda](https://comovaespana.es/indicador/asalariados-hacienda-energia-agua/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual de los hombres en la energía, el agua y las minas, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-energia-agua-hombres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de las mujeres en la energía, el agua y las minas, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-energia-agua-mujeres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual en la industria, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-industria/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Asalariados en la industria, según Hacienda](https://comovaespana.es/indicador/asalariados-hacienda-industria/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual de los hombres en la industria, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-industria-hombres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de las mujeres en la industria, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-industria-mujeres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual en la construcción y las inmobiliarias, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-construccion/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Asalariados en la construcción y las inmobiliarias, según Hacienda](https://comovaespana.es/indicador/asalariados-hacienda-construccion/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual de los hombres en la construcción y las inmobiliarias, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-construccion-hombres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de las mujeres en la construcción y las inmobiliarias, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-construccion-mujeres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual en el comercio, los talleres y el transporte, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-comercio-transporte/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Asalariados en el comercio, los talleres y el transporte, según Hacienda](https://comovaespana.es/indicador/asalariados-hacienda-comercio-transporte/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual de los hombres en el comercio, los talleres y el transporte, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-comercio-transporte-hombres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de las mujeres en el comercio, los talleres y el transporte, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-comercio-transporte-mujeres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual en la información y las comunicaciones, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-informacion-comunicaciones/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Asalariados en la información y las comunicaciones, según Hacienda](https://comovaespana.es/indicador/asalariados-hacienda-informacion-comunicaciones/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual de los hombres en la información y las comunicaciones, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-informacion-comunicaciones-hombres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de las mujeres en la información y las comunicaciones, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-informacion-comunicaciones-mujeres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual en los bancos y seguros, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-finanzas/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Asalariados en los bancos y seguros, según Hacienda](https://comovaespana.es/indicador/asalariados-hacienda-finanzas/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual de los hombres en los bancos y seguros, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-finanzas-hombres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de las mujeres en los bancos y seguros, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-finanzas-mujeres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual en los servicios a empresas, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-servicios-empresas/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Asalariados en los servicios a empresas, según Hacienda](https://comovaespana.es/indicador/asalariados-hacienda-servicios-empresas/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual de los hombres en los servicios a empresas, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-servicios-empresas-hombres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de las mujeres en los servicios a empresas, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-servicios-empresas-mujeres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual en la administración, la educación y la sanidad, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-servicios-sociales/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Asalariados en la administración, la educación y la sanidad, según Hacienda](https://comovaespana.es/indicador/asalariados-hacienda-servicios-sociales/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual de los hombres en la administración, la educación y la sanidad, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-servicios-sociales-hombres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de las mujeres en la administración, la educación y la sanidad, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-servicios-sociales-mujeres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual en los servicios personales y de ocio, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-servicios-personales-ocio/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Asalariados en los servicios personales y de ocio, según Hacienda](https://comovaespana.es/indicador/asalariados-hacienda-servicios-personales-ocio/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario medio anual de los hombres en los servicios personales y de ocio, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-servicios-personales-ocio-hombres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Salario medio anual de las mujeres en los servicios personales y de ocio, según Hacienda](https://comovaespana.es/indicador/salario-medio-hacienda-servicios-personales-ocio-mujeres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | Spain |
| [Asalariados que cobran en el año más de cinco veces el salario mínimo](https://comovaespana.es/indicador/asalariados-mas-5-smi-pct/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Salario por debajo del cual está el 10 % que menos cobra, según Hacienda](https://comovaespana.es/indicador/salario-completo-10-peor-pagado-hacienda/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2019 | Spain |
| [Salario mediano a año completo, según Hacienda](https://comovaespana.es/indicador/salario-mediano-completo-hacienda/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2019 | region |
| [Salario a partir del cual se está en el 10 % que más cobra, según Hacienda](https://comovaespana.es/indicador/salario-completo-10-mejor-pagado-hacienda/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2019 | Spain |
| [Salario a partir del cual se está en el 1 % que más cobra, según Hacienda](https://comovaespana.es/indicador/salario-completo-1-mejor-pagado-hacienda/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2019 | Spain |
| [Empleo según la Contabilidad Nacional, variación anual](https://comovaespana.es/indicador/empleo-contabilidad-nacional/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Empleo en la agricultura, variación anual](https://comovaespana.es/indicador/empleo-contabilidad-agricultura/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Empleo en la industria, variación anual](https://comovaespana.es/indicador/empleo-contabilidad-industria/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Empleo en la industria manufacturera, variación anual](https://comovaespana.es/indicador/empleo-contabilidad-industria-manufacturera/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Empleo en la construcción, variación anual](https://comovaespana.es/indicador/empleo-contabilidad-construccion/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Empleo en los servicios, variación anual](https://comovaespana.es/indicador/empleo-contabilidad-servicios/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Empleo en el comercio, el transporte y la hostelería, variación anual](https://comovaespana.es/indicador/empleo-contabilidad-comercio-transporte-hosteleria/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Empleo en la información y las comunicaciones, variación anual](https://comovaespana.es/indicador/empleo-contabilidad-informacion-comunicaciones/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Empleo en las finanzas y los seguros, variación anual](https://comovaespana.es/indicador/empleo-contabilidad-financieras/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Empleo en las actividades inmobiliarias, variación anual](https://comovaespana.es/indicador/empleo-contabilidad-inmobiliarias/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Empleo en las actividades profesionales y administrativas, variación anual](https://comovaespana.es/indicador/empleo-contabilidad-profesionales/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Empleo en la administración pública, la educación y la sanidad, variación anual](https://comovaespana.es/indicador/empleo-contabilidad-administracion-publica/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Empleo en el ocio, la cultura y otros servicios, variación anual](https://comovaespana.es/indicador/empleo-contabilidad-actividades-artisticas/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Horas trabajadas en toda la economía, variación anual](https://comovaespana.es/indicador/horas-contabilidad-nacional/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Horas trabajadas en la agricultura, variación anual](https://comovaespana.es/indicador/horas-contabilidad-agricultura/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Horas trabajadas en la industria, variación anual](https://comovaespana.es/indicador/horas-contabilidad-industria/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Horas trabajadas en la industria manufacturera, variación anual](https://comovaespana.es/indicador/horas-contabilidad-industria-manufacturera/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Horas trabajadas en la construcción, variación anual](https://comovaespana.es/indicador/horas-contabilidad-construccion/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Horas trabajadas en los servicios, variación anual](https://comovaespana.es/indicador/horas-contabilidad-servicios/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Horas trabajadas en el comercio, el transporte y la hostelería, variación anual](https://comovaespana.es/indicador/horas-contabilidad-comercio-transporte-hosteleria/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Horas trabajadas en la información y las comunicaciones, variación anual](https://comovaespana.es/indicador/horas-contabilidad-informacion-comunicaciones/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Horas trabajadas en las finanzas y los seguros, variación anual](https://comovaespana.es/indicador/horas-contabilidad-financieras/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Horas trabajadas en las actividades inmobiliarias, variación anual](https://comovaespana.es/indicador/horas-contabilidad-inmobiliarias/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Horas trabajadas en las actividades profesionales y administrativas, variación anual](https://comovaespana.es/indicador/horas-contabilidad-profesionales/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Horas trabajadas en la administración pública, la educación y la sanidad, variación anual](https://comovaespana.es/indicador/horas-contabilidad-administracion-publica/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Horas trabajadas en el ocio, la cultura y otros servicios, variación anual](https://comovaespana.es/indicador/horas-contabilidad-actividades-artisticas/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Asalariados en toda la economía, variación anual](https://comovaespana.es/indicador/asalariados-contabilidad-nacional/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Asalariados en la agricultura, variación anual](https://comovaespana.es/indicador/asalariados-contabilidad-agricultura/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Asalariados en la industria, variación anual](https://comovaespana.es/indicador/asalariados-contabilidad-industria/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Asalariados en la industria manufacturera, variación anual](https://comovaespana.es/indicador/asalariados-contabilidad-industria-manufacturera/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Asalariados en la construcción, variación anual](https://comovaespana.es/indicador/asalariados-contabilidad-construccion/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Asalariados en los servicios, variación anual](https://comovaespana.es/indicador/asalariados-contabilidad-servicios/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Asalariados en el comercio, el transporte y la hostelería, variación anual](https://comovaespana.es/indicador/asalariados-contabilidad-comercio-transporte-hosteleria/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Asalariados en la información y las comunicaciones, variación anual](https://comovaespana.es/indicador/asalariados-contabilidad-informacion-comunicaciones/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Asalariados en las finanzas y los seguros, variación anual](https://comovaespana.es/indicador/asalariados-contabilidad-financieras/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Asalariados en las actividades inmobiliarias, variación anual](https://comovaespana.es/indicador/asalariados-contabilidad-inmobiliarias/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Asalariados en las actividades profesionales y administrativas, variación anual](https://comovaespana.es/indicador/asalariados-contabilidad-profesionales/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Asalariados en la administración pública, la educación y la sanidad, variación anual](https://comovaespana.es/indicador/asalariados-contabilidad-administracion-publica/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Asalariados en el ocio, la cultura y otros servicios, variación anual](https://comovaespana.es/indicador/asalariados-contabilidad-actividades-artisticas/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Empleo equivalente a tiempo completo, variación anual](https://comovaespana.es/indicador/empleo-contabilidad-tiempo-completo/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Holgura del mercado de trabajo](https://comovaespana.es/indicador/holgura-laboral/) | Eurostat | quarterly | 2009-Q1 | EU average, EU countries |
| [Holgura del mercado de trabajo de las mujeres](https://comovaespana.es/indicador/holgura-laboral-mujeres/) | Eurostat | quarterly | 2009-Q1 | EU average, EU countries |
| [Holgura del mercado de trabajo de los hombres](https://comovaespana.es/indicador/holgura-laboral-hombres/) | Eurostat | quarterly | 2009-Q1 | EU average, EU countries |
| [Holgura del mercado de trabajo de los jóvenes de 15 a 29 años de edad](https://comovaespana.es/indicador/holgura-laboral-jovenes/) | Eurostat | quarterly | 2021-Q1 | EU average, EU countries |
| [Personas que querrían trabajar pero no buscan empleo](https://comovaespana.es/indicador/disponibles-no-buscan-empleo/) | Eurostat | quarterly | 2009-Q1 | EU average, EU countries |
| [Sueldo neto de una persona sola sin hijos con el sueldo medio](https://comovaespana.es/indicador/salario-neto-soltero/) | Eurostat | annual | 2000 | Spain |
| [Sueldo neto de una persona sola sin hijos con dos tercios del sueldo medio](https://comovaespana.es/indicador/salario-neto-soltero-sueldo-bajo/) | Eurostat | annual | 2000 | Spain |
| [Sueldo neto de una madre o un padre solo con dos hijos y dos tercios del sueldo medio](https://comovaespana.es/indicador/salario-neto-monoparental/) | Eurostat | annual | 2000 | Spain |
| [Sueldo neto de una pareja con dos hijos y un solo sueldo medio](https://comovaespana.es/indicador/salario-neto-pareja-un-sueldo/) | Eurostat | annual | 2000 | Spain |
| [Sueldo neto de una pareja con dos hijos y dos sueldos medios](https://comovaespana.es/indicador/salario-neto-pareja-dos-sueldos/) | Eurostat | annual | 2000 | Spain |
| [Demandas por despido](https://comovaespana.es/indicador/demandas-despido/) | Consejo General del Poder Judicial, Efecto de la crisis en los órganos judiciales | quarterly | 2007-Q1 | region, province |
| [Empleo temporal en el sector privado](https://comovaespana.es/indicador/temporalidad-sector-privado/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Empleo temporal en el sector público](https://comovaespana.es/indicador/temporalidad-sector-publico/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de temporalidad (EPA)](https://comovaespana.es/indicador/temporalidad-epa/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de temporalidad de los hombres](https://comovaespana.es/indicador/temporalidad-hombres/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de temporalidad de las mujeres](https://comovaespana.es/indicador/temporalidad-mujeres/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | region |
| [Tasa de temporalidad de 16 a 19 años](https://comovaespana.es/indicador/temporalidad-16-19/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de temporalidad de 20 a 24 años](https://comovaespana.es/indicador/temporalidad-20-24/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de temporalidad de 25 a 29 años](https://comovaespana.es/indicador/temporalidad-25-29/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de temporalidad de 30 a 39 años](https://comovaespana.es/indicador/temporalidad-30-39/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de temporalidad de 40 a 49 años](https://comovaespana.es/indicador/temporalidad-40-49/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de temporalidad de 50 a 59 años](https://comovaespana.es/indicador/temporalidad-50-59/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Tasa de temporalidad de 60 a 69 años](https://comovaespana.es/indicador/temporalidad-60-69/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Asalariados fijos discontinuos](https://comovaespana.es/indicador/asalariados-fijos-discontinuos/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Asalariados temporales eventuales](https://comovaespana.es/indicador/asalariados-temporales-eventuales/) | INE, Encuesta de Población Activa | quarterly | 2005-Q1 | Spain |
| [Asalariados temporales interinos (sustituciones)](https://comovaespana.es/indicador/asalariados-temporales-interinos/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Asalariados temporales por obra o servicio](https://comovaespana.es/indicador/asalariados-temporales-obra-servicio/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Asalariados temporales de temporada](https://comovaespana.es/indicador/asalariados-temporales-estacionales/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Asalariados con contrato de formación o prácticas](https://comovaespana.es/indicador/asalariados-temporales-formacion/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Asalariados temporales en periodo de prueba](https://comovaespana.es/indicador/asalariados-temporales-periodo-prueba/) | INE, Encuesta de Población Activa | quarterly | 2002-Q1 | Spain |
| [Duración de la vida laboral](https://comovaespana.es/indicador/vida-laboral-duracion/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Horas de trabajo a la semana](https://comovaespana.es/indicador/horas-semanales-trabajo/) | Eurostat | annual | 2008 | EU average, EU countries |
| [Titulados superiores en empleos que no piden ese nivel](https://comovaespana.es/indicador/sobrecualificacion/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Salario mediano anual](https://comovaespana.es/indicador/salario-mediano/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | region |
| [Salario del 10 % que menos gana](https://comovaespana.es/indicador/salario-percentil-10/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | region |
| [Salario a partir del cual se está en el 10 % que más gana](https://comovaespana.es/indicador/salario-percentil-90/) | INE, Encuesta Anual de Estructura Salarial | annual | 2008 | region |
| [Ocupados que dejan de trabajar y de buscar](https://comovaespana.es/indicador/ocupados-pasan-inactividad/) | INE, Estadística de Flujos de la Población Activa | quarterly | 2005-Q2 | region |
| [Inactivos que empiezan a trabajar](https://comovaespana.es/indicador/inactivos-encuentran-empleo/) | INE, Estadística de Flujos de la Población Activa | quarterly | 2005-Q2 | region |
| [Inactivos que empiezan a buscar trabajo](https://comovaespana.es/indicador/inactivos-pasan-paro/) | INE, Estadística de Flujos de la Población Activa | quarterly | 2005-Q2 | region |
| [Parados que dejan de buscar trabajo](https://comovaespana.es/indicador/parados-dejan-buscar/) | INE, Estadística de Flujos de la Población Activa | quarterly | 2005-Q2 | region |
| [Parados que encuentran trabajo en un trimestre](https://comovaespana.es/indicador/tasa-salida-paro/) | INE, Estadística de Flujos de la Población Activa | quarterly | 2005-Q2 | region |
| [Parados que encuentran trabajo en un trimestre: hombres](https://comovaespana.es/indicador/tasa-salida-paro-hombres/) | INE, Estadística de Flujos de la Población Activa | quarterly | 2005-Q2 | Spain |
| [Paradas que encuentran trabajo en un trimestre: mujeres](https://comovaespana.es/indicador/tasa-salida-paro-mujeres/) | INE, Estadística de Flujos de la Población Activa | quarterly | 2005-Q2 | Spain |
| [Ocupados que pasan al paro en un trimestre](https://comovaespana.es/indicador/tasa-perdida-empleo/) | INE, Estadística de Flujos de la Población Activa | quarterly | 2005-Q2 | region |
| [Coste laboral anual por trabajador](https://comovaespana.es/indicador/coste-laboral-anual/) | INE, Encuesta Anual de Coste Laboral | annual | 2008 | region |
| [Coste laboral anual: sueldos y salarios](https://comovaespana.es/indicador/coste-laboral-anual-sueldos/) | INE, Encuesta Anual de Coste Laboral | annual | 2008 | region |
| [Coste laboral anual: cotizaciones sociales obligatorias](https://comovaespana.es/indicador/coste-laboral-anual-cotizaciones-obligatorias/) | INE, Encuesta Anual de Coste Laboral | annual | 2008 | region |
| [Coste laboral anual: cotizaciones voluntarias (planes de pensiones y seguros)](https://comovaespana.es/indicador/coste-laboral-anual-cotizaciones-voluntarias/) | INE, Encuesta Anual de Coste Laboral | annual | 2008 | region |
| [Coste laboral anual: prestaciones sociales directas](https://comovaespana.es/indicador/coste-laboral-anual-prestaciones-sociales/) | INE, Encuesta Anual de Coste Laboral | annual | 2008 | region |
| [Coste laboral anual: indemnizaciones por despido](https://comovaespana.es/indicador/coste-laboral-anual-indemnizaciones-despido/) | INE, Encuesta Anual de Coste Laboral | annual | 2008 | region |
| [Coste laboral anual: gastos en formación](https://comovaespana.es/indicador/coste-laboral-anual-formacion/) | INE, Encuesta Anual de Coste Laboral | annual | 2008 | region |
| [Coste laboral anual: transporte de los trabajadores](https://comovaespana.es/indicador/coste-laboral-anual-transporte/) | INE, Encuesta Anual de Coste Laboral | annual | 2008 | region |
| [Coste laboral anual: gastos sociales (comedores, guarderías)](https://comovaespana.es/indicador/coste-laboral-anual-gastos-sociales/) | INE, Encuesta Anual de Coste Laboral | annual | 2008 | region |
| [Coste laboral anual: subvenciones y bonificaciones](https://comovaespana.es/indicador/coste-laboral-anual-subvenciones/) | INE, Encuesta Anual de Coste Laboral | annual | 2008 | region |
| [Coste laboral anual neto por trabajador](https://comovaespana.es/indicador/coste-laboral-anual-neto/) | INE, Encuesta Anual de Coste Laboral | annual | 2008 | region |
| [Coste laboral anual en centros de menos de 50 trabajadores](https://comovaespana.es/indicador/coste-laboral-anual-pequenas/) | INE, Encuesta Anual de Coste Laboral | annual | 2008 | region |
| [Coste laboral anual en centros de 50 a 199 trabajadores](https://comovaespana.es/indicador/coste-laboral-anual-medianas/) | INE, Encuesta Anual de Coste Laboral | annual | 2008 | region |
| [Coste laboral anual en centros de 200 trabajadores o más](https://comovaespana.es/indicador/coste-laboral-anual-grandes/) | INE, Encuesta Anual de Coste Laboral | annual | 2008 | region |
| [Coste laboral anual con convenio colectivo estatal](https://comovaespana.es/indicador/coste-laboral-anual-convenio-estatal/) | INE, Encuesta Anual de Coste Laboral | annual | 2010 | Spain |
| [Coste laboral anual con convenio colectivo provincial o autonómico](https://comovaespana.es/indicador/coste-laboral-anual-convenio-sectorial/) | INE, Encuesta Anual de Coste Laboral | annual | 2010 | Spain |
| [Coste laboral anual con convenio de empresa](https://comovaespana.es/indicador/coste-laboral-anual-convenio-empresa/) | INE, Encuesta Anual de Coste Laboral | annual | 2010 | Spain |
| [Coste laboral anual sin convenio colectivo](https://comovaespana.es/indicador/coste-laboral-anual-sin-convenio/) | INE, Encuesta Anual de Coste Laboral | annual | 2010 | Spain |
| [Precio del trabajo, variación anual](https://comovaespana.es/indicador/precio-trabajo/) | INE, Índice de Precios del Trabajo | annual | 2009 | region |
| [Precio del trabajo en las industrias extractivas, variación anual](https://comovaespana.es/indicador/precio-trabajo-industrias-extractivas/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en la industria manufacturera, variación anual](https://comovaespana.es/indicador/precio-trabajo-industria-manufacturera/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en el suministro de energía, variación anual](https://comovaespana.es/indicador/precio-trabajo-energia/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en agua, saneamiento y residuos, variación anual](https://comovaespana.es/indicador/precio-trabajo-agua-residuos/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en la construcción, variación anual](https://comovaespana.es/indicador/precio-trabajo-construccion/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en el comercio, variación anual](https://comovaespana.es/indicador/precio-trabajo-comercio/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en el transporte y el almacenamiento, variación anual](https://comovaespana.es/indicador/precio-trabajo-transporte/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en la hostelería, variación anual](https://comovaespana.es/indicador/precio-trabajo-hosteleria/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en información y comunicaciones, variación anual](https://comovaespana.es/indicador/precio-trabajo-informacion-comunicaciones/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en la banca y los seguros, variación anual](https://comovaespana.es/indicador/precio-trabajo-financieras/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en las actividades inmobiliarias, variación anual](https://comovaespana.es/indicador/precio-trabajo-inmobiliarias/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en actividades profesionales, científicas y técnicas, variación anual](https://comovaespana.es/indicador/precio-trabajo-profesionales/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en actividades administrativas y servicios auxiliares, variación anual](https://comovaespana.es/indicador/precio-trabajo-administrativas/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en la Administración pública y defensa, variación anual](https://comovaespana.es/indicador/precio-trabajo-administracion-publica/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en la educación, variación anual](https://comovaespana.es/indicador/precio-trabajo-educacion/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en la sanidad y los servicios sociales, variación anual](https://comovaespana.es/indicador/precio-trabajo-sanidad-servicios-sociales/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en actividades artísticas, recreativas y deportivas, variación anual](https://comovaespana.es/indicador/precio-trabajo-actividades-artisticas/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo en otros servicios, variación anual](https://comovaespana.es/indicador/precio-trabajo-otros-servicios/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (centros de 1 a 49 trabajadores), variación anual](https://comovaespana.es/indicador/precio-trabajo-empresas-pequenas/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (centros de 50 a 199 trabajadores), variación anual](https://comovaespana.es/indicador/precio-trabajo-empresas-medianas/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (centros de 200 trabajadores o más), variación anual](https://comovaespana.es/indicador/precio-trabajo-empresas-grandes/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (directores y gerentes), variación anual](https://comovaespana.es/indicador/precio-trabajo-ocupacion-directivos/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (profesionales científicos e intelectuales), variación anual](https://comovaespana.es/indicador/precio-trabajo-ocupacion-profesionales-cientificos/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (técnicos y profesionales de apoyo), variación anual](https://comovaespana.es/indicador/precio-trabajo-ocupacion-tecnicos-apoyo/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (empleados administrativos y de oficina), variación anual](https://comovaespana.es/indicador/precio-trabajo-ocupacion-administrativos/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (trabajadores de servicios y ventas, y militares), variación anual](https://comovaespana.es/indicador/precio-trabajo-ocupacion-servicios-vendedores/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (trabajadores cualificados del campo, la industria y la construcción), variación anual](https://comovaespana.es/indicador/precio-trabajo-ocupacion-cualificados/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (operadores de maquinaria y montadores), variación anual](https://comovaespana.es/indicador/precio-trabajo-ocupacion-operadores-maquinaria/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (ocupaciones elementales (peones, limpieza)), variación anual](https://comovaespana.es/indicador/precio-trabajo-ocupacion-ocupaciones-elementales/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (hombres), variación anual](https://comovaespana.es/indicador/precio-trabajo-hombres/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (mujeres), variación anual](https://comovaespana.es/indicador/precio-trabajo-mujeres/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (menores de 25 años), variación anual](https://comovaespana.es/indicador/precio-trabajo-edad-menores-25/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (de 25 a 34 años), variación anual](https://comovaespana.es/indicador/precio-trabajo-edad-25-34/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (de 35 a 44 años), variación anual](https://comovaespana.es/indicador/precio-trabajo-edad-35-44/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (de 45 a 54 años), variación anual](https://comovaespana.es/indicador/precio-trabajo-edad-45-54/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (de 55 años o más), variación anual](https://comovaespana.es/indicador/precio-trabajo-edad-55-mas/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (menos de 1 año en la empresa), variación anual](https://comovaespana.es/indicador/precio-trabajo-antiguedad-menos-1/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (de 1 a 3 años en la empresa), variación anual](https://comovaespana.es/indicador/precio-trabajo-antiguedad-1-3/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (de 4 a 10 años en la empresa), variación anual](https://comovaespana.es/indicador/precio-trabajo-antiguedad-4-10/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (de 11 a 20 años en la empresa), variación anual](https://comovaespana.es/indicador/precio-trabajo-antiguedad-11-20/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (21 años o más en la empresa), variación anual](https://comovaespana.es/indicador/precio-trabajo-antiguedad-21-mas/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (nacionalidad española), variación anual](https://comovaespana.es/indicador/precio-trabajo-nacionalidad-espanola/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (nacionalidad extranjera), variación anual](https://comovaespana.es/indicador/precio-trabajo-nacionalidad-extranjera/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (contrato indefinido), variación anual](https://comovaespana.es/indicador/precio-trabajo-contrato-indefinido/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (contrato temporal), variación anual](https://comovaespana.es/indicador/precio-trabajo-contrato-temporal/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (jornada completa), variación anual](https://comovaespana.es/indicador/precio-trabajo-jornada-completa/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Precio del trabajo (jornada parcial), variación anual](https://comovaespana.es/indicador/precio-trabajo-jornada-parcial/) | INE, Índice de Precios del Trabajo | annual | 2009 | Spain |
| [Coste laboral por hora, variación anual](https://comovaespana.es/indicador/coste-laboral-hora/) | INE, Índice de Coste Laboral Armonizado | quarterly | 2001-Q1 | Spain |
| [Parados que encuentran trabajo](https://comovaespana.es/indicador/parados-que-encuentran-empleo/) | INE, Estadística de Flujos de la Población Activa | quarterly | 2005-Q2 | region |
| [Ocupados que pasan al paro](https://comovaespana.es/indicador/ocupados-que-pierden-empleo/) | INE, Estadística de Flujos de la Población Activa | quarterly | 2005-Q2 | region |
| [Empleo en la economía social](https://comovaespana.es/indicador/economia-social-empleo-pct/) | INE, Cuenta satélite de la economía social | annual | 2019 | Spain |
| [Empleo en la cultura](https://comovaespana.es/indicador/empleo-cultural-pct/) | Eurostat | annual | 2011 | EU average, EU countries |
| [Empleo en el deporte](https://comovaespana.es/indicador/empleo-deporte-pct/) | Eurostat | annual | 2011 | EU average, EU countries |

</details>

<details><summary><b>Economy</b> (489)</summary>

| Indicator | Source | Frequency | Since | Also by |
|---|---|---|---|---|
| [Crecimiento del PIB](https://comovaespana.es/indicador/pib-variacion-anual/) | INE, Contabilidad Nacional Trimestral; por comunidad, estimación de la AIReF (METCAP) | quarterly | 1996-Q1 | region, EU average, EU countries |
| [PIB por habitante](https://comovaespana.es/indicador/pib-per-capita/) | Eurostat; el último año, INE | annual | 1995 | EU average, EU countries |
| [Gasto en I+D](https://comovaespana.es/indicador/gasto-id-pib/) | Eurostat; el último año, INE (Estadística sobre Actividades de I+D) | annual | 1995 | EU average, EU countries |
| [PIB por territorio](https://comovaespana.es/indicador/pib-territorios/) | INE, Contabilidad Regional de España | annual | 2000 | region, province |
| [PIB regional, variación anual](https://comovaespana.es/indicador/pib-crecimiento-territorios/) | INE, Contabilidad Regional de España | annual | 2001 | region |
| [Renta disponible de los hogares por habitante](https://comovaespana.es/indicador/renta-disponible-hogares-habitante/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Inversión por territorio](https://comovaespana.es/indicador/inversion-territorios/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Renta primaria de los hogares](https://comovaespana.es/indicador/renta-primaria-hogares/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Rentas del patrimonio de los hogares](https://comovaespana.es/indicador/rentas-propiedad-hogares/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Ingresos de los autónomos y de las viviendas de los hogares](https://comovaespana.es/indicador/excedente-renta-mixta-hogares/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Pensiones y prestaciones que cobran los hogares](https://comovaespana.es/indicador/prestaciones-sociales-hogares/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Impuestos sobre la renta y el patrimonio que pagan los hogares](https://comovaespana.es/indicador/impuestos-renta-hogares/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Cotizaciones sociales que pagan los hogares](https://comovaespana.es/indicador/cotizaciones-sociales-hogares/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Renta disponible de los hogares en total](https://comovaespana.es/indicador/renta-disponible-hogares-territorios/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Servicios públicos que reciben los hogares](https://comovaespana.es/indicador/transferencias-especie-hogares/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Renta disponible ajustada de los hogares](https://comovaespana.es/indicador/renta-disponible-ajustada-hogares/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Asalariados por territorio](https://comovaespana.es/indicador/asalariados-contabilidad-regional/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Horas trabajadas por los asalariados por territorio](https://comovaespana.es/indicador/horas-asalariados-territorios/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Remuneración de los asalariados por territorio](https://comovaespana.es/indicador/remuneracion-asalariados-territorios/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Empleo según la Contabilidad Regional](https://comovaespana.es/indicador/ocupados-contabilidad-regional/) | INE, Contabilidad Regional de España | annual | 2000 | region, province |
| [Horas trabajadas al año por territorio](https://comovaespana.es/indicador/horas-trabajadas-territorios/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Peso de la agricultura en el PIB](https://comovaespana.es/indicador/peso-pib-agricultura/) | INE, Contabilidad Regional de España | annual | 2000 | region, province |
| [Peso de la industria en el PIB](https://comovaespana.es/indicador/peso-pib-industria/) | INE, Contabilidad Regional de España | annual | 2000 | region, province |
| [Peso de la industria manufacturera en el PIB](https://comovaespana.es/indicador/peso-pib-industria-manufacturera/) | INE, Contabilidad Regional de España | annual | 2000 | region, province |
| [Peso de la construcción en el PIB](https://comovaespana.es/indicador/peso-pib-construccion/) | INE, Contabilidad Regional de España | annual | 2000 | region, province |
| [Peso del comercio, el transporte y la hostelería en el PIB](https://comovaespana.es/indicador/peso-pib-comercio-transporte-hosteleria/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Peso de la información y las comunicaciones en el PIB](https://comovaespana.es/indicador/peso-pib-informacion-comunicaciones/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Peso de las finanzas y los seguros en el PIB](https://comovaespana.es/indicador/peso-pib-financieras/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Peso de las actividades inmobiliarias en el PIB](https://comovaespana.es/indicador/peso-pib-inmobiliarias/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Peso de las actividades profesionales y administrativas en el PIB](https://comovaespana.es/indicador/peso-pib-profesionales/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Peso de la administración pública, la educación y la sanidad en el PIB](https://comovaespana.es/indicador/peso-pib-administracion-publica/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Peso del ocio, la cultura y otros servicios en el PIB](https://comovaespana.es/indicador/peso-pib-actividades-artisticas/) | INE, Contabilidad Regional de España | annual | 2000 | region |
| [Presupuesto público para I+D](https://comovaespana.es/indicador/presupuesto-id-publico/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público para I+D sobre el PIB](https://comovaespana.es/indicador/presupuesto-id-publico-pib/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público de I+D para la salud](https://comovaespana.es/indicador/presupuesto-id-salud-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público de I+D para el conocimiento en las universidades](https://comovaespana.es/indicador/presupuesto-id-conocimiento-universidades-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público de I+D para el conocimiento con otros fondos](https://comovaespana.es/indicador/presupuesto-id-conocimiento-otros-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público de I+D para la industria y la tecnología](https://comovaespana.es/indicador/presupuesto-id-industria-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público de I+D para el espacio](https://comovaespana.es/indicador/presupuesto-id-espacio-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público de I+D para la agricultura](https://comovaespana.es/indicador/presupuesto-id-agricultura-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público de I+D para la defensa](https://comovaespana.es/indicador/presupuesto-id-defensa-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público de I+D para la energía](https://comovaespana.es/indicador/presupuesto-id-energia-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público de I+D para la educación](https://comovaespana.es/indicador/presupuesto-id-educacion-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público de I+D para el medio ambiente](https://comovaespana.es/indicador/presupuesto-id-medio-ambiente-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público de I+D para el transporte y las infraestructuras](https://comovaespana.es/indicador/presupuesto-id-transporte-infraestructuras-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público de I+D para la exploración de la tierra](https://comovaespana.es/indicador/presupuesto-id-tierra-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público de I+D para los sistemas políticos y sociales](https://comovaespana.es/indicador/presupuesto-id-sociedad-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Presupuesto público de I+D para la cultura, el ocio y los medios](https://comovaespana.es/indicador/presupuesto-id-cultura-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Gasto en I+D de la Administración](https://comovaespana.es/indicador/gasto-id-administracion-pib/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Parte del gasto en I+D que hacen la Administración](https://comovaespana.es/indicador/gasto-id-administracion-pct/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Personal de I+D de la Administración](https://comovaespana.es/indicador/personal-id-administracion/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Investigadores de la Administración](https://comovaespana.es/indicador/investigadores-administracion/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Gasto en I+D de las universidades](https://comovaespana.es/indicador/gasto-id-universidades-pib/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Parte del gasto en I+D que hacen las universidades](https://comovaespana.es/indicador/gasto-id-universidades-pct/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Personal de I+D de las universidades](https://comovaespana.es/indicador/personal-id-universidades/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Investigadores de las universidades](https://comovaespana.es/indicador/investigadores-universidades/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Gasto en I+D de las empresas (con las entidades sin ánimo de lucro)](https://comovaespana.es/indicador/gasto-id-empresas-pib/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Parte del gasto en I+D que hacen las empresas](https://comovaespana.es/indicador/gasto-id-empresas-pct/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Personal de I+D de las empresas](https://comovaespana.es/indicador/personal-id-empresas/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Investigadores de las empresas](https://comovaespana.es/indicador/investigadores-empresas/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Parte del gasto en I+D que hacen las entidades sin ánimo de lucro](https://comovaespana.es/indicador/gasto-id-ipsfl-pct/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [I+D pagada por la Administración y las universidades](https://comovaespana.es/indicador/financiacion-id-administracion-pct/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [I+D pagada por las empresas](https://comovaespana.es/indicador/financiacion-id-empresas-pct/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [I+D pagada por el extranjero (fondos europeos incluidos)](https://comovaespana.es/indicador/financiacion-id-extranjero-pct/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [I+D pagada por las entidades sin ánimo de lucro](https://comovaespana.es/indicador/financiacion-id-ipsfl-pct/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Gasto en I+D que es investigación básica](https://comovaespana.es/indicador/investigacion-basica-pct/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Gasto en I+D que es investigación aplicada](https://comovaespana.es/indicador/investigacion-aplicada-pct/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Gasto en I+D que es desarrollo experimental](https://comovaespana.es/indicador/desarrollo-experimental-pct/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Investigadores por cada mil ocupados](https://comovaespana.es/indicador/investigadores-por-mil-ocupados/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Personal de I+D por cada mil ocupados](https://comovaespana.es/indicador/personal-id-por-mil-ocupados/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Personas que trabajan en I+D](https://comovaespana.es/indicador/personal-id-personas/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Personas que investigan](https://comovaespana.es/indicador/investigadores-personas/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Gasto en I+D por investigador](https://comovaespana.es/indicador/gasto-id-por-investigador/) | INE, Estadística sobre Actividades de I+D | annual | 2021 | Spain |
| [Inversión directa española en el extranjero: agricultura, ganadería y pesca](https://comovaespana.es/indicador/inversion-espanola-exterior-agricultura/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa extranjera en España: agricultura, ganadería y pesca](https://comovaespana.es/indicador/inversion-extranjera-espana-agricultura/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa española en el extranjero: minería y extracción de petróleo y gas](https://comovaespana.es/indicador/inversion-espanola-exterior-mineria/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa extranjera en España: minería y extracción de petróleo y gas](https://comovaespana.es/indicador/inversion-extranjera-espana-mineria/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa española en el extranjero: industria manufacturera](https://comovaespana.es/indicador/inversion-espanola-exterior-industria/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa extranjera en España: industria manufacturera](https://comovaespana.es/indicador/inversion-extranjera-espana-industria/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa española en el extranjero: electricidad, gas, agua y residuos](https://comovaespana.es/indicador/inversion-espanola-exterior-energia-agua/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa extranjera en España: electricidad, gas, agua y residuos](https://comovaespana.es/indicador/inversion-extranjera-espana-energia-agua/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa española en el extranjero: construcción](https://comovaespana.es/indicador/inversion-espanola-exterior-construccion/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa extranjera en España: construcción](https://comovaespana.es/indicador/inversion-extranjera-espana-construccion/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa española en el extranjero: comercio](https://comovaespana.es/indicador/inversion-espanola-exterior-comercio/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa extranjera en España: comercio](https://comovaespana.es/indicador/inversion-extranjera-espana-comercio/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa española en el extranjero: transporte, información y comunicaciones](https://comovaespana.es/indicador/inversion-espanola-exterior-transporte-comunicaciones/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa extranjera en España: transporte, información y comunicaciones](https://comovaespana.es/indicador/inversion-extranjera-espana-transporte-comunicaciones/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa española en el extranjero: hostelería](https://comovaespana.es/indicador/inversion-espanola-exterior-hosteleria/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa extranjera en España: hostelería](https://comovaespana.es/indicador/inversion-extranjera-espana-hosteleria/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa española en el extranjero: finanzas y seguros](https://comovaespana.es/indicador/inversion-espanola-exterior-finanzas-seguros/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa extranjera en España: finanzas y seguros](https://comovaespana.es/indicador/inversion-extranjera-espana-finanzas-seguros/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa española en el extranjero: inmobiliarias y servicios a empresas](https://comovaespana.es/indicador/inversion-espanola-exterior-inmobiliarias-servicios/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa extranjera en España: inmobiliarias y servicios a empresas](https://comovaespana.es/indicador/inversion-extranjera-espana-inmobiliarias-servicios/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa española en el extranjero: sanidad, educación, cultura y otros servicios](https://comovaespana.es/indicador/inversion-espanola-exterior-otros-servicios/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Inversión directa extranjera en España: sanidad, educación, cultura y otros servicios](https://comovaespana.es/indicador/inversion-extranjera-espana-otros-servicios/) | Banco de España, inversión directa por sectores (Boletín Estadístico, cuadro 17.42) | annual | 2013 | Spain |
| [Exportaciones de servicios: transformación y reparación de bienes (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-transformacion-reparacion/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios: transformación y reparación de bienes (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-transformacion-reparacion/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios: transporte (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-transporte/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios: transporte (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-transporte/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios: construcción (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-construccion/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios: construcción (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-construccion/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios: seguros y pensiones (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-seguros/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios: seguros y pensiones (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-seguros/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios: servicios financieros (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-financieros/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios: servicios financieros (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-financieros/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios: patentes, marcas y licencias (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-propiedad-intelectual/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios: patentes, marcas y licencias (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-propiedad-intelectual/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios: informática y telecomunicaciones (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-informatica-telecom/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios: informática y telecomunicaciones (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-informatica-telecom/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios: otros servicios a empresas (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-empresariales/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios: otros servicios a empresas (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-empresariales/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios: investigación y desarrollo (I+D) (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-id/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios: investigación y desarrollo (I+D) (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-id/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios: consultoría profesional y de gestión (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-consultoria/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios: consultoría profesional y de gestión (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-consultoria/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios: servicios técnicos y de comercio (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-tecnicos/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios: servicios técnicos y de comercio (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-tecnicos/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios: cultura, ocio y servicios personales (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-culturales/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios: cultura, ocio y servicios personales (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-culturales/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios a la UE (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-ue/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios de la UE (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-ue/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios a Alemania (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-alemania/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios de Alemania (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-alemania/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios a Francia (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-francia/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios de Francia (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-francia/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios a los Países Bajos (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-paises-bajos/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios de los Países Bajos (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-paises-bajos/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios a Italia (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-italia/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios de Italia (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-italia/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios a Portugal (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-portugal/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios de Portugal (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-portugal/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios al Reino Unido (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-reino-unido/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios del Reino Unido (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-reino-unido/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios a Norteamérica y Centroamérica (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-norteamerica/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios de Norteamérica y Centroamérica (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-norteamerica/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios a Sudamérica (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-sudamerica/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios de Sudamérica (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-sudamerica/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios a Asia (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-asia/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios de Asia (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-asia/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones de servicios a África (últimos 4 trimestres)](https://comovaespana.es/indicador/exportaciones-servicios-africa/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Importaciones de servicios de África (últimos 4 trimestres)](https://comovaespana.es/indicador/importaciones-servicios-africa/) | Banco de España, balanza de pagos: servicios por tipo y por países (Boletín Estadístico, cuadros 17.4a y 17.4b) | quarterly | 2013-Q4 | Spain |
| [Exportaciones a la Unión Europea](https://comovaespana.es/indicador/exportaciones-ue/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1991-01 | Spain |
| [Importaciones de la Unión Europea](https://comovaespana.es/indicador/importaciones-ue/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1991-01 | Spain |
| [Exportaciones a la zona euro](https://comovaespana.es/indicador/exportaciones-zona-euro/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 2017-09 | Spain |
| [Importaciones de la zona euro](https://comovaespana.es/indicador/importaciones-zona-euro/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 2017-09 | Spain |
| [Exportaciones a los países de la UE sin euro](https://comovaespana.es/indicador/exportaciones-ue-sin-euro/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 2017-09 | Spain |
| [Importaciones de los países de la UE sin euro](https://comovaespana.es/indicador/importaciones-ue-sin-euro/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 2017-09 | Spain |
| [Exportaciones a Alemania](https://comovaespana.es/indicador/exportaciones-alemania/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de Alemania](https://comovaespana.es/indicador/importaciones-alemania/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones a Francia](https://comovaespana.es/indicador/exportaciones-francia/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de Francia](https://comovaespana.es/indicador/importaciones-francia/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones a Italia](https://comovaespana.es/indicador/exportaciones-italia/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de Italia](https://comovaespana.es/indicador/importaciones-italia/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones al Reino Unido](https://comovaespana.es/indicador/exportaciones-reino-unido/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones del Reino Unido](https://comovaespana.es/indicador/importaciones-reino-unido/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones a Estados Unidos](https://comovaespana.es/indicador/exportaciones-estados-unidos/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de Estados Unidos](https://comovaespana.es/indicador/importaciones-estados-unidos/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones a China](https://comovaespana.es/indicador/exportaciones-china/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 2000-01 | Spain |
| [Importaciones de China](https://comovaespana.es/indicador/importaciones-china/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 2000-01 | Spain |
| [Exportaciones a Japón](https://comovaespana.es/indicador/exportaciones-japon/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de Japón](https://comovaespana.es/indicador/importaciones-japon/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones a Corea del Sur, Taiwán, Hong Kong y Singapur](https://comovaespana.es/indicador/exportaciones-asia-industrializada/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de Corea del Sur, Taiwán, Hong Kong y Singapur](https://comovaespana.es/indicador/importaciones-asia-industrializada/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones a Latinoamérica sin México](https://comovaespana.es/indicador/exportaciones-latinoamerica/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1991-01 | Spain |
| [Importaciones de Latinoamérica sin México](https://comovaespana.es/indicador/importaciones-latinoamerica/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1991-01 | Spain |
| [Exportaciones a los países de la OPEP](https://comovaespana.es/indicador/exportaciones-opep/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1991-01 | Spain |
| [Importaciones de los países de la OPEP](https://comovaespana.es/indicador/importaciones-opep/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1991-01 | Spain |
| [Exportaciones a los países de la OCDE](https://comovaespana.es/indicador/exportaciones-ocde/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1991-01 | Spain |
| [Importaciones de los países de la OCDE](https://comovaespana.es/indicador/importaciones-ocde/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1991-01 | Spain |
| [Exportaciones de energía](https://comovaespana.es/indicador/exportaciones-energia/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de energía](https://comovaespana.es/indicador/importaciones-energia/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones de alimentos, bebidas y tabaco](https://comovaespana.es/indicador/exportaciones-alimentos/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de alimentos, bebidas y tabaco](https://comovaespana.es/indicador/importaciones-alimentos/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones de bienes de consumo](https://comovaespana.es/indicador/exportaciones-bienes-consumo/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de bienes de consumo](https://comovaespana.es/indicador/importaciones-bienes-consumo/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones de bienes de consumo duradero](https://comovaespana.es/indicador/exportaciones-bienes-duraderos/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de bienes de consumo duradero](https://comovaespana.es/indicador/importaciones-bienes-duraderos/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones de automóviles](https://comovaespana.es/indicador/exportaciones-automoviles/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de automóviles](https://comovaespana.es/indicador/importaciones-automoviles/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones de bienes intermedios](https://comovaespana.es/indicador/exportaciones-bienes-intermedios/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de bienes intermedios](https://comovaespana.es/indicador/importaciones-bienes-intermedios/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones de bienes de equipo](https://comovaespana.es/indicador/exportaciones-bienes-capital/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de bienes de equipo](https://comovaespana.es/indicador/importaciones-bienes-capital/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones de maquinaria y equipos](https://comovaespana.es/indicador/exportaciones-maquinaria/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de maquinaria y equipos](https://comovaespana.es/indicador/importaciones-maquinaria/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Exportaciones de material de transporte para empresas](https://comovaespana.es/indicador/exportaciones-material-transporte/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Importaciones de material de transporte para empresas](https://comovaespana.es/indicador/importaciones-material-transporte/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Saldo comercial de la energía](https://comovaespana.es/indicador/saldo-comercial-energia/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Saldo comercial sin la energía](https://comovaespana.es/indicador/saldo-comercial-sin-energia/) | Banco de España, comercio exterior con datos de Aduanas (Boletín Estadístico, cuadros 18.1 a 18.5) | monthly | 1987-01 | Spain |
| [Remesas que envían a su país los inmigrantes en España](https://comovaespana.es/indicador/remesas-enviadas/) | Banco de España, balanza de pagos: remesas de trabajadores (Boletín Estadístico, cuadro 17.6a) | annual | 2013 | Spain |
| [Remesas que se envían desde España a África](https://comovaespana.es/indicador/remesas-enviadas-africa/) | Banco de España, balanza de pagos: remesas de trabajadores (Boletín Estadístico, cuadro 17.6a) | annual | 2013 | Spain |
| [Remesas que se envían desde España a América](https://comovaespana.es/indicador/remesas-enviadas-america/) | Banco de España, balanza de pagos: remesas de trabajadores (Boletín Estadístico, cuadro 17.6a) | annual | 2013 | Spain |
| [Remesas que se envían desde España a Asia](https://comovaespana.es/indicador/remesas-enviadas-asia/) | Banco de España, balanza de pagos: remesas de trabajadores (Boletín Estadístico, cuadro 17.6a) | annual | 2013 | Spain |
| [Compras a los países menos desarrollados](https://comovaespana.es/indicador/importaciones-paises-pobres-pct/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Dinero público para investigación agraria](https://comovaespana.es/indicador/investigacion-agraria-publica/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Saldo de la balanza por cuenta corriente (últimos 12 meses)](https://comovaespana.es/indicador/balanza-cuenta-corriente/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.1) | monthly | 1993-12 | Spain |
| [Exportaciones de bienes](https://comovaespana.es/indicador/exportaciones-bienes/) | Agencia Tributaria (Departamento de Aduanas), estadísticas de comercio exterior | monthly | 2011-01 | region, province |
| [Importaciones de bienes](https://comovaespana.es/indicador/importaciones-bienes/) | Agencia Tributaria (Departamento de Aduanas), estadísticas de comercio exterior | monthly | 2011-01 | region, province |
| [Saldo comercial de bienes](https://comovaespana.es/indicador/saldo-comercial-bienes/) | Agencia Tributaria (Departamento de Aduanas), estadísticas de comercio exterior | monthly | 2011-01 | region, province |
| [Tasa de cobertura del comercio exterior](https://comovaespana.es/indicador/cobertura-comercial/) | Agencia Tributaria (Departamento de Aduanas), estadísticas de comercio exterior | monthly | 2011-01 | region, province |
| [Saldo con el exterior (cuenta corriente)](https://comovaespana.es/indicador/saldo-exterior/) | Eurostat; el último año, Banco de España (balanza de pagos) y PIB del INE | annual | 1995 | Spain |
| [Solicitudes de patentes nacionales](https://comovaespana.es/indicador/oepm-patentes/) | OEPM, estadísticas mensuales de propiedad industrial | monthly | 2022-01 | Spain |
| [Solicitudes de modelos de utilidad](https://comovaespana.es/indicador/oepm-modelos-utilidad/) | OEPM, estadísticas mensuales de propiedad industrial | monthly | 2022-01 | Spain |
| [Solicitudes de marcas nacionales](https://comovaespana.es/indicador/oepm-marcas/) | OEPM, estadísticas mensuales de propiedad industrial | monthly | 2022-01 | Spain |
| [Solicitudes de nombres comerciales](https://comovaespana.es/indicador/oepm-nombres-comerciales/) | OEPM, estadísticas mensuales de propiedad industrial | monthly | 2022-01 | Spain |
| [Posición de inversión internacional neta](https://comovaespana.es/indicador/posicion-inversion-internacional-pib/) | Banco de España, posición de inversión internacional (Boletín Estadístico, cuadro 17.30) | quarterly | 1995-Q4 | Spain |
| [Deuda externa bruta](https://comovaespana.es/indicador/deuda-externa-pib/) | Banco de España, deuda externa (Boletín Estadístico, cuadro 17.30) | quarterly | 1995-Q4 | Spain |
| [Inversión extranjera directa en España (últimos 12 meses)](https://comovaespana.es/indicador/inversion-extranjera-directa/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.12) | monthly | 1993-12 | Spain |
| [Saldo de bienes y servicios con el exterior (últimos 12 meses)](https://comovaespana.es/indicador/balanza-bienes-servicios/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.3) | monthly | 1993-12 | Spain |
| [Ventas de bienes y servicios al exterior según la balanza de pagos (últimos 12 meses)](https://comovaespana.es/indicador/balanza-ingresos-bienes-servicios/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.3) | monthly | 1993-12 | Spain |
| [Compras de bienes y servicios al exterior según la balanza de pagos (últimos 12 meses)](https://comovaespana.es/indicador/balanza-pagos-bienes-servicios/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.3) | monthly | 1993-12 | Spain |
| [Ingresos por turismo en la balanza de pagos (últimos 12 meses)](https://comovaespana.es/indicador/balanza-ingresos-turismo/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.3) | monthly | 1993-12 | Spain |
| [Gasto de los españoles en viajes al extranjero (últimos 12 meses)](https://comovaespana.es/indicador/balanza-pagos-turismo/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.3) | monthly | 1993-12 | Spain |
| [Saldo de rentas y transferencias con el exterior (últimos 12 meses)](https://comovaespana.es/indicador/balanza-rentas/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.3) | monthly | 1993-12 | Spain |
| [Saldo de la cuenta de capital con el exterior (últimos 12 meses)](https://comovaespana.es/indicador/balanza-cuenta-capital/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.3) | monthly | 1993-12 | Spain |
| [Saldo de la cuenta financiera con el exterior (últimos 12 meses)](https://comovaespana.es/indicador/balanza-cuenta-financiera/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.1) | monthly | 1993-12 | Spain |
| [Saldo del dinero que va y viene de la UE (últimos 12 meses)](https://comovaespana.es/indicador/balanza-flujos-ue/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.3) | monthly | 1993-12 | Spain |
| [Dinero que España recibe de la UE (últimos 12 meses)](https://comovaespana.es/indicador/balanza-ingresos-ue/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.3) | monthly | 1993-12 | Spain |
| [Dinero que España paga a la UE (últimos 12 meses)](https://comovaespana.es/indicador/balanza-pagos-ue/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.3) | monthly | 1993-12 | Spain |
| [Inversión directa de España en el extranjero (últimos 12 meses)](https://comovaespana.es/indicador/inversion-directa-espanola-exterior/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.7) | monthly | 1993-12 | Spain |
| [Inversión extranjera en acciones y bonos de España (últimos 12 meses)](https://comovaespana.es/indicador/inversion-cartera-extranjera/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.7) | monthly | 1993-12 | Spain |
| [Inversión de España en acciones y bonos del extranjero (últimos 12 meses)](https://comovaespana.es/indicador/inversion-cartera-exterior/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.7) | monthly | 1993-12 | Spain |
| [Saldo comercial de bienes según la balanza de pagos (últimos 4 trimestres)](https://comovaespana.es/indicador/balanza-bienes/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.4) | quarterly | 1993-Q4 | Spain |
| [Saldo de servicios con el exterior (últimos 4 trimestres)](https://comovaespana.es/indicador/balanza-servicios/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.4) | quarterly | 1993-Q4 | Spain |
| [Saldo del turismo con el exterior (últimos 4 trimestres)](https://comovaespana.es/indicador/balanza-turismo/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.4) | quarterly | 1993-Q4 | Spain |
| [Saldo de los servicios no turísticos con el exterior (últimos 4 trimestres)](https://comovaespana.es/indicador/balanza-servicios-no-turisticos/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.4) | quarterly | 1993-Q4 | Spain |
| [Ventas al exterior de servicios no turísticos (últimos 4 trimestres)](https://comovaespana.es/indicador/balanza-ingresos-servicios-no-turisticos/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.4) | quarterly | 1993-Q4 | Spain |
| [Saldo de la renta primaria con el exterior (últimos 4 trimestres)](https://comovaespana.es/indicador/balanza-renta-primaria/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.5) | quarterly | 1995-Q4 | Spain |
| [Saldo de las transferencias corrientes con el exterior (últimos 4 trimestres)](https://comovaespana.es/indicador/balanza-renta-secundaria/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.6) | quarterly | 1995-Q4 | Spain |
| [Intereses y dividendos que España paga al exterior (últimos 4 trimestres)](https://comovaespana.es/indicador/balanza-rentas-inversion-pagos/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.5) | quarterly | 1993-Q4 | Spain |
| [Intereses y dividendos que España cobra del exterior (últimos 4 trimestres)](https://comovaespana.es/indicador/balanza-rentas-inversion-ingresos/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.5) | quarterly | 1993-Q4 | Spain |
| [Fondos de la UE para inversiones que llegan a España (últimos 4 trimestres)](https://comovaespana.es/indicador/balanza-fondos-ue-capital/) | Banco de España, balanza de pagos (Boletín Estadístico, cuadro 17.6) | quarterly | 1993-Q4 | Spain |
| [Posición de inversión internacional neta en euros](https://comovaespana.es/indicador/posicion-inversion-internacional/) | Banco de España, posición de inversión internacional y deuda externa (Boletín Estadístico, cuadro 17.30) | quarterly | 1992-Q4 | Spain |
| [Deuda externa bruta en euros](https://comovaespana.es/indicador/deuda-externa-bruta/) | Banco de España, posición de inversión internacional y deuda externa (Boletín Estadístico, cuadro 17.30) | quarterly | 1993-Q1 | Spain |
| [Deuda externa neta](https://comovaespana.es/indicador/deuda-externa-neta-pib/) | Banco de España, posición de inversión internacional y deuda externa (Boletín Estadístico, cuadro 17.30) | quarterly | 1995-Q4 | Spain |
| [Lo que el resto del mundo tiene invertido en España](https://comovaespana.es/indicador/pasivos-exterior-pib/) | Banco de España, posición de inversión internacional y deuda externa (Boletín Estadístico, cuadro 17.30) | quarterly | 1995-Q4 | Spain |
| [Deuda externa de las administraciones públicas](https://comovaespana.es/indicador/deuda-externa-aapp/) | Banco de España, posición de inversión internacional y deuda externa (Boletín Estadístico, cuadro 17.32) | quarterly | 2002-Q1 | Spain |
| [Deuda externa del Banco de España](https://comovaespana.es/indicador/deuda-externa-banco-espana/) | Banco de España, posición de inversión internacional y deuda externa (Boletín Estadístico, cuadro 17.32) | quarterly | 2002-Q1 | Spain |
| [Deuda externa de los bancos](https://comovaespana.es/indicador/deuda-externa-bancos/) | Banco de España, posición de inversión internacional y deuda externa (Boletín Estadístico, cuadro 17.32) | quarterly | 2002-Q1 | Spain |
| [Deuda externa de las empresas, las familias y otras financieras](https://comovaespana.es/indicador/deuda-externa-otros-sectores/) | Banco de España, posición de inversión internacional y deuda externa (Boletín Estadístico, cuadro 17.32) | quarterly | 2002-Q1 | Spain |
| [Inversión directa extranjera acumulada en España](https://comovaespana.es/indicador/inversion-directa-extranjera-acumulada/) | Banco de España, posición de inversión internacional y deuda externa (Boletín Estadístico, cuadro 17.21) | quarterly | 1993-Q1 | Spain |
| [Inversión directa española acumulada en el extranjero](https://comovaespana.es/indicador/inversion-directa-espanola-acumulada/) | Banco de España, posición de inversión internacional y deuda externa (Boletín Estadístico, cuadro 17.21) | quarterly | 1993-Q1 | Spain |
| [Reservas internacionales del Banco de España](https://comovaespana.es/indicador/reservas-internacionales/) | Banco de España, reservas internacionales (Boletín Estadístico, cuadro 17.26) | monthly | 1987-01 | Spain |
| [Investigadores](https://comovaespana.es/indicador/investigadores/) | Eurostat | annual | 1981 | EU average, EU countries |
| [Empresas innovadoras](https://comovaespana.es/indicador/empresas-innovadoras-pct/) | INE, Encuesta sobre Innovación en las Empresas | annual | 2019 | Spain |
| [Empresas que usan inteligencia artificial](https://comovaespana.es/indicador/empresas-ia-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2021 | region |
| [Empresas que venden por internet](https://comovaespana.es/indicador/empresas-venden-internet-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2019 | Spain |
| [Patentes pedidas a la Oficina Europea](https://comovaespana.es/indicador/patentes-europeas/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Ventas de la industria, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | region |
| [Ventas de la industria de bienes de consumo, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-consumo/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria de bienes de consumo duradero, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-consumo-duradero/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria de bienes de consumo no duradero, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-consumo-no-duradero/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria de bienes de equipo, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-equipo/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria de bienes intermedios, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-intermedios/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria de energía, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-energia/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria manufacturera, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-manufacturera/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de las industrias extractivas, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-extractivas/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Consumo de cemento](https://comovaespana.es/indicador/consumo-cemento/) | Banco de España, Boletín Estadístico (cuadro 23.11), con la Estadística del Cemento del Ministerio de Industria y Oficemen | monthly | 1970-01 | Spain |
| [Producción de la construcción de edificios, variación anual](https://comovaespana.es/indicador/produccion-construccion-edificios/) | INE, Índice de Producción de la Construcción | monthly | 2025-01 | Spain |
| [Producción de la obra civil, variación anual](https://comovaespana.es/indicador/produccion-construccion-ingenieria-civil/) | INE, Índice de Producción de la Construcción | monthly | 2025-01 | Spain |
| [Producción de la construcción especializada, variación anual](https://comovaespana.es/indicador/produccion-construccion-especializada/) | INE, Índice de Producción de la Construcción | monthly | 2025-01 | Spain |
| [Producción de la construcción, variación anual](https://comovaespana.es/indicador/produccion-construccion/) | INE, Índice de Producción de la Construcción | monthly | 2025-01 | Spain |
| [Confianza de los empresarios de la industria](https://comovaespana.es/indicador/confianza-empresarial-industria/) | INE, Indicadores de Confianza Empresarial | quarterly | 2013-Q1 | Spain |
| [Confianza de los empresarios de la construcción](https://comovaespana.es/indicador/confianza-empresarial-construccion/) | INE, Indicadores de Confianza Empresarial | quarterly | 2013-Q1 | Spain |
| [Confianza de los empresarios del comercio](https://comovaespana.es/indicador/confianza-empresarial-comercio/) | INE, Indicadores de Confianza Empresarial | quarterly | 2013-Q1 | Spain |
| [Confianza de los empresarios del transporte y la hostelería](https://comovaespana.es/indicador/confianza-empresarial-transporte-hosteleria/) | INE, Indicadores de Confianza Empresarial | quarterly | 2013-Q1 | Spain |
| [Confianza de los empresarios del resto de servicios](https://comovaespana.es/indicador/confianza-empresarial-resto-servicios/) | INE, Indicadores de Confianza Empresarial | quarterly | 2013-Q1 | Spain |
| [Confianza de los empresarios: menos de 10 empleados](https://comovaespana.es/indicador/confianza-empresarial-micro/) | INE, Indicadores de Confianza Empresarial | quarterly | 2013-Q1 | Spain |
| [Confianza de los empresarios: de 10 a 49 empleados](https://comovaespana.es/indicador/confianza-empresarial-pequenas/) | INE, Indicadores de Confianza Empresarial | quarterly | 2013-Q1 | Spain |
| [Confianza de los empresarios: de 50 a 199 empleados](https://comovaespana.es/indicador/confianza-empresarial-medianas/) | INE, Indicadores de Confianza Empresarial | quarterly | 2013-Q1 | Spain |
| [Confianza de los empresarios: de 200 a 999 empleados](https://comovaespana.es/indicador/confianza-empresarial-grandes/) | INE, Indicadores de Confianza Empresarial | quarterly | 2013-Q1 | Spain |
| [Confianza de los empresarios: 1.000 empleados o más](https://comovaespana.es/indicador/confianza-empresarial-muy-grandes/) | INE, Indicadores de Confianza Empresarial | quarterly | 2013-Q1 | Spain |
| [Balance de los empresarios del trimestre pasado](https://comovaespana.es/indicador/confianza-empresarial-trimestre-pasado/) | INE, Indicadores de Confianza Empresarial | quarterly | 2013-Q1 | region |
| [Expectativas de los empresarios para el próximo trimestre](https://comovaespana.es/indicador/confianza-empresarial-expectativas/) | INE, Indicadores de Confianza Empresarial | quarterly | 2013-Q1 | region |
| [Expectativas de empleo de los empresarios](https://comovaespana.es/indicador/expectativas-empleo-empresas/) | INE, Indicadores de Confianza Empresarial | quarterly | 2021-Q1 | Spain |
| [Expectativas de empleo de los empresarios de la industria](https://comovaespana.es/indicador/expectativas-empleo-empresas-industria/) | INE, Indicadores de Confianza Empresarial | quarterly | 2021-Q1 | Spain |
| [Expectativas de empleo de los empresarios de la construcción](https://comovaespana.es/indicador/expectativas-empleo-empresas-construccion/) | INE, Indicadores de Confianza Empresarial | quarterly | 2021-Q1 | Spain |
| [Expectativas de empleo de los empresarios del comercio](https://comovaespana.es/indicador/expectativas-empleo-empresas-comercio/) | INE, Indicadores de Confianza Empresarial | quarterly | 2021-Q1 | Spain |
| [Expectativas de empleo de los empresarios del transporte y la hostelería](https://comovaespana.es/indicador/expectativas-empleo-empresas-transporte-hosteleria/) | INE, Indicadores de Confianza Empresarial | quarterly | 2021-Q1 | Spain |
| [Expectativas de empleo de los empresarios del resto de servicios](https://comovaespana.es/indicador/expectativas-empleo-empresas-resto-servicios/) | INE, Indicadores de Confianza Empresarial | quarterly | 2021-Q1 | Spain |
| [Expectativas de precios de los empresarios](https://comovaespana.es/indicador/expectativas-precios-empresas/) | INE, Indicadores de Confianza Empresarial | quarterly | 2021-Q1 | Spain |
| [Expectativas de precios de los empresarios de la industria](https://comovaespana.es/indicador/expectativas-precios-empresas-industria/) | INE, Indicadores de Confianza Empresarial | quarterly | 2021-Q1 | Spain |
| [Expectativas de precios de los empresarios de la construcción](https://comovaespana.es/indicador/expectativas-precios-empresas-construccion/) | INE, Indicadores de Confianza Empresarial | quarterly | 2021-Q1 | Spain |
| [Expectativas de precios de los empresarios del comercio](https://comovaespana.es/indicador/expectativas-precios-empresas-comercio/) | INE, Indicadores de Confianza Empresarial | quarterly | 2021-Q1 | Spain |
| [Expectativas de precios de los empresarios del transporte y la hostelería](https://comovaespana.es/indicador/expectativas-precios-empresas-transporte-hosteleria/) | INE, Indicadores de Confianza Empresarial | quarterly | 2021-Q1 | Spain |
| [Expectativas de precios de los empresarios del resto de servicios](https://comovaespana.es/indicador/expectativas-precios-empresas-resto-servicios/) | INE, Indicadores de Confianza Empresarial | quarterly | 2021-Q1 | Spain |
| [Confianza de los empresarios](https://comovaespana.es/indicador/confianza-empresarial/) | INE, Indicadores de Confianza Empresarial | quarterly | 2012-Q1 | region |
| [Renta nacional bruta, variación anual](https://comovaespana.es/indicador/renta-nacional-variacion/) | INE, Cuentas Trimestrales no Financieras de los Sectores Institucionales | quarterly | 2000-Q1 | Spain |
| [Renta disponible nacional, variación anual](https://comovaespana.es/indicador/renta-disponible-nacional-variacion/) | INE, Cuentas Trimestrales no Financieras de los Sectores Institucionales | quarterly | 2000-Q1 | Spain |
| [Ahorro bruto del país, variación anual](https://comovaespana.es/indicador/ahorro-nacional-variacion/) | INE, Cuentas Trimestrales no Financieras de los Sectores Institucionales | quarterly | 2000-Q1 | Spain |
| [Capacidad o necesidad de financiación de España](https://comovaespana.es/indicador/capacidad-financiacion-espana/) | INE, Cuentas Trimestrales no Financieras de los Sectores Institucionales | quarterly | 1999-Q1 | Spain |
| [PIB en euros (últimos cuatro trimestres)](https://comovaespana.es/indicador/pib-euros/) | INE, Contabilidad Nacional Trimestral | quarterly | 1995-Q4 | Spain |
| [Consumo de los hogares, variación anual](https://comovaespana.es/indicador/pib-consumo-hogares/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Consumo público, variación anual](https://comovaespana.es/indicador/pib-consumo-publico/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Inversión, variación anual](https://comovaespana.es/indicador/pib-inversion/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Exportaciones, variación anual](https://comovaespana.es/indicador/pib-exportaciones/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Importaciones, variación anual](https://comovaespana.es/indicador/pib-importaciones/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Demanda nacional, variación anual](https://comovaespana.es/indicador/pib-demanda-nacional/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Consumo final, variación anual](https://comovaespana.es/indicador/pib-consumo-final/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Consumo de los hogares en bienes duraderos, variación anual](https://comovaespana.es/indicador/pib-consumo-hogares-duraderos/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Consumo de los hogares en bienes semiduraderos, variación anual](https://comovaespana.es/indicador/pib-consumo-hogares-semiduraderos/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Consumo de los hogares en bienes no duraderos, variación anual](https://comovaespana.es/indicador/pib-consumo-hogares-no-duraderos/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Consumo de los hogares en servicios, variación anual](https://comovaespana.es/indicador/pib-consumo-hogares-servicios/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Consumo de las instituciones sin fines de lucro, variación anual](https://comovaespana.es/indicador/pib-consumo-isflsh/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Consumo público individual, variación anual](https://comovaespana.es/indicador/pib-consumo-publico-individual/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Consumo público colectivo, variación anual](https://comovaespana.es/indicador/pib-consumo-publico-colectivo/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Consumo individual efectivo, variación anual](https://comovaespana.es/indicador/pib-consumo-individual-efectivo/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Formación bruta de capital, variación anual](https://comovaespana.es/indicador/pib-formacion-capital/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Inversión en construcción, variación anual](https://comovaespana.es/indicador/pib-inversion-construccion/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Inversión en vivienda, variación anual](https://comovaespana.es/indicador/pib-inversion-vivienda/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Inversión en otros edificios y obras, variación anual](https://comovaespana.es/indicador/pib-inversion-otras-construcciones/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Inversión en maquinaria y bienes de equipo, variación anual](https://comovaespana.es/indicador/pib-inversion-maquinaria/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Inversión en material de transporte, variación anual](https://comovaespana.es/indicador/pib-inversion-material-transporte/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Inversión en otra maquinaria y equipo, variación anual](https://comovaespana.es/indicador/pib-inversion-otra-maquinaria/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Inversión en recursos biológicos, variación anual](https://comovaespana.es/indicador/pib-inversion-recursos-biologicos/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Inversión en propiedad intelectual, variación anual](https://comovaespana.es/indicador/pib-inversion-propiedad-intelectual/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Exportaciones de bienes, variación anual](https://comovaespana.es/indicador/pib-exportaciones-bienes/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Exportaciones de servicios, variación anual](https://comovaespana.es/indicador/pib-exportaciones-servicios/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Gasto en España de los no residentes, variación anual](https://comovaespana.es/indicador/pib-gasto-no-residentes/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Importaciones de bienes, variación anual](https://comovaespana.es/indicador/pib-importaciones-bienes/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Importaciones de servicios, variación anual](https://comovaespana.es/indicador/pib-importaciones-servicios/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Gasto fuera de España de los residentes, variación anual](https://comovaespana.es/indicador/pib-gasto-residentes-fuera/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Remuneración de los asalariados, variación anual](https://comovaespana.es/indicador/remuneracion-contabilidad-nacional/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Sueldos y salarios en total, variación anual](https://comovaespana.es/indicador/sueldos-contabilidad-nacional/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Cotizaciones sociales de los empleadores, variación anual](https://comovaespana.es/indicador/cotizaciones-contabilidad-nacional/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Excedente bruto de explotación y renta mixta, variación anual](https://comovaespana.es/indicador/excedente-contabilidad-nacional/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Impuestos netos sobre la producción y las importaciones, variación anual](https://comovaespana.es/indicador/impuestos-contabilidad-nacional/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Remuneración de los asalariados de la agricultura, variación anual](https://comovaespana.es/indicador/remuneracion-contabilidad-agricultura/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Remuneración de los asalariados de la industria, variación anual](https://comovaespana.es/indicador/remuneracion-contabilidad-industria/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Remuneración de los asalariados de la industria manufacturera, variación anual](https://comovaespana.es/indicador/remuneracion-contabilidad-industria-manufacturera/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Remuneración de los asalariados de la construcción, variación anual](https://comovaespana.es/indicador/remuneracion-contabilidad-construccion/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Remuneración de los asalariados de los servicios, variación anual](https://comovaespana.es/indicador/remuneracion-contabilidad-servicios/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Remuneración de los asalariados del comercio, el transporte y la hostelería, variación anual](https://comovaespana.es/indicador/remuneracion-contabilidad-comercio-transporte-hosteleria/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Remuneración de los asalariados de la información y las comunicaciones, variación anual](https://comovaespana.es/indicador/remuneracion-contabilidad-informacion-comunicaciones/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Remuneración de los asalariados de las finanzas y los seguros, variación anual](https://comovaespana.es/indicador/remuneracion-contabilidad-financieras/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Remuneración de los asalariados de las actividades inmobiliarias, variación anual](https://comovaespana.es/indicador/remuneracion-contabilidad-inmobiliarias/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Remuneración de los asalariados de las actividades profesionales y administrativas, variación anual](https://comovaespana.es/indicador/remuneracion-contabilidad-profesionales/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Remuneración de los asalariados de la administración pública, la educación y la sanidad, variación anual](https://comovaespana.es/indicador/remuneracion-contabilidad-administracion-publica/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Remuneración de los asalariados del ocio, la cultura y otros servicios, variación anual](https://comovaespana.es/indicador/remuneracion-contabilidad-actividades-artisticas/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Productividad por puesto de trabajo, variación anual](https://comovaespana.es/indicador/productividad-contabilidad-puesto/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Productividad por hora trabajada cada trimestre, variación anual](https://comovaespana.es/indicador/productividad-contabilidad-hora/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Remuneración media por asalariado, variación anual](https://comovaespana.es/indicador/remuneracion-contabilidad-por-asalariado/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Coste laboral unitario, variación anual](https://comovaespana.es/indicador/coste-laboral-unitario/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Inversión total en euros](https://comovaespana.es/indicador/inversion-total-euros/) | INE, Contabilidad Nacional Anual de España | annual | 1995 | Spain |
| [Inversión en vivienda](https://comovaespana.es/indicador/inversion-vivienda/) | INE, Contabilidad Nacional Anual de España | annual | 1995 | Spain |
| [Inversión en otros edificios y obras](https://comovaespana.es/indicador/inversion-otras-construcciones/) | INE, Contabilidad Nacional Anual de España | annual | 1995 | Spain |
| [Inversión en vehículos y material de transporte](https://comovaespana.es/indicador/inversion-material-transporte/) | INE, Contabilidad Nacional Anual de España | annual | 1995 | Spain |
| [Inversión en equipos informáticos y de telecomunicaciones](https://comovaespana.es/indicador/inversion-equipos-tic/) | INE, Contabilidad Nacional Anual de España | annual | 1995 | Spain |
| [Inversión en otra maquinaria y bienes de equipo](https://comovaespana.es/indicador/inversion-otra-maquinaria/) | INE, Contabilidad Nacional Anual de España | annual | 1995 | Spain |
| [Inversión en propiedad intelectual](https://comovaespana.es/indicador/inversion-propiedad-intelectual/) | INE, Contabilidad Nacional Anual de España | annual | 1995 | Spain |
| [Inversión en investigación y desarrollo](https://comovaespana.es/indicador/inversion-investigacion-desarrollo/) | INE, Contabilidad Nacional Anual de España | annual | 1995 | Spain |
| [Inversión en programas informáticos y bases de datos](https://comovaespana.es/indicador/inversion-software/) | INE, Contabilidad Nacional Anual de España | annual | 1995 | Spain |
| [Capital acumulado del país](https://comovaespana.es/indicador/stock-capital-neto/) | INE, Contabilidad Nacional Anual de España | annual | 1995 | Spain |
| [Capital acumulado en viviendas](https://comovaespana.es/indicador/stock-capital-viviendas/) | INE, Contabilidad Nacional Anual de España | annual | 1995 | Spain |
| [Desgaste del capital](https://comovaespana.es/indicador/consumo-capital-fijo/) | INE, Contabilidad Nacional Anual de España | annual | 1995 | Spain |
| [Valor añadido de la agricultura, variación anual](https://comovaespana.es/indicador/vab-agricultura/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Valor añadido de la industria, variación anual](https://comovaespana.es/indicador/vab-industria/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Valor añadido de la industria manufacturera, variación anual](https://comovaespana.es/indicador/vab-industria-manufacturera/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Valor añadido de la construcción, variación anual](https://comovaespana.es/indicador/vab-construccion/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Valor añadido de los servicios, variación anual](https://comovaespana.es/indicador/vab-servicios/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | Spain |
| [Valor añadido del comercio, el transporte y la hostelería, variación anual](https://comovaespana.es/indicador/vab-comercio-transporte-hosteleria/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Valor añadido de la información y las comunicaciones, variación anual](https://comovaespana.es/indicador/vab-informacion-comunicaciones/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Valor añadido de las finanzas y los seguros, variación anual](https://comovaespana.es/indicador/vab-financieras/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Valor añadido de las actividades inmobiliarias, variación anual](https://comovaespana.es/indicador/vab-inmobiliarias/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Valor añadido de las actividades profesionales y administrativas, variación anual](https://comovaespana.es/indicador/vab-profesionales/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Valor añadido de la administración pública, la educación y la sanidad, variación anual](https://comovaespana.es/indicador/vab-administracion-publica/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Valor añadido del ocio, la cultura y otros servicios, variación anual](https://comovaespana.es/indicador/vab-actividades-artisticas/) | INE, Contabilidad Nacional Trimestral | quarterly | 1996-Q1 | EU average, EU countries |
| [Consumo de los hogares](https://comovaespana.es/indicador/consumo-hogares-pib/) | Eurostat; el último año, INE (Contabilidad Nacional Trimestral, suma de los cuatro trimestres) | annual | 1995 | EU average, EU countries |
| [Consumo público](https://comovaespana.es/indicador/consumo-publico-pib/) | Eurostat; el último año, INE (Contabilidad Nacional Trimestral, suma de los cuatro trimestres) | annual | 1995 | EU average, EU countries |
| [Inversión](https://comovaespana.es/indicador/inversion-pib/) | Eurostat; el último año, INE (Contabilidad Nacional Trimestral, suma de los cuatro trimestres) | annual | 1995 | EU average, EU countries |
| [Exportaciones](https://comovaespana.es/indicador/exportaciones-pib/) | Eurostat; el último año, INE (Contabilidad Nacional Trimestral, suma de los cuatro trimestres) | annual | 1995 | EU average, EU countries |
| [Importaciones](https://comovaespana.es/indicador/importaciones-pib/) | Eurostat; el último año, INE (Contabilidad Nacional Trimestral, suma de los cuatro trimestres) | annual | 1995 | EU average, EU countries |
| [Productividad por hora trabajada](https://comovaespana.es/indicador/productividad-hora/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Productividad por hora, variación anual](https://comovaespana.es/indicador/productividad-hora-variacion/) | Eurostat | annual | 1996 | EU average, EU countries |
| [Producción industrial, variación anual](https://comovaespana.es/indicador/produccion-industrial/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial de bienes de consumo, variación anual](https://comovaespana.es/indicador/produccion-industrial-consumo/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial de bienes de consumo duradero, variación anual](https://comovaespana.es/indicador/produccion-industrial-consumo-duradero/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial de bienes de consumo no duradero, variación anual](https://comovaespana.es/indicador/produccion-industrial-consumo-no-duradero/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial de bienes de equipo, variación anual](https://comovaespana.es/indicador/produccion-industrial-equipo/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial de bienes intermedios, variación anual](https://comovaespana.es/indicador/produccion-industrial-intermedios/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial de energía, variación anual](https://comovaespana.es/indicador/produccion-industrial-energia/) | INE, Índice de Producción Industrial | monthly | 1993-01 | Spain |
| [Producción industrial de la industria manufacturera, variación anual](https://comovaespana.es/indicador/produccion-industrial-manufacturera/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial de las industrias extractivas, variación anual](https://comovaespana.es/indicador/produccion-industrial-extractivas/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial de electricidad y gas, variación anual](https://comovaespana.es/indicador/produccion-industrial-electricidad-gas/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial de agua y residuos, variación anual](https://comovaespana.es/indicador/produccion-industrial-agua-residuos/) | INE, Índice de Producción Industrial | monthly | 2012-01 | Spain |
| [Ventas de la industria: otras industrias extractivas (canteras, arena, sal), variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-otras-extractivas/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: alimentación, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-alimentacion/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: bebidas, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-bebidas/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: tabaco, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-tabaco/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: textil, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-textil/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: confección de ropa, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-confeccion/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: cuero y calzado, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-cuero-calzado/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: madera y corcho, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-madera/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: papel, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-papel/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: artes gráficas, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-artes-graficas/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: coquerías y refino de petróleo, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-refino/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: química, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-quimica/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: productos farmacéuticos, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-farmaceutica/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: caucho y plásticos, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-caucho-plasticos/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: minerales no metálicos (cemento, vidrio, cerámica), variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-minerales-no-metalicos/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: metalurgia, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-metalurgia/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: productos metálicos, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-productos-metalicos/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: productos informáticos, electrónicos y ópticos, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-informatica-electronica/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: material y equipo eléctrico, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-material-electrico/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: maquinaria y equipo, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-maquinaria/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: vehículos de motor, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-vehiculos/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: otro material de transporte (barcos, trenes, aviones), variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-otro-transporte/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: muebles, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-muebles/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: otras manufacturas (joyería, juguetes, material médico…), variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-otras-manufactureras/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Ventas de la industria: reparación e instalación de maquinaria, variación anual](https://comovaespana.es/indicador/cifra-negocios-industria-reparacion-maquinaria/) | INE, Índices de Cifras de Negocios en la Industria | monthly | 2003-01 | Spain |
| [Producción industrial: otras industrias extractivas (canteras, arena, sal), variación anual](https://comovaespana.es/indicador/produccion-industrial-otras-extractivas/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: alimentación, variación anual](https://comovaespana.es/indicador/produccion-industrial-alimentacion/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: bebidas, variación anual](https://comovaespana.es/indicador/produccion-industrial-bebidas/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: textil, variación anual](https://comovaespana.es/indicador/produccion-industrial-textil/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: confección de ropa, variación anual](https://comovaespana.es/indicador/produccion-industrial-confeccion/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: cuero y calzado, variación anual](https://comovaespana.es/indicador/produccion-industrial-cuero-calzado/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: madera y corcho, variación anual](https://comovaespana.es/indicador/produccion-industrial-madera/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: papel, variación anual](https://comovaespana.es/indicador/produccion-industrial-papel/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: artes gráficas, variación anual](https://comovaespana.es/indicador/produccion-industrial-artes-graficas/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: coquerías y refino de petróleo, variación anual](https://comovaespana.es/indicador/produccion-industrial-refino/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: química, variación anual](https://comovaespana.es/indicador/produccion-industrial-quimica/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: productos farmacéuticos, variación anual](https://comovaespana.es/indicador/produccion-industrial-farmaceutica/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: caucho y plásticos, variación anual](https://comovaespana.es/indicador/produccion-industrial-caucho-plasticos/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: minerales no metálicos (cemento, vidrio, cerámica), variación anual](https://comovaespana.es/indicador/produccion-industrial-minerales-no-metalicos/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: metalurgia, variación anual](https://comovaespana.es/indicador/produccion-industrial-metalurgia/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: productos metálicos, variación anual](https://comovaespana.es/indicador/produccion-industrial-productos-metalicos/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: productos informáticos, electrónicos y ópticos, variación anual](https://comovaespana.es/indicador/produccion-industrial-informatica-electronica/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: material y equipo eléctrico, variación anual](https://comovaespana.es/indicador/produccion-industrial-material-electrico/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: maquinaria y equipo, variación anual](https://comovaespana.es/indicador/produccion-industrial-maquinaria/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: vehículos de motor, variación anual](https://comovaespana.es/indicador/produccion-industrial-vehiculos/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: otro material de transporte (barcos, trenes, aviones), variación anual](https://comovaespana.es/indicador/produccion-industrial-otro-transporte/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: muebles, variación anual](https://comovaespana.es/indicador/produccion-industrial-muebles/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: otras manufacturas (joyería, juguetes, material médico…), variación anual](https://comovaespana.es/indicador/produccion-industrial-otras-manufactureras/) | INE, Índice de Producción Industrial | monthly | 1993-01 | EU average, EU countries |
| [Producción industrial: reparación e instalación de maquinaria, variación anual](https://comovaespana.es/indicador/produccion-industrial-reparacion-maquinaria/) | INE, Índice de Producción Industrial | monthly | 2003-01 | EU average, EU countries |
| [Producción industrial: captación y distribución de agua, variación anual](https://comovaespana.es/indicador/produccion-industrial-agua/) | INE, Índice de Producción Industrial | monthly | 2012-01 | Spain |
| [Producción industrial regional, variación anual](https://comovaespana.es/indicador/produccion-industrial-territorios/) | INE, Índice de Producción Industrial | monthly | 1976-01 | region |
| [Empresas con especialistas en TIC](https://comovaespana.es/indicador/empresas-especialistas-tic-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2018 | region |
| [Empresas con página web](https://comovaespana.es/indicador/empresas-web-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2018 | region |
| [Empresas que usan redes sociales](https://comovaespana.es/indicador/empresas-medios-sociales-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2018 | region |
| [Empresas que permiten el teletrabajo](https://comovaespana.es/indicador/empresas-teletrabajo-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2021 | region |
| [Empresas que pagan servicios en la nube](https://comovaespana.es/indicador/empresas-cloud-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2018 | region |
| [Microempresas con conexión a internet](https://comovaespana.es/indicador/microempresas-internet-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2017 | region |
| [Microempresas con especialistas en TIC](https://comovaespana.es/indicador/microempresas-especialistas-tic-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2017 | region |
| [Microempresas con página web](https://comovaespana.es/indicador/microempresas-web-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2017 | region |
| [Microempresas que usan redes sociales](https://comovaespana.es/indicador/microempresas-medios-sociales-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2017 | region |
| [Microempresas que pagan servicios en la nube](https://comovaespana.es/indicador/microempresas-cloud-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2017 | region |
| [Microempresas con internet por conexión fija](https://comovaespana.es/indicador/microempresas-conexion-fija-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2021 | region |
| [Microempresas con internet móvil](https://comovaespana.es/indicador/microempresas-banda-ancha-movil-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2021 | region |
| [Microempresas que usan inteligencia artificial](https://comovaespana.es/indicador/microempresas-ia-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2025 | region |
| [Empresas que analizan datos con su propio personal](https://comovaespana.es/indicador/empresas-analitica-datos-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2023 | region |
| [Empresas con programa de gestión integral (ERP)](https://comovaespana.es/indicador/empresas-erp-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2023 | region |
| [Empresas con programa de gestión de clientes (CRM)](https://comovaespana.es/indicador/empresas-crm-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2023 | region |
| [Empresas que usan software de código abierto](https://comovaespana.es/indicador/empresas-software-libre-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2018 | region |
| [Empresas con internet de 1 Gb o más](https://comovaespana.es/indicador/empresas-fibra-1gb-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2020 | region |
| [Personal con dispositivo móvil de empresa](https://comovaespana.es/indicador/personal-dispositivo-movil-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2018 | region |
| [Días de teletrabajo por semana](https://comovaespana.es/indicador/dias-teletrabajo-semana/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2022 | region |
| [Empresas con mujeres entre sus especialistas en TIC](https://comovaespana.es/indicador/empresas-mujeres-especialistas-tic-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2018 | region |
| [Gasto de las empresas en inteligencia artificial](https://comovaespana.es/indicador/gasto-ia-empresas/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2022 | region |
| [Ventas de las empresas por comercio electrónico](https://comovaespana.es/indicador/ventas-comercio-electronico-empresas/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2017 | Spain |
| [Parte de las ventas de las empresas que se hace por comercio electrónico](https://comovaespana.es/indicador/ventas-comercio-electronico-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2017 | Spain |
| [Empresas que compran por internet](https://comovaespana.es/indicador/empresas-compran-internet-pct/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2017 | Spain |
| [Gasto de las empresas en seguridad informática](https://comovaespana.es/indicador/gasto-seguridad-tic-empresas/) | INE, Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas | annual | 2022 | Spain |
| [Ocupados en sectores de alta tecnología](https://comovaespana.es/indicador/ocupados-alta-tecnologia/) | INE, Indicadores de Alta Tecnología | annual | 2015 | Spain |
| [Ocupados en alta tecnología sobre el total](https://comovaespana.es/indicador/ocupados-alta-tecnologia-pct/) | INE, Indicadores de Alta Tecnología | annual | 2015 | Spain |
| [Empresas de alta tecnología](https://comovaespana.es/indicador/empresas-alta-tecnologia/) | INE, Indicadores de Alta Tecnología | annual | 2019 | Spain |
| [Cifra de negocios de la alta tecnología](https://comovaespana.es/indicador/cifra-negocios-alta-tecnologia/) | INE, Indicadores de Alta Tecnología | annual | 2019 | Spain |
| [Exportaciones de productos de alta tecnología](https://comovaespana.es/indicador/exportaciones-alta-tecnologia/) | INE, Indicadores de Alta Tecnología | annual | 2015 | Spain |
| [Tasa de cobertura del comercio de alta tecnología](https://comovaespana.es/indicador/tasa-cobertura-alta-tecnologia/) | INE, Indicadores de Alta Tecnología | annual | 2015 | Spain |
| [Gasto en I+D en biotecnología](https://comovaespana.es/indicador/gasto-id-biotecnologia/) | INE, Estadística sobre el Uso de Biotecnología | annual | 2009 | Spain |
| [Personal en I+D en biotecnología](https://comovaespana.es/indicador/personal-id-biotecnologia/) | INE, Estadística sobre el Uso de Biotecnología | annual | 2009 | Spain |
| [Investigadores en biotecnología](https://comovaespana.es/indicador/investigadores-biotecnologia/) | INE, Estadística sobre el Uso de Biotecnología | annual | 2009 | Spain |
| [Ocupados en el sector TIC](https://comovaespana.es/indicador/ocupados-sector-tic/) | INE, Indicadores del Sector TIC | annual | 2003 | Spain |
| [Empresas del sector TIC](https://comovaespana.es/indicador/empresas-sector-tic/) | INE, Indicadores del Sector TIC | annual | 2003 | Spain |
| [Cifra de negocios del sector TIC](https://comovaespana.es/indicador/cifra-negocios-sector-tic/) | INE, Indicadores del Sector TIC | annual | 2003 | Spain |
| [Valor añadido del sector TIC](https://comovaespana.es/indicador/valor-anadido-sector-tic/) | INE, Indicadores del Sector TIC | annual | 2003 | Spain |
| [Gasto en I+D del sector TIC](https://comovaespana.es/indicador/gasto-id-sector-tic/) | INE, Indicadores del Sector TIC | annual | 2003 | Spain |
| [Personal en I+D del sector TIC](https://comovaespana.es/indicador/personal-id-sector-tic/) | INE, Indicadores del Sector TIC | annual | 2003 | Spain |
| [Investigadores del sector TIC](https://comovaespana.es/indicador/investigadores-sector-tic/) | INE, Indicadores del Sector TIC | annual | 2003 | Spain |
| [Empresas del sector TIC que hacen I+D](https://comovaespana.es/indicador/empresas-id-sector-tic/) | INE, Indicadores del Sector TIC | annual | 2003 | Spain |
| [Coste salarial por hora en el sector TIC](https://comovaespana.es/indicador/coste-salarial-hora-sector-tic/) | INE, Indicadores del Sector TIC | annual | 2008 | Spain |
| [Coste salarial por trabajador y mes en el sector TIC](https://comovaespana.es/indicador/coste-salarial-mes-sector-tic/) | INE, Indicadores del Sector TIC | annual | 2008 | Spain |
| [Producción de bienes TIC](https://comovaespana.es/indicador/produccion-bienes-tic/) | INE, Indicadores del Sector TIC | annual | 2008 | Spain |
| [Exportaciones de bienes TIC](https://comovaespana.es/indicador/exportaciones-bienes-tic/) | INE, Indicadores del Sector TIC | annual | 2017 | Spain |
| [Importaciones de bienes TIC](https://comovaespana.es/indicador/importaciones-bienes-tic/) | INE, Indicadores del Sector TIC | annual | 2017 | Spain |
| [Saldo comercial de bienes TIC](https://comovaespana.es/indicador/saldo-comercial-bienes-tic/) | INE, Indicadores del Sector TIC | annual | 2008 | Spain |
| [Peso de la economía social en la economía](https://comovaespana.es/indicador/economia-social-vab-pct/) | INE, Cuenta satélite de la economía social | annual | 2019 | Spain |
| [Contenido importado de las exportaciones](https://comovaespana.es/indicador/contenido-importado-exportaciones/) | INE, Panel de Indicadores de Comercio Internacional de Valor Añadido | annual | 2010 | Spain |
| [Índice de competitividad con la zona euro (precios de consumo)](https://comovaespana.es/indicador/competitividad-precios-zona-euro/) | Banco de España, Boletín Estadístico (cuadro 20.6) | monthly | 1998-01 | Spain |
| [Índice de competitividad con los países desarrollados (precios de consumo)](https://comovaespana.es/indicador/competitividad-precios-desarrollados/) | Banco de España, Boletín Estadístico (cuadro 20.7) | monthly | 1998-01 | Spain |

</details>

<details><summary><b>Businesses and households</b> (755)</summary>

| Indicator | Source | Frequency | Since | Also by |
|---|---|---|---|---|
| [Cuentas de cotización de empresas en la Seguridad Social](https://comovaespana.es/indicador/empresas-inscritas-ss/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 1994-01 | Spain |
| [Cuentas de cotización de empresas en la agricultura](https://comovaespana.es/indicador/cuentas-cotizacion-agricultura/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en la industria](https://comovaespana.es/indicador/cuentas-cotizacion-industria/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en la construcción](https://comovaespana.es/indicador/cuentas-cotizacion-construccion/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en el comercio](https://comovaespana.es/indicador/cuentas-cotizacion-comercio/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en el transporte](https://comovaespana.es/indicador/cuentas-cotizacion-transporte/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en la hostelería](https://comovaespana.es/indicador/cuentas-cotizacion-hosteleria/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en información y comunicaciones](https://comovaespana.es/indicador/cuentas-cotizacion-informacion-comunicaciones/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en banca y seguros](https://comovaespana.es/indicador/cuentas-cotizacion-financieras/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en actividades inmobiliarias](https://comovaespana.es/indicador/cuentas-cotizacion-inmobiliarias/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/cuentas-cotizacion-profesionales/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/cuentas-cotizacion-administrativas/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en la Administración pública](https://comovaespana.es/indicador/cuentas-cotizacion-administracion-publica/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en la educación](https://comovaespana.es/indicador/cuentas-cotizacion-educacion/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en la sanidad y los servicios sociales](https://comovaespana.es/indicador/cuentas-cotizacion-sanidad-servicios-sociales/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en actividades artísticas, recreativas y deportivas](https://comovaespana.es/indicador/cuentas-cotizacion-actividades-artisticas/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en otros servicios](https://comovaespana.es/indicador/cuentas-cotizacion-otros-servicios/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Cuentas de cotización de empresas en los hogares](https://comovaespana.es/indicador/cuentas-cotizacion-hogares/) | Seguridad Social, códigos de cuenta de cotización (banco de datos) | monthly | 2009-01 | Spain |
| [Capital de las empresas creadas](https://comovaespana.es/indicador/capital-sociedades-creadas/) | INE, Estadística de Sociedades Mercantiles | monthly | 1995-01 | region |
| [Empresas que amplían capital](https://comovaespana.es/indicador/sociedades-amplian-capital/) | INE, Estadística de Sociedades Mercantiles | monthly | 1995-01 | region |
| [Capital de las ampliaciones de empresas](https://comovaespana.es/indicador/capital-ampliaciones/) | INE, Estadística de Sociedades Mercantiles | monthly | 1995-01 | region |
| [Empresas que reducen capital](https://comovaespana.es/indicador/sociedades-reducen-capital/) | INE, Estadística de Sociedades Mercantiles | monthly | 1995-01 | region |
| [Capital de las reducciones de empresas](https://comovaespana.es/indicador/capital-reducciones/) | INE, Estadística de Sociedades Mercantiles | monthly | 1995-01 | region |
| [Empresas creadas menos disueltas en la agricultura, la ganadería y la pesca](https://comovaespana.es/indicador/saldo-sociedades-agricultura/) | INE, Estadística de Sociedades Mercantiles | monthly | 2012-01 | Spain |
| [Empresas creadas menos disueltas en la industria y la energía](https://comovaespana.es/indicador/saldo-sociedades-industria-energia/) | INE, Estadística de Sociedades Mercantiles | monthly | 2012-01 | Spain |
| [Empresas creadas menos disueltas en la construcción](https://comovaespana.es/indicador/saldo-sociedades-construccion/) | INE, Estadística de Sociedades Mercantiles | monthly | 2012-01 | Spain |
| [Empresas creadas menos disueltas en el comercio](https://comovaespana.es/indicador/saldo-sociedades-comercio/) | INE, Estadística de Sociedades Mercantiles | monthly | 2012-01 | Spain |
| [Empresas creadas menos disueltas en el transporte y el almacenamiento](https://comovaespana.es/indicador/saldo-sociedades-transporte/) | INE, Estadística de Sociedades Mercantiles | monthly | 2012-01 | Spain |
| [Empresas creadas menos disueltas en la hostelería](https://comovaespana.es/indicador/saldo-sociedades-hosteleria/) | INE, Estadística de Sociedades Mercantiles | monthly | 2012-01 | Spain |
| [Empresas creadas menos disueltas en la información y las comunicaciones](https://comovaespana.es/indicador/saldo-sociedades-informacion-comunicaciones/) | INE, Estadística de Sociedades Mercantiles | monthly | 2012-01 | Spain |
| [Empresas creadas menos disueltas en las inmobiliarias, las finanzas y los seguros](https://comovaespana.es/indicador/saldo-sociedades-inmobiliarias-financieras/) | INE, Estadística de Sociedades Mercantiles | monthly | 2012-01 | Spain |
| [Empresas creadas menos disueltas en las actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/saldo-sociedades-profesionales/) | INE, Estadística de Sociedades Mercantiles | monthly | 2012-01 | Spain |
| [Empresas creadas menos disueltas en las actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/saldo-sociedades-administrativas/) | INE, Estadística de Sociedades Mercantiles | monthly | 2012-01 | Spain |
| [Empresas creadas menos disueltas en el resto de servicios](https://comovaespana.es/indicador/saldo-sociedades-resto-servicios/) | INE, Estadística de Sociedades Mercantiles | monthly | 2012-01 | Spain |
| [Empresas creadas](https://comovaespana.es/indicador/sociedades-creadas/) | INE, Estadística de Sociedades Mercantiles | monthly | 1995-01 | region |
| [Turistas internacionales](https://comovaespana.es/indicador/turistas-extranjeros/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Visitantes internacionales](https://comovaespana.es/indicador/turistas-internacionales/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Rentabilidad de los fondos propios de las empresas](https://comovaespana.es/indicador/rentabilidad-recursos-propios/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Coste de la deuda de las empresas](https://comovaespana.es/indicador/coste-financiacion-empresas/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Margen de explotación de las empresas grandes](https://comovaespana.es/indicador/margen-explotacion-empresas/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Rentabilidad de las empresas de la energía](https://comovaespana.es/indicador/rentabilidad-empresas-energia/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1997-Q1 | Spain |
| [Rentabilidad de las empresas de la industria](https://comovaespana.es/indicador/rentabilidad-empresas-industria/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1997-Q1 | Spain |
| [Rentabilidad de las empresas de los servicios](https://comovaespana.es/indicador/rentabilidad-empresas-servicios/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Rentabilidad de las empresas del comercio y la hostelería](https://comovaespana.es/indicador/rentabilidad-empresas-comercio-hosteleria/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Rentabilidad de las empresas del transporte](https://comovaespana.es/indicador/rentabilidad-empresas-transporte/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Rentabilidad de las empresas de información y comunicaciones](https://comovaespana.es/indicador/rentabilidad-empresas-informacion-comunicaciones/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Rentabilidad de las empresas de más de 250 empleados](https://comovaespana.es/indicador/rentabilidad-empresas-grandes/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Rentabilidad de las empresas de 50 a 250 empleados](https://comovaespana.es/indicador/rentabilidad-empresas-medianas/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Valor de la producción de las grandes empresas (variación anual)](https://comovaespana.es/indicador/produccion-grandes-empresas-variacion/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Valor añadido de las grandes empresas (variación anual)](https://comovaespana.es/indicador/valor-anadido-grandes-empresas-variacion/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Gastos de personal de las grandes empresas (variación anual)](https://comovaespana.es/indicador/gastos-personal-grandes-empresas-variacion/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Trabajadores de las grandes empresas (variación anual)](https://comovaespana.es/indicador/empleo-grandes-empresas-variacion/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Sueldo medio en las grandes empresas (variación anual)](https://comovaespana.es/indicador/salario-medio-grandes-empresas-variacion/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Beneficio bruto de explotación de las grandes empresas (variación anual)](https://comovaespana.es/indicador/resultado-bruto-grandes-empresas-variacion/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Intereses que pagan las grandes empresas (variación anual)](https://comovaespana.es/indicador/gastos-financieros-grandes-empresas-variacion/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Beneficio ordinario de las grandes empresas (variación anual)](https://comovaespana.es/indicador/beneficio-ordinario-grandes-empresas-variacion/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Valor de la producción de las empresas (variación anual)](https://comovaespana.es/indicador/produccion-empresas-variacion/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Valor añadido de las empresas (variación anual)](https://comovaespana.es/indicador/vab-empresas-variacion/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Valor añadido de las empresas industriales (variación anual)](https://comovaespana.es/indicador/vab-empresas-industria-variacion/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Gastos de personal de las empresas (variación anual)](https://comovaespana.es/indicador/gastos-personal-empresas-variacion/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Trabajadores de las empresas (variación anual)](https://comovaespana.es/indicador/empleo-empresas-variacion/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Trabajadores de las empresas industriales (variación anual)](https://comovaespana.es/indicador/empleo-empresas-industria-variacion/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Sueldo medio en las empresas (variación anual)](https://comovaespana.es/indicador/salario-medio-empresas-variacion/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Sueldo medio en las empresas industriales (variación anual)](https://comovaespana.es/indicador/salario-medio-empresas-industria-variacion/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Beneficio bruto de explotación de las empresas (variación anual)](https://comovaespana.es/indicador/resultado-bruto-empresas-variacion/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Beneficio bruto de explotación de las empresas industriales (variación anual)](https://comovaespana.es/indicador/resultado-bruto-empresas-industria-variacion/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Intereses que pagan las empresas (variación anual)](https://comovaespana.es/indicador/gastos-financieros-empresas-variacion/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Beneficio ordinario de las empresas (variación anual)](https://comovaespana.es/indicador/beneficio-ordinario-empresas-variacion/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Beneficio ordinario de las empresas industriales (variación anual)](https://comovaespana.es/indicador/beneficio-ordinario-empresas-industria-variacion/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Beneficio bruto sobre el valor añadido de las empresas](https://comovaespana.es/indicador/peso-beneficio-valor-anadido/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Beneficio bruto sobre el valor añadido de las empresas de la energía](https://comovaespana.es/indicador/peso-beneficio-valor-anadido-energia/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Beneficio bruto sobre el valor añadido de las empresas de la industria](https://comovaespana.es/indicador/peso-beneficio-valor-anadido-industria/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Beneficio bruto sobre el valor añadido de las empresas del comercio y la hostelería](https://comovaespana.es/indicador/peso-beneficio-valor-anadido-comercio-hosteleria/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Beneficio bruto sobre el valor añadido de las empresas de información y comunicaciones](https://comovaespana.es/indicador/peso-beneficio-valor-anadido-informacion-comunicaciones/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Beneficio bruto sobre el valor añadido de las empresas de más de 250 empleados](https://comovaespana.es/indicador/peso-beneficio-valor-anadido-grandes/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Beneficio bruto sobre el valor añadido de las empresas de 50 a 250 empleados](https://comovaespana.es/indicador/peso-beneficio-valor-anadido-medianas/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Beneficio bruto sobre el valor añadido de las empresas de menos de 50 empleados](https://comovaespana.es/indicador/peso-beneficio-valor-anadido-pequenas/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Rentabilidad de las empresas (todas las sociedades, cuentas anuales)](https://comovaespana.es/indicador/rentabilidad-empresas-anual/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Rentabilidad de las empresas de menos de 50 empleados](https://comovaespana.es/indicador/rentabilidad-empresas-pequenas/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Coste de la deuda de las empresas (todas las sociedades, cuentas anuales)](https://comovaespana.es/indicador/coste-financiacion-empresas-anual/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Coste de la deuda de las empresas de menos de 50 empleados](https://comovaespana.es/indicador/coste-financiacion-empresas-pequenas/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Rentabilidad de los fondos propios de las empresas (todas las sociedades, cuentas anuales)](https://comovaespana.es/indicador/rentabilidad-recursos-propios-anual/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Rentabilidad de los fondos propios de las empresas de menos de 50 empleados](https://comovaespana.es/indicador/rentabilidad-recursos-propios-pequenas/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Margen de explotación de las empresas (todas las sociedades, cuentas anuales)](https://comovaespana.es/indicador/margen-explotacion-empresas-anual/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Margen de explotación de las empresas de menos de 50 empleados](https://comovaespana.es/indicador/margen-explotacion-empresas-pequenas/) | Banco de España, Central de Balances Integrada (Boletín Estadístico, capítulo 15) | annual | 1997 | Spain |
| [Rentabilidad de las empresas de otros servicios](https://comovaespana.es/indicador/rentabilidad-empresas-otros-servicios/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Rentabilidad de los fondos propios de las empresas de la energía](https://comovaespana.es/indicador/rentabilidad-recursos-propios-energia/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1997-Q1 | Spain |
| [Rentabilidad de los fondos propios de las empresas de la industria](https://comovaespana.es/indicador/rentabilidad-recursos-propios-industria/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1997-Q1 | Spain |
| [Rentabilidad de los fondos propios de las empresas de los servicios](https://comovaespana.es/indicador/rentabilidad-recursos-propios-servicios/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Rentabilidad de los fondos propios de las empresas del comercio y la hostelería](https://comovaespana.es/indicador/rentabilidad-recursos-propios-comercio-hosteleria/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Rentabilidad de los fondos propios de las empresas del transporte](https://comovaespana.es/indicador/rentabilidad-recursos-propios-transporte/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Rentabilidad de los fondos propios de las empresas de información y comunicaciones](https://comovaespana.es/indicador/rentabilidad-recursos-propios-informacion-comunicaciones/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Rentabilidad de los fondos propios de las empresas de otros servicios](https://comovaespana.es/indicador/rentabilidad-recursos-propios-otros-servicios/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Rentabilidad de los fondos propios de las empresas de más de 250 empleados](https://comovaespana.es/indicador/rentabilidad-recursos-propios-grandes/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Rentabilidad de los fondos propios de las empresas de 50 a 250 empleados](https://comovaespana.es/indicador/rentabilidad-recursos-propios-medianas/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Coste de la deuda de las empresas de la energía](https://comovaespana.es/indicador/coste-financiacion-empresas-energia/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1997-Q1 | Spain |
| [Coste de la deuda de las empresas de la industria](https://comovaespana.es/indicador/coste-financiacion-empresas-industria/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1997-Q1 | Spain |
| [Coste de la deuda de las empresas de los servicios](https://comovaespana.es/indicador/coste-financiacion-empresas-servicios/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Coste de la deuda de las empresas del comercio y la hostelería](https://comovaespana.es/indicador/coste-financiacion-empresas-comercio-hosteleria/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Coste de la deuda de las empresas del transporte](https://comovaespana.es/indicador/coste-financiacion-empresas-transporte/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Coste de la deuda de las empresas de información y comunicaciones](https://comovaespana.es/indicador/coste-financiacion-empresas-informacion-comunicaciones/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Coste de la deuda de las empresas de otros servicios](https://comovaespana.es/indicador/coste-financiacion-empresas-otros-servicios/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Coste de la deuda de las empresas de más de 250 empleados](https://comovaespana.es/indicador/coste-financiacion-empresas-grandes/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Coste de la deuda de las empresas de 50 a 250 empleados](https://comovaespana.es/indicador/coste-financiacion-empresas-medianas/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Margen de explotación de las empresas de la energía](https://comovaespana.es/indicador/margen-explotacion-empresas-energia/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Margen de explotación de las empresas de la industria](https://comovaespana.es/indicador/margen-explotacion-empresas-industria/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Margen de explotación de las empresas de los servicios](https://comovaespana.es/indicador/margen-explotacion-empresas-servicios/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Margen de explotación de las empresas del comercio y la hostelería](https://comovaespana.es/indicador/margen-explotacion-empresas-comercio-hosteleria/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Margen de explotación de las empresas del transporte](https://comovaespana.es/indicador/margen-explotacion-empresas-transporte/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Margen de explotación de las empresas de información y comunicaciones](https://comovaespana.es/indicador/margen-explotacion-empresas-informacion-comunicaciones/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Margen de explotación de las empresas de otros servicios](https://comovaespana.es/indicador/margen-explotacion-empresas-otros-servicios/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Margen de explotación de las empresas de más de 250 empleados](https://comovaespana.es/indicador/margen-explotacion-empresas-grandes/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Margen de explotación de las empresas de 50 a 250 empleados](https://comovaespana.es/indicador/margen-explotacion-empresas-medianas/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, capítulo 15) | quarterly | 1994-Q1 | Spain |
| [Número de empresas de la construcción](https://comovaespana.es/indicador/empresas-construccion/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Número de empresas de construcción de edificios](https://comovaespana.es/indicador/empresas-construccion-edificios/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Número de empresas de ingeniería civil](https://comovaespana.es/indicador/empresas-construccion-ingenieria-civil/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Número de empresas de construcción especializada](https://comovaespana.es/indicador/empresas-construccion-especializada/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Personas que trabajan en las empresas de la construcción](https://comovaespana.es/indicador/personal-empresas-construccion/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | region |
| [Personas que trabajan en las empresas de construcción de edificios](https://comovaespana.es/indicador/personal-empresas-construccion-edificios/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | region |
| [Personas que trabajan en las empresas de ingeniería civil](https://comovaespana.es/indicador/personal-empresas-construccion-ingenieria-civil/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | region |
| [Personas que trabajan en las empresas de construcción especializada](https://comovaespana.es/indicador/personal-empresas-construccion-especializada/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | region |
| [Facturación anual de las empresas de la construcción](https://comovaespana.es/indicador/facturacion-construccion/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | region |
| [Facturación anual de las empresas de construcción de edificios](https://comovaespana.es/indicador/facturacion-construccion-edificios/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | region |
| [Facturación anual de las empresas de ingeniería civil](https://comovaespana.es/indicador/facturacion-construccion-ingenieria-civil/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | region |
| [Facturación anual de las empresas de construcción especializada](https://comovaespana.es/indicador/facturacion-construccion-especializada/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | region |
| [Valor añadido de las empresas de la construcción](https://comovaespana.es/indicador/valor-anadido-construccion/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Valor añadido de las empresas de construcción de edificios](https://comovaespana.es/indicador/valor-anadido-construccion-edificios/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Valor añadido de las empresas de ingeniería civil](https://comovaespana.es/indicador/valor-anadido-construccion-ingenieria-civil/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Valor añadido de las empresas de construcción especializada](https://comovaespana.es/indicador/valor-anadido-construccion-especializada/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Valor añadido por persona en las empresas de la construcción](https://comovaespana.es/indicador/productividad-construccion/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Valor añadido por persona en las empresas de construcción de edificios](https://comovaespana.es/indicador/productividad-construccion-edificios/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Valor añadido por persona en las empresas de ingeniería civil](https://comovaespana.es/indicador/productividad-construccion-ingenieria-civil/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Valor añadido por persona en las empresas de construcción especializada](https://comovaespana.es/indicador/productividad-construccion-especializada/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Inversión de las empresas de la construcción](https://comovaespana.es/indicador/inversion-empresas-construccion/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Gastos de personal de las empresas de la construcción](https://comovaespana.es/indicador/gastos-personal-construccion/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Excedente bruto de explotación de la construcción](https://comovaespana.es/indicador/excedente-bruto-construccion/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Mujeres en la plantilla de las empresas de la construcción](https://comovaespana.es/indicador/mujeres-construccion-pct/) | INE, Estadística Estructural de Empresas: Sector Construcción | annual | 2024 | Spain |
| [Residentes en España que viajan a Francia](https://comovaespana.es/indicador/turistas-a-francia/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | region |
| [Residentes en España que viajan a Portugal](https://comovaespana.es/indicador/turistas-a-portugal/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | region |
| [Residentes en España que viajan a Italia](https://comovaespana.es/indicador/turistas-a-italia/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | region |
| [Residentes en España que viajan al Reino Unido](https://comovaespana.es/indicador/turistas-a-reino-unido/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | region |
| [Residentes en España que viajan a Alemania](https://comovaespana.es/indicador/turistas-a-alemania/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | region |
| [Residentes en España que viajan a Marruecos](https://comovaespana.es/indicador/turistas-a-marruecos/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | region |
| [Residentes en España que viajan a Andorra](https://comovaespana.es/indicador/turistas-a-andorra/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | region |
| [Residentes en España que viajan a los Países Bajos](https://comovaespana.es/indicador/turistas-a-paises-bajos/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | region |
| [Residentes en España que viajan a Bélgica](https://comovaespana.es/indicador/turistas-a-belgica/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | region |
| [Residentes en España que viajan a Estados Unidos](https://comovaespana.es/indicador/turistas-a-estados-unidos/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | region |
| [Residentes en España que viajan a Gibraltar](https://comovaespana.es/indicador/turistas-a-gibraltar/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | region |
| [Residentes en España que viajan a otros países de la UE](https://comovaespana.es/indicador/turistas-a-ue/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | region |
| [Renta agraria](https://comovaespana.es/indicador/renta-agraria/) | Ministerio de Agricultura, Pesca y Alimentación, Cuentas Económicas de la Agricultura | annual | 1990 | region |
| [Precio de la tierra agraria](https://comovaespana.es/indicador/precio-tierra/) | Ministerio de Agricultura, Pesca y Alimentación, Encuesta de Precios de la Tierra | annual | 2020 | region |
| [Cerdos en las granjas](https://comovaespana.es/indicador/cabezas-porcino/) | Ministerio de Agricultura, Pesca y Alimentación, Encuestas ganaderas | half-yearly | 2010-05 | region, province |
| [Vacas y terneros](https://comovaespana.es/indicador/cabezas-bovino/) | Ministerio de Agricultura, Pesca y Alimentación, Encuestas ganaderas | half-yearly | 2010-05 | region, province |
| [Ovejas](https://comovaespana.es/indicador/cabezas-ovino/) | Ministerio de Agricultura, Pesca y Alimentación, Encuestas ganaderas | annual | 2010-11 | region, province |
| [Cabras](https://comovaespana.es/indicador/cabezas-caprino/) | Ministerio de Agricultura, Pesca y Alimentación, Encuestas ganaderas | annual | 2010-11 | region, province |
| [Importe jugado en línea](https://comovaespana.es/indicador/dgoj-importe/) | DGOJ, mercado de juego en línea de ámbito estatal | monthly | 2013-01 | Spain |
| [Margen bruto del juego en línea](https://comovaespana.es/indicador/dgoj-margen/) | DGOJ, mercado de juego en línea de ámbito estatal | monthly | 2013-01 | Spain |
| [Cuentas activas de juego en línea](https://comovaespana.es/indicador/dgoj-activas/) | DGOJ, mercado de juego en línea de ámbito estatal | monthly | 2013-01 | Spain |
| [Cuentas nuevas de juego en línea](https://comovaespana.es/indicador/dgoj-nuevas/) | DGOJ, mercado de juego en línea de ámbito estatal | monthly | 2013-01 | Spain |
| [Depósitos en cuentas de juego en línea](https://comovaespana.es/indicador/dgoj-depositos/) | DGOJ, mercado de juego en línea de ámbito estatal | monthly | 2013-01 | Spain |
| [Retiradas de cuentas de juego en línea](https://comovaespana.es/indicador/dgoj-retiradas/) | DGOJ, mercado de juego en línea de ámbito estatal | monthly | 2013-01 | Spain |
| [Gasto en marketing de juego en línea](https://comovaespana.es/indicador/dgoj-marketing/) | DGOJ, mercado de juego en línea de ámbito estatal | monthly | 2013-01 | Spain |
| [Pólizas de seguro agrario contratadas](https://comovaespana.es/indicador/enesa-polizas/) | ENESA, seguro agrario con datos de Agroseguro | annual | 2021 | Spain |
| [Superficie con seguro agrario](https://comovaespana.es/indicador/enesa-superficie/) | ENESA, seguro agrario con datos de Agroseguro | annual | 2021 | Spain |
| [Capital asegurado por el seguro agrario](https://comovaespana.es/indicador/enesa-capital/) | ENESA, seguro agrario con datos de Agroseguro | annual | 2021 | Spain |
| [Indemnizaciones del seguro agrario](https://comovaespana.es/indicador/enesa-indemnizaciones/) | ENESA, seguro agrario con datos de Agroseguro | annual | 2021 | Spain |
| [Bibliotecas censadas](https://comovaespana.es/indicador/bibliotecas-censo/) | Ministerio de Cultura, Estadística de Bibliotecas | annual | 2020 | region |
| [Visitas en sala a bibliotecas](https://comovaespana.es/indicador/bibliotecas-visitas/) | Ministerio de Cultura, Estadística de Bibliotecas | annual | 2020 | region |
| [Préstamos domiciliarios de libros impresos](https://comovaespana.es/indicador/bibliotecas-prestamos/) | Ministerio de Cultura, Estadística de Bibliotecas | annual | 2020 | region |
| [Películas estrenadas en cines](https://comovaespana.es/indicador/cine-estrenos/) | ICAA, estadística de cinematografía de CULTURAbase | annual | 2000 | Spain |
| [Recaudación de los cines](https://comovaespana.es/indicador/cine-recaudacion/) | ICAA, estadística de cinematografía de CULTURAbase | annual | 2000 | Spain |
| [Recaudación media por espectador de cine](https://comovaespana.es/indicador/cine-media/) | ICAA, estadística de cinematografía de CULTURAbase | annual | 2020 | Spain |
| [Licencias deportivas federadas femeninas](https://comovaespana.es/indicador/licencias-mujeres/) | Consejo Superior de Deportes, licencias por sexo en DEPORTEbase | annual | 2009 | region |
| [Cosecha de trigo](https://comovaespana.es/indicador/cosecha-trigo/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Cosecha de cebada](https://comovaespana.es/indicador/cosecha-cebada/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Cosecha de maíz](https://comovaespana.es/indicador/cosecha-maiz/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Cosecha de arroz](https://comovaespana.es/indicador/cosecha-arroz/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Cosecha de patatas](https://comovaespana.es/indicador/cosecha-patatas/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Cosecha de remolacha azucarera](https://comovaespana.es/indicador/cosecha-remolacha/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Cosecha de pipas de girasol](https://comovaespana.es/indicador/cosecha-girasol/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Cosecha de aceitunas](https://comovaespana.es/indicador/cosecha-aceitunas/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Cosecha de uva](https://comovaespana.es/indicador/cosecha-uva/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Cosecha de cítricos](https://comovaespana.es/indicador/cosecha-citricos/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Cosecha de tomates](https://comovaespana.es/indicador/cosecha-tomates/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Cosecha de fruta (sin cítricos, uva ni fresas)](https://comovaespana.es/indicador/cosecha-fruta/) | Eurostat | annual | 2015 | EU average, EU countries |
| [Carne de cerdo producida en los mataderos](https://comovaespana.es/indicador/carne-porcino/) | Eurostat | annual | 1986 | EU average, EU countries |
| [Carne de vacuno producida en los mataderos](https://comovaespana.es/indicador/carne-bovino/) | Eurostat | annual | 1986 | EU average, EU countries |
| [Carne de cordero y oveja producida en los mataderos](https://comovaespana.es/indicador/carne-ovino/) | Eurostat | annual | 1986 | EU average, EU countries |
| [Carne de cabra y cabrito producida en los mataderos](https://comovaespana.es/indicador/carne-caprino/) | Eurostat | annual | 1986 | EU average, EU countries |
| [Carne de pollo y otras aves producida en los mataderos](https://comovaespana.es/indicador/carne-aves/) | Eurostat | annual | 1986 | EU countries |
| [Leche de vaca recogida por las industrias lácteas](https://comovaespana.es/indicador/leche-recogida/) | Eurostat | monthly | 1986-01 | EU countries |
| [Pescado y marisco criado en acuicultura](https://comovaespana.es/indicador/acuicultura/) | Eurostat | annual | 2008 | EU average, EU countries |
| [Pescado desembarcado en los puertos españoles](https://comovaespana.es/indicador/desembarques-pesca/) | Eurostat | annual | 2000 | EU countries |
| [Barcos de pesca](https://comovaespana.es/indicador/flota-pesquera/) | Eurostat | annual | 1990 | EU countries |
| [Potencia de la flota pesquera](https://comovaespana.es/indicador/flota-pesquera-potencia/) | Eurostat | annual | 1990 | EU countries |
| [Abonos nitrogenados usados en el campo](https://comovaespana.es/indicador/fertilizantes-nitrogeno/) | Eurostat | annual | 2000 | EU countries |
| [Abonos fosfatados usados en el campo](https://comovaespana.es/indicador/fertilizantes-fosforo/) | Eurostat | annual | 2000 | EU countries |
| [Afiliación de autónomos al RETA el último día del mes](https://comovaespana.es/indicador/autonomos/) | Seguridad Social (el último mes, de su banco de datos; la serie larga, vía Banco de España) | monthly | 1982-01 | Spain |
| [Ventas de las empresas, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas agrarias y pesqueras, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-agricultura/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas de la industria, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-industria/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas de la industria manufacturera, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-industria-manufacturera/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas de fabricación de vehículos y transporte, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-material-transporte/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas químicas y farmacéuticas, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-quimica-farmacia/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas de alimentos, bebidas y tabaco, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-alimentacion/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas textiles, de ropa y de calzado, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-textil/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas de la construcción, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-construccion/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas inmobiliarias, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-inmobiliarias/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas de comercio, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-comercio/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas de comercio al por mayor, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-comercio-mayor/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas de comercio minorista, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-comercio-minorista/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas de transporte y almacenamiento, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-transporte/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas de información y comunicaciones, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-informacion-comunicaciones/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas de servicios a otras empresas, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-servicios-empresas/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas de hostelería, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-hosteleria/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas de servicios sociales y culturales, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-servicios-sociales-culturales/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas agrarias y pesqueras, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-agricultura/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas de la industria, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-industria/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas de la industria manufacturera, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-industria-manufacturera/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas de fabricación de vehículos y transporte, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-material-transporte/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas químicas y farmacéuticas, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-quimica-farmacia/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas de alimentos, bebidas y tabaco, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-alimentacion/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas textiles, de ropa y de calzado, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-textil/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas de la construcción, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-construccion/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas inmobiliarias, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-inmobiliarias/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas de comercio, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-comercio/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas de comercio al por mayor, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-comercio-mayor/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas de comercio minorista, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-comercio-minorista/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas de transporte y almacenamiento, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-transporte/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas de información y comunicaciones, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-informacion-comunicaciones/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas de servicios a otras empresas, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-servicios-empresas/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas de hostelería, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-hosteleria/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Trabajadores de las empresas de servicios sociales y culturales, según Hacienda](https://comovaespana.es/indicador/trabajadores-empresas-hacienda-servicios-sociales-culturales/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas agrarias y pesqueras, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-agricultura/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas de la industria, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-industria/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas de la industria manufacturera, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-industria-manufacturera/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas de fabricación de vehículos y transporte, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-material-transporte/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas químicas y farmacéuticas, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-quimica-farmacia/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas de alimentos, bebidas y tabaco, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-alimentacion/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas textiles, de ropa y de calzado, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-textil/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas de la construcción, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-construccion/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas inmobiliarias, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-inmobiliarias/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas de comercio, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-comercio/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas de comercio al por mayor, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-comercio-mayor/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas de comercio minorista, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-comercio-minorista/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas de transporte y almacenamiento, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-transporte/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas de información y comunicaciones, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-informacion-comunicaciones/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas de servicios a otras empresas, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-servicios-empresas/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas de hostelería, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-hosteleria/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Salario medio del trimestre en las empresas de servicios sociales y culturales, según Hacienda](https://comovaespana.es/indicador/salario-empresas-hacienda-servicios-sociales-culturales/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de bienes de consumo en España, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-bienes-consumo/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de servicios de consumo en España, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-servicios-consumo/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de equipo y software para invertir en España, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-equipo-software/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de materiales y suministros a otras empresas en España, según Hacienda](https://comovaespana.es/indicador/ventas-empresas-hacienda-bienes-intermedios/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2008-Q3 | Spain |
| [Ventas de las empresas sin inflación, según Hacienda (variación anual)](https://comovaespana.es/indicador/ventas-empresas-hacienda-real-variacion/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2009-Q3 | Spain |
| [Ventas para el consumo sin inflación, según Hacienda (variación anual)](https://comovaespana.es/indicador/ventas-consumo-hacienda-real-variacion/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2009-Q3 | Spain |
| [Ventas para la inversión sin inflación, según Hacienda (variación anual)](https://comovaespana.es/indicador/ventas-inversion-hacienda-real-variacion/) | Agencia Tributaria, Ventas, empleo y salarios en grandes empresas y pymes | quarterly | 2009-Q3 | Spain |
| [Margen de las empresas sobre sus ventas](https://comovaespana.es/indicador/margen-contable-empresas/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las empresas sobre sus ventas, sin la energía](https://comovaespana.es/indicador/margen-contable-sin-energia/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las empresas agrarias y pesqueras sobre sus ventas](https://comovaespana.es/indicador/margen-contable-agricultura/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de la industria manufacturera sobre sus ventas](https://comovaespana.es/indicador/margen-contable-industria/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de los fabricantes de alimentos sobre sus ventas](https://comovaespana.es/indicador/margen-contable-alimentacion/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de los fabricantes de bebidas sobre sus ventas](https://comovaespana.es/indicador/margen-contable-bebidas/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de los fabricantes de ropa, tejidos y calzado sobre sus ventas](https://comovaespana.es/indicador/margen-contable-textil/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las refinerías de petróleo sobre sus ventas](https://comovaespana.es/indicador/margen-contable-refino/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de la industria química sobre sus ventas](https://comovaespana.es/indicador/margen-contable-quimica/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de los laboratorios farmacéuticos sobre sus ventas](https://comovaespana.es/indicador/margen-contable-farmacia/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de la metalurgia y los productos de metal sobre sus ventas](https://comovaespana.es/indicador/margen-contable-metal/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de los fabricantes de maquinaria sobre sus ventas](https://comovaespana.es/indicador/margen-contable-maquinaria/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de los fabricantes de coches y sus piezas sobre sus ventas](https://comovaespana.es/indicador/margen-contable-automovil/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las eléctricas y gasistas sobre sus ventas](https://comovaespana.es/indicador/margen-contable-electricidad-gas/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las empresas de agua y residuos sobre sus ventas](https://comovaespana.es/indicador/margen-contable-agua-residuos/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las constructoras sobre sus ventas](https://comovaespana.es/indicador/margen-contable-construccion/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de los concesionarios de coches sobre sus ventas](https://comovaespana.es/indicador/margen-contable-concesionarios/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de los mayoristas sobre sus ventas](https://comovaespana.es/indicador/margen-contable-comercio-mayor/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen del comercio minorista sobre sus ventas](https://comovaespana.es/indicador/margen-contable-comercio-minorista/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de los supermercados y grandes almacenes sobre sus ventas](https://comovaespana.es/indicador/margen-contable-supermercados/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las gasolineras sobre sus ventas](https://comovaespana.es/indicador/margen-contable-gasolineras/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen del transporte por tierra sobre sus ventas](https://comovaespana.es/indicador/margen-contable-transporte-terrestre/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las navieras sobre sus ventas](https://comovaespana.es/indicador/margen-contable-transporte-maritimo/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las aerolíneas sobre sus ventas](https://comovaespana.es/indicador/margen-contable-aerolineas/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de la hostelería sobre sus ventas](https://comovaespana.es/indicador/margen-contable-hosteleria/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las empresas de telecomunicaciones sobre sus ventas](https://comovaespana.es/indicador/margen-contable-telecomunicaciones/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las empresas de informática sobre sus ventas](https://comovaespana.es/indicador/margen-contable-informatica/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las inmobiliarias sobre sus ventas](https://comovaespana.es/indicador/margen-contable-inmobiliarias/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de los servicios profesionales sobre sus ventas](https://comovaespana.es/indicador/margen-contable-servicios-profesionales/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las empresas de trabajo temporal sobre sus ventas](https://comovaespana.es/indicador/margen-contable-ett/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las agencias de viajes sobre sus ventas](https://comovaespana.es/indicador/margen-contable-agencias-viajes/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las empresas de seguridad privada sobre sus ventas](https://comovaespana.es/indicador/margen-contable-seguridad/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | annual | 2009 | Spain |
| [Margen de las empresas en los últimos doce meses, según el IVA](https://comovaespana.es/indicador/margen-iva-empresas/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | quarterly | 2009-Q4 | Spain |
| [Margen de las empresas sin la energía en los últimos doce meses, según el IVA](https://comovaespana.es/indicador/margen-iva-empresas-sin-energia/) | Observatorio de Márgenes Empresariales (Agencia Tributaria, Banco de España y Ministerio de Economía) | quarterly | 2009-Q4 | Spain |
| [Empresas que declaran el impuesto sobre sociedades](https://comovaespana.es/indicador/sociedades-declarantes/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | region |
| [Empresas que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | region |
| [Beneficios de las empresas que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | region |
| [Pérdidas de las empresas que pierden dinero](https://comovaespana.es/indicador/perdidas-declaradas-sociedades/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Impuesto de sociedades que corresponde a las empresas de cada año](https://comovaespana.es/indicador/impuesto-sociedades-importe/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | region |
| [Impuesto de sociedades por cada 100 euros de beneficio](https://comovaespana.es/indicador/impuesto-sociedades-sobre-beneficio-pct/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas de la agricultura, la ganadería y la pesca que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-agricultura/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas de la agricultura, la ganadería y la pesca que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-agricultura/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas de la energía, el agua y las minas que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-energia-agua/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas de la energía, el agua y las minas que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-energia-agua/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas de la industria que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-industria/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas de la industria que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-industria/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas de la construcción y las inmobiliarias que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-construccion-inmobiliarias/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas de la construcción y las inmobiliarias que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-construccion-inmobiliarias/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas del comercio, los talleres y el transporte que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-comercio-transporte/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas del comercio, los talleres y el transporte que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-comercio-transporte/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas de la información y las comunicaciones que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-informacion-comunicaciones/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas de la información y las comunicaciones que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-informacion-comunicaciones/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas de las finanzas y los seguros que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-finanzas/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas de las finanzas y los seguros que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-finanzas/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas de servicios a empresas que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-servicios-empresas/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas de servicios a empresas que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-servicios-empresas/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas de la educación, la sanidad y los servicios sociales que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-servicios-sociales/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas de la educación, la sanidad y los servicios sociales que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-servicios-sociales/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas de la hostelería, el ocio y los servicios personales que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-servicios-personales-ocio/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas de la hostelería, el ocio y los servicios personales que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-servicios-personales-ocio/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas sin asalariados que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-sin-asalariados/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas sin asalariados que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-sin-asalariados/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas de 1 a 9 trabajadores que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-1-9-trabajadores/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas de 1 a 9 trabajadores que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-1-9-trabajadores/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas de 10 a 99 trabajadores que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-10-99-trabajadores/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas de 10 a 99 trabajadores que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-10-99-trabajadores/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas de 100 a 250 trabajadores que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-100-250-trabajadores/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas de 100 a 250 trabajadores que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-100-250-trabajadores/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Empresas de más de 250 trabajadores que cierran el año con beneficios](https://comovaespana.es/indicador/sociedades-con-beneficios-pct-mas-250-trabajadores/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Beneficios de las empresas de más de 250 trabajadores que ganan dinero](https://comovaespana.es/indicador/beneficio-declarado-sociedades-mas-250-trabajadores/) | Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades | annual | 2018 | Spain |
| [Cerveza que se consume en España](https://comovaespana.es/indicador/cerveza-consumo/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 1995 | Spain |
| [Ginebra, ron, whisky y otros licores que se consumen en España](https://comovaespana.es/indicador/bebidas-espirituosas-consumo/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 1995 | Spain |
| [Cajetillas de tabaco que se venden](https://comovaespana.es/indicador/cigarrillos-cajetillas/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 1995 | Spain |
| [Tabaco de liar que se vende](https://comovaespana.es/indicador/tabaco-liar-consumo/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 2004 | Spain |
| [Rendimiento medio de los autónomos en el IRPF](https://comovaespana.es/indicador/rendimiento-medio-autonomos/) | Agencia Tributaria, Estadística de los rendimientos de actividades económicas en el IRPF (tributación de la actividad por modalidad de determinación del rendimiento y comunidad autónoma) | annual | 2007 | region |
| [Coches matriculados (últimos 12 meses)](https://comovaespana.es/indicador/matriculaciones-turismos/) | Dirección General de Tráfico (vía Banco de España) | monthly | 1960-12 | Spain |
| [Vehículos eléctricos e híbridos matriculados (últimos 12 meses)](https://comovaespana.es/indicador/matriculaciones-electrificados/) | Dirección General de Tráfico (vía Banco de España) | monthly | 2021-12 | Spain |
| [Coches matriculados cada mes](https://comovaespana.es/indicador/turismos-matriculados-mes/) | Dirección General de Tráfico, microdatos de matriculaciones de vehículos | monthly | 2020-01 | region, province |
| [Coches enchufables entre los matriculados](https://comovaespana.es/indicador/turismos-enchufables-pct/) | Dirección General de Tráfico, microdatos de matriculaciones de vehículos (cálculo propio) | monthly | 2020-12 | region, province |
| [Coches eléctricos entre los matriculados](https://comovaespana.es/indicador/turismos-electricos-pct/) | Dirección General de Tráfico, microdatos de matriculaciones de vehículos (cálculo propio) | monthly | 2020-12 | region, province |
| [Coches enchufables matriculados](https://comovaespana.es/indicador/turismos-enchufables-matriculados/) | Dirección General de Tráfico, microdatos de matriculaciones de vehículos (cálculo propio) | monthly | 2020-12 | region, province |
| [Turismos por cada 1.000 habitantes](https://comovaespana.es/indicador/turismos-por-mil-habitantes/) | Dirección General de Tráfico, datos municipales de información general (parque de vehículos a 31 de diciembre y población del padrón a 1 de enero) | annual | 2023 | region, province, municipality |
| [Vehículos con etiqueta Cero](https://comovaespana.es/indicador/parque-etiqueta-cero-pct/) | Dirección General de Tráfico, datos municipales de información general (parque de vehículos a 31 de diciembre y población del padrón a 1 de enero) | annual | 2023 | region, province, municipality |
| [Coches con 15 años o más](https://comovaespana.es/indicador/turismos-15-anos-pct/) | Dirección General de Tráfico, datos municipales de información general (parque de vehículos a 31 de diciembre y población del padrón a 1 de enero) | annual | 2023 | region, province, municipality |
| [Ventas del comercio minorista](https://comovaespana.es/indicador/comercio-minorista/) | INE, Índices de Comercio al por Menor | monthly | 2001-01 | region |
| [Ventas de las tiendas de alimentación](https://comovaespana.es/indicador/ventas-comercio-alimentacion/) | INE, Índices de Comercio al por Menor | monthly | 2001-01 | Spain |
| [Ventas de las tiendas que no son de alimentación](https://comovaespana.es/indicador/ventas-comercio-no-alimentacion/) | INE, Índices de Comercio al por Menor | monthly | 2001-01 | Spain |
| [Ventas de las tiendas de ropa y calzado](https://comovaespana.es/indicador/ventas-comercio-equipo-personal/) | INE, Índices de Comercio al por Menor | monthly | 2001-01 | Spain |
| [Ventas de las tiendas de equipamiento del hogar](https://comovaespana.es/indicador/ventas-comercio-equipo-hogar/) | INE, Índices de Comercio al por Menor | monthly | 2001-01 | Spain |
| [Ventas de farmacias y perfumerías](https://comovaespana.es/indicador/ventas-comercio-salud/) | INE, Índices de Comercio al por Menor | monthly | 2001-01 | Spain |
| [Ventas de las gasolineras](https://comovaespana.es/indicador/ventas-comercio-estaciones-servicio/) | INE, Índices de Comercio al por Menor | monthly | 2001-01 | Spain |
| [Ventas del comercio por Internet y por correo](https://comovaespana.es/indicador/ventas-comercio-internet/) | INE, Índices de Comercio al por Menor | monthly | 2001-01 | Spain |
| [Ventas de las grandes superficies](https://comovaespana.es/indicador/ventas-comercio-grandes-superficies/) | INE, Índices de Comercio al por Menor | monthly | 2001-01 | Spain |
| [Ventas de las grandes cadenas de tiendas](https://comovaespana.es/indicador/ventas-comercio-grandes-cadenas/) | INE, Índices de Comercio al por Menor | monthly | 2006-01 | Spain |
| [Ventas de las pequeñas cadenas de tiendas](https://comovaespana.es/indicador/ventas-comercio-pequenas-cadenas/) | INE, Índices de Comercio al por Menor | monthly | 2006-01 | Spain |
| [Ventas de las tiendas de un solo local](https://comovaespana.es/indicador/ventas-comercio-unilocalizadas/) | INE, Índices de Comercio al por Menor | monthly | 2006-01 | Spain |
| [Empleo del comercio minorista, variación anual](https://comovaespana.es/indicador/empleo-comercio-minorista/) | INE, Índices de Comercio al por Menor | monthly | 2005-01 | Spain |
| [Ventas de las empresas de servicios](https://comovaespana.es/indicador/cifra-negocios-servicios/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | region |
| [Ventas del comercio, variación anual](https://comovaespana.es/indicador/ventas-servicios-comercio/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | Spain |
| [Ventas de concesionarios y talleres de vehículos, variación anual](https://comovaespana.es/indicador/ventas-servicios-vehiculos/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | Spain |
| [Ventas del comercio al por mayor, variación anual](https://comovaespana.es/indicador/ventas-servicios-comercio-mayor/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | Spain |
| [Ventas del transporte y el almacenamiento, variación anual](https://comovaespana.es/indicador/ventas-servicios-transporte/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | Spain |
| [Ventas del transporte por carretera y tren, variación anual](https://comovaespana.es/indicador/ventas-servicios-transporte-terrestre/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | Spain |
| [Ventas del transporte aéreo, variación anual](https://comovaespana.es/indicador/ventas-servicios-transporte-aereo/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | Spain |
| [Ventas de la hostelería, variación anual](https://comovaespana.es/indicador/ventas-servicios-hosteleria/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | Spain |
| [Ventas de los hoteles y otros alojamientos, variación anual](https://comovaespana.es/indicador/ventas-servicios-alojamiento/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | Spain |
| [Ventas de los bares y restaurantes, variación anual](https://comovaespana.es/indicador/ventas-servicios-restauracion/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | Spain |
| [Ventas de la información y las comunicaciones, variación anual](https://comovaespana.es/indicador/ventas-servicios-informacion-comunicaciones/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | Spain |
| [Ventas de las telecomunicaciones, variación anual](https://comovaespana.es/indicador/ventas-servicios-telecomunicaciones/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | Spain |
| [Ventas de la programación y la consultoría informática, variación anual](https://comovaespana.es/indicador/ventas-servicios-informatica/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | Spain |
| [Ventas de las actividades profesionales, científicas y técnicas, variación anual](https://comovaespana.es/indicador/ventas-servicios-profesionales/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | Spain |
| [Ventas de las actividades administrativas y auxiliares, variación anual](https://comovaespana.es/indicador/ventas-servicios-administrativas/) | INE, Indicadores de Actividad del Sector Servicios | monthly | 2001-01 | Spain |
| [Turistas británicos llegados a España](https://comovaespana.es/indicador/turistas-britanicos/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas alemanes llegados a España](https://comovaespana.es/indicador/turistas-alemanes/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas franceses llegados a España](https://comovaespana.es/indicador/turistas-franceses/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas italianos llegados a España](https://comovaespana.es/indicador/turistas-italianos/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas nórdicos llegados a España](https://comovaespana.es/indicador/turistas-nordicos/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas neerlandeses llegados a España](https://comovaespana.es/indicador/turistas-neerlandeses/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas belgas llegados a España](https://comovaespana.es/indicador/turistas-belgas/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas irlandeses llegados a España](https://comovaespana.es/indicador/turistas-irlandeses/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas portugueses llegados a España](https://comovaespana.es/indicador/turistas-portugueses/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas suizos llegados a España](https://comovaespana.es/indicador/turistas-suizos/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas estadounidenses llegados a España](https://comovaespana.es/indicador/turistas-estadounidenses/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas del resto de Europa llegados a España](https://comovaespana.es/indicador/turistas-resto-europa/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas del resto de América llegados a España](https://comovaespana.es/indicador/turistas-resto-america/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas del resto del mundo llegados a España](https://comovaespana.es/indicador/turistas-resto-mundo/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Gasto de los turistas británicos](https://comovaespana.es/indicador/gasto-turistas-britanicos/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto medio de los turistas británicos por viaje](https://comovaespana.es/indicador/gasto-medio-turistas-britanicos/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto de los turistas alemanes](https://comovaespana.es/indicador/gasto-turistas-alemanes/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto medio de los turistas alemanes por viaje](https://comovaespana.es/indicador/gasto-medio-turistas-alemanes/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto de los turistas franceses](https://comovaespana.es/indicador/gasto-turistas-franceses/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto medio de los turistas franceses por viaje](https://comovaespana.es/indicador/gasto-medio-turistas-franceses/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto de los turistas italianos](https://comovaespana.es/indicador/gasto-turistas-italianos/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto medio de los turistas italianos por viaje](https://comovaespana.es/indicador/gasto-medio-turistas-italianos/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto de los turistas nórdicos](https://comovaespana.es/indicador/gasto-turistas-nordicos/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto medio de los turistas nórdicos por viaje](https://comovaespana.es/indicador/gasto-medio-turistas-nordicos/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales llegados en avión](https://comovaespana.es/indicador/turistas-avion/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales llegados por carretera](https://comovaespana.es/indicador/turistas-carretera/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales llegados en barco](https://comovaespana.es/indicador/turistas-barco/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales llegados en tren](https://comovaespana.es/indicador/turistas-tren/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales alojados en hoteles](https://comovaespana.es/indicador/turistas-alojados-hoteles/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales alojados en viviendas de alquiler](https://comovaespana.es/indicador/turistas-vivienda-alquiler/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales en otros alojamientos de pago](https://comovaespana.es/indicador/turistas-otros-alojamientos-pago/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales alojados en vivienda propia](https://comovaespana.es/indicador/turistas-vivienda-propia/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales alojados en casa de familiares o amigos](https://comovaespana.es/indicador/turistas-casa-familiares/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales en otros alojamientos sin pagar](https://comovaespana.es/indicador/turistas-otros-alojamientos-gratis/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales que vienen de vacaciones](https://comovaespana.es/indicador/turistas-ocio/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales que vienen por trabajo o negocios](https://comovaespana.es/indicador/turistas-negocios/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales que vienen por otros motivos](https://comovaespana.es/indicador/turistas-otros-motivos/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales con paquete turístico](https://comovaespana.es/indicador/turistas-paquete/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Turistas internacionales que viajan por su cuenta](https://comovaespana.es/indicador/turistas-sin-paquete/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Excursionistas internacionales](https://comovaespana.es/indicador/excursionistas-internacionales/) | INE, Movimientos Turísticos en Fronteras (FRONTUR) | monthly | 2015-10 | Spain |
| [Gasto de los turistas extranjeros en paquetes turísticos](https://comovaespana.es/indicador/gasto-turistas-paquete/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto de los turistas extranjeros en el viaje de ida y vuelta](https://comovaespana.es/indicador/gasto-turistas-transporte/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto de los turistas extranjeros en alojamiento](https://comovaespana.es/indicador/gasto-turistas-alojamiento/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto de los turistas extranjeros en comida y bebida](https://comovaespana.es/indicador/gasto-turistas-comida/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto de los turistas extranjeros en actividades](https://comovaespana.es/indicador/gasto-turistas-actividades/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto de los turistas extranjeros en otras cosas](https://comovaespana.es/indicador/gasto-turistas-otros/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto de los turistas extranjeros](https://comovaespana.es/indicador/gasto-turistico/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Gasto medio por turista](https://comovaespana.es/indicador/gasto-turista-medio/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Viajeros en hoteles: residentes en España](https://comovaespana.es/indicador/viajeros-hoteles-residentes/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | region, province |
| [Noches en hoteles: residentes en España](https://comovaespana.es/indicador/pernoctaciones-hoteleras-residentes/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | region, province |
| [Viajeros en hoteles: residentes en el extranjero](https://comovaespana.es/indicador/viajeros-hoteles-extranjeros/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | region, province |
| [Noches en hoteles: residentes en el extranjero](https://comovaespana.es/indicador/pernoctaciones-hoteleras-extranjeros/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | region, province |
| [Hoteles abiertos](https://comovaespana.es/indicador/hoteles-abiertos/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | region, province |
| [Plazas hoteleras](https://comovaespana.es/indicador/plazas-hoteleras/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | region, province |
| [Ocupación hotelera por plazas](https://comovaespana.es/indicador/ocupacion-hotelera-plazas/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | region, province |
| [Ocupación hotelera en fin de semana](https://comovaespana.es/indicador/ocupacion-hotelera-fin-semana/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 2001-01 | region, province |
| [Empleados en hoteles](https://comovaespana.es/indicador/personal-hoteles/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | region, province |
| [Noches en hoteles de cinco estrellas](https://comovaespana.es/indicador/pernoctaciones-hoteles-cinco-estrellas/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches en hoteles de cuatro estrellas](https://comovaespana.es/indicador/pernoctaciones-hoteles-cuatro-estrellas/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches en hoteles de tres estrellas](https://comovaespana.es/indicador/pernoctaciones-hoteles-tres-estrellas/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches en hoteles de dos estrellas](https://comovaespana.es/indicador/pernoctaciones-hoteles-dos-estrellas/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches en hoteles de una estrella](https://comovaespana.es/indicador/pernoctaciones-hoteles-una-estrella/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches en hostales de dos y tres estrellas](https://comovaespana.es/indicador/pernoctaciones-hoteles-hostales-dos-tres/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches en hostales de una estrella](https://comovaespana.es/indicador/pernoctaciones-hoteles-hostales-una/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches de hotel de los turistas británicos](https://comovaespana.es/indicador/pernoctaciones-hoteles-reino-unido/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches de hotel de los turistas alemanes](https://comovaespana.es/indicador/pernoctaciones-hoteles-alemania/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches de hotel de los turistas franceses](https://comovaespana.es/indicador/pernoctaciones-hoteles-francia/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches de hotel de los turistas estadounidenses](https://comovaespana.es/indicador/pernoctaciones-hoteles-estados-unidos/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches de hotel de los turistas neerlandeses](https://comovaespana.es/indicador/pernoctaciones-hoteles-paises-bajos/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches de hotel de los turistas irlandeses](https://comovaespana.es/indicador/pernoctaciones-hoteles-irlanda/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches de hotel de los turistas italianos](https://comovaespana.es/indicador/pernoctaciones-hoteles-italia/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches de hotel de los turistas polacos](https://comovaespana.es/indicador/pernoctaciones-hoteles-polonia/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches de hotel de los turistas belgas](https://comovaespana.es/indicador/pernoctaciones-hoteles-belgica/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches de hotel de los turistas suizos](https://comovaespana.es/indicador/pernoctaciones-hoteles-suiza/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches de hotel de los turistas suecos](https://comovaespana.es/indicador/pernoctaciones-hoteles-suecia/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches de hotel de los turistas portugueses](https://comovaespana.es/indicador/pernoctaciones-hoteles-portugal/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches de hotel de los turistas noruegos](https://comovaespana.es/indicador/pernoctaciones-hoteles-noruega/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Noches de hotel de los turistas latinoamericanos y canadienses](https://comovaespana.es/indicador/pernoctaciones-hoteles-america-sin-eeuu/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | Spain |
| [Viajeros en apartamentos turísticos](https://comovaespana.es/indicador/viajeros-apartamentos/) | INE, Coyuntura Turística en Apartamentos Turísticos (EOAP) | monthly | 2000-01 | region |
| [Ocupación de apartamentos turísticos](https://comovaespana.es/indicador/ocupacion-apartamentos/) | INE, Coyuntura Turística en Apartamentos Turísticos (EOAP) | monthly | 2000-01 | region |
| [Empleados en apartamentos turísticos](https://comovaespana.es/indicador/personal-apartamentos/) | INE, Coyuntura Turística en Apartamentos Turísticos (EOAP) | monthly | 2000-01 | region |
| [Viajeros en campings](https://comovaespana.es/indicador/viajeros-campings/) | INE, Coyuntura Turística en Campings (EOAC) | monthly | 1999-01 | region |
| [Ocupación de campings](https://comovaespana.es/indicador/ocupacion-campings/) | INE, Coyuntura Turística en Campings (EOAC) | monthly | 1999-01 | region |
| [Empleados en campings](https://comovaespana.es/indicador/personal-campings/) | INE, Coyuntura Turística en Campings (EOAC) | monthly | 1999-01 | region |
| [Viajeros en casas rurales](https://comovaespana.es/indicador/viajeros-turismo-rural/) | INE, Coyuntura Turística en Alojamientos de Turismo Rural (EOTR) | monthly | 2001-01 | region |
| [Ocupación de casas rurales](https://comovaespana.es/indicador/ocupacion-turismo-rural/) | INE, Coyuntura Turística en Alojamientos de Turismo Rural (EOTR) | monthly | 2001-01 | region |
| [Empleados en casas rurales](https://comovaespana.es/indicador/personal-turismo-rural/) | INE, Coyuntura Turística en Alojamientos de Turismo Rural (EOTR) | monthly | 2001-01 | region |
| [Noches en hoteles](https://comovaespana.es/indicador/pernoctaciones-hoteleras/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | region, province |
| [Noches en apartamentos turísticos](https://comovaespana.es/indicador/pernoctaciones-apartamentos/) | INE, Coyuntura Turística en Apartamentos Turísticos (EOAP) | monthly | 2000-01 | region |
| [Noches en campings](https://comovaespana.es/indicador/pernoctaciones-campings/) | INE, Coyuntura Turística en Campings (EOAC) | monthly | 1999-01 | region |
| [Noches en casas rurales](https://comovaespana.es/indicador/pernoctaciones-turismo-rural/) | INE, Coyuntura Turística en Alojamientos de Turismo Rural (EOTR) | monthly | 2001-01 | region |
| [Viajeros en hoteles](https://comovaespana.es/indicador/viajeros-hoteles/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | region, province |
| [Viajes de los residentes](https://comovaespana.es/indicador/viajes-residentes/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | region |
| [Noches que pasan de viaje los residentes](https://comovaespana.es/indicador/pernoctaciones-residentes/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | region |
| [Duración media de los viajes de los residentes](https://comovaespana.es/indicador/duracion-viajes-residentes/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | region |
| [Gasto de los residentes en sus viajes](https://comovaespana.es/indicador/gasto-viajes-residentes/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | region |
| [Gasto medio por viaje de los residentes](https://comovaespana.es/indicador/gasto-viaje-residentes/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | region |
| [Gasto medio diario de los residentes cuando viajan](https://comovaespana.es/indicador/gasto-diario-viajes-residentes/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | region |
| [Viajes de los residentes por España](https://comovaespana.es/indicador/viajes-residentes-espana/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Gasto de los residentes en sus viajes por España](https://comovaespana.es/indicador/gasto-viajes-residentes-espana/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Gasto medio por viaje de los residentes por España](https://comovaespana.es/indicador/gasto-viaje-residentes-espana/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Duración media de los viajes de los residentes por España](https://comovaespana.es/indicador/duracion-viajes-residentes-espana/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes al extranjero](https://comovaespana.es/indicador/viajes-residentes-extranjero/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Gasto de los residentes en sus viajes al extranjero](https://comovaespana.es/indicador/gasto-viajes-residentes-extranjero/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Gasto medio por viaje de los residentes al extranjero](https://comovaespana.es/indicador/gasto-viaje-residentes-extranjero/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Duración media de los viajes de los residentes al extranjero](https://comovaespana.es/indicador/duracion-viajes-residentes-extranjero/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes dentro de su comunidad](https://comovaespana.es/indicador/viajes-residentes-misma-comunidad/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes a otra comunidad](https://comovaespana.es/indicador/viajes-residentes-otra-comunidad/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes de ocio y vacaciones](https://comovaespana.es/indicador/viajes-residentes-ocio/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes para ver a familiares o amigos](https://comovaespana.es/indicador/viajes-residentes-familia/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes por trabajo](https://comovaespana.es/indicador/viajes-residentes-negocios/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes por otros motivos](https://comovaespana.es/indicador/viajes-residentes-otros-motivos/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes en hotel](https://comovaespana.es/indicador/viajes-residentes-hotel/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes en vivienda de alquiler](https://comovaespana.es/indicador/viajes-residentes-alquiler/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes a su segunda residencia](https://comovaespana.es/indicador/viajes-residentes-vivienda-propia/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes en casa de familiares o amigos](https://comovaespana.es/indicador/viajes-residentes-casa-familiares/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes en camping, casa rural y otros de pago](https://comovaespana.es/indicador/viajes-residentes-otro-alojamiento-pago/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes en otro alojamiento gratuito](https://comovaespana.es/indicador/viajes-residentes-otro-alojamiento-gratis/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes en avión](https://comovaespana.es/indicador/viajes-residentes-avion/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes en su coche](https://comovaespana.es/indicador/viajes-residentes-coche/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes en autobús](https://comovaespana.es/indicador/viajes-residentes-autobus/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes en tren](https://comovaespana.es/indicador/viajes-residentes-tren/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Viajes de los residentes en barco](https://comovaespana.es/indicador/viajes-residentes-barco/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | Spain |
| [Excursiones de un día de los residentes](https://comovaespana.es/indicador/excursiones-residentes/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | region |
| [Gasto de los residentes en excursiones de un día](https://comovaespana.es/indicador/gasto-excursiones-residentes/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | region |
| [Gasto medio por excursión de los residentes](https://comovaespana.es/indicador/gasto-excursion-residentes/) | INE, Encuesta de Turismo de Residentes (ETR) | quarterly | 2015-Q1 | region |
| [Turistas que viajan a otra provincia](https://comovaespana.es/indicador/turistas-otra-provincia/) | INE, Medición del turismo interno a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | region, province |
| [Gasto con tarjeta de los visitantes extranjeros](https://comovaespana.es/indicador/gasto-tarjeta-visitantes-extranjeros/) | INE, Distribución del gasto en destino de los visitantes extranjeros (estadística experimental) | quarterly | 2018-Q1 | region |
| [Noches de turismo en otra provincia](https://comovaespana.es/indicador/noches-turismo-otra-provincia/) | INE, Medición del turismo interno a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | Spain |
| [Noches por viaje a otra provincia](https://comovaespana.es/indicador/noches-por-viaje-otra-provincia/) | INE, Medición del turismo interno a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | Spain |
| [Turistas que viajan al extranjero](https://comovaespana.es/indicador/turistas-al-extranjero/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | region |
| [Noches de turismo en el extranjero](https://comovaespana.es/indicador/noches-turismo-extranjero/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | Spain |
| [Noches por viaje al extranjero](https://comovaespana.es/indicador/noches-por-viaje-extranjero/) | INE, Medición del turismo emisor a partir de los teléfonos móviles (estadística experimental) | monthly | 2019-07 | Spain |
| [Personas que viajan por ocio](https://comovaespana.es/indicador/personas-viajeras/) | INE, Encuesta de Turismo de Residentes (ETR) | annual | 2015 | region |
| [Ocupación de los hoteles](https://comovaespana.es/indicador/ocupacion-hotelera/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | region, province |
| [Precio medio de una habitación de hotel](https://comovaespana.es/indicador/precio-habitacion-hotel/) | INE, Indicadores de Rentabilidad del Sector Hotelero | monthly | 2008-01 | region, province |
| [Ingresos por habitación de hotel disponible](https://comovaespana.es/indicador/ingresos-habitacion-hotel/) | INE, Indicadores de Rentabilidad del Sector Hotelero | monthly | 2008-01 | region, province |
| [Precio medio de una habitación de hotel de cinco estrellas](https://comovaespana.es/indicador/precio-habitacion-hotel-cinco-estrellas/) | INE, Indicadores de Rentabilidad del Sector Hotelero | monthly | 2008-01 | Spain |
| [Ingresos por habitación disponible en hoteles de cinco estrellas](https://comovaespana.es/indicador/ingresos-habitacion-hotel-cinco-estrellas/) | INE, Indicadores de Rentabilidad del Sector Hotelero | monthly | 2008-01 | Spain |
| [Precio medio de una habitación de hotel de cuatro estrellas](https://comovaespana.es/indicador/precio-habitacion-hotel-cuatro-estrellas/) | INE, Indicadores de Rentabilidad del Sector Hotelero | monthly | 2008-01 | Spain |
| [Ingresos por habitación disponible en hoteles de cuatro estrellas](https://comovaespana.es/indicador/ingresos-habitacion-hotel-cuatro-estrellas/) | INE, Indicadores de Rentabilidad del Sector Hotelero | monthly | 2008-01 | Spain |
| [Precio medio de una habitación de hotel de tres estrellas](https://comovaespana.es/indicador/precio-habitacion-hotel-tres-estrellas/) | INE, Indicadores de Rentabilidad del Sector Hotelero | monthly | 2008-01 | Spain |
| [Ingresos por habitación disponible en hoteles de tres estrellas](https://comovaespana.es/indicador/ingresos-habitacion-hotel-tres-estrellas/) | INE, Indicadores de Rentabilidad del Sector Hotelero | monthly | 2008-01 | Spain |
| [Precio medio de una habitación de hotel de dos estrellas](https://comovaespana.es/indicador/precio-habitacion-hotel-dos-estrellas/) | INE, Indicadores de Rentabilidad del Sector Hotelero | monthly | 2008-01 | Spain |
| [Ingresos por habitación disponible en hoteles de dos estrellas](https://comovaespana.es/indicador/ingresos-habitacion-hotel-dos-estrellas/) | INE, Indicadores de Rentabilidad del Sector Hotelero | monthly | 2008-01 | Spain |
| [Precio medio de una habitación de hotel de una estrella](https://comovaespana.es/indicador/precio-habitacion-hotel-una-estrella/) | INE, Indicadores de Rentabilidad del Sector Hotelero | monthly | 2008-01 | Spain |
| [Ingresos por habitación disponible en hoteles de una estrella](https://comovaespana.es/indicador/ingresos-habitacion-hotel-una-estrella/) | INE, Indicadores de Rentabilidad del Sector Hotelero | monthly | 2008-01 | Spain |
| [Ahorro de los hogares](https://comovaespana.es/indicador/ahorro-hogares/) | INE, Cuentas Trimestrales no Financieras de los Sectores Institucionales | quarterly | 1999-Q1 | EU average, EU countries |
| [Deuda de los hogares](https://comovaespana.es/indicador/deuda-hogares/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Margen de las empresas](https://comovaespana.es/indicador/margen-empresas/) | INE, Cuentas Trimestrales no Financieras de los Sectores Institucionales | quarterly | 1999-Q1 | EU average, EU countries |
| [Inversión de las empresas](https://comovaespana.es/indicador/inversion-empresas/) | INE, Cuentas Trimestrales no Financieras de los Sectores Institucionales | quarterly | 1999-Q1 | EU average, EU countries |
| [Renta disponible de los hogares, variación anual](https://comovaespana.es/indicador/renta-disponible-hogares-variacion/) | INE, Cuentas Trimestrales no Financieras de los Sectores Institucionales | quarterly | 2000-Q1 | Spain |
| [Ahorro bruto de los hogares, variación anual](https://comovaespana.es/indicador/ahorro-bruto-hogares-variacion/) | INE, Cuentas Trimestrales no Financieras de los Sectores Institucionales | quarterly | 2000-Q1 | Spain |
| [Valor añadido de las empresas no financieras, variación anual](https://comovaespana.es/indicador/valor-anadido-empresas-variacion/) | INE, Cuentas Trimestrales no Financieras de los Sectores Institucionales | quarterly | 2000-Q1 | Spain |
| [Excedente de las empresas no financieras, variación anual](https://comovaespana.es/indicador/excedente-empresas-variacion/) | INE, Cuentas Trimestrales no Financieras de los Sectores Institucionales | quarterly | 2000-Q1 | Spain |
| [Quiebras de empresas](https://comovaespana.es/indicador/quiebras-empresas/) | Eurostat | quarterly | 2015-Q1 | EU average, EU countries |
| [Empresas disueltas](https://comovaespana.es/indicador/sociedades-disueltas/) | INE, Estadística de Sociedades Mercantiles | monthly | 1995-01 | region |
| [Confianza del consumidor](https://comovaespana.es/indicador/confianza-consumidor/) | Comisión Europea (DG ECFIN), encuesta a los consumidores, vía Eurostat | monthly | 1986-06 | EU average, EU countries |
| [Indicador de sentimiento económico](https://comovaespana.es/indicador/sentimiento-economico/) | Comisión Europea (DG ECFIN), encuestas a empresas y consumidores, vía Eurostat | monthly | 1987-04 | EU average, EU countries |
| [Cómo creen los consumidores que les ha ido el último año](https://comovaespana.es/indicador/consumidores-economia-familiar-pasada/) | Comisión Europea (DG ECFIN), encuesta a los consumidores, vía Eurostat | monthly | 1986-06 | EU average, EU countries |
| [Cómo creen los consumidores que les irá el próximo año](https://comovaespana.es/indicador/consumidores-economia-familiar-futura/) | Comisión Europea (DG ECFIN), encuesta a los consumidores, vía Eurostat | monthly | 1986-06 | EU average, EU countries |
| [Lo que esperan los consumidores de la economía del país](https://comovaespana.es/indicador/consumidores-economia-pais-futura/) | Comisión Europea (DG ECFIN), encuesta a los consumidores, vía Eurostat | monthly | 1986-06 | EU average, EU countries |
| [Subida de precios que esperan los consumidores](https://comovaespana.es/indicador/consumidores-precios-futuros/) | Comisión Europea (DG ECFIN), encuesta a los consumidores, vía Eurostat | monthly | 1986-06 | EU average, EU countries |
| [Paro que esperan los consumidores](https://comovaespana.es/indicador/consumidores-paro-futuro/) | Comisión Europea (DG ECFIN), encuesta a los consumidores, vía Eurostat | monthly | 1986-06 | EU average, EU countries |
| [Consumidores que piensan hacer compras importantes](https://comovaespana.es/indicador/consumidores-compras-importantes/) | Comisión Europea (DG ECFIN), encuesta a los consumidores, vía Eurostat | monthly | 1986-06 | EU average, EU countries |
| [Consumidores que creen que podrán ahorrar](https://comovaespana.es/indicador/consumidores-ahorro-futuro/) | Comisión Europea (DG ECFIN), encuesta a los consumidores, vía Eurostat | monthly | 1986-06 | EU average, EU countries |
| [Empresas activas](https://comovaespana.es/indicador/empresas-activas/) | INE, Directorio Central de Empresas (DIRCE) | annual | 1999 | region, province |
| [Concursos de acreedores presentados](https://comovaespana.es/indicador/concursos-acreedores/) | Consejo General del Poder Judicial, Efecto de la crisis en los órganos judiciales | quarterly | 2007-Q1 | region, province |
| [Concursos de empresas](https://comovaespana.es/indicador/concursos-empresas/) | Consejo General del Poder Judicial, Efecto de la crisis en los órganos judiciales | quarterly | 2021-Q1 | region, province |
| [Concursos de personas sin actividad empresarial](https://comovaespana.es/indicador/concursos-personas/) | Consejo General del Poder Judicial, Efecto de la crisis en los órganos judiciales | quarterly | 2016-Q1 | region, province |
| [Reclamaciones de deudas (monitorios)](https://comovaespana.es/indicador/monitorios/) | Consejo General del Poder Judicial, Efecto de la crisis en los órganos judiciales | quarterly | 2007-Q1 | region, province |
| [Espectadores de cine](https://comovaespana.es/indicador/cine-espectadores/) | Ministerio de Cultura, Instituto de la Cinematografía y de las Artes Audiovisuales (ICAA), en CULTURAbase | annual | 2000 | Spain |
| [Cuota del cine español](https://comovaespana.es/indicador/cine-cuota-espanola/) | Ministerio de Cultura, Instituto de la Cinematografía y de las Artes Audiovisuales (ICAA), en CULTURAbase | annual | 2000 | Spain |
| [Libros editados](https://comovaespana.es/indicador/libros-editados/) | Ministerio de Cultura (CULTURAbase) | annual | 2011 | region |
| [Visitantes de los museos](https://comovaespana.es/indicador/museos-visitantes/) | Ministerio de Cultura (CULTURAbase) | annual | 2000 | Spain |
| [Gasto de las comunidades en cultura por habitante](https://comovaespana.es/indicador/gasto-cultura-ccaa-habitante/) | Ministerio de Cultura (CULTURAbase) | annual | 2000 | region |
| [Licencias deportivas federadas](https://comovaespana.es/indicador/licencias-federadas/) | Ministerio de Educación, Formación Profesional y Deportes, Estadística de Deporte Federado (DEPORTEbase) | annual | 2005 | region |
| [Licencias deportivas federadas por cada 1.000 habitantes](https://comovaespana.es/indicador/licencias-federadas-por-mil/) | Ministerio de Educación, Formación Profesional y Deportes, Estadística de Deporte Federado (DEPORTEbase), e INE | annual | 2005 | region |
| [Gasto diario por turista](https://comovaespana.es/indicador/gasto-turista-diario/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Duración media del viaje de los turistas](https://comovaespana.es/indicador/estancia-media-turistas/) | INE, Encuesta de Gasto Turístico (EGATUR) | monthly | 2015-10 | Spain |
| [Estancia media en los hoteles](https://comovaespana.es/indicador/estancia-media-hoteles/) | INE, Coyuntura Turística Hotelera (EOH) | monthly | 1999-01 | region, province |
| [Gasto medio por hogar](https://comovaespana.es/indicador/gasto-medio-hogar/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Gasto medio por persona](https://comovaespana.es/indicador/gasto-medio-persona/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Gasto medio por hogar en alimentación](https://comovaespana.es/indicador/gasto-hogar-alimentacion/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Parte del gasto de los hogares en alimentación](https://comovaespana.es/indicador/gasto-hogar-alimentacion-pct/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Gasto medio por hogar en alcohol y tabaco](https://comovaespana.es/indicador/gasto-hogar-alcohol-tabaco/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Parte del gasto de los hogares en alcohol y tabaco](https://comovaespana.es/indicador/gasto-hogar-alcohol-tabaco-pct/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Gasto medio por hogar en ropa y calzado](https://comovaespana.es/indicador/gasto-hogar-ropa/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Parte del gasto de los hogares en ropa y calzado](https://comovaespana.es/indicador/gasto-hogar-ropa-pct/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Gasto medio por hogar en vivienda, agua, luz y gas](https://comovaespana.es/indicador/gasto-hogar-vivienda-suministros/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Parte del gasto de los hogares en vivienda, agua, luz y gas](https://comovaespana.es/indicador/gasto-hogar-vivienda-suministros-pct/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Gasto medio por hogar en muebles y artículos del hogar](https://comovaespana.es/indicador/gasto-hogar-muebles-hogar/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Parte del gasto de los hogares en muebles y artículos del hogar](https://comovaespana.es/indicador/gasto-hogar-muebles-hogar-pct/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Gasto medio por hogar en salud](https://comovaespana.es/indicador/gasto-hogar-sanidad/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Parte del gasto de los hogares en salud](https://comovaespana.es/indicador/gasto-hogar-sanidad-pct/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Gasto medio por hogar en transporte](https://comovaespana.es/indicador/gasto-hogar-transporte/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Parte del gasto de los hogares en transporte](https://comovaespana.es/indicador/gasto-hogar-transporte-pct/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Gasto medio por hogar en teléfono, internet y comunicaciones](https://comovaespana.es/indicador/gasto-hogar-comunicaciones/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Parte del gasto de los hogares en teléfono, internet y comunicaciones](https://comovaespana.es/indicador/gasto-hogar-comunicaciones-pct/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Gasto medio por hogar en ocio, deporte y cultura](https://comovaespana.es/indicador/gasto-hogar-ocio-cultura/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Parte del gasto de los hogares en ocio, deporte y cultura](https://comovaespana.es/indicador/gasto-hogar-ocio-cultura-pct/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Gasto medio por hogar en educación](https://comovaespana.es/indicador/gasto-hogar-educacion/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Parte del gasto de los hogares en educación](https://comovaespana.es/indicador/gasto-hogar-educacion-pct/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Gasto medio por hogar en restaurantes y hoteles](https://comovaespana.es/indicador/gasto-hogar-restaurantes-hoteles/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Parte del gasto de los hogares en restaurantes y hoteles](https://comovaespana.es/indicador/gasto-hogar-restaurantes-hoteles-pct/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Gasto medio por hogar en seguros y servicios financieros](https://comovaespana.es/indicador/gasto-hogar-seguros-finanzas/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Parte del gasto de los hogares en seguros y servicios financieros](https://comovaespana.es/indicador/gasto-hogar-seguros-finanzas-pct/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Gasto medio por hogar en cuidado personal y otros gastos](https://comovaespana.es/indicador/gasto-hogar-otros-bienes/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Parte del gasto de los hogares en cuidado personal y otros gastos](https://comovaespana.es/indicador/gasto-hogar-otros-bienes-pct/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Noches en albergues](https://comovaespana.es/indicador/pernoctaciones-albergues/) | INE, Encuesta de Ocupación en Albergues | monthly | 2014-01 | region |
| [Noches en apartamentos turísticos: residentes en España](https://comovaespana.es/indicador/pernoctaciones-apartamentos-residentes/) | INE, Coyuntura Turística en Apartamentos Turísticos (EOAP) | monthly | 2000-01 | region |
| [Noches en apartamentos turísticos: residentes en el extranjero](https://comovaespana.es/indicador/pernoctaciones-apartamentos-extranjeros/) | INE, Coyuntura Turística en Apartamentos Turísticos (EOAP) | monthly | 2000-01 | region |
| [Estancia media en apartamentos turísticos](https://comovaespana.es/indicador/estancia-media-apartamentos/) | INE, Coyuntura Turística en Apartamentos Turísticos (EOAP) | monthly | 2000-01 | region |
| [Apartamentos turísticos abiertos](https://comovaespana.es/indicador/apartamentos-turisticos-abiertos/) | INE, Coyuntura Turística en Apartamentos Turísticos (EOAP) | monthly | 2000-01 | region |
| [Plazas en apartamentos turísticos](https://comovaespana.es/indicador/plazas-apartamentos/) | INE, Coyuntura Turística en Apartamentos Turísticos (EOAP) | monthly | 2000-01 | region |
| [Ocupación en apartamentos turísticos en fin de semana](https://comovaespana.es/indicador/ocupacion-apartamentos-fin-semana/) | INE, Coyuntura Turística en Apartamentos Turísticos (EOAP) | monthly | 2008-01 | region |
| [Noches en campings: residentes en España](https://comovaespana.es/indicador/pernoctaciones-campings-residentes/) | INE, Coyuntura Turística en Campings (EOAC) | monthly | 1999-01 | region |
| [Noches en campings: residentes en el extranjero](https://comovaespana.es/indicador/pernoctaciones-campings-extranjeros/) | INE, Coyuntura Turística en Campings (EOAC) | monthly | 1999-01 | region |
| [Estancia media en campings](https://comovaespana.es/indicador/estancia-media-campings/) | INE, Coyuntura Turística en Campings (EOAC) | monthly | 1999-01 | region |
| [Campings abiertos](https://comovaespana.es/indicador/campings-abiertos/) | INE, Coyuntura Turística en Campings (EOAC) | monthly | 2000-01 | region |
| [Plazas en campings](https://comovaespana.es/indicador/plazas-campings/) | INE, Coyuntura Turística en Campings (EOAC) | monthly | 2001-01 | region |
| [Ocupación en campings en fin de semana](https://comovaespana.es/indicador/ocupacion-campings-fin-semana/) | INE, Coyuntura Turística en Campings (EOAC) | monthly | 2003-01 | region |
| [Noches en casas rurales: residentes en España](https://comovaespana.es/indicador/pernoctaciones-turismo-rural-residentes/) | INE, Coyuntura Turística en Alojamientos de Turismo Rural (EOTR) | monthly | 2001-01 | region |
| [Noches en casas rurales: residentes en el extranjero](https://comovaespana.es/indicador/pernoctaciones-turismo-rural-extranjeros/) | INE, Coyuntura Turística en Alojamientos de Turismo Rural (EOTR) | monthly | 2001-01 | region |
| [Estancia media en casas rurales](https://comovaespana.es/indicador/estancia-media-turismo-rural/) | INE, Coyuntura Turística en Alojamientos de Turismo Rural (EOTR) | monthly | 2001-01 | region |
| [Casas rurales abiertas](https://comovaespana.es/indicador/casas-rurales-abiertas/) | INE, Coyuntura Turística en Alojamientos de Turismo Rural (EOTR) | monthly | 2001-01 | region |
| [Plazas en casas rurales](https://comovaespana.es/indicador/plazas-turismo-rural/) | INE, Coyuntura Turística en Alojamientos de Turismo Rural (EOTR) | monthly | 2001-01 | region |
| [Ocupación en casas rurales en fin de semana](https://comovaespana.es/indicador/ocupacion-turismo-rural-fin-semana/) | INE, Coyuntura Turística en Alojamientos de Turismo Rural (EOTR) | monthly | 2003-01 | region |
| [Noches en albergues: residentes en España](https://comovaespana.es/indicador/pernoctaciones-albergues-residentes/) | INE, Encuesta de Ocupación en Albergues | monthly | 2014-01 | region |
| [Noches en albergues: residentes en el extranjero](https://comovaespana.es/indicador/pernoctaciones-albergues-extranjeros/) | INE, Encuesta de Ocupación en Albergues | monthly | 2014-01 | region |
| [Estancia media en albergues](https://comovaespana.es/indicador/estancia-media-albergues/) | INE, Encuesta de Ocupación en Albergues | monthly | 2014-01 | region |
| [Albergues abiertos](https://comovaespana.es/indicador/albergues-abiertos/) | INE, Encuesta de Ocupación en Albergues | monthly | 2014-01 | region |
| [Plazas en albergues](https://comovaespana.es/indicador/plazas-albergues/) | INE, Encuesta de Ocupación en Albergues | monthly | 2014-01 | region |
| [Ocupación en albergues en fin de semana](https://comovaespana.es/indicador/ocupacion-albergues-fin-semana/) | INE, Encuesta de Ocupación en Albergues | monthly | 2014-01 | region |
| [Parcelas en campings](https://comovaespana.es/indicador/parcelas-campings/) | INE, Coyuntura Turística en Campings (EOAC) | monthly | 2000-01 | region |
| [Viajeros en albergues](https://comovaespana.es/indicador/viajeros-albergues/) | INE, Encuesta de Ocupación en Albergues | monthly | 2014-01 | region |
| [Ocupación de albergues](https://comovaespana.es/indicador/ocupacion-albergues/) | INE, Encuesta de Ocupación en Albergues | monthly | 2014-01 | region |
| [Personal de los albergues](https://comovaespana.es/indicador/personal-albergues/) | INE, Encuesta de Ocupación en Albergues | monthly | 2014-01 | region |
| [Precios de los hoteles, variación anual](https://comovaespana.es/indicador/precios-hoteleros/) | INE, Índice de Precios Hoteleros | monthly | 2001-01 | Spain |
| [Precios de los apartamentos turísticos, variación anual](https://comovaespana.es/indicador/precios-apartamentos-turisticos/) | INE, Índice de Precios de Apartamentos Turísticos | monthly | 2003-01 | Spain |
| [Precios de los campings, variación anual](https://comovaespana.es/indicador/precios-campings/) | INE, Índice de Precios de Campings | monthly | 2003-01 | Spain |
| [Precios del turismo rural, variación anual](https://comovaespana.es/indicador/precios-turismo-rural/) | INE, Índice de Precios de Alojamientos de Turismo Rural | monthly | 2003-01 | Spain |
| [Ventas de las empresas, variación anual](https://comovaespana.es/indicador/cifra-negocios-empresas/) | INE, Índice de Cifra de Negocios Empresarial | monthly | 2003-01 | Spain |
| [Facturación anual de la industria](https://comovaespana.es/indicador/facturacion-industria/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Facturación anual del comercio](https://comovaespana.es/indicador/facturacion-comercio/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Facturación anual de los servicios](https://comovaespana.es/indicador/facturacion-servicios/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Número de empresas de la industria](https://comovaespana.es/indicador/empresas-industria/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Personas que trabajan en las empresas de la industria](https://comovaespana.es/indicador/personal-empresas-industria/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Valor añadido de las empresas de la industria](https://comovaespana.es/indicador/valor-anadido-industria/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Valor añadido por persona en la industria](https://comovaespana.es/indicador/productividad-industria/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Inversión de las empresas de la industria](https://comovaespana.es/indicador/inversion-empresas-industria/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Gastos de personal de las empresas de la industria](https://comovaespana.es/indicador/gastos-personal-industria/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Excedente bruto de explotación de la industria](https://comovaespana.es/indicador/excedente-bruto-industria/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Número de empresas de las industrias extractivas](https://comovaespana.es/indicador/empresas-industrias-extractivas/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Personas que trabajan en las empresas de las industrias extractivas](https://comovaespana.es/indicador/personal-empresas-industrias-extractivas/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Facturación anual de las industrias extractivas](https://comovaespana.es/indicador/facturacion-industrias-extractivas/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Valor añadido de las empresas de las industrias extractivas](https://comovaespana.es/indicador/valor-anadido-industrias-extractivas/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Valor añadido por persona en las industrias extractivas](https://comovaespana.es/indicador/productividad-industrias-extractivas/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Número de empresas de la industria manufacturera](https://comovaespana.es/indicador/empresas-industria-manufacturera/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Personas que trabajan en las empresas de la industria manufacturera](https://comovaespana.es/indicador/personal-empresas-industria-manufacturera/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Facturación anual de la industria manufacturera](https://comovaespana.es/indicador/facturacion-industria-manufacturera/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Valor añadido de las empresas de la industria manufacturera](https://comovaespana.es/indicador/valor-anadido-industria-manufacturera/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Valor añadido por persona en la industria manufacturera](https://comovaespana.es/indicador/productividad-industria-manufacturera/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Número de empresas del suministro de electricidad y gas](https://comovaespana.es/indicador/empresas-energia/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Personas que trabajan en las empresas del suministro de electricidad y gas](https://comovaespana.es/indicador/personal-empresas-energia/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Facturación anual del suministro de electricidad y gas](https://comovaespana.es/indicador/facturacion-energia/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Valor añadido de las empresas del suministro de electricidad y gas](https://comovaespana.es/indicador/valor-anadido-energia/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Valor añadido por persona en el suministro de electricidad y gas](https://comovaespana.es/indicador/productividad-energia/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Número de empresas del agua y los residuos](https://comovaespana.es/indicador/empresas-agua-residuos/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Personas que trabajan en las empresas del agua y los residuos](https://comovaespana.es/indicador/personal-empresas-agua-residuos/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Facturación anual del agua y los residuos](https://comovaespana.es/indicador/facturacion-agua-residuos/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Valor añadido de las empresas del agua y los residuos](https://comovaespana.es/indicador/valor-anadido-agua-residuos/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Valor añadido por persona en el agua y los residuos](https://comovaespana.es/indicador/productividad-agua-residuos/) | INE, Estadística Estructural de Empresas: Sector Industrial | annual | 2018 | Spain |
| [Número de empresas del comercio](https://comovaespana.es/indicador/empresas-comercio/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Personas que trabajan en las empresas del comercio](https://comovaespana.es/indicador/personal-empresas-comercio/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Valor añadido de las empresas del comercio](https://comovaespana.es/indicador/valor-anadido-comercio/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Valor añadido por persona en el comercio](https://comovaespana.es/indicador/productividad-comercio/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Inversión de las empresas del comercio](https://comovaespana.es/indicador/inversion-empresas-comercio/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Gastos de personal de las empresas del comercio](https://comovaespana.es/indicador/gastos-personal-comercio/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Excedente bruto de explotación del comercio](https://comovaespana.es/indicador/excedente-bruto-comercio/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Número de empresas de la venta y reparación de vehículos](https://comovaespana.es/indicador/empresas-comercio-vehiculos/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Personas que trabajan en las empresas de la venta y reparación de vehículos](https://comovaespana.es/indicador/personal-empresas-comercio-vehiculos/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Facturación anual de la venta y reparación de vehículos](https://comovaespana.es/indicador/facturacion-comercio-vehiculos/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Valor añadido de las empresas de la venta y reparación de vehículos](https://comovaespana.es/indicador/valor-anadido-comercio-vehiculos/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Valor añadido por persona en la venta y reparación de vehículos](https://comovaespana.es/indicador/productividad-comercio-vehiculos/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Número de empresas del comercio mayorista](https://comovaespana.es/indicador/empresas-comercio-mayorista/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Personas que trabajan en las empresas del comercio mayorista](https://comovaespana.es/indicador/personal-empresas-comercio-mayorista/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Facturación anual del comercio mayorista](https://comovaespana.es/indicador/facturacion-comercio-mayorista/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Valor añadido de las empresas del comercio mayorista](https://comovaespana.es/indicador/valor-anadido-comercio-mayorista/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Valor añadido por persona en el comercio mayorista](https://comovaespana.es/indicador/productividad-comercio-mayorista/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Número de empresas del comercio minorista](https://comovaespana.es/indicador/empresas-comercio-minorista/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Personas que trabajan en las empresas del comercio minorista](https://comovaespana.es/indicador/personal-empresas-comercio-minorista/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Facturación anual del comercio minorista](https://comovaespana.es/indicador/facturacion-comercio-minorista/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Valor añadido de las empresas del comercio minorista](https://comovaespana.es/indicador/valor-anadido-comercio-minorista/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Valor añadido por persona en el comercio minorista](https://comovaespana.es/indicador/productividad-comercio-minorista/) | INE, Estadística Estructural de Empresas: Sector Comercio | annual | 2018 | Spain |
| [Número de empresas de los servicios](https://comovaespana.es/indicador/empresas-servicios/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Personas que trabajan en las empresas de los servicios](https://comovaespana.es/indicador/personal-empresas-servicios/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido de las empresas de los servicios](https://comovaespana.es/indicador/valor-anadido-servicios/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido por persona en los servicios](https://comovaespana.es/indicador/productividad-servicios/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Inversión de las empresas de los servicios](https://comovaespana.es/indicador/inversion-empresas-servicios/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Gastos de personal de las empresas de los servicios](https://comovaespana.es/indicador/gastos-personal-servicios/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Excedente bruto de explotación de los servicios](https://comovaespana.es/indicador/excedente-bruto-servicios/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Número de empresas del transporte y el almacenamiento](https://comovaespana.es/indicador/empresas-transporte/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Personas que trabajan en las empresas del transporte y el almacenamiento](https://comovaespana.es/indicador/personal-empresas-transporte/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Facturación anual del transporte y el almacenamiento](https://comovaespana.es/indicador/facturacion-transporte/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido de las empresas del transporte y el almacenamiento](https://comovaespana.es/indicador/valor-anadido-transporte/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido por persona en el transporte y el almacenamiento](https://comovaespana.es/indicador/productividad-transporte/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Número de empresas de la hostelería](https://comovaespana.es/indicador/empresas-hosteleria/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Personas que trabajan en las empresas de la hostelería](https://comovaespana.es/indicador/personal-empresas-hosteleria/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Facturación anual de la hostelería](https://comovaespana.es/indicador/facturacion-hosteleria/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido de las empresas de la hostelería](https://comovaespana.es/indicador/valor-anadido-hosteleria/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido por persona en la hostelería](https://comovaespana.es/indicador/productividad-hosteleria/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Número de empresas de la información y las comunicaciones](https://comovaespana.es/indicador/empresas-informacion-comunicaciones/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Personas que trabajan en las empresas de la información y las comunicaciones](https://comovaespana.es/indicador/personal-empresas-informacion-comunicaciones/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Facturación anual de la información y las comunicaciones](https://comovaespana.es/indicador/facturacion-informacion-comunicaciones/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido de las empresas de la información y las comunicaciones](https://comovaespana.es/indicador/valor-anadido-informacion-comunicaciones/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido por persona en la información y las comunicaciones](https://comovaespana.es/indicador/productividad-informacion-comunicaciones/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Número de empresas de las actividades inmobiliarias](https://comovaespana.es/indicador/empresas-inmobiliarias/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Personas que trabajan en las empresas de las actividades inmobiliarias](https://comovaespana.es/indicador/personal-empresas-inmobiliarias/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Facturación anual de las actividades inmobiliarias](https://comovaespana.es/indicador/facturacion-inmobiliarias/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido de las empresas de las actividades inmobiliarias](https://comovaespana.es/indicador/valor-anadido-inmobiliarias/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido por persona en las actividades inmobiliarias](https://comovaespana.es/indicador/productividad-inmobiliarias/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Número de empresas de las actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/empresas-profesionales/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Personas que trabajan en las empresas de las actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/personal-empresas-profesionales/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Facturación anual de las actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/facturacion-profesionales/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido de las empresas de las actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/valor-anadido-profesionales/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido por persona en las actividades profesionales, científicas y técnicas](https://comovaespana.es/indicador/productividad-profesionales/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Número de empresas de las actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/empresas-administrativas/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Personas que trabajan en las empresas de las actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/personal-empresas-administrativas/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Facturación anual de las actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/facturacion-administrativas/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido de las empresas de las actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/valor-anadido-administrativas/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido por persona en las actividades administrativas y servicios auxiliares](https://comovaespana.es/indicador/productividad-administrativas/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Número de empresas de las actividades artísticas y recreativas](https://comovaespana.es/indicador/empresas-artisticas/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Personas que trabajan en las empresas de las actividades artísticas y recreativas](https://comovaespana.es/indicador/personal-empresas-artisticas/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Facturación anual de las actividades artísticas y recreativas](https://comovaespana.es/indicador/facturacion-artisticas/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido de las empresas de las actividades artísticas y recreativas](https://comovaespana.es/indicador/valor-anadido-artisticas/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido por persona en las actividades artísticas y recreativas](https://comovaespana.es/indicador/productividad-artisticas/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Número de empresas de otros servicios (reparaciones, peluquerías, lavanderías…)](https://comovaespana.es/indicador/empresas-otros-servicios/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Personas que trabajan en las empresas de otros servicios (reparaciones, peluquerías, lavanderías…)](https://comovaespana.es/indicador/personal-empresas-otros-servicios/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Facturación anual de otros servicios (reparaciones, peluquerías, lavanderías…)](https://comovaespana.es/indicador/facturacion-otros-servicios/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido de las empresas de otros servicios (reparaciones, peluquerías, lavanderías…)](https://comovaespana.es/indicador/valor-anadido-otros-servicios/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Valor añadido por persona en otros servicios (reparaciones, peluquerías, lavanderías…)](https://comovaespana.es/indicador/productividad-otros-servicios/) | INE, Estadística Estructural de Empresas: Sector Servicios | annual | 2018 | Spain |
| [Empresas con actividad en el año](https://comovaespana.es/indicador/empresas-activas-demografia/) | INE, Demografía Armonizada de Empresas | annual | 2014 | region |
| [Empresas nacidas en el año](https://comovaespana.es/indicador/nacimientos-empresas/) | INE, Demografía Armonizada de Empresas | annual | 2014 | region |
| [Empresas muertas en el año](https://comovaespana.es/indicador/muertes-empresas/) | INE, Demografía Armonizada de Empresas | annual | 2014 | region |
| [Empresas que siguen activas un año después de nacer](https://comovaespana.es/indicador/supervivencia-empresas-1-ano/) | INE, Demografía Armonizada de Empresas | annual | 2014 | Spain |
| [Empresas que siguen activas tres años después de nacer](https://comovaespana.es/indicador/supervivencia-empresas-3-anos/) | INE, Demografía Armonizada de Empresas | annual | 2014 | Spain |
| [Empresas que siguen activas cinco años después de nacer](https://comovaespana.es/indicador/supervivencia-empresas-5-anos/) | INE, Demografía Armonizada de Empresas | annual | 2014 | Spain |
| [Peso del turismo en la economía](https://comovaespana.es/indicador/turismo-pib-pct/) | INE, Cuenta Satélite del Turismo de España | annual | 2021 | Spain |
| [Empleo del turismo](https://comovaespana.es/indicador/empleo-turistico/) | INE, Cuenta Satélite del Turismo de España | annual | 2021 | Spain |
| [Existencias del comercio, variación anual](https://comovaespana.es/indicador/existencias-comercio/) | INE, Encuesta Coyuntural sobre Stocks y Existencias | quarterly | 2014-Q1 | Spain |
| [Empresas con asalariados que nacen](https://comovaespana.es/indicador/altas-empresas-empleadoras/) | INE, Coyuntura Demográfica de Empresas | quarterly | 2026-Q1 | region |
| [Empresas con asalariados que desaparecen](https://comovaespana.es/indicador/bajas-empresas-empleadoras/) | INE, Coyuntura Demográfica de Empresas | quarterly | 2026-Q1 | region |
| [Empresas que vuelven a tener asalariados](https://comovaespana.es/indicador/reactivaciones-empresas-empleadoras/) | INE, Coyuntura Demográfica de Empresas | quarterly | 2026-Q2 | region |
| [Autónomos que empiezan](https://comovaespana.es/indicador/altas-autonomos/) | INE, Coyuntura Demográfica de Empresas | quarterly | 2026-Q1 | region |
| [Autónomos que lo dejan](https://comovaespana.es/indicador/bajas-autonomos/) | INE, Coyuntura Demográfica de Empresas | quarterly | 2026-Q1 | region |
| [Autónomos que vuelven](https://comovaespana.es/indicador/reactivaciones-autonomos/) | INE, Coyuntura Demográfica de Empresas | quarterly | 2026-Q2 | region |
| [Empresas de capital extranjero](https://comovaespana.es/indicador/filiales-extranjeras-empresas/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Empleo en empresas de capital extranjero](https://comovaespana.es/indicador/filiales-extranjeras-ocupados/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Parte del empleo en empresas de capital extranjero](https://comovaespana.es/indicador/filiales-extranjeras-ocupados-pct/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Parte de la facturación en empresas de capital extranjero](https://comovaespana.es/indicador/filiales-extranjeras-facturacion-pct/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Parte de las ventas al extranjero que hacen empresas de capital extranjero](https://comovaespana.es/indicador/filiales-extranjeras-exportaciones-pct/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Parte del valor añadido de las empresas de capital extranjero](https://comovaespana.es/indicador/filiales-extranjeras-valor-anadido-pct/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Parte de la inversión de las empresas de capital extranjero](https://comovaespana.es/indicador/filiales-extranjeras-inversion-pct/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Facturación de las empresas de capital extranjero](https://comovaespana.es/indicador/filiales-extranjeras-facturacion/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Valor añadido de las empresas de capital extranjero](https://comovaespana.es/indicador/filiales-extranjeras-valor-anadido/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Sueldo medio en las empresas de capital extranjero](https://comovaespana.es/indicador/filiales-extranjeras-salario-medio/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Empleo en empresas de capital alemán](https://comovaespana.es/indicador/filiales-extranjeras-ocupados-alemanas/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Empleo en empresas de capital francés](https://comovaespana.es/indicador/filiales-extranjeras-ocupados-francesas/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Empleo en empresas de capital luxemburgués](https://comovaespana.es/indicador/filiales-extranjeras-ocupados-luxemburguesas/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Empleo en empresas de capital neerlandés](https://comovaespana.es/indicador/filiales-extranjeras-ocupados-neerlandesas/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Empleo en empresas de capital italiano](https://comovaespana.es/indicador/filiales-extranjeras-ocupados-italianas/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Empleo en empresas de capital sueco](https://comovaespana.es/indicador/filiales-extranjeras-ocupados-suecas/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Empleo en empresas de capital británico](https://comovaespana.es/indicador/filiales-extranjeras-ocupados-britanicas/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Empleo en empresas de capital suizo](https://comovaespana.es/indicador/filiales-extranjeras-ocupados-suizas/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Empleo en empresas de capital estadounidense](https://comovaespana.es/indicador/filiales-extranjeras-ocupados-estadounidenses/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Empleo en empresas de capital mexicano](https://comovaespana.es/indicador/filiales-extranjeras-ocupados-mexicanas/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Empleo en empresas de capital japonés](https://comovaespana.es/indicador/filiales-extranjeras-ocupados-japonesas/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Empleo en empresas de capital chino](https://comovaespana.es/indicador/filiales-extranjeras-ocupados-chinas/) | INE, Estadística de Filiales de Empresas Extranjeras en España (FILINT) | annual | 2021 | Spain |
| [Producción de los servicios, variación anual](https://comovaespana.es/indicador/produccion-servicios/) | INE, Índice de Producción del Sector Servicios | monthly | 2022-01 | Spain |
| [Noches en alojamientos de plataformas digitales](https://comovaespana.es/indicador/pernoctaciones-plataformas/) | INE, Ocupación en alojamientos turísticos a partir de datos de plataformas digitales (estadística experimental) | monthly | 2018-01 | Spain |
| [Empresas nuevas por cada 100 activas](https://comovaespana.es/indicador/natalidad-empresarial/) | Eurostat | annual | 2021 | EU average, EU countries |
| [Empresas que cierran por cada 100 activas](https://comovaespana.es/indicador/mortalidad-empresarial/) | Eurostat | annual | 2021 | EU average, EU countries |
| [Rentabilidad de las empresas](https://comovaespana.es/indicador/rentabilidad-empresas/) | Banco de España, Central de Balances Trimestral (Boletín Estadístico, cuadro 15.8) | quarterly | 1994-Q1 | Spain |

</details>

<details><summary><b>Prices</b> (259)</summary>

| Indicator | Source | Frequency | Since | Also by |
|---|---|---|---|---|
| [Inflación (IPC)](https://comovaespana.es/indicador/ipc-general/) | INE, Índice de Precios de Consumo | monthly | 1962-01 | region, province, EU average, EU countries |
| [Precio de los materiales de obra: cemento](https://comovaespana.es/indicador/precio-material-cemento/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precio de los materiales de obra: acero](https://comovaespana.es/indicador/precio-material-acero/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precio de los materiales de obra: energía](https://comovaespana.es/indicador/precio-material-energia/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precio de los materiales de obra: ligantes (betunes)](https://comovaespana.es/indicador/precio-material-ligantes/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precio de los materiales de obra: áridos y rocas](https://comovaespana.es/indicador/precio-material-aridos-rocas/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precio de los materiales de obra: cerámica](https://comovaespana.es/indicador/precio-material-ceramica/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precio de los materiales de obra: madera](https://comovaespana.es/indicador/precio-material-madera/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precio de los materiales de obra: aluminio](https://comovaespana.es/indicador/precio-material-aluminio/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precio de los materiales de obra: cobre](https://comovaespana.es/indicador/precio-material-cobre/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precio de los materiales de obra: vidrio](https://comovaespana.es/indicador/precio-material-vidrio/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precio de los materiales de obra: productos plásticos](https://comovaespana.es/indicador/precio-material-plasticos/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precio de los materiales de obra: productos químicos](https://comovaespana.es/indicador/precio-material-quimicos/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precio de los materiales de obra: materiales electrónicos](https://comovaespana.es/indicador/precio-material-materiales-electronicos/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precio de los materiales de obra: focos y luminarias](https://comovaespana.es/indicador/precio-material-focos-luminarias/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precio de los materiales de obra: explosivos](https://comovaespana.es/indicador/precio-material-explosivos/) | INE, Índices de Precios de Materiales y Energía | monthly | 2012-01 | Spain |
| [Precios de los alimentos sin elaborar](https://comovaespana.es/indicador/ipc-alimentos-sin-elaborar/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [Precios de los alimentos elaborados](https://comovaespana.es/indicador/ipc-alimentos-elaborados/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [Precios de los alimentos, las bebidas y el tabaco](https://comovaespana.es/indicador/ipc-alimentos-bebidas-tabaco/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [Precios de los alimentos frescos y la energía](https://comovaespana.es/indicador/ipc-alimentos-frescos-energia/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [Precios de los bienes industriales](https://comovaespana.es/indicador/ipc-bienes-industriales/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [Precios de los bienes industriales sin la energía](https://comovaespana.es/indicador/ipc-bienes-industriales-sin-energia/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [Precios de los bienes duraderos](https://comovaespana.es/indicador/ipc-bienes-duraderos/) | INE, Índice de Precios de Consumo | monthly | 2018-01 | region |
| [Precios de los bienes semiduraderos](https://comovaespana.es/indicador/ipc-bienes-semiduraderos/) | INE, Índice de Precios de Consumo | monthly | 2018-01 | region |
| [Precios de los bienes no duraderos](https://comovaespana.es/indicador/ipc-bienes-no-duraderos/) | INE, Índice de Precios de Consumo | monthly | 2018-01 | region |
| [Precios de los servicios sin el alquiler de vivienda](https://comovaespana.es/indicador/ipc-servicios-sin-alquiler/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [Inflación sin la energía](https://comovaespana.es/indicador/ipc-sin-energia/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [Inflación sin alimentos ni energía](https://comovaespana.es/indicador/ipc-sin-alimentos-energia/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [Precios de los carburantes y combustibles](https://comovaespana.es/indicador/ipc-carburantes/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [Inflación en los hoteles](https://comovaespana.es/indicador/ipc-hoteles/) | INE, Índice de Precios de Consumo | monthly | 2018-01 | region |
| [Inflación sin los cambios de impuestos](https://comovaespana.es/indicador/ipc-impuestos-constantes/) | INE, Índice de Precios de Consumo | monthly | 2012-01 | Spain |
| [Gasolina 95](https://comovaespana.es/indicador/gasolina-95/) | Comisión Europea, Weekly Oil Bulletin | weekly | 2005-01-03 | EU average |
| [Gasóleo A (diésel)](https://comovaespana.es/indicador/gasoleo-a/) | Comisión Europea, Weekly Oil Bulletin | weekly | 2005-01-03 | EU average |
| [Gasolina 95 en las gasolineras](https://comovaespana.es/indicador/gasolina-95-estaciones/) | Ministerio para la Transición Ecológica, precios de carburantes en las estaciones de servicio (media calculada por ¿Cómo va España?) | daily | 2012-01-01 | region, province |
| [Gasóleo A (diésel) en las gasolineras](https://comovaespana.es/indicador/gasoleo-a-estaciones/) | Ministerio para la Transición Ecológica, precios de carburantes en las estaciones de servicio (media calculada por ¿Cómo va España?) | daily | 2012-01-01 | region, province |
| [Inflación subyacente](https://comovaespana.es/indicador/ipc-subyacente/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [Precios de la energía](https://comovaespana.es/indicador/ipc-energia/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [Precios de los servicios](https://comovaespana.es/indicador/ipc-servicios/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC: Alimentos y bebidas no alcohólicas](https://comovaespana.es/indicador/ipc-grupo-alimentos/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region, province |
| [IPC: Bebidas alcohólicas y tabaco](https://comovaespana.es/indicador/ipc-grupo-alcohol-tabaco/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region, province |
| [IPC: Vestido y calzado](https://comovaespana.es/indicador/ipc-grupo-vestido/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region, province |
| [IPC: Vivienda, agua, luz y gas](https://comovaespana.es/indicador/ipc-grupo-vivienda/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region, province |
| [IPC: Muebles y artículos del hogar](https://comovaespana.es/indicador/ipc-grupo-hogar/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region, province |
| [IPC: Sanidad](https://comovaespana.es/indicador/ipc-grupo-sanidad/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region, province |
| [IPC: Transporte](https://comovaespana.es/indicador/ipc-grupo-transporte/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region, province |
| [IPC: Información y comunicaciones](https://comovaespana.es/indicador/ipc-grupo-comunicaciones/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region, province |
| [IPC: Ocio, deporte y cultura](https://comovaespana.es/indicador/ipc-grupo-ocio/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region, province |
| [IPC: Enseñanza](https://comovaespana.es/indicador/ipc-grupo-ensenanza/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region, province |
| [IPC: Restaurantes y alojamiento](https://comovaespana.es/indicador/ipc-grupo-restaurantes/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region, province |
| [IPC: Seguros y servicios financieros](https://comovaespana.es/indicador/ipc-grupo-seguros/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region, province |
| [IPC: Cuidado personal y otros](https://comovaespana.es/indicador/ipc-grupo-cuidado-personal/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region, province |
| [IPC por subgrupos: alimentos](https://comovaespana.es/indicador/ipc-subgrupo-alimentos/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: bebidas no alcohólicas](https://comovaespana.es/indicador/ipc-subgrupo-bebidas-no-alcoholicas/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: bebidas alcohólicas](https://comovaespana.es/indicador/ipc-subgrupo-bebidas-alcoholicas/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: tabaco](https://comovaespana.es/indicador/ipc-subgrupo-tabaco/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: ropa](https://comovaespana.es/indicador/ipc-subgrupo-vestido/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: calzado](https://comovaespana.es/indicador/ipc-subgrupo-calzado/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: alquiler de vivienda](https://comovaespana.es/indicador/ipc-subgrupo-alquiler-vivienda/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: mantenimiento y reparación de la vivienda](https://comovaespana.es/indicador/ipc-subgrupo-mantenimiento-vivienda/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: agua, basuras y otros servicios de la vivienda](https://comovaespana.es/indicador/ipc-subgrupo-agua-servicios-vivienda/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: electricidad, gas y otros combustibles](https://comovaespana.es/indicador/ipc-subgrupo-electricidad-gas/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: muebles y alfombras](https://comovaespana.es/indicador/ipc-subgrupo-muebles/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: textiles para el hogar](https://comovaespana.es/indicador/ipc-subgrupo-textiles-hogar/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: electrodomésticos](https://comovaespana.es/indicador/ipc-subgrupo-electrodomesticos/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: menaje del hogar](https://comovaespana.es/indicador/ipc-subgrupo-menaje/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: herramientas para la casa y el jardín](https://comovaespana.es/indicador/ipc-subgrupo-herramientas/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: limpieza y servicio doméstico](https://comovaespana.es/indicador/ipc-subgrupo-mantenimiento-hogar/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: medicamentos y productos sanitarios](https://comovaespana.es/indicador/ipc-subgrupo-medicamentos/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: médicos, dentistas y consultas](https://comovaespana.es/indicador/ipc-subgrupo-consultas-medicas/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: hospitales](https://comovaespana.es/indicador/ipc-subgrupo-hospitales/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: compra de vehículos](https://comovaespana.es/indicador/ipc-subgrupo-compra-vehiculos/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: uso del coche (carburantes, reparaciones, aparcamiento)](https://comovaespana.es/indicador/ipc-subgrupo-uso-vehiculos/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: transporte de pasajeros (tren, autobús, avión)](https://comovaespana.es/indicador/ipc-subgrupo-transporte-pasajeros/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: móviles, ordenadores y televisores](https://comovaespana.es/indicador/ipc-subgrupo-equipos-comunicacion/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: teléfono, internet y televisión de pago](https://comovaespana.es/indicador/ipc-subgrupo-servicios-comunicacion/) | INE, Índice de Precios de Consumo | monthly | 2008-01 | region |
| [IPC por subgrupos: juguetes, deporte y otros artículos de ocio](https://comovaespana.es/indicador/ipc-subgrupo-articulos-ocio/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: jardinería y mascotas](https://comovaespana.es/indicador/ipc-subgrupo-jardineria-mascotas/) | INE, Índice de Precios de Consumo | monthly | 2008-01 | region |
| [IPC por subgrupos: servicios recreativos y deportivos](https://comovaespana.es/indicador/ipc-subgrupo-servicios-ocio/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: cine, teatro, museos y otros servicios culturales](https://comovaespana.es/indicador/ipc-subgrupo-servicios-culturales/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: periódicos, libros y papelería](https://comovaespana.es/indicador/ipc-subgrupo-prensa-libros/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: viajes organizados](https://comovaespana.es/indicador/ipc-subgrupo-paquetes-turisticos/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: educación infantil y primaria](https://comovaespana.es/indicador/ipc-subgrupo-educacion-infantil-primaria/) | INE, Índice de Precios de Consumo | monthly | 2018-01 | region |
| [IPC por subgrupos: educación secundaria](https://comovaespana.es/indicador/ipc-subgrupo-educacion-secundaria/) | INE, Índice de Precios de Consumo | monthly | 2018-01 | region |
| [IPC por subgrupos: universidad y educación superior](https://comovaespana.es/indicador/ipc-subgrupo-educacion-superior/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: academias y cursos](https://comovaespana.es/indicador/ipc-subgrupo-educacion-no-reglada/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: bares, restaurantes y comedores](https://comovaespana.es/indicador/ipc-subgrupo-restaurantes/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: hoteles y alojamientos](https://comovaespana.es/indicador/ipc-subgrupo-alojamiento/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: seguros](https://comovaespana.es/indicador/ipc-subgrupo-seguros/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: servicios bancarios y financieros](https://comovaespana.es/indicador/ipc-subgrupo-servicios-financieros/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: peluquería, cosmética e higiene](https://comovaespana.es/indicador/ipc-subgrupo-cuidado-personal/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: joyas, relojes y otros efectos personales](https://comovaespana.es/indicador/ipc-subgrupo-efectos-personales/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [IPC por subgrupos: residencias, guarderías y ayuda a domicilio](https://comovaespana.es/indicador/ipc-subgrupo-proteccion-social/) | INE, Índice de Precios de Consumo | monthly | 2018-01 | region |
| [IPC por subgrupos: otros servicios (trámites, servicios jurídicos, funerarias…)](https://comovaespana.es/indicador/ipc-subgrupo-otros-servicios/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | region |
| [Cesta básica: Pan](https://comovaespana.es/indicador/cesta-pan/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | Spain |
| [Cesta básica: Leche](https://comovaespana.es/indicador/cesta-leche/) | INE, Índice de Precios de Consumo | monthly | 2018-01 | Spain |
| [Cesta básica: Huevos](https://comovaespana.es/indicador/cesta-huevos/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | Spain |
| [Cesta básica: Aceite de oliva](https://comovaespana.es/indicador/cesta-aceite-oliva/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | Spain |
| [Gasto en comida y bebida para casa por persona](https://comovaespana.es/indicador/gasto-alimentacion-hogar/) | Ministerio de Agricultura, Pesca y Alimentación, panel de consumo alimentario en hogares | monthly | 2022-01 | region |
| [Aceite de oliva virgen extra en origen](https://comovaespana.es/indicador/aceite-oliva-origen/) | Ministerio de Agricultura, Pesca y Alimentación, precios medios nacionales | weekly | 2019-01-06 | Spain |
| [Cesta básica: Carne](https://comovaespana.es/indicador/cesta-carne/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | Spain |
| [Cesta básica: Pescado fresco](https://comovaespana.es/indicador/cesta-pescado/) | INE, Índice de Precios de Consumo | monthly | 2008-01 | Spain |
| [Cesta básica: Fruta fresca](https://comovaespana.es/indicador/cesta-fruta/) | INE, Índice de Precios de Consumo | monthly | 2018-01 | Spain |
| [Cesta básica: Patatas](https://comovaespana.es/indicador/cesta-patatas/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | Spain |
| [Cesta básica: Café](https://comovaespana.es/indicador/cesta-cafe/) | INE, Índice de Precios de Consumo | monthly | 2018-01 | Spain |
| [Cesta básica: Luz](https://comovaespana.es/indicador/cesta-electricidad/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | Spain |
| [Cesta básica: Gas natural](https://comovaespana.es/indicador/cesta-gas/) | INE, Índice de Precios de Consumo | monthly | 2018-01 | Spain |
| [Cesta básica: Gasolina](https://comovaespana.es/indicador/cesta-gasolina/) | INE, Índice de Precios de Consumo | monthly | 2018-01 | Spain |
| [Cesta básica: Alquiler](https://comovaespana.es/indicador/cesta-alquiler/) | INE, Índice de Precios de Consumo | monthly | 2002-01 | Spain |
| [Cesta básica: Bares y restaurantes](https://comovaespana.es/indicador/cesta-restaurantes/) | INE, Índice de Precios de Consumo | monthly | 2018-01 | Spain |
| [Inflación armonizada (IPCA)](https://comovaespana.es/indicador/ipca-general/) | INE, Índice de Precios de Consumo Armonizado | monthly | 1997-01 | EU average, EU countries |
| [Precios de exportación de bienes de consumo, variación anual](https://comovaespana.es/indicador/precios-exportacion-consumo/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación de bienes de consumo duradero, variación anual](https://comovaespana.es/indicador/precios-exportacion-consumo-duradero/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación de bienes de consumo no duradero, variación anual](https://comovaespana.es/indicador/precios-exportacion-consumo-no-duradero/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación de bienes de equipo, variación anual](https://comovaespana.es/indicador/precios-exportacion-equipo/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación de bienes intermedios, variación anual](https://comovaespana.es/indicador/precios-exportacion-intermedios/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación de la energía, variación anual](https://comovaespana.es/indicador/precios-exportacion-energia/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación sin la energía, variación anual](https://comovaespana.es/indicador/precios-exportacion-sin-energia/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación con la zona euro, variación anual](https://comovaespana.es/indicador/precios-exportacion-zona-euro/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2022-01 | Spain |
| [Precios de exportación con países fuera de la zona euro, variación anual](https://comovaespana.es/indicador/precios-exportacion-fuera-euro/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2022-01 | Spain |
| [Precios de importación de bienes de consumo, variación anual](https://comovaespana.es/indicador/precios-importacion-consumo/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación de bienes de consumo duradero, variación anual](https://comovaespana.es/indicador/precios-importacion-consumo-duradero/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación de bienes de consumo no duradero, variación anual](https://comovaespana.es/indicador/precios-importacion-consumo-no-duradero/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación de bienes de equipo, variación anual](https://comovaespana.es/indicador/precios-importacion-equipo/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación de bienes intermedios, variación anual](https://comovaespana.es/indicador/precios-importacion-intermedios/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación de la energía, variación anual](https://comovaespana.es/indicador/precios-importacion-energia/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación sin la energía, variación anual](https://comovaespana.es/indicador/precios-importacion-sin-energia/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación con la zona euro, variación anual](https://comovaespana.es/indicador/precios-importacion-zona-euro/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2022-01 | Spain |
| [Precios de importación con países fuera de la zona euro, variación anual](https://comovaespana.es/indicador/precios-importacion-fuera-euro/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2022-01 | Spain |
| [Precios de exportación: minerales metálicos, variación anual](https://comovaespana.es/indicador/precios-exportacion-minerales-metalicos/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: otras industrias extractivas (canteras, arena, sal), variación anual](https://comovaespana.es/indicador/precios-exportacion-otras-extractivas/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: alimentación, variación anual](https://comovaespana.es/indicador/precios-exportacion-alimentacion/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: bebidas, variación anual](https://comovaespana.es/indicador/precios-exportacion-bebidas/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: tabaco, variación anual](https://comovaespana.es/indicador/precios-exportacion-tabaco/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: textil, variación anual](https://comovaespana.es/indicador/precios-exportacion-textil/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: confección de ropa, variación anual](https://comovaespana.es/indicador/precios-exportacion-confeccion/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: cuero y calzado, variación anual](https://comovaespana.es/indicador/precios-exportacion-cuero-calzado/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: madera y corcho, variación anual](https://comovaespana.es/indicador/precios-exportacion-madera/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: papel, variación anual](https://comovaespana.es/indicador/precios-exportacion-papel/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: artes gráficas, variación anual](https://comovaespana.es/indicador/precios-exportacion-artes-graficas/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2014-01 | Spain |
| [Precios de exportación: coquerías y refino de petróleo, variación anual](https://comovaespana.es/indicador/precios-exportacion-refino/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: química, variación anual](https://comovaespana.es/indicador/precios-exportacion-quimica/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: productos farmacéuticos, variación anual](https://comovaespana.es/indicador/precios-exportacion-farmaceutica/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: caucho y plásticos, variación anual](https://comovaespana.es/indicador/precios-exportacion-caucho-plasticos/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: minerales no metálicos (cemento, vidrio, cerámica), variación anual](https://comovaespana.es/indicador/precios-exportacion-minerales-no-metalicos/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: metalurgia, variación anual](https://comovaespana.es/indicador/precios-exportacion-metalurgia/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: productos metálicos, variación anual](https://comovaespana.es/indicador/precios-exportacion-productos-metalicos/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: productos informáticos, electrónicos y ópticos, variación anual](https://comovaespana.es/indicador/precios-exportacion-informatica-electronica/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: material y equipo eléctrico, variación anual](https://comovaespana.es/indicador/precios-exportacion-material-electrico/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: maquinaria y equipo, variación anual](https://comovaespana.es/indicador/precios-exportacion-maquinaria/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: vehículos de motor, variación anual](https://comovaespana.es/indicador/precios-exportacion-vehiculos/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: otro material de transporte (barcos, trenes, aviones), variación anual](https://comovaespana.es/indicador/precios-exportacion-otro-transporte/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: muebles, variación anual](https://comovaespana.es/indicador/precios-exportacion-muebles/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: otras manufacturas (joyería, juguetes, material médico…), variación anual](https://comovaespana.es/indicador/precios-exportacion-otras-manufactureras/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación: reparación e instalación de maquinaria, variación anual](https://comovaespana.es/indicador/precios-exportacion-reparacion-maquinaria/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2014-01 | Spain |
| [Precios de exportación: electricidad y gas, variación anual](https://comovaespana.es/indicador/precios-exportacion-electricidad-gas/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: carbón, variación anual](https://comovaespana.es/indicador/precios-importacion-carbon/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: petróleo crudo y gas natural, variación anual](https://comovaespana.es/indicador/precios-importacion-petroleo-gas/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: minerales metálicos, variación anual](https://comovaespana.es/indicador/precios-importacion-minerales-metalicos/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: otras industrias extractivas (canteras, arena, sal), variación anual](https://comovaespana.es/indicador/precios-importacion-otras-extractivas/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: alimentación, variación anual](https://comovaespana.es/indicador/precios-importacion-alimentacion/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: bebidas, variación anual](https://comovaespana.es/indicador/precios-importacion-bebidas/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: tabaco, variación anual](https://comovaespana.es/indicador/precios-importacion-tabaco/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: textil, variación anual](https://comovaespana.es/indicador/precios-importacion-textil/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: confección de ropa, variación anual](https://comovaespana.es/indicador/precios-importacion-confeccion/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: cuero y calzado, variación anual](https://comovaespana.es/indicador/precios-importacion-cuero-calzado/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: madera y corcho, variación anual](https://comovaespana.es/indicador/precios-importacion-madera/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: papel, variación anual](https://comovaespana.es/indicador/precios-importacion-papel/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: coquerías y refino de petróleo, variación anual](https://comovaespana.es/indicador/precios-importacion-refino/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: química, variación anual](https://comovaespana.es/indicador/precios-importacion-quimica/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: productos farmacéuticos, variación anual](https://comovaespana.es/indicador/precios-importacion-farmaceutica/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: caucho y plásticos, variación anual](https://comovaespana.es/indicador/precios-importacion-caucho-plasticos/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: minerales no metálicos (cemento, vidrio, cerámica), variación anual](https://comovaespana.es/indicador/precios-importacion-minerales-no-metalicos/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: metalurgia, variación anual](https://comovaespana.es/indicador/precios-importacion-metalurgia/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: productos metálicos, variación anual](https://comovaespana.es/indicador/precios-importacion-productos-metalicos/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: productos informáticos, electrónicos y ópticos, variación anual](https://comovaespana.es/indicador/precios-importacion-informatica-electronica/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: material y equipo eléctrico, variación anual](https://comovaespana.es/indicador/precios-importacion-material-electrico/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: maquinaria y equipo, variación anual](https://comovaespana.es/indicador/precios-importacion-maquinaria/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: vehículos de motor, variación anual](https://comovaespana.es/indicador/precios-importacion-vehiculos/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: otro material de transporte (barcos, trenes, aviones), variación anual](https://comovaespana.es/indicador/precios-importacion-otro-transporte/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: muebles, variación anual](https://comovaespana.es/indicador/precios-importacion-muebles/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: otras manufacturas (joyería, juguetes, material médico…), variación anual](https://comovaespana.es/indicador/precios-importacion-otras-manufactureras/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación: electricidad y gas, variación anual](https://comovaespana.es/indicador/precios-importacion-electricidad-gas/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de exportación, variación anual](https://comovaespana.es/indicador/precios-exportacion/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precios de importación, variación anual](https://comovaespana.es/indicador/precios-importacion/) | INE, Índices de Precios de Exportación y de Importación de Productos Industriales | monthly | 2006-01 | Spain |
| [Precio medio de una cajetilla de tabaco](https://comovaespana.es/indicador/precio-cajetilla-tabaco/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 1995 | Spain |
| [Precio medio de un coche nuevo, sin impuestos](https://comovaespana.es/indicador/precio-coche-nuevo-sin-impuestos/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 2008 | region |
| [Precios industriales, variación anual](https://comovaespana.es/indicador/precios-industriales/) | INE, Índices de Precios Industriales | monthly | 1976-01 | region, EU average, EU countries |
| [Precios industriales de los bienes de consumo, variación anual](https://comovaespana.es/indicador/precios-industriales-consumo/) | INE, Índices de Precios Industriales | monthly | 1976-01 | region, EU average, EU countries |
| [Precios industriales: otras industrias extractivas (canteras, arena, sal), variación anual](https://comovaespana.es/indicador/precios-industriales-otras-extractivas/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: alimentación, variación anual](https://comovaespana.es/indicador/precios-industriales-alimentacion/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: bebidas, variación anual](https://comovaespana.es/indicador/precios-industriales-bebidas/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: tabaco, variación anual](https://comovaespana.es/indicador/precios-industriales-tabaco/) | INE, Índices de Precios Industriales | monthly | 1976-01 | Spain |
| [Precios industriales: textil, variación anual](https://comovaespana.es/indicador/precios-industriales-textil/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: confección de ropa, variación anual](https://comovaespana.es/indicador/precios-industriales-confeccion/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: cuero y calzado, variación anual](https://comovaespana.es/indicador/precios-industriales-cuero-calzado/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: madera y corcho, variación anual](https://comovaespana.es/indicador/precios-industriales-madera/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: papel, variación anual](https://comovaespana.es/indicador/precios-industriales-papel/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: artes gráficas, variación anual](https://comovaespana.es/indicador/precios-industriales-artes-graficas/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: coquerías y refino de petróleo, variación anual](https://comovaespana.es/indicador/precios-industriales-refino/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: química, variación anual](https://comovaespana.es/indicador/precios-industriales-quimica/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: productos farmacéuticos, variación anual](https://comovaespana.es/indicador/precios-industriales-farmaceutica/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: caucho y plásticos, variación anual](https://comovaespana.es/indicador/precios-industriales-caucho-plasticos/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: minerales no metálicos (cemento, vidrio, cerámica), variación anual](https://comovaespana.es/indicador/precios-industriales-minerales-no-metalicos/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: metalurgia, variación anual](https://comovaespana.es/indicador/precios-industriales-metalurgia/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: productos metálicos, variación anual](https://comovaespana.es/indicador/precios-industriales-productos-metalicos/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: productos informáticos, electrónicos y ópticos, variación anual](https://comovaespana.es/indicador/precios-industriales-informatica-electronica/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: material y equipo eléctrico, variación anual](https://comovaespana.es/indicador/precios-industriales-material-electrico/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: maquinaria y equipo, variación anual](https://comovaespana.es/indicador/precios-industriales-maquinaria/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: vehículos de motor, variación anual](https://comovaespana.es/indicador/precios-industriales-vehiculos/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: otro material de transporte (barcos, trenes, aviones), variación anual](https://comovaespana.es/indicador/precios-industriales-otro-transporte/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: muebles, variación anual](https://comovaespana.es/indicador/precios-industriales-muebles/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: otras manufacturas (joyería, juguetes, material médico…), variación anual](https://comovaespana.es/indicador/precios-industriales-otras-manufactureras/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: reparación e instalación de maquinaria, variación anual](https://comovaespana.es/indicador/precios-industriales-reparacion-maquinaria/) | INE, Índices de Precios Industriales | monthly | 2014-01 | EU average, EU countries |
| [Precios industriales: electricidad y gas, variación anual](https://comovaespana.es/indicador/precios-industriales-electricidad-gas/) | INE, Índices de Precios Industriales | monthly | 1976-01 | EU average, EU countries |
| [Precios industriales: captación y distribución de agua, variación anual](https://comovaespana.es/indicador/precios-industriales-agua/) | INE, Índices de Precios Industriales | monthly | 2008-01 | EU average, EU countries |
| [Precios industriales de los bienes de consumo duradero, variación anual](https://comovaespana.es/indicador/precios-industriales-consumo-duradero/) | INE, Índices de Precios Industriales | monthly | 1976-01 | region, EU average, EU countries |
| [Precios industriales de los bienes de consumo no duradero, variación anual](https://comovaespana.es/indicador/precios-industriales-consumo-no-duradero/) | INE, Índices de Precios Industriales | monthly | 1976-01 | region, EU average, EU countries |
| [Precios industriales de los bienes de equipo, variación anual](https://comovaespana.es/indicador/precios-industriales-equipo/) | INE, Índices de Precios Industriales | monthly | 1976-01 | region, EU average, EU countries |
| [Precios industriales de los bienes intermedios, variación anual](https://comovaespana.es/indicador/precios-industriales-intermedios/) | INE, Índices de Precios Industriales | monthly | 1976-01 | region, EU average, EU countries |
| [Precios industriales de la energía, variación anual](https://comovaespana.es/indicador/precios-industriales-energia/) | INE, Índices de Precios Industriales | monthly | 1976-01 | region, EU average, EU countries |
| [Precios industriales sin la energía, variación anual](https://comovaespana.es/indicador/precios-industriales-sin-energia/) | INE, Índices de Precios Industriales | monthly | 1976-01 | region |
| [Índice de Garantía de Competitividad](https://comovaespana.es/indicador/indice-garantia-competitividad/) | INE, Índice de Garantía de la Competitividad | monthly | 2015-01 | Spain |
| [Precios de los servicios a empresas, variación anual](https://comovaespana.es/indicador/precios-servicios-empresas/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: transporte y almacenamiento, variación anual](https://comovaespana.es/indicador/precios-servicios-transporte/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: transporte por carretera, tren y tubería, variación anual](https://comovaespana.es/indicador/precios-servicios-transporte-terrestre/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: transporte marítimo, variación anual](https://comovaespana.es/indicador/precios-servicios-transporte-maritimo/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: transporte marítimo de pasajeros, variación anual](https://comovaespana.es/indicador/precios-servicios-transporte-maritimo-pasajeros/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: transporte marítimo de mercancías, variación anual](https://comovaespana.es/indicador/precios-servicios-transporte-maritimo-mercancias/) | INE, Índices de Precios del Sector Servicios | quarterly | 2008-Q1 | Spain |
| [Precios de los servicios a empresas: transporte aéreo de pasajeros, variación anual](https://comovaespana.es/indicador/precios-servicios-transporte-aereo/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: almacenamiento y actividades anexas al transporte, variación anual](https://comovaespana.es/indicador/precios-servicios-almacenamiento/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: depósito y almacenamiento, variación anual](https://comovaespana.es/indicador/precios-servicios-deposito/) | INE, Índices de Precios del Sector Servicios | quarterly | 2008-Q1 | Spain |
| [Precios de los servicios a empresas: manipulación de mercancías, variación anual](https://comovaespana.es/indicador/precios-servicios-manipulacion-mercancias/) | INE, Índices de Precios del Sector Servicios | quarterly | 2008-Q1 | Spain |
| [Precios de los servicios a empresas: correos y mensajería, variación anual](https://comovaespana.es/indicador/precios-servicios-correos/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: hostelería, variación anual](https://comovaespana.es/indicador/precios-servicios-hosteleria/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: hoteles y otros alojamientos, variación anual](https://comovaespana.es/indicador/precios-servicios-alojamiento/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: comidas y bebidas, variación anual](https://comovaespana.es/indicador/precios-servicios-restauracion/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: información y comunicaciones, variación anual](https://comovaespana.es/indicador/precios-servicios-informacion-comunicaciones/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: edición, variación anual](https://comovaespana.es/indicador/precios-servicios-edicion/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: cine, vídeo, televisión y música, variación anual](https://comovaespana.es/indicador/precios-servicios-cine-video-musica/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: emisión de radio y televisión, variación anual](https://comovaespana.es/indicador/precios-servicios-radio-television/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: telecomunicaciones, variación anual](https://comovaespana.es/indicador/precios-servicios-telecomunicaciones/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: telecomunicaciones para empresas, variación anual](https://comovaespana.es/indicador/precios-servicios-telecomunicaciones-empresas/) | INE, Índices de Precios del Sector Servicios | quarterly | 2008-Q1 | Spain |
| [Precios de los servicios a empresas: telecomunicaciones para hogares, variación anual](https://comovaespana.es/indicador/precios-servicios-telecomunicaciones-hogares/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: programación y consultoría informática, variación anual](https://comovaespana.es/indicador/precios-servicios-informatica/) | INE, Índices de Precios del Sector Servicios | quarterly | 2008-Q1 | Spain |
| [Precios de los servicios a empresas: proceso de datos, hosting y portales web, variación anual](https://comovaespana.es/indicador/precios-servicios-servicios-informacion/) | INE, Índices de Precios del Sector Servicios | quarterly | 2008-Q1 | Spain |
| [Precios de los servicios a empresas: actividades inmobiliarias, variación anual](https://comovaespana.es/indicador/precios-servicios-inmobiliarias/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: actividades profesionales, científicas y técnicas, variación anual](https://comovaespana.es/indicador/precios-servicios-profesionales/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: abogados, gestorías y contabilidad, variación anual](https://comovaespana.es/indicador/precios-servicios-juridicas-contabilidad/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: consultoría de gestión, variación anual](https://comovaespana.es/indicador/precios-servicios-consultoria/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: arquitectura, ingeniería y ensayos técnicos, variación anual](https://comovaespana.es/indicador/precios-servicios-arquitectura-ingenieria/) | INE, Índices de Precios del Sector Servicios | quarterly | 2008-Q1 | Spain |
| [Precios de los servicios a empresas: publicidad, variación anual](https://comovaespana.es/indicador/precios-servicios-publicidad/) | INE, Índices de Precios del Sector Servicios | quarterly | 2008-Q1 | Spain |
| [Precios de los servicios a empresas: estudios de mercado, variación anual](https://comovaespana.es/indicador/precios-servicios-estudios-mercado/) | INE, Índices de Precios del Sector Servicios | quarterly | 2008-Q1 | Spain |
| [Precios de los servicios a empresas: actividades administrativas y servicios auxiliares, variación anual](https://comovaespana.es/indicador/precios-servicios-administrativas/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: alquiler de vehículos, máquinas y otros bienes, variación anual](https://comovaespana.es/indicador/precios-servicios-alquiler/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: agencias de colocación y empresas de trabajo temporal, variación anual](https://comovaespana.es/indicador/precios-servicios-empleo/) | INE, Índices de Precios del Sector Servicios | quarterly | 2008-Q1 | Spain |
| [Precios de los servicios a empresas: agencias de viajes y operadores turísticos, variación anual](https://comovaespana.es/indicador/precios-servicios-agencias-viajes/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: seguridad privada, variación anual](https://comovaespana.es/indicador/precios-servicios-seguridad/) | INE, Índices de Precios del Sector Servicios | quarterly | 2008-Q1 | Spain |
| [Precios de los servicios a empresas: limpieza y servicios a edificios, variación anual](https://comovaespana.es/indicador/precios-servicios-limpieza/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |
| [Precios de los servicios a empresas: servicios de oficina y otros servicios a empresas, variación anual](https://comovaespana.es/indicador/precios-servicios-oficina/) | INE, Índices de Precios del Sector Servicios | quarterly | 2022-Q1 | Spain |

</details>

<details><summary><b>Housing</b> (145)</summary>

| Indicator | Source | Frequency | Since | Also by |
|---|---|---|---|---|
| [Precio de la vivienda](https://comovaespana.es/indicador/precio-vivienda/) | INE, Índice de Precios de Vivienda | quarterly | 2007-Q1 | region, EU average, EU countries |
| [Precio del alquiler](https://comovaespana.es/indicador/precio-alquiler/) | INE, Índice de Precios de Vivienda en Alquiler | annual | 2012 | region, province, municipality |
| [Subida del alquiler de casas unifamiliares](https://comovaespana.es/indicador/precio-alquiler-unifamiliar/) | INE, Índice de Precios de Vivienda en Alquiler | annual | 2012 | region, province |
| [Subida del alquiler de pisos](https://comovaespana.es/indicador/precio-alquiler-pisos/) | INE, Índice de Precios de Vivienda en Alquiler | annual | 2012 | region, province |
| [Subida del alquiler en contratos nuevos](https://comovaespana.es/indicador/precio-alquiler-nuevos-contratos/) | INE, Índice de Precios de Vivienda en Alquiler | annual | 2021 | region, province |
| [Subida del alquiler en contratos que siguen](https://comovaespana.es/indicador/precio-alquiler-contratos-vigentes/) | INE, Índice de Precios de Vivienda en Alquiler | annual | 2021 | region, province |
| [Subida del alquiler de viviendas de hasta 60 m²](https://comovaespana.es/indicador/precio-alquiler-hasta-60m2/) | INE, Índice de Precios de Vivienda en Alquiler | annual | 2012 | region, province |
| [Subida del alquiler de viviendas de 60 a 75 m²](https://comovaespana.es/indicador/precio-alquiler-60-75m2/) | INE, Índice de Precios de Vivienda en Alquiler | annual | 2012 | region, province |
| [Subida del alquiler de viviendas de 75 a 90 m²](https://comovaespana.es/indicador/precio-alquiler-75-90m2/) | INE, Índice de Precios de Vivienda en Alquiler | annual | 2012 | region, province |
| [Subida del alquiler de viviendas de 90 a 120 m²](https://comovaespana.es/indicador/precio-alquiler-90-120m2/) | INE, Índice de Precios de Vivienda en Alquiler | annual | 2012 | region, province |
| [Subida del alquiler de viviendas de 120 a 150 m²](https://comovaespana.es/indicador/precio-alquiler-120-150m2/) | INE, Índice de Precios de Vivienda en Alquiler | annual | 2012 | region, province |
| [Subida del alquiler de viviendas de más de 150 m²](https://comovaespana.es/indicador/precio-alquiler-mas-150m2/) | INE, Índice de Precios de Vivienda en Alquiler | annual | 2012 | region, province |
| [Hipotecas sobre todo tipo de fincas](https://comovaespana.es/indicador/hipotecas-total-fincas/) | INE, Estadística de Hipotecas | monthly | 2003-01 | region |
| [Hipotecas sobre fincas rústicas](https://comovaespana.es/indicador/hipotecas-fincas-rusticas/) | INE, Estadística de Hipotecas | monthly | 2003-01 | region |
| [Hipotecas sobre fincas urbanas](https://comovaespana.es/indicador/hipotecas-fincas-urbanas/) | INE, Estadística de Hipotecas | monthly | 2003-01 | region |
| [Hipotecas sobre solares](https://comovaespana.es/indicador/hipotecas-solares/) | INE, Estadística de Hipotecas | monthly | 2003-01 | region |
| [Hipotecas sobre locales, naves y otras fincas urbanas](https://comovaespana.es/indicador/hipotecas-otras-urbanas/) | INE, Estadística de Hipotecas | monthly | 2003-01 | region |
| [Dinero prestado en hipotecas (todas las fincas)](https://comovaespana.es/indicador/importe-hipotecas-total/) | INE, Estadística de Hipotecas | monthly | 2003-01 | region |
| [Dinero prestado en hipotecas sobre viviendas](https://comovaespana.es/indicador/importe-hipotecas-vivienda/) | INE, Estadística de Hipotecas | monthly | 2003-01 | region |
| [Hipotecas concedidas por bancos](https://comovaespana.es/indicador/hipotecas-bancos/) | INE, Estadística de Hipotecas | monthly | 2003-01 | region |
| [Hipotecas concedidas por otras entidades](https://comovaespana.es/indicador/hipotecas-otras-entidades/) | INE, Estadística de Hipotecas | monthly | 2003-01 | region |
| [Interés medio de las hipotecas sobre viviendas inscritas](https://comovaespana.es/indicador/interes-hipotecas-vivienda/) | INE, Estadística de Hipotecas | monthly | 2003-01 | Spain |
| [Interés medio de las hipotecas sobre viviendas a tipo fijo](https://comovaespana.es/indicador/interes-hipotecas-vivienda-fijo/) | INE, Estadística de Hipotecas | monthly | 2003-01 | Spain |
| [Interés medio de las hipotecas sobre viviendas a tipo variable](https://comovaespana.es/indicador/interes-hipotecas-vivienda-variable/) | INE, Estadística de Hipotecas | monthly | 2003-01 | Spain |
| [Interés medio de las hipotecas sobre todas las fincas inscritas](https://comovaespana.es/indicador/interes-hipotecas-fincas/) | INE, Estadística de Hipotecas | monthly | 2003-01 | Spain |
| [Plazo medio de las hipotecas sobre viviendas](https://comovaespana.es/indicador/plazo-hipotecas-vivienda/) | INE, Estadística de Hipotecas | monthly | 2003-01 | Spain |
| [Plazo medio de las hipotecas sobre todas las fincas](https://comovaespana.es/indicador/plazo-hipotecas-fincas/) | INE, Estadística de Hipotecas | monthly | 2003-01 | Spain |
| [Hipotecas que cambian sus condiciones](https://comovaespana.es/indicador/hipotecas-cambios/) | INE, Estadística de Hipotecas | monthly | 2006-01 | region |
| [Hipotecas renegociadas con el mismo banco](https://comovaespana.es/indicador/hipotecas-novaciones/) | INE, Estadística de Hipotecas | monthly | 2006-01 | region |
| [Hipotecas que cambian de titular](https://comovaespana.es/indicador/hipotecas-subrogacion-deudor/) | INE, Estadística de Hipotecas | monthly | 2006-01 | region |
| [Hipotecas que se cambian de banco](https://comovaespana.es/indicador/hipotecas-cambio-banco/) | INE, Estadística de Hipotecas | monthly | 2006-01 | region |
| [Hipotecas canceladas](https://comovaespana.es/indicador/hipotecas-canceladas/) | INE, Estadística de Hipotecas | monthly | 2006-01 | region |
| [Hipotecas sobre viviendas canceladas](https://comovaespana.es/indicador/hipotecas-canceladas-vivienda/) | INE, Estadística de Hipotecas | monthly | 2006-01 | region |
| [Fincas que cambian de dueño](https://comovaespana.es/indicador/fincas-transmitidas/) | INE, Estadística de Transmisiones de Derechos de la Propiedad | monthly | 2007-01 | region, province |
| [Fincas rústicas que cambian de dueño](https://comovaespana.es/indicador/fincas-rusticas-transmitidas/) | INE, Estadística de Transmisiones de Derechos de la Propiedad | monthly | 2007-01 | region, province |
| [Fincas urbanas que cambian de dueño](https://comovaespana.es/indicador/fincas-urbanas-transmitidas/) | INE, Estadística de Transmisiones de Derechos de la Propiedad | monthly | 2007-01 | region, province |
| [Solares que cambian de dueño](https://comovaespana.es/indicador/solares-transmitidos/) | INE, Estadística de Transmisiones de Derechos de la Propiedad | monthly | 2007-01 | region, province |
| [Locales, garajes y otras fincas urbanas que cambian de dueño](https://comovaespana.es/indicador/otras-urbanas-transmitidas/) | INE, Estadística de Transmisiones de Derechos de la Propiedad | monthly | 2007-01 | region, province |
| [Viviendas que cambian de dueño](https://comovaespana.es/indicador/viviendas-transmitidas/) | INE, Estadística de Transmisiones de Derechos de la Propiedad | monthly | 2007-01 | region, province |
| [Viviendas que se intercambian (permutas)](https://comovaespana.es/indicador/permutas-viviendas/) | INE, Estadística de Transmisiones de Derechos de la Propiedad | monthly | 2007-01 | region, province |
| [Compraventas de vivienda libre](https://comovaespana.es/indicador/compraventas-vivienda-libre/) | INE, Estadística de Transmisiones de Derechos de la Propiedad | monthly | 2007-01 | region, province |
| [Compraventas de vivienda protegida](https://comovaespana.es/indicador/compraventas-vivienda-protegida/) | INE, Estadística de Transmisiones de Derechos de la Propiedad | monthly | 2007-01 | region, province |
| [Hipotecas sobre viviendas](https://comovaespana.es/indicador/hipotecas-vivienda/) | INE, Estadística de Hipotecas | monthly | 2003-01 | region |
| [Importe medio de las hipotecas sobre viviendas](https://comovaespana.es/indicador/importe-medio-hipoteca/) | INE, Estadística de Hipotecas | monthly | 2003-01 | region |
| [Hipotecas a tipo fijo](https://comovaespana.es/indicador/hipotecas-tipo-fijo/) | INE, Estadística de Hipotecas | monthly | 2003-01 | Spain |
| [Años de renta para comprar una vivienda](https://comovaespana.es/indicador/vivienda-anos-renta/) | Banco de España, indicadores de accesibilidad de la vivienda (cuadro 1.5 de la Síntesis de indicadores) | quarterly | 1987-Q1 | Spain |
| [Parte de la renta que se iría en la hipoteca](https://comovaespana.es/indicador/hipoteca-esfuerzo/) | Banco de España, indicadores de accesibilidad de la vivienda (cuadro 1.5 de la Síntesis de indicadores) | quarterly | 1987-Q1 | Spain |
| [Rentabilidad bruta del alquiler](https://comovaespana.es/indicador/alquiler-rentabilidad-bruta/) | Banco de España, indicadores de accesibilidad de la vivienda (cuadro 1.5 de la Síntesis de indicadores) | quarterly | 1987-Q4 | Spain |
| [Morosidad de las hipotecas de los hogares](https://comovaespana.es/indicador/hipotecas-morosidad/) | Banco de España, indicadores de accesibilidad de la vivienda (cuadro 1.5 de la Síntesis de indicadores) | quarterly | 1988-Q4 | Spain |
| [Ejecuciones hipotecarias sobre vivienda habitual](https://comovaespana.es/indicador/ejecuciones-hipotecarias/) | INE, Estadística sobre Ejecuciones Hipotecarias | quarterly | 2014-Q1 | Spain |
| [Alquiler de un piso de 80 m² (Fotocasa)](https://comovaespana.es/indicador/alquiler-piso-fotocasa/) | Índice Inmobiliario Fotocasa | monthly | 2019-10 | region, province, municipality |
| [Alquiler de un piso de 80 m² (idealista)](https://comovaespana.es/indicador/alquiler-piso-idealista/) | idealista, informe de precios del alquiler | monthly | 2026-11 | region, province, municipality |
| [Alquiler anunciado (Fotocasa)](https://comovaespana.es/indicador/alquiler-fotocasa/) | Índice Inmobiliario Fotocasa | monthly | 2019-10 | region, province, municipality |
| [Alquiler anunciado (idealista)](https://comovaespana.es/indicador/alquiler-idealista/) | idealista, informe de precios del alquiler | monthly | 2026-11 | region, province, municipality |
| [Alquiler mensual de los contratos (oficial, SERPAVI)](https://comovaespana.es/indicador/alquiler-medio/) | Ministerio de Vivienda y Agenda Urbana, Sistema Estatal de Índices de Alquiler de Vivienda | annual | 2011 | region, province, municipality |
| [Alquiler por metro cuadrado de los contratos (oficial, SERPAVI)](https://comovaespana.es/indicador/alquiler-m2/) | Ministerio de Vivienda y Agenda Urbana, Sistema Estatal de Índices de Alquiler de Vivienda | annual | 2011 | region, province, municipality |
| [Índice del alquiler](https://comovaespana.es/indicador/alquiler-indice/) | INE, Índice de Precios de Vivienda en Alquiler | annual | 2011 | region, province, municipality |
| [Precio de la vivienda por metro cuadrado](https://comovaespana.es/indicador/precio-vivienda-m2/) | Ministerio de Vivienda y Agenda Urbana, valor tasado de la vivienda libre | quarterly | 1995-Q1 | region, province, municipality |
| [Compraventas de vivienda](https://comovaespana.es/indicador/compraventas-vivienda/) | INE, Estadística de Transmisiones de Derechos de la Propiedad | monthly | 2007-01 | region, province |
| [Compraventas de vivienda en cada municipio](https://comovaespana.es/indicador/transacciones-vivienda/) | Ministerio de Vivienda y Agenda Urbana, estadística de transacciones inmobiliarias (con datos del Consejo General del Notariado) | quarterly | 2004-Q1 | region, province, municipality |
| [Viviendas protegidas iniciadas](https://comovaespana.es/indicador/viviendas-protegidas-iniciadas/) | Ministerio de Vivienda y Agenda Urbana, estadística de vivienda protegida | monthly | 2008-01 | region, province |
| [Viviendas protegidas terminadas](https://comovaespana.es/indicador/viviendas-protegidas-terminadas/) | Ministerio de Vivienda y Agenda Urbana, estadística de vivienda protegida | monthly | 2008-01 | region, province |
| [Viviendas protegidas terminadas para alquiler](https://comovaespana.es/indicador/viviendas-protegidas-terminadas-alquiler/) | Ministerio de Vivienda y Agenda Urbana, estadística de vivienda protegida | monthly | 2014-01 | region, province |
| [Viviendas protegidas terminadas de promotor público](https://comovaespana.es/indicador/viviendas-protegidas-terminadas-promotor-publico/) | Ministerio de Vivienda y Agenda Urbana, estadística de vivienda protegida | monthly | 2014-01 | region, province |
| [Viviendas con rehabilitación protegida aprobada](https://comovaespana.es/indicador/rehabilitacion-protegida-viviendas/) | Ministerio de Vivienda y Agenda Urbana, estadística de rehabilitación protegida | monthly | 2011-01 | region, province |
| [Viviendas libres iniciadas](https://comovaespana.es/indicador/viviendas-libres-iniciadas/) | Ministerio de Vivienda y Agenda Urbana, estadística de vivienda libre | monthly | 2008-01 | region, province |
| [Viviendas libres terminadas](https://comovaespana.es/indicador/viviendas-libres-terminadas/) | Ministerio de Vivienda y Agenda Urbana, estadística de vivienda libre | monthly | 2008-01 | region, province |
| [Parque de viviendas](https://comovaespana.es/indicador/parque-viviendas/) | Ministerio de Vivienda y Agenda Urbana, estimación del parque de viviendas | annual | 2001 | region, province |
| [Viviendas principales](https://comovaespana.es/indicador/viviendas-principales/) | Ministerio de Vivienda y Agenda Urbana, estimación del parque de viviendas | annual | 2001 | region, province |
| [Precio del suelo urbano](https://comovaespana.es/indicador/precio-suelo-urbano/) | Ministerio de Vivienda y Agenda Urbana, estadística de precios de suelo urbano | quarterly | 2004-Q1 | region, province |
| [Compraventas de suelo urbano](https://comovaespana.es/indicador/transacciones-suelo/) | Ministerio de Vivienda y Agenda Urbana, estadística de precios de suelo urbano | quarterly | 2004-Q1 | region, province |
| [Valor del suelo urbano vendido](https://comovaespana.es/indicador/valor-transacciones-suelo/) | Ministerio de Vivienda y Agenda Urbana, estadística de precios de suelo urbano | quarterly | 2004-Q1 | region, province |
| [Superficie de suelo urbano vendida](https://comovaespana.es/indicador/superficie-transacciones-suelo/) | Ministerio de Vivienda y Agenda Urbana, estadística de precios de suelo urbano | quarterly | 2004-Q1 | region, province |
| [Precio de la vivienda protegida por metro cuadrado](https://comovaespana.es/indicador/precio-vivienda-protegida-m2/) | Ministerio de Vivienda y Agenda Urbana, valor tasado de la vivienda protegida | quarterly | 2005-Q1 | region, province |
| [Precio medio de compraventa de una vivienda](https://comovaespana.es/indicador/precio-compraventa-vivienda/) | INE, Indicadores Urbanos (con las escrituras de compraventa del Consejo General del Notariado) | annual | 2010 | municipality |
| [Precio de compraventa de la vivienda por metro cuadrado](https://comovaespana.es/indicador/precio-compraventa-vivienda-m2/) | INE, Indicadores Urbanos (con las escrituras de compraventa del Consejo General del Notariado) | annual | 2010 | municipality |
| [Viviendas nuevas visadas](https://comovaespana.es/indicador/visados-obra-nueva/) | Ministerio de Transportes, visados de dirección de obra (los últimos meses, de su Boletín Estadístico; la serie larga, vía Banco de España) | monthly | 1991-11 | region, province |
| [Viviendas terminadas](https://comovaespana.es/indicador/viviendas-terminadas/) | Ministerio de Transportes, certificados de fin de obra de los Colegios de Arquitectos Técnicos (Boletín Estadístico) | monthly | 1991-11 | Spain |
| [Edad de emancipación](https://comovaespana.es/indicador/edad-emancipacion/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Jóvenes que viven con sus padres](https://comovaespana.es/indicador/jovenes-con-sus-padres/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Personas que viven en hogares con sobrecarga de gastos de vivienda](https://comovaespana.es/indicador/sobrecarga-vivienda/) | Eurostat; el último año, INE | annual | 2004 | region, EU average, EU countries |
| [Parte de la renta que se va en el alquiler](https://comovaespana.es/indicador/alquiler-esfuerzo/) | INE, Encuesta de Condiciones de Vida (microdatos), cálculo propio | annual | 2013 | region |
| [Personas en alquiler de mercado cuyo hogar destina más del 40 % de su renta disponible a la vivienda](https://comovaespana.es/indicador/alquiler-sobrecarga/) | INE, Encuesta de Condiciones de Vida (microdatos), cálculo propio | annual | 2013 | region |
| [Inquilinos en riesgo de pobreza](https://comovaespana.es/indicador/alquiler-riesgo-pobreza/) | INE, Encuesta de Condiciones de Vida (microdatos), cálculo propio | annual | 2013 | Spain |
| [Hogares que se han retrasado en pagar el alquiler](https://comovaespana.es/indicador/alquiler-retrasos/) | INE, Encuesta de Condiciones de Vida (microdatos), cálculo propio | annual | 2013 | region |
| [Precio de la vivienda frente a la renta](https://comovaespana.es/indicador/precio-vivienda-renta/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Desahucios practicados](https://comovaespana.es/indicador/desahucios/) | Consejo General del Poder Judicial, Efecto de la crisis en los órganos judiciales | quarterly | 2013-Q1 | region, province |
| [Lanzamientos derivados de la LAU](https://comovaespana.es/indicador/desahucios-alquiler/) | Consejo General del Poder Judicial, Efecto de la crisis en los órganos judiciales | quarterly | 2013-Q1 | region, province |
| [Desahucios por ejecución hipotecaria](https://comovaespana.es/indicador/desahucios-hipoteca/) | Consejo General del Poder Judicial, Efecto de la crisis en los órganos judiciales | quarterly | 2013-Q1 | region, province |
| [Juicios por ocupación ilegal de viviendas](https://comovaespana.es/indicador/ocupacion-ilegal-juicios/) | Consejo General del Poder Judicial, Efecto de la crisis en los órganos judiciales | quarterly | 2018-Q3 | region, province |
| [Allanamientos y usurpaciones de inmuebles](https://comovaespana.es/indicador/usurpaciones/) | Ministerio del Interior, Portal Estadístico de Criminalidad | annual | 2010 | region, province |
| [Hogares que viven en casa propia](https://comovaespana.es/indicador/hogares-propiedad/) | INE, Encuesta de Condiciones de Vida | annual | 2004 | region |
| [Hogares con casa propia ya pagada](https://comovaespana.es/indicador/hogares-propiedad-sin-hipoteca/) | INE, Encuesta de Condiciones de Vida | annual | 2010 | region |
| [Hogares que pagan una hipoteca](https://comovaespana.es/indicador/hogares-propiedad-con-hipoteca/) | INE, Encuesta de Condiciones de Vida | annual | 2010 | region |
| [Hogares de alquiler a precio de mercado](https://comovaespana.es/indicador/hogares-alquiler-mercado/) | INE, Encuesta de Condiciones de Vida | annual | 2004 | region |
| [Hogares de alquiler por debajo del precio de mercado](https://comovaespana.es/indicador/hogares-alquiler-reducido/) | INE, Encuesta de Condiciones de Vida | annual | 2004 | region |
| [Hogares que viven en una casa cedida](https://comovaespana.es/indicador/hogares-cesion/) | INE, Encuesta de Condiciones de Vida | annual | 2004 | region |
| [Población que vive de alquiler](https://comovaespana.es/indicador/poblacion-alquiler/) | Eurostat | annual | 2007 | EU average, EU countries |
| [Población que vive de alquiler a precio de mercado](https://comovaespana.es/indicador/poblacion-alquiler-mercado/) | Eurostat | annual | 2007 | EU average, EU countries |
| [Extranjeros que viven de alquiler](https://comovaespana.es/indicador/alquiler-extranjeros/) | Eurostat | annual | 2007 | EU average, EU countries |
| [Españoles que viven de alquiler](https://comovaespana.es/indicador/alquiler-nacionales/) | Eurostat | annual | 2007 | EU average, EU countries |
| [Viviendas turísticas](https://comovaespana.es/indicador/viviendas-turisticas/) | INE, Viviendas turísticas en España (estadística experimental) | half-yearly | 2020-08 | region, province |
| [Viviendas turísticas sobre el total](https://comovaespana.es/indicador/viviendas-turisticas-pct/) | INE, Viviendas turísticas en España (estadística experimental) | half-yearly | 2020-08 | region, province, municipality |
| [Viviendas vacías](https://comovaespana.es/indicador/viviendas-vacias-pct/) | INE, Censo de Población y Viviendas 2021 (viviendas según su intensidad de uso) | census | 2021 | region, province, municipality |
| [Viviendas que no son residencia habitual](https://comovaespana.es/indicador/viviendas-no-principales-pct/) | INE, Censo de Población y Viviendas 2021 (viviendas principales y no principales) | census | 2021 | province, municipality |
| [Viviendas que venden los particulares, según la renta](https://comovaespana.es/indicador/pisos-vendidos-particulares/) | Agencia Tributaria, Estadística de viviendas transmitidas en el IRPF (ventas de particulares por comunidad autónoma y provincia) | annual | 2024 | region, province |
| [Precio medio de las viviendas que venden los particulares](https://comovaespana.es/indicador/precio-venta-piso-particulares/) | Agencia Tributaria, Estadística de viviendas transmitidas en el IRPF (ventas de particulares por comunidad autónoma y provincia) | annual | 2024 | region, province |
| [Precio por metro cuadrado de las viviendas que venden los particulares](https://comovaespana.es/indicador/precio-venta-piso-particulares-m2/) | Agencia Tributaria, Estadística de viviendas transmitidas en el IRPF (ventas de particulares por comunidad autónoma y provincia) | annual | 2024 | region, province |
| [Lo que costó en su día la vivienda que se vende](https://comovaespana.es/indicador/precio-compra-piso-vendido-particulares/) | Agencia Tributaria, Estadística de viviendas transmitidas en el IRPF (ventas de particulares por comunidad autónoma y provincia) | annual | 2024 | region, province |
| [Cuánto más cara se vende la vivienda de lo que costó](https://comovaespana.es/indicador/revalorizacion-piso-vendido-particulares/) | Agencia Tributaria, Estadística de viviendas transmitidas en el IRPF (ventas de particulares por comunidad autónoma y provincia) | annual | 2024 | region, province |
| [Viviendas que se venden por menos de lo que costaron](https://comovaespana.es/indicador/pisos-vendidos-con-perdidas-pct/) | Agencia Tributaria, Estadística de viviendas transmitidas en el IRPF (ventas de particulares por comunidad autónoma y provincia) | annual | 2024 | region, province |
| [Viviendas alquiladas declaradas en el IRPF](https://comovaespana.es/indicador/viviendas-alquiladas-irpf/) | Agencia Tributaria, Estadística de viviendas declaradas en el IRPF (rentabilidad y precios de alquiler por comunidad autónoma y provincia) | annual | 2023 | region, province |
| [Viviendas de particulares alquiladas](https://comovaespana.es/indicador/viviendas-alquiladas-irpf-pct/) | Agencia Tributaria, Estadística de viviendas declaradas en el IRPF (rentabilidad y precios de alquiler por comunidad autónoma y provincia) | annual | 2023 | region, province |
| [Rentabilidad bruta del alquiler declarado en el IRPF](https://comovaespana.es/indicador/rentabilidad-alquiler-irpf/) | Agencia Tributaria, Estadística de viviendas declaradas en el IRPF (rentabilidad y precios de alquiler por comunidad autónoma y provincia) | annual | 2023 | region, province |
| [Precio de la vivienda nueva](https://comovaespana.es/indicador/precio-vivienda-nueva/) | INE, Índice de Precios de Vivienda | quarterly | 2007-Q1 | region, EU average, EU countries |
| [Precio de la vivienda de segunda mano](https://comovaespana.es/indicador/precio-vivienda-segunda-mano/) | INE, Índice de Precios de Vivienda | quarterly | 2007-Q1 | region, EU average, EU countries |
| [Compraventas de vivienda nueva](https://comovaespana.es/indicador/compraventas-vivienda-nueva/) | INE, Estadística de Transmisiones de Derechos de la Propiedad | monthly | 2007-01 | region, province |
| [Compraventas de vivienda de segunda mano](https://comovaespana.es/indicador/compraventas-vivienda-usada/) | INE, Estadística de Transmisiones de Derechos de la Propiedad | monthly | 2007-01 | region, province |
| [Viviendas heredadas](https://comovaespana.es/indicador/herencias-viviendas/) | INE, Estadística de Transmisiones de Derechos de la Propiedad | monthly | 2007-01 | region, province |
| [Viviendas donadas](https://comovaespana.es/indicador/donaciones-viviendas/) | INE, Estadística de Transmisiones de Derechos de la Propiedad | monthly | 2007-01 | region, province |
| [Personas que viven en casas con falta de espacio](https://comovaespana.es/indicador/hacinamiento/) | Eurostat; el último año, INE | annual | 2004 | region, EU average, EU countries |
| [Ejecuciones hipotecarias sobre todo tipo de fincas](https://comovaespana.es/indicador/ejecuciones-hipotecarias-fincas/) | INE, Estadística sobre Ejecuciones Hipotecarias | quarterly | 2014-Q1 | region |
| [Ejecuciones hipotecarias sobre fincas rústicas](https://comovaespana.es/indicador/ejecuciones-hipotecarias-rusticas/) | INE, Estadística sobre Ejecuciones Hipotecarias | quarterly | 2014-Q1 | region |
| [Ejecuciones hipotecarias sobre viviendas](https://comovaespana.es/indicador/ejecuciones-hipotecarias-viviendas/) | INE, Estadística sobre Ejecuciones Hipotecarias | quarterly | 2014-Q1 | region |
| [Ejecuciones hipotecarias sobre solares](https://comovaespana.es/indicador/ejecuciones-hipotecarias-solares/) | INE, Estadística sobre Ejecuciones Hipotecarias | quarterly | 2014-Q1 | region |
| [Ejecuciones hipotecarias sobre locales, naves y otras fincas urbanas](https://comovaespana.es/indicador/ejecuciones-hipotecarias-locales-naves/) | INE, Estadística sobre Ejecuciones Hipotecarias | quarterly | 2014-Q1 | region |
| [Ejecuciones hipotecarias sobre viviendas nuevas](https://comovaespana.es/indicador/ejecuciones-hipotecarias-vivienda-nueva/) | INE, Estadística sobre Ejecuciones Hipotecarias | quarterly | 2014-Q1 | region |
| [Ejecuciones hipotecarias sobre viviendas de segunda mano](https://comovaespana.es/indicador/ejecuciones-hipotecarias-vivienda-usada/) | INE, Estadística sobre Ejecuciones Hipotecarias | quarterly | 2014-Q1 | region |
| [Ejecuciones hipotecarias sobre viviendas de particulares](https://comovaespana.es/indicador/ejecuciones-hipotecarias-viviendas-particulares/) | INE, Estadística sobre Ejecuciones Hipotecarias | quarterly | 2014-Q1 | region |
| [Ejecuciones hipotecarias sobre viviendas de empresas](https://comovaespana.es/indicador/ejecuciones-hipotecarias-viviendas-empresas/) | INE, Estadística sobre Ejecuciones Hipotecarias | quarterly | 2014-Q1 | region |
| [Índice para actualizar los alquileres (IRAV)](https://comovaespana.es/indicador/irav/) | INE, Índice de Referencia de Arrendamientos de Vivienda | monthly | 2024-11 | Spain |
| [Viviendas tasadas](https://comovaespana.es/indicador/tasaciones-viviendas/) | Banco de España, estadística de las sociedades de tasación (Boletín Estadístico, cuadro 9.30) | quarterly | 1998-Q2 | Spain |
| [Tasaciones hechas en total](https://comovaespana.es/indicador/tasaciones-total/) | Banco de España, estadística de las sociedades de tasación (Boletín Estadístico, cuadro 9.30) | quarterly | 1998-Q2 | Spain |
| [Pisos tasados](https://comovaespana.es/indicador/tasaciones-pisos/) | Banco de España, estadística de las sociedades de tasación (Boletín Estadístico, cuadro 9.30) | quarterly | 2004-Q1 | Spain |
| [Casas unifamiliares tasadas](https://comovaespana.es/indicador/tasaciones-unifamiliares/) | Banco de España, estadística de las sociedades de tasación (Boletín Estadístico, cuadro 9.30) | quarterly | 2004-Q1 | Spain |
| [Oficinas tasadas](https://comovaespana.es/indicador/tasaciones-oficinas/) | Banco de España, estadística de las sociedades de tasación (Boletín Estadístico, cuadro 9.30) | quarterly | 1998-Q2 | Spain |
| [Locales comerciales tasados](https://comovaespana.es/indicador/tasaciones-locales/) | Banco de España, estadística de las sociedades de tasación (Boletín Estadístico, cuadro 9.30) | quarterly | 1998-Q2 | Spain |
| [Naves y edificios industriales tasados](https://comovaespana.es/indicador/tasaciones-naves/) | Banco de España, estadística de las sociedades de tasación (Boletín Estadístico, cuadro 9.30) | quarterly | 1998-Q2 | Spain |
| [Terrenos tasados](https://comovaespana.es/indicador/tasaciones-terrenos/) | Banco de España, estadística de las sociedades de tasación (Boletín Estadístico, cuadro 9.30) | quarterly | 1998-Q2 | Spain |
| [Valor de tasación del metro cuadrado de los pisos](https://comovaespana.es/indicador/valor-tasacion-m2-pisos/) | Banco de España, estadística de las sociedades de tasación (Boletín Estadístico, cuadro 9.33) | quarterly | 2004-Q1 | Spain |
| [Valor de tasación del metro cuadrado de las casas unifamiliares](https://comovaespana.es/indicador/valor-tasacion-m2-unifamiliares/) | Banco de España, estadística de las sociedades de tasación (Boletín Estadístico, cuadro 9.33) | quarterly | 2004-Q1 | Spain |
| [Valor de tasación del metro cuadrado de las oficinas](https://comovaespana.es/indicador/valor-tasacion-m2-oficinas/) | Banco de España, estadística de las sociedades de tasación (Boletín Estadístico, cuadro 9.33) | quarterly | 1998-Q2 | Spain |
| [Valor de tasación del metro cuadrado de los locales comerciales](https://comovaespana.es/indicador/valor-tasacion-m2-locales/) | Banco de España, estadística de las sociedades de tasación (Boletín Estadístico, cuadro 9.33) | quarterly | 1998-Q2 | Spain |
| [Valor de tasación del metro cuadrado de las naves industriales](https://comovaespana.es/indicador/valor-tasacion-m2-naves/) | Banco de España, estadística de las sociedades de tasación (Boletín Estadístico, cuadro 9.33) | quarterly | 1998-Q2 | Spain |
| [Valor de tasación del metro cuadrado del suelo urbano](https://comovaespana.es/indicador/valor-tasacion-m2-suelo-urbano/) | Banco de España, estadística de las sociedades de tasación (Boletín Estadístico, cuadro 9.33) | quarterly | 1998-Q2 | Spain |

</details>

<details><summary><b>Public finances</b> (226)</summary>

| Indicator | Source | Frequency | Since | Also by |
|---|---|---|---|---|
| [Deuda pública](https://comovaespana.es/indicador/deuda-pib/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1995-Q1 | EU average, EU countries |
| [Déficit público](https://comovaespana.es/indicador/deficit-pib/) | Eurostat (notificación del Protocolo de Déficit Excesivo); el último año, IGAE (contabilidad nacional trimestral de las administraciones públicas) | annual | 1995 | EU average, EU countries |
| [Gasto público](https://comovaespana.es/indicador/gasto-publico-pib/) | Eurostat; el último año, IGAE (contabilidad nacional trimestral de las administraciones públicas) | annual | 1995 | EU average, EU countries |
| [Ingresos públicos](https://comovaespana.es/indicador/ingresos-publicos-pib/) | Eurostat; el último año, IGAE (contabilidad nacional trimestral de las administraciones públicas) | annual | 1995 | EU average, EU countries |
| [Gasto en protección social](https://comovaespana.es/indicador/gasto-pensiones-proteccion-pib/) | Eurostat; para los años que adelanta la IGAE, gasto por funciones de la IGAE y PIB del INE | annual | 1995 | EU average, EU countries |
| [Gasto en defensa](https://comovaespana.es/indicador/gasto-defensa-pib/) | Eurostat; para los años que adelanta la IGAE, gasto por funciones de la IGAE y PIB del INE | annual | 1995 | EU average, EU countries |
| [Ayuda oficial al desarrollo](https://comovaespana.es/indicador/aod-rnb-pct/) | OCDE, Comité de Ayuda al Desarrollo (datos comunicados por España) | annual | 1980 | Spain |
| [Ayuda oficial al desarrollo, en euros](https://comovaespana.es/indicador/aod-euros/) | OCDE, Comité de Ayuda al Desarrollo (datos comunicados por España) | annual | 1980 | Spain |
| [Saldo con el presupuesto de la UE](https://comovaespana.es/indicador/ue-saldo-presupuesto/) | Comisión Europea, DG de Presupuestos (EU spending and revenue) | annual | 2000 | EU countries |
| [Saldo con la UE, contando el Next Generation EU](https://comovaespana.es/indicador/ue-saldo-con-ngeu/) | Comisión Europea, DG de Presupuestos (EU spending and revenue) | annual | 2021 | EU countries |
| [Lo que gasta la UE en España](https://comovaespana.es/indicador/ue-gasto-espana/) | Comisión Europea, DG de Presupuestos (EU spending and revenue) | annual | 2000 | Spain |
| [Next Generation EU recibido por España](https://comovaespana.es/indicador/ue-ngeu-espana/) | Comisión Europea, DG de Presupuestos (EU spending and revenue) | annual | 2021 | Spain |
| [Lo que aporta España a la UE](https://comovaespana.es/indicador/ue-aportacion-espana/) | Comisión Europea, DG de Presupuestos (EU spending and revenue) | annual | 2000 | Spain |
| [Fondos de cohesión 2021-2027 cobrados](https://comovaespana.es/indicador/fondos-cohesion-pagado/) | Comisión Europea, DG de Política Regional (Cohesion Open Data Platform) | annual | 2022 | region |
| [Fondos de cohesión 2021-2027 cobrados, sobre lo asignado](https://comovaespana.es/indicador/fondos-cohesion-pagado-pct/) | Comisión Europea, DG de Política Regional (Cohesion Open Data Platform) | annual | 2022 | region |
| [Fondos de recuperación resueltos en el territorio](https://comovaespana.es/indicador/fondos-recuperacion-territorio/) | Gobierno de España, Plan de Recuperación: seguimiento por comunidad autónoma (herramienta ELISA) | monthly | 2026-10 | region |
| [Fondos de recuperación por habitante](https://comovaespana.es/indicador/fondos-recuperacion-por-habitante/) | Gobierno de España, Plan de Recuperación (ELISA); población del INE (cálculo propio) | monthly | 2026-10 | region |
| [Beneficiarios de los fondos de recuperación](https://comovaespana.es/indicador/fondos-recuperacion-beneficiarios/) | Gobierno de España, Plan de Recuperación: seguimiento por comunidad autónoma (herramienta ELISA) | monthly | 2026-10 | region |
| [Fondos de recuperación con el pago reconocido por el Estado](https://comovaespana.es/indicador/fondos-recuperacion-obligaciones/) | Ministerio de Hacienda, datos periódicos de ejecución del Plan de Recuperación | monthly | 2021-12 | Spain |
| [Importe de los contratos públicos adjudicados](https://comovaespana.es/indicador/contratos-adjudicados-importe/) | Ministerio de Hacienda, Plataforma de Contratación del Sector Público (datos abiertos) | monthly | 2025-11 | Spain |
| [Importe de los contratos menores](https://comovaespana.es/indicador/contratos-menores-importe/) | Ministerio de Hacienda, Plataforma de Contratación del Sector Público (datos abiertos) | monthly | 2025-11 | Spain |
| [Contratos públicos adjudicados con una sola oferta](https://comovaespana.es/indicador/contratos-una-oferta-pct/) | Ministerio de Hacienda, Plataforma de Contratación del Sector Público (datos abiertos) | monthly | 2025-11 | Spain |
| [Importe adjudicado por negociado sin publicidad](https://comovaespana.es/indicador/contratos-sin-publicidad-pct/) | Ministerio de Hacienda, Plataforma de Contratación del Sector Público (datos abiertos) | monthly | 2025-11 | Spain |
| [Letras del Tesoro en manos de los hogares](https://comovaespana.es/indicador/letras-tesoro-hogares/) | Banco de España, carteras de deuda del Estado por tenedores (Boletín Estadístico, cuadros 22.3 y 22.4) | monthly | 2016-01 | Spain |
| [Bonos y obligaciones del Estado en manos de los hogares](https://comovaespana.es/indicador/bonos-estado-hogares/) | Banco de España, carteras de deuda del Estado por tenedores (Boletín Estadístico, cuadros 22.3 y 22.4) | monthly | 2016-01 | Spain |
| [Bonos y obligaciones del Estado en manos de los bancos](https://comovaespana.es/indicador/bonos-estado-bancos/) | Banco de España, carteras de deuda del Estado por tenedores (Boletín Estadístico, cuadros 22.3 y 22.4) | monthly | 2016-01 | Spain |
| [Gasto en prestaciones sociales (cuentas SEEPROS)](https://comovaespana.es/indicador/gasto-proteccion-social-pib/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Gasto en prestaciones sociales por habitante](https://comovaespana.es/indicador/gasto-proteccion-social-habitante/) | Eurostat | annual | 1990 | EU average, EU countries |
| [Gasto social en sanidad](https://comovaespana.es/indicador/gasto-social-sanidad-pib/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Gasto social en vejez](https://comovaespana.es/indicador/gasto-social-vejez-pib/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Gasto social en viudedad y orfandad](https://comovaespana.es/indicador/gasto-social-supervivencia-pib/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Gasto social en familia e hijos](https://comovaespana.es/indicador/gasto-social-familia-pib/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Gasto social en desempleo](https://comovaespana.es/indicador/gasto-social-desempleo-pib/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Gasto social en vivienda](https://comovaespana.es/indicador/gasto-social-vivienda-pib/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Gasto social contra la exclusión](https://comovaespana.es/indicador/gasto-social-exclusion-pib/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Protección social pagada con cotizaciones](https://comovaespana.es/indicador/proteccion-social-cotizaciones-pct/) | Eurostat | annual | 1990 | EU average, EU countries |
| [Protección social pagada con impuestos](https://comovaespana.es/indicador/proteccion-social-impuestos-pct/) | Eurostat | annual | 1990 | EU average, EU countries |
| [Gasto en protección social después de impuestos](https://comovaespana.es/indicador/gasto-social-neto-pib/) | Eurostat | annual | 2007 | EU average, EU countries |
| [Presión fiscal](https://comovaespana.es/indicador/presion-fiscal/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Cotizaciones sociales](https://comovaespana.es/indicador/presion-fiscal-cotizaciones/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Cotizaciones sociales de las empresas](https://comovaespana.es/indicador/cotizaciones-empresas-pib/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Cotizaciones sociales de los trabajadores](https://comovaespana.es/indicador/cotizaciones-trabajadores-pib/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Impuestos sobre la renta de las personas](https://comovaespana.es/indicador/impuestos-renta-personas-pib/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Impuesto sobre los beneficios de las empresas](https://comovaespana.es/indicador/impuesto-sociedades-pib/) | Eurostat | annual | 1995 | EU average, EU countries |
| [IVA sobre el PIB](https://comovaespana.es/indicador/iva-pib/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Esfuerzo fiscal (cálculo propio)](https://comovaespana.es/indicador/esfuerzo-fiscal/) | Cálculo propio con datos de Eurostat (presión fiscal y PIB por habitante en paridad de poder de compra) | annual | 2014 | EU countries |
| [Pensiones contributivas](https://comovaespana.es/indicador/pensiones-numero/) | Seguridad Social (la serie nacional, vía Banco de España, Boletín Estadístico 24.20; el último mes y los territorios, de su estadística mensual) | monthly | 1981-01 | region, province |
| [Pensiones de jubilación](https://comovaespana.es/indicador/pensiones-jubilacion/) | Seguridad Social (la serie nacional, vía Banco de España, Boletín Estadístico 24.20; el último mes y los territorios, de su estadística mensual) | monthly | 1981-01 | region, province |
| [Pensión media](https://comovaespana.es/indicador/pension-media/) | Seguridad Social (la serie nacional, vía Banco de España, Boletín Estadístico 24.21; el último mes y los territorios, de su estadística mensual) | monthly | 1981-01 | region, province |
| [Fondo de Reserva de la Seguridad Social](https://comovaespana.es/indicador/fondo-reserva-seguridad-social/) | Seguridad Social, Fondo de Reserva (informe anual a las Cortes Generales) | annual | 2000 | Spain |
| [Dotaciones del MEI al Fondo de Reserva](https://comovaespana.es/indicador/fondo-reserva-dotaciones-mei/) | Seguridad Social, Fondo de Reserva (informe anual a las Cortes Generales) | annual | 2023 | Spain |
| [Nómina mensual de pensiones contributivas](https://comovaespana.es/indicador/nomina-pensiones/) | Seguridad Social, pensiones en vigor a día 1. Hasta octubre de 2026, cálculo con el número de pensiones y la pensión media | monthly | 1981-01 | region, province |
| [Pensiones no contributivas](https://comovaespana.es/indicador/pensiones-no-contributivas/) | IMSERSO, pensiones no contributivas de la Seguridad Social (informe mensual) | monthly | 2026-01 | region, province |
| [Pensión no contributiva media](https://comovaespana.es/indicador/pension-no-contributiva-media/) | IMSERSO, pensiones no contributivas de la Seguridad Social (informe mensual) | monthly | 2026-01 | region, province |
| [Pensión media de jubilación](https://comovaespana.es/indicador/pension-media-jubilacion/) | Seguridad Social (la serie nacional, vía Banco de España, Boletín Estadístico 24.21; el último mes y los territorios, de su estadística mensual) | monthly | 1981-01 | region, province |
| [Pensión media de los hombres](https://comovaespana.es/indicador/pension-media-hombres/) | Seguridad Social, pensiones contributivas en vigor por régimen, clase de pensión y sexo (estadística mensual) | monthly | 2008-01 | Spain |
| [Pensión media de las mujeres](https://comovaespana.es/indicador/pension-media-mujeres/) | Seguridad Social, pensiones contributivas en vigor por régimen, clase de pensión y sexo (estadística mensual) | monthly | 2008-01 | Spain |
| [Pensión media de jubilación de los hombres](https://comovaespana.es/indicador/pension-media-jubilacion-hombres/) | Seguridad Social, pensiones contributivas en vigor por régimen, clase de pensión y sexo (estadística mensual) | monthly | 2008-01 | Spain |
| [Pensión media de jubilación de las mujeres](https://comovaespana.es/indicador/pension-media-jubilacion-mujeres/) | Seguridad Social, pensiones contributivas en vigor por régimen, clase de pensión y sexo (estadística mensual) | monthly | 2008-01 | Spain |
| [Pensiones de viudedad](https://comovaespana.es/indicador/pensiones-viudedad/) | Seguridad Social, pensiones contributivas en vigor por régimen, clase de pensión y sexo (estadística mensual) | monthly | 2008-01 | Spain |
| [Pensión media de viudedad](https://comovaespana.es/indicador/pension-media-viudedad/) | Seguridad Social, pensiones contributivas en vigor por régimen, clase de pensión y sexo (estadística mensual) | monthly | 2008-01 | Spain |
| [Pensiones de incapacidad permanente](https://comovaespana.es/indicador/pensiones-incapacidad-permanente/) | Seguridad Social, pensiones contributivas en vigor por régimen, clase de pensión y sexo (estadística mensual) | monthly | 2008-01 | Spain |
| [Pensión media de incapacidad permanente](https://comovaespana.es/indicador/pension-media-incapacidad-permanente/) | Seguridad Social, pensiones contributivas en vigor por régimen, clase de pensión y sexo (estadística mensual) | monthly | 2008-01 | Spain |
| [Pensiones de orfandad](https://comovaespana.es/indicador/pensiones-orfandad/) | Seguridad Social, pensiones contributivas en vigor por régimen, clase de pensión y sexo (estadística mensual) | monthly | 2008-01 | Spain |
| [Pensión media de orfandad](https://comovaespana.es/indicador/pension-media-orfandad/) | Seguridad Social, pensiones contributivas en vigor por régimen, clase de pensión y sexo (estadística mensual) | monthly | 2008-01 | Spain |
| [Gasto en prestaciones monetarias de pensiones (ESSPROS)](https://comovaespana.es/indicador/gasto-pensiones-pib/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Deuda pública en euros](https://comovaespana.es/indicador/deuda-publica-euros/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | Spain |
| [Deuda del Estado y sus organismos](https://comovaespana.es/indicador/deuda-estado-euros/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | Spain |
| [Deuda del Estado y sus organismos (% del PIB)](https://comovaespana.es/indicador/deuda-estado-pib/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1995-Q1 | Spain |
| [Interés medio de la deuda del Estado](https://comovaespana.es/indicador/deuda-estado-tipo-medio/) | Tesoro Público, estadísticas mensuales de la deuda del Estado | monthly | 2001-01 | Spain |
| [Interés de la deuda nueva del Estado](https://comovaespana.es/indicador/deuda-estado-coste-emisiones/) | Tesoro Público, estadísticas mensuales de la deuda del Estado | monthly | 2001-01 | Spain |
| [Vida media de la deuda del Estado](https://comovaespana.es/indicador/deuda-estado-vida-media/) | Tesoro Público, estadísticas mensuales de la deuda del Estado | monthly | 2025-01 | Spain |
| [Deuda del Estado en manos de no residentes](https://comovaespana.es/indicador/deuda-estado-no-residentes/) | Tesoro Público, estadísticas mensuales de la deuda del Estado | monthly | 2016-01 | Spain |
| [Deuda del Estado en manos del Banco de España](https://comovaespana.es/indicador/deuda-estado-banco-espana/) | Tesoro Público, estadísticas mensuales de la deuda del Estado | monthly | 2016-01 | Spain |
| [Deuda de las comunidades autónomas](https://comovaespana.es/indicador/deuda-comunidades-euros/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | region |
| [Deuda de las comunidades autónomas (% del PIB)](https://comovaespana.es/indicador/deuda-comunidades-pib/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1995-Q1 | region |
| [Deuda de las comunidades autónomas con el Estado](https://comovaespana.es/indicador/deuda-comunidades-fondos-estado/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 2012-Q2 | region |
| [Deuda de las comunidades autónomas en bonos](https://comovaespana.es/indicador/deuda-comunidades-bonos/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | region |
| [Deuda de las comunidades autónomas con los bancos](https://comovaespana.es/indicador/deuda-comunidades-bancos/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | region |
| [Préstamos del extranjero a las comunidades autónomas](https://comovaespana.es/indicador/deuda-comunidades-extranjero/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | region |
| [Avales del Estado](https://comovaespana.es/indicador/avales-estado/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | Spain |
| [Avales de las comunidades autónomas](https://comovaespana.es/indicador/avales-comunidades/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 2000-Q1 | Spain |
| [Avales de los ayuntamientos y diputaciones](https://comovaespana.es/indicador/avales-ayuntamientos/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 2000-Q1 | Spain |
| [Deuda de los ayuntamientos de las capitales de provincia](https://comovaespana.es/indicador/deuda-ayuntamientos-capitales/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | Spain |
| [Deuda de los ayuntamientos de más de 300.000 habitantes](https://comovaespana.es/indicador/deuda-ayuntamientos-grandes-ciudades/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | Spain |
| [Deuda de las diputaciones, cabildos y consejos insulares](https://comovaespana.es/indicador/deuda-ayuntamientos-diputaciones/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | Spain |
| [Deuda de las diputaciones forales](https://comovaespana.es/indicador/deuda-ayuntamientos-diputaciones-forales/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | Spain |
| [Deuda de los ayuntamientos con el Estado](https://comovaespana.es/indicador/deuda-ayuntamientos-fondos-estado/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 2012-Q2 | Spain |
| [Deuda pública a corto plazo](https://comovaespana.es/indicador/deuda-publica-corto-plazo/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | Spain |
| [Deuda pública en manos de otras administraciones](https://comovaespana.es/indicador/deuda-entre-administraciones/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | Spain |
| [Déficit del Estado en lo que va de año](https://comovaespana.es/indicador/deficit-estado-mes/) | IGAE, Estado: operaciones no financieras en contabilidad nacional (SEC 2010), datos mensuales acumulados (fila B.9) | monthly | 2004-01 | Spain |
| [Déficit del Estado en lo que va de año (% del PIB)](https://comovaespana.es/indicador/deficit-estado-mes-pib/) | IGAE, Estado: operaciones no financieras en contabilidad nacional (SEC 2010), datos mensuales acumulados (fila B.9) | monthly | 2004-01 | Spain |
| [Déficit de las comunidades autónomas (% del PIB)](https://comovaespana.es/indicador/deficit-comunidades-pib/) | IGAE, contabilidad nacional de la administración regional (operaciones no financieras, trimestral por comunidad) | annual | 2004 | region |
| [Deuda de ayuntamientos y diputaciones](https://comovaespana.es/indicador/deuda-ayuntamientos-euros/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | Spain |
| [Deuda de ayuntamientos y diputaciones (% del PIB)](https://comovaespana.es/indicador/deuda-ayuntamientos-pib/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1995-Q1 | Spain |
| [Deuda de la Seguridad Social](https://comovaespana.es/indicador/deuda-seguridad-social-euros/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q4 | Spain |
| [Deuda de la Seguridad Social (% del PIB)](https://comovaespana.es/indicador/deuda-seguridad-social-pib/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1995-Q1 | Spain |
| [Deuda pública en manos extranjeras](https://comovaespana.es/indicador/deuda-publica-exterior/) | Banco de España, deuda según el Protocolo de Déficit Excesivo | quarterly | 1994-Q1 | Spain |
| [Recaudación de impuestos](https://comovaespana.es/indicador/recaudacion-total/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 1995-12 | Spain |
| [Recaudación por IRPF](https://comovaespana.es/indicador/recaudacion-irpf/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 1995-12 | Spain |
| [Recaudación por IVA](https://comovaespana.es/indicador/recaudacion-iva/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 1995-12 | Spain |
| [Recaudación por el impuesto de sociedades](https://comovaespana.es/indicador/recaudacion-sociedades/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 1995-12 | Spain |
| [Recaudación por impuestos especiales](https://comovaespana.es/indicador/recaudacion-especiales/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 1995-12 | Spain |
| [Recaudación por el impuesto de no residentes](https://comovaespana.es/indicador/recaudacion-irnr/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 2000-01 | Spain |
| [Recaudación por el impuesto sobre los carburantes](https://comovaespana.es/indicador/recaudacion-hidrocarburos/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 1995-12 | Spain |
| [Recaudación por el impuesto sobre el tabaco](https://comovaespana.es/indicador/recaudacion-tabaco/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 1995-12 | Spain |
| [Recaudación por el impuesto sobre el alcohol](https://comovaespana.es/indicador/recaudacion-alcohol/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 1995-12 | Spain |
| [Recaudación por el impuesto sobre la cerveza](https://comovaespana.es/indicador/recaudacion-cerveza/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 1995-12 | Spain |
| [Recaudación por el impuesto sobre la electricidad](https://comovaespana.es/indicador/recaudacion-electricidad/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 1999-01 | Spain |
| [Recaudación por el impuesto sobre los envases de plástico](https://comovaespana.es/indicador/recaudacion-envases-plastico/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 2023-12 | Spain |
| [Recaudación por el impuesto sobre las primas de seguros](https://comovaespana.es/indicador/recaudacion-primas-seguros/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 1998-01 | Spain |
| [Recaudación por aranceles](https://comovaespana.es/indicador/recaudacion-trafico-exterior/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 1995-12 | Spain |
| [Recaudación por el impuesto sobre las transacciones financieras](https://comovaespana.es/indicador/recaudacion-transacciones-financieras/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 2021-12 | Spain |
| [Recaudación por el impuesto sobre los servicios digitales](https://comovaespana.es/indicador/recaudacion-servicios-digitales/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 2021-12 | Spain |
| [Recaudación por el impuesto sobre el juego en línea](https://comovaespana.es/indicador/recaudacion-juego/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 2012-12 | Spain |
| [Recaudación por los impuestos medioambientales del Estado](https://comovaespana.es/indicador/recaudacion-medioambientales/) | Agencia Tributaria, Informe mensual de recaudación tributaria | monthly | 2014-03 | Spain |
| [Intereses de la deuda pública](https://comovaespana.es/indicador/intereses-deuda-pib/) | Eurostat (cuentas de las administraciones públicas); el último año, IGAE (contabilidad nacional trimestral de las administraciones públicas) | annual | 1995 | EU average, EU countries |
| [Personas que cobraron una pensión en el año, según Hacienda](https://comovaespana.es/indicador/pensionistas-hacienda/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Pensión media anual cobrada, según Hacienda](https://comovaespana.es/indicador/pension-media-hacienda/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Pensión media anual de los hombres, según Hacienda](https://comovaespana.es/indicador/pension-media-hacienda-hombres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Pensión media anual de las mujeres, según Hacienda](https://comovaespana.es/indicador/pension-media-hacienda-mujeres/) | Agencia Tributaria, Mercado de trabajo y pensiones en las fuentes tributarias | annual | 2011 | region, province |
| [Personas que declaran el impuesto sobre el patrimonio](https://comovaespana.es/indicador/declarantes-patrimonio/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | region |
| [Personas que pagan el impuesto sobre el patrimonio](https://comovaespana.es/indicador/pagan-impuesto-patrimonio/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | region |
| [Lo que se paga por el impuesto sobre el patrimonio](https://comovaespana.es/indicador/impuesto-patrimonio-importe/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | region |
| [Impuesto sobre el patrimonio por persona que lo paga](https://comovaespana.es/indicador/impuesto-patrimonio-medio/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | region |
| [Impuesto sobre el patrimonio que perdonan las comunidades](https://comovaespana.es/indicador/impuesto-patrimonio-bonificacion/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Patrimonio que se declara a Hacienda](https://comovaespana.es/indicador/patrimonio-declarado/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | region |
| [Patrimonio medio de quien declara el impuesto](https://comovaespana.es/indicador/patrimonio-medio-declarado/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | region |
| [Patrimonio medio de los hombres que declaran el impuesto](https://comovaespana.es/indicador/patrimonio-medio-declarado-hombres/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Patrimonio medio de las mujeres que declaran el impuesto](https://comovaespana.es/indicador/patrimonio-medio-declarado-mujeres/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Mujeres entre quienes declaran el impuesto sobre el patrimonio](https://comovaespana.es/indicador/declarantes-patrimonio-mujeres-pct/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Personas con más de 6 millones de euros en el impuesto sobre el patrimonio](https://comovaespana.es/indicador/declarantes-patrimonio-mas-6-millones/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Personas con más de 30 millones de euros en el impuesto sobre el patrimonio](https://comovaespana.es/indicador/declarantes-patrimonio-mas-30-millones/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Parte del patrimonio declarado que no paga el impuesto](https://comovaespana.es/indicador/patrimonio-declarado-exento-pct/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | region |
| [Inmuebles en el patrimonio declarado](https://comovaespana.es/indicador/patrimonio-declarado-inmuebles-pct/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Empresas que no cotizan en el patrimonio declarado](https://comovaespana.es/indicador/patrimonio-declarado-empresas-no-cotizadas-pct/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Acciones de bolsa en el patrimonio declarado](https://comovaespana.es/indicador/patrimonio-declarado-acciones-cotizadas-pct/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Fondos de inversión en el patrimonio declarado](https://comovaespana.es/indicador/patrimonio-declarado-fondos-pct/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Cuentas y depósitos en el patrimonio declarado](https://comovaespana.es/indicador/patrimonio-declarado-cuentas-pct/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Deuda pública y bonos en el patrimonio declarado](https://comovaespana.es/indicador/patrimonio-declarado-deuda-bonos-pct/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Seguros de vida y rentas en el patrimonio declarado](https://comovaespana.es/indicador/patrimonio-declarado-seguros-pct/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Negocio propio en el patrimonio declarado](https://comovaespana.es/indicador/patrimonio-declarado-negocio-propio-pct/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Arte y antigüedades en el impuesto sobre el patrimonio](https://comovaespana.es/indicador/patrimonio-declarado-arte/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Coches, barcos y joyas en el impuesto sobre el patrimonio](https://comovaespana.es/indicador/patrimonio-declarado-vehiculos-joyas/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Criptomonedas en el impuesto sobre el patrimonio](https://comovaespana.es/indicador/patrimonio-declarado-criptomonedas/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2021 | Spain |
| [Personas que declaran criptomonedas en el impuesto sobre el patrimonio](https://comovaespana.es/indicador/declarantes-patrimonio-criptomonedas/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2021 | Spain |
| [Deudas de quienes declaran el impuesto sobre el patrimonio](https://comovaespana.es/indicador/patrimonio-declarado-deudas/) | Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio | annual | 2011 | Spain |
| [Declaraciones de la renta](https://comovaespana.es/indicador/declaraciones-renta/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Declaraciones de la renta que presentan mujeres](https://comovaespana.es/indicador/declaraciones-renta-mujeres-pct/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Declaraciones de la renta con hijos](https://comovaespana.es/indicador/declaraciones-renta-con-hijos-pct/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Declaraciones de la renta con reducción por ser conjuntas](https://comovaespana.es/indicador/declaraciones-renta-conjuntas-pct/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Declaraciones de la renta a las que no les toca pagar IRPF](https://comovaespana.es/indicador/declaraciones-renta-sin-impuesto-pct/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Lo que tributa de media cada declaración de la renta](https://comovaespana.es/indicador/base-imponible-media-renta/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Declaraciones de la renta que salen a pagar](https://comovaespana.es/indicador/declaraciones-renta-a-pagar-pct/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2015 | Spain |
| [Lo que hay que pagar en la declaración de la renta](https://comovaespana.es/indicador/importe-renta-a-pagar/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2015 | Spain |
| [Lo que hay que pagar de media en cada declaración de la renta](https://comovaespana.es/indicador/media-renta-a-pagar/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2015 | Spain |
| [Declaraciones de la renta que salen a devolver](https://comovaespana.es/indicador/declaraciones-renta-a-devolver-pct/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2015 | Spain |
| [Lo que devuelve Hacienda en la declaración de la renta](https://comovaespana.es/indicador/importe-renta-a-devolver/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2015 | Spain |
| [Lo que devuelve Hacienda de media en cada declaración de la renta](https://comovaespana.es/indicador/media-renta-a-devolver/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2015 | Spain |
| [Declaraciones de la renta con aportaciones a planes de pensiones](https://comovaespana.es/indicador/declarantes-planes-pensiones/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Dinero que se mete en planes de pensiones, según la renta](https://comovaespana.es/indicador/aportaciones-planes-pensiones-renta/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Aportación media a un plan de pensiones, según la renta](https://comovaespana.es/indicador/aportacion-media-plan-pensiones/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Declaraciones de la renta con intereses, dividendos o seguros de ahorro](https://comovaespana.es/indicador/declarantes-ahorros-renta/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Intereses y dividendos que se declaran en la renta](https://comovaespana.es/indicador/rendimientos-ahorro-renta/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Intereses y dividendos por declaración que los tiene](https://comovaespana.es/indicador/rendimiento-medio-ahorro-renta/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Declaraciones de la renta con ingresos por alquilar inmuebles](https://comovaespana.es/indicador/declarantes-alquileres-renta/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2016 | Spain |
| [Alquileres que cobran los caseros particulares, según la renta](https://comovaespana.es/indicador/ingresos-alquileres-renta/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2016 | Spain |
| [Alquileres que cobra al año cada casero, según la renta](https://comovaespana.es/indicador/ingreso-medio-alquileres-renta/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2016 | Spain |
| [Declaraciones de la renta con ingresos de un negocio o como autónomo](https://comovaespana.es/indicador/declarantes-actividades-economicas-renta/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Lo que declaran ganar de media los negocios y autónomos en la renta](https://comovaespana.es/indicador/rendimiento-medio-actividades-economicas-renta/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Declaraciones de la renta con cuotas a un sindicato](https://comovaespana.es/indicador/declarantes-cuota-sindical/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2013 | Spain |
| [Cuotas a sindicatos que se declaran en la renta](https://comovaespana.es/indicador/cuotas-sindicales-renta/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2013 | Spain |
| [Cuota media a un sindicato, según la renta](https://comovaespana.es/indicador/cuota-sindical-media/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2013 | Spain |
| [Declaraciones de la renta con cuotas a un colegio profesional](https://comovaespana.es/indicador/declarantes-cuota-colegio-profesional/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2013 | Spain |
| [Cuota media a un colegio profesional, según la renta](https://comovaespana.es/indicador/cuota-media-colegio-profesional/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2013 | Spain |
| [Declaraciones de la renta con pensión de alimentos a los hijos](https://comovaespana.es/indicador/declarantes-pension-alimentos-hijos/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Pensión de alimentos media a los hijos, según la renta](https://comovaespana.es/indicador/pension-alimentos-media-hijos/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Declaraciones de la renta con deducción por la compra de la vivienda](https://comovaespana.es/indicador/declarantes-deduccion-vivienda/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Lo que se ahorra en la renta por la deducción por la compra de la vivienda](https://comovaespana.es/indicador/deduccion-vivienda-importe/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Declaraciones de la renta con deducciones de su comunidad autónoma](https://comovaespana.es/indicador/declarantes-deducciones-autonomicas/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Lo que se ahorra en la renta por las deducciones de las comunidades autónomas](https://comovaespana.es/indicador/deducciones-autonomicas-importe/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Declaraciones de la renta con deducción por maternidad](https://comovaespana.es/indicador/declarantes-deduccion-maternidad/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Lo que se ahorra en la renta por la deducción por maternidad](https://comovaespana.es/indicador/deduccion-maternidad-importe/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2009 | Spain |
| [Declaraciones de la renta con ayuda por gastos de guardería](https://comovaespana.es/indicador/declarantes-deduccion-guarderia/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2019 | Spain |
| [Ayuda media por gastos de guardería en la renta](https://comovaespana.es/indicador/deduccion-guarderia-media/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2019 | Spain |
| [Declaraciones de la renta con deducción por familia numerosa](https://comovaespana.es/indicador/declarantes-deduccion-familia-numerosa/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2015 | Spain |
| [Lo que se ahorra en la renta por la deducción por familia numerosa](https://comovaespana.es/indicador/deduccion-familia-numerosa-importe/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2015 | Spain |
| [Declaraciones de la renta con deducción por un hijo con discapacidad](https://comovaespana.es/indicador/declarantes-deduccion-hijo-discapacidad/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto por conceptos) | annual | 2015 | Spain |
| [Empresas y autónomos que declaran el IVA](https://comovaespana.es/indicador/declarantes-iva/) | Agencia Tributaria, Estadística por partidas del Impuesto sobre el Valor Añadido | annual | 2011 | region, province |
| [Negocios que declaran el IVA](https://comovaespana.es/indicador/declarantes-iva-empresas/) | Agencia Tributaria, Estadística por partidas del Impuesto sobre el Valor Añadido | annual | 2011 | Spain |
| [Profesionales que declaran el IVA](https://comovaespana.es/indicador/declarantes-iva-profesionales/) | Agencia Tributaria, Estadística por partidas del Impuesto sobre el Valor Añadido | annual | 2011 | Spain |
| [Propietarios que alquilan locales y declaran el IVA](https://comovaespana.es/indicador/declarantes-iva-arrendadores/) | Agencia Tributaria, Estadística por partidas del Impuesto sobre el Valor Añadido | annual | 2011 | Spain |
| [Agricultores y ganaderos que declaran el IVA](https://comovaespana.es/indicador/declarantes-iva-agricultores/) | Agencia Tributaria, Estadística por partidas del Impuesto sobre el Valor Añadido | annual | 2011 | Spain |
| [Autónomos que pagan el IVA por módulos](https://comovaespana.es/indicador/declarantes-iva-modulos/) | Agencia Tributaria, Estadística por partidas del Impuesto sobre el Valor Añadido | annual | 2011 | Spain |
| [Ventas con IVA que declaran las empresas](https://comovaespana.es/indicador/ventas-con-iva/) | Agencia Tributaria, Estadística por partidas del Impuesto sobre el Valor Añadido | annual | 2011 | Spain |
| [Ventas al IVA del 4 % o menos](https://comovaespana.es/indicador/ventas-iva-superreducido-pct/) | Agencia Tributaria, Estadística por partidas del Impuesto sobre el Valor Añadido | annual | 2011 | Spain |
| [Ventas al IVA reducido (10 %)](https://comovaespana.es/indicador/ventas-iva-reducido-pct/) | Agencia Tributaria, Estadística por partidas del Impuesto sobre el Valor Añadido | annual | 2011 | Spain |
| [Ventas al IVA general (21 %)](https://comovaespana.es/indicador/ventas-iva-general-pct/) | Agencia Tributaria, Estadística por partidas del Impuesto sobre el Valor Añadido | annual | 2011 | Spain |
| [Recargo de equivalencia que pagan los comercios](https://comovaespana.es/indicador/recargo-equivalencia-iva/) | Agencia Tributaria, Estadística por partidas del Impuesto sobre el Valor Añadido | annual | 2011 | Spain |
| [IVA que piden de vuelta las empresas](https://comovaespana.es/indicador/iva-devuelto/) | Agencia Tributaria, Estadística por partidas del Impuesto sobre el Valor Añadido | annual | 2011 | Spain |
| [Parte del precio de una cajetilla de tabaco que son impuestos](https://comovaespana.es/indicador/impuestos-cajetilla-tabaco-pct/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 1995 | Spain |
| [Impuestos que se pagan por cada litro de gasolina](https://comovaespana.es/indicador/impuestos-gasolina-litro/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 1995 | Spain |
| [Parte del precio de la gasolina que son impuestos](https://comovaespana.es/indicador/impuestos-gasolina-pct/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 1995 | Spain |
| [Impuestos que se pagan por cada litro de gasóleo](https://comovaespana.es/indicador/impuestos-gasoleo-litro/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 1995 | Spain |
| [Parte del precio del gasóleo que son impuestos](https://comovaespana.es/indicador/impuestos-gasoleo-pct/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 1995 | Spain |
| [Lo que Hacienda devuelve a los transportistas por el gasóleo](https://comovaespana.es/indicador/devolucion-gasoleo-transportistas/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 2007 | Spain |
| [Lo que Hacienda devuelve a los agricultores y ganaderos por el gasóleo](https://comovaespana.es/indicador/devolucion-gasoleo-agricultores/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 2007 | Spain |
| [Impuesto de matriculación que paga de media un coche](https://comovaespana.es/indicador/impuesto-matriculacion-medio-pct/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 2008 | region |
| [Coches nuevos que no pagan impuesto de matriculación](https://comovaespana.es/indicador/coches-sin-impuesto-matriculacion-pct/) | Agencia Tributaria, Informe anual de Impuestos Especiales | annual | 2008 | region |
| [IRPF medio por declaración de la renta](https://comovaespana.es/indicador/irpf-medio-declarante/) | Agencia Tributaria, Estadística de los declarantes del IRPF (resumen del impuesto y distribución por comunidades autónomas) | annual | 2017 | Spain |
| [Saldo público de cada trimestre](https://comovaespana.es/indicador/deficit-trimestral-pib/) | INE, Cuentas Trimestrales no Financieras de los Sectores Institucionales | quarterly | 1999-Q1 | EU average, EU countries |
| [Sueldo del alcalde](https://comovaespana.es/indicador/sueldo-alcalde/) | Ministerio para la Transformación Digital y de la Función Pública, ISPA (retribuciones de los cargos electos de las entidades locales) | annual | 2024 | region, province, municipality |
| [Gasto del ayuntamiento por habitante](https://comovaespana.es/indicador/ayto-gasto-habitante/) | Ministerio de Hacienda, liquidaciones de los presupuestos de las entidades locales (CONPREL) | annual | 2015 | region, province, municipality |
| [Ingresos del ayuntamiento por habitante](https://comovaespana.es/indicador/ayto-ingresos-habitante/) | Ministerio de Hacienda, liquidaciones de los presupuestos de las entidades locales (CONPREL) | annual | 2015 | region, province, municipality |
| [Superávit o déficit del ayuntamiento por habitante](https://comovaespana.es/indicador/ayto-saldo-habitante/) | Ministerio de Hacienda, liquidaciones de los presupuestos de las entidades locales (CONPREL) | annual | 2015 | region, province, municipality |
| [Impuestos y tasas municipales por habitante](https://comovaespana.es/indicador/ayto-impuestos-habitante/) | Ministerio de Hacienda, liquidaciones de los presupuestos de las entidades locales (CONPREL) | annual | 2015 | region, province, municipality |
| [Gasto del ayuntamiento en personal por habitante](https://comovaespana.es/indicador/ayto-personal-habitante/) | Ministerio de Hacienda, liquidaciones de los presupuestos de las entidades locales (CONPREL) | annual | 2015 | region, province, municipality |
| [Inversión del ayuntamiento por habitante](https://comovaespana.es/indicador/ayto-inversion-habitante/) | Ministerio de Hacienda, liquidaciones de los presupuestos de las entidades locales (CONPREL) | annual | 2015 | region, province, municipality |
| [Deuda del ayuntamiento por habitante](https://comovaespana.es/indicador/ayto-deuda-habitante/) | Ministerio de Hacienda, deuda viva de las entidades locales a 31 de diciembre | annual | 2018 | region, province, municipality |
| [Gasto social del ayuntamiento por habitante](https://comovaespana.es/indicador/ayto-gasto-social-habitante/) | Ministerio de Hacienda, liquidaciones de los presupuestos de las entidades locales (CONPREL) | annual | 2015 | region, province, municipality |
| [Tipo del IBI urbano](https://comovaespana.es/indicador/ibi-tipo-urbana/) | Ministerio de Hacienda, consulta de información impositiva municipal | annual | 2015 | region, province, municipality |
| [Impuesto de circulación de un coche de 12 a 16 caballos fiscales](https://comovaespana.es/indicador/ivtm-turismo/) | Ministerio de Hacienda, consulta de información impositiva municipal | annual | 2015 | region, province, municipality |
| [Tipo del impuesto de construcciones y obras (ICIO)](https://comovaespana.es/indicador/icio-tipo/) | Ministerio de Hacienda, consulta de información impositiva municipal | annual | 2015 | region, province, municipality |
| [Deuda pública por habitante](https://comovaespana.es/indicador/deuda-publica-por-habitante/) | Banco de España (deuda según el Protocolo de Déficit Excesivo) e INE (población) | quarterly | 1995-Q1 | Spain |
| [Cuña fiscal sobre un sueldo bajo](https://comovaespana.es/indicador/cuna-fiscal-sueldo-bajo/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Gasto en prestaciones por discapacidad](https://comovaespana.es/indicador/gasto-discapacidad-pib/) | Eurostat | annual | 2013 | EU average, EU countries |

</details>

<details><summary><b>Infrastructure</b> (80)</summary>

| Indicator | Source | Frequency | Since | Also by |
|---|---|---|---|---|
| [Inversión pública](https://comovaespana.es/indicador/inversion-publica-pib/) | Eurostat; el último año, IGAE (contabilidad nacional trimestral de las administraciones públicas) | annual | 1995 | EU average, EU countries |
| [Puntualidad del AVE y la Larga Distancia](https://comovaespana.es/indicador/puntualidad-ave-larga-distancia/) | Renfe, informe mensual de puntualidad de servicios comerciales (AVE y Larga Distancia) | monthly | 2026-01 | Spain |
| [Puntualidad de la Media Distancia](https://comovaespana.es/indicador/puntualidad-media-distancia/) | Renfe, informe mensual de puntualidad de servicios de Media Distancia | monthly | 2026-01 | Spain |
| [Puntualidad de Cercanías](https://comovaespana.es/indicador/puntualidad-cercanias/) | Renfe, informes mensuales de puntualidad de Cercanías de cada núcleo (suma de los núcleos: cálculo propio) | monthly | 2026-01 | Spain |
| [Viajeros del transporte urbano](https://comovaespana.es/indicador/viajeros-transporte-urbano/) | Instituto Nacional de Estadística, Estadística de Transporte de Viajeros | monthly | 1996-01 | Spain |
| [Viajeros del metro](https://comovaespana.es/indicador/viajeros-metro/) | Instituto Nacional de Estadística, Estadística de Transporte de Viajeros | monthly | 1996-01 | municipality |
| [Viajeros del autobús urbano](https://comovaespana.es/indicador/viajeros-autobus-urbano/) | Instituto Nacional de Estadística, Estadística de Transporte de Viajeros | monthly | 1996-01 | region, municipality |
| [Viajeros de Cercanías](https://comovaespana.es/indicador/viajeros-cercanias/) | Instituto Nacional de Estadística, Estadística de Transporte de Viajeros | monthly | 2000-01 | Spain |
| [Viajeros de alta velocidad](https://comovaespana.es/indicador/viajeros-alta-velocidad/) | Instituto Nacional de Estadística, Estadística de Transporte de Viajeros | monthly | 2015-01 | Spain |
| [Pasajeros de los aeropuertos](https://comovaespana.es/indicador/pasajeros-aeropuertos/) | AENA, informes mensuales de tráfico | monthly | 2013-01 | region, province |
| [Vuelos en los aeropuertos](https://comovaespana.es/indicador/operaciones-aeropuertos/) | AENA, informes mensuales de tráfico | monthly | 2013-01 | region, province |
| [Mercancías de los aeropuertos](https://comovaespana.es/indicador/mercancias-aeropuertos/) | AENA, informes mensuales de tráfico | monthly | 2013-01 | region, province |
| [Mercancías transportadas por carretera](https://comovaespana.es/indicador/mercancias-carretera/) | Ministerio de Transportes y Movilidad Sostenible, Encuesta Permanente de Transporte de Mercancías por Carretera | quarterly | 2002-Q1 | Spain |
| [Pasajeros de los puertos](https://comovaespana.es/indicador/pasajeros-puertos/) | Puertos del Estado, cuadros resumen mensuales | monthly | 2013-01 | region, province |
| [Cruceristas](https://comovaespana.es/indicador/cruceristas/) | Puertos del Estado, cuadros resumen mensuales | monthly | 2013-01 | region, province |
| [Mercancías de los puertos](https://comovaespana.es/indicador/mercancias-puertos/) | Puertos del Estado, cuadros resumen mensuales | monthly | 2013-01 | region, province |
| [Licitación de obra pública](https://comovaespana.es/indicador/licitacion-publica/) | Ministerio de Transportes y Movilidad Sostenible, Licitación oficial en construcción | monthly | 2008-01 | Spain |
| [Viajeros del transporte público, total](https://comovaespana.es/indicador/viajeros-transporte-total/) | Instituto Nacional de Estadística, Estadística de Transporte de Viajeros | monthly | 2005-01 | Spain |
| [Viajeros de autobús interurbano](https://comovaespana.es/indicador/viajeros-autobus-interurbano/) | Instituto Nacional de Estadística, Estadística de Transporte de Viajeros | monthly | 2005-01 | Spain |
| [Viajeros de tren de media distancia](https://comovaespana.es/indicador/viajeros-tren-media-distancia/) | Instituto Nacional de Estadística, Estadística de Transporte de Viajeros | monthly | 2000-01 | Spain |
| [Viajeros de tren de larga distancia](https://comovaespana.es/indicador/viajeros-tren-larga-distancia/) | Instituto Nacional de Estadística, Estadística de Transporte de Viajeros | monthly | 2000-01 | Spain |
| [Viajeros de avión en vuelos interiores](https://comovaespana.es/indicador/viajeros-avion-interior/) | Instituto Nacional de Estadística, Estadística de Transporte de Viajeros | monthly | 1996-01 | Spain |
| [Viajeros de barco entre puertos españoles](https://comovaespana.es/indicador/viajeros-barco-cabotaje/) | Instituto Nacional de Estadística, Estadística de Transporte de Viajeros | monthly | 1996-01 | Spain |
| [Viajeros de transporte escolar, laboral y discrecional](https://comovaespana.es/indicador/viajeros-transporte-especial-discrecional/) | Instituto Nacional de Estadística, Estadística de Transporte de Viajeros | monthly | 2005-01 | Spain |
| [Tráfico en las autopistas de peaje](https://comovaespana.es/indicador/trafico-autopistas-peaje/) | Ministerio de Transportes y Movilidad Sostenible, Tráfico en autopistas estatales de peaje | monthly | 1990-01 | Spain |
| [Tráfico de vehículos pesados en las autopistas de peaje](https://comovaespana.es/indicador/trafico-autopistas-peaje-pesados/) | Ministerio de Transportes y Movilidad Sostenible, Tráfico en autopistas estatales de peaje | monthly | 1990-01 | Spain |
| [Obras adjudicadas por el Ministerio de Transportes](https://comovaespana.es/indicador/adjudicaciones-obras-transportes/) | Ministerio de Transportes y Movilidad Sostenible, Adjudicaciones de obras del Ministerio y sus organismos | monthly | 2008-01 | Spain |
| [Inversión pública en transporte](https://comovaespana.es/indicador/inversion-transporte-pib/) | Eurostat; para los años que adelanta la IGAE, gasto por funciones de la IGAE y PIB del INE | annual | 1995 | EU average, EU countries |
| [Gasto público en transporte](https://comovaespana.es/indicador/gasto-transporte-pib/) | Eurostat; para los años que adelanta la IGAE, gasto por funciones de la IGAE y PIB del INE | annual | 1995 | EU average, EU countries |
| [Inversión en ferrocarril](https://comovaespana.es/indicador/inversion-ferrocarril/) | OCDE, Foro Internacional del Transporte (datos comunicados por España) | annual | 1995 | Spain |
| [Inversión en carreteras](https://comovaespana.es/indicador/inversion-carreteras/) | OCDE, Foro Internacional del Transporte (datos comunicados por España) | annual | 1995 | Spain |
| [Inversión en ferrocarril, descontando la inflación](https://comovaespana.es/indicador/inversion-ferrocarril-real/) | OCDE, Foro Internacional del Transporte (datos comunicados por España) | annual | 1995 | Spain |
| [Inversión en carreteras, descontando la inflación](https://comovaespana.es/indicador/inversion-carreteras-real/) | OCDE, Foro Internacional del Transporte (datos comunicados por España) | annual | 1995 | Spain |
| [Red de alta velocidad](https://comovaespana.es/indicador/red-alta-velocidad/) | Eurostat | annual | 2008 | Spain |
| [Red ferroviaria](https://comovaespana.es/indicador/red-ferroviaria/) | Eurostat | annual | 1970 | Spain |
| [Autopistas y autovías](https://comovaespana.es/indicador/red-autovias/) | Eurostat | annual | 1990 | Spain |
| [Inversión en ferrocarril por kilómetro de red](https://comovaespana.es/indicador/inversion-ferrocarril-km/) | OCDE, Foro Internacional del Transporte (inversión) y Eurostat (kilómetros de red) | annual | 1995 | Spain |
| [Inversión en ferrocarril por kilómetro de alta velocidad](https://comovaespana.es/indicador/inversion-ferrocarril-km-av/) | OCDE, Foro Internacional del Transporte (inversión) y Eurostat (kilómetros de alta velocidad) | annual | 2008 | Spain |
| [Inversión en ferrocarril por habitante](https://comovaespana.es/indicador/inversion-ferrocarril-habitante/) | OCDE, Foro Internacional del Transporte (inversión) y Eurostat (población a 1 de enero) | annual | 1995 | Spain |
| [Inversión en carreteras por habitante](https://comovaespana.es/indicador/inversion-carreteras-habitante/) | OCDE, Foro Internacional del Transporte (inversión) y Eurostat (población a 1 de enero) | annual | 1995 | Spain |
| [Inversión en carreteras por kilómetro de autovía](https://comovaespana.es/indicador/inversion-carreteras-km/) | OCDE, Foro Internacional del Transporte (inversión) y Eurostat (kilómetros de autopistas y autovías) | annual | 1995 | Spain |
| [Inversiones del Ministerio de Transportes ejecutadas, descontando la inflación](https://comovaespana.es/indicador/inversion-transportes-ejecutada-real/) | IGAE, Estadísticas de ejecución del presupuesto del Estado, e INE (IPC) | annual | 2003 | Spain |
| [Inversiones del Ministerio de Transportes: presupuesto](https://comovaespana.es/indicador/inversion-transportes-presupuesto/) | IGAE, Estadísticas de ejecución del presupuesto del Estado | annual | 2003 | Spain |
| [Inversiones del Ministerio de Transportes: ejecutado](https://comovaespana.es/indicador/inversion-transportes-ejecutada/) | IGAE, Estadísticas de ejecución del presupuesto del Estado | annual | 2003 | Spain |
| [Inversiones del Ministerio de Transportes: parte ejecutada](https://comovaespana.es/indicador/inversion-transportes-ejecucion/) | IGAE, Estadísticas de ejecución del presupuesto del Estado | annual | 2003 | Spain |
| [Inversiones del Estado: parte ejecutada](https://comovaespana.es/indicador/inversion-estado-ejecucion/) | IGAE, Estadísticas de ejecución del presupuesto del Estado | annual | 2003 | Spain |
| [Hogares con fibra óptica disponible](https://comovaespana.es/indicador/cobertura-fibra/) | Ministerio para la Transformación Digital y de la Función Pública, informe de cobertura de banda ancha (situación a 30 de junio) | annual | 2023 | region, province, municipality |
| [Hogares con internet de 1 Gbps disponible](https://comovaespana.es/indicador/cobertura-1gbps/) | Ministerio para la Transformación Digital y de la Función Pública, informe de cobertura de banda ancha (situación a 30 de junio) | annual | 2023 | region, province, municipality |
| [Hogares con cobertura 5G](https://comovaespana.es/indicador/cobertura-5g/) | Ministerio para la Transformación Digital y de la Función Pública, informe de cobertura de banda ancha (situación a 30 de junio) | annual | 2023 | region, province, municipality |
| [Personas que usan internet](https://comovaespana.es/indicador/usuarios-internet/) | INE, Encuesta sobre Equipamiento y Uso de Tecnologías de Información y Comunicación en los Hogares | annual | 2015 | region |
| [Líneas de internet fijo por cada 100 habitantes](https://comovaespana.es/indicador/internet-fijo-100hab/) | Comisión Nacional de los Mercados y la Competencia (CNMC), estadísticas de telecomunicaciones (CNMCData, licencia CC BY-SA 4.0) | monthly | 2008-01 | region, province |
| [Líneas de internet fijo que son de fibra](https://comovaespana.es/indicador/fibra-lineas-pct/) | Comisión Nacional de los Mercados y la Competencia (CNMC), estadísticas de telecomunicaciones (CNMCData, licencia CC BY-SA 4.0) | monthly | 2008-01 | region, province |
| [Líneas de móvil por cada 100 habitantes](https://comovaespana.es/indicador/moviles-100hab/) | Comisión Nacional de los Mercados y la Competencia (CNMC), estadísticas de telecomunicaciones (CNMCData, licencia CC BY-SA 4.0) | monthly | 2008-01 | Spain |
| [Números de móvil que se cambian de compañía](https://comovaespana.es/indicador/portabilidades-movil/) | Comisión Nacional de los Mercados y la Competencia (CNMC), estadísticas de telecomunicaciones (CNMCData, licencia CC BY-SA 4.0) | monthly | 2008-01 | Spain |
| [Antenas de 5G](https://comovaespana.es/indicador/antenas-5g/) | Comisión Nacional de los Mercados y la Competencia (CNMC), estadísticas de telecomunicaciones (CNMCData, licencia CC BY-SA 4.0) | annual | 2019 | region, province |
| [Personas que compran por internet](https://comovaespana.es/indicador/compras-internet-pct/) | Eurostat (Encuesta TIC en los Hogares del INE); el último año, directo del INE | annual | 2020 | EU average, EU countries |
| [Hogares con internet](https://comovaespana.es/indicador/hogares-internet-pct/) | Eurostat | annual | 2003 | EU average, EU countries |
| [Personas que usan internet a diario](https://comovaespana.es/indicador/internet-diario-pct/) | Eurostat | annual | 2003 | EU average, EU countries |
| [Personas que nunca han usado internet](https://comovaespana.es/indicador/nunca-internet-pct/) | Eurostat | annual | 2005 | EU average, EU countries |
| [Personas que usan inteligencia artificial generativa](https://comovaespana.es/indicador/ia-generativa-pct/) | Eurostat | annual | 2025 | EU average, EU countries |
| [Personas que usan inteligencia artificial generativa en el trabajo](https://comovaespana.es/indicador/ia-generativa-trabajo-pct/) | Eurostat | annual | 2025 | EU average, EU countries |
| [Personas que usan redes sociales](https://comovaespana.es/indicador/redes-sociales-pct/) | Eurostat | annual | 2011 | EU average, EU countries |
| [Personas que usan la banca por internet](https://comovaespana.es/indicador/banca-internet-pct/) | Eurostat | annual | 2003 | EU average, EU countries |
| [Personas que hacen llamadas o videollamadas por internet](https://comovaespana.es/indicador/videollamadas-pct/) | Eurostat | annual | 2008 | EU average, EU countries |
| [Personas que usan mensajería instantánea](https://comovaespana.es/indicador/mensajeria-instantanea-pct/) | Eurostat | annual | 2019 | EU average, EU countries |
| [Personas que usan el correo electrónico](https://comovaespana.es/indicador/correo-electronico-pct/) | Eurostat | annual | 2002 | EU average, EU countries |
| [Personas que leen noticias por internet](https://comovaespana.es/indicador/noticias-internet-pct/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Personas que buscan información de salud por internet](https://comovaespana.es/indicador/salud-internet-pct/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Personas que hacen cursos por internet](https://comovaespana.es/indicador/cursos-internet-pct/) | Eurostat | annual | 2007 | EU average, EU countries |
| [Personas que venden cosas por internet](https://comovaespana.es/indicador/ventas-particulares-internet-pct/) | Eurostat | annual | 2002 | EU average, EU countries |
| [Personas que buscan empleo por internet](https://comovaespana.es/indicador/empleo-internet-pct/) | Eurostat | annual | 2007 | EU average, EU countries |
| [Personas que participan en política por internet](https://comovaespana.es/indicador/participacion-politica-internet-pct/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Personas que buscan información de productos por internet](https://comovaespana.es/indicador/productos-internet-pct/) | Eurostat | annual | 2002 | EU average, EU countries |
| [Personas con competencias digitales básicas](https://comovaespana.es/indicador/competencias-digitales-basicas/) | Eurostat | annual | 2021 | EU average, EU countries |
| [Viajeros en tren](https://comovaespana.es/indicador/viajeros-tren/) | INE, Estadística sobre Transporte Ferroviario | quarterly | 2010-Q1 | Spain |
| [Mercancías en tren](https://comovaespana.es/indicador/mercancias-tren/) | INE, Estadística sobre Transporte Ferroviario | quarterly | 2010-Q1 | Spain |
| [Personas que usan la administración electrónica](https://comovaespana.es/indicador/administracion-electronica-pct/) | Eurostat | annual | 2022 | EU average, EU countries |
| [Mercancías que viajan en tren](https://comovaespana.es/indicador/mercancias-tren-cuota/) | Eurostat | annual | 2005 | EU average, EU countries |
| [Viajes por tierra en transporte colectivo](https://comovaespana.es/indicador/viajeros-transporte-colectivo-cuota/) | Eurostat | annual | 1990 | EU average, EU countries |
| [Viajes por tierra en tren](https://comovaespana.es/indicador/viajeros-tren-cuota/) | Eurostat | annual | 1990 | EU average, EU countries |

</details>

<details><summary><b>Stock market and markets</b> (126)</summary>

| Indicator | Source | Frequency | Since | Also by |
|---|---|---|---|---|
| [Euríbor a 12 meses](https://comovaespana.es/indicador/euribor-12m/) | Banco Central Europeo | monthly | 1994-01 | Spain |
| [IBEX 35](https://comovaespana.es/indicador/ibex-35/) | Bolsa de Madrid (BME y Banco de España, Boletín Estadístico 22.25) | monthly | 1987-01 | Spain |
| [Prima de riesgo](https://comovaespana.es/indicador/prima-riesgo/) | Banco Central Europeo (rendimiento del bono a 10 años de España menos el de Alemania) | monthly | 1991-11 | Spain |
| [Euríbor a 12 meses (diario)](https://comovaespana.es/indicador/euribor-12m-diario/) | Banco de España, tipos de interés (cuadro 1.7) | daily | 1998-12-30 | Spain |
| [Tipo de interés del BCE](https://comovaespana.es/indicador/tipo-bce/) | Banco Central Europeo | daily | 1999-01-01 | Spain |
| [Tipo de interés de las hipotecas nuevas](https://comovaespana.es/indicador/tipo-hipotecas-nuevas/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2003-01 | Spain |
| [Tipo de interés del crédito al consumo](https://comovaespana.es/indicador/tipo-credito-consumo/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2003-01 | Spain |
| [Tipo de interés de los préstamos a empresas](https://comovaespana.es/indicador/tipo-credito-empresas/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2010-06 | Spain |
| [Tipo de interés de los depósitos a plazo](https://comovaespana.es/indicador/tipo-depositos-plazo/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2003-01 | Spain |
| [TAE de las hipotecas nuevas](https://comovaespana.es/indicador/tae-hipotecas-nuevas/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2003-01 | Spain |
| [TAE del crédito al consumo](https://comovaespana.es/indicador/tae-credito-consumo/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2003-01 | Spain |
| [Tipo de interés de las tarjetas de crédito de pago aplazado](https://comovaespana.es/indicador/tipo-tarjetas-credito/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2010-06 | Spain |
| [Tipo de interés del crédito a los hogares para otros fines](https://comovaespana.es/indicador/tipo-credito-otros-fines/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2003-01 | Spain |
| [Interés medio de las hipotecas ya firmadas](https://comovaespana.es/indicador/tipo-hipotecas-vivas/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2003-01 | Spain |
| [Interés medio de los préstamos al consumo ya firmados](https://comovaespana.es/indicador/tipo-consumo-vivo/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2003-01 | Spain |
| [Interés medio de los préstamos a empresas ya firmados](https://comovaespana.es/indicador/tipo-credito-empresas-vivo/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2003-01 | Spain |
| [Interés de las cuentas corrientes de los hogares](https://comovaespana.es/indicador/tipo-depositos-vista/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2003-01 | Spain |
| [Tipo de interés de los depósitos a plazo de las empresas](https://comovaespana.es/indicador/tipo-depositos-empresas/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2003-01 | Spain |
| [TAE de los préstamos a empresas de hasta 250.000 euros](https://comovaespana.es/indicador/tae-credito-empresas-pequeno/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2010-06 | Spain |
| [TAE de los préstamos a empresas de más de un millón de euros](https://comovaespana.es/indicador/tae-credito-empresas-grande/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2010-06 | Spain |
| [Crédito nuevo para comprar vivienda](https://comovaespana.es/indicador/credito-nuevo-vivienda/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2003-01 | Spain |
| [Crédito nuevo para consumo](https://comovaespana.es/indicador/credito-nuevo-consumo/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2003-01 | Spain |
| [Crédito nuevo en tarjetas de crédito](https://comovaespana.es/indicador/credito-nuevo-tarjetas/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2010-06 | Spain |
| [Crédito nuevo de los hogares para otros fines](https://comovaespana.es/indicador/credito-nuevo-otros-fines/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2003-01 | Spain |
| [Crédito nuevo a empresas](https://comovaespana.es/indicador/credito-nuevo-empresas/) | Banco de España, tipos de interés de las entidades de crédito (Boletín Estadístico, capítulo 19) | monthly | 2010-06 | Spain |
| [Morosidad del crédito](https://comovaespana.es/indicador/morosidad-credito/) | Banco de España, balance de las entidades de crédito y establecimientos financieros de crédito (Boletín Estadístico, cuadro 4.3) | monthly | 1980-12 | Spain |
| [Reclamaciones a los bancos por habitante](https://comovaespana.es/indicador/reclamaciones-bancos-10mil/) | Banco de España, Memoria de Reclamaciones (cuadro A1.1, reclamaciones presentadas por provincia) | annual | 2021 | region, province |
| [Reclamaciones a los bancos](https://comovaespana.es/indicador/reclamaciones-bancos/) | Banco de España, Memoria de Reclamaciones (cuadro A1.1, reclamaciones presentadas por provincia) | annual | 2021 | region, province |
| [Crédito de los bancos a familias y empresas](https://comovaespana.es/indicador/credito-hogares-empresas/) | Banco de España, crédito de las entidades de depósito por comunidades y provincias (Boletín Estadístico, cuadros 4.28 y 4.29) | quarterly | 1980-Q4 | region, province |
| [Depósitos de familias y empresas en los bancos](https://comovaespana.es/indicador/depositos-hogares-empresas/) | Banco de España, depósitos en las entidades de depósito por comunidades y provincias (Boletín Estadístico, cuadros 4.28 y 4.29) | quarterly | 1986-Q3 | region, province |
| [Oficinas bancarias](https://comovaespana.es/indicador/oficinas-bancarias/) | Banco de España, número de oficinas de las entidades de crédito y establecimientos financieros de crédito (Boletín Estadístico, cuadros 4.48 y 4.49) | quarterly | 1974-Q4 | region, province |
| [Cambio euro-dólar](https://comovaespana.es/indicador/euro-dolar/) | Banco Central Europeo, tipos de cambio de referencia | daily | 1999-01-04 | Spain |
| [Cambio euro-libra esterlina](https://comovaespana.es/indicador/euro-libra/) | Banco Central Europeo, tipos de cambio de referencia | daily | 1999-01-04 | Spain |
| [Cambio euro-franco suizo](https://comovaespana.es/indicador/euro-franco-suizo/) | Banco Central Europeo, tipos de cambio de referencia | daily | 1999-01-04 | Spain |
| [Cambio euro-yen](https://comovaespana.es/indicador/euro-yen/) | Banco Central Europeo, tipos de cambio de referencia | daily | 1999-01-04 | Spain |
| [Cambio euro-yuan](https://comovaespana.es/indicador/euro-yuan/) | Banco Central Europeo, tipos de cambio de referencia | daily | 2000-01-13 | Spain |
| [Cambio euro-peso mexicano](https://comovaespana.es/indicador/euro-peso-mexicano/) | Banco Central Europeo, tipos de cambio de referencia | daily | 1999-01-04 | Spain |
| [Cambio euro-real brasileño](https://comovaespana.es/indicador/euro-real-brasileno/) | Banco Central Europeo, tipos de cambio de referencia | daily | 2000-01-13 | Spain |
| [IRPH de los bancos](https://comovaespana.es/indicador/irph/) | Banco de España, tipos de interés de referencia oficiales y tipos legales (Boletín Estadístico, cuadro 19.1) | monthly | 1990-11 | Spain |
| [IRPH de la zona euro](https://comovaespana.es/indicador/irph-zona-euro/) | Banco de España, tipos de interés de referencia oficiales y tipos legales (Boletín Estadístico, cuadro 19.1) | monthly | 2012-10 | Spain |
| [Tipo swap (IRS) a 5 años](https://comovaespana.es/indicador/irs-5-anos/) | Banco de España, tipos de interés de referencia oficiales y tipos legales (Boletín Estadístico, cuadro 19.1) | monthly | 2009-03 | Spain |
| [Interés legal del dinero](https://comovaespana.es/indicador/interes-legal-dinero/) | Banco de España, tipos de interés de referencia oficiales y tipos legales (Boletín Estadístico, cuadro 19.1) | monthly | 1973-01 | Spain |
| [Interés de demora de Hacienda](https://comovaespana.es/indicador/interes-demora-hacienda/) | Banco de España, tipos de interés de referencia oficiales y tipos legales (Boletín Estadístico, cuadro 19.1) | monthly | 1973-01 | Spain |
| [Interés de demora en las operaciones comerciales](https://comovaespana.es/indicador/interes-demora-comercial/) | Banco de España, tipos de interés de referencia oficiales y tipos legales (Boletín Estadístico, cuadro 19.1) | monthly | 2002-07 | Spain |
| [Euríbor a 3 meses](https://comovaespana.es/indicador/euribor-3m/) | Banco Central Europeo | monthly | 1994-01 | Spain |
| [Euríbor a 6 meses](https://comovaespana.es/indicador/euribor-6m/) | Banco Central Europeo | monthly | 1994-01 | Spain |
| [Crédito de los bancos a las empresas y los autónomos](https://comovaespana.es/indicador/credito-actividades-productivas/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1992-Q4 | Spain |
| [Morosidad del crédito a las empresas y los autónomos](https://comovaespana.es/indicador/morosidad-actividades-productivas/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1998-Q4 | Spain |
| [Crédito de los bancos a la agricultura, la ganadería y la pesca](https://comovaespana.es/indicador/credito-agricultura/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1992-Q4 | Spain |
| [Crédito de los bancos a la industria](https://comovaespana.es/indicador/credito-industria/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1992-Q4 | Spain |
| [Crédito de los bancos a las empresas de electricidad, gas y agua](https://comovaespana.es/indicador/credito-energia/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1992-Q4 | Spain |
| [Crédito de los bancos a la construcción](https://comovaespana.es/indicador/credito-construccion/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1992-Q4 | Spain |
| [Morosidad del crédito a la construcción](https://comovaespana.es/indicador/morosidad-construccion/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1999-Q1 | Spain |
| [Crédito de los bancos a las empresas de servicios](https://comovaespana.es/indicador/credito-servicios/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1992-Q4 | Spain |
| [Crédito de los bancos al comercio](https://comovaespana.es/indicador/credito-comercio/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1992-Q4 | Spain |
| [Crédito de los bancos a la hostelería](https://comovaespana.es/indicador/credito-hosteleria/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1992-Q4 | Spain |
| [Morosidad del crédito a la hostelería](https://comovaespana.es/indicador/morosidad-hosteleria/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1998-Q4 | Spain |
| [Crédito de los bancos al transporte](https://comovaespana.es/indicador/credito-transporte/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1992-Q4 | Spain |
| [Crédito de los bancos a las inmobiliarias y promotoras](https://comovaespana.es/indicador/credito-inmobiliarias/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1992-Q4 | Spain |
| [Morosidad del crédito a las inmobiliarias y promotoras](https://comovaespana.es/indicador/morosidad-inmobiliarias/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1999-Q1 | Spain |
| [Crédito al consumo que deben los hogares](https://comovaespana.es/indicador/credito-consumo-saldo/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 2007-Q1 | Spain |
| [Crédito para reformar la vivienda que deben los hogares](https://comovaespana.es/indicador/credito-rehabilitacion-vivienda/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 1992-Q4 | Spain |
| [Morosidad del crédito al consumo](https://comovaespana.es/indicador/morosidad-consumo/) | Banco de España, crédito de las entidades de crédito y EFC por finalidades (Boletín Estadístico, cuadros 4.13, 4.18 y 4.23) | quarterly | 2007-Q1 | Spain |
| [Tipo de interés de las hipotecas nuevas a tipo variable](https://comovaespana.es/indicador/tipo-hipotecas-variables/) | Banco de España, tipos de interés de las nuevas operaciones de las entidades de crédito (Boletín Estadístico, cuadros 19.4, 19.5 y 19.10) | monthly | 2003-01 | Spain |
| [Tipo de interés de las hipotecas nuevas a tipo fijo](https://comovaespana.es/indicador/tipo-hipotecas-fijas/) | Banco de España, tipos de interés de las nuevas operaciones de las entidades de crédito (Boletín Estadístico, cuadros 19.4, 19.5 y 19.10) | monthly | 2003-01 | Spain |
| [Tipo de interés de los descubiertos y líneas de crédito de los hogares](https://comovaespana.es/indicador/tipo-descubiertos-hogares/) | Banco de España, tipos de interés de las nuevas operaciones de las entidades de crédito (Boletín Estadístico, cuadros 19.4, 19.5 y 19.10) | monthly | 2003-01 | Spain |
| [Tipo de interés de los descubiertos y líneas de crédito de las empresas](https://comovaespana.es/indicador/tipo-descubiertos-empresas/) | Banco de España, tipos de interés de las nuevas operaciones de las entidades de crédito (Boletín Estadístico, cuadros 19.4, 19.5 y 19.10) | monthly | 2003-01 | Spain |
| [Tipo de interés del crédito nuevo a los autónomos](https://comovaespana.es/indicador/tipo-credito-autonomos/) | Banco de España, tipos de interés de las nuevas operaciones de las entidades de crédito (Boletín Estadístico, cuadros 19.4, 19.5 y 19.10) | monthly | 2010-06 | Spain |
| [Tipo de interés de las tarjetas de crédito de pago aplazado de las empresas](https://comovaespana.es/indicador/tipo-tarjetas-empresas/) | Banco de España, tipos de interés de las nuevas operaciones de las entidades de crédito (Boletín Estadístico, cuadros 19.4, 19.5 y 19.10) | monthly | 2010-06 | Spain |
| [Interés de las cuentas corrientes de las empresas](https://comovaespana.es/indicador/tipo-depositos-vista-empresas/) | Banco de España, tipos de interés de las nuevas operaciones de las entidades de crédito (Boletín Estadístico, cuadros 19.4, 19.5 y 19.10) | monthly | 2003-01 | Spain |
| [Préstamos para vivienda que deben los hogares](https://comovaespana.es/indicador/prestamos-vivienda-hogares/) | Banco de España, Cuentas financieras de la economía española (SEC 2010), hogares e ISFLSH (Boletín Estadístico, cuadro 16.7 y 16.8) | quarterly | 1995-Q1 | Spain |
| [Préstamos para consumo y otros fines que deben los hogares](https://comovaespana.es/indicador/prestamos-consumo-hogares/) | Banco de España, Cuentas financieras de la economía española (SEC 2010), hogares e ISFLSH (Boletín Estadístico, cuadro 16.7 y 16.8) | quarterly | 1995-Q1 | Spain |
| [Financiación de las empresas, variación anual](https://comovaespana.es/indicador/financiacion-empresas-variacion/) | Banco de España, Indicadores de liquidez y financiación (Boletín Estadístico, cuadros 3.16 a 3.21) | monthly | 1995-12 | Spain |
| [Financiación de los hogares, variación anual](https://comovaespana.es/indicador/financiacion-hogares-variacion/) | Banco de España, Indicadores de liquidez y financiación (Boletín Estadístico, cuadros 3.16 a 3.21) | monthly | 1995-12 | Spain |
| [Financiación de las administraciones públicas, variación anual](https://comovaespana.es/indicador/financiacion-administraciones-variacion/) | Banco de España, Indicadores de liquidez y financiación (Boletín Estadístico, cuadros 3.16 a 3.21) | monthly | 1995-12 | Spain |
| [Billetes y monedas en manos de hogares y empresas, variación anual](https://comovaespana.es/indicador/efectivo-hogares-empresas-variacion/) | Banco de España, Indicadores de liquidez y financiación (Boletín Estadístico, cuadros 3.16 a 3.21) | monthly | 1995-12 | Spain |
| [Monedas de euro puestas en circulación por el Banco de España](https://comovaespana.es/indicador/monedas-circulacion/) | Banco de España, billetes y monedas (Boletín Estadístico, cuadro 7.19) | monthly | 2002-01 | Spain |
| [Bono del Estado a 10 años](https://comovaespana.es/indicador/bono-10-anos/) | Eurostat | monthly | 1980-01 | EU average, EU countries |
| [Letras del Tesoro a 12 meses](https://comovaespana.es/indicador/letras-12-meses/) | Banco de España, Boletín Estadístico (mercado secundario de deuda) | monthly | 2019-01 | Spain |
| [Petróleo Brent](https://comovaespana.es/indicador/brent/) | Administración de Información Energética de Estados Unidos (EIA) | daily | 1987-05-20 | Spain |
| [Bono español a 10 años (diario)](https://comovaespana.es/indicador/bono-10-anos-diario/) | Banco de España, tipos de interés del mercado secundario de deuda pública (cuadro 1.3; datos de BME) | daily | 1989-07-18 | Spain |
| [Oro](https://comovaespana.es/indicador/oro/) | Banco Mundial, precios de materias primas (Pink Sheet; precio de Londres, LBMA) | monthly | 1960-01 | Spain |
| [Crédito de los bancos a los hogares](https://comovaespana.es/indicador/credito-hogares-saldo/) | Banco de España, Boletín Estadístico (cuadro 8.17) | monthly | 1989-12 | Spain |
| [Crédito de los bancos a las empresas](https://comovaespana.es/indicador/credito-empresas-saldo/) | Banco de España, Boletín Estadístico (cuadro 8.17) | monthly | 1989-12 | Spain |
| [Depósitos de los hogares en los bancos](https://comovaespana.es/indicador/depositos-hogares-saldo/) | Banco de España, Boletín Estadístico (cuadro 8.22) | monthly | 1997-09 | Spain |
| [Depósitos de las empresas en los bancos](https://comovaespana.es/indicador/depositos-empresas-saldo/) | Banco de España, Boletín Estadístico (cuadro 8.22) | monthly | 1989-12 | Spain |
| [Balance del Banco de España](https://comovaespana.es/indicador/banco-espana-balance/) | Banco de España, Boletín Estadístico (cuadro 7.1) | monthly | 1980-01 | Spain |
| [Valor en bolsa de las empresas españolas](https://comovaespana.es/indicador/capitalizacion-bolsa/) | Banco de España, Boletín Estadístico (cuadro 21.1) | monthly | 2020-12 | Spain |
| [Bonos verdes, sociales y sostenibles en circulación](https://comovaespana.es/indicador/bonos-esg-saldo/) | Banco de España, Boletín Estadístico (cuadro 21.34) | monthly | 2020-12 | Spain |
| [Bonos verdes en circulación](https://comovaespana.es/indicador/bonos-verdes-saldo/) | Banco de España, Boletín Estadístico (cuadro 21.34) | monthly | 2020-12 | Spain |
| [Bonos sociales en circulación](https://comovaespana.es/indicador/bonos-sociales-saldo/) | Banco de España, Boletín Estadístico (cuadro 21.34) | monthly | 2020-12 | Spain |
| [Bonos sostenibles en circulación](https://comovaespana.es/indicador/bonos-sostenibles-saldo/) | Banco de España, Boletín Estadístico (cuadro 21.34) | monthly | 2020-12 | Spain |
| [Valor en la Bolsa de Madrid de las empresas de petróleo y energía](https://comovaespana.es/indicador/capitalizacion-bolsa-energia/) | Banco de España, Boletín Estadístico (cuadro 22.23) | monthly | 2005-01 | Spain |
| [Valor en la Bolsa de Madrid de las empresas de materiales básicos, industria y construcción](https://comovaespana.es/indicador/capitalizacion-bolsa-industria-construccion/) | Banco de España, Boletín Estadístico (cuadro 22.23) | monthly | 2005-01 | Spain |
| [Valor en la Bolsa de Madrid de las empresas de bienes de consumo](https://comovaespana.es/indicador/capitalizacion-bolsa-bienes-consumo/) | Banco de España, Boletín Estadístico (cuadro 22.23) | monthly | 2005-01 | Spain |
| [Valor en la Bolsa de Madrid de las empresas de servicios de consumo](https://comovaespana.es/indicador/capitalizacion-bolsa-servicios-consumo/) | Banco de España, Boletín Estadístico (cuadro 22.23) | monthly | 2005-01 | Spain |
| [Valor en la Bolsa de Madrid de las empresas de tecnología y telecomunicaciones](https://comovaespana.es/indicador/capitalizacion-bolsa-tecnologia/) | Banco de España, Boletín Estadístico (cuadro 22.23) | monthly | 2005-01 | Spain |
| [Valor en la Bolsa de Madrid de las empresas de servicios financieros e inmobiliarios](https://comovaespana.es/indicador/capitalizacion-bolsa-financiero-inmobiliario/) | Banco de España, Boletín Estadístico (cuadro 22.23) | monthly | 2005-01 | Spain |
| [Valor en la Bolsa de Madrid de las empresas extranjeras](https://comovaespana.es/indicador/capitalizacion-bolsa-extranjeras/) | Banco de España, Boletín Estadístico (cuadro 22.23) | monthly | 2000-01 | Spain |
| [Acciones compradas y vendidas en las bolsas españolas](https://comovaespana.es/indicador/contratacion-bolsa/) | Banco de España, Boletín Estadístico (cuadro 22.24) | monthly | 1971-12 | Spain |
| [Número de entidades de crédito](https://comovaespana.es/indicador/numero-entidades-credito/) | Banco de España, Boletín Estadístico (cuadro 4.45) | quarterly | 1975-Q4 | Spain |
| [Número de bancos y cajas que aceptan depósitos](https://comovaespana.es/indicador/numero-entidades-deposito/) | Banco de España, Boletín Estadístico (cuadro 4.45) | quarterly | 1981-Q4 | Spain |
| [Número de bancos y cajas españoles](https://comovaespana.es/indicador/numero-bancos-espanoles/) | Banco de España, Boletín Estadístico (cuadro 4.45) | quarterly | 1993-Q4 | Spain |
| [Número de sucursales de bancos extranjeros](https://comovaespana.es/indicador/numero-sucursales-bancos-extranjeros/) | Banco de España, Boletín Estadístico (cuadro 4.45) | quarterly | 1993-Q4 | Spain |
| [Deuda en bonos, letras y pagarés en circulación](https://comovaespana.es/indicador/renta-fija-saldo-vivo/) | Banco de España, Boletín Estadístico (cuadro 21.6) | monthly | 1989-12 | Spain |
| [Patrimonio de los fondos de inversión](https://comovaespana.es/indicador/fondos-inversion-patrimonio/) | Banco de España, fondos de inversión (Boletín Estadístico, cuadro 9.10; datos de la CNMV) | monthly | 1997-12 | Spain |
| [Dinero que entra en los fondos de inversión](https://comovaespana.es/indicador/fondos-inversion-suscripciones-netas/) | Banco de España, fondos de inversión (Boletín Estadístico, cuadro 9.10; datos de la CNMV) | monthly | 1997-12 | Spain |
| [Patrimonio de los fondos de renta fija](https://comovaespana.es/indicador/fondos-renta-fija-patrimonio/) | Banco de España, fondos de inversión (Boletín Estadístico, cuadro 9.10; datos de la CNMV) | monthly | 1997-12 | Spain |
| [Patrimonio de los fondos de renta variable](https://comovaespana.es/indicador/fondos-renta-variable-patrimonio/) | Banco de España, fondos de inversión (Boletín Estadístico, cuadro 9.10; datos de la CNMV) | monthly | 1997-12 | Spain |
| [Patrimonio de los fondos monetarios](https://comovaespana.es/indicador/fondos-monetarios-patrimonio/) | Banco de España, fondos de inversión (Boletín Estadístico, cuadro 9.10; datos de la CNMV) | monthly | 1997-12 | Spain |
| [Rentabilidad de los fondos de inversión en el año](https://comovaespana.es/indicador/fondos-inversion-rentabilidad/) | Banco de España, fondos de inversión (Boletín Estadístico, cuadro 9.10; datos de la CNMV) | monthly | 1997-12 | Spain |
| [Rentabilidad de los fondos de inversión de renta fija en el año](https://comovaespana.es/indicador/fondos-renta-fija-rentabilidad/) | Banco de España, fondos de inversión (Boletín Estadístico, cuadro 9.10; datos de la CNMV) | monthly | 1997-12 | Spain |
| [Rentabilidad de los fondos de inversión de renta variable en el año](https://comovaespana.es/indicador/fondos-renta-variable-rentabilidad/) | Banco de España, fondos de inversión (Boletín Estadístico, cuadro 9.10; datos de la CNMV) | monthly | 1998-12 | Spain |
| [Activos de las aseguradoras](https://comovaespana.es/indicador/seguros-activos/) | Banco de España, empresas de seguros (Boletín Estadístico, cuadro 10.1; datos de la DGSFP) | quarterly | 2016-Q2 | Spain |
| [Activos de los fondos de pensiones](https://comovaespana.es/indicador/fondos-pensiones-activos/) | Banco de España, fondos de pensiones (Boletín Estadístico, cuadro 10.5; datos de la DGSFP y del Gobierno Vasco) | quarterly | 2019-Q3 | Spain |
| [Provisiones de los seguros de vida](https://comovaespana.es/indicador/seguros-provisiones-vida/) | Banco de España, empresas de seguros (Boletín Estadístico, cuadros 10.1 a 10.3; datos de la DGSFP) | quarterly | 2016-Q2 | Spain |
| [Provisiones de los seguros de vida unit linked](https://comovaespana.es/indicador/seguros-provisiones-unit-linked/) | Banco de España, empresas de seguros (Boletín Estadístico, cuadros 10.1 a 10.3; datos de la DGSFP) | quarterly | 2016-Q2 | Spain |
| [Provisiones de los seguros que no son de vida](https://comovaespana.es/indicador/seguros-provisiones-no-vida/) | Banco de España, empresas de seguros (Boletín Estadístico, cuadros 10.1 a 10.3; datos de la DGSFP) | quarterly | 2016-Q2 | Spain |
| [Bonos y deuda en manos de las aseguradoras](https://comovaespana.es/indicador/seguros-cartera-deuda/) | Banco de España, empresas de seguros (Boletín Estadístico, cuadros 10.1 a 10.3; datos de la DGSFP) | quarterly | 2016-Q2 | Spain |
| [Deuda pública española en manos de las aseguradoras](https://comovaespana.es/indicador/seguros-deuda-publica-espanola/) | Banco de España, empresas de seguros (Boletín Estadístico, cuadros 10.1 a 10.3; datos de la DGSFP) | quarterly | 2016-Q2 | Spain |
| [Acciones en manos de las aseguradoras](https://comovaespana.es/indicador/seguros-cartera-acciones/) | Banco de España, empresas de seguros (Boletín Estadístico, cuadros 10.1 a 10.3; datos de la DGSFP) | quarterly | 2016-Q2 | Spain |
| [Fondos de inversión en manos de las aseguradoras](https://comovaespana.es/indicador/seguros-cartera-fondos/) | Banco de España, empresas de seguros (Boletín Estadístico, cuadros 10.1 a 10.3; datos de la DGSFP) | quarterly | 2016-Q2 | Spain |
| [Bonos y deuda de los fondos de pensiones](https://comovaespana.es/indicador/fondos-pensiones-deuda/) | Banco de España, fondos de pensiones (Boletín Estadístico, cuadro 10.5; datos de la DGSFP y del Gobierno Vasco) | quarterly | 2019-Q3 | Spain |
| [Acciones de los fondos de pensiones](https://comovaespana.es/indicador/fondos-pensiones-acciones/) | Banco de España, fondos de pensiones (Boletín Estadístico, cuadro 10.5; datos de la DGSFP y del Gobierno Vasco) | quarterly | 2019-Q3 | Spain |
| [Fondos de inversión de los fondos de pensiones](https://comovaespana.es/indicador/fondos-pensiones-fondos-inversion/) | Banco de España, fondos de pensiones (Boletín Estadístico, cuadro 10.5; datos de la DGSFP y del Gobierno Vasco) | quarterly | 2019-Q3 | Spain |
| [Depósitos y efectivo de los fondos de pensiones](https://comovaespana.es/indicador/fondos-pensiones-depositos/) | Banco de España, fondos de pensiones (Boletín Estadístico, cuadro 10.5; datos de la DGSFP y del Gobierno Vasco) | quarterly | 2019-Q3 | Spain |

</details>

<details><summary><b>Demography</b> (172)</summary>

| Indicator | Source | Frequency | Since | Also by |
|---|---|---|---|---|
| [Población residente](https://comovaespana.es/indicador/poblacion/) | INE, Estadística Continua de Población | quarterly | 1971-Q1 | region, province, municipality |
| [Esperanza de vida al nacer](https://comovaespana.es/indicador/esperanza-vida/) | Eurostat; el último año, INE | annual | 1975 | region, province, municipality, EU average, EU countries |
| [Hijos por mujer](https://comovaespana.es/indicador/fecundidad/) | Eurostat; el último año, INE | annual | 1971 | EU average, EU countries |
| [Residentes de nacionalidad marroquí](https://comovaespana.es/indicador/residentes-nacionalidad-marroqui/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad colombiana](https://comovaespana.es/indicador/residentes-nacionalidad-colombiana/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad rumana](https://comovaespana.es/indicador/residentes-nacionalidad-rumana/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad venezolana](https://comovaespana.es/indicador/residentes-nacionalidad-venezolana/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad italiana](https://comovaespana.es/indicador/residentes-nacionalidad-italiana/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad peruana](https://comovaespana.es/indicador/residentes-nacionalidad-peruana/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad británica](https://comovaespana.es/indicador/residentes-nacionalidad-britanica/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad china](https://comovaespana.es/indicador/residentes-nacionalidad-china/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad ucraniana](https://comovaespana.es/indicador/residentes-nacionalidad-ucraniana/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad hondureña](https://comovaespana.es/indicador/residentes-nacionalidad-hondurena/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad argentina](https://comovaespana.es/indicador/residentes-nacionalidad-argentina/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad alemana](https://comovaespana.es/indicador/residentes-nacionalidad-alemana/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad ecuatoriana](https://comovaespana.es/indicador/residentes-nacionalidad-ecuatoriana/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad francesa](https://comovaespana.es/indicador/residentes-nacionalidad-francesa/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad paraguaya](https://comovaespana.es/indicador/residentes-nacionalidad-paraguaya/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad pakistaní](https://comovaespana.es/indicador/residentes-nacionalidad-pakistani/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad portuguesa](https://comovaespana.es/indicador/residentes-nacionalidad-portuguesa/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad senegalesa](https://comovaespana.es/indicador/residentes-nacionalidad-senegalesa/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad rusa](https://comovaespana.es/indicador/residentes-nacionalidad-rusa/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad brasileña](https://comovaespana.es/indicador/residentes-nacionalidad-brasilena/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad argelina](https://comovaespana.es/indicador/residentes-nacionalidad-argelina/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad búlgara](https://comovaespana.es/indicador/residentes-nacionalidad-bulgara/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad cubana](https://comovaespana.es/indicador/residentes-nacionalidad-cubana/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes de nacionalidad india](https://comovaespana.es/indicador/residentes-nacionalidad-india/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Residentes extranjeros de otro país de la UE](https://comovaespana.es/indicador/residentes-nacionalidad-ue/) | INE, Estadística Continua de Población | quarterly | 2020-Q3 | region |
| [Residentes extranjeros de un país europeo de fuera de la UE](https://comovaespana.es/indicador/residentes-nacionalidad-resto-europa/) | INE, Estadística Continua de Población | quarterly | 2020-Q3 | region |
| [Residentes extranjeros de un país africano](https://comovaespana.es/indicador/residentes-nacionalidad-africa/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | region |
| [Residentes extranjeros de un país de Sudamérica](https://comovaespana.es/indicador/residentes-nacionalidad-sudamerica/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | region |
| [Residentes extranjeros de un país de Centroamérica o el Caribe](https://comovaespana.es/indicador/residentes-nacionalidad-centroamerica-caribe/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | region |
| [Residentes extranjeros de un país asiático](https://comovaespana.es/indicador/residentes-nacionalidad-asia/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | region |
| [Residentes extranjeros de Estados Unidos, Canadá o México](https://comovaespana.es/indicador/residentes-nacionalidad-norteamerica/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | region |
| [Nacimientos por 1.000 habitantes](https://comovaespana.es/indicador/natalidad/) | Eurostat; el último año, INE | annual | 1960 | region, province, EU average, EU countries |
| [Saldo migratorio](https://comovaespana.es/indicador/saldo-migratorio/) | Eurostat | annual | 1960 | EU average, EU countries |
| [Solicitudes de asilo](https://comovaespana.es/indicador/solicitudes-asilo/) | Eurostat, con datos del Ministerio del Interior | monthly | 2010-01 | Spain |
| [Primeros permisos de residencia](https://comovaespana.es/indicador/permisos-residencia-nuevos/) | Eurostat, con datos del Ministerio del Interior | annual | 2008 | EU average, EU countries |
| [Primeros permisos de residencia por trabajo](https://comovaespana.es/indicador/permisos-residencia-nuevos-trabajo/) | Eurostat, con datos del Ministerio del Interior | annual | 2008 | EU average, EU countries |
| [Primeros permisos de residencia por reagrupación familiar](https://comovaespana.es/indicador/permisos-residencia-nuevos-familia/) | Eurostat, con datos del Ministerio del Interior | annual | 2008 | EU average, EU countries |
| [Primeros permisos de residencia para estudiar](https://comovaespana.es/indicador/permisos-residencia-nuevos-estudios/) | Eurostat, con datos del Ministerio del Interior | annual | 2008 | EU average, EU countries |
| [Permisos de residencia en vigor](https://comovaespana.es/indicador/permisos-residencia-vigentes/) | Eurostat, con datos del Ministerio del Interior | annual | 2008 | EU average, EU countries |
| [Extranjeros con orden de salir de España](https://comovaespana.es/indicador/ordenes-salida-extranjeros/) | Eurostat, con datos del Ministerio del Interior | annual | 2008 | EU average, EU countries |
| [Extranjeros devueltos tras una orden de salida](https://comovaespana.es/indicador/retornos-extranjeros/) | Eurostat, con datos del Ministerio del Interior | annual | 2008 | EU average, EU countries |
| [Personas a las que se niega la entrada en la frontera](https://comovaespana.es/indicador/entradas-denegadas-frontera/) | Eurostat, con datos del Ministerio del Interior | annual | 2008 | EU average, EU countries |
| [Extranjeros encontrados en situación irregular](https://comovaespana.es/indicador/extranjeros-situacion-irregular/) | Eurostat, con datos del Ministerio del Interior | annual | 2008 | EU average, EU countries |
| [Personas con protección temporal](https://comovaespana.es/indicador/proteccion-temporal/) | Eurostat, con datos del Ministerio del Interior | monthly | 2022-03 | EU average, EU countries |
| [Llegadas irregulares](https://comovaespana.es/indicador/llegadas-irregulares/) | Ministerio del Interior (informe quincenal de inmigración irregular), vía ACNUR | monthly | 2017-01 | Spain |
| [Llegadas irregulares a Canarias](https://comovaespana.es/indicador/llegadas-irregulares-canarias/) | Ministerio del Interior (informe quincenal de inmigración irregular), vía ACNUR | monthly | 2017-01 | Spain |
| [Solicitudes de asilo por habitante](https://comovaespana.es/indicador/solicitudes-asilo-100mil/) | Eurostat, con datos del Ministerio del Interior | annual | 2010 | EU average |
| [Solicitudes de asilo aceptadas](https://comovaespana.es/indicador/asilo-reconocimiento-pct/) | Eurostat, con datos del Ministerio del Interior | quarterly | 2008-Q1 | EU average |
| [Llegadas del extranjero menos salidas](https://comovaespana.es/indicador/migracion-exterior/) | INE, Estadística de Migraciones y Cambios de Residencia | annual | 2021 | region, province, municipality |
| [Hogares](https://comovaespana.es/indicador/hogares/) | INE, Estadística Continua de Población | quarterly | 2021-Q1 | region, province |
| [Personas por hogar](https://comovaespana.es/indicador/tamano-hogar/) | INE, Estadística Continua de Población | quarterly | 2021-Q1 | region, province |
| [Hogares de una sola persona](https://comovaespana.es/indicador/hogares-unipersonales-pct/) | INE, Estadística Continua de Población | quarterly | 2021-Q1 | region, province |
| [Personas que viven solas](https://comovaespana.es/indicador/personas-viven-solas/) | INE, Estadística Continua de Población | quarterly | 2021-Q1 | region, province |
| [Familias numerosas](https://comovaespana.es/indicador/familias-numerosas/) | Ministerio de Derechos Sociales, Consumo y Agenda 2030, Estadística de familias numerosas | annual | 2011 | region, province |
| [Edad media de las madres al tener un hijo](https://comovaespana.es/indicador/edad-media-maternidad/) | INE, Indicadores Demográficos Básicos | annual | 1975 | region, province |
| [Bodas por 1.000 habitantes](https://comovaespana.es/indicador/nupcialidad/) | INE, Indicadores Demográficos Básicos (Estadística de Matrimonios) | annual | 1976 | region, province |
| [Edad media al casarse por primera vez](https://comovaespana.es/indicador/edad-primer-matrimonio/) | INE, Indicadores Demográficos Básicos (Estadística de Matrimonios) | annual | 1976 | region, province |
| [Divorcios por 1.000 habitantes](https://comovaespana.es/indicador/divorcios-tasa/) | INE, Indicadores Demográficos Básicos (Estadística de Nulidades, Separaciones y Divorcios) | annual | 2005 | region, province |
| [Españoles que viven en el extranjero](https://comovaespana.es/indicador/espanoles-extranjero/) | INE, Padrón de Españoles Residentes en el Extranjero | annual | 2009 | province, municipality |
| [Españoles nacidos en España que viven en el extranjero](https://comovaespana.es/indicador/espanoles-extranjero-nacidos-espana/) | INE, Padrón de Españoles Residentes en el Extranjero | annual | 2009 | Spain |
| [Españoles nacidos en el país donde viven fuera de España](https://comovaespana.es/indicador/espanoles-extranjero-nacidos-alli/) | INE, Padrón de Españoles Residentes en el Extranjero | annual | 2009 | Spain |
| [Españoles que viven en países europeos](https://comovaespana.es/indicador/espanoles-extranjero-europa/) | INE, Padrón de Españoles Residentes en el Extranjero | annual | 2009 | Spain |
| [Españoles que viven en países americanos](https://comovaespana.es/indicador/espanoles-extranjero-america/) | INE, Padrón de Españoles Residentes en el Extranjero | annual | 2009 | Spain |
| [Españoles que viven en países africanos](https://comovaespana.es/indicador/espanoles-extranjero-africa/) | INE, Padrón de Españoles Residentes en el Extranjero | annual | 2009 | Spain |
| [Españoles que viven en países asiáticos](https://comovaespana.es/indicador/espanoles-extranjero-asia/) | INE, Padrón de Españoles Residentes en el Extranjero | annual | 2009 | Spain |
| [Españoles que viven en Oceanía](https://comovaespana.es/indicador/espanoles-extranjero-oceania/) | INE, Padrón de Españoles Residentes en el Extranjero | annual | 2009 | Spain |
| [Nuevas inscripciones de españoles en el extranjero](https://comovaespana.es/indicador/inscripciones-espanoles-extranjero/) | INE, Padrón de Españoles Residentes en el Extranjero | annual | 2009 | Spain |
| [Nuevas inscripciones en el extranjero de españoles nacidos en España](https://comovaespana.es/indicador/inscripciones-espanoles-extranjero-nacidos-espana/) | INE, Padrón de Españoles Residentes en el Extranjero | annual | 2009 | Spain |
| [Esperanza de vida a los 65 años](https://comovaespana.es/indicador/esperanza-vida-65/) | INE, Indicadores Demográficos Básicos | annual | 1975 | region, province, municipality, EU average, EU countries |
| [Mortalidad infantil](https://comovaespana.es/indicador/mortalidad-infantil/) | INE, Indicadores Demográficos Básicos | annual | 1975 | region, province, EU average, EU countries |
| [Muertes por 1.000 habitantes](https://comovaespana.es/indicador/tasa-mortalidad/) | INE, Indicadores Demográficos Básicos | annual | 1975 | region, province, municipality, EU average, EU countries |
| [Saldo vegetativo](https://comovaespana.es/indicador/saldo-vegetativo/) | INE, Indicadores Demográficos Básicos | annual | 1975 | region, province, municipality, EU average, EU countries |
| [Tasa de dependencia](https://comovaespana.es/indicador/tasa-dependencia/) | INE, Indicadores Demográficos Básicos | annual | 1975 | region, province, municipality |
| [Nacidos de madre extranjera](https://comovaespana.es/indicador/nacidos-madre-extranjera-pct/) | INE, Indicadores Demográficos Básicos | annual | 2002 | region |
| [Personas que obtienen la nacionalidad española](https://comovaespana.es/indicador/nacionalidades-concedidas/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | region |
| [Saldo migratorio total de cada territorio](https://comovaespana.es/indicador/saldo-migratorio-total/) | INE, Estadística de Migraciones y Cambios de Residencia | annual | 2021 | region, province |
| [Saldo migratorio de los españoles](https://comovaespana.es/indicador/saldo-migratorio-espanoles/) | INE, Estadística de Migraciones y Cambios de Residencia | annual | 2021 | region, province |
| [Saldo migratorio de los extranjeros](https://comovaespana.es/indicador/saldo-migratorio-extranjeros/) | INE, Estadística de Migraciones y Cambios de Residencia | annual | 2021 | region, province |
| [Cambios de residencia entre comunidades](https://comovaespana.es/indicador/migraciones-interautonomicas/) | INE, Estadística de Migraciones y Cambios de Residencia | annual | 2021 | Spain |
| [Nacionalidades concedidas por residencia](https://comovaespana.es/indicador/nacionalidades-por-residencia/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | region |
| [Nacionalidades concedidas por otros motivos](https://comovaespana.es/indicador/nacionalidades-otros-motivos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | region |
| [Nacionalidad española concedida a sudamericanos](https://comovaespana.es/indicador/nacionalidades-sudamericanos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a centroamericanos y caribeños](https://comovaespana.es/indicador/nacionalidades-centroamericanos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a africanos](https://comovaespana.es/indicador/nacionalidades-africanos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a asiáticos](https://comovaespana.es/indicador/nacionalidades-asiaticos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a ciudadanos de otros países de la UE](https://comovaespana.es/indicador/nacionalidades-europeos-ue/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2020 | Spain |
| [Nacionalidad española concedida a marroquíes](https://comovaespana.es/indicador/nacionalidades-marroquies/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a colombianos](https://comovaespana.es/indicador/nacionalidades-colombianos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a venezolanos](https://comovaespana.es/indicador/nacionalidades-venezolanos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a hondureños](https://comovaespana.es/indicador/nacionalidades-hondurenos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a peruanos](https://comovaespana.es/indicador/nacionalidades-peruanos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a cubanos](https://comovaespana.es/indicador/nacionalidades-cubanos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a ecuatorianos](https://comovaespana.es/indicador/nacionalidades-ecuatorianos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a argentinos](https://comovaespana.es/indicador/nacionalidades-argentinos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a dominicanos](https://comovaespana.es/indicador/nacionalidades-dominicanos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a bolivianos](https://comovaespana.es/indicador/nacionalidades-bolivianos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a rumanos](https://comovaespana.es/indicador/nacionalidades-rumanos/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Nacionalidad española concedida a pakistaníes](https://comovaespana.es/indicador/nacionalidades-pakistanies/) | INE, Estadística de Adquisiciones de Nacionalidad Española de Residentes | annual | 2013 | Spain |
| [Españoles que se van a vivir al extranjero](https://comovaespana.es/indicador/emigrantes-espanoles/) | INE, Estadística de Migraciones y Cambios de Residencia | annual | 2021 | region |
| [Llegadas a España desde el extranjero](https://comovaespana.es/indicador/inmigraciones-exterior/) | INE, Estadística de Migraciones y Cambios de Residencia | annual | 2021 | region, province |
| [Población nacida en el extranjero](https://comovaespana.es/indicador/poblacion-nacida-extranjero/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | region, province, municipality |
| [Personas nacidas en el extranjero](https://comovaespana.es/indicador/nacidos-extranjero/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | Spain |
| [Defunciones](https://comovaespana.es/indicador/defunciones/) | INE, Estimación de defunciones | monthly | 2009-01 | region, province |
| [Personas de 65 años o más](https://comovaespana.es/indicador/poblacion-65-mas/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | region, province |
| [Personas con nacionalidad española](https://comovaespana.es/indicador/poblacion-nacionalidad-espanola/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | region, province |
| [Personas con nacionalidad extranjera](https://comovaespana.es/indicador/poblacion-nacionalidad-extranjera/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | region, province |
| [Población con nacionalidad extranjera](https://comovaespana.es/indicador/poblacion-extranjera-pct/) | INE, Estadística Continua de Población | quarterly | 2002-Q1 | region, province |
| [Muertes por cáncer](https://comovaespana.es/indicador/muertes-cancer/) | INE, Estadística de defunciones según la causa de muerte | annual | 1980 | region, province |
| [Muertes por enfermedades del corazón y la circulación](https://comovaespana.es/indicador/muertes-circulatorio/) | INE, Estadística de defunciones según la causa de muerte | annual | 1980 | region, province |
| [Muertes por enfermedades respiratorias](https://comovaespana.es/indicador/muertes-respiratorio/) | INE, Estadística de defunciones según la causa de muerte | annual | 1980 | region, province |
| [Muertes por enfermedades infecciosas](https://comovaespana.es/indicador/muertes-infecciosas/) | INE, Estadística de defunciones según la causa de muerte | annual | 1980 | region, province |
| [Muertes por diabetes y otras enfermedades endocrinas](https://comovaespana.es/indicador/muertes-endocrinas/) | INE, Estadística de defunciones según la causa de muerte | annual | 1980 | region, province |
| [Muertes por demencia y otros trastornos mentales](https://comovaespana.es/indicador/muertes-mentales/) | INE, Estadística de defunciones según la causa de muerte | annual | 1980 | region, province |
| [Muertes por alzhéimer y otras enfermedades del sistema nervioso](https://comovaespana.es/indicador/muertes-nervioso/) | INE, Estadística de defunciones según la causa de muerte | annual | 1980 | region, province |
| [Muertes por enfermedades del aparato digestivo](https://comovaespana.es/indicador/muertes-digestivo/) | INE, Estadística de defunciones según la causa de muerte | annual | 1980 | region, province |
| [Muertes por enfermedades del riñón y genitourinarias](https://comovaespana.es/indicador/muertes-genitourinario/) | INE, Estadística de defunciones según la causa de muerte | annual | 1980 | region, province |
| [Muertes por accidentes, violencia y otras causas externas](https://comovaespana.es/indicador/muertes-causas-externas/) | INE, Estadística de defunciones según la causa de muerte | annual | 1980 | region, province |
| [Muertes por suicidio](https://comovaespana.es/indicador/muertes-suicidio/) | INE, Estadística de defunciones según la causa de muerte | annual | 1999 | region, province |
| [Interrupciones voluntarias del embarazo](https://comovaespana.es/indicador/ive-tasa/) | Ministerio de Sanidad, estadística de interrupciones voluntarias del embarazo | annual | 2016 | region |
| [Exceso de mortalidad](https://comovaespana.es/indicador/exceso-mortalidad/) | Instituto de Salud Carlos III, sistema MoMo de vigilancia de la mortalidad diaria | monthly | 2015-01 | region, province |
| [Muertes atribuibles al calor](https://comovaespana.es/indicador/muertes-calor/) | Instituto de Salud Carlos III, sistema MoMo de vigilancia de la mortalidad diaria | annual | 2015 | region, province |
| [Muertes atribuibles al frío](https://comovaespana.es/indicador/muertes-frio/) | Instituto de Salud Carlos III, sistema MoMo de vigilancia de la mortalidad diaria | annual | 2015 | region, province |
| [Nacimientos](https://comovaespana.es/indicador/nacimientos/) | INE, Estimación mensual de nacimientos | monthly | 2013-01 | region, province |
| [Edad media de la población](https://comovaespana.es/indicador/edad-media/) | INE, Indicadores Demográficos Básicos y Censo de Población anual | annual | 1975 | region, province, municipality |
| [Índice de envejecimiento](https://comovaespana.es/indicador/indice-envejecimiento/) | INE, Indicadores Demográficos Básicos | annual | 1975 | region, province |
| [Población de 65 años o más](https://comovaespana.es/indicador/mayores-65-pct/) | INE, Indicadores Demográficos Básicos y Censo de Población anual | annual | 1975 | region, province, municipality |
| [Población menor de 16 años](https://comovaespana.es/indicador/menores-16-pct/) | INE, Censo de Población anual | annual | 2021 | province, municipality |
| [Esperanza de vida de los hombres](https://comovaespana.es/indicador/esperanza-vida-hombres/) | INE, Indicadores Demográficos Básicos | annual | 1975 | region, province, EU average, EU countries |
| [Esperanza de vida de las mujeres](https://comovaespana.es/indicador/esperanza-vida-mujeres/) | INE, Indicadores Demográficos Básicos | annual | 1975 | region, province, EU average, EU countries |
| [Nacidos de madre no casada](https://comovaespana.es/indicador/nacidos-madre-no-casada-pct/) | INE, Indicadores Demográficos Básicos | annual | 1975 | region, province |
| [Edad media de las madres al tener el primer hijo](https://comovaespana.es/indicador/edad-primer-hijo/) | INE, Indicadores Demográficos Básicos | annual | 1975 | region, province |
| [Matrimonios](https://comovaespana.es/indicador/matrimonios/) | INE, Movimiento Natural de la Población (Estadística de Matrimonios) | annual | 1992 | region |
| [Divorcios](https://comovaespana.es/indicador/divorcios/) | INE, Estadística de Nulidades, Separaciones y Divorcios | annual | 2005 | region |
| [Separaciones matrimoniales](https://comovaespana.es/indicador/separaciones/) | INE, Estadística de Nulidades, Separaciones y Divorcios | annual | 2005 | region |
| [Partos](https://comovaespana.es/indicador/partos/) | INE, Movimiento Natural de la Población (Estadística de Partos) | annual | 2009 | Spain |
| [Muertes fetales tardías](https://comovaespana.es/indicador/muertes-fetales-tardias/) | INE, Movimiento Natural de la Población (Estadística de Muertes Fetales Tardías) | annual | 2009 | Spain |
| [Nacimientos de madres menores de 20 años](https://comovaespana.es/indicador/nacimientos-madre-menor-20/) | INE, Movimiento Natural de la Población (Estadística de Nacimientos) | annual | 1975 | Spain |
| [Nacimientos de madres de 20 a 24 años de edad](https://comovaespana.es/indicador/nacimientos-madre-20-24/) | INE, Movimiento Natural de la Población (Estadística de Nacimientos) | annual | 1975 | region |
| [Nacimientos de madres de 25 a 29 años de edad](https://comovaespana.es/indicador/nacimientos-madre-25-29/) | INE, Movimiento Natural de la Población (Estadística de Nacimientos) | annual | 1975 | region |
| [Nacimientos de madres de 30 a 34 años de edad](https://comovaespana.es/indicador/nacimientos-madre-30-34/) | INE, Movimiento Natural de la Población (Estadística de Nacimientos) | annual | 1975 | region |
| [Nacimientos de madres de 35 a 39 años de edad](https://comovaespana.es/indicador/nacimientos-madre-35-39/) | INE, Movimiento Natural de la Población (Estadística de Nacimientos) | annual | 1975 | region |
| [Nacimientos de madres de 40 años o más](https://comovaespana.es/indicador/nacimientos-madre-40-mas/) | INE, Movimiento Natural de la Población (Estadística de Nacimientos) | annual | 1975 | Spain |
| [Nacimientos de primeros hijos](https://comovaespana.es/indicador/nacimientos-primer-hijo/) | INE, Movimiento Natural de la Población (Estadística de Nacimientos) | annual | 2009 | Spain |
| [Nacimientos de segundos hijos](https://comovaespana.es/indicador/nacimientos-segundo-hijo/) | INE, Movimiento Natural de la Población (Estadística de Nacimientos) | annual | 2009 | Spain |
| [Nacimientos de terceros hijos](https://comovaespana.es/indicador/nacimientos-tercer-hijo/) | INE, Movimiento Natural de la Población (Estadística de Nacimientos) | annual | 2009 | Spain |
| [Nacimientos de cuartos hijos o más](https://comovaespana.es/indicador/nacimientos-cuarto-hijo-o-mas/) | INE, Movimiento Natural de la Población (Estadística de Nacimientos) | annual | 2009 | Spain |
| [Partos por cesárea](https://comovaespana.es/indicador/partos-cesarea/) | INE, Movimiento Natural de la Población (Estadística de Partos) | annual | 2009 | Spain |
| [Partos por cesárea sobre el total](https://comovaespana.es/indicador/partos-cesarea-pct/) | INE, Movimiento Natural de la Población (Estadística de Partos) | annual | 2009 | Spain |
| [Partos prematuros](https://comovaespana.es/indicador/partos-prematuros/) | INE, Movimiento Natural de la Población (Estadística de Partos) | annual | 2009 | Spain |
| [Partos prematuros sobre el total](https://comovaespana.es/indicador/partos-prematuros-pct/) | INE, Movimiento Natural de la Población (Estadística de Partos) | annual | 2009 | Spain |
| [Partos de gemelos o más](https://comovaespana.es/indicador/partos-multiples/) | INE, Movimiento Natural de la Población (Estadística de Partos) | annual | 2009 | Spain |
| [Partos de gemelos o más sobre el total](https://comovaespana.es/indicador/partos-multiples-pct/) | INE, Movimiento Natural de la Población (Estadística de Partos) | annual | 2009 | Spain |
| [Nacidos con bajo peso](https://comovaespana.es/indicador/nacidos-bajo-peso/) | INE, Movimiento Natural de la Población (Estadística de Nacimientos) | annual | 2009 | Spain |
| [Nacidos con bajo peso sobre el total](https://comovaespana.es/indicador/nacidos-bajo-peso-pct/) | INE, Movimiento Natural de la Población (Estadística de Nacimientos) | annual | 2009 | Spain |
| [Defunciones de hombres](https://comovaespana.es/indicador/defunciones-hombres/) | INE, Movimiento Natural de la Población (Estadística de Defunciones) | annual | 1975 | region |
| [Defunciones de mujeres](https://comovaespana.es/indicador/defunciones-mujeres/) | INE, Movimiento Natural de la Población (Estadística de Defunciones) | annual | 1975 | region |
| [Defunciones de extranjeros](https://comovaespana.es/indicador/defunciones-extranjeros/) | INE, Movimiento Natural de la Población (Estadística de Defunciones) | annual | 2009 | Spain |
| [Defunciones de personas de menos de 15 años](https://comovaespana.es/indicador/defunciones-menores-15/) | INE, Movimiento Natural de la Población (Estadística de Defunciones) | annual | 1975 | Spain |
| [Defunciones de personas de 15 a 44 años de edad](https://comovaespana.es/indicador/defunciones-15-44/) | INE, Movimiento Natural de la Población (Estadística de Defunciones) | annual | 1975 | Spain |
| [Defunciones de personas de 45 a 64 años de edad](https://comovaespana.es/indicador/defunciones-45-64/) | INE, Movimiento Natural de la Población (Estadística de Defunciones) | annual | 1975 | Spain |
| [Defunciones de personas de 65 a 79 años de edad](https://comovaespana.es/indicador/defunciones-65-79/) | INE, Movimiento Natural de la Población (Estadística de Defunciones) | annual | 1975 | Spain |
| [Defunciones de personas de 80 años o más](https://comovaespana.es/indicador/defunciones-80-mas/) | INE, Movimiento Natural de la Población (Estadística de Defunciones) | annual | 1975 | Spain |
| [Defunciones de personas de 100 años o más](https://comovaespana.es/indicador/defunciones-centenarios/) | INE, Movimiento Natural de la Población (Estadística de Defunciones) | annual | 1975 | region |
| [Bodas civiles](https://comovaespana.es/indicador/matrimonios-civiles/) | INE, Movimiento Natural de la Población (Estadística de Matrimonios) | annual | 2010 | Spain |
| [Bodas religiosas](https://comovaespana.es/indicador/matrimonios-religiosos/) | INE, Movimiento Natural de la Población (Estadística de Matrimonios) | annual | 2010 | Spain |
| [Bodas con algún cónyuge extranjero](https://comovaespana.es/indicador/matrimonios-extranjero/) | INE, Movimiento Natural de la Población (Estadística de Matrimonios) | annual | 2010 | region |
| [Divorcios de mutuo acuerdo](https://comovaespana.es/indicador/divorcios-mutuo-acuerdo/) | INE, Estadística de Nulidades, Separaciones y Divorcios | annual | 2013 | Spain |
| [Divorcios contenciosos](https://comovaespana.es/indicador/divorcios-contenciosos/) | INE, Estadística de Nulidades, Separaciones y Divorcios | annual | 2013 | Spain |
| [Divorcios entre personas del mismo sexo](https://comovaespana.es/indicador/divorcios-mismo-sexo/) | INE, Estadística de Nulidades, Separaciones y Divorcios | annual | 2013 | Spain |

</details>

<details><summary><b>Inequality and well-being</b> (89)</summary>

| Indicator | Source | Frequency | Since | Also by |
|---|---|---|---|---|
| [Base media de cotización de las mujeres](https://comovaespana.es/indicador/base-cotizacion-media-mujeres/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Base media de cotización de los hombres](https://comovaespana.es/indicador/base-cotizacion-media-hombres/) | Seguridad Social, bases de cotización y cotizantes del Régimen General (banco de datos) | monthly | 2018-01 | Spain |
| [Riesgo de pobreza o exclusión (AROPE)](https://comovaespana.es/indicador/riesgo-pobreza/) | Eurostat; el último año, INE | annual | 2015 | region, EU average, EU countries |
| [Desigualdad de ingresos (Gini)](https://comovaespana.es/indicador/gini/) | Eurostat; el último año, INE | annual | 2004 | region, EU average, EU countries |
| [Riesgo de pobreza o exclusión en menores de 18 años](https://comovaespana.es/indicador/pobreza-infantil/) | Eurostat | annual | 2015 | EU average, EU countries |
| [Riesgo de pobreza o exclusión en mayores de 65 años](https://comovaespana.es/indicador/pobreza-mayores/) | Eurostat; el último año, INE | annual | 2015 | EU average, EU countries |
| [Renta del 20 % más rico frente al 20 % más pobre](https://comovaespana.es/indicador/renta-s80-s20/) | Eurostat; el último año, INE | annual | 2004 | region, EU average, EU countries |
| [Mujeres en el Congreso y el Senado](https://comovaespana.es/indicador/mujeres-parlamento-pct/) | Eurostat | annual | 2003 | EU average, EU countries |
| [Mujeres en el Gobierno](https://comovaespana.es/indicador/mujeres-gobierno-pct/) | Eurostat | annual | 2003 | EU average, EU countries |
| [Mujeres en los consejos de las grandes empresas](https://comovaespana.es/indicador/mujeres-consejos-empresas-pct/) | Eurostat | annual | 2012 | EU average, EU countries |
| [Carencia material y social](https://comovaespana.es/indicador/carencia-material-social/) | INE, Encuesta de Condiciones de Vida | annual | 2014 | region |
| [No pueden cambiar la ropa estropeada por otra nueva](https://comovaespana.es/indicador/ropa-nueva-no-puede/) | INE, Encuesta de Condiciones de Vida | annual | 2013 | region |
| [No pueden tener dos pares de zapatos en buen estado](https://comovaespana.es/indicador/zapatos-no-puede/) | INE, Encuesta de Condiciones de Vida | annual | 2013 | region |
| [No pueden quedar con amigos o familia para comer o tomar algo una vez al mes](https://comovaespana.es/indicador/salir-amigos-no-puede/) | INE, Encuesta de Condiciones de Vida | annual | 2013 | region |
| [No pueden hacer con regularidad actividades de ocio](https://comovaespana.es/indicador/ocio-no-puede/) | INE, Encuesta de Condiciones de Vida | annual | 2013 | region |
| [No pueden gastar cada semana un poco de dinero en sí mismos](https://comovaespana.es/indicador/gasto-propio-no-puede/) | INE, Encuesta de Condiciones de Vida | annual | 2013 | region |
| [No pueden pagar una conexión a internet](https://comovaespana.es/indicador/internet-no-puede/) | INE, Encuesta de Condiciones de Vida | annual | 2013 | region |
| [Efectivo y depósitos de los hogares](https://comovaespana.es/indicador/ahorro-hogares-depositos/) | Banco de España, Cuentas financieras de la economía española (SEC 2010), hogares e ISFLSH (Boletín Estadístico, cuadro 16.7 y 16.8) | quarterly | 1994-Q4 | Spain |
| [Fondos de inversión de los hogares](https://comovaespana.es/indicador/ahorro-hogares-fondos/) | Banco de España, Cuentas financieras de la economía española (SEC 2010), hogares e ISFLSH (Boletín Estadístico, cuadro 16.7 y 16.8) | quarterly | 1994-Q4 | Spain |
| [Acciones y participaciones de los hogares](https://comovaespana.es/indicador/ahorro-hogares-acciones/) | Banco de España, Cuentas financieras de la economía española (SEC 2010), hogares e ISFLSH (Boletín Estadístico, cuadro 16.7 y 16.8) | quarterly | 1994-Q4 | Spain |
| [Planes de pensiones de los hogares](https://comovaespana.es/indicador/ahorro-hogares-pensiones/) | Banco de España, Cuentas financieras de la economía española (SEC 2010), hogares e ISFLSH (Boletín Estadístico, cuadro 16.7 y 16.8) | quarterly | 1994-Q4 | Spain |
| [Seguros de vida y de ahorro de los hogares](https://comovaespana.es/indicador/ahorro-hogares-seguros/) | Banco de España, Cuentas financieras de la economía española (SEC 2010), hogares e ISFLSH (Boletín Estadístico, cuadro 16.7 y 16.8) | quarterly | 1995-Q1 | Spain |
| [Ahorros e inversiones de los hogares sobre su renta](https://comovaespana.es/indicador/ahorro-hogares-renta-pct/) | Banco de España, Cuentas financieras de la economía española (SEC 2010), hogares e ISFLSH (Boletín Estadístico, cuadro 16.7 y 16.8) | quarterly | 1999-Q4 | Spain |
| [Deuda de los hogares sobre su renta, cada trimestre](https://comovaespana.es/indicador/deuda-hogares-renta-trimestral/) | Banco de España, Cuentas financieras de la economía española (SEC 2010), hogares e ISFLSH (Boletín Estadístico, cuadro 16.7 y 16.8) | quarterly | 1999-Q4 | Spain |
| [Brecha de la pobreza (lo lejos que quedan los pobres del umbral)](https://comovaespana.es/indicador/brecha-pobreza/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Parte de la renta que llega al 40 % con menos ingresos](https://comovaespana.es/indicador/renta-40-mas-pobre-pct/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Brecha salarial entre hombres y mujeres](https://comovaespana.es/indicador/brecha-salarial/) | Eurostat | annual | 2002 | EU average, EU countries |
| [No pueden irse una semana de vacaciones](https://comovaespana.es/indicador/vacaciones-no-puede/) | INE, Encuesta de Condiciones de Vida | annual | 2004 | region, EU average, EU countries |
| [No pueden afrontar un gasto imprevisto](https://comovaespana.es/indicador/gastos-imprevistos-no-puede/) | INE, Encuesta de Condiciones de Vida | annual | 2004 | region, EU average, EU countries |
| [No pueden mantener la casa a una temperatura adecuada](https://comovaespana.es/indicador/temperatura-vivienda-no-puede/) | INE, Encuesta de Condiciones de Vida | annual | 2004 | region, EU average, EU countries |
| [No pueden comer carne o pescado cada dos días](https://comovaespana.es/indicador/comida-proteinas-no-puede/) | INE, Encuesta de Condiciones de Vida | annual | 2004 | region, EU average, EU countries |
| [Hogares con mucha dificultad para llegar a fin de mes](https://comovaespana.es/indicador/llegar-fin-de-mes/) | Eurostat; el último año, INE | annual | 2004 | EU average, EU countries |
| [Riesgo de pobreza monetaria de los hombres](https://comovaespana.es/indicador/riesgo-pobreza-hombres/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de las mujeres](https://comovaespana.es/indicador/riesgo-pobreza-mujeres/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de los menores de 16 años](https://comovaespana.es/indicador/riesgo-pobreza-menores-16/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de 16 a 29 años](https://comovaespana.es/indicador/riesgo-pobreza-16-29/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de 30 a 44 años](https://comovaespana.es/indicador/riesgo-pobreza-30-44/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de 45 a 64 años](https://comovaespana.es/indicador/riesgo-pobreza-45-64/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de quienes tienen como mucho estudios primarios](https://comovaespana.es/indicador/riesgo-pobreza-estudios-primaria/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de quienes tienen la ESO o equivalente](https://comovaespana.es/indicador/riesgo-pobreza-estudios-secundaria-1/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de quienes tienen bachillerato o FP de grado medio](https://comovaespana.es/indicador/riesgo-pobreza-estudios-secundaria-2/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de quienes tienen estudios superiores](https://comovaespana.es/indicador/riesgo-pobreza-estudios-superior/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de los parados](https://comovaespana.es/indicador/riesgo-pobreza-parados/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de los jubilados](https://comovaespana.es/indicador/riesgo-pobreza-jubilados/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de los inactivos que no son jubilados](https://comovaespana.es/indicador/riesgo-pobreza-otros-inactivos/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de los españoles](https://comovaespana.es/indicador/riesgo-pobreza-espanoles/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de los extranjeros de la UE](https://comovaespana.es/indicador/riesgo-pobreza-extranjeros-ue/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de los extranjeros de fuera de la UE](https://comovaespana.es/indicador/riesgo-pobreza-extranjeros-no-ue/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de quienes viven solos](https://comovaespana.es/indicador/riesgo-pobreza-hogar-unipersonal/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de las parejas sin hijos a cargo](https://comovaespana.es/indicador/riesgo-pobreza-hogar-pareja-sin-ninos/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de otros hogares sin niños](https://comovaespana.es/indicador/riesgo-pobreza-hogar-otros-sin-ninos/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de los hogares monoparentales](https://comovaespana.es/indicador/riesgo-pobreza-hogar-monoparental/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de las parejas con hijos](https://comovaespana.es/indicador/riesgo-pobreza-hogar-pareja-con-ninos/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza monetaria de otros hogares con niños](https://comovaespana.es/indicador/riesgo-pobreza-hogar-otros-con-ninos/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | Spain |
| [Riesgo de pobreza o exclusión (AROPE) de los hombres](https://comovaespana.es/indicador/arope-hombres/) | INE, Encuesta de Condiciones de Vida | annual | 2014 | Spain |
| [Riesgo de pobreza o exclusión (AROPE) de las mujeres](https://comovaespana.es/indicador/arope-mujeres/) | INE, Encuesta de Condiciones de Vida | annual | 2014 | Spain |
| [Riesgo de pobreza o exclusión (AROPE) de los menores de 16 años](https://comovaespana.es/indicador/arope-menores-16/) | INE, Encuesta de Condiciones de Vida | annual | 2014 | Spain |
| [Riesgo de pobreza o exclusión (AROPE) de 16 a 29 años](https://comovaespana.es/indicador/arope-16-29/) | INE, Encuesta de Condiciones de Vida | annual | 2014 | Spain |
| [Riesgo de pobreza o exclusión (AROPE) de 30 a 44 años](https://comovaespana.es/indicador/arope-30-44/) | INE, Encuesta de Condiciones de Vida | annual | 2014 | Spain |
| [Riesgo de pobreza o exclusión (AROPE) de 45 a 64 años](https://comovaespana.es/indicador/arope-45-64/) | INE, Encuesta de Condiciones de Vida | annual | 2014 | Spain |
| [Riesgo de pobreza o exclusión (AROPE) de 18 a 64 años](https://comovaespana.es/indicador/arope-18-64/) | INE, Encuesta de Condiciones de Vida | annual | 2014 | Spain |
| [Riesgo de pobreza con el umbral de 2008](https://comovaespana.es/indicador/riesgo-pobreza-umbral-2008/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | region |
| [No pueden permitirse tener coche](https://comovaespana.es/indicador/coche-no-puede/) | INE, Encuesta de Condiciones de Vida | annual | 2004 | region |
| [No pueden permitirse tener ordenador](https://comovaespana.es/indicador/ordenador-no-puede/) | INE, Encuesta de Condiciones de Vida | annual | 2004 | region |
| [No pueden cambiar los muebles viejos](https://comovaespana.es/indicador/muebles-no-puede/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | region |
| [Se retrasan en los pagos de la casa](https://comovaespana.es/indicador/retrasos-pagos-vivienda/) | INE, Encuesta de Condiciones de Vida | annual | 2004 | region |
| [Ingresos netos medios por persona](https://comovaespana.es/indicador/ingresos-ecv-persona/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | region |
| [Ingresos netos medios por unidad de consumo](https://comovaespana.es/indicador/ingresos-ecv-unidad-consumo/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | region |
| [Ingresos netos medios por hogar](https://comovaespana.es/indicador/ingresos-ecv-hogar/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | region |
| [Personas satisfechas con su vida](https://comovaespana.es/indicador/satisfaccion-vida/) | INE, Indicadores de Calidad de Vida (Encuesta de Condiciones de Vida) | annual | 2013 | region |
| [Personas que confían en los demás](https://comovaespana.es/indicador/confianza-en-los-demas/) | INE, Indicadores de Calidad de Vida (Encuesta de Condiciones de Vida) | annual | 2013 | region |
| [Personas sin hogar alojadas en centros](https://comovaespana.es/indicador/personas-sin-hogar-alojadas/) | INE, Encuesta de Centros y Servicios de Atención a las Personas Sin Hogar y en Exclusión Residencial | annual | 2016 | Spain |
| [Hogares con ingreso mínimo vital](https://comovaespana.es/indicador/imv-hogares/) | Seguridad Social, estadísticas del ingreso mínimo vital (dossier mensual por comunidad autónoma y provincia) | monthly | 2024-01 | region, province |
| [Personas que viven del ingreso mínimo vital](https://comovaespana.es/indicador/imv-beneficiarios/) | Seguridad Social, estadísticas del ingreso mínimo vital (dossier mensual por comunidad autónoma y provincia) | monthly | 2024-01 | region, province |
| [Ingreso mínimo vital medio por hogar](https://comovaespana.es/indicador/imv-cuantia-hogar/) | Seguridad Social, estadísticas del ingreso mínimo vital (dossier mensual por comunidad autónoma y provincia) | monthly | 2024-01 | region, province |
| [Riqueza en manos del 10 % más rico](https://comovaespana.es/indicador/riqueza-10-mas-rico/) | Banco Central Europeo, Cuentas distributivas de la riqueza de los hogares (estadística experimental) | quarterly | 2011-Q4 | Spain |
| [Riqueza en manos de la mitad más pobre](https://comovaespana.es/indicador/riqueza-50-mas-pobre/) | Banco Central Europeo, Cuentas distributivas de la riqueza de los hogares (estadística experimental) | quarterly | 2011-Q4 | Spain |
| [Desigualdad de la riqueza (Gini)](https://comovaespana.es/indicador/gini-riqueza/) | Banco Central Europeo, Cuentas distributivas de la riqueza de los hogares (estadística experimental) | quarterly | 2011-Q4 | Spain |
| [Riqueza mediana por hogar](https://comovaespana.es/indicador/riqueza-mediana-hogar/) | Banco Central Europeo, Cuentas distributivas de la riqueza de los hogares (estadística experimental) | quarterly | 2011-Q4 | Spain |
| [Ahorros e inversiones de los hogares (activos financieros)](https://comovaespana.es/indicador/riqueza-financiera-hogares/) | Banco de España, Cuentas financieras de la economía española (SEC 2010), saldos de los hogares e ISFLSH (Boletín Estadístico, cuadro 3.9) | quarterly | 1994-Q4 | Spain |
| [Riqueza financiera neta de los hogares](https://comovaespana.es/indicador/riqueza-financiera-neta-hogares/) | Banco de España, Cuentas financieras de la economía española (SEC 2010), saldos de los hogares e ISFLSH (Boletín Estadístico, cuadro 3.9) | quarterly | 1994-Q4 | Spain |
| [Riesgo de pobreza monetaria](https://comovaespana.es/indicador/riesgo-pobreza-monetaria/) | INE, Encuesta de Condiciones de Vida | annual | 2008 | region, EU average, EU countries |
| [Carencia material y social severa](https://comovaespana.es/indicador/carencia-material-severa/) | INE, Encuesta de Condiciones de Vida | annual | 2014 | region, EU average, EU countries |
| [Personas en hogares con muy poco empleo](https://comovaespana.es/indicador/baja-intensidad-trabajo/) | INE, Encuesta de Condiciones de Vida | annual | 2014 | region, EU average, EU countries |
| [Trabajadores en riesgo de pobreza](https://comovaespana.es/indicador/trabajadores-pobres/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Brecha de empleo entre hombres y mujeres](https://comovaespana.es/indicador/brecha-empleo-genero/) | Eurostat | annual | 2009 | EU average, EU countries |
| [Personas con discapacidad en riesgo de pobreza o exclusión](https://comovaespana.es/indicador/pobreza-exclusion-discapacidad/) | Eurostat | annual | 2015 | EU average, EU countries |
| [Riqueza neta de los hogares](https://comovaespana.es/indicador/riqueza-neta-hogares/) | Banco de España, Boletín Estadístico (cuadro 16.6) | quarterly | 1995-Q1 | Spain |
| [Valor de las viviendas de los hogares](https://comovaespana.es/indicador/riqueza-inmobiliaria-hogares/) | Banco de España, Boletín Estadístico (cuadro 16.6) | quarterly | 1980-Q1 | Spain |

</details>

<details><summary><b>Public services</b> (300)</summary>

| Indicator | Source | Frequency | Since | Also by |
|---|---|---|---|---|
| [Cuidadores familiares de dependientes que cotizan a la Seguridad Social](https://comovaespana.es/indicador/cuidadores-no-profesionales/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2017-01 | region |
| [Mujeres entre los cuidadores familiares que cotizan](https://comovaespana.es/indicador/cuidadoras-no-profesionales-mujeres-pct/) | Seguridad Social, estadística de afiliación (banco de datos, afiliados medios) | monthly | 2017-01 | Spain |
| [Población cubierta por los servicios sociales municipales](https://comovaespana.es/indicador/servicios-sociales-cobertura-poblacion/) | Ministerio de Derechos Sociales, Consumo y Agenda 2030, Plan Concertado de Prestaciones Básicas de Servicios Sociales | annual | 1988 | Spain |
| [Gasto en servicios sociales de atención primaria](https://comovaespana.es/indicador/servicios-sociales-gasto/) | Ministerio de Derechos Sociales, Consumo y Agenda 2030, Plan Concertado de Prestaciones Básicas de Servicios Sociales | annual | 1988 | Spain |
| [Parte del gasto de servicios sociales que va a prestaciones](https://comovaespana.es/indicador/servicios-sociales-gasto-prestaciones-pct/) | Ministerio de Derechos Sociales, Consumo y Agenda 2030, Plan Concertado de Prestaciones Básicas de Servicios Sociales | annual | 1988 | Spain |
| [Trabajadores de los servicios sociales municipales](https://comovaespana.es/indicador/servicios-sociales-personal/) | Ministerio de Derechos Sociales, Consumo y Agenda 2030, Plan Concertado de Prestaciones Básicas de Servicios Sociales | annual | 1988 | Spain |
| [Centros de servicios sociales municipales](https://comovaespana.es/indicador/servicios-sociales-centros/) | Ministerio de Derechos Sociales, Consumo y Agenda 2030, Plan Concertado de Prestaciones Básicas de Servicios Sociales | annual | 1988 | Spain |
| [Gasto público en sanidad](https://comovaespana.es/indicador/gasto-sanidad-pib/) | Eurostat; para los años que adelanta la IGAE, gasto por funciones de la IGAE y PIB del INE | annual | 1995 | EU average, EU countries |
| [Gasto público en educación](https://comovaespana.es/indicador/gasto-educacion-pib/) | Eurostat; para los años que adelanta la IGAE, gasto por funciones de la IGAE y PIB del INE | annual | 1995 | EU average, EU countries |
| [Abandono escolar temprano](https://comovaespana.es/indicador/abandono-escolar/) | Eurostat; el último año, Ministerio de Educación (EPA del INE) | annual | 1992 | region, EU average, EU countries |
| [Personas con estudios superiores](https://comovaespana.es/indicador/poblacion-estudios-superiores/) | INE, Encuesta de Población Activa (media anual) | annual | 2014 | region |
| [Jóvenes de 25 a 34 años con estudios superiores](https://comovaespana.es/indicador/estudios-superiores-25-34/) | Eurostat; el último año, Ministerio de Educación (EPA del INE) | annual | 1992 | region, EU average, EU countries |
| [Gasto público en educación por habitante](https://comovaespana.es/indicador/gasto-educacion-habitante/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase) | annual | 2017 | region |
| [Niños de 0 a 2 años escolarizados](https://comovaespana.es/indicador/escolarizacion-0-2/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase) | annual | 1991 | region |
| [Alumnos de infantil a FP](https://comovaespana.es/indicador/alumnos-no-universitarios/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase) | annual | 1990 | region |
| [Profesores de infantil a FP](https://comovaespana.es/indicador/profesores-no-universitarios/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase), Estadística del profesorado y otro personal | annual | 1990 | region |
| [Profesoras (mujeres en el profesorado de infantil a FP)](https://comovaespana.es/indicador/profesoras-pct/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase), Estadística del profesorado y otro personal | annual | 1990 | region |
| [Alumnos en centros públicos](https://comovaespana.es/indicador/alumnos-centros-publicos-pct/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase) | annual | 1990 | region |
| [Colegios e institutos](https://comovaespana.es/indicador/centros-educativos/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase) | annual | 2005 | region |
| [Colegios e institutos públicos](https://comovaespana.es/indicador/centros-educativos-publicos/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase) | annual | 2005 | region |
| [Alumnos de formación profesional](https://comovaespana.es/indicador/alumnos-fp/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase) | annual | 2014 | region |
| [Alumnos de 15 años en el curso que les toca](https://comovaespana.es/indicador/idoneidad-15/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase) | annual | 1992 | region |
| [Jóvenes que acaban la ESO](https://comovaespana.es/indicador/graduacion-eso/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase), resultados académicos | annual | 2018 | region, province |
| [Jóvenes que acaban el Bachillerato](https://comovaespana.es/indicador/graduacion-bachillerato/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase), resultados académicos | annual | 2018 | region, province |
| [Jóvenes que acaban una FP de grado medio](https://comovaespana.es/indicador/graduacion-fp-medio/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase), resultados académicos | annual | 2018 | region, province |
| [Jóvenes que acaban una FP de grado superior](https://comovaespana.es/indicador/graduacion-fp-superior/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase), resultados académicos | annual | 2018 | region, province |
| [Estudiantes universitarios](https://comovaespana.es/indicador/universitarios-matriculados/) | Ministerio de Ciencia, Innovación y Universidades, estadística de estudiantes universitarios (SIIU) | annual | 2015 | region |
| [Precio del crédito universitario](https://comovaespana.es/indicador/universidad-precio-credito/) | Ministerio de Ciencia, Innovación y Universidades, precios públicos universitarios (UNIVbase) | annual | 2014 | region |
| [Graduados universitarios afiliados a la Seguridad Social cuatro años después](https://comovaespana.es/indicador/egresados-afiliados/) | Ministerio de Ciencia, Innovación y Universidades, inserción laboral de los egresados universitarios (UNIVbase) | annual | 2009 | region |
| [Gasto público en becas y ayudas al estudio](https://comovaespana.es/indicador/becas-gasto/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase), estadística del gasto público en educación | annual | 1992 | Spain |
| [Alumnos por profesor](https://comovaespana.es/indicador/alumnos-por-profesor/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase) | annual | 1990 | region |
| [Alumnos por profesor en la enseñanza pública](https://comovaespana.es/indicador/alumnos-por-profesor-publica/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase) | annual | 1990 | region |
| [Alumnos por profesor en la enseñanza privada](https://comovaespana.es/indicador/alumnos-por-profesor-privada/) | Ministerio de Educación, Formación Profesional y Deportes (EDUCAbase) | annual | 1990 | region |
| [Personas que ven independiente a la justicia](https://comovaespana.es/indicador/independencia-justicia-buena-pct/) | Eurostat | annual | 2016 | EU average, EU countries |
| [Personas que no ven independiente a la justicia](https://comovaespana.es/indicador/independencia-justicia-mala-pct/) | Eurostat | annual | 2016 | EU average, EU countries |
| [Víctimas de trata de personas](https://comovaespana.es/indicador/victimas-trata/) | Eurostat | annual | 2009 | EU countries |
| [Víctimas de trata por 100.000 habitantes](https://comovaespana.es/indicador/victimas-trata-100mil/) | Eurostat | annual | 2009 | EU countries |
| [Hospitalizaciones por enfermedades infecciosas](https://comovaespana.es/indicador/altas-infecciosas-100mil/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2016 | region |
| [Hospitalizaciones por tumores](https://comovaespana.es/indicador/altas-tumores-100mil/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2016 | region |
| [Hospitalizaciones por diabetes y otras enfermedades endocrinas](https://comovaespana.es/indicador/altas-endocrinas-100mil/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2016 | region |
| [Hospitalizaciones por trastornos mentales](https://comovaespana.es/indicador/altas-mentales-100mil/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2016 | region |
| [Hospitalizaciones por enfermedades del sistema nervioso](https://comovaespana.es/indicador/altas-nervioso-100mil/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2016 | region |
| [Hospitalizaciones por enfermedades del corazón y la circulación](https://comovaespana.es/indicador/altas-circulatorio-100mil/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2016 | region |
| [Hospitalizaciones por enfermedades respiratorias](https://comovaespana.es/indicador/altas-respiratorio-100mil/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2016 | region |
| [Hospitalizaciones por enfermedades del aparato digestivo](https://comovaespana.es/indicador/altas-digestivo-100mil/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2016 | region |
| [Hospitalizaciones por enfermedades de huesos, músculos y articulaciones](https://comovaespana.es/indicador/altas-osteomuscular-100mil/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2016 | region |
| [Hospitalizaciones por enfermedades del riñón y el aparato genitourinario](https://comovaespana.es/indicador/altas-genitourinario-100mil/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2016 | region |
| [Hospitalizaciones por embarazo y parto](https://comovaespana.es/indicador/altas-embarazo-parto-100mil/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2016 | region |
| [Hospitalizaciones por lesiones e intoxicaciones](https://comovaespana.es/indicador/altas-lesiones-100mil/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2016 | region |
| [Jueces y magistrados por 100.000 habitantes](https://comovaespana.es/indicador/jueces-100mil/) | Eurostat | annual | 2008 | EU countries |
| [Policías por 100.000 habitantes](https://comovaespana.es/indicador/policias-100mil/) | Eurostat | annual | 2008 | EU countries |
| [Trabajadores de prisiones por 100.000 habitantes](https://comovaespana.es/indicador/personal-prisiones-100mil/) | Eurostat | annual | 2008 | EU countries |
| [Presos extranjeros](https://comovaespana.es/indicador/presos-extranjeros/) | Eurostat | annual | 2008 | EU countries |
| [Presos preventivos (sin juicio)](https://comovaespana.es/indicador/presos-preventivos-pct/) | Eurostat | annual | 2008 | EU countries |
| [Presos por homicidio o asesinato](https://comovaespana.es/indicador/presos-homicidio/) | Eurostat | annual | 2008 | EU countries |
| [Presos por violación](https://comovaespana.es/indicador/presos-violacion/) | Eurostat | annual | 2008 | EU countries |
| [Presos por otras agresiones sexuales](https://comovaespana.es/indicador/presos-agresion-sexual/) | Eurostat | annual | 2008 | EU countries |
| [Idiomas extranjeros por alumno en primaria](https://comovaespana.es/indicador/idiomas-alumno-primaria/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Idiomas extranjeros por alumno en la ESO](https://comovaespana.es/indicador/idiomas-alumno-eso/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Idiomas extranjeros por alumno en bachillerato](https://comovaespana.es/indicador/idiomas-alumno-bachillerato/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Idiomas extranjeros por alumno en FP de grado medio](https://comovaespana.es/indicador/idiomas-alumno-fp/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Titulados universitarios y de FP superior en ciencias, tecnología e ingeniería](https://comovaespana.es/indicador/titulados-stem-1000/) | Eurostat | annual | 2012 | EU average, EU countries |
| [Tituladas en ciencias, tecnología e ingeniería](https://comovaespana.es/indicador/titulados-stem-1000-mujeres/) | Eurostat | annual | 2012 | EU average, EU countries |
| [Titulados (hombres) en ciencias, tecnología e ingeniería](https://comovaespana.es/indicador/titulados-stem-1000-hombres/) | Eurostat | annual | 2012 | EU average, EU countries |
| [Nuevos doctores](https://comovaespana.es/indicador/doctores-1000/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Años que se espera pasar estudiando](https://comovaespana.es/indicador/anos-escolarizacion-esperados/) | Eurostat | annual | 2014 | EU average, EU countries |
| [Niños de 3 años escolarizados](https://comovaespana.es/indicador/escolarizacion-3-anos/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Alumnos de FP de grado medio frente a bachillerato](https://comovaespana.es/indicador/alumnos-fp-grado-medio-pct/) | Eurostat | annual | 2014 | EU average, EU countries |
| [Alumnos por profesor en infantil](https://comovaespana.es/indicador/alumnos-por-profesor-infantil/) | Eurostat | annual | 2013 | EU countries |
| [Alumnos por profesor en bachillerato y FP de grado medio](https://comovaespana.es/indicador/alumnos-por-profesor-bachillerato-fp/) | Eurostat | annual | 2013 | EU countries |
| [Alumnos por profesor en la universidad y la FP superior](https://comovaespana.es/indicador/alumnos-por-profesor-universidad/) | Eurostat | annual | 2013 | EU countries |
| [Profesores de primaria con 50 años o más](https://comovaespana.es/indicador/profesores-50-mas-primaria-pct/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Profesores de secundaria con 50 años o más](https://comovaespana.es/indicador/profesores-50-mas-secundaria-pct/) | Eurostat | annual | 2014 | EU average, EU countries |
| [Profesores de universidad a tiempo parcial](https://comovaespana.es/indicador/profesores-universidad-tiempo-parcial-pct/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Gasto sanitario total, público y privado](https://comovaespana.es/indicador/gasto-sanitario-total-pib/) | Eurostat | annual | 2003 | EU average, EU countries |
| [Gasto sanitario total por habitante](https://comovaespana.es/indicador/gasto-sanitario-total-habitante/) | Eurostat | annual | 2003 | EU average, EU countries |
| [Gasto sanitario que pagan las familias de su bolsillo](https://comovaespana.es/indicador/gasto-sanitario-bolsillo-pct/) | Eurostat | annual | 2003 | EU average, EU countries |
| [Gasto sanitario de seguros privados y otros pagos voluntarios](https://comovaespana.es/indicador/gasto-sanitario-voluntario-pct/) | Eurostat | annual | 2003 | EU average, EU countries |
| [Camas de UCI por 100.000 habitantes](https://comovaespana.es/indicador/camas-uci-100mil/) | Eurostat | annual | 2015 | EU countries |
| [Ocupación de las camas de hospital](https://comovaespana.es/indicador/ocupacion-camas-hospital-pct/) | Eurostat | annual | 1984 | EU countries |
| [Camas en residencias y centros de cuidados de larga duración](https://comovaespana.es/indicador/camas-cuidados-larga-duracion/) | Eurostat | annual | 2002 | EU average, EU countries |
| [Camas en residencias y centros de cuidados de larga duración por 100.000 habitantes](https://comovaespana.es/indicador/camas-cuidados-larga-duracion-100mil/) | Eurostat | annual | 2002 | EU average, EU countries |
| [Escáneres de TAC por 100.000 habitantes](https://comovaespana.es/indicador/tac-100mil/) | Eurostat | annual | 2010 | EU countries |
| [Aparatos de resonancia magnética por 100.000 habitantes](https://comovaespana.es/indicador/resonancias-100mil/) | Eurostat | annual | 2010 | EU countries |
| [Escáneres PET por 100.000 habitantes](https://comovaespana.es/indicador/pet-100mil/) | Eurostat | annual | 2010 | EU countries |
| [Equipos de radioterapia por 100.000 habitantes](https://comovaespana.es/indicador/radioterapia-100mil/) | Eurostat | annual | 2010 | EU countries |
| [Mamógrafos por 100.000 habitantes](https://comovaespana.es/indicador/mamografos-100mil/) | Eurostat | annual | 2010 | EU countries |
| [Pruebas de TAC por 100.000 habitantes](https://comovaespana.es/indicador/pruebas-tac-100mil/) | Eurostat | annual | 2010 | EU countries |
| [Resonancias magnéticas por 100.000 habitantes](https://comovaespana.es/indicador/pruebas-resonancia-100mil/) | Eurostat | annual | 2010 | EU countries |
| [Pruebas PET por 100.000 habitantes](https://comovaespana.es/indicador/pruebas-pet-100mil/) | Eurostat | annual | 2010 | EU countries |
| [Médicos de familia por 100.000 habitantes](https://comovaespana.es/indicador/medicos-familia-100mil/) | Eurostat | annual | 2005 | EU countries |
| [Pediatras por 100.000 habitantes](https://comovaespana.es/indicador/pediatras-100mil/) | Eurostat | annual | 2005 | EU countries |
| [Psiquiatras por 100.000 habitantes](https://comovaespana.es/indicador/psiquiatras-100mil/) | Eurostat | annual | 2000 | EU countries |
| [Ginecólogos por 100.000 habitantes](https://comovaespana.es/indicador/ginecologos-100mil/) | Eurostat | annual | 2000 | EU countries |
| [Consultas al médico por habitante](https://comovaespana.es/indicador/consultas-medico-habitante/) | Eurostat | annual | 2019 | EU countries |
| [Consultas médicas por teléfono o vídeo por habitante](https://comovaespana.es/indicador/teleconsultas-habitante/) | Eurostat | annual | 2019 | EU countries |
| [Nuevos titulados en Medicina por 100.000 habitantes](https://comovaespana.es/indicador/titulados-medicina-100mil/) | Eurostat | annual | 1980 | EU average, EU countries |
| [Nuevos titulados en Enfermería por 100.000 habitantes](https://comovaespana.es/indicador/titulados-enfermeria-100mil/) | Eurostat | annual | 1980 | EU average, EU countries |
| [Muertes por tuberculosis, sida y hepatitis](https://comovaespana.es/indicador/muertes-tuberculosis-vih-hepatitis/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Muertes por tuberculosis](https://comovaespana.es/indicador/muertes-tuberculosis/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Muertes por hepatitis vírica](https://comovaespana.es/indicador/muertes-hepatitis/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Muertes por VIH y sida](https://comovaespana.es/indicador/muertes-vih/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Índice de Percepción de la Corrupción](https://comovaespana.es/indicador/indice-percepcion-corrupcion/) | Eurostat | annual | 2012 | EU average, EU countries |
| [Años de vida con buena salud de los hombres](https://comovaespana.es/indicador/anos-vida-saludable-hombres/) | Eurostat; el último año, INE | annual | 2004 | EU average, EU countries |
| [Años de vida con buena salud de las mujeres](https://comovaespana.es/indicador/anos-vida-saludable-mujeres/) | Eurostat; el último año, INE | annual | 2004 | EU average, EU countries |
| [Personas gravemente limitadas por un problema de salud](https://comovaespana.es/indicador/limitaciones-graves-pct/) | INE, Indicadores de Calidad de Vida (Encuesta de Condiciones de Vida) | annual | 2004 | region |
| [Personas algo limitadas por un problema de salud](https://comovaespana.es/indicador/limitaciones-leves-pct/) | INE, Indicadores de Calidad de Vida (Encuesta de Condiciones de Vida) | annual | 2004 | region |
| [Personas con una enfermedad o problema de salud crónico](https://comovaespana.es/indicador/enfermedad-cronica-pct/) | INE, Indicadores de Calidad de Vida (Encuesta de Condiciones de Vida) | annual | 2004 | region |
| [Homicidios](https://comovaespana.es/indicador/homicidios/) | Eurostat | annual | 2008 | Spain |
| [Muertes en carretera](https://comovaespana.es/indicador/muertes-trafico/) | Eurostat; el último año, DGT (fallecidos a 30 días) y población del INE | annual | 2000 | EU average, EU countries |
| [Fallecidos en carretera](https://comovaespana.es/indicador/fallecidos-trafico/) | DGT, series históricas del anuario estadístico de accidentes | annual | 1993 | region, province |
| [Siniestros de tráfico con víctimas](https://comovaespana.es/indicador/siniestros-trafico-victimas/) | DGT, series históricas del anuario estadístico de accidentes | annual | 1993 | region, province |
| [Heridos hospitalizados en accidentes de tráfico](https://comovaespana.es/indicador/heridos-hospitalizados-trafico/) | DGT, series históricas del anuario estadístico de accidentes | annual | 1993 | region, province |
| [Espera para operarse](https://comovaespana.es/indicador/espera-quirurgica-dias/) | Ministerio de Sanidad, Sistema de Información sobre Listas de Espera del SNS | half-yearly | 2022-12 | region |
| [Médicos colegiados](https://comovaespana.es/indicador/medicos-colegiados/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region, province |
| [Médicos colegiados por cada 100.000 habitantes](https://comovaespana.es/indicador/medicos-colegiados-100mil/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region |
| [Enfermeras colegiadas](https://comovaespana.es/indicador/enfermeras-colegiadas/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region, province |
| [Enfermeras colegiadas por cada 100.000 habitantes](https://comovaespana.es/indicador/enfermeras-colegiadas-100mil/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region |
| [Farmacéuticos colegiados](https://comovaespana.es/indicador/farmaceuticos-colegiados/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region, province |
| [Farmacéuticos colegiados por cada 100.000 habitantes](https://comovaespana.es/indicador/farmaceuticos-colegiados-100mil/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region |
| [Dentistas colegiados](https://comovaespana.es/indicador/dentistas-colegiados/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region, province |
| [Dentistas colegiados por cada 100.000 habitantes](https://comovaespana.es/indicador/dentistas-colegiados-100mil/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region |
| [Psicólogos colegiados](https://comovaespana.es/indicador/psicologos-colegiados/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region, province |
| [Psicólogos colegiados por cada 100.000 habitantes](https://comovaespana.es/indicador/psicologos-colegiados-100mil/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region |
| [Fisioterapeutas colegiados](https://comovaespana.es/indicador/fisioterapeutas-colegiados/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region, province |
| [Fisioterapeutas colegiados por cada 100.000 habitantes](https://comovaespana.es/indicador/fisioterapeutas-colegiados-100mil/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region |
| [Podólogos colegiados](https://comovaespana.es/indicador/podologos-colegiados/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region, province |
| [Podólogos colegiados por cada 100.000 habitantes](https://comovaespana.es/indicador/podologos-colegiados-100mil/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region |
| [Ópticos-optometristas colegiados](https://comovaespana.es/indicador/opticos-colegiados/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region, province |
| [Ópticos-optometristas colegiados por cada 100.000 habitantes](https://comovaespana.es/indicador/opticos-colegiados-100mil/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region |
| [Logopedas colegiados](https://comovaespana.es/indicador/logopedas-colegiados/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region, province |
| [Logopedas colegiados por cada 100.000 habitantes](https://comovaespana.es/indicador/logopedas-colegiados-100mil/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region |
| [Terapeutas ocupacionales colegiados](https://comovaespana.es/indicador/terapeutas-ocupacionales-colegiados/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region, province |
| [Terapeutas ocupacionales colegiados por cada 100.000 habitantes](https://comovaespana.es/indicador/terapeutas-ocupacionales-colegiados-100mil/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region |
| [Protésicos dentales colegiados](https://comovaespana.es/indicador/protesicos-dentales-colegiados/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region, province |
| [Protésicos dentales colegiados por cada 100.000 habitantes](https://comovaespana.es/indicador/protesicos-dentales-colegiados-100mil/) | INE, Estadística de Profesionales Sanitarios Colegiados | annual | 2019 | region |
| [Altas hospitalarias](https://comovaespana.es/indicador/altas-hospitalarias/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2005 | Spain |
| [Altas hospitalarias por cada 100.000 habitantes](https://comovaespana.es/indicador/altas-hospitalarias-100mil/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2005 | region |
| [Estancia media en el hospital](https://comovaespana.es/indicador/estancia-media-hospital/) | INE, Encuesta de Morbilidad Hospitalaria | annual | 2005 | Spain |
| [Plazas MIR ofertadas](https://comovaespana.es/indicador/plazas-mir/) | Ministerio de Sanidad, oferta de plazas de formación sanitaria especializada (BOE) | annual | 2022 | region |
| [Plazas EIR (enfermería especialista) ofertadas](https://comovaespana.es/indicador/plazas-eir/) | Ministerio de Sanidad, oferta de plazas de formación sanitaria especializada (BOE) | annual | 2022 | region |
| [Pacientes en lista de espera quirúrgica](https://comovaespana.es/indicador/espera-quirurgica-pacientes/) | Ministerio de Sanidad, Sistema de Información sobre Listas de Espera del SNS | half-yearly | 2022-12 | region |
| [Espera para el especialista](https://comovaespana.es/indicador/espera-consultas-dias/) | Ministerio de Sanidad, Sistema de Información sobre Listas de Espera del SNS | half-yearly | 2022-12 | region |
| [Pacientes esperando al especialista](https://comovaespana.es/indicador/espera-consultas-tasa/) | Ministerio de Sanidad, Sistema de Información sobre Listas de Espera del SNS | half-yearly | 2022-12 | region |
| [Adultos con obesidad](https://comovaespana.es/indicador/obesidad-adultos/) | Ministerio de Sanidad e INE, Encuesta de Salud de España (ESdE) | annual | 2023 | region |
| [Fumadores diarios](https://comovaespana.es/indicador/fumadores-diarios/) | Ministerio de Sanidad e INE, Encuesta de Salud de España (ESdE) | annual | 2023 | region |
| [Personas sedentarias en su tiempo libre](https://comovaespana.es/indicador/sedentarismo-ocio/) | Ministerio de Sanidad e INE, Encuesta de Salud de España (ESdE) | annual | 2023 | region |
| [Personas con síntomas de depresión](https://comovaespana.es/indicador/depresion/) | Ministerio de Sanidad e INE, Encuesta de Salud de España (ESdE) | annual | 2023 | region |
| [Estudiantes de 14 a 18 años que han bebido alcohol en el último mes](https://comovaespana.es/indicador/estudiantes-alcohol/) | Ministerio de Sanidad (Plan Nacional sobre Drogas), encuesta ESTUDES | annual | 1994 | region |
| [Estudiantes de 14 a 18 años que se han emborrachado en el último mes](https://comovaespana.es/indicador/estudiantes-borracheras/) | Ministerio de Sanidad (Plan Nacional sobre Drogas), encuesta ESTUDES | annual | 1994 | region |
| [Estudiantes de 14 a 18 años que han fumado tabaco en el último mes](https://comovaespana.es/indicador/estudiantes-tabaco/) | Ministerio de Sanidad (Plan Nacional sobre Drogas), encuesta ESTUDES | annual | 1994 | region |
| [Estudiantes de 14 a 18 años que han consumido cannabis en el último mes](https://comovaespana.es/indicador/estudiantes-cannabis/) | Ministerio de Sanidad (Plan Nacional sobre Drogas), encuesta ESTUDES | annual | 1994 | region |
| [Personas de 15 a 64 años que han consumido cannabis en el último año](https://comovaespana.es/indicador/cannabis-adultos/) | Ministerio de Sanidad (Plan Nacional sobre Drogas), encuesta EDADES | annual | 1995 | region |
| [Personas de 15 a 64 años que han consumido cocaína en el último año](https://comovaespana.es/indicador/cocaina-adultos/) | Ministerio de Sanidad (Plan Nacional sobre Drogas), encuesta EDADES | annual | 2007 | Spain |
| [Personas de 15 a 64 años que han tomado tranquilizantes o somníferos en el último año](https://comovaespana.es/indicador/hipnosedantes-adultos/) | Ministerio de Sanidad (Plan Nacional sobre Drogas), encuesta EDADES | annual | 2005 | Spain |
| [Infecciones respiratorias en el médico de cabecera](https://comovaespana.es/indicador/ira-atencion-primaria/) | Instituto de Salud Carlos III, Sistema de Vigilancia de Infección Respiratoria Aguda (SiVIRA) | weekly | 2022-10-09 | Spain |
| [Donantes de órganos fallecidos](https://comovaespana.es/indicador/donantes-organos/) | Organización Nacional de Trasplantes (ONT), balance anual de actividad de donación y trasplante de órganos | annual | 1989 | region |
| [Donantes de órganos por millón de habitantes](https://comovaespana.es/indicador/donantes-organos-pmp/) | Organización Nacional de Trasplantes (ONT), balance anual de actividad de donación y trasplante de órganos | annual | 2024 | region |
| [Trasplantes de órganos](https://comovaespana.es/indicador/trasplantes-organos/) | Organización Nacional de Trasplantes (ONT), balance anual de actividad de donación y trasplante de órganos | annual | 2024 | Spain |
| [Eutanasias (prestaciones de ayuda para morir)](https://comovaespana.es/indicador/eutanasias/) | Ministerio de Sanidad, Informe anual de la prestación de ayuda para morir (tabla «Prestaciones por CCAA») | annual | 2022 | region |
| [Eutanasias sobre el total de muertes](https://comovaespana.es/indicador/eutanasias-pct-defunciones/) | Ministerio de Sanidad, Informe anual de la prestación de ayuda para morir (tabla «Prestaciones por CCAA») | annual | 2022 | region |
| [Gripe en el médico de cabecera](https://comovaespana.es/indicador/gripe-atencion-primaria/) | Instituto de Salud Carlos III, Sistema de Vigilancia de Infección Respiratoria Aguda (SiVIRA) | weekly | 2022-10-09 | Spain |
| [COVID-19 en el médico de cabecera](https://comovaespana.es/indicador/covid-atencion-primaria/) | Instituto de Salud Carlos III, Sistema de Vigilancia de Infección Respiratoria Aguda (SiVIRA) | weekly | 2022-10-09 | Spain |
| [Ingresos en el hospital por infección respiratoria grave](https://comovaespana.es/indicador/irag-hospital/) | Instituto de Salud Carlos III, Sistema de Vigilancia de Infección Respiratoria Aguda (SiVIRA) | weekly | 2022-10-09 | Spain |
| [Nuevos diagnósticos de VIH](https://comovaespana.es/indicador/vih-diagnosticos/) | Ministerio de Sanidad y Centro Nacional de Epidemiología (ISCIII), informes de vigilancia del VIH y de las infecciones de transmisión sexual | annual | 2013 | region |
| [Casos de gonorrea](https://comovaespana.es/indicador/its-gonorrea/) | Ministerio de Sanidad y Centro Nacional de Epidemiología (ISCIII), informes de vigilancia del VIH y de las infecciones de transmisión sexual | annual | 1995 | region |
| [Casos de sífilis](https://comovaespana.es/indicador/its-sifilis/) | Ministerio de Sanidad y Centro Nacional de Epidemiología (ISCIII), informes de vigilancia del VIH y de las infecciones de transmisión sexual | annual | 1995 | region |
| [Mujeres asesinadas por su pareja o expareja](https://comovaespana.es/indicador/victimas-mortales-violencia-genero/) | Ministerio de Igualdad, Delegación del Gobierno contra la Violencia de Género | annual | 2012 | region |
| [Menores huérfanos por violencia de género](https://comovaespana.es/indicador/huerfanos-violencia-genero/) | Ministerio de Igualdad, Delegación del Gobierno contra la Violencia de Género | annual | 2013 | Spain |
| [Denuncias por violencia de género](https://comovaespana.es/indicador/violencia-genero-denuncias/) | Consejo General del Poder Judicial, Observatorio contra la Violencia Doméstica y de Género | quarterly | 2012-Q1 | Spain |
| [Víctimas con denuncia por violencia de género](https://comovaespana.es/indicador/violencia-genero-victimas/) | Consejo General del Poder Judicial, Observatorio contra la Violencia Doméstica y de Género | quarterly | 2012-Q1 | Spain |
| [Órdenes de protección adoptadas](https://comovaespana.es/indicador/violencia-genero-ordenes-proteccion/) | Consejo General del Poder Judicial, Observatorio contra la Violencia Doméstica y de Género | quarterly | 2012-Q1 | Spain |
| [Llamadas al 016](https://comovaespana.es/indicador/llamadas-016/) | Ministerio de Igualdad, Delegación del Gobierno contra la Violencia de Género (boletín estadístico mensual) | monthly | 2024-01 | Spain |
| [Usuarias de ATENPRO](https://comovaespana.es/indicador/atenpro-usuarias/) | Ministerio de Igualdad, Delegación del Gobierno contra la Violencia de Género (boletín estadístico mensual) | monthly | 2025-01 | Spain |
| [Pulseras de alejamiento activas](https://comovaespana.es/indicador/dispositivos-alejamiento/) | Ministerio de Igualdad, Delegación del Gobierno contra la Violencia de Género (boletín estadístico mensual) | monthly | 2025-01 | Spain |
| [Casos activos en VioGén](https://comovaespana.es/indicador/viogen-casos-activos/) | Ministerio de Igualdad, Delegación del Gobierno contra la Violencia de Género (boletín estadístico mensual) | monthly | 2024-01 | Spain |
| [Población con buena salud](https://comovaespana.es/indicador/salud-percibida-buena/) | INE, Indicadores de Calidad de Vida (Encuesta de Condiciones de Vida) | annual | 2004 | region |
| [Gasto sanitario público por habitante](https://comovaespana.es/indicador/gasto-sanitario-ccaa-habitante/) | Ministerio de Sanidad, Estadística de Gasto Sanitario Público | annual | 2002 | region |
| [Gasto sanitario de las comunidades](https://comovaespana.es/indicador/gasto-sanitario-ccaa-pib/) | Ministerio de Sanidad, Estadística de Gasto Sanitario Público | annual | 2002 | region |
| [Vacunación del sarampión, primera dosis](https://comovaespana.es/indicador/vacunacion-sarampion-1/) | Ministerio de Sanidad, Sistema de Información de Vacunaciones (SIVAMIN) | annual | 2017 | region, EU countries |
| [Vacunación del sarampión, segunda dosis](https://comovaespana.es/indicador/vacunacion-sarampion-2/) | Ministerio de Sanidad, Sistema de Información de Vacunaciones (SIVAMIN) | annual | 2017 | region, EU countries |
| [Vacunación de difteria, tétanos y tos ferina (tercera dosis)](https://comovaespana.es/indicador/vacunacion-dtp3/) | Ministerio de Sanidad, Sistema de Información de Vacunaciones (SIVAMIN) | annual | 2017 | region, EU countries |
| [Vacunación del virus del papiloma humano (niñas)](https://comovaespana.es/indicador/vacunacion-vph/) | OMS y UNICEF, estimaciones de cobertura de vacunación contra el VPH, con los datos del Ministerio de Sanidad | annual | 2010 | EU countries |
| [Vacunación del virus del papiloma humano a los 13 años (chicas)](https://comovaespana.es/indicador/vacunacion-vph-13-chicas/) | Ministerio de Sanidad, Sistema de Información de Vacunaciones (SIVAMIN) | annual | 2017 | region |
| [Vacunación de la gripe en mayores de 65 años](https://comovaespana.es/indicador/vacunacion-gripe-65/) | Ministerio de Sanidad, Sistema de Información de Vacunaciones (SIVAMIN) | annual | 2017 | region |
| [Envases de medicamentos con receta del SNS](https://comovaespana.es/indicador/recetas-envases/) | Ministerio de Sanidad, Facturación de recetas médicas del SNS | monthly | 2003-01 | region |
| [Gasto en recetas del SNS](https://comovaespana.es/indicador/recetas-gasto/) | Ministerio de Sanidad, Facturación de recetas médicas del SNS | monthly | 2003-01 | region |
| [Gasto medio por receta del SNS](https://comovaespana.es/indicador/recetas-gasto-envase/) | Ministerio de Sanidad, Facturación de recetas médicas del SNS | monthly | 2003-01 | region |
| [Gasto en recetas del SNS por habitante](https://comovaespana.es/indicador/recetas-gasto-habitante/) | Ministerio de Sanidad, Facturación de recetas médicas del SNS | monthly | 2003-12 | region |
| [Asuntos pendientes en los juzgados](https://comovaespana.es/indicador/justicia-asuntos-pendientes/) | Consejo General del Poder Judicial, Estadística Judicial | annual | 2001 | region, province |
| [Asuntos que entran en los juzgados](https://comovaespana.es/indicador/justicia-asuntos-ingresados/) | Consejo General del Poder Judicial, Estadística Judicial | annual | 2001 | region, province |
| [Asuntos resueltos por los juzgados](https://comovaespana.es/indicador/justicia-asuntos-resueltos/) | Consejo General del Poder Judicial, Estadística Judicial | annual | 2001 | region, province |
| [Asuntos pendientes: jurisdicción civil](https://comovaespana.es/indicador/justicia-pendientes-civil/) | Consejo General del Poder Judicial, Estadística Judicial | annual | 2001 | region, province |
| [Asuntos pendientes: jurisdicción penal](https://comovaespana.es/indicador/justicia-pendientes-penal/) | Consejo General del Poder Judicial, Estadística Judicial | annual | 2001 | region, province |
| [Asuntos pendientes: jurisdicción contencioso-administrativa](https://comovaespana.es/indicador/justicia-pendientes-contencioso/) | Consejo General del Poder Judicial, Estadística Judicial | annual | 2001 | region, province |
| [Asuntos pendientes: jurisdicción social (laboral)](https://comovaespana.es/indicador/justicia-pendientes-social/) | Consejo General del Poder Judicial, Estadística Judicial | annual | 2001 | region, province |
| [Tasa de pendencia de la justicia](https://comovaespana.es/indicador/justicia-pendencia/) | Consejo General del Poder Judicial, Estadística Judicial | annual | 2001 | region |
| [Tasa de congestión de la justicia](https://comovaespana.es/indicador/justicia-congestion/) | Consejo General del Poder Judicial, Estadística Judicial | annual | 2001 | region |
| [Tasa de resolución de la justicia](https://comovaespana.es/indicador/justicia-resolucion/) | Consejo General del Poder Judicial, Estadística Judicial | annual | 2001 | region |
| [Litigiosidad](https://comovaespana.es/indicador/justicia-litigiosidad/) | Consejo General del Poder Judicial, Estadística Judicial | annual | 2001 | region |
| [Personas dependientes con derecho a ayuda](https://comovaespana.es/indicador/dependencia-con-derecho/) | IMSERSO, Sistema para la Autonomía y Atención a la Dependencia (SAAD): informe mensual | monthly | 2018-12 | region |
| [Personas dependientes que reciben ayuda](https://comovaespana.es/indicador/dependencia-con-prestacion/) | IMSERSO, Sistema para la Autonomía y Atención a la Dependencia (SAAD): informe mensual | monthly | 2018-12 | region |
| [Lista de espera de la dependencia](https://comovaespana.es/indicador/dependencia-lista-espera/) | IMSERSO, Sistema para la Autonomía y Atención a la Dependencia (SAAD): informe mensual | monthly | 2018-12 | region |
| [Dependientes con derecho que esperan la ayuda](https://comovaespana.es/indicador/dependencia-lista-espera-pct/) | IMSERSO, Sistema para la Autonomía y Atención a la Dependencia (SAAD): informe mensual | monthly | 2018-12 | region |
| [Días de espera de la dependencia](https://comovaespana.es/indicador/dependencia-dias-espera/) | IMSERSO, Sistema para la Autonomía y Atención a la Dependencia (SAAD): informe mensual | monthly | 2023-01 | region |
| [Teleasistencia de la dependencia](https://comovaespana.es/indicador/dependencia-teleasistencia/) | IMSERSO, Sistema para la Autonomía y Atención a la Dependencia (SAAD): informe mensual | monthly | 2023-01 | region |
| [Ayuda a domicilio de la dependencia](https://comovaespana.es/indicador/dependencia-ayuda-domicilio/) | IMSERSO, Sistema para la Autonomía y Atención a la Dependencia (SAAD): informe mensual | monthly | 2023-01 | region |
| [Plazas de residencia de la dependencia](https://comovaespana.es/indicador/dependencia-residencial/) | IMSERSO, Sistema para la Autonomía y Atención a la Dependencia (SAAD): informe mensual | monthly | 2023-01 | region |
| [Ayudas por cuidado familiar de la dependencia](https://comovaespana.es/indicador/dependencia-cuidados-familiares/) | IMSERSO, Sistema para la Autonomía y Atención a la Dependencia (SAAD): informe mensual | monthly | 2023-01 | region |
| [Mayores que viven en una residencia](https://comovaespana.es/indicador/residencias-mayores-pct/) | IMSERSO, Censo de Centros Residenciales de Servicios Sociales en España | annual | 2025 | region, province |
| [Plazas en residencias](https://comovaespana.es/indicador/residencias-plazas/) | IMSERSO, Censo de Centros Residenciales de Servicios Sociales en España | annual | 2025 | region, province |
| [Residencias](https://comovaespana.es/indicador/residencias-centros/) | IMSERSO, Censo de Centros Residenciales de Servicios Sociales en España | annual | 2025 | region, province |
| [Plazas de residencia ocupadas](https://comovaespana.es/indicador/residencias-ocupacion/) | IMSERSO, Censo de Centros Residenciales de Servicios Sociales en España | annual | 2025 | region, province |
| [Residencias públicas](https://comovaespana.es/indicador/residencias-publicas-pct/) | IMSERSO, Censo de Centros Residenciales de Servicios Sociales en España | annual | 2025 | region, province |
| [Duración de los pleitos civiles](https://comovaespana.es/indicador/justicia-duracion-civil/) | Consejo General del Poder Judicial, estimación de los tiempos medios de los asuntos terminados | annual | 2002 | region |
| [Duración de la instrucción penal](https://comovaespana.es/indicador/justicia-duracion-instruccion/) | Consejo General del Poder Judicial, estimación de los tiempos medios de los asuntos terminados | annual | 2002 | region |
| [Duración de los juicios penales](https://comovaespana.es/indicador/justicia-duracion-penal/) | Consejo General del Poder Judicial, estimación de los tiempos medios de los asuntos terminados | annual | 2002 | region |
| [Duración de los pleitos contra la Administración](https://comovaespana.es/indicador/justicia-duracion-contencioso/) | Consejo General del Poder Judicial, estimación de los tiempos medios de los asuntos terminados | annual | 2002 | region |
| [Duración de los pleitos laborales](https://comovaespana.es/indicador/justicia-duracion-social/) | Consejo General del Poder Judicial, estimación de los tiempos medios de los asuntos terminados | annual | 2002 | region |
| [Duración de los juicios por despido](https://comovaespana.es/indicador/justicia-duracion-despidos/) | Consejo General del Poder Judicial, estimación de los tiempos medios de los asuntos terminados | annual | 2002 | region |
| [Personas condenadas por cada 1.000 adultos](https://comovaespana.es/indicador/condenados-tasa/) | INE, Estadística de la Población Condenada Adulta | annual | 2013 | region, province |
| [Personas en prisión](https://comovaespana.es/indicador/presos/) | Eurostat, con los datos de Instituciones Penitenciarias y de la Generalitat de Cataluña | annual | 2008 | Spain |
| [Personas en prisión por cada 100.000 habitantes](https://comovaespana.es/indicador/presos-100mil/) | Eurostat, con los datos de Instituciones Penitenciarias y de la Generalitat de Cataluña | annual | 2008 | Spain |
| [Acusados en procesos por corrupción](https://comovaespana.es/indicador/corrupcion-acusados/) | CGPJ, Repositorio de datos sobre procesos por corrupción | quarterly | 2016-Q4 | Spain |
| [Sentencias en procesos por corrupción](https://comovaespana.es/indicador/corrupcion-sentencias/) | CGPJ, Repositorio de datos sobre procesos por corrupción | quarterly | 2016-Q4 | Spain |
| [Sentencias por corrupción que condenan](https://comovaespana.es/indicador/corrupcion-condenas-pct/) | CGPJ, Repositorio de datos sobre procesos por corrupción | quarterly | 2016-Q4 | Spain |
| [Tasa de criminalidad](https://comovaespana.es/indicador/criminalidad-tasa/) | Ministerio del Interior, Balances trimestrales de criminalidad | quarterly | 2017-Q1 | region, province, municipality |
| [Infracciones penales](https://comovaespana.es/indicador/criminalidad-infracciones/) | Ministerio del Interior, Balances trimestrales de criminalidad | quarterly | 2017-Q1 | region, province, municipality |
| [Hurtos](https://comovaespana.es/indicador/criminalidad-hurtos/) | Ministerio del Interior, Balances trimestrales de criminalidad | quarterly | 2017-Q1 | region, province, municipality |
| [Robos con violencia](https://comovaespana.es/indicador/criminalidad-robos-violencia/) | Ministerio del Interior, Balances trimestrales de criminalidad | quarterly | 2017-Q1 | region, province, municipality |
| [Robos en viviendas](https://comovaespana.es/indicador/criminalidad-robos-domicilios/) | Ministerio del Interior, Balances trimestrales de criminalidad | quarterly | 2017-Q1 | region, province, municipality |
| [Robos de vehículos](https://comovaespana.es/indicador/criminalidad-vehiculos/) | Ministerio del Interior, Balances trimestrales de criminalidad | quarterly | 2017-Q1 | region, province, municipality |
| [Tráfico de drogas](https://comovaespana.es/indicador/criminalidad-drogas/) | Ministerio del Interior, Balances trimestrales de criminalidad | quarterly | 2017-Q1 | region, province, municipality |
| [Delitos sexuales](https://comovaespana.es/indicador/criminalidad-sexual/) | Ministerio del Interior, Balances trimestrales de criminalidad | quarterly | 2017-Q1 | region, province, municipality |
| [Agresiones sexuales con penetración](https://comovaespana.es/indicador/criminalidad-violaciones/) | Ministerio del Interior, Balances trimestrales de criminalidad | quarterly | 2017-Q1 | region, province, municipality |
| [Reclamaciones de telecomunicaciones recibidas](https://comovaespana.es/indicador/oaut-recibidas/) | OAUT, reclamaciones de telecomunicaciones | annual | 2022 | Spain |
| [Reclamaciones de telecomunicaciones resueltas](https://comovaespana.es/indicador/oaut-resueltas/) | OAUT, reclamaciones de telecomunicaciones | annual | 2022 | Spain |
| [Expedientes de la red de alerta alimentaria](https://comovaespana.es/indicador/aesan-expedientes/) | AESAN, red de alerta alimentaria SCIRI | annual | 2024 | Spain |
| [Alertas alimentarias gestionadas por el SCIRI](https://comovaespana.es/indicador/aesan-alertas/) | AESAN, red de alerta alimentaria SCIRI | annual | 2024 | Spain |
| [Rechazos alimentarios en frontera](https://comovaespana.es/indicador/aesan-rechazos/) | AESAN, red de alerta alimentaria SCIRI | annual | 2024 | Spain |
| [Notificaciones de brechas de datos personales a la AEPD](https://comovaespana.es/indicador/aepd-notificaciones/) | AEPD, notificaciones de brechas de datos personales | monthly | 2023-12 | Spain |
| [Presentaciones de medicamentos con problemas de suministro](https://comovaespana.es/indicador/aemps-suministro/) | AEMPS, informes sobre problemas de suministro de medicamentos | half-yearly | 2024-S1 | Spain |
| [Presentaciones con problemas de suministro de impacto mayor](https://comovaespana.es/indicador/aemps-impacto-mayor/) | AEMPS, informes sobre problemas de suministro de medicamentos | half-yearly | 2024-S1 | Spain |
| [Incidentes de ciberseguridad gestionados por INCIBE](https://comovaespana.es/indicador/incibe-incidentes/) | INCIBE, Balance de ciberseguridad | annual | 2023 | Spain |
| [Fraude online gestionado por INCIBE](https://comovaespana.es/indicador/incibe-fraude/) | INCIBE, Balance de ciberseguridad | annual | 2023 | Spain |
| [Incidentes de phishing gestionados por INCIBE](https://comovaespana.es/indicador/incibe-phishing/) | INCIBE, Balance de ciberseguridad | annual | 2023 | Spain |
| [Incidentes de ransomware gestionados por INCIBE](https://comovaespana.es/indicador/incibe-ransomware/) | INCIBE, Balance de ciberseguridad | annual | 2023 | Spain |
| [Sistemas vulnerables detectados por INCIBE](https://comovaespana.es/indicador/incibe-sistemas-vulnerables/) | INCIBE, Balance de ciberseguridad | annual | 2023 | Spain |
| [Consultas al 017 de INCIBE](https://comovaespana.es/indicador/incibe-consultas-017/) | INCIBE, Balance de ciberseguridad | annual | 2023 | Spain |
| [Delitos de odio](https://comovaespana.es/indicador/delitos-odio/) | Ministerio del Interior, Portal Estadístico de Criminalidad: delitos de odio | annual | 2014 | region |
| [Delitos de odio por habitante](https://comovaespana.es/indicador/delitos-odio-tasa/) | Ministerio del Interior, Portal Estadístico de Criminalidad: delitos de odio; población del INE | annual | 2014 | region |
| [Homicidios y asesinatos](https://comovaespana.es/indicador/criminalidad-homicidios/) | Ministerio del Interior, Balances trimestrales de criminalidad | quarterly | 2017-Q1 | region, province, municipality |
| [Ciberdelincuencia](https://comovaespana.es/indicador/criminalidad-ciber/) | Ministerio del Interior, Balances trimestrales de criminalidad | quarterly | 2022-Q4 | region, province, municipality |
| [Gasto en educación por alumno](https://comovaespana.es/indicador/gasto-por-alumno/) | Eurostat | annual | 2012 | EU average, EU countries |
| [Gasto en la universidad por estudiante](https://comovaespana.es/indicador/gasto-por-universitario/) | Eurostat | annual | 2012 | EU average, EU countries |
| [Años de vida con buena salud](https://comovaespana.es/indicador/anos-vida-saludable/) | Eurostat; el último año, INE | annual | 2004 | EU average, EU countries |
| [Muertes evitables](https://comovaespana.es/indicador/mortalidad-evitable/) | Eurostat | annual | 2011 | EU average, EU countries |
| [Muertes que se podían haber tratado a tiempo](https://comovaespana.es/indicador/mortalidad-tratable/) | Eurostat | annual | 2011 | EU average, EU countries |
| [Médicos en ejercicio](https://comovaespana.es/indicador/medicos/) | Eurostat | annual | 1980 | EU countries |
| [Enfermeras en ejercicio](https://comovaespana.es/indicador/enfermeras/) | Eurostat | annual | 1980 | EU countries |
| [Personas que no pudieron ir al médico](https://comovaespana.es/indicador/necesidades-medicas-no-atendidas/) | Eurostat; el último año, INE | annual | 2008 | region, EU average, EU countries |
| [Personas que no pudieron ir al médico por la lista de espera](https://comovaespana.es/indicador/necesidades-medicas-lista-espera/) | Eurostat | annual | 2008 | EU average, EU countries |
| [Camas de hospital](https://comovaespana.es/indicador/camas-hospital/) | Eurostat | annual | 1980 | EU average, EU countries |
| [Bajo rendimiento en matemáticas (PISA)](https://comovaespana.es/indicador/pisa-matematicas/) | Eurostat | annual | 2003 | EU average, EU countries |
| [Bajo rendimiento en lectura (PISA)](https://comovaespana.es/indicador/pisa-lectura/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Bajo rendimiento en ciencias (PISA)](https://comovaespana.es/indicador/pisa-ciencias/) | Eurostat | annual | 2006 | EU average, EU countries |
| [Alumnos por profesor en primaria](https://comovaespana.es/indicador/alumnos-por-profesor-primaria/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Alumnos por profesor en la ESO](https://comovaespana.es/indicador/alumnos-por-profesor-eso/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Adultos que siguen formándose](https://comovaespana.es/indicador/formacion-adultos/) | Eurostat; el último año, Ministerio de Educación (EPA del INE) | annual | 1992 | region, EU average, EU countries |
| [Menores condenados](https://comovaespana.es/indicador/menores-condenados/) | INE, Estadística de la Población Condenada Menor de Edad | annual | 2013 | Spain |
| [Mujeres con orden de protección por violencia de género](https://comovaespana.es/indicador/violencia-genero-victimas-protegidas/) | INE, Estadística de Violencia Doméstica y Violencia de Género | annual | 2011 | Spain |
| [Víctimas de violencia doméstica](https://comovaespana.es/indicador/victimas-violencia-domestica/) | INE, Estadística de Violencia Doméstica y Violencia de Género | annual | 2011 | Spain |
| [Víctimas mujeres de violencia doméstica](https://comovaespana.es/indicador/victimas-violencia-domestica-mujeres/) | INE, Estadística de Violencia Doméstica y Violencia de Género | annual | 2011 | Spain |
| [Víctimas hombres de violencia doméstica](https://comovaespana.es/indicador/victimas-violencia-domestica-hombres/) | INE, Estadística de Violencia Doméstica y Violencia de Género | annual | 2011 | Spain |
| [Denunciados por violencia doméstica](https://comovaespana.es/indicador/denunciados-violencia-domestica/) | INE, Estadística de Violencia Doméstica y Violencia de Género | annual | 2011 | Spain |
| [Condenados por violencia doméstica](https://comovaespana.es/indicador/condenados-violencia-domestica/) | INE, Estadística de Violencia Doméstica y Violencia de Género | annual | 2015 | Spain |
| [Menores víctimas de violencia de género](https://comovaespana.es/indicador/victimas-menores-violencia-genero/) | INE, Estadística de Violencia Doméstica y Violencia de Género | annual | 2022 | Spain |
| [Denunciados por violencia de género](https://comovaespana.es/indicador/denunciados-violencia-genero/) | INE, Estadística de Violencia Doméstica y Violencia de Género | annual | 2011 | Spain |
| [Condenados por violencia de género](https://comovaespana.es/indicador/condenados-violencia-genero/) | INE, Estadística de Violencia Doméstica y Violencia de Género | annual | 2015 | Spain |
| [Muertos en accidentes ferroviarios](https://comovaespana.es/indicador/fallecidos-accidentes-tren/) | Eurostat | annual | 2006 | EU average, EU countries |
| [Condenas por delitos](https://comovaespana.es/indicador/condenas-delitos/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por homicidio y asesinato](https://comovaespana.es/indicador/condenas-homicidio/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por lesiones](https://comovaespana.es/indicador/condenas-lesiones/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por amenazas](https://comovaespana.es/indicador/condenas-amenazas/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por torturas y contra la integridad moral](https://comovaespana.es/indicador/condenas-integridad-moral/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por delitos sexuales](https://comovaespana.es/indicador/condenas-sexuales/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por delitos contra el patrimonio](https://comovaespana.es/indicador/condenas-patrimonio/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por hurtos](https://comovaespana.es/indicador/condenas-hurtos/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por robos](https://comovaespana.es/indicador/condenas-robos/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por robo y hurto de vehículos](https://comovaespana.es/indicador/condenas-robo-vehiculos/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por estafas y otras defraudaciones](https://comovaespana.es/indicador/condenas-estafas/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por daños](https://comovaespana.es/indicador/condenas-danos/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por delitos contra Hacienda y la Seguridad Social](https://comovaespana.es/indicador/condenas-hacienda/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por delitos contra los derechos de los trabajadores](https://comovaespana.es/indicador/condenas-trabajadores/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por delitos contra la salud pública](https://comovaespana.es/indicador/condenas-drogas/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por delitos contra la seguridad vial](https://comovaespana.es/indicador/condenas-seguridad-vial/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por falsedades](https://comovaespana.es/indicador/condenas-falsedades/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por delitos contra la Administración pública](https://comovaespana.es/indicador/condenas-administracion-publica/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por quebrantamiento de condena](https://comovaespana.es/indicador/condenas-quebrantamiento/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |
| [Condenas por atentados, resistencia y desobediencia a la autoridad](https://comovaespana.es/indicador/condenas-atentados-autoridad/) | INE, Estadística de Condenados: Adultos | annual | 2013 | Spain |

</details>

<details><summary><b>Energy and climate</b> (213)</summary>

| Indicator | Source | Frequency | Since | Also by |
|---|---|---|---|---|
| [Energía renovable](https://comovaespana.es/indicador/renovables/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Precio de la electricidad (mercado mayorista)](https://comovaespana.es/indicador/precio-electricidad/) | OMIE, operador del mercado ibérico de electricidad | daily | 2018-01-01 | Spain |
| [Precio de la luz regulada (PVPC)](https://comovaespana.es/indicador/precio-luz-pvpc/) | Red Eléctrica, REData: precio voluntario para el pequeño consumidor (PVPC) | daily | 2021-06-01 | Spain |
| [Precio de la luz para los hogares](https://comovaespana.es/indicador/precio-luz-hogares/) | Eurostat | half-yearly | 2007-S2 | EU average, EU countries |
| [Gasto medio de un hogar en electricidad](https://comovaespana.es/indicador/gasto-luz-hogar/) | INE, Encuesta de Presupuestos Familiares | annual | 2016 | region |
| [Precio del gas en el mercado mayorista (MIBGAS)](https://comovaespana.es/indicador/precio-gas-mibgas/) | MIBGAS, mercado ibérico del gas: índice MIBGAS de España (MIBGAS_Data_&lt;año&gt;.xlsx, hoja de índices) | monthly | 2016-01 | Spain |
| [Precio del gas natural para los hogares](https://comovaespana.es/indicador/precio-gas-hogares/) | Eurostat | half-yearly | 2007-S2 | EU average, EU countries |
| [Emisiones de gases de efecto invernadero](https://comovaespana.es/indicador/emisiones-gei/) | Eurostat; el último año, avance del inventario del MITECO y población del INE | annual | 1990 | Spain |
| [Temperatura media del mes](https://comovaespana.es/indicador/temperatura-media-mes/) | AEMET, Resumen mensual climatológico | monthly | 2021-01 | Spain |
| [Temperatura media del año](https://comovaespana.es/indicador/temperatura-media-anual/) | AEMET, Resumen anual climatológico | annual | 2020 | Spain |
| [Lluvia del mes](https://comovaespana.es/indicador/precipitacion-media-mes/) | AEMET, Resumen mensual climatológico | monthly | 2021-01 | Spain |
| [Lluvia del año](https://comovaespana.es/indicador/precipitacion-anual/) | AEMET, Resumen anual climatológico | annual | 2020 | Spain |
| [Temperatura del año frente a lo normal (anomalía)](https://comovaespana.es/indicador/temperatura-anomalia/) | INE, Indicadores medioambientales (datos de AEMET); el último año, AEMET (Resumen anual climatológico) | annual | 2019 | region, province |
| [Emisiones de gases de efecto invernadero en el trimestre](https://comovaespana.es/indicador/emisiones-gei-trimestre/) | INE, Cuentas de emisiones a la atmósfera trimestrales | quarterly | 2010-Q1 | Spain |
| [Emisiones de gases de efecto invernadero de la agricultura, la ganadería y la pesca](https://comovaespana.es/indicador/emisiones-gei-agricultura/) | INE, Cuentas de emisiones a la atmósfera trimestrales | quarterly | 2010-Q1 | Spain |
| [Emisiones de gases de efecto invernadero de la industria](https://comovaespana.es/indicador/emisiones-gei-industria/) | INE, Cuentas de emisiones a la atmósfera trimestrales | quarterly | 2010-Q1 | Spain |
| [Emisiones de gases de efecto invernadero de la industria manufacturera](https://comovaespana.es/indicador/emisiones-gei-manufacturera/) | INE, Cuentas de emisiones a la atmósfera trimestrales | quarterly | 2010-Q1 | Spain |
| [Emisiones de gases de efecto invernadero de las eléctricas y el gas](https://comovaespana.es/indicador/emisiones-gei-electricidad/) | INE, Cuentas de emisiones a la atmósfera trimestrales | quarterly | 2010-Q1 | Spain |
| [Emisiones de gases de efecto invernadero de la construcción](https://comovaespana.es/indicador/emisiones-gei-construccion/) | INE, Cuentas de emisiones a la atmósfera trimestrales | quarterly | 2010-Q1 | Spain |
| [Emisiones de gases de efecto invernadero de los servicios](https://comovaespana.es/indicador/emisiones-gei-servicios/) | INE, Cuentas de emisiones a la atmósfera trimestrales | quarterly | 2010-Q1 | Spain |
| [Emisiones de gases de efecto invernadero de las empresas de transporte](https://comovaespana.es/indicador/emisiones-gei-transporte/) | INE, Cuentas de emisiones a la atmósfera trimestrales | quarterly | 2010-Q1 | Spain |
| [Emisiones de gases de efecto invernadero de los hogares](https://comovaespana.es/indicador/emisiones-gei-hogares/) | INE, Cuentas de emisiones a la atmósfera trimestrales | quarterly | 2010-Q1 | Spain |
| [Energía que gastan los hogares en calefacción](https://comovaespana.es/indicador/energia-hogares-calefaccion/) | Eurostat | annual | 2010 | Spain |
| [Energía que gastan los hogares en agua caliente](https://comovaespana.es/indicador/energia-hogares-agua-caliente/) | Eurostat | annual | 2010 | Spain |
| [Energía que gastan los hogares para cocinar](https://comovaespana.es/indicador/energia-hogares-cocina/) | Eurostat | annual | 2010 | Spain |
| [Energía que gastan los hogares en luz y electrodomésticos](https://comovaespana.es/indicador/energia-hogares-electrodomesticos/) | Eurostat | annual | 2010 | Spain |
| [Energía que gastan los hogares en aire acondicionado](https://comovaespana.es/indicador/energia-hogares-aire-acondicionado/) | Eurostat | annual | 2010 | Spain |
| [Dependencia energética del exterior](https://comovaespana.es/indicador/dependencia-energetica/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Consumo de agua de los hogares](https://comovaespana.es/indicador/consumo-agua-hogares/) | INE, Estadística sobre el suministro y saneamiento del agua | annual | 2000 | region |
| [Precio del agua](https://comovaespana.es/indicador/precio-agua/) | INE, Estadística sobre el suministro y saneamiento del agua | annual | 2000 | region |
| [Residuos municipales por habitante](https://comovaespana.es/indicador/residuos-municipales-hab/) | Eurostat | annual | 1995 | EU average, EU countries |
| [Reciclaje de residuos municipales](https://comovaespana.es/indicador/reciclaje-residuos-municipales/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Amoniaco que emite el campo](https://comovaespana.es/indicador/amoniaco-agricultura/) | Eurostat | annual | 1990 | EU average, EU countries |
| [CO₂ por kilómetro de los coches nuevos](https://comovaespana.es/indicador/co2-coches-nuevos/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Playas con aguas de baño excelentes](https://comovaespana.es/indicador/aguas-bano-costa-excelentes-pct/) | Eurostat | annual | 2011 | EU average, EU countries |
| [Ríos y embalses con aguas de baño excelentes](https://comovaespana.es/indicador/aguas-bano-interior-excelentes-pct/) | Eurostat | annual | 2011 | EU average, EU countries |
| [Territorio con ecosistemas dañados por la sequía](https://comovaespana.es/indicador/sequia-ecosistemas-pct/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Subvenciones para el medio ambiente](https://comovaespana.es/indicador/subvenciones-ambientales/) | INE, Cuentas medioambientales: cuenta de subvenciones medioambientales y otras transferencias | annual | 2022 | Spain |
| [Subvenciones para energías renovables](https://comovaespana.es/indicador/subvenciones-ambientales-renovables/) | INE, Cuentas medioambientales: cuenta de subvenciones medioambientales y otras transferencias | annual | 2022 | Spain |
| [Subvenciones para ahorrar energía](https://comovaespana.es/indicador/subvenciones-ambientales-ahorro-energia/) | INE, Cuentas medioambientales: cuenta de subvenciones medioambientales y otras transferencias | annual | 2022 | Spain |
| [Subvenciones para el aire y el clima](https://comovaespana.es/indicador/subvenciones-ambientales-aire-clima/) | INE, Cuentas medioambientales: cuenta de subvenciones medioambientales y otras transferencias | annual | 2022 | Spain |
| [Subvenciones para aguas residuales](https://comovaespana.es/indicador/subvenciones-ambientales-aguas/) | INE, Cuentas medioambientales: cuenta de subvenciones medioambientales y otras transferencias | annual | 2022 | Spain |
| [Subvenciones para residuos y reciclaje](https://comovaespana.es/indicador/subvenciones-ambientales-residuos/) | INE, Cuentas medioambientales: cuenta de subvenciones medioambientales y otras transferencias | annual | 2022 | Spain |
| [Subvenciones para la biodiversidad y el paisaje](https://comovaespana.es/indicador/subvenciones-ambientales-biodiversidad/) | INE, Cuentas medioambientales: cuenta de subvenciones medioambientales y otras transferencias | annual | 2022 | Spain |
| [Subvenciones para el medio ambiente que reciben los hogares](https://comovaespana.es/indicador/subvenciones-ambientales-hogares/) | INE, Cuentas medioambientales: cuenta de subvenciones medioambientales y otras transferencias | annual | 2022 | Spain |
| [Ayudas a la inversión para el medio ambiente](https://comovaespana.es/indicador/subvenciones-ambientales-capital/) | INE, Cuentas medioambientales: cuenta de subvenciones medioambientales y otras transferencias | annual | 2022 | Spain |
| [Emisiones de dióxido de carbono (CO₂)](https://comovaespana.es/indicador/emisiones-co2/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de metano](https://comovaespana.es/indicador/emisiones-metano/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de metano del campo](https://comovaespana.es/indicador/emisiones-metano-agricultura/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de metano de los residuos y el agua](https://comovaespana.es/indicador/emisiones-metano-residuos/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de óxido nitroso](https://comovaespana.es/indicador/emisiones-oxido-nitroso/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de gases fluorados (HFC)](https://comovaespana.es/indicador/emisiones-gases-fluorados/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de óxidos de nitrógeno (NOx)](https://comovaespana.es/indicador/emisiones-nox/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de óxidos de nitrógeno (NOx) de las empresas de transporte](https://comovaespana.es/indicador/emisiones-nox-transporte/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de óxidos de nitrógeno (NOx) de las eléctricas y el gas](https://comovaespana.es/indicador/emisiones-nox-electricidad/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de óxidos de nitrógeno (NOx) de la industria manufacturera](https://comovaespana.es/indicador/emisiones-nox-industria/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de óxidos de nitrógeno (NOx) de los hogares](https://comovaespana.es/indicador/emisiones-nox-hogares/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de óxidos de nitrógeno (NOx) del campo](https://comovaespana.es/indicador/emisiones-nox-agricultura/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de óxidos de azufre (SOx)](https://comovaespana.es/indicador/emisiones-sox/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de óxidos de azufre (SOx) de la industria manufacturera](https://comovaespana.es/indicador/emisiones-sox-industria/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de óxidos de azufre (SOx) de las eléctricas y el gas](https://comovaespana.es/indicador/emisiones-sox-electricidad/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de óxidos de azufre (SOx) de las empresas de transporte](https://comovaespana.es/indicador/emisiones-sox-transporte/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de amoniaco](https://comovaespana.es/indicador/emisiones-amoniaco/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de partículas finas (PM2,5)](https://comovaespana.es/indicador/emisiones-pm25/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de partículas finas (PM2,5) de los hogares](https://comovaespana.es/indicador/emisiones-pm25-hogares/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de partículas finas (PM2,5) de la industria manufacturera](https://comovaespana.es/indicador/emisiones-pm25-industria/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de partículas finas (PM2,5) del campo](https://comovaespana.es/indicador/emisiones-pm25-agricultura/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de partículas finas (PM2,5) de las empresas de transporte](https://comovaespana.es/indicador/emisiones-pm25-transporte/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de partículas (PM10)](https://comovaespana.es/indicador/emisiones-pm10/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de compuestos orgánicos volátiles (COVNM)](https://comovaespana.es/indicador/emisiones-covnm/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Emisiones de monóxido de carbono (CO)](https://comovaespana.es/indicador/emisiones-co/) | INE, Cuentas medioambientales: cuenta de emisiones a la atmósfera | annual | 2008 | Spain |
| [Impuestos ambientales sobre la energía](https://comovaespana.es/indicador/impuestos-ambientales-energia/) | INE, Cuentas medioambientales: cuenta de impuestos ambientales | annual | 2008 | Spain |
| [Impuestos ambientales sobre el transporte](https://comovaespana.es/indicador/impuestos-ambientales-transporte/) | INE, Cuentas medioambientales: cuenta de impuestos ambientales | annual | 2008 | Spain |
| [Impuestos ambientales sobre la contaminación y los recursos](https://comovaespana.es/indicador/impuestos-ambientales-contaminacion/) | INE, Cuentas medioambientales: cuenta de impuestos ambientales | annual | 2008 | Spain |
| [Ingresos por la venta de derechos de emisión de CO₂](https://comovaespana.es/indicador/derechos-emision-co2-ingresos/) | INE, Cuentas medioambientales: cuenta de impuestos ambientales | annual | 2013 | Spain |
| [Gasto en tratar las aguas residuales](https://comovaespana.es/indicador/gasto-ambiental-aguas-residuales-pib/) | INE, Cuentas medioambientales: cuenta de gasto en protección medioambiental | annual | 2014 | Spain |
| [Gasto en gestionar los residuos](https://comovaespana.es/indicador/gasto-ambiental-residuos-pib/) | INE, Cuentas medioambientales: cuenta de gasto en protección medioambiental | annual | 2014 | Spain |
| [Gasto en proteger la biodiversidad y el paisaje](https://comovaespana.es/indicador/gasto-ambiental-biodiversidad-pib/) | INE, Cuentas medioambientales: cuenta de gasto en protección medioambiental | annual | 2014 | Spain |
| [Gasto en proteger el aire, el clima, el suelo y contra el ruido](https://comovaespana.es/indicador/gasto-ambiental-aire-clima-pib/) | INE, Cuentas medioambientales: cuenta de gasto en protección medioambiental | annual | 2014 | Spain |
| [Gasto en investigación y otras tareas ambientales](https://comovaespana.es/indicador/gasto-ambiental-investigacion-pib/) | INE, Cuentas medioambientales: cuenta de gasto en protección medioambiental | annual | 2014 | Spain |
| [Peso en la economía de las energías renovables](https://comovaespana.es/indicador/economia-ambiental-renovables-pib/) | INE, Cuentas medioambientales: cuenta de bienes y servicios ambientales | annual | 2014 | Spain |
| [Peso en la economía de el ahorro y la gestión de la energía](https://comovaespana.es/indicador/economia-ambiental-ahorro-energia-pib/) | INE, Cuentas medioambientales: cuenta de bienes y servicios ambientales | annual | 2014 | Spain |
| [Peso en la economía de la gestión de residuos y el reciclaje](https://comovaespana.es/indicador/economia-ambiental-residuos-pib/) | INE, Cuentas medioambientales: cuenta de bienes y servicios ambientales | annual | 2014 | Spain |
| [Peso en la economía de la depuración y el ahorro de agua](https://comovaespana.es/indicador/economia-ambiental-aguas-pib/) | INE, Cuentas medioambientales: cuenta de bienes y servicios ambientales | annual | 2014 | Spain |
| [Peso en la economía de la protección del suelo, las aguas, la biodiversidad y los bosques](https://comovaespana.es/indicador/economia-ambiental-naturaleza-pib/) | INE, Cuentas medioambientales: cuenta de bienes y servicios ambientales | annual | 2014 | Spain |
| [Empleo en las energías renovables](https://comovaespana.es/indicador/economia-ambiental-renovables-empleo-pct/) | INE, Cuentas medioambientales: cuenta de bienes y servicios ambientales | annual | 2014 | Spain |
| [Empleo en el ahorro y la gestión de la energía](https://comovaespana.es/indicador/economia-ambiental-ahorro-energia-empleo-pct/) | INE, Cuentas medioambientales: cuenta de bienes y servicios ambientales | annual | 2014 | Spain |
| [Empleo en la gestión de residuos y el reciclaje](https://comovaespana.es/indicador/economia-ambiental-residuos-empleo-pct/) | INE, Cuentas medioambientales: cuenta de bienes y servicios ambientales | annual | 2014 | Spain |
| [Precio de la luz de los hogares: la energía y la comercialización](https://comovaespana.es/indicador/precio-luz-hogares-energia/) | Eurostat | annual | 2019 | EU average, EU countries |
| [Precio de la luz de los hogares: las redes](https://comovaespana.es/indicador/precio-luz-hogares-redes/) | Eurostat | annual | 2019 | EU average, EU countries |
| [Precio de la luz de los hogares: impuestos y cargos](https://comovaespana.es/indicador/precio-luz-hogares-impuestos/) | Eurostat | annual | 2019 | EU average, EU countries |
| [Precio de la luz de los hogares: el IVA](https://comovaespana.es/indicador/precio-luz-hogares-iva/) | Eurostat | annual | 2019 | EU average, EU countries |
| [Precio de el gas natural de los hogares: la energía y la comercialización](https://comovaespana.es/indicador/precio-gas-hogares-energia/) | Eurostat | annual | 2019 | EU average, EU countries |
| [Precio de el gas natural de los hogares: las redes](https://comovaespana.es/indicador/precio-gas-hogares-redes/) | Eurostat | annual | 2019 | EU average, EU countries |
| [Precio de el gas natural de los hogares: impuestos y cargos](https://comovaespana.es/indicador/precio-gas-hogares-impuestos/) | Eurostat | annual | 2019 | EU average, EU countries |
| [Precio de el gas natural de los hogares: el IVA](https://comovaespana.es/indicador/precio-gas-hogares-iva/) | Eurostat | annual | 2019 | EU average, EU countries |
| [Energía renovable en la calefacción y la refrigeración](https://comovaespana.es/indicador/renovables-calefaccion/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Peso del petróleo, el gas y el carbón en la energía](https://comovaespana.es/indicador/combustibles-fosiles-pct/) | Eurostat | annual | 1990 | EU average, EU countries |
| [Energía que produce España sobre la que usa](https://comovaespana.es/indicador/autoabastecimiento-energetico-pct/) | Eurostat | annual | 1990 | EU countries |
| [Electrificación del consumo de energía](https://comovaespana.es/indicador/electrificacion-pct/) | Eurostat | annual | 1990 | EU average, EU countries |
| [Electrificación del consumo de energía de los hogares](https://comovaespana.es/indicador/electrificacion-hogares-pct/) | Eurostat | annual | 1990 | EU average, EU countries |
| [Electrificación del consumo de energía de la industria](https://comovaespana.es/indicador/electrificacion-industria-pct/) | Eurostat | annual | 1990 | EU average, EU countries |
| [Electrificación del transporte](https://comovaespana.es/indicador/electrificacion-transporte-pct/) | Eurostat | annual | 1990 | EU average, EU countries |
| [Superficie de placas solares térmicas](https://comovaespana.es/indicador/superficie-solar-termica/) | Eurostat | annual | 1990 | EU average, EU countries |
| [Muertes prematuras por las partículas finas del aire](https://comovaespana.es/indicador/muertes-contaminacion-pm25/) | Eurostat | annual | 2005 | EU average, EU countries |
| [Muertes prematuras por las partículas finas del aire por 100.000 habitantes](https://comovaespana.es/indicador/muertes-contaminacion-pm25-100mil/) | Eurostat | annual | 2005 | EU average, EU countries |
| [Energía que consumen los hogares por habitante](https://comovaespana.es/indicador/energia-hogares-habitante/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Huella ambiental del consumo](https://comovaespana.es/indicador/huella-consumo/) | Eurostat | annual | 2010 | EU average, EU countries |
| [Riesgo de los plaguicidas que se venden](https://comovaespana.es/indicador/riesgo-plaguicidas/) | Eurostat | annual | 2011 | EU average, EU countries |
| [Ríos con plaguicidas por encima del límite](https://comovaespana.es/indicador/plaguicidas-rios-pct/) | Eurostat | annual | 2013 | EU average, EU countries |
| [Nitratos en las aguas subterráneas](https://comovaespana.es/indicador/nitratos-aguas-subterraneas/) | Eurostat | annual | 2007 | EU countries |
| [Materia orgánica en los ríos (DBO5)](https://comovaespana.es/indicador/dbo-rios/) | Eurostat | annual | 2007 | EU countries |
| [Fosfatos en los ríos](https://comovaespana.es/indicador/fosfatos-rios/) | Eurostat | annual | 2007 | EU countries |
| [Población con depuración de aguas residuales](https://comovaespana.es/indicador/depuracion-aguas-pct/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Superficie cubierta de bosque](https://comovaespana.es/indicador/superficie-forestal-pct/) | Eurostat | annual | 2015 | EU average, EU countries |
| [Residuos peligrosos por habitante](https://comovaespana.es/indicador/residuos-peligrosos-habitante/) | INE, Cuentas medioambientales: cuenta de los residuos | annual | 2017 | Spain |
| [Huella material por habitante](https://comovaespana.es/indicador/huella-material-hab/) | Eurostat | annual | 2010 | EU average, EU countries |
| [Reciclaje de los envases](https://comovaespana.es/indicador/reciclaje-envases/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Reciclaje de los envases de papel y cartón](https://comovaespana.es/indicador/reciclaje-envases-papel/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Reciclaje de los envases de plástico](https://comovaespana.es/indicador/reciclaje-envases-plastico/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Reciclaje de los envases de vidrio](https://comovaespana.es/indicador/reciclaje-envases-vidrio/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Reciclaje de los envases de metal](https://comovaespana.es/indicador/reciclaje-envases-metal/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Reciclaje de los envases de madera](https://comovaespana.es/indicador/reciclaje-envases-madera/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Comida que se tira por habitante](https://comovaespana.es/indicador/desperdicio-alimentos-hab/) | Eurostat | annual | 2020 | EU average, EU countries |
| [Comida que se tira en los hogares](https://comovaespana.es/indicador/desperdicio-alimentos-hab-hogares/) | Eurostat | annual | 2020 | EU average, EU countries |
| [Comida que se tira en restaurantes y comedores](https://comovaespana.es/indicador/desperdicio-alimentos-hab-restaurantes/) | Eurostat | annual | 2020 | EU average, EU countries |
| [Comida que se tira en tiendas y supermercados](https://comovaespana.es/indicador/desperdicio-alimentos-hab-comercio/) | Eurostat | annual | 2020 | EU average, EU countries |
| [Comida que se tira en la industria alimentaria](https://comovaespana.es/indicador/desperdicio-alimentos-hab-industria/) | Eurostat | annual | 2020 | EU average, EU countries |
| [Comida que se tira en el campo y la pesca](https://comovaespana.es/indicador/desperdicio-alimentos-hab-campo/) | Eurostat | annual | 2020 | EU average, EU countries |
| [Basura sin separar por habitante](https://comovaespana.es/indicador/residuos-mezclados-hab/) | INE, Estadística sobre la recogida y tratamiento de residuos urbanos | annual | 2010 | region |
| [Superficie quemada en incendios forestales](https://comovaespana.es/indicador/superficie-quemada/) | Comisión Europea, Copernicus, Sistema Europeo de Información sobre Incendios Forestales (EFFIS) | annual | 2008 | region, province |
| [Terremotos de magnitud 3 o más](https://comovaespana.es/indicador/terremotos-magnitud-3/) | Instituto Geográfico Nacional (IGN), Catálogo de terremotos | annual | 2003 | region, province |
| [Población en zona inundable](https://comovaespana.es/indicador/poblacion-zona-inundable/) | Ministerio para la Transición Ecológica, Sistema Nacional de Cartografía de Zonas Inundables | annual | 2024 | region, province |
| [Población en zona inundable en crecidas excepcionales](https://comovaespana.es/indicador/poblacion-zona-inundable-500/) | Ministerio para la Transición Ecológica, Sistema Nacional de Cartografía de Zonas Inundables | annual | 2024 | region, province |
| [Partículas finas en el aire (PM2,5)](https://comovaespana.es/indicador/particulas-pm25/) | Ministerio para la Transición Ecológica, datos oficiales de calidad del aire (redes de las comunidades y los ayuntamientos); media de las estaciones, cálculo propio | annual | 2022 | region, province, municipality |
| [Partículas en el aire (PM10)](https://comovaespana.es/indicador/particulas-pm10/) | Ministerio para la Transición Ecológica, datos oficiales de calidad del aire (redes de las comunidades y los ayuntamientos); media de las estaciones, cálculo propio | annual | 2022 | region, province, municipality |
| [Consumo de gasolina](https://comovaespana.es/indicador/consumo-gasolina/) | CORES (Corporación de Reservas Estratégicas de Productos Petrolíferos) | monthly | 1997-01 | region, province |
| [Consumo de gasóleo de automoción](https://comovaespana.es/indicador/consumo-gasoleo-a/) | CORES (Corporación de Reservas Estratégicas de Productos Petrolíferos) | monthly | 1997-01 | region, province |
| [Consumo de gasóleo agrícola y pesquero](https://comovaespana.es/indicador/consumo-gasoleo-agricola/) | CORES (Corporación de Reservas Estratégicas de Productos Petrolíferos) | monthly | 1997-01 | region, province |
| [Consumo de gasóleo de calefacción](https://comovaespana.es/indicador/consumo-gasoleo-calefaccion/) | CORES (Corporación de Reservas Estratégicas de Productos Petrolíferos) | monthly | 1997-01 | region, province |
| [Puntos de recarga de coches eléctricos](https://comovaespana.es/indicador/puntos-recarga/) | Ministerio para la Transición Ecológica, registro de puntos de recarga (Punto de Acceso Nacional de la DGT) | monthly | 2026-12 | region, province |
| [Puntos de recarga rápida](https://comovaespana.es/indicador/puntos-recarga-rapida/) | Ministerio para la Transición Ecológica, registro de puntos de recarga (Punto de Acceso Nacional de la DGT) | monthly | 2026-12 | region, province |
| [Puntos de recarga por 100.000 habitantes](https://comovaespana.es/indicador/puntos-recarga-100mil/) | Ministerio para la Transición Ecológica, registro de puntos de recarga (Punto de Acceso Nacional de la DGT) | monthly | 2026-12 | region, province |
| [Autoconsumo con placas solares](https://comovaespana.es/indicador/autoconsumo-fotovoltaico/) | Ministerio para la Transición Ecológica, Estadística anual de autoconsumo y almacenamiento energético | annual | 2024 | region |
| [Autoconsumo solar por habitante](https://comovaespana.es/indicador/autoconsumo-fotovoltaico-hab/) | Ministerio para la Transición Ecológica, Estadística anual de autoconsumo y almacenamiento energético | annual | 2024 | region |
| [Electricidad del autoconsumo solar](https://comovaespana.es/indicador/autoconsumo-fotovoltaico-energia/) | Ministerio para la Transición Ecológica, Estadística anual de autoconsumo y almacenamiento energético | annual | 2024 | Spain |
| [Consumo de queroseno de aviación](https://comovaespana.es/indicador/consumo-queroseno-aviacion/) | CORES (Corporación de Reservas Estratégicas de Productos Petrolíferos) | monthly | 1996-01 | Spain |
| [Consumo de gases licuados del petróleo (butano y propano)](https://comovaespana.es/indicador/consumo-glp/) | CORES (Corporación de Reservas Estratégicas de Productos Petrolíferos) | monthly | 1996-01 | Spain |
| [Consumo de gas butano y propano en bombona](https://comovaespana.es/indicador/consumo-glp-envasado/) | CORES (Corporación de Reservas Estratégicas de Productos Petrolíferos) | monthly | 2003-01 | Spain |
| [Consumo de fuelóleo](https://comovaespana.es/indicador/consumo-fueloleos/) | CORES (Corporación de Reservas Estratégicas de Productos Petrolíferos) | monthly | 1996-01 | Spain |
| [Consumo de productos petrolíferos](https://comovaespana.es/indicador/consumo-productos-petroliferos/) | CORES (Corporación de Reservas Estratégicas de Productos Petrolíferos) | monthly | 1996-01 | Spain |
| [Reservas de petróleo y productos petrolíferos](https://comovaespana.es/indicador/existencias-petroleo/) | CORES (Corporación de Reservas Estratégicas de Productos Petrolíferos) | monthly | 1996-01 | Spain |
| [Consumo de gas natural](https://comovaespana.es/indicador/consumo-gas-natural/) | CORES (Corporación de Reservas Estratégicas de Productos Petrolíferos) | monthly | 2004-01 | Spain |
| [Gas natural para generar electricidad](https://comovaespana.es/indicador/consumo-gas-generacion/) | CORES (Corporación de Reservas Estratégicas de Productos Petrolíferos) | monthly | 2004-01 | Spain |
| [Importaciones de gas natural](https://comovaespana.es/indicador/importaciones-gas/) | CORES (Corporación de Reservas Estratégicas de Productos Petrolíferos) | monthly | 2004-01 | Spain |
| [Importaciones de petróleo crudo](https://comovaespana.es/indicador/importaciones-crudo/) | CORES (Corporación de Reservas Estratégicas de Productos Petrolíferos) | monthly | 1996-01 | Spain |
| [Agua embalsada](https://comovaespana.es/indicador/agua-embalsada/) | Ministerio para la Transición Ecológica, Boletín Hidrológico | weekly | 1988-01-05 | region, province |
| [Agua embalsada para consumo y riego](https://comovaespana.es/indicador/agua-embalsada-consumo/) | Ministerio para la Transición Ecológica, Boletín Hidrológico | weekly | 1988-01-05 | Spain |
| [Agua embalsada para producir electricidad](https://comovaespana.es/indicador/agua-embalsada-hidroelectrica/) | Ministerio para la Transición Ecológica, Boletín Hidrológico | weekly | 1988-01-05 | Spain |
| [Electricidad renovables](https://comovaespana.es/indicador/electricidad-renovables/) | Eurostat | monthly | 2017-01 | EU average, EU countries |
| [Electricidad eólica](https://comovaespana.es/indicador/electricidad-eolica/) | Eurostat | monthly | 2016-01 | EU average, EU countries |
| [Electricidad solar](https://comovaespana.es/indicador/electricidad-solar/) | Eurostat | monthly | 2017-01 | EU average, EU countries |
| [Electricidad hidráulica](https://comovaespana.es/indicador/electricidad-hidraulica/) | Eurostat | monthly | 2016-01 | EU average, EU countries |
| [Electricidad nuclear](https://comovaespana.es/indicador/electricidad-nuclear/) | Eurostat | monthly | 2016-01 | EU average, EU countries |
| [Electricidad con gas natural](https://comovaespana.es/indicador/electricidad-gas/) | Eurostat | monthly | 2017-01 | EU average, EU countries |
| [Electricidad con carbón](https://comovaespana.es/indicador/electricidad-carbon/) | Eurostat | monthly | 2017-01 | EU average, EU countries |
| [Electricidad con combustibles fósiles](https://comovaespana.es/indicador/electricidad-fosiles/) | Eurostat | monthly | 2024-01 | EU average, EU countries |
| [Electricidad generada](https://comovaespana.es/indicador/electricidad-generada/) | Eurostat | monthly | 2008-01 | Spain |
| [Electricidad producida, según Red Eléctrica](https://comovaespana.es/indicador/generacion-electrica-ree/) | Red Eléctrica, REData: estructura de la generación por tecnologías | monthly | 2007-01 | region |
| [Electricidad renovable, según Red Eléctrica](https://comovaespana.es/indicador/generacion-renovable-ree/) | Red Eléctrica, REData: estructura de la generación por tecnologías | monthly | 2007-01 | region |
| [CO2 emitido al producir electricidad](https://comovaespana.es/indicador/emisiones-co2-electricidad/) | Red Eléctrica, REData: emisiones y factor de emisión de CO2 de la generación | monthly | 2007-01 | Spain |
| [CO2 por kWh de electricidad producida](https://comovaespana.es/indicador/factor-emision-electricidad/) | Red Eléctrica, REData: emisiones y factor de emisión de CO2 de la generación | monthly | 2007-01 | Spain |
| [Consumo de electricidad](https://comovaespana.es/indicador/demanda-electrica/) | Red Eléctrica, REData: evolución de la demanda eléctrica | monthly | 2013-01 | region |
| [Consumo de electricidad por habitante](https://comovaespana.es/indicador/demanda-electrica-hab/) | Red Eléctrica, REData: evolución de la demanda eléctrica | annual | 2013 | region |
| [Expedientes del Consorcio por inundaciones](https://comovaespana.es/indicador/ccs-inundaciones-expedientes/) | Consorcio de Compensación de Seguros (CCS), estadística de riesgos extraordinarios | annual | 1971 | Spain |
| [Indemnizaciones del Consorcio por inundaciones](https://comovaespana.es/indicador/ccs-inundaciones-indemnizaciones/) | Consorcio de Compensación de Seguros (CCS), estadística de riesgos extraordinarios | annual | 1971 | Spain |
| [Expedientes del Consorcio por terremotos](https://comovaespana.es/indicador/ccs-terremotos-expedientes/) | Consorcio de Compensación de Seguros (CCS), estadística de riesgos extraordinarios | annual | 1971 | Spain |
| [Indemnizaciones del Consorcio por terremotos](https://comovaespana.es/indicador/ccs-terremotos-indemnizaciones/) | Consorcio de Compensación de Seguros (CCS), estadística de riesgos extraordinarios | annual | 1971 | Spain |
| [Expedientes del Consorcio por temporales de viento](https://comovaespana.es/indicador/ccs-temporales-expedientes/) | Consorcio de Compensación de Seguros (CCS), estadística de riesgos extraordinarios | annual | 1971 | Spain |
| [Indemnizaciones del Consorcio por temporales de viento](https://comovaespana.es/indicador/ccs-temporales-indemnizaciones/) | Consorcio de Compensación de Seguros (CCS), estadística de riesgos extraordinarios | annual | 1971 | Spain |
| [Tierras de cultivo ecológico](https://comovaespana.es/indicador/superficie-ecologica-pct/) | Eurostat; el último año, Ministerio de Agricultura, Pesca y Alimentación (Estadísticas de producción ecológica, provisional) | annual | 2000 | EU average, EU countries |
| [Territorio protegido](https://comovaespana.es/indicador/espacios-protegidos-pct/) | Eurostat | annual | 2011 | EU average, EU countries |
| [Energía consumida por habitante](https://comovaespana.es/indicador/consumo-energia-final-hab/) | Eurostat | annual | 2005 | EU average, EU countries |
| [Energía consumida en total (consumo final)](https://comovaespana.es/indicador/consumo-energia-final/) | Eurostat | annual | 2005 | EU average, EU countries |
| [Energía renovable en el transporte](https://comovaespana.es/indicador/renovables-transporte/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Energía renovable en la electricidad](https://comovaespana.es/indicador/renovables-electricidad/) | Eurostat | annual | 2004 | EU average, EU countries |
| [Dependencia exterior del gas natural](https://comovaespana.es/indicador/dependencia-energetica-gas/) | Eurostat | annual | 1990 | EU average, EU countries |
| [Dependencia exterior del petróleo](https://comovaespana.es/indicador/dependencia-energetica-petroleo/) | Eurostat | annual | 1990 | EU average, EU countries |
| [Dependencia exterior del carbón](https://comovaespana.es/indicador/dependencia-energetica-carbon/) | Eurostat | annual | 1990 | EU average, EU countries |
| [Energía que consume la industria](https://comovaespana.es/indicador/consumo-energia-industria/) | Eurostat | annual | 1990 | Spain |
| [Energía que consume el transporte](https://comovaespana.es/indicador/consumo-energia-transporte/) | Eurostat | annual | 1990 | Spain |
| [Energía que consumen los hogares](https://comovaespana.es/indicador/consumo-energia-hogares/) | Eurostat | annual | 1990 | Spain |
| [Energía que consumen el comercio y los servicios](https://comovaespana.es/indicador/consumo-energia-servicios/) | Eurostat | annual | 1990 | Spain |
| [Energía primaria consumida](https://comovaespana.es/indicador/consumo-energia-primaria/) | Eurostat | annual | 2005 | Spain |
| [Precio de la luz para las empresas](https://comovaespana.es/indicador/precio-luz-empresas/) | Eurostat | half-yearly | 2007-S2 | EU average, EU countries |
| [Precio del gas natural para las empresas](https://comovaespana.es/indicador/precio-gas-empresas/) | Eurostat | half-yearly | 2007-S2 | EU average, EU countries |
| [Pesca capturada por la flota española](https://comovaespana.es/indicador/capturas-pesca/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Cosecha de cereales](https://comovaespana.es/indicador/cosecha-cereales/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Impuestos ambientales](https://comovaespana.es/indicador/impuestos-ambientales/) | INE, Cuentas medioambientales: cuenta de impuestos ambientales | annual | 2008 | Spain |
| [Materiales consumidos por habitante](https://comovaespana.es/indicador/consumo-materiales-habitante/) | INE, Cuentas medioambientales: cuenta de flujos de materiales | annual | 2008 | Spain |
| [Riqueza generada por tonelada de material](https://comovaespana.es/indicador/productividad-materiales/) | INE, Cuentas medioambientales: cuenta de flujos de materiales | annual | 2008 | Spain |
| [Gasto en proteger el medio ambiente](https://comovaespana.es/indicador/gasto-proteccion-ambiental-pib/) | INE, Cuentas medioambientales: cuenta de gasto en protección medioambiental | annual | 2014 | Spain |
| [Peso de la economía ambiental](https://comovaespana.es/indicador/economia-ambiental-pib/) | INE, Cuentas medioambientales: cuenta de bienes y servicios ambientales | annual | 2014 | Spain |
| [Empleo en la economía ambiental](https://comovaespana.es/indicador/economia-ambiental-empleo-pct/) | INE, Cuentas medioambientales: cuenta de bienes y servicios ambientales | annual | 2014 | Spain |
| [Residuos de toda la economía por habitante](https://comovaespana.es/indicador/residuos-generados-habitante/) | INE, Cuentas medioambientales: cuenta de los residuos | annual | 2017 | Spain |
| [Energía necesaria para producir](https://comovaespana.es/indicador/intensidad-energetica/) | INE, Cuentas medioambientales: cuenta de flujos físicos de la energía | annual | 2015 | Spain |
| [Inversión de la industria en proteger el medio ambiente](https://comovaespana.es/indicador/inversion-ambiental-industria/) | INE, Estadísticas sobre las actividades de protección medioambiental | annual | 2008 | Spain |
| [Gasto de la industria en energía](https://comovaespana.es/indicador/gasto-energia-industria/) | INE, Encuesta de Consumos Energéticos | annual | 2015 | Spain |
| [Materiales que vuelven a usarse (tasa de circularidad)](https://comovaespana.es/indicador/tasa-circularidad/) | Eurostat | annual | 2010 | EU average, EU countries |
| [Índice de explotación del agua (WEI+)](https://comovaespana.es/indicador/explotacion-agua/) | Eurostat | annual | 2000 | EU average, EU countries |
| [Madera cortada en los montes](https://comovaespana.es/indicador/cortas-madera/) | Eurostat | annual | 1992 | EU average, EU countries |
| [Pérdidas económicas por fenómenos meteorológicos y climáticos, por habitante](https://comovaespana.es/indicador/perdidas-clima-habitante/) | Eurostat | annual | 1980 | EU average, EU countries |
| [Pérdidas económicas por fenómenos meteorológicos y climáticos](https://comovaespana.es/indicador/perdidas-clima/) | Eurostat | annual | 1980 | EU average, EU countries |

</details>

<details><summary><b>Territories</b> (5)</summary>

| Indicator | Source | Frequency | Since | Also by |
|---|---|---|---|---|
| [PIB por habitante por territorio](https://comovaespana.es/indicador/pib-per-capita-territorios/) | INE, Contabilidad Regional de España | annual | 2000 | region, province |
| [Renta media por persona](https://comovaespana.es/indicador/renta-media/) | INE, Atlas de Distribución de Renta de los Hogares | annual | 2021 | region, province, municipality |
| [Renta media por hogar](https://comovaespana.es/indicador/renta-hogar/) | INE, Atlas de Distribución de Renta de los Hogares | annual | 2021 | region, province, municipality |
| [Desigualdad de renta por territorio (Gini)](https://comovaespana.es/indicador/gini-renta/) | INE, Atlas de Distribución de Renta de los Hogares | annual | 2021 | region, province, municipality |
| [Distancia de renta entre el 20 % más rico y el 20 % más pobre (P80/P20)](https://comovaespana.es/indicador/renta-p80-p20/) | INE, Atlas de Distribución de Renta de los Hogares | annual | 2021 | region, province, municipality |

</details>

<details><summary><b>Spain in Europe</b> (7)</summary>

| Indicator | Source | Frequency | Since | Also by |
|---|---|---|---|---|
| [Confianza en la Unión Europea](https://comovaespana.es/indicador/confianza-ue/) | Comisión Europea, Eurobarómetro estándar | half-yearly | 2021-02 | EU average, EU countries |
| [Confianza en el Gobierno](https://comovaespana.es/indicador/confianza-gobierno/) | Comisión Europea, Eurobarómetro estándar | half-yearly | 2021-02 | EU average, EU countries |
| [Confianza en el Parlamento](https://comovaespana.es/indicador/confianza-parlamento/) | Comisión Europea, Eurobarómetro estándar | half-yearly | 2021-02 | EU average, EU countries |
| [Imagen positiva de la UE](https://comovaespana.es/indicador/imagen-ue-positiva/) | Comisión Europea, Eurobarómetro estándar | half-yearly | 2021-02 | EU average, EU countries |
| [Satisfacción con la democracia](https://comovaespana.es/indicador/satisfaccion-democracia/) | Comisión Europea, Eurobarómetro estándar | half-yearly | 2021-02 | EU average, EU countries |
| [El país va en la buena dirección](https://comovaespana.es/indicador/rumbo-pais-correcto/) | Comisión Europea, Eurobarómetro estándar | half-yearly | 2021-02 | EU average, EU countries |
| [PIB por habitante frente a la UE](https://comovaespana.es/indicador/pib-per-capita-ue100/) | Eurostat | annual | 2014 | EU average, EU countries |

</details>
<!-- fin:datos -->

## Sources

INE, Eurostat, Bank of Spain, ECB, Social Security, SEPE, Ministry of Labour, Ministry of Housing, Ministry of Finance and IGAE, AEAT (tax agency), BOE, Congress of Deputies, La Moncloa, Ministry of the Interior, CIS, DGT, Red Eléctrica, MITECO, AENA, Puertos del Estado, OECD, IMF, World Bank and other public bodies. For rents, the reference is the Fotocasa Real Estate Index (with idealista alongside), always marked as asking prices and with the official SERPAVI figure mentioned.

## How to connect

In every case: address `https://comovaespana.es/mcp`, HTTP transport (Streamable HTTP) and **no authentication**. Each app's menus change often; up-to-date steps are at [comovaespana.es/en/mcp](https://comovaespana.es/en/mcp/).

### Claude (web, desktop and mobile)

¿Cómo va España? has been in Claude's connector directory since 16 December 2026.

1. Open [¿Cómo va España? in Claude](https://claude.ai/directory/connectors/como-va-espana), or search for it in [Claude's directory](https://claude.ai/directory).
2. Click **Connect**. No account or password needed.
3. Ask it about Spain in a new chat.

If your account cannot find it in the directory, add it by hand:

1. Open [Customize → Connectors](https://claude.ai/customize/connectors).
2. Click "Add" → "Add custom connector".
3. Name: "Cómo va España". URL: `https://comovaespana.es/mcp`.
4. Authentication: none. Click "Add".

Claude's free plan allows one custom connector. On team plans, the organisation's admin adds it.

### ChatGPT

¿Cómo va España? has been in ChatGPT's official plugin directory since 11 December 2026.

1. Open [¿Cómo va España? in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6b1acd0a3a888191ba2ee658f53356ae), or search for "Cómo va España" in [Plugins](https://chatgpt.com/plugins).
2. Click **+** (or **Add**) and accept the connection. No account or password needed.
3. In a new chat, type `@` and pick **¿Cómo va España?**, or just ask about a Spanish figure.

If your account cannot find it in the directory, add it by hand: in Plugins, click **Add**, choose *Add custom MCP server*, paste `https://comovaespana.es/mcp` and choose **No authentication**. In business or education accounts, the workspace admin decides which plugins can be used. [OpenAI's official help](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)

### Gemini

1. Open [Gemini connectors](https://gemini.google.com/customize/connectors?hl=en).
2. "Custom" → paste the URL, leave "Client ID" and "Client secret" empty → "Next".
3. Accept Google's notice → "Connect", and "Connect" again when you see the tools.
4. In a conversation, type @ and choose "Cómo Va España". Use "Auto" mode.

### Claude Code

```bash
claude mcp add --transport http como-va-espana https://comovaespana.es/mcp
```

### Cursor

[Add in one click](https://cursor.com/install-mcp?name=como-va-espana&config=eyJ1cmwiOiJodHRwczovL2NvbW92YWVzcGFuYS5lcy9tY3AifQ%3D%3D), or by hand in `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "como-va-espana": { "url": "https://comovaespana.es/mcp" }
  }
}
```

### VS Code (GitHub Copilot)

[Add in one click](https://vscode.dev/redirect/mcp/install?name=como-va-espana&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcomovaespana.es%2Fmcp%22%7D), or by hand in `.vscode/mcp.json`:

```json
{
  "servers": {
    "como-va-espana": { "type": "http", "url": "https://comovaespana.es/mcp" }
  }
}
```

### Other clients

There are more ready-to-copy configurations (Windsurf, Gemini CLI, Codex, a `curl` test) in the [`ejemplos/`](ejemplos/) folder.

## Tools

<!-- inicio:herramientas -->
55 tools, all read-only and with a title. The assistant picks which one to use; you don't need to know their names.

### Indicators and territories

| Tool | What it does |
|---|---|
| `resumen_de_espana` | Spain's headline figures (or one section's), with the latest value, its change over a year and what was just published. The starting point for "how is Spain doing?". |
| `buscar_indicadores` | Searches the indicators and returns their id, latest value, source and the levels they exist at (region, province, municipality, EU). |
| `consultar_indicador` | Latest value, full series, highs and lows, records (without causes), EU average, source series code, provisional or final status, revisions and chart. |
| `consultar_territorio` | The profile of any municipality, province or region, with Spain's figure alongside; for municipalities, also where each figure ranks among Spain's municipalities, the town hall's accounts, whether it is a stressed housing area and advertised rent according to Fotocasa and idealista, with the monthly cost of an 80 m² flat. |
| `comparar_territorios` | Ranking of regions, provinces or the 27 EU countries by an indicator, with the map of that figure. |
| `proximas_publicaciones` | Which official figures come out in the next few days and at what time (INE, Bank of Spain, SEPE, Social Security). |
| `ultimos_datos` | What was published in the last few days; with `territorio`, the new figures for a place. |
| `informes_de_organismos` | Calendar and latest reports from the Bank of Spain, ECB, OECD, IMF, European Commission, AIReF, CNMC and Funcas, explained and with the official data alongside. |
| `informe_de_lugar` | The «How is it going» report of a municipality, province or region: its main figures against Spain, with their period, and notes for the local press. |
| `previsiones_economicas` | What the IMF, the European Commission, the OECD and the Bank of Spain forecast for GDP, inflation, unemployment, the deficit and debt, and how accurate they were in past years. |

### All of INE and Eurostat, live

| Tool | What it does |
|---|---|
| `buscar_catalogo` | Searches some 7,000 INE tables and 7,600 Eurostat datasets, including those the website has not prepared, and says whether a reviewed indicator already has that figure. |
| `ver_dimensiones` | Variables and values of an INE table or a Eurostat dataset, with the filter ready to query it. |
| `consultar_ine` | Figures from any INE table or series, fetched from its API at that moment (unreviewed direct query; points to the reviewed indicator if there is one). |
| `consultar_eurostat` | Figures from any Eurostat dataset, for Spain and the EU average by default, fetched at that moment (unreviewed direct query). |
| `consultar_bde` | Series from the Bank of Spain's Statistical Bulletin by code (interest rates, credit, bad loans, balance of payments...), fetched at that moment (unreviewed direct query). |
| `buscar_datasets` | Searches open datasets on datos.gob.es (ministries, regions and town halls) and data.europa.eu: who publishes them, when they were updated and where to download them. |

### Live

| Tool | What it does |
|---|---|
| `en_directo` | Read at that moment from the official source: today's BOE, AEMET weather warnings, the latest IGN earthquakes and the wholesale electricity price. |
| `problemas_de_suministro` | Whether a medicine has a current supply problem according to AEMPS, since when, until when and whether there are alternatives. |

### Check a text

| Tool | What it does |
|---|---|
| `comprobar_cifras` | Checks the figures in an article, a report or a speech against the published series, with no AI on the server. Your assistant extracts the figures from the text or PDF and the server returns a verdict per figure (matches, matches a figure since superseded, another period or a figure later revised, does not match, not comparable, no data or not checkable), with the period and the source. The verdict is about the figure, not about who said it. |

### Prime Ministers

| Tool | What it does |
|---|---|
| `comparar_presidentes` | How an indicator moved under Aznar, Zapatero, Rajoy and Sánchez, with the same rules for all and a context note. |
| `balance_presidente` | The record of a term: how each indicator stood at the start and at the end, by area and against the EU. |

### Government, Congress and elections

| Tool | What it does |
|---|---|
| `gobierno` | Prime Minister, deputy PMs and ministers (La Moncloa), governments since 1977 and who governs each region. |
| `seguimiento_del_gobierno` | The new legislature: steps until a Government is formed, days as caretaker and its data since taking office, also by ministry. |
| `congreso_de_los_diputados` | Seat distribution, support for the Government and how each group votes. |
| `buscar_votaciones` | Plenary votes: what each group voted, result, count and link to the Diario de Sesiones. |
| `resultados_elecciones` | General elections since 1977 (also by region, province and municipality), regional, European and local elections. |
| `encuestas_electorales` | Latest polls, average, each pollster and which was most accurate. |
| `barometro_cis` | CIS barometers: main problems, economic situation, vote estimate and leader ratings. |
| `parlamento_europeo` | The MEPs elected in Spain and how each Spanish party voted in the final votes of the European Parliament plenary. |
| `simular_escanos` | How many seats each party would get with a different vote share, with the D'Hondt rule by province and the votes of the last general election. |

### Laws and the state budget

| Tool | What it does |
|---|---|
| `buscar_leyes` | Laws, organic laws, decree-laws, the Constitution and the codes, by subject, year, Government or status. |
| `consultar_ley` | A law's record: dates, what it repeals and amends, BOE link and a plain-language explanation (marked as made with AI). |
| `iniciativas_legislativas` | Government bills and private members' bills in Congress and what became of them. |
| `presupuestos_del_estado` | The state budget (Presupuestos Generales del Estado) by spending policy, ministry and programme. |

### Current affairs and public money

| Tool | What it does |
|---|---|
| `titulares_de_prensa` | How the media headline the same story, with each outlet's orientation according to the CIS. Headlines and links only. |
| `medios_de_comunicacion` | The media and the orientation the public attributes to them according to CIS study 3511 (from 1 to 10). |
| `contratos_y_subvenciones` | Tenders, contractors, grant calls and largest beneficiaries. |
| `datos_a_fondo` | The website's in-depth sections: piramide de poblacion, nacidos en el extranjero, ejecucion de la inversion, propiedad del alquiler, viviendas sin residentes, inquilinos por nacionalidad, espana en el mundo, previsiones del fmi, generacion electrica, inflacion por hogar, mapa de la inflacion, lo que se lleva el alquiler, coste de vida, embalses, precios de los alimentos, consumo de alimentos, zonas tensionadas, comercio exterior, telecomunicaciones, presion y esfuerzo fiscal, precios del dia, clima, terremotos, riesgos naturales. |
| `calculadoras` | Net salary from a gross annual salary (2026 income tax and contributions), how much prices have risen, wages against prices, mortgage payment and years of salary to buy a flat. |
| `calcular_tu_inflacion` | A household's inflation with its own basket, by province or region. |
| `parametros_oficiales` | Minimum wage, IPREM, IRAV, IRPH, legal interest rate, pensions, VAT, butane and gas, with the regulation and the BOE link. |
| `historias` | Stories with crossed data: two figures side by side in cities of over 50,000 inhabitants, without saying why it happens. |
| `estudios_consumo` | Consumer studies by OCU (supermarkets, shopping basket, household solvency...), marked as a non-official source. |
| `fuentes_lgtbi` | Official records, surveys, studies and indices on LGTBI+ people, with their method, scope and limits. |
| `donde_vivir` | Ranks provinces or large municipalities by the weights the person gives (rent, unemployment, income, climate...), with the reasons for each; no weights, no ranking. |
| `desde_que_naciste` | What Spain was like in the year you were born against the latest figure, with the euros of then in today's euros. |
| `juego_mas_o_menos` | The daily «More or less?» game: five questions with official data, one at a time, with the answer and its period. |
| `juegos_del_dia` | The daily games of the website: «Sort» (five provinces from most to least), «The mystery province» (guess it from data clues), «The untitled chart», «Hone in» (guess a figure) and «In what year?», each with its answer, period and source. |
| `actividades_de_clase` | Classroom activities for secondary school and vocational training with the curriculum and the answer using today's figures, the «How to read…» guides, the challenge with your municipality and the guide to AI in class. |

### To understand and cite

| Tool | What it does |
|---|---|
| `glosario` | What each term means: unemployment rate, CPI, deficit, risk premium... |
| `sobre_los_datos` | Method, licence, sources, corrections, source revisions and contact. |
| `search` | General search, for research connectors (ChatGPT). |
| `fetch` | The full document of a `search` result. |

### Other

| Tool | What it does |
|---|---|
| `cruzar_datos` | Detrás del dato · España frente a Europa |
| `juego_libre` | Juegos para repetir: La cadena y Contrarreloj |
<!-- fin:herramientas -->

It also comes with five *prompts*: `como_va_espana`, `radiografia_de_un_lugar`, `comparar_presidentes`, `explicar_un_dato` and `que_dice_la_prensa`.

## What you can ask

- How does unemployment in my province compare with the Spanish average?
- How much has rent gone up in Málaga in ten years?
- Compare public debt under each Prime Minister since Aznar.
- Which housing laws have been passed since 2020?
- What do the latest polls say, and how accurate were they at the last election?
- When is the next CPI figure out?
- How did each group vote on the last budget law?
- How much does Soria town hall spend per inhabitant?
- What are €1,000 from 2010 worth today?
- How full are the reservoirs in Cáceres?
- Is Gijón a stressed housing area?
- How many homes were sold in my municipality last quarter?
- How many heat-related deaths were there this summer in Andalusia?

The assistant writes the answer and can misinterpret. That is why every figure comes with the link to its page, where it can be checked.

## Try it without an assistant

```bash
curl https://comovaespana.es/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"consultar_indicador","arguments":{"indicador":"tasa-paro"}}}'
```

Prefer files? The same data is available as CSV and JSON in the [open API](https://comovaespana.es/datos-abiertos/#api).

## Technical details

- **Address:** `https://comovaespana.es/mcp`
- **Transport:** Streamable HTTP, stateless. One message per request. The client negotiates the protocol revision when connecting.
- **Authentication:** none. Browser requests require an allowed origin.
- **Responses:** JSON in Spanish with `fuente`, `enlace`, `como_citar`, `ultimo_dato.estado` and `fuente.codigo_serie`.
- **Charts:** MCP Apps extension (`ui://como-va-espana/grafica.html`) and PNG image at `/grafica/<indicator>.png`.
- **Fair use:** each connection has 450 units per minute. A simple query uses 1 and a query to an external source uses 6, so the maximum is 450 simple or 75 external queries, which you can combine within the same budget. For bulk downloads, use the [open API](https://comovaespana.es/datos-abiertos/#api).
- **Official registry:** [`server.json`](server.json), published as `es.comovaespana/como-va-espana`.
- **Source code:** the server's code is in [`codigo/`](codigo/LEEME.en.md), copied automatically from the website's repository every time it changes, under the MIT licence.
- **This README:** the tool and indicator lists are rebuilt every day by [`scripts/actualizar_readme.py`](scripts/actualizar_readme.py), which asks the server itself (the Spanish [README](README.md) too).
- **Wiki (in Spanish):** connection guides, recipes by type of question, what each response field means and how the data is checked, in the [wiki](https://github.com/MeluS/como-va-espana-mcp/wiki).

## Licence and citation

The project's own texts and data are published under [Creative Commons Attribution 4.0 (CC BY 4.0)](LICENSE). The server's code, in [`codigo/`](codigo/LEEME.en.md), under the [MIT](codigo/LICENSE) licence. Third-party originals keep their own terms of use. When citing a figure, give its source, the period and ¿Cómo va España?. Indicator records include a ready-made citation in `como_citar`. [Reuse terms](https://comovaespana.es/datos-abiertos/#licencia)

## Privacy

The server counts queries by day, tool and type of client. To limit usage it computes a daily fingerprint of the connection and records its usage per minute until expired windows are cleaned up. The full IP address, the questions and the answers are not part of these records. More in the [privacy policy](https://comovaespana.es/privacidad/#mcp) (in Spanish).

## If something is wrong

If a figure doesn't match its source, [let us know on the website](https://comovaespana.es/erratas/#avisar) or open an *issue* in this repository. Corrections are published in the [corrections log](https://comovaespana.es/erratas/).
