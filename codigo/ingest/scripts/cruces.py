"""Exploración editorial sin publicar. Uso y límites en docs/cruces.md."""
import os
import json
import math
from pathlib import Path

SERIES = Path(os.environ.get("DATA_DIR") or Path(__file__).resolve().parents[2] / "data") / "series"
UE = "EU27_2020"
PAISES = "AT BE BG CY CZ DE DK EE ES FI FR GR HR HU IE IT LT LU LV MT NL PL PT RO SE SI SK".split()


def leer(ruta):
    return json.loads(ruta.read_text(encoding="utf-8"))


def anual(puntos):
    valores = {}
    for p in puntos:
        t, v = p["t"], p["v"]
        if not (t.isdigit() and len(t) == 4) or int(t) in valores:
            raise ValueError(f"Periodo no anual o repetido: {t}")
        if v is not None and (type(v) not in (int, float) or not math.isfinite(v)):
            raise ValueError(f"Valor no válido en {t}")
        valores[int(t)] = v
    return valores


def vivienda(d):
    """JSON-stat del índice, nunca la tasa anual ni la media a largo plazo."""
    dim = d["dimension"]
    def indices(k):
        return dim[k]["category"]["index"]
    if (d["id"] != ["freq", "unit", "geo", "time"] or indices("freq") != {"A": 0}
            or indices("unit") != {"PTIR_I25": 0} or d["source"] != "ESTAT"
            or "price-to-income" not in d["label"].lower()):
        raise ValueError("Se necesita tipsho60 anual, solo PTIR_I25")
    datos, marcas = {}, {}
    for geo, i in indices("geo").items():
        codigo = "GR" if geo == "EL" else geo
        if codigo not in PAISES + [UE, "EA21"]:
            continue
        puntos = []
        for t, j in indices("time").items():
            k = str(i * d["size"][-1] + j)
            puntos.append({"t": t, "v": d["value"].get(k)})
            if k in d.get("status", {}):
                marcas.setdefault(codigo, {})[int(t)] = d["status"][k]
        datos[codigo] = anual(puntos)
    return datos, {"nombre": "Precio de la vivienda frente a ingresos por habitante",
                   "serie": "tipsho60 · A · PTIR_I25", "actualizacion": d["updated"], "marcas": marcas,
                   "fuente": "https://ec.europa.eu/eurostat/databrowser/product/page/tipsho60",
                   "aviso": "Índice de evolución relativa. No mide cuotas hipotecarias ni niveles de precios."}


def comparar(datos, inicio, fin, indice=False):
    filas = {}
    for geo in PAISES + [UE, "EA21"]:
        serie = datos.get(geo, {})
        a, b = serie.get(inicio), serie.get(fin)
        if a is None or b is None or (indice and min(a, b) <= 0):
            continue
        cambio = (b / a - 1) * 100 if indice else b - a
        filas[geo] = {"inicio": a, "fin": b, "cambio": round(cambio, 10)}
    if "ES" not in filas or UE not in filas:
        return None
    es = filas["ES"]["cambio"]
    faltan = [p for p in PAISES if p not in filas]
    return {"desde": inicio, "hasta": fin, "unidad_cambio": "%" if indice else "pp",
            "es_menos_ue_pp": round(es - filas[UE]["cambio"], 10), "filas": filas,
            "puesto_es_por_mayor_aumento": 1 + sum(filas[p]["cambio"] > es for p in PAISES if p in filas),
            "n_paises": len(PAISES) - len(faltan), "sin_datos": faltan}


def senales(ficha, sentido, minimo):
    es, ue = (ficha["filas"][k] for k in ("ES", UE))
    delta, distancia = es["cambio"], ficha["es_menos_ue_pp"]
    signo = 1 if sentido == "up" else -1
    etiquetas = []
    if abs(delta) >= minimo and abs(ue["cambio"]) >= minimo and delta * ue["cambio"] < 0:
        etiquetas.append("sentidos_opuestos_es_ue")
    if signo * delta >= minimo and signo * distancia <= -minimo:
        etiquetas.append("mejora_menor_que_ue")
    if ficha["unidad_cambio"] == "pp" and signo * distancia >= minimo and signo * (ue["fin"] - es["fin"]) >= minimo:
        etiquetas.append("recorta_distancia_sigue_detras")
    if ficha["unidad_cambio"] == "%" and abs(distancia) >= minimo:
        etiquetas.append("diferencia_de_crecimiento")
    return etiquetas


def cruzar(total, grupo, minimo):
    if (total["desde"], total["hasta"]) != (grupo["desde"], grupo["hasta"]) or any(
            x["unidad_cambio"] != "pp" for x in (total, grupo)):
        raise ValueError("Periodos o unidades incompatibles")
    brechas = {}
    for geo in ("ES", UE):
        t, g = total["filas"][geo], grupo["filas"][geo]
        brechas[geo] = {k: round(g[k] - t[k], 10) for k in ("inicio", "fin", "cambio")}
    a, b = (x["filas"]["ES"]["cambio"] for x in (total, grupo))
    return {"grupo_menos_total_pp": brechas, "sentidos_opuestos_es": a*b < 0 and min(abs(a), abs(b)) >= minimo}
