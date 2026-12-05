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
import json
import re
import sys
import urllib.request
from pathlib import Path

URL = "https://comovaespana.es/mcp"
README = Path(__file__).resolve().parent.parent / "README.md"

# Lo que hace cada herramienta, dicho para una persona y por grupos.
# Una herramienta nueva que no esté aquí sale en «Otras» con su título.
GRUPOS = [
    ("Indicadores y territorios", [
        ("resumen_de_espana", "Las cifras principales de España (o de una sección) con su último dato, su cambio en un año y lo último publicado. El punto de partida para «¿cómo va España?»."),
        ("buscar_indicadores", "Busca entre los indicadores y devuelve su identificador, último dato, fuente y a qué niveles existe (comunidad, provincia, municipio, UE)."),
        ("consultar_indicador", "Último dato, serie histórica, máximo y mínimo, récords sin causas, media de la UE, código de la serie de origen, estado provisional o definitivo, revisiones y gráfica."),
        ("consultar_territorio", "La ficha de cualquier municipio, provincia o comunidad, con el dato de España al lado; en los municipios también las cuentas del ayuntamiento y si es zona tensionada."),
        ("comparar_territorios", "Clasificación de comunidades, provincias o los 27 países de la UE según un indicador."),
        ("proximas_publicaciones", "Qué datos oficiales salen en los próximos días y a qué hora (INE, Banco de España, SEPE, Seguridad Social)."),
        ("ultimos_datos", "Lo publicado en los últimos días; con `territorio`, los datos nuevos de un lugar."),
        ("informes_de_organismos", "Calendario y últimos informes del Banco de España, BCE, OCDE, FMI, Comisión Europea, AIReF, CNMC y Funcas, explicados y con los datos oficiales al lado."),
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
        ("calculadoras", "Cuánto ha subido la vida, sueldo frente a precios, cuota de la hipoteca y años de sueldo para un piso."),
        ("calcular_tu_inflacion", "La inflación de un hogar con su propia cesta, por provincia o comunidad."),
        ("parametros_oficiales", "Salario mínimo, IPREM, IRAV, IRPH, interés legal, pensiones, IVA, butano y gas, con la norma y el enlace al BOE."),
    ]),
    ("Para entender y citar", [
        ("glosario", "Qué significa cada término: tasa de paro, IPC, déficit, prima de riesgo..."),
        ("sobre_los_datos", "Método, licencia, fuentes, fe de erratas, revisiones de las fuentes y contacto."),
        ("search", "Búsqueda general, para los conectores de investigación (ChatGPT)."),
        ("fetch", "El documento completo de un resultado de `search`."),
    ]),
]

NIVELES = {"comunidades": "comunidad", "provincias": "provincia", "municipios": "municipio",
           "media_ue": "media UE", "paises_ue": "países UE"}


def llamar(metodo, params=None):
    cuerpo = {"jsonrpc": "2.0", "id": 1, "method": metodo}
    if params is not None:
        cuerpo["params"] = params
    req = urllib.request.Request(URL, data=json.dumps(cuerpo).encode(), headers={
        "content-type": "application/json", "accept": "application/json",
        "user-agent": "como-va-espana-mcp-readme/1.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        d = json.load(r)
    if "error" in d:
        raise RuntimeError(f"{metodo}: {d['error']}")
    return d["result"]


def herramienta(nombre, args):
    res = llamar("tools/call", {"name": nombre, "arguments": args})
    texto = res["content"][0]["text"]
    if res.get("isError"):
        raise RuntimeError(f"{nombre}: {texto}")
    return json.loads(texto)


def celda(texto):
    return texto.replace("|", "\\|").replace("\n", " ")


def bloque_herramientas(tools):
    por_nombre = {t["name"]: t for t in tools}
    temas = []
    if "datos_a_fondo" in por_nombre:
        enum = por_nombre["datos_a_fondo"]["inputSchema"]["properties"].get("tema", {}).get("enum", [])
        temas = [t.replace("_", " ") for t in enum]
    out = [f"{len(tools)} herramientas, todas de solo lectura y con título. El asistente elige cuál usar; no hace falta saber sus nombres.", ""]
    vistas = set()
    for grupo, lista in GRUPOS:
        filas = []
        for nombre, desc in lista:
            if nombre not in por_nombre:
                continue
            vistas.add(nombre)
            if "{temas}" in desc:
                desc = desc.replace("{temas}", ", ".join(temas) if temas else "población, alquiler, inflación, electricidad y más")
            filas.append(f"| `{nombre}` | {celda(desc)} |")
        if filas:
            out += [f"### {grupo}", "", "| Herramienta | Qué hace |", "|---|---|", *filas, ""]
    otras = [t for t in tools if t["name"] not in vistas]
    if otras:
        out += ["### Otras", "", "| Herramienta | Qué hace |", "|---|---|"]
        for t in otras:
            desc = t["description"].split(". ")[0].rstrip(".") + "."
            if len(desc) > 220:
                desc = t.get("title") or desc[:217] + "..."
            out.append(f"| `{t['name']}` | {celda(desc)} |")
        out.append("")
    return "\n".join(out).rstrip()


def indicadores_de(seccion):
    """Todos los indicadores de una sección, de 100 en 100 con `saltar`."""
    lista, vistos = [], set()
    while True:
        datos = herramienta("buscar_indicadores", {"seccion": seccion, "limite": 100, "saltar": len(lista)})
        nuevos = [i for i in datos.get("indicadores", []) if i["id"] not in vistos]
        lista += nuevos
        vistos.update(i["id"] for i in nuevos)
        if len(lista) >= datos.get("encontrados", 0):
            return lista
        if not nuevos:
            raise RuntimeError(f"La sección {seccion} tiene {datos.get('encontrados')} indicadores y solo se han podido leer {len(lista)}")


def bloque_datos(indice):
    out = [f"**{indice['total_indicadores']} indicadores** en {len(indice['secciones'])} secciones. Pulsa en una sección para ver sus indicadores, su fuente oficial, cada cuánto se publican, desde cuándo hay serie y a qué niveles se dan. Cada nombre enlaza a su ficha en la web, con el último dato y su periodo.", ""]
    for s in indice["secciones"]:
        filas = []
        for i in indicadores_de(s["id"]):
            niveles = ", ".join(NIVELES.get(n, n) for n in i.get("tambien_por", [])) or "España"
            filas.append(f"| [{celda(i['nombre'])}]({i['enlace']}) | {celda(i.get('fuente', ''))} | {i.get('frecuencia', '')} | {i.get('desde', '')} | {niveles} |")
        out += [f"<details><summary><b>{s['nombre']}</b> ({len(filas)})</summary>", "",
                "| Indicador | Fuente | Frecuencia | Desde | También por |", "|---|---|---|---|---|", *filas, "", "</details>", ""]
    return "\n".join(out).rstrip()


def poner(texto, clave, contenido, en_linea=False):
    patron = re.compile(rf"(<!-- inicio:{clave} -->)(.*?)(<!-- fin:{clave} -->)", re.S)
    if not patron.search(texto):
        sys.exit(f"Falta la marca {clave} en el README")
    relleno = contenido if en_linea else f"\n{contenido}\n"
    return patron.sub(lambda m: m.group(1) + relleno + m.group(3), texto)


def main():
    tools = llamar("tools/list")["tools"]
    indice = herramienta("buscar_indicadores", {})
    total = indice["total_indicadores"]
    redondo = total // 10 * 10
    texto = README.read_text(encoding="utf-8")
    texto = poner(texto, "herramientas", bloque_herramientas(tools))
    texto = poner(texto, "datos", bloque_datos(indice))
    texto = poner(texto, "n_es", f"más de {redondo}" if redondo < total else f"{total}", en_linea=True)
    texto = poner(texto, "n_en", f"{redondo}+" if redondo < total else f"{total}", en_linea=True)
    texto = poner(texto, "h_en", str(len(tools)), en_linea=True)
    README.write_text(texto, encoding="utf-8")
    print(f"README al día: {len(tools)} herramientas, {total} indicadores")


if __name__ == "__main__":
    main()
