#!/usr/bin/env python3
"""Rehace las partes del README que salen del propio servidor MCP.

Pregunta a https://comovaespana.es/mcp qué herramientas tiene y qué indicadores
da, y reescribe lo que hay entre las marcas <!-- inicio:X --> y <!-- fin:X -->.
Así el README dice siempre lo mismo que el servidor. Lo lanza cada día
.github/workflows/actualizar.yml; también se puede lanzar a mano:

    python3 scripts/actualizar_readme.py

Solo usa la biblioteca estándar de Python. No escribe cifras de los datos
(cambian cada día): solo qué hay, de dónde sale y desde cuándo.
"""
import html
import json
import re
import sys
import urllib.request
from pathlib import Path

URL = "https://comovaespana.es/mcp"
CABECERAS = {"accept": "application/json", "user-agent": "como-va-espana-mcp-readme/1.0"}
README = Path(__file__).resolve().parent.parent / "README.md"
README_EN = Path(__file__).resolve().parent.parent / "README.en.md"

# Lo que hace cada herramienta, dicho para una persona y por grupos.
# Una herramienta nueva que no esté aquí sale en «Otras» con su título.
GRUPOS = [
    ("Indicadores y territorios", [
        ("resumen_de_espana", "Las cifras principales de España (o de una sección) con su último dato, su cambio en un año y lo último publicado. El punto de partida para «¿cómo va España?»."),
        ("buscar_indicadores", "Busca entre los indicadores y devuelve su identificador, último dato, fuente y a qué niveles existe (comunidad, provincia, municipio, UE)."),
        ("consultar_indicador", "Último dato, serie histórica, máximo y mínimo, récords sin causas, media de la UE, código de la serie de origen, estado provisional o definitivo, revisiones y gráfica."),
        ("consultar_territorio", "La ficha de cualquier municipio, provincia o comunidad, con el dato de España al lado; en los municipios también por encima de qué parte de los municipios de España queda cada dato, las cuentas del ayuntamiento, si es zona tensionada y el alquiler anunciado según Fotocasa e idealista, con lo que cuesta al mes un piso de 80 m²."),
        ("comparar_territorios", "Clasificación de comunidades, provincias o los 27 países de la UE según un indicador, con el mapa de ese dato."),
        ("proximas_publicaciones", "Qué datos oficiales salen en los próximos días y a qué hora (INE, Banco de España, SEPE, Seguridad Social)."),
        ("ultimos_datos", "Lo publicado en los últimos días; con `territorio`, los datos nuevos de un lugar."),
        ("informes_de_organismos", "Calendario y últimos informes del Banco de España, BCE, OCDE, FMI, Comisión Europea, AIReF, CNMC y Funcas, explicados y con los datos oficiales al lado."),
        ("informe_de_lugar", "El informe «Cómo va» de un municipio, provincia o comunidad: sus cifras principales frente a España, con su periodo, y las notas para la prensa local."),
        ("previsiones_economicas", "Lo que prevén el FMI, la Comisión Europea, la OCDE y el Banco de España para el PIB, la inflación, el paro, el déficit y la deuda, y cuánto acertaron otros años."),
    ]),
    ("Todo el INE y Eurostat, en directo", [
        ("buscar_catalogo", "Busca entre las unas 7.000 tablas del INE y 7.600 conjuntos de Eurostat, también los que la web no tiene preparados, y dice si ya hay un indicador revisado con ese dato."),
        ("ver_dimensiones", "Variables y valores de una tabla del INE o de un conjunto de Eurostat, con el filtro listo para consultarla."),
        ("consultar_ine", "Cifras de cualquier tabla o serie del INE, pedidas a su API en ese momento (consulta directa sin revisar; remite al indicador revisado si existe)."),
        ("consultar_eurostat", "Cifras de cualquier conjunto de Eurostat, de España y la media de la UE por defecto, pedidas en ese momento (consulta directa sin revisar)."),
        ("consultar_bde", "Series del Boletín Estadístico del Banco de España por su código (tipos de interés, crédito, morosidad, balanza de pagos...), pedidas en ese momento (consulta directa sin revisar)."),
        ("buscar_datasets", "Busca conjuntos de datos abiertos en datos.gob.es (ministerios, comunidades y ayuntamientos) y data.europa.eu: quién los publica, cuándo se actualizaron y dónde descargarlos."),
    ]),
    ("En directo", [
        ("en_directo", "Leído en ese momento de la fuente oficial: el BOE de hoy, los avisos meteorológicos de AEMET, los últimos terremotos del IGN y el precio mayorista de la luz."),
        ("problemas_de_suministro", "Si un medicamento tiene un problema de suministro vigente según la AEMPS, desde cuándo, hasta cuándo y si hay alternativas."),
    ]),
    ("Comprobar un texto", [
        ("comprobar_cifras", "Coteja las cifras de un artículo, un informe o un discurso con las series publicadas, sin IA. Tu asistente saca las cifras del texto o del PDF y el servidor da un veredicto por cifra (coincide, coincide con un dato ya superado, con otro periodo o con una cifra revisada, no coincide, no comparable, sin dato o no comprobable), con el periodo y la fuente. El veredicto es sobre la cifra, no sobre quien la dice."),
    ]),
    ("Presidentes del Gobierno", [
        ("comparar_presidentes", "Cómo se movió un indicador con Aznar, Zapatero, Rajoy y Sánchez, con las mismas reglas para todos y un aviso de contexto."),
        ("balance_presidente", "El balance de un mandato: cómo estaba cada indicador al empezar y al acabar, por áreas y frente a la UE."),
    ]),
    ("Gobierno, Congreso y elecciones", [
        ("gobierno", "Presidente, vicepresidentes y ministros (La Moncloa), los gobiernos desde 1977 y quién gobierna cada comunidad."),
        ("seguimiento_del_gobierno", "La nueva legislatura: pasos hasta tener Gobierno, días en funciones y sus datos desde la toma de posesión, también por ministerio."),
        ("congreso_de_los_diputados", "Reparto de escaños, apoyos al Gobierno y cómo vota cada grupo."),
        ("buscar_votaciones", "Votaciones del Pleno: qué votó cada grupo, resultado, recuento y enlace al Diario de Sesiones."),
        ("resultados_elecciones", "Generales desde 1977 (también por comunidad, provincia y municipio), autonómicas, europeas y municipales."),
        ("encuestas_electorales", "Últimas encuestas, media, cada empresa y cuál acertó más."),
        ("barometro_cis", "Barómetros del CIS: principales problemas, situación económica, estimación de voto y valoración de líderes."),
        ("parlamento_europeo", "Los eurodiputados elegidos en España y lo que votó cada partido español en las votaciones finales del Pleno del Parlamento Europeo."),
        ("simular_escanos", "Cuántos diputados tendría cada candidatura con otro porcentaje de voto, con la ley D'Hondt por provincia y los votos de las últimas generales."),
    ]),
    ("Leyes y Presupuestos", [
        ("buscar_leyes", "Leyes, leyes orgánicas, decretos-leyes, la Constitución y los códigos, por asunto, año, Gobierno o estado."),
        ("consultar_ley", "Ficha de una ley: fechas, qué deroga y modifica, enlace al BOE y explicación en llano (marcada como hecha con IA)."),
        ("iniciativas_legislativas", "Proyectos y proposiciones de ley del Congreso y en qué quedaron."),
        ("presupuestos_del_estado", "Presupuestos Generales del Estado por políticas de gasto, ministerios y programas."),
    ]),
    ("Actualidad y dinero público", [
        ("titulares_de_prensa", "Cómo titulan los medios la misma noticia, con la orientación de cada medio según el CIS. Solo titulares y enlaces."),
        ("medios_de_comunicacion", "Los medios y la orientación que les atribuye el público según el estudio 3511 del CIS (de 1 a 10)."),
        ("contratos_y_subvenciones", "Licitaciones, adjudicatarios, convocatorias de ayudas y mayores beneficiarios."),
        ("datos_a_fondo", "Los apartados propios de la web: {temas}."),
        ("calculadoras", "El sueldo neto de un bruto anual (IRPF y cotización de 2026), cuánto ha subido la vida, sueldo frente a precios, cuota de la hipoteca y años de sueldo para un piso."),
        ("calcular_tu_inflacion", "La inflación de un hogar con su propia cesta, por provincia o comunidad."),
        ("parametros_oficiales", "Salario mínimo, IPREM, IRAV, IRPH, interés legal, pensiones, IVA, butano y gas, con la norma y el enlace al BOE."),
        ("historias", "Historias con datos cruzados: dos datos frente a frente en las ciudades de más de 50.000 habitantes, sin decir por qué pasa."),
        ("estudios_consumo", "Estudios de consumo de OCU (supermercados, cesta de la compra, solvencia familiar...), marcados como fuente no oficial."),
        ("fuentes_lgtbi", "Registros oficiales, encuestas, estudios e índices sobre personas LGTBI+, con su método, alcance y límites."),
        ("donde_vivir", "Ordena provincias o municipios grandes con los pesos que da la persona (alquiler, paro, renta, clima...), con el porqué de cada uno; sin pesos no hay clasificación."),
        ("desde_que_naciste", "Cómo era España el año en que naciste frente al último dato, con los euros de entonces en euros de hoy."),
        ("juego_mas_o_menos", "El juego diario ¿Más o menos?: cinco preguntas con datos oficiales, de una en una, con la solución y su periodo."),
        ("juegos_del_dia", "Los juegos diarios de la web: «Ordena» (cinco provincias de más a menos), «La provincia misteriosa» (adivinarla con pistas de datos), «La gráfica sin título», «Afina» (acertar una cifra) y «¿En qué año?», cada uno con su solución, periodo y fuente."),
        ("actividades_de_clase", "Actividades de clase para ESO, Bachillerato y FP con el currículo y la solución con las cifras de hoy, las guías «Cómo leer…», el reto con tu municipio y la guía de la IA en clase."),
    ]),
    ("Para entender y citar", [
        ("glosario", "Qué significa cada término: tasa de paro, IPC, déficit, prima de riesgo..."),
        ("sobre_los_datos", "Método, licencia, fuentes, fe de erratas, revisiones de las fuentes y contacto."),
        ("search", "Búsqueda general, para los conectores de investigación (ChatGPT)."),
        ("fetch", "El documento completo de un resultado de `search`."),
    ]),
]

# Lo mismo en inglés, para README.en.md. Los nombres de indicadores y fuentes llegan del servidor en español.
GRUPOS_EN = [
    ("Indicators and territories", [
        ("resumen_de_espana", "Spain's headline figures (or one section's), with the latest value, its change over a year and what was just published. The starting point for \"how is Spain doing?\"."),
        ("buscar_indicadores", "Searches the indicators and returns their id, latest value, source and the levels they exist at (region, province, municipality, EU)."),
        ("consultar_indicador", "Latest value, full series, highs and lows, records (without causes), EU average, source series code, provisional or final status, revisions and chart."),
        ("consultar_territorio", "The profile of any municipality, province or region, with Spain's figure alongside; for municipalities, also where each figure ranks among Spain's municipalities, the town hall's accounts, whether it is a stressed housing area and advertised rent according to Fotocasa and idealista, with the monthly cost of an 80 m² flat."),
        ("comparar_territorios", "Ranking of regions, provinces or the 27 EU countries by an indicator, with the map of that figure."),
        ("proximas_publicaciones", "Which official figures come out in the next few days and at what time (INE, Bank of Spain, SEPE, Social Security)."),
        ("ultimos_datos", "What was published in the last few days; with `territorio`, the new figures for a place."),
        ("informes_de_organismos", "Calendar and latest reports from the Bank of Spain, ECB, OECD, IMF, European Commission, AIReF, CNMC and Funcas, explained and with the official data alongside."),
        ("informe_de_lugar", "The «How is it going» report of a municipality, province or region: its main figures against Spain, with their period, and notes for the local press."),
        ("previsiones_economicas", "What the IMF, the European Commission, the OECD and the Bank of Spain forecast for GDP, inflation, unemployment, the deficit and debt, and how accurate they were in past years."),
    ]),
    ("All of INE and Eurostat, live", [
        ("buscar_catalogo", "Searches some 7,000 INE tables and 7,600 Eurostat datasets, including those the website has not prepared, and says whether a reviewed indicator already has that figure."),
        ("ver_dimensiones", "Variables and values of an INE table or a Eurostat dataset, with the filter ready to query it."),
        ("consultar_ine", "Figures from any INE table or series, fetched from its API at that moment (unreviewed direct query; points to the reviewed indicator if there is one)."),
        ("consultar_eurostat", "Figures from any Eurostat dataset, for Spain and the EU average by default, fetched at that moment (unreviewed direct query)."),
        ("consultar_bde", "Series from the Bank of Spain's Statistical Bulletin by code (interest rates, credit, bad loans, balance of payments...), fetched at that moment (unreviewed direct query)."),
        ("buscar_datasets", "Searches open datasets on datos.gob.es (ministries, regions and town halls) and data.europa.eu: who publishes them, when they were updated and where to download them."),
    ]),
    ("Live", [
        ("en_directo", "Read at that moment from the official source: today's BOE, AEMET weather warnings, the latest IGN earthquakes and the wholesale electricity price."),
        ("problemas_de_suministro", "Whether a medicine has a current supply problem according to AEMPS, since when, until when and whether there are alternatives."),
    ]),
    ("Check a text", [
        ("comprobar_cifras", "Checks the figures in an article, a report or a speech against the published series, with no AI on the server. Your assistant extracts the figures from the text or PDF and the server returns a verdict per figure (matches, matches a figure since superseded, another period or a figure later revised, does not match, not comparable, no data or not checkable), with the period and the source. The verdict is about the figure, not about who said it."),
    ]),
    ("Prime Ministers", [
        ("comparar_presidentes", "How an indicator moved under Aznar, Zapatero, Rajoy and Sánchez, with the same rules for all and a context note."),
        ("balance_presidente", "The record of a term: how each indicator stood at the start and at the end, by area and against the EU."),
    ]),
    ("Government, Congress and elections", [
        ("gobierno", "Prime Minister, deputy PMs and ministers (La Moncloa), governments since 1977 and who governs each region."),
        ("seguimiento_del_gobierno", "The new legislature: steps until a Government is formed, days as caretaker and its data since taking office, also by ministry."),
        ("congreso_de_los_diputados", "Seat distribution, support for the Government and how each group votes."),
        ("buscar_votaciones", "Plenary votes: what each group voted, result, count and link to the Diario de Sesiones."),
        ("resultados_elecciones", "General elections since 1977 (also by region, province and municipality), regional, European and local elections."),
        ("encuestas_electorales", "Latest polls, average, each pollster and which was most accurate."),
        ("barometro_cis", "CIS barometers: main problems, economic situation, vote estimate and leader ratings."),
        ("parlamento_europeo", "The MEPs elected in Spain and how each Spanish party voted in the final votes of the European Parliament plenary."),
        ("simular_escanos", "How many seats each party would get with a different vote share, with the D'Hondt rule by province and the votes of the last general election."),
    ]),
    ("Laws and the state budget", [
        ("buscar_leyes", "Laws, organic laws, decree-laws, the Constitution and the codes, by subject, year, Government or status."),
        ("consultar_ley", "A law's record: dates, what it repeals and amends, BOE link and a plain-language explanation (marked as made with AI)."),
        ("iniciativas_legislativas", "Government bills and private members' bills in Congress and what became of them."),
        ("presupuestos_del_estado", "The state budget (Presupuestos Generales del Estado) by spending policy, ministry and programme."),
    ]),
    ("Current affairs and public money", [
        ("titulares_de_prensa", "How the media headline the same story, with each outlet's orientation according to the CIS. Headlines and links only."),
        ("medios_de_comunicacion", "The media and the orientation the public attributes to them according to CIS study 3511 (from 1 to 10)."),
        ("contratos_y_subvenciones", "Tenders, contractors, grant calls and largest beneficiaries."),
        ("datos_a_fondo", "The website's in-depth sections: {temas}."),
        ("calculadoras", "Net salary from a gross annual salary (2026 income tax and contributions), how much prices have risen, wages against prices, mortgage payment and years of salary to buy a flat."),
        ("calcular_tu_inflacion", "A household's inflation with its own basket, by province or region."),
        ("parametros_oficiales", "Minimum wage, IPREM, IRAV, IRPH, legal interest rate, pensions, VAT, butane and gas, with the regulation and the BOE link."),
        ("historias", "Stories with crossed data: two figures side by side in cities of over 50,000 inhabitants, without saying why it happens."),
        ("estudios_consumo", "Consumer studies by OCU (supermarkets, shopping basket, household solvency...), marked as a non-official source."),
        ("fuentes_lgtbi", "Official records, surveys, studies and indices on LGTBI+ people, with their method, scope and limits."),
        ("donde_vivir", "Ranks provinces or large municipalities by the weights the person gives (rent, unemployment, income, climate...), with the reasons for each; no weights, no ranking."),
        ("desde_que_naciste", "What Spain was like in the year you were born against the latest figure, with the euros of then in today's euros."),
        ("juego_mas_o_menos", "The daily «More or less?» game: five questions with official data, one at a time, with the answer and its period."),
        ("juegos_del_dia", "The daily games of the website: «Sort» (five provinces from most to least), «The mystery province» (guess it from data clues), «The untitled chart», «Hone in» (guess a figure) and «In what year?», each with its answer, period and source."),
        ("actividades_de_clase", "Classroom activities for secondary school and vocational training with the curriculum and the answer using today's figures, the «How to read…» guides, the challenge with your municipality and the guide to AI in class."),
    ]),
    ("To understand and cite", [
        ("glosario", "What each term means: unemployment rate, CPI, deficit, risk premium..."),
        ("sobre_los_datos", "Method, licence, sources, corrections, source revisions and contact."),
        ("search", "General search, for research connectors (ChatGPT)."),
        ("fetch", "The full document of a `search` result."),
    ]),
]

SECCIONES_EN = {"empleo": "Employment", "economia": "Economy", "empresas-hogares": "Businesses and households", "precios": "Prices",
                "vivienda": "Housing", "cuentas-publicas": "Public finances", "infraestructuras": "Infrastructure",
                "mercados": "Stock market and markets", "demografia": "Demography", "desigualdad": "Inequality and well-being",
                "servicios-publicos": "Public services", "energia-clima": "Energy and climate", "territorios": "Territories",
                "europa": "Spain in Europe"}
FRECUENCIAS_EN = {"diaria": "daily", "semanal": "weekly", "mensual": "monthly", "trimestral": "quarterly",
                  "semestral": "half-yearly", "anual": "annual", "censal": "census"}
NIVELES_EN = {"comunidades": "region", "provincias": "province", "municipios": "municipality",
              "media_ue": "EU average", "paises_ue": "EU countries"}

TEXTOS = {
    "es": {"grupos": None, "herramientas": "{n} herramientas, todas de solo lectura y con título. El asistente elige cuál usar; no hace falta saber sus nombres.",
           "cab_h": "| Herramienta | Qué hace |", "otras": "Otras", "temas": "población, alquiler, inflación, electricidad y más",
           "datos": "**{n} indicadores** en {s} secciones. Pulsa en una sección para ver sus indicadores, su fuente oficial, cada cuánto se publican, desde cuándo hay serie y a qué niveles se dan. Cada nombre enlaza a su ficha en la web, con el último dato y su periodo.",
           "cab_d": "| Indicador | Fuente | Frecuencia | Desde | También por |", "espana": "España"},
    "en": {"grupos": None, "herramientas": "{n} tools, all read-only and with a title. The assistant picks which one to use; you don't need to know their names.",
           "cab_h": "| Tool | What it does |", "otras": "Other", "temas": "population, rent, inflation, electricity and more",
           "datos": "**{n} indicators** in {s} sections. Click a section to see its indicators, their official source, how often they are published, since when there is a series and at which levels they are given. Each name links to its page on the website, with the latest value and its period. Indicator and source names are in Spanish, as the server gives them.",
           "cab_d": "| Indicator | Source | Frequency | Since | Also by |", "espana": "Spain"},
}

NIVELES = {"comunidades": "comunidad", "provincias": "provincia", "municipios": "municipio",
           "media_ue": "media UE", "paises_ue": "países UE"}


def llamar(metodo, params=None):
    cuerpo = {"jsonrpc": "2.0", "id": 1, "method": metodo}
    if params is not None:
        cuerpo["params"] = params
    req = urllib.request.Request(URL, data=json.dumps(cuerpo).encode(), headers={
        **CABECERAS, "content-type": "application/json"})
    with urllib.request.urlopen(req, timeout=60) as r:
        d = json.load(r)
    if "error" in d:
        raise RuntimeError(f"Error del servidor en {metodo}")
    return d["result"]


def herramienta(nombre, args):
    res = llamar("tools/call", {"name": nombre, "arguments": args})
    texto = res["content"][0]["text"]
    if res.get("isError"):
        raise RuntimeError(f"Error de la herramienta {nombre}")
    return json.loads(texto)


def celda(texto):
    return escapar(texto).replace("|", "\\|").replace("\n", " ")


def bloque_herramientas(tools, idioma="es"):
    T = TEXTOS[idioma]
    grupos = GRUPOS_EN if idioma == "en" else GRUPOS
    por_nombre = {t["name"]: t for t in tools}
    temas = []
    if "datos_a_fondo" in por_nombre:
        enum = por_nombre["datos_a_fondo"]["inputSchema"]["properties"].get("tema", {}).get("enum", [])
        temas = [t.replace("_", " ") for t in enum]
    out = [T["herramientas"].format(n=len(tools)), ""]
    vistas = set()
    for grupo, lista in grupos:
        filas = []
        for nombre, desc in lista:
            if nombre not in por_nombre:
                continue
            vistas.add(nombre)
            if "{temas}" in desc:
                desc = desc.replace("{temas}", ", ".join(temas) if temas else T["temas"])
            filas.append(f"| `{nombre}` | {celda(desc)} |")
        if filas:
            out += [f"### {grupo}", "", T["cab_h"], "|---|---|", *filas, ""]
    otras = [t for t in tools if t["name"] not in vistas]
    if otras:
        out += [f"### {T['otras']}", "", T["cab_h"], "|---|---|"]
        for t in otras:
            desc = t["description"].split(". ")[0].rstrip(".") + "."
            if len(desc) > 220 or idioma == "en":
                desc = t.get("title") or desc[:217] + "..."
            out.append(f"| `{t['name']}` | {celda(desc)} |")
        out.append("")
    return "\n".join(out).rstrip()


def escapar(texto):
    exigir(not re.search(r"(?i)(?:github_pat_|ghp_[A-Za-z0-9]{20}|sk_live_|-----BEGIN .*PRIVATE KEY|[\w.+-]+@[\w.-]+\.[a-z]{2,})", str(texto)),
           "Contenido privado en el catálogo")
    return html.escape(str(texto), quote=False).replace("[", r"\[").replace("]", r"\]")


def exigir(condicion, mensaje):
    if not condicion:
        raise ValueError(mensaje)


def listar(tipo):
    elementos, cursores = [], set()
    params = {}
    while True:
        pagina = llamar(f"{tipo}/list", params)
        elementos.extend(pagina[tipo])
        cursor = pagina.get("nextCursor")
        if not cursor:
            break
        exigir(cursor not in cursores and len(cursores) < 100 and pagina[tipo], "Paginación incompleta")
        cursores.add(cursor)
        params = {"cursor": cursor}
    nombres = [x["name"] for x in elementos]
    exigir(nombres and len(set(nombres)) == len(nombres), f"Lista de {tipo} vacía o repetida")
    for x in elementos:
        claves = [x["name"], *x.get("inputSchema", {}).get("properties", {})]
        claves += [a["name"] for a in x.get("arguments", [])]
        exigir(all(re.fullmatch(r"[a-zA-Z0-9_.-]+", k) for k in claves), "Identificador inválido")
    return elementos


def datos_abiertos():
    req = urllib.request.Request("https://comovaespana.es/datos/indicadores.json", headers=CABECERAS)
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


def captura():
    indice = herramienta("buscar_indicadores", {})
    exigir(indice.get("version_catalogo") or indice.get("datos_actualizados"), "Catálogo sin fecha ni versión")
    tools, prompts = listar("tools"), listar("prompts")
    abiertos = datos_abiertos()
    referencia = {i["id"]: i for i in abiertos["indicators"]}
    exigir(0 < len(referencia) == len(abiertos["indicators"]) == abiertos["total"]
           == indice["total_indicadores"], "Totales inconsistentes")
    grupos, vistos = {}, set()
    for s in indice["secciones"]:
        sid = s["id"]
        exigir(sid not in grupos and s["indicadores"] > 0, "Sección vacía o repetida")
        grupo = grupos[sid] = []
        while len(grupo) < s["indicadores"]:
            pagina = herramienta("buscar_indicadores", {"seccion": sid, "limite": 100, "saltar": len(grupo)})
            exigir(pagina.get("version_catalogo") == indice.get("version_catalogo")
                   and pagina["encontrados"] == s["indicadores"] and pagina["indicadores"], "Sección incompleta")
            for item in pagina["indicadores"]:
                clave = item["id"]
                exigir(clave in referencia and clave not in vistos and re.fullmatch(r"[a-z0-9-]+", clave),
                       "Indicador ajeno o repetido")
                ref = referencia[clave]
                exigir(ref["section"] == sid and item["seccion"] == s["nombre"] and ref["name"] == item["nombre"]
                       and item["enlace"] == ref["url"] == f"https://comovaespana.es/indicador/{clave}/",
                       "No coinciden título, sección o enlace")
                grupo.append(item)
                vistos.add(clave)
        exigir(len(grupo) == s["indicadores"], "Demasiados indicadores en la sección")
    exigir(vistos == referencia.keys(), "Faltan indicadores")
    exigir(tools == listar("tools") and prompts == listar("prompts") and indice == herramienta("buscar_indicadores", {}),
           "Ha cambiado la publicación durante la lectura")
    return indice, grupos, tools, prompts


def bloque_datos(indice, por_seccion, idioma="es"):
    T = TEXTOS[idioma]
    en = idioma == "en"
    niv = NIVELES_EN if en else NIVELES
    out = [T["datos"].format(n=indice["total_indicadores"], s=len(indice["secciones"])), ""]
    for s in indice["secciones"]:
        filas = []
        for i in por_seccion[s["id"]]:
            niveles = ", ".join(niv.get(n, n) for n in i.get("tambien_por", [])) or T["espana"]
            frecuencia = i.get("frecuencia", "")
            if en:
                frecuencia = FRECUENCIAS_EN.get(frecuencia, frecuencia)
            filas.append(f"| [{celda(i['nombre'])}]({i['enlace']}) | {celda(i.get('fuente', ''))} | {celda(frecuencia)} | {celda(i.get('desde', ''))} | {celda(niveles)} |")
        nombre = SECCIONES_EN.get(s["id"], s["nombre"]) if en else s["nombre"]
        out += [f"<details><summary><b>{escapar(nombre)}</b> ({len(filas)})</summary>", "",
                T["cab_d"], "|---|---|---|---|---|", *filas, "", "</details>", ""]
    return "\n".join(out).rstrip()


def poner(texto, clave, contenido, en_linea=False):
    patron = re.compile(rf"(<!-- inicio:{clave} -->)(.*?)(<!-- fin:{clave} -->)", re.S)
    if not patron.search(texto):
        sys.exit(f"Falta la marca {clave} en el README ({clave})")
    relleno = contenido if en_linea else f"\n{contenido}\n"
    return patron.sub(lambda m: m.group(1) + relleno + m.group(3), texto)


def main():
    from actualizar_wiki import PAGINA, renderizar
    for intento in range(2):
        try:
            indice, por_seccion, tools, prompts = captura()
            break
        except (ValueError, KeyError, RuntimeError):
            if intento:
                raise
    total = indice["total_indicadores"]
    redondo = total // 10 * 10
    n_en = f"{redondo}+" if redondo < total else f"{total}"
    texto = README.read_text(encoding="utf-8")
    texto = poner(texto, "herramientas", bloque_herramientas(tools))
    texto = poner(texto, "datos", bloque_datos(indice, por_seccion))
    texto = poner(texto, "n_es", f"más de {redondo}" if redondo < total else f"{total}", en_linea=True)
    texto = poner(texto, "n_en", n_en, en_linea=True)
    texto = poner(texto, "h_en", str(len(tools)), en_linea=True)
    espanol = texto
    # La versión en inglés: mismas marcas, mismos datos.
    texto = README_EN.read_text(encoding="utf-8")
    texto = poner(texto, "herramientas", bloque_herramientas(tools, "en"))
    texto = poner(texto, "datos", bloque_datos(indice, por_seccion, "en"))
    texto = poner(texto, "n_en", n_en, en_linea=True)
    wiki = renderizar(tools, prompts)
    for pagina in (espanol, texto):
        enlaces = re.findall(r"\]\(https://comovaespana.es/indicador/([a-z0-9-]+)/\)", pagina.split("<!-- inicio:datos -->")[1].split("<!-- fin:datos -->")[0])
        exigir(enlaces == [i["id"] for grupo in por_seccion.values() for i in grupo], "Enlaces incompletos")
    for ruta, contenido in [(README, espanol), (README_EN, texto), (PAGINA, wiki)]:
        if ruta.read_text(encoding="utf-8") != contenido:
            ruta.write_text(contenido, encoding="utf-8")
    version = indice.get("version_catalogo", indice.get("datos_actualizados"))
    if re.fullmatch(r"[a-f0-9TZ:.+-]{1,48}", str(version)):
        print("Versión del catálogo", version)
    print(f"README y README.en al día: {len(tools)} herramientas, {total} indicadores")


if __name__ == "__main__":
    main()
