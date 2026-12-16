"""Frases verificables a partir de cambios observados. Sin inferencias causales."""
import json
from datetime import datetime, timezone
from cruces import UE, senales

# Sujeto singular para describir la serie o la magnitud derivada.
RESULTADOS = {
    "alquiler-mercado": "La proporción de personas en viviendas cedidas o con alquiler reducido",
    "alquiler-nacionalidad": "La diferencia entre extranjeros y nacionales en el porcentaje que alquila",
    "infancia": "La diferencia de riesgo entre los menores y el conjunto de la población",
    "mayores": "La diferencia de riesgo entre las personas de 65 años o más y el total",
    "generaciones": "La diferencia de riesgo entre menores de 18 años y personas de 65 años o más",
    "alumnado": "La diferencia de alumnos por profesor entre secundaria y primaria",
    "gasto-estudiante": "La diferencia de gasto por estudiante entre la universidad y el conjunto de la enseñanza",
    "vida-saludable": "El tiempo que se espera vivir con limitaciones de salud",
    "nacimientos": "El saldo de nacimientos menos muertes",
    "migracion": "El saldo de población al sumar el movimiento natural y la migración",
    "saldo-comercial": "El saldo de exportaciones menos importaciones como porcentaje del PIB",
    "inversion-consumo": "La diferencia entre consumo de los hogares e inversión, en proporción al PIB",
    "consumo": "La diferencia entre el consumo de los hogares y el público, en proporción al PIB",
    "saldo-publico": "El saldo de ingresos menos gastos públicos en proporción al PIB",
    "saldo-primario": "El saldo público antes de pagar intereses, en proporción al PIB",
    "intereses": "El porcentaje de los ingresos públicos que equivale al pago de intereses",
    "sanidad-educacion": "El peso conjunto de sanidad y educación en el PIB",
    "prioridades": "La diferencia entre el gasto en defensa y en educación, en proporción al PIB",
    "transporte": "La parte del gasto público en transporte dedicada a inversión",
    "proteccion-social": "La parte del gasto público dedicada a protección social",
    "cotizaciones": "El peso de las cotizaciones en la recaudación fiscal",
    "renta-sociedades": "La diferencia entre los impuestos sobre la renta personal y los de sociedades respecto al PIB",
    "iva": "El peso del IVA en la recaudación fiscal",
}
NOMBRES = {
    "pobreza-infantil": "el riesgo de pobreza o exclusión entre los menores de 18 años",
    "pobreza-mayores": "el riesgo de pobreza o exclusión entre las personas de 65 años o más",
    "riesgo-pobreza": "el riesgo de pobreza o exclusión en el conjunto de la población",
    "tasa-empleo": "la proporción de personas de 20 a 64 años que trabajan",
    "tasa-mortalidad": "la tasa de mortalidad",
    "temporalidad": "el porcentaje de asalariados con contrato temporal",
    "ninis": "el porcentaje de jóvenes que no estudian ni trabajan",
    "gini": "la desigualdad de ingresos medida por el índice de Gini",
    "renta-s80-s20": "la relación entre la renta del 20 % más rico y la del 20 % más pobre",
    "renovables": "el peso de las energías renovables en el consumo final",
    "dependencia-energetica": "la dependencia de la energía del exterior",
    "paro-larga-duracion": "el paro de larga duración",
    "sobrecarga-vivienda": "la proporción de personas que dedican más del 40 % de la renta del hogar a la vivienda",
    "edad-emancipacion": "la edad media al dejar la casa familiar",
    "jovenes-con-sus-padres": "el porcentaje de jóvenes de 18 a 34 años que viven con sus padres",
    "poblacion-alquiler": "la proporción de personas que viven de alquiler o en viviendas cedidas",
    "deuda-hogares": "la deuda de los hogares en relación con su renta",
    "temperatura-vivienda-no-puede": "el porcentaje de personas que no pueden mantener su vivienda a una temperatura adecuada",
    "gastos-imprevistos-no-puede": "el porcentaje de personas que no pueden afrontar un gasto imprevisto",
    "vacaciones-no-puede": "el porcentaje de personas que no pueden permitirse una semana de vacaciones",
    "comida-proteinas-no-puede": "el porcentaje de personas que no pueden permitirse una comida con proteínas cada dos días",
    "llegar-fin-de-mes": "el porcentaje de hogares con mucha dificultad para llegar a fin de mes",
    "brecha-salarial": "la brecha salarial entre hombres y mujeres",
    "productividad-hora": "la productividad por hora respecto a la media europea",
    "pib-per-capita-ue100": "el PIB por habitante respecto a la media europea",
    "abandono-escolar": "el abandono escolar temprano",
    "estudios-superiores-25-34": "el porcentaje de jóvenes de 25 a 34 años con estudios superiores",
    "gasto-id-pib": "el peso de la investigación y el desarrollo en el PIB",
    "patentes-europeas": "el número de solicitudes de patente europea por millón de habitantes",
    "esperanza-vida": "la esperanza de vida al nacer",
    "esperanza-vida-65": "la esperanza de vida a los 65 años",
    "necesidades-medicas-no-atendidas": "la proporción de personas que no pudieron acudir al médico",
    "necesidades-medicas-lista-espera": "el porcentaje que no pudo acudir por las listas de espera",
    "mortalidad-evitable": "la tasa de muertes evitables",
    "mortalidad-tratable": "la tasa de muertes que podrían evitarse con atención a tiempo",
    "camas-hospital": "el número de camas de hospital por habitante",
    "gasto-sanidad-pib": "el gasto público sanitario como porcentaje del PIB",
    "consumo-energia-final": "el consumo total de energía final",
    "consumo-energia-final-hab": "el consumo por habitante",
    "residuos-municipales-hab": "la cantidad de residuos municipales por habitante",
    "reciclaje-residuos-municipales": "el porcentaje de residuos municipales reciclados",
    "inversion-publica-pib": "la inversión pública en relación con el PIB",
    "inversion-pib": "la inversión total en relación con el PIB",
}


def num(x):
    return f"{x:.{3 if 0 < abs(x) < .01 else 2}f}".rstrip("0").rstrip(".").replace(".", ",").replace("-", "−")


def verbo(x):
    return "subió" if x > 0 else "bajó" if x < 0 else "se mantuvo estable"


def movimiento(x, unidad):
    if not x:
        return verbo(x)
    u = unidad if unidad != "pp" else ("punto porcentual" if abs(x) == 1 else "puntos porcentuales")
    articulo = "un " if unidad == "%" else ""
    return f"{verbo(x)} {articulo}{num(abs(x))} {u}"


def balance_natural(valor):
    if not valor:
        return "tantos nacimientos como muertes"
    lado = "nacimientos más que muertes" if valor > 0 else "muertes más que nacimientos"
    return f"{num(abs(valor))} {lado} por cada 1.000 habitantes"


def distancia_en_puntos(valor):
    if not valor:
        return "al mismo nivel que"
    lado = "por encima de" if valor > 0 else "por debajo de"
    unidad = "punto porcentual" if abs(valor) == 1 else "puntos porcentuales"
    return f"{num(abs(valor))} {unidad} {lado}"


def frase_par(f, vals):
    a, b = [v["cambio"] for v in vals[:2]]
    x, y = [NOMBRES[r["id"]] for r in f["fuentes"]]
    if a == b == 0:
        return f"se mantuvieron estables tanto {x} como {y}"
    if a*b > 0:
        return f'{"subieron" if a > 0 else "bajaron"} tanto {x} como {y}'
    conector = ", mientras que" if a * b < 0 else " y"
    return f"{x} {verbo(a)}{conector} {y} {verbo(b)}"


def contraste(f, catalogo):
    """Solo interpreta el sentido de tasas con dirección explícita en el catálogo."""
    ventana = f["ventanas"][0]
    for j, r in enumerate(f["fuentes"]):
        sentido = catalogo.get(r["id"], {}).get("better")
        if sentido not in ("up", "down") or r["unidad"] != "%":
            continue
        filas = {k: ventana["filas"][k]["valores"][j] for k in ("ES", UE)}
        es, ue = filas["ES"], filas[UE]
        diferencia = round(es["cambio"] - ue["cambio"], 8)
        caso = {"filas": filas, "es_menos_ue_pp": diferencia, "unidad_cambio": "pp"}
        señales = senales(caso, sentido, .5)
        sujeto = NOMBRES[r["id"]]
        sujeto = sujeto[0].upper() + sujeto[1:]
        fin = f["hasta"]
        if "recorta_distancia_sigue_detras" in señales:
            antes, ahora = (num(abs(es[t]-ue[t])) for t in ("inicio", "fin"))
            posicion = "por encima" if es["fin"] > ue["fin"] else "por debajo"
            return (f"{sujeto} en España seguía {posicion} de la media de la UE en {fin}. "
                    f"La distancia se redujo de {antes} a {ahora} puntos porcentuales.")
        if "mejora_menor_que_ue" in señales:
            return (f"{sujeto} mejoró menos en España que en la UE. "
                    f"En España {movimiento(es['cambio'], 'pp')} y en la UE {movimiento(ue['cambio'], 'pp')}.")
    return ""


def redactar(f, catalogo):
    principal, reciente = f["ventanas"][0], f["ventanas"][-1]
    a, b = principal["desde"], f["hasta"]
    es, ue = (principal["filas"][k]["valores"] for k in ("ES", "EU27_2020"))
    fin = reciente["filas"]["ES"]["valores"]
    unidad = f["unidad_cambio"]
    x, y = es[-1]["cambio"], ue[-1]["cambio"]
    ultimo = fin[-1]["cambio"]
    periodo = f"Entre {a} y {b}"
    tipo = "Comparación europea"
    if f["operacion"] == "indice":
        sujeto = "El precio de compra en relación con los ingresos"
        conclusion = f"{periodo}, el precio de la vivienda en relación con los ingresos {movimiento(x, '%')} en España y {movimiento(y, '%')} en la UE."
        distancia = round(x-y, 5)
        lado = "por encima" if distancia > 0 else "por debajo"
        significado = (f"La variación española quedó {num(abs(distancia))} puntos porcentuales {lado} de la europea."
                       if distancia else "El cambio relativo fue igual en España y en la UE.")
        if x > 0:
            significado += (f" Para entenderlo, imagina que en {a} comprar una vivienda costaba el equivalente a 100 meses de ingresos. "
                            f"Con ese cambio, en {b} harían falta unos {num(100+x)} meses. Es un ejemplo para ilustrar la subida.")
    elif f["operacion"] == "par":
        conclusion = f"{periodo}, en España {frase_par(f, es)}."
        significado = f"En la Unión Europea {frase_par(f, ue)}."
        diferencia = ""
        if not f["avisos"]:
            diferencia = contraste(f, catalogo)
            if diferencia:
                significado += " " + diferencia
        if not f["avisos"] and not diferencia:
            ref = f["fuentes"][0]
            if ref["unidad"] == "%":
                significado += (f' En España, {NOMBRES[ref["id"]]} pasó del {num(es[0]["inicio"])} % '
                                f'al {num(es[0]["fin"])} %.')
        if f["id"] == "productividad":
            significado = (f"Si damos a la media europea el valor 100 cada año, España pasó de {num(es[0]['inicio'])} a {num(es[0]['fin'])} "
                           f"en producción por hora trabajada y de {num(es[1]['inicio'])} a {num(es[1]['fin'])} en producción por habitante. "
                           "Un valor por debajo de 100 indica que España sigue por debajo de la media.")
        if f["id"] == "desigualdad":
            significado += (f" En {b}, por cada euro que recibió el 20 % de la población con menos ingresos en España, "
                            f"el 20 % con más ingresos recibió {num(es[1]['fin'])} euros. En {a} eran {num(es[1]['inicio'])}.")
        sujeto = None
    else:
        sujeto = RESULTADOS[f["id"]]
        u = "%" if f["unidad"].startswith("%") else f["unidad"]
        if f["operacion"] == "resta" and unidad == "pp" and f["id"] not in ("alquiler-mercado","saldo-publico","saldo-comercial"):
            u = "puntos porcentuales"
        if f["id"] in ("infancia", "mayores", "generaciones"):
            conclusion = f"{periodo}, en España {frase_par(f, es)}."
            significado = (f"{sujeto} pasó de {num(es[-1]['inicio'])} a {num(es[-1]['fin'])} {u} en España. "
                           f"En la UE pasó de {num(ue[-1]['inicio'])} a {num(ue[-1]['fin'])} {u}.")
        else:
            conclusion = f"{sujeto} pasó de {num(es[-1]['inicio'])} {u} en {a} a {num(es[-1]['fin'])} {u} en {b} en España."
            significado = f"En ese periodo, el resultado {movimiento(x, unidad)} en España y {movimiento(y, unidad)} en la UE."
            if f["id"] == "migracion" and es[0]["fin"] < 0:
                significado += " La migración " + ("compensó" if es[-1]["fin"] >= 0 else "no compensó") + " la pérdida natural de población."
    if len(es) > 1 and es[0]["cambio"] * es[1]["cambio"] < 0:
        tipo = "Evoluciones opuestas"
    if reciente != principal:
        prefijo = f"De {reciente['desde']} a {b}, en España "
        if sujeto is None or f["id"] in ("infancia", "mayores", "generaciones"):
            matiz = prefijo + frase_par(f, fin) + "."
        else:
            matiz = prefijo + sujeto[0].lower() + sujeto[1:] + " " + movimiento(ultimo, unidad) + "."
        if any(v["cambio"] * w["cambio"] < 0 for v,w in zip(es,fin)):
            tipo = "Cambio de dirección al acortar el periodo"
    else:
        matiz = "No hay otro periodo común para comprobar si se mantiene la conclusión."
    if f["id"] == "nacimientos":
        conclusion = (f"En España, en {b} hubo {balance_natural(es[-1]['fin'])}. "
                      f"En {a} hubo {balance_natural(es[-1]['inicio'])}.")
        significado = (f"Por cada 1.000 habitantes en España, en {b} se registraron {num(es[0]['fin'])} nacimientos "
                       f"y {num(es[1]['fin'])} muertes. En la UE hubo {balance_natural(ue[-1]['fin'])}. "
                       "Para saber si la población creció hay que contar también a quienes llegaron y a quienes se fueron.")
    if f["id"] == "alumnado":
        conclusion = (f"En España, en {b} había una media de {num(es[1]['fin'])} alumnos por profesor en primaria "
                      f"y {num(es[0]['fin'])} en secundaria. En {a} eran {num(es[1]['inicio'])} y {num(es[0]['inicio'])}, respectivamente.")
        significado = (f"En la UE, en {b} había {num(ue[1]['fin'])} alumnos por profesor en primaria y {num(ue[0]['fin'])} en secundaria. "
                       "Se divide el total de alumnos entre el de profesores. Eso no indica cuántos alumnos hay en cada aula.")
    if f["id"] == "prioridades":
        conclusion = (f"En {b}, España dedicó el {num(es[1]['fin'])} % del PIB a educación y el {num(es[0]['fin'])} % a defensa. "
                      f"En {a} dedicó el {num(es[1]['inicio'])} % y el {num(es[0]['inicio'])} %, respectivamente.")
        significado = (f"En {b}, el gasto en defensa como porcentaje del PIB estuvo {distancia_en_puntos(es[-1]['fin'])} la cifra de educación en España. "
                       f"En la UE estuvo {distancia_en_puntos(ue[-1]['fin'])} la de educación.")
    if f["id"] in ("mayores", "generaciones"):
        grupo, referencia = (("las personas de 65 años o más", "la población en conjunto") if f["id"] == "mayores"
                             else ("los menores de 18 años", "las personas de 65 años o más"))
        significado = (f"En {b}, el riesgo de pobreza o exclusión en España afectaba al {num(es[0]['fin'])} % de {grupo} "
                       f"y al {num(es[1]['fin'])} % de {referencia}. En la UE, las cifras eran del {num(ue[0]['fin'])} % y del {num(ue[1]['fin'])} %, respectivamente.")
    if f["id"] in ("saldo-publico", "saldo-primario", "saldo-comercial"):
        sujeto = {"saldo-publico": "El saldo de las cuentas públicas", "saldo-primario": "El saldo público antes de intereses",
                  "saldo-comercial": "El saldo de exportaciones menos importaciones"}[f["id"]]
        conclusion = (f'{sujeto} en España pasó del {num(es[-1]["inicio"])} % del PIB en {a} '
                      f'al {num(es[-1]["fin"])} % en {b}.')
        if f["id"] != "saldo-comercial":
            significado += " Un saldo negativo significa que los gastos superan a los ingresos."
    if f["id"] == "infancia":
        total, menores = es[1], es[0]
        conclusion = (f'{periodo}, el riesgo de pobreza o exclusión en España {verbo(total["cambio"])} '
                      f'en el conjunto de la población y {verbo(menores["cambio"])} entre los menores de 18 años.')
        significado = (f'En {b}, de cada 100 menores en España, unos {round(menores["fin"])} estaban en riesgo de pobreza o exclusión. '
                       f'En el conjunto de la población eran unos {round(total["fin"])} de cada 100. '
                       f'La distancia entre ambos grupos pasó de {num(es[-1]["inicio"])} a {num(es[-1]["fin"])} puntos en España. '
                       f'En la UE pasó de {num(ue[-1]["inicio"])} a {num(ue[-1]["fin"])} puntos.')
        if reciente != principal and fin[0]["cambio"] * fin[1]["cambio"] > 0:
            matiz = (f'De {reciente["desde"]} a {b}, el riesgo {verbo(fin[0]["cambio"])} en ambos grupos. '
                     f'Entre los menores pasó del {num(fin[0]["inicio"])} % al {num(fin[0]["fin"])} %.')
    if f["operacion"] == "ratio":
        base, destino = {
            "intereses": ("ingresos públicos", "a los intereses de la deuda"),
            "iva": ("recaudación fiscal", "al IVA"),
            "cotizaciones": ("recaudación fiscal", "a las cotizaciones sociales"),
            "transporte": ("gasto en transporte", "a la inversión en transporte"),
            "proteccion-social": ("gasto público", "a la protección social"),
        }[f["id"]]
        conclusion = (f'Por cada 100 euros de {base} en España, {num(es[-1]["fin"])} euros correspondían {destino} en {b}. '
                      f'En {a} eran {num(es[-1]["inicio"])} euros.')
        significado = (f'En la UE, la cifra pasó de {num(ue[-1]["inicio"])} a {num(ue[-1]["fin"])} euros de cada 100. '
                       'Son cantidades aproximadas porque las series de partida están redondeadas.')
    if f["operacion"] == "indice":
        puesto = 1 + sum(r["valores"][0]["cambio"] > x for k,r in principal["filas"].items() if k not in ("EA21","EU27_2020"))
        n = len([k for k in principal["filas"] if k not in ("EA21","EU27_2020")])
        significado += (f" Al ordenar los {n} países con datos de mayor a menor variación, España ocupa el puesto {puesto}. "
                        "Se incluyen estimaciones y datos provisionales. Consulta las marcas del gráfico.")
    if f["avisos"]:
        tipo = "Con advertencias"
        if any("ruptura" in nota or "definición distinta" in nota for nota in f["avisos"]):
            significado = ("Hay cambios en la serie o diferencias de definición. Parte de la variación puede deberse a cómo se mide. " + significado)
    return dict(conclusion=conclusion, explicacion=significado, matiz=matiz, tipo=tipo)


def archivo(datos, ruta, guardar=False):
    """Una edición por cambio de evidencia. No inventar fechas de publicación previas."""
    historial = json.loads(ruta.read_text())["informes"] if ruta.exists() else {}
    fecha = datetime.now(timezone.utc).isoformat(timespec="seconds")
    for f in datos["fichas"]:
        entradas = historial.setdefault(f["id"], [])
        if not entradas or entradas[-1]["huella"] != f["huella"]:
            version = {k: f[k] for k in ("huella", "periodo", "conclusion", "explicacion", "matiz", "avisos", "formula", "fuentes")}
            version["fecha"] = fecha
            if "descubrimiento" in f:
                # Incluye los años intermedios que justifican el hallazgo y permite
                # reconstruir la página aunque deje de cumplirse el criterio.
                version["ficha"] = {k:v for k,v in f.items() if k not in ("fecha","ediciones")}
            version["evidencia"] = [{**{k:v[k] for k in ("desde","hasta")},
                                     "filas": {g:v["filas"][g] for g in ("ES","EU27_2020")}} for v in f["ventanas"]]
            entradas.append(version)
        f["fecha"] = entradas[-1]["fecha"]
        f["ediciones"] = len(entradas)
    if guardar:
        tmp = ruta.with_suffix(".tmp")
        tmp.write_text(json.dumps({"updated_at": fecha, "informes": historial}, ensure_ascii=False, separators=(",", ":")) + "\n")
        tmp.replace(ruta)
    return historial
