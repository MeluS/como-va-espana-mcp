"""Verificador independiente del generador JS. Solo datos públicos. Python estándar."""
import argparse
import csv
import hashlib
import io
import json
import os
import re
import tempfile
import time
import urllib.request
from datetime import datetime, timezone
from decimal import Decimal
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

SITIO = "https://comovaespana.es"
MANIFIESTO = "/datos/integridad.json"
WEB = "/datos/indicadores.json"
MCP = "/mcp-datos/indice.json"
APOYO = {WEB, MCP, "/datos/indicadores.csv", "/mcp-datos/previsiones.json",
         "/mcp-datos/panorama.json", "/mcp-datos/informes.json"}
LIMITE = 32 * 1024 * 1024


def exigir(condicion, mensaje):
    if not condicion:
        raise ValueError(mensaje)


def sha(datos):
    return hashlib.sha256(datos).hexdigest()


def unico(pares):
    objeto = dict(pares)
    exigir(len(objeto) == len(pares), "Clave JSON repetida")
    return objeto


def leer(datos):
    return json.loads(datos, object_pairs_hook=unico, parse_float=Decimal)


def inventario(datos, referencia):
    exigir(sha(datos) == referencia, "La huella del manifiesto no coincide")
    m = leer(datos)
    exigir(m["formato"] == 1 and re.fullmatch("[a-f0-9]{20}", m["catalogo"]), "Formato")
    a = m["archivos"]
    exigir(APOYO < a.keys(), "Inventario incompleto")
    for ruta, ficha in a.items():
        exigir(ruta in APOYO or re.fullmatch(r"/datos/(historial/)?[a-z0-9-]+(\.[a-z]+)?\.(csv|json)", ruta),
               "Ruta no permitida")
        exigir(type(ficha["bytes"]) is int and 0 < ficha["bytes"] <= LIMITE
               and re.fullmatch("[a-f0-9]{64}", ficha["sha256"]), ruta)
    return m


def comprobar(m, ruta, datos):
    f = m["archivos"][ruta]
    exigir(len(datos) == f["bytes"] and sha(datos) == f["sha256"], "Descarga alterada " + ruta)
    return datos


def cruzar(m, obtener):
    web = leer(obtener(WEB))
    mcp = leer(obtener(MCP))
    por_id = {i["id"]: i for i in mcp["ind"]}
    exigir(m["catalogo"] == mcp["version_catalogo"], "Versión del MCP")
    exigir(0 < web["total"] == len(web["indicators"]) == len(por_id) == len(mcp["ind"]), "Total")
    exigir(por_id.keys() == mcp["sha256_json"].keys(), "Mapa de huellas")
    rutas = APOYO.copy()
    for x in web["indicators"]:
        i = x["id"]
        exigir(re.fullmatch("[a-z0-9-]+", i) and i in por_id, "Indicador ausente o duplicado")
        y = por_id.pop(i)
        exigir([x["name"], x["source"], [x["last"]["t"], x["last"]["v"]]] ==
               [y["n"], y["src"], y["last"]], i)
        base = "/datos/" + i
        exigir(mcp["sha256_json"][i] == m["archivos"][base + ".json"]["sha256"], i)
        exigir({"json", "csv", "history_json"} <= x["files"].keys(), i)
        for k, url in x["files"].items():
            ruta = ("/datos/historial/" + i + ".json" if k == "history_json"
                    else base + "." + k.replace("_", "."))
            exigir(url == SITIO + ruta and ruta not in rutas, i)
            rutas.add(ruta)
    exigir(rutas == m["archivos"].keys(), "Rutas ausentes o sobrantes")
    return web["indicators"]


def periodos(x, obtener):
    base = "/datos/" + x["id"]
    serie = leer(obtener(base + ".json"))
    historial = leer(obtener("/datos/historial/" + x["id"] + ".json"))
    exigir(historial["id"] == serie["id"] == x["id"], base)
    texto = io.StringIO(obtener(base + ".csv").decode("utf-8-sig"))
    exigir(texto.readline().startswith("#"), base)
    filas = csv.DictReader(texto)
    puntos = serie["points"]
    exigir(len(puntos) == x["points"] > 0, base)
    anterior = ""
    for p, fila in zip(puntos, filas, strict=True):
        exigir(anterior < p["t"] == fila["periodo"] and p["v"] == Decimal(
            fila["valor"] if "valor" in fila else fila["espana"]), base + " " + p["t"])
        anterior = p["t"]
    exigir([anterior, puntos[-1]["v"]] == [x["last"]["t"], x["last"]["v"]], base)
    return len(puntos)


def local(raiz, ruta):
    archivo = raiz / ruta[1:]
    exigir(archivo.resolve() == archivo and archivo.is_file() and archivo.stat().st_size <= LIMITE, ruta)
    return archivo.read_bytes()


def guardar(raiz, destino, referencia):
    datos = local(raiz, MANIFIESTO)
    m = inventario(datos, referencia)
    with ZipFile(destino, "x", ZIP_DEFLATED, compresslevel=1) as z:
        z.writestr(MANIFIESTO[1:], datos)
        for ruta in m["archivos"]:
            z.writestr(ruta[1:], comprobar(m, ruta, local(raiz, ruta)))


def restaurar(origen, destino, referencia):
    # Solo se publica la carpeta tras validar el último periodo. La reserva
    # exclusiva impide reutilizar por accidente un directorio ya existente.
    with tempfile.TemporaryDirectory(dir=destino.parent) as carpeta:
        temporal = Path(carpeta).resolve() / "archivos"
        resultado = extraer(origen, temporal, referencia)
        destino.mkdir(mode=0o700)
        temporal.replace(destino)
        return resultado


def extraer(origen, destino, referencia):
    # Directorio nuevo. No se extraen nombres ni atributos del ZIP.
    with ZipFile(origen) as z:
        exigir(z.getinfo(MANIFIESTO[1:]).file_size <= LIMITE, "Manifiesto demasiado grande")
        datos = z.read(MANIFIESTO[1:])
        m = inventario(datos, referencia)
        nombres = [MANIFIESTO[1:]] + [ruta[1:] for ruta in m["archivos"]]
        exigir(sorted(z.namelist()) == sorted(nombres), "Contenido inesperado en la copia")
        destino.mkdir(mode=0o700)
        for ruta, ficha in m["archivos"].items():
            exigir(z.getinfo(ruta[1:]).file_size == ficha["bytes"], ruta)
            archivo = destino / ruta[1:]
            archivo.parent.mkdir(parents=True, exist_ok=True)
            archivo.write_bytes(comprobar(m, ruta, z.read(ruta[1:])))
        (destino / MANIFIESTO[1:]).write_bytes(datos)
    for ruta in m["archivos"]:
        comprobar(m, ruta, local(destino, ruta))
    def obtener(ruta):
        return local(destino, ruta)

    series = cruzar(m, obtener)
    total = sum(periodos(x, obtener) for x in series)
    return f'{len(nombres)-1} archivos restaurados, {len(series)} series, {total} puntos nacionales'


class SinRedireccion(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def descargar(ruta, carga=None):
    req = urllib.request.Request(SITIO + ruta, data=carga, headers={
        "Accept-Encoding": "identity", "Accept": "application/json" if carga else "*/*",
        "Content-Type": "application/json", "User-Agent": "comovaespana-entrega/1"})
    with urllib.request.build_opener(SinRedireccion).open(req, timeout=25) as r:
        datos = r.read(LIMITE + 1)
        exigir(r.status == 200 and len(datos) <= LIMITE, ruta)
        return datos


def muestra():
    rev = leer(descargar("/revision.json"))
    m = inventario(descargar(MANIFIESTO), rev["integridad"])
    exigir(m["catalogo"] == rev["catalogo"], "Catálogo de publicación")
    def obtener(ruta):
        return comprobar(m, ruta, descargar(ruta))
    series = cruzar(m, obtener)
    for ruta in sorted(APOYO - {WEB, MCP}):
        obtener(ruta)
    dia = datetime.now(timezone.utc).date().toordinal()
    ids = sorted(series, key=lambda x: x["id"])
    seleccion = [ids[(dia * 5 + j) % len(ids)] for j in range(min(5, len(ids)))]
    for x in seleccion:
        periodos(x, obtener)
        i = x["id"]
        peticion = {"jsonrpc": "2.0", "id": 1, "method": "tools/call",
                    "params": {"name": "consultar_indicador", "arguments": {"indicador": i, "max_puntos": 1}}}
        res = leer(descargar("/mcp", json.dumps(peticion).encode()))["result"]
        exigir(not res.get("isError"), i)
        dato = leer(res["content"][0]["text"])
        exigir(dato["integridad"]["sha256_json"] == m["archivos"]["/datos/" + i + ".json"]["sha256"]
               and dato["integridad"]["version_catalogo"] == m["catalogo"]
               and dato["ultimo_dato"]["periodo"] == x["last"]["t"]
               and dato["ultimo_dato"]["valor"] == x["last"]["v"], i)
    exigir(rev == leer(descargar("/revision.json")), "Publicación en curso")
    return (f'{len(ids)} indicadores, {len(m["archivos"])} rutas, muestra web y MCP '
            + ", ".join(x["id"] for x in seleccion) + " · SHA-256 " + rev["integridad"])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("modo", choices=["ensayo", "guardar", "restaurar", "produccion"])
    parser.add_argument("--dist", type=Path, default=Path("web/dist"))
    parser.add_argument("--zip", type=Path)
    parser.add_argument("--destino", type=Path)
    parser.add_argument("--sha256")
    args = parser.parse_args()
    inicio = time.monotonic()
    raiz = args.dist.resolve()
    if args.modo == "produccion":
        try:
            resultado = muestra()
        except (OSError, ValueError, KeyError) as error:
            print("Primer intento fallido", error, flush=True)
            time.sleep(20)
            resultado = muestra()
    elif args.modo == "restaurar":
        if not (args.zip and args.destino and args.sha256):
            parser.error("Se necesitan --zip, --destino y --sha256")
        resultado = restaurar(args.zip, args.destino.absolute(), args.sha256)
    else:
        referencia = leer(local(raiz, "/revision.json"))["integridad"]
        if args.modo == "guardar":
            if not args.zip:
                parser.error("Se necesita --zip")
            guardar(raiz, args.zip, referencia)
            resultado = "Copia guardada"
        else:
            with tempfile.TemporaryDirectory() as carpeta:
                tmp = Path(carpeta).resolve()
                guardar(raiz, tmp / "datos.zip", referencia)
                resultado = restaurar(tmp / "datos.zip", tmp / "copia", referencia)
        resultado += " · SHA-256 " + referencia
    linea = f"{resultado} · {time.monotonic()-inicio:.1f} s"
    print(linea)
    if os.getenv("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as salida:
            print(linea, file=salida)


if __name__ == "__main__":
    main()
