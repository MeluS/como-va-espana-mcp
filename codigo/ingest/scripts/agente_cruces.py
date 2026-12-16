"""Motor editorial determinista. Misma salida para Astro, el MCP, los informes y la difusión."""
import argparse
from datetime import date
import hashlib
import json
from urllib.parse import urlparse

from cruces import UE, PAISES, SERIES, anual, comparar, leer, vivienda
from lecturas import redactar, archivo
from pares import DEFINICIONES
from descubrir_cruces import investigar, redactar_descubrimiento

ARCHIVO = SERIES.parent / "europa/informes-cruces.json"

FORMULAS = {
    "par": "Cambio de cada serie por separado, valor final menos inicial. Cada una conserva su propia base.",
    "resta": "Primera serie menos segunda serie en cada año. Después se resta el resultado inicial al final.",
    "suma": "Suma de ambas series en cada año. Después se resta el resultado inicial al final.",
    "ratio": "Primera serie dividida por la segunda y multiplicada por 100. Se compara el porcentaje final con el inicial.",
    "indice": "100 × (índice final / índice inicial − 1). Eurostat divide el índice de precios de vivienda por la renta disponible bruta ajustada de los hogares por habitante.",
}
LIMITES = {
    "infancia": "Los menores de 18 años también forman parte del total. Se mide riesgo de pobreza o exclusión social (AROPE).",
    "mayores": "El total incluye a las personas de 65 años y más. Se mide riesgo de pobreza o exclusión social (AROPE).",
    "precio-frente-a-ingresos": "Una subida indica deterioro de la accesibilidad relativa de compra. No mide la cuota hipotecaria ni permite ordenar países por precio.",
    "vida-saludable": "Estimación al nacer basada en las condiciones del año, sin seguimiento individual.",
    "migracion": "El saldo migratorio incluye ajustes estadísticos. Las tasas se publican redondeadas.",
    "gasto-estudiante": "Euros corrientes. El promedio también incluye a los universitarios.",
    "alquiler-nacionalidad": "Población de 18 años y más. La nacionalidad se define respecto a cada país.",
    "saldo-primario": "Aproximación con el saldo público y el gasto en intereses de dos tablas redondeadas.",
    "nacimientos": "La tasa de mortalidad depende de la estructura por edad. Las cifras se publican redondeadas.",
}
MARCAS = {"b": "ruptura", "d": "definición distinta", "p": "provisional", "e": "estimación",
          "u": "fiabilidad baja", "i": "ver metadatos", "f": "previsión"}
NOMBRES = {"ES": "España", UE: "UE-27", "EA21": "Zona euro (21)"}


def fuente(k, catalogo):
    if k == "tipsho60":
        datos, info = vivienda(leer(SERIES.parent / "europa/tipsho60.json"))
        return datos, info["marcas"], {"id": k, "nombre": info["nombre"], "unidad": "índice 2025 = 100",
                                       "serie": info["serie"], "url": info["fuente"]}
    m = catalogo[k]
    paises = leer(SERIES / f"{k}.paises.json")
    ue = leer(SERIES / f"{k}.eu.json")
    ref = m["series_eu"][0]
    if (paises["id"] != k or ue["id"] != k or m["frequency"] != "anual" or
            ref["org"] != "Eurostat" or urlparse(ref["url"]).hostname != "ec.europa.eu"):
        raise ValueError(f"{k} sin ficha europea anual validada")
    datos, marcas = {}, {}
    for serie in paises["countries"] + [dict(ue, code=UE)]:
        pais = serie["code"]
        if pais not in PAISES + [UE]:
            continue
        if pais in datos:
            raise ValueError(f"País duplicado {pais} en {k}")
        if pais != UE:
            NOMBRES[pais] = serie["name"]
        datos[pais] = anual(serie["points"])
        marcas[pais] = {}
        for p in serie["points"]:
            marca = p.get("marca_eurostat") or p.get("s") or (serie.get("estado") or {}).get(p["t"])
            if marca:
                marcas[pais][int(p["t"])] = marca
    tabla = ref["code"].split()[0]
    return datos, marcas, {"id": k, "nombre": m["name"], "unidad": m["unit"],
                           "serie": ref["code"].replace("geo=EU27_2020", "geo=país o UE27_2020"),
                           "url": "https://ec.europa.eu/eurostat/databrowser/product/page/" + tabla}


def calcular(op, a, b):
    if a is None or b is None or (op == "ratio" and b <= 0):
        return None
    if op == "ratio":
        return 100 * a / b
    if op == "resta":
        return round(a - b, 10)
    if op == "suma":
        return round(a + b, 10)
    raise ValueError(op)


def cambios(u):
    if u.startswith("%"):
        return "pp"
    if u == "UE = 100":
        return "puntos de índice"
    return u


def cifra(x, unidad):
    dec = 3 if abs(x) < .1 else 2
    valor = f"{x:+.{dec}f}".rstrip("0").rstrip(".").replace(".", ",") if x else "0"
    return f"{valor} {unidad}"


def avisos(marcas, geo, desde, hasta):
    notas = set()
    for por_pais in marcas:
        for t, m in por_pais.get(geo, {}).items():
            if desde <= t <= hasta:
                texto = ", ".join(MARCAS.get(c, c) for c in m) if len(m) <= 3 else m
                notas.add(f"{t} · {texto}")
    return sorted(notas)


def analizar(definicion, fuentes, hoy, catalogo, descubrimiento=None):
    tema, id_, pregunta, a, b, op = definicion
    partes = [fuentes[k] for k in (a, b) if k]
    series, marcas, refs = zip(*partes)
    comun = set.intersection(*[{t for t, x in s.get(p, {}).items() if x is not None}
                                for s in series for p in ("ES", UE)])
    if len(comun) < 2:
        return None
    fin = max(comun)
    u = refs[0]["unidad"]
    if op in ("resta", "suma", "ratio"):
        if u != refs[1]["unidad"] and (u, refs[1]["unidad"]) not in {("‰", "por 1.000 habitantes"), ("euros por estudiante al año", "euros por alumno al año")}:
            raise ValueError(f"Unidades incompatibles en {id_}")
        if id_ == "nacimientos":
            u = "por 1.000 habitantes"
        if op == "ratio":
            u = "%"
    unidad = "%" if op == "indice" else cambios(u)
    ejes = list(series)
    if op not in ("indice", "par"):
        calculado = {p: {t: calcular(op, *(s.get(p, {}).get(t) for s in series)) for t in comun}
                     for p in PAISES + [UE]}
        ejes.append(calculado)
    ventanas = []
    inicios = {fin - 5, fin - 3, fin - 1}
    if not descubrimiento:
        inicios.add(2018)
    for inicio in sorted(inicios):
        if inicio >= fin or inicio not in comun:
            continue
        cuentas = [comparar(s, inicio, fin, op == "indice") for s in ejes]
        if None in cuentas:
            continue
        filas = {}
        for geo in PAISES + [UE, "EA21"]:
            if not all(geo in f["filas"] for f in cuentas):
                continue
            valores = [f["filas"][geo] for f in cuentas]
            alertas = avisos(marcas, geo, inicio, fin)
            filas[geo] = {"valores": valores, "avisos": alertas}
        ventanas.append({"desde": inicio, "hasta": fin, "filas": filas,
                         "faltan": [p for p in PAISES if p not in filas]})
    if not ventanas:
        return None
    principal = ventanas[0]
    # Se evita clasificar como mejor o peor un cambio sin dirección de bienestar definida.
    es, eu = [principal["filas"][geo]["valores"] for geo in ("ES", UE)]
    inicio = principal["desde"]
    periodo = f"{inicio}–{fin}"
    senales = []
    if b and es[0]["cambio"] * es[1]["cambio"] < 0:
        senales.append("Las dos series cambian en sentidos opuestos")
    if any(v["cambio"] * w["cambio"] < 0 for v, w in zip(es, eu)):
        senales.append("España y la UE difieren en la dirección del cambio")
    if any(x["cambio"] * y["cambio"] < 0 for x, y in zip(es, ventanas[-1]["filas"]["ES"]["valores"])):
        senales.append("El sentido cambia al acortar el periodo")
    if op == "indice":
        if abs(es[0]["cambio"] - eu[0]["cambio"]) >= .5:
            senales.append("El ritmo de cambio difiere en al menos medio punto")
        titular = f'Precio frente a ingresos en {periodo}. España {cifra(es[0]["cambio"], unidad)} y UE-27 {cifra(eu[0]["cambio"], unidad)}.'
    else:
        titular = f"España, {periodo}. " + ". ".join(
            f'{r["nombre"]} {cifra(x["cambio"], cambios(r["unidad"]))}' for r, x in zip(refs, es)) + "."
    alertas = [f"{NOMBRES[g]} · {nota}" for g in ("ES", UE) for nota in principal["filas"][g]["avisos"]]
    if any("ruptura" in nota or "definición distinta" in nota for nota in alertas):
        alertas.insert(0, "La forma de medir ha cambiado o hay diferencias de definición")
    if fin < hoy.year - 1:
        alertas.append(f"Último año común disponible, {fin}")
    if fin - 1 not in comun:
        alertas.append("Falta el año anterior para comprobar el cambio reciente")
    if any(max(t for t,x in s[g].items() if x is not None) > fin for s in series for g in ("ES", UE)):
        alertas.append("Alguna serie ya dispone de datos posteriores")
    if op == "par":
        comparacion = "UE-27, en el mismo orden. " + " y ".join(
            cifra(x["cambio"], cambios(r["unidad"])) for r, x in zip(refs, eu)) + "."
    else:
        resultado = {"indice": "El índice", "resta": "La diferencia", "suma": "La suma", "ratio": "La proporción"}[op]
        comparacion = (f'{resultado} varió {cifra(es[-1]["cambio"], unidad)} en España '
                       f'y {cifra(eu[-1]["cambio"], unidad)} en la UE-27.')
    reciente = ventanas[-1]
    lectura = f'{reciente["desde"]}–{fin} en España. ' + " y ".join(
        cifra(x["cambio"], cambios(r["unidad"]) if b else "%")
        for r, x in zip(refs, reciente["filas"]["ES"]["valores"])) + "."
    salida = dict(comparacion=comparacion, reciente=lectura, id=id_, tema=tema, pregunta=pregunta, titular=titular, periodo=periodo, hasta=fin,
                  href=f"/detras-del-dato/{id_}/", operacion=op, formula=FORMULAS[op], fuentes=list(refs),
                  limite=LIMITES.get(id_, "La comparación describe cambios y no permite inferir causas."),
                  avisos=alertas, senales=senales, unidad=u, unidad_cambio=unidad, ventanas=ventanas)
    if descubrimiento:
        redactar_descubrimiento(salida, descubrimiento, catalogo)
    else:
        salida.update(redactar(salida, catalogo))
    salida["huella"] = hashlib.sha256(json.dumps(salida, sort_keys=True).encode()).hexdigest()[:16]
    return salida


def ejecutar(hoy=None, ruta=ARCHIVO):
    hoy = hoy or date.today()
    if len(DEFINICIONES) != 50 or len({d[1] for d in DEFINICIONES}) != len(DEFINICIONES):
        raise ValueError("Se necesitan 50 identificadores distintos")
    catalogo = {m["id"]: m for m in leer(SERIES.parent / "catalog.json")}
    claves = sorted({k for d in DEFINICIONES for k in d[3:5] if k})
    fuentes = {k: fuente(k, catalogo) for k in claves}
    fichas, sin_datos = [], []
    for d in DEFINICIONES:
        ficha = analizar(d, fuentes, hoy, catalogo)
        if ficha:
            fichas.append(ficha)
        else:
            sin_datos.append({"id": d[1], "pregunta": d[2]})
    nuevas, revision = investigar(catalogo, fuentes, DEFINICIONES, hoy, fuente)
    for d, evidencia in nuevas:
        fichas.append(analizar(d, fuentes, hoy, catalogo, evidencia))
    # Una revisión o un cambio de año puede dejar un cruce sin señal.
    # Se conserva su URL con la última evidencia, fuera de la rotación y la difusión.
    actuales = {f["id"] for f in fichas}
    if ruta.exists():
        for id_, versiones in leer(ruta)["informes"].items():
            if id_ not in actuales and versiones and "ficha" in versiones[-1]:
                anterior = versiones[-1]["ficha"]
                fichas.append(dict(anterior, archivado=True, tipo="Informe de archivo", senales=[],
                                    avisos=["Edición histórica. El cruce ya no está en la selección actual."]))
    fichas.sort(key=lambda f: (bool(f["avisos"]), -f["hasta"], -len(f["senales"]), f["id"]))
    candidatas = [f for f in fichas if f["senales"] and not f["avisos"]]
    destacada = candidatas[hoy.toordinal() % len(candidatas)]["id"] if candidatas else None
    return {"destacada": destacada, "fichas": fichas, "sin_datos": sin_datos, "paises": NOMBRES, "investigacion": revision,
            "metodo": "Eurostat. El agregado oficial de la UE-27 incluye España. Los cambios son descriptivos. "
                      "Las señales comparan el sentido de los cambios y no prueban causalidad ni significación estadística."}


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--informe", action="store_true")
    cli.add_argument("--archivar", action="store_true")
    args = cli.parse_args()
    datos = ejecutar()
    datos["historial"] = archivo(datos, ARCHIVO, args.archivar)
    # El archivo persistente conserva la evidencia. La web y el MCP solo cargan resúmenes históricos.
    datos["historial"] = {k: [{c:x[c] for c in ("fecha","periodo","conclusion","explicacion","matiz","avisos")}
                               for x in versiones] for k,versiones in datos["historial"].items()}
    if args.informe:
        print("# Detrás del dato\n\n" + datos["metodo"])
        revision = datos["investigacion"]
        print(f'\n## Investigación automática\n\n{revision["indicadores"]} indicadores, {revision["pares"]} pares evaluados.')
        for motivo, n in revision["descartes"].items():
            print(f"- {n} descartados por {motivo}")
        if revision["omitidas"]:
            print("- Sin serie europea válida para explorar", ", ".join(revision["omitidas"]))
        if not revision["seleccionados"]:
            print("Ningún cruce nuevo supera los controles.")
        for f in datos["fichas"]:
            if f.get("archivado"):
                continue
            if f.get("descubrimiento"):
                print(f'\n**Selección automática** · {f["descubrimiento"]["criterio"]}')
            print(f'\n## [{f["pregunta"]}](https://comovaespana.es{f["href"]})\n\n{f["conclusion"]} {f["explicacion"]} {f["matiz"]}\n')
            for n in f["senales"] + f["avisos"]:
                print("-", n)
        for falta in datos["sin_datos"]:
            print("Sin periodo común para", falta["id"])
    else:
        print(json.dumps(datos, ensure_ascii=False, separators=(",", ":"), allow_nan=False))
