// Qué hace cada herramienta del servidor MCP, dicho para una persona, por grupos.
// Lo usan /mcp/ y la guía (/mcp/guia/). Si se añade una herramienta al servidor y falta aquí, la compilación de /mcp/ falla.
import { fmtNumber } from './format';

export function gruposMcp(indicadores: number): [string, [string, string][]][] {
  return [
  ['Indicadores y territorios', [
    ['resumen_de_espana', 'Las cifras principales de España o de una sección, con lo último publicado.'],
    ['buscar_indicadores', `Busca entre los ${fmtNumber(indicadores, 0)} indicadores: paro, vivienda, precios, deuda, pensiones... Una sección entera se recorre de 100 en 100 con \`saltar\`.`],
    ['consultar_indicador', 'El último dato de un indicador, su serie, su máximo y su mínimo, y la media de la UE si la hay. Cada dato trimestral o semestral dice también qué meses cubre (campo meses: «octubre a diciembre de 2025»), como el recuadro de las gráficas de la web. Si el último dato es un récord, contexto_historico lo dice como la ficha («el más bajo en un tercer trimestre desde 2007», «máximo de toda la serie»), solo con datos comparables y sin explicar por qué. Si la fuente va con mucho retraso, también las cifras más recientes de otra estadística (campo datos_mas_recientes), como los salarios de la EPA y de la ETCL junto al salario medio anual. En las muertes en carretera, también los fallecidos en lo que va de año (campo en_lo_que_va_de_ano, del cuadro diario de la DGT). En las series diarias (la luz, el mercado eléctrico, los carburantes), la media del mes en curso frente al mes anterior y a los mismos días de hace un año (campo media_del_mes). En los flujos que se cuentan por meses (nacimientos, defunciones, compraventas, hipotecas, turistas, concursos), el total de cada año completo y lo que va del año (campo totales_anuales). En los pasajeros de los aeropuertos, el último mes de cada aeropuerto de AENA (campo por_aeropuerto); en los puertos, el de cada autoridad portuaria (campo por_autoridad_portuaria). En el agua embalsada, la parte del territorio con escasez de agua en emergencia y en alerta, del informe mensual de sequía (campo sequia_y_escasez). En las muertes por suicidio, la ayuda que da la web junto a la cifra, con el teléfono 024 (campo ayuda), también en consultar_territorio y comparar_territorios.'],
    ['consultar_territorio', 'Los datos de un municipio, una provincia o una comunidad autónoma, comparados con España (en los municipios, también por encima o por debajo de qué parte de los municipios de España queda cada dato, las cuentas de su ayuntamiento, el alquiler anunciado según Fotocasa e idealista, con lo que cuesta al mes un piso de 80 m², y el que se pagó en los contratos por distritos y secciones); en las comunidades, también su puesto entre las regiones de la Unión Europea; en comunidades y provincias, las muertes en carretera en lo que va de año. La ficha da por defecto los datos principales de cada sección y cuántos más hay en cada una (mas_datos); con seccion salen todos los de una sección, con su desglose, y con detalle: "todo", la ficha entera.'],
    ['comparar_territorios', 'La clasificación de un indicador por comunidades, por provincias, por municipios o por países de la UE. Con comunidades o provincias, el campo mapa enlaza ese mismo dato pintado en el mapa interactivo de la web (/mapa/), en el mismo periodo. Con municipios, da la lista de los de más de 20.000 habitantes (la de las páginas de /clasificacion/: población, renta, paro, vivienda, criminalidad, cuentas del ayuntamiento…) y, aparte, los primeros y los últimos entre todos; con dentro_de, todos los municipios de una provincia o comunidad, también los pequeños («el pueblo de Teruel con menos habitantes»).'],
    ['proximas_publicaciones', 'Qué datos oficiales salen en los próximos días y a qué hora.'],
    ['ultimos_datos', 'Lo que se ha publicado en los últimos días, con el dato nuevo. Con `territorio`, los datos nuevos de un municipio, provincia o comunidad, como el botón «Avísame de este lugar» de su ficha.'],
    ['informes_de_organismos', 'Cuándo publican sus informes el Banco de España, el BCE, la OCDE, el FMI o la Comisión, los últimos que han salido y el artículo que explica cada uno, con su PDF original y los datos oficiales al lado. El del último día sale también en `resumen_de_espana`, como en la portada.'],
    ['previsiones_economicas', 'Lo que prevén para España el FMI, la Comisión Europea, la OCDE y el Banco de España (crecimiento, inflación, paro, déficit y deuda), cada previsión con su edición, y cuánto se alejaron otros años del dato que se publicó después. Con `anio`, cómo cambió la previsión de ese año edición a edición. Son previsiones, no datos.'],
  ]],
  ['Comprobar un texto', [
    ['comprobar_cifras', 'Coteja las cifras de un artículo, un discurso o un informe con las series oficiales. El asistente lee el texto y saca las cifras, una por afirmación y con su cita literal; el servidor las compara sin IA y da un veredicto por cifra, siempre con el periodo y la fuente del dato: coincide, coincide con un dato ya superado, coincide con otro periodo, coincide con una cifra que la fuente revisó después, no coincide, no comparable, sin dato o no comprobable. El veredicto es sobre la cifra, no sobre quien la dice: no hay «verdadero» ni «falso», ni nota global.'],
  ]],
  ['Presidentes del Gobierno', [
    ['comparar_presidentes', 'Cómo se movió un indicador con cada presidente, con las mismas reglas para todos.'],
    ['balance_presidente', 'El balance de un mandato: cómo estaba cada indicador al empezar y al acabar.'],
  ]],
  ['Gobierno, Congreso y elecciones', [
    ['gobierno', 'Quién está en el Gobierno, los gobiernos desde 1977 y quién gobierna cada comunidad.'],
    ['seguimiento_del_gobierno', 'La nueva legislatura: los pasos hasta tener Gobierno, los días en funciones y sus datos desde la toma de posesión, también ministerio a ministerio.'],
    ['congreso_de_los_diputados', 'El reparto de escaños y cómo vota cada grupo.'],
    ['buscar_votaciones', 'El resultado de las votaciones del Pleno del Congreso y el voto de cada grupo cuando existe desglose nominal.'],
    ['parlamento_europeo', 'Los eurodiputados elegidos en España y lo que votó cada partido español en el Pleno del Parlamento Europeo.'],
    ['resultados_elecciones', 'Los resultados de las elecciones generales desde 1977, también por comunidad, provincia y municipio.'],
    ['simular_escanos', 'El simulador de escaños: el reparto con la ley D\'Hondt si cambia el porcentaje de voto, y los escaños decididos por menos votos.'],
    ['encuestas_electorales', 'Las últimas encuestas con sus estimaciones por candidatura, las candidaturas que se midieron juntas, la media y el acierto de cada empresa.'],
    ['barometro_cis', 'Principales problemas, situación económica y valoración de líderes según el CIS. Las series y sus máximos se calculan con los barómetros incorporados que tienen dato para cada pregunta.'],
  ]],
  ['Leyes y Presupuestos', [
    ['buscar_leyes', 'Las leyes, leyes orgánicas y decretos-leyes, la Constitución y los códigos (Civil, de Comercio, Enjuiciamiento Criminal), por asunto, año, Gobierno o estado.'],
    ['consultar_ley', 'La ficha de una ley: fechas, qué deroga y qué modifica, su texto oficial en el BOE y su explicación en llano, normal o coloquial.'],
    ['iniciativas_legislativas', 'Los proyectos y proposiciones de ley que ha tramitado el Congreso y en qué quedaron.'],
    ['presupuestos_del_estado', 'Los Presupuestos Generales del Estado de cada año, por políticas de gasto y por ministerios.'],
  ]],
  ['Actualidad y dinero público', [
    ['estudios_consumo', 'Estudios y encuestas de consumo de OCU: fichas, ediciones, muestra, método y resultados permitidos para este canal. Con estudio o edicion devuelve observaciones; territorio y entidad seleccionan solo la cobertura publicada. Son fuentes no oficiales con condiciones de uso propias. Las ediciones pendientes de autorización o validación mantienen ficha y enlace sin cifras.'],
    ['fuentes_lgtbi', 'Registros, encuestas, índices, estudios y directorios con tipo, verificación, alcance, límites y cita. Filtra por consulta, tipo, estado o identificador. Una ficha de referencia no ofrece cifras.'],
    ['titulares_de_prensa', 'Cómo titula cada medio la misma noticia. Solo titulares y enlaces, sin resumir.'],
    ['medios_de_comunicacion', 'Los medios que se siguen y dónde sitúa el CIS a cada uno, del 1 al 10.'],
    ['contratos_y_subvenciones', 'Todo lo adjudicado en los doce últimos meses (importe, contratos menores, ofertas únicas, procedimientos, empresas y órganos que más adjudican), los mayores contratos de España y de cada ayuntamiento u órgano, licitaciones recientes, convocatorias de ayudas y mayores beneficiarios.'],
    ['datos_a_fondo', 'Pirámide de población, nacidos en el extranjero, ejecución de la inversión, propiedad del alquiler, lo que se lleva el alquiler, España en el mundo, previsiones del FMI, electricidad por tecnología y comunidad, el mapa de la inflación, inflación de cada tipo de hogar y coste de vida real según cómo se paga la casa, por provincia (cálculos propios), cada embalse en la última semana, con su provincia y su cuenca, los precios de los alimentos en origen y en los mercados mayoristas, lo que compran los hogares para comer en casa (unos 700 productos, y las grandes categorías por comunidad) las zonas de mercado residencial tensionado de la Ley de Vivienda, por comunidad, con qué países comercia y qué productos vende y compra España, cada comunidad y cada provincia (Agencia Tributaria), y qué parte de las líneas de internet y de móvil tiene cada compañía y quién gana y pierde clientes con la portabilidad (CNMC).'],
    ['historias', 'Historias con datos cruzados: dos datos, uno frente al otro, en las ciudades grandes (renta, edad, paro, esperanza de vida, vivienda, desigualdad y criminalidad), sin atribuir causas.'],
    ['calculadoras', 'Las cinco cuentas de la web: el sueldo neto de un bruto anual y su puesto entre los asalariados, lo que ha subido la vida, el sueldo frente a los precios, la cuota de una hipoteca y los años de sueldo para un piso.'],
    ['donde_vivir', '«¿Dónde se vive mejor para ti?»: ordena las provincias o los municipios de 20.000 habitantes o más con los pesos que se den (alquiler según el Índice Inmobiliario Fotocasa, paro, renta, clima…). Sin pesos no ordena nada.'],
    ['calcular_tu_inflacion', 'La cuenta de «Tu inflación»: cuánto ha subido lo que gasta un hogar con la subida oficial de cada grupo del IPC en su provincia.'],
    ['parametros_oficiales', 'Las cifras que fija una norma, con su norma y su enlace al BOE: salario mínimo (con el del año que viene y el puesto en la UE), IPREM, IRAV, IRPH, euríbor oficial y demás tipos de las hipotecas, interés legal y de demora, ingreso mínimo vital, pensiones, base máxima de cotización, IVA, butano y gas. Las automáticas se leen cada noche; las demás se vigilan en el BOE.'],
  ]],
  ['En directo: INE, Eurostat, Banco de España y AEMPS', [
    ['buscar_catalogo', 'Busca entre las unas 7.000 tablas del INE, 7.600 conjuntos de Eurostat y 500 cuadros del Banco de España (14.000 series), también los que la web no tiene preparados (el índice se rehace cada noche), y dice si ya hay un indicador revisado de la web con ese dato.'],
    ['ver_dimensiones', 'Las variables y valores de una tabla del INE o de un conjunto de Eurostat, con el filtro listo para consultarla; o las series de un cuadro del Banco de España, con su código.'],
    ['consultar_ine', 'Las cifras de cualquier tabla o serie del INE, pedidas a su API en ese momento: hasta 40 series y 24 periodos, con su periodo y si son provisionales.'],
    ['consultar_eurostat', 'Las cifras de cualquier conjunto de Eurostat, de España y la media de la UE por defecto, pedidas en ese momento.'],
    ['consultar_bde', 'Las cifras de hasta 10 series del Banco de España (tipos de interés, crédito y morosidad, balanza de pagos, deuda...), pedidas a su API en ese momento.'],
    ['buscar_datasets', 'Busca en los catálogos de datos abiertos de España (datos.gob.es, con ministerios, comunidades y ayuntamientos) y de Europa (data.europa.eu): qué conjuntos hay sobre un tema, quién los publica, cuándo cambiaron y dónde bajarlos.'],
    ['en_directo', 'Lo que cambia cada día, leído en ese momento: el sumario del BOE de hoy (o de una fecha, y buscando en él), los avisos meteorológicos de AEMET, los últimos terremotos del IGN, el precio mayorista de la luz de mañana o de hoy, hora a hora (OMIE), y el de la tarifa regulada de los hogares (PVPC, Red Eléctrica), con la hora más barata.'],
    ['problemas_de_suministro', 'Si un medicamento tiene ahora un problema de suministro según la AEMPS: cada presentación afectada, desde cuándo, cuándo prevé resolverlo y si hay alternativas. Estas ocho son consultas directas: van marcadas como no revisadas por la web y remiten al indicador curado cuando existe.'],
  ]],
  ['Para entender y citar', [
    ['glosario', 'Qué significa cada término: tasa de paro, IPC, déficit, prima de riesgo...'],
    ['sobre_los_datos', 'Cómo se hace la web, la licencia, la guía de este servidor (guia_del_servidor), las fuentes, la fe de erratas y las revisiones, y lo que cuesta mantenerla y cómo se paga (campo financiacion, como en «Apoya esta web», con lo aportado este mes y a qué se dedica lo que sobre). En control_de_calidad, los controles de cada noche y lo que el revisor de datos está reintentando porque su fuente ha fallado (se_esta_reintentando), cuándo terminó la última descarga nocturna completa y cuándo se recogieron los titulares, con aviso si alguna lleva parada más de la cuenta (recogida), y en otros_datos cuántos de los demás ficheros (Gobierno, leyes, encuestas…) se vigilan y cuáles van fuera de plazo. Y el correo de contacto para prensa, propuestas y colaboradores con los perfiles que se buscan (campo contacto, como en «Contacto y colabora»).'],
    ['search', 'Búsqueda general en todo lo anterior, para los asistentes que investigan por su cuenta.'],
    ['fetch', 'El documento completo de un resultado de la búsqueda general.'],
  ]],
];
}
