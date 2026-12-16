"""Explorar familias del catálogo de Eurostat sin enumerar preguntas ni elegir años a posteriori."""
from collections import Counter, defaultdict
from hashlib import sha256
from itertools import combinations
import re

from cruces import PAISES, UE
from lecturas import NOMBRES, distancia_en_puntos, movimiento, num

TOTAL_FISCAL = "D2_D5_D91_D61_M_D995"


def partida(ref):
    item = re.search(r"na_item=([A-Z0-9_]+)", ref["serie"])
    return item[1] if item else None


def familia(m):
    """Solo porcentajes con una interpretación común. Las tasas se leen por separado."""
    refs = m.get("series_eu") or []
    if m["frequency"] != "anual" or not refs or refs[0]["org"] != "Eurostat":
        return None
    codigo = refs[0]["code"]
    tabla = codigo.split()[0]
    if m["unit"] == "% del PIB":
        return {"gov_10a_taxag": "Fiscalidad", "gov_10a_main": "Cuentas públicas",
                "gov_10a_exp": "Gasto por funciones", "nama_10_gdp": "Economía"}.get(tabla)
    if not m["unit"].startswith("%") or m["better"] not in ("up", "down"):
        return None
    if tabla.startswith("ilc_") and m["section"] == "vivienda":
        return "Vivienda"
    if tabla.startswith(("ilc_mdes", "ilc_peps")) and not re.search(r"age=(?!TOTAL)", codigo):
        return "Condiciones de vida"
    if tabla.startswith(("lfsi_", "une_")):
        return "Empleo"
    if tabla.startswith(("edat_", "educ_outc_")):
        return "Educación"
    if tabla.startswith("hlth_silc_"):
        return "Acceso a la salud"
    return None


def evaluar(a, b, hoy):
    """Se exige señal incluso al cambiar la base, o tres años de contraste frente a la UE."""
    fuentes = (a, b)
    cierres = {max((t for t,x in d.get(g, {}).items() if x is not None), default=0)
               for d,_,_ in fuentes for g in ("ES", UE)}
    if len(cierres) != 1 or not hoy.year-1 <= max(cierres) <= hoy.year:
        return None, "cierres diferentes o antiguos"
    fin = max(cierres)
    anos = range(fin-5, fin+1)
    for d,marcas,_ in fuentes:
        for g in ("ES", UE):
            for t in anos:
                x = d[g].get(t)
                if x is None or not 0 <= x <= 100:
                    return None, "serie incompleta o fuera de rango"
                if marcas.get(g, {}).get(t):
                    return None, "avisos en España o la UE"
    cobertura = sum(all(d.get(g, {}).get(t) is not None for d,_,_ in fuentes for t in anos)
                    for g in PAISES)
    if cobertura < 20:
        return None, "menos de 20 países con serie completa"

    def opuestos(filas, minimo):
        # La menor distancia manda. Un extremo aislado no compensa el resto.
        signo = 1 if filas[0][0] > 0 else -1
        margen = min(min(signo*x, -signo*y) for x,y in filas)
        return round(margen, 6) if round(margen, 6) >= minimo else 0

    serie = [{"ano": t, **{g:[d[g][t] for d,_,_ in fuentes] for g in ("ES", UE)}} for t in anos]
    cambios = [[d["ES"][fin]-d["ES"][fin-n] for d,_,_ in fuentes] for n in (5,3)]
    anterior = [d["ES"][fin-1]-d["ES"][fin-5] for d,_,_ in fuentes]
    brechas = [[d["ES"][t]-d[UE][t] for d,_,_ in fuentes] for t in range(fin-2,fin+1)]
    margen = opuestos(cambios, 1)
    if margen and all(x*y > 0 for x,y in zip(cambios[0], anterior)):
        regla = "trayectorias"
        criterio = ("En España una tasa sube y otra baja al comparar tanto tres como cinco años, "
                    "con al menos un punto porcentual de cambio en cada caso. "
                    "La dirección de ambos cambios se mantiene si se excluye el último año del tramo largo.")
    else:
        margen = opuestos(brechas, 2)
        if not margen:
            return None, "contraste pequeño o inestable"
        regla = "posiciones"
        criterio = ("En cada uno de los tres últimos años España está al menos dos puntos porcentuales "
                    "por encima de la UE en un indicador y al menos dos por debajo en el otro.")
    return dict(regla=regla, criterio=criterio, margen_pp=margen, paises_completos=cobertura, serie=serie), None


def investigar(catalogo, fuentes, definiciones, hoy, cargar):
    grupos = defaultdict(list)
    omitidas = []
    for k,m in sorted(catalogo.items()):
        tema = familia(m)
        if not tema or not re.fullmatch(r"[a-z0-9-]+", k):
            continue
        if k not in fuentes:
            try:
                fuentes[k] = cargar(k, catalogo)
            except (OSError, ValueError, KeyError, TypeError):
                omitidas.append(k)
                continue
        grupos[tema].append(k)

    existentes = {frozenset(d[3:5]) for d in definiciones}
    descartes = Counter()
    candidatos = []
    analizados = 0
    for tema, claves in grupos.items():
        for a,b in combinations(claves, 2):
            analizados += 1
            if frozenset((a,b)) in existentes:
                descartes["ya existe el informe"] += 1
                continue
            if (catalogo[a]["better"] != catalogo[b]["better"] and
                    catalogo[a]["unit"] != "% del PIB"):
                descartes["sentido de las tasas distinto"] += 1
                continue
            if fuentes[a][2]["serie"] == fuentes[b][2]["serie"]:
                descartes["misma serie"] += 1
                continue
            # El agregado se lee antes que sus componentes.
            if partida(fuentes[b][2]) == TOTAL_FISCAL:
                a,b = b,a
            hallazgo, motivo = evaluar(fuentes[a], fuentes[b], hoy)
            if motivo:
                descartes[motivo] += 1
                continue
            candidatos.append((tema,a,b,hallazgo))

    # Se ordena antes de consultar el historial. Con los mismos datos, cada noche
    # siguen ganando los mismos cruces y no se van publicando los descartados.
    def orden(c):
        tema,a,b,h = c
        return (-h["serie"][-1]["ano"], -h["margen_pp"], -h["paises_completos"], tema,a,b)

    seleccion, temas = [], set()
    for tema,a,b,h in sorted(candidatos, key=orden):
        if tema in temas or len(seleccion) >= 3:
            descartes["prioridad de otro hallazgo"] += 1
            continue
        temas.add(tema)
        clave = "cruce-" + "-y-".join(sorted((a,b)))
        if len(clave) > 80 or "-y-" in a or "-y-" in b:
            clave = clave[:60].rstrip("-") + "-" + sha256("|".join(sorted((a,b))).encode()).hexdigest()[:12]
        etiquetas = [titulo(k, catalogo[k]) for k in (a,b)]
        nombre = " y ".join(etiquetas)
        pregunta = (f"¿Van de la mano {nombre}?" if h["regla"] == "trayectorias"
                    else f"¿Cómo se sitúa España frente a la UE en {nombre}?")
        if h["regla"] == "posiciones" and all(s.startswith("la dificultad para ") for s in etiquetas):
            opciones = " o ".join(s.removeprefix("la dificultad para ") for s in etiquetas)
            pregunta = f"¿Qué resulta más difícil en España que en la UE, {opciones}?"
        seleccion.append(((tema, clave, pregunta, a,b,"par"), h))
    return seleccion, dict(indicadores=sum(map(len, grupos.values())), pares=analizados,
                           descartes=dict(descartes), omitidas=omitidas, seleccionados=[d[1] for d,_ in seleccion])


# Vocabulario por indicador. Los indicadores futuros usan el nombre del catálogo.
TITULOS = {
    "jovenes-con-sus-padres": "la convivencia con los padres",
    "sobrecarga-vivienda": "la sobrecarga del gasto en vivienda",
    "presion-fiscal": "la presión fiscal",
    "cotizaciones-empresas-pib": "las cotizaciones obligatorias de las empresas",
    "cotizaciones-trabajadores-pib": "las cotizaciones de los trabajadores",
    "comida-proteinas-no-puede": "la dificultad para pagar una comida con proteínas",
    "gastos-imprevistos-no-puede": "la dificultad para afrontar imprevistos",
    "temperatura-vivienda-no-puede": "la dificultad para mantener la casa caliente",
    "vacaciones-no-puede": "la dificultad para irse de vacaciones",
}


def titulo(k, m):
    return TITULOS.get(k, "«" + m["name"] + "»")


def redactar_descubrimiento(f, h, catalogo):
    a,b = [r["id"] for r in f["fuentes"]]
    etiquetas = [titulo(k, catalogo[k]) for k in (a,b)]
    sujetos = [NOMBRES.get(k, "el indicador «"+catalogo[k]["name"]+"»") for k in (a,b)]
    if f["tema"] == "Fiscalidad":
        sujetos = [s if s == "la presión fiscal" else "el peso de "+s for s in etiquetas]
    h["etiquetas"] = etiquetas
    h["definiciones"] = [catalogo[k]["description"] for k in (a,b)]
    unidad = "% del PIB" if f["unidad"] == "% del PIB" else "%"
    anos = h["serie"]
    fin = anos[-1]["ano"]
    es,ue = anos[-1]["ES"], anos[-1][UE]
    for v in f["ventanas"]:
        ca,cb = [x["cambio"] for x in v["filas"]["ES"]["valores"]]
        v["lectura"] = (f"Entre {v['desde']} y {fin} en España, {sujetos[0]} {movimiento(ca,'pp')} "
                        f"y {sujetos[1]} {movimiento(cb,'pp')}.")
    if h["regla"] == "trayectorias":
        tipo = "Tendencias opuestas a tres y cinco años"
        conclusion = f["ventanas"][0]["lectura"]
        ca,cb = [x["cambio"] for x in f["ventanas"][0]["filas"][UE]["valores"]]
        explicacion = (f"En {fin}, las cifras españolas eran del {num(es[0])} {unidad} y del {num(es[1])} {unidad}, respectivamente. "
                       f"En el mismo periodo de cinco años en la UE, {sujetos[0]} {movimiento(ca,'pp')} "
                       f"y {sujetos[1]} {movimiento(cb,'pp')}.")
    else:
        tipo = "Contraste persistente frente a la UE"
        conclusion = (f"En {fin}, España estaba {distancia_en_puntos(es[0]-ue[0])} la UE en {etiquetas[0]} "
                      f"y {distancia_en_puntos(es[1]-ue[1])} la UE en {etiquetas[1]}.")
        explicacion = (f"En {fin}, {sujetos[0]} era del {num(es[0])} {unidad} en España y del {num(ue[0])} {unidad} en la UE. "
                       f"En cambio, {sujetos[1]} era del {num(es[1])} {unidad} en España y del {num(ue[1])} {unidad} en la UE. "
                       f"El contraste se repitió cada año desde {fin-2} hasta {fin}.")
    destacado = conclusion
    limite = "Cada porcentaje conserva su propia base. Los datos no permiten identificar a las mismas personas en ambas series."
    if unidad == "% del PIB":
        limite = "El peso sobre el PIB puede cambiar tanto por la partida como por el propio PIB."
    if f["tema"] == "Fiscalidad":
        limite = "La recaudación se expresa sobre el PIB. No mide el tipo efectivo en una nómina."
        total, parte = map(partida, f["fuentes"])
        if (total == TOTAL_FISCAL and parte in {"D611C","D613CE","D61","D51A_C1","D51B_C2","D211"}
                and all(0 <= y <= x and x > 0 for x,y in (es,ue))):
            destacado = (f"En {fin}, de cada 100 euros recaudados en impuestos y cotizaciones, unos "
                         f"{num(round(100*es[1]/es[0],1))} correspondían a {etiquetas[1]} en España "
                         f"y {num(round(100*ue[1]/ue[0],1))} en la UE.")
            explicacion += " " + destacado
            f["formula"] += " Por cada 100 euros recaudados se calcula 100 × segunda serie / primera serie. Aproximación con datos redondeados."
    elif "jovenes-con-sus-padres" in (a,b):
        limite = ("Quienes viven con sus padres figuran en el hogar familiar. Su gasto actual en vivienda "
                  "no indica qué parte de sus ingresos necesitarían para vivir por su cuenta.")
    f["ventanas"][0]["hallazgo"] = destacado
    f.update(descubrimiento=h, conclusion=conclusion, explicacion=explicacion, tipo=tipo,
             matiz=f["ventanas"][-1]["lectura"], limite=limite+" La comparación no demuestra causalidad.")
    f["senales"].append(tipo)
