"""Preguntas editoriales. Restar solo magnitudes comparables, conservar ambas bases."""
# tema | identificador | pregunta | serie A | serie B | operación
# El índice de vivienda ya incorpora las dos magnitudes. Se compara su evolución.
PARES = """
Vivienda|precio-frente-a-ingresos|¿Se aleja la vivienda de los ingresos?|tipsho60||indice
Vivienda|alquiler-mercado|¿Qué parte de la población vive de alquiler reducido o en una vivienda cedida?|poblacion-alquiler|poblacion-alquiler-mercado|resta
Vivienda|alquiler-nacionalidad|¿Cómo cambia la brecha de alquiler por nacionalidad?|alquiler-extranjeros|alquiler-nacionales|resta
Vivienda|alquiler-y-esfuerzo|¿Crece el alquiler a la vez que la sobrecarga de vivienda?|poblacion-alquiler|sobrecarga-vivienda|par
Vivienda|emancipacion|¿Suben a la vez la edad de emancipación y la convivencia con los padres?|edad-emancipacion|jovenes-con-sus-padres|par
Vivienda|deuda-y-vivienda|¿La deuda de los hogares y la sobrecarga de vivienda se mueven juntas?|deuda-hogares|sobrecarga-vivienda|par
Vivienda|calefaccion|¿Cuesta más mantener la casa caliente aunque baje la sobrecarga de vivienda?|temperatura-vivienda-no-puede|sobrecarga-vivienda|par
Condiciones de vida|infancia|¿Se reduce el riesgo de pobreza o exclusión también en la infancia?|pobreza-infantil|riesgo-pobreza|resta
Condiciones de vida|mayores|¿Cambia igual el riesgo de pobreza o exclusión a partir de los 65 años?|pobreza-mayores|riesgo-pobreza|resta
Condiciones de vida|generaciones|¿Qué distancia separa a menores y mayores en riesgo de pobreza o exclusión?|pobreza-infantil|pobreza-mayores|resta
Condiciones de vida|imprevistos|¿Mejora la capacidad de afrontar imprevistos cuando baja el riesgo de exclusión?|gastos-imprevistos-no-puede|riesgo-pobreza|par
Condiciones de vida|vacaciones|¿Se recuperan a la vez las vacaciones y el margen para imprevistos?|vacaciones-no-puede|gastos-imprevistos-no-puede|par
Condiciones de vida|alimentacion|¿Cambian en paralelo las dificultades para comer proteínas y llegar a fin de mes?|comida-proteinas-no-puede|llegar-fin-de-mes|par
Condiciones de vida|desigualdad|¿Coinciden las dos medidas de desigualdad en la dirección del cambio?|gini|renta-s80-s20|par
Condiciones de vida|pobreza-y-renta|¿El riesgo de exclusión y la desigualdad evolucionan en la misma dirección?|riesgo-pobreza|gini|par
Empleo|empleo-temporal|¿Aumenta la tasa de empleo mientras baja la temporalidad?|tasa-empleo|temporalidad|par
Empleo|empleo-y-pobreza|¿Sube el empleo y se reduce el riesgo de exclusión?|tasa-empleo|riesgo-pobreza|par
Empleo|larga-duracion|¿Mejora el empleo y retrocede el paro de larga duración?|tasa-empleo|paro-larga-duracion|par
Empleo|salarios|¿Se estrecha la brecha salarial cuando aumenta la tasa de empleo?|brecha-salarial|tasa-empleo|par
Empleo|productividad|¿Avanzan igual la productividad por hora y el PIB por habitante frente a la UE?|productividad-hora|pib-per-capita-ue100|par
Empleo|jovenes|¿El empleo y la desconexión de los jóvenes del estudio y el trabajo cambian a la vez?|tasa-empleo|ninis|par
Educación|abandono|¿Disminuyen el abandono escolar y el porcentaje de jóvenes que no estudian ni trabajan?|abandono-escolar|ninis|par
Educación|titulaciones|¿Sube la formación superior a la vez que baja el abandono escolar?|estudios-superiores-25-34|abandono-escolar|par
Educación|alumnado|¿En qué etapa hay más alumnos por profesor?|alumnos-por-profesor-eso|alumnos-por-profesor-primaria|resta
Educación|gasto-estudiante|¿Cuánto se separa el gasto por universitario del promedio educativo?|gasto-por-universitario|gasto-por-alumno|resta
Educación|innovacion|¿Se mueven en paralelo la inversión en I+D y las solicitudes de patentes?|gasto-id-pib|patentes-europeas|par
Salud|vida-saludable|¿Cuántos años de la esperanza de vida se viven con limitaciones?|esperanza-vida|anos-vida-saludable|resta
Salud|longevidad|¿Mejora la esperanza de vida al nacer y también a los 65 años?|esperanza-vida|esperanza-vida-65|par
Salud|acceso|¿Coinciden las dificultades de acceso al médico y las de lista de espera?|necesidades-medicas-no-atendidas|necesidades-medicas-lista-espera|par
Salud|mortalidad|¿Descienden a la vez la mortalidad evitable y la tratable?|mortalidad-evitable|mortalidad-tratable|par
Salud|hospitales|¿Cómo cambian las camas de hospital y el gasto sanitario respecto al PIB?|camas-hospital|gasto-sanidad-pib|par
Población|nacimientos|¿Nacen más personas de las que mueren?|natalidad|tasa-mortalidad|resta
Población|migracion|¿Compensa la migración el saldo natural de la población?|saldo-vegetativo|saldo-migratorio|suma
Energía|exterior|¿Aumentan las renovables y baja la dependencia del exterior?|renovables|dependencia-energetica|par
Energía|consumo-energia|¿El consumo de energía total y por persona siguen el mismo rumbo?|consumo-energia-final|consumo-energia-final-hab|par
Energía|residuos|¿Se generan menos residuos por habitante a la vez que aumenta el reciclaje?|residuos-municipales-hab|reciclaje-residuos-municipales|par
Economía|saldo-comercial|¿Cuánto superan las exportaciones a las importaciones respecto al PIB?|exportaciones-pib|importaciones-pib|resta
Economía|inversion-consumo|¿Cómo varía la distancia entre consumo de los hogares e inversión sobre el PIB?|consumo-hogares-pib|inversion-pib|resta
Economía|consumo|¿Cómo varía la distancia entre consumo privado y público sobre el PIB?|consumo-hogares-pib|consumo-publico-pib|resta
Economía|inversion|¿Se mueve la inversión pública en línea con la inversión total?|inversion-publica-pib|inversion-pib|par
Cuentas públicas|saldo-publico|¿Qué diferencia hay entre ingresos y gastos públicos sobre el PIB?|ingresos-publicos-pib|gasto-publico-pib|resta
Cuentas públicas|saldo-primario|¿Cómo cambia el saldo público si se excluyen los intereses?|deficit-pib|intereses-deuda-pib|suma
Cuentas públicas|intereses|¿Qué parte de los ingresos públicos equivaldría al pago de intereses?|intereses-deuda-pib|ingresos-publicos-pib|ratio
Cuentas públicas|sanidad-educacion|¿Qué peso suman sanidad y educación respecto al PIB?|gasto-sanidad-pib|gasto-educacion-pib|suma
Cuentas públicas|prioridades|¿Cómo cambia la distancia entre gasto en defensa y educativo sobre el PIB?|gasto-defensa-pib|gasto-educacion-pib|resta
Cuentas públicas|transporte|¿Qué parte del gasto público en transporte es inversión?|inversion-transporte-pib|gasto-transporte-pib|ratio
Cuentas públicas|proteccion-social|¿Qué peso tiene la protección social en el gasto público?|gasto-pensiones-proteccion-pib|gasto-publico-pib|ratio
Fiscalidad|cotizaciones|¿Qué parte de la presión fiscal corresponde a cotizaciones?|presion-fiscal-cotizaciones|presion-fiscal|ratio
Fiscalidad|renta-sociedades|¿Qué distancia hay entre impuestos sobre la renta personal y sociedades sobre el PIB?|impuestos-renta-personas-pib|impuesto-sociedades-pib|resta
Fiscalidad|iva|¿Qué parte de la presión fiscal equivale al IVA?|iva-pib|presion-fiscal|ratio
""".strip()
DEFINICIONES = [tuple(linea.split("|")) for linea in PARES.splitlines()]
