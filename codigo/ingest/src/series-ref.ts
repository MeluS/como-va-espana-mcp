// Código exacto de cada serie en su fuente oficial, para que cualquiera pueda comprobar el dato en el origen.
// Se deduce de la definición de descarga (`fetch`) de cada indicador, sin pedir nada a la red.
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { Fetch, IndicatorDef, RegionFetch } from "./types.ts";

const DATA = resolve(process.env.DATA_DIR ?? join(dirname(fileURLToPath(import.meta.url)), "../../data"));

/** Una serie de origen: organismo, código tal como lo usa el organismo, qué es y dónde se consulta. */
export interface SeriesRef {
  /** Organismo que publica la serie. */
  org: string;
  /** Código de la serie o del conjunto de datos en la fuente (con sus filtros, si los hay). */
  code: string;
  /** Qué parte del dato es esta serie, cuando el indicador se calcula con varias. */
  role?: string;
  /** Alcance del último dato cuando el desglose solo ofrece una edición específica. */
  latest_scope?: string;
  /** Dirección donde se descarga exactamente esa serie. */
  url?: string;
}

/** Quién marca cada dato como provisional, avance o definitivo: el INE en todos sus datos, y Eurostat y el BCE con su marca de estado. */
export type StatusFrom = "INE" | "Eurostat" | "BCE" | null;

const EUROSTAT_API = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data";
const CGPJ = "https://www.poderjudicial.es/stfls/ESTADISTICA/FICHEROS/3002 Series estadisticas";
const MIR = "https://estadisticasdecriminalidad.ses.mir.es/sec/jaxiPx/files/_px/es/csv_bdsc";

/** Lo que lee cada script de `ingest/scripts` para las series que no se descargan cada noche desde una API con códigos. */
const SCRIPT: Record<string, Omit<SeriesRef, "role">> = {
  "scripts/incibe.py": { org: "INCIBE", code: "Balance anual de ciberseguridad y de la Línea de Ayuda 017", url: "https://www.incibe.es/incibe/informacion-corporativa/que-hacemos#balances" },
  "scripts/criminalidad.py": { org: "Ministerio del Interior", code: "Balance de Criminalidad trimestral (infracciones penales conocidas; últimos 12 meses entre población del INE)", url: "https://estadisticasdecriminalidad.ses.mir.es/publico/portalestadistico/balances.html" },
  "scripts/fotocasa_alquiler.py": { org: "Fotocasa", code: "Índice Inmobiliario Fotocasa, nota de prensa mensual del alquiler (precio medio anunciado, €/m² al mes; tablas de España, comunidades, provincias y capitales)", url: "https://www.fotocasa.es/es/maps/" },
  "scripts/idealista_alquiler.py": { org: "idealista", code: "Informe de precios del alquiler de idealista (precio medio anunciado, €/m² al mes), consultado a mano", url: "https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/" },
  "scripts/serpavi.py": { org: "Ministerio de Vivienda y Agenda Urbana", code: "SERPAVI, base de datos del Sistema Estatal de Índices de Alquiler de Vivienda (vivienda colectiva, mediana)", url: "https://serpavi.mivau.gob.es/" },
  "scripts/carburantes.py": { org: "MITECO", code: "ServiciosRESTCarburantes/PreciosCarburantes/EstacionesTerrestres (media simple de las estaciones)", url: "https://energia.serviciosmin.gob.es/ServiciosRESTCarburantes/PreciosCarburantes/EstacionesTerrestres/" },
  "scripts/recetas_sns.py": { org: "Ministerio de Sanidad", code: "Facturación de receta médica del SNS, datos mensuales por comunidad (CCAA e INGESA)", url: "https://www.sanidad.gob.es/areas/farmacia/consumoMedicamentos/facturacionRecetas/home.htm" },
  "scripts/gasto_sanitario.py": { org: "Ministerio de Sanidad", code: "EGSP, egspGastoReal..xls, Anexo I.1 (% del PIB) y Anexo I.2 (euros por habitante), sector comunidades autónomas", url: "https://www.sanidad.gob.es/estadEstudios/estadisticas/inforRecopilaciones/gastoSanitario2005/home.htm" },
  "scripts/momo.py": { org: "Instituto de Salud Carlos III", code: "MoMo, momo.csv (todos los sexos y edades: defunciones observadas, esperadas y atribuibles a la temperatura)", url: "https://momo.isciii.es/public/momo/data" },
  "scripts/transacciones_vivienda.py": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, tablas 34010110 (España, comunidades y provincias) y 34010210 (municipios)", url: "https://boletinestadistico.transportes.gob.es/2?orden=34000000" },
  "scripts/metcap.py": { org: "Autoridad Independiente de Responsabilidad Fiscal (AIReF)", code: "METCAP, comparador interactivo, hoja «PIB trim CCAA», tasas interanuales", url: "https://www.airef.es/es/datalab/estimacion-pib-trimestral-por-ccaa/" },
  "scripts/valor_tasado.py": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, tablas 35101000 (España, comunidades y provincias) y 35103500 (municipios de más de 25.000 habitantes)", url: "https://boletinestadistico.transportes.gob.es/2?orden=35000000" },
  "scripts/cultura_deporte.py": { org: "Ministerio de Cultura y Ministerio de Educación, Formación Profesional y Deportes", code: "Tabla PC-Axis de cada indicador: cine T2001006, libros T1602001 y museos T11P1010 (CULTURAbase); gasto en cultura de las comunidades T301005 (valores medios por habitante); licencias federadas federado_01 (DEPORTEbase)", url: "https://www.cultura.gob.es/servicios-al-ciudadano/estadisticas/cultura/mc/culturabase/portada.html" },
  "scripts/carburantes_consumo.py": { org: "CORES", code: "consumos-pp-ccaa-provincias.xlsx, hoja «Consumos» (toneladas): gasolinas 95, 97 y 98, y gasóleo A, por comunidad y provincia", url: "https://www.cores.es/sites/default/files/archivos/estadisticas/consumos-pp-ccaa-provincias.xlsx" },
  "scripts/agricultura_mapa.py": { org: "Ministerio de Agricultura, Pesca y Alimentación", code: "Estadísticas agrarias: Cuentas Económicas de la Agricultura, Encuesta de Precios de la Tierra y Encuestas Ganaderas", url: "https://www.mapa.gob.es/es/estadistica/temas/estadisticas-agrarias/" },
  "scripts/puntos_recarga.py": { org: "Ministerio para la Transición Ecológica (registro de puntos de recarga) en el Punto de Acceso Nacional de la DGT", code: "electrolineras.xml (DATEX II, EnergyInfrastructureTablePublication): puntos (refillPoint) de cada estación por provincia; rápidos, los de 50 kW o más", url: "https://nap.dgt.es/datex2/v3/miterd/EnergyInfrastructureTablePublication/electrolineras.xml" },
  "scripts/autoconsumo.py": { org: "Ministerio para la Transición Ecológica", code: "Estadística anual de autoconsumo y almacenamiento energético (operación 23106), hoja «Autoconsumo», tabla «PV <año>»: potencia acumulada (MW) por comunidad y energía neta (GWh) de España", url: "https://www.miteco.gob.es/es/energia/estrategia-normativa/balances/publicaciones/estadistica-de-autoconsumo-y-almacenamiento-energetico-anual.html" },
  "scripts/gas_crudo_cores.py": { org: "CORES", code: "consumos-gas.xlsx (hoja «Consumo por mercados», GWh), importaciones-gas.xlsx (hoja «Todos», GWh) e importaciones-crudo.xlsx (hoja «Todos», miles de toneladas)", url: "https://www.cores.es/es/estadisticas" },
  "scripts/educacion_graduacion.py": { org: "Ministerio de Educación, Formación Profesional y Deportes", code: "EDUCAbase: no-universitaria/alumnado/resultados/<curso>-rd/resumen/l0/resumen_02 (tasa bruta de graduación, ambos sexos)", url: "https://estadisticas.educacion.gob.es/EducaDynPx/educabase/index.htm?type=pcaxis&path=/no-universitaria/alumnado/resultados&file=pcaxis&l=s0" },
  "scripts/educacion.py": { org: "Ministerio de Educación, Formación Profesional y Deportes", code: "EDUCAbase: economicas/gasto/<año>/gasto01, economicas/gasto/series/series_06 (becas), no-universitaria/alumnado/matriculado/series/gen-escolar/escolar_05 (0 a 2 años), no-universitaria/profesorado/estadistica/series/series07, laborales/epa/indi/indi_01 e indi_05", url: "https://estadisticas.educacion.gob.es/EducaDynPx/educabase/index.htm" },
  "scripts/universidades.py": { org: "Ministerio de Ciencia, Innovación y Universidades", code: "Matriculados.xlsx enlazado desde Estudiantes.html (grado, máster y doctorado); UNIVbase: Universitaria/PreciosPublicos/<año>/Grado/PM_Grado_Rama_CA (todas las ramas, primera matrícula, precio medio) y Universitaria/AFIL/GRADO_TASAAFIL/px_afil_grado_tasaafil_rama_sexo_ca (tasa de afiliación a los 4 años)", url: "https://www.ciencia.gob.es/Ministerio/Estadisticas/SIIU/Estudiantes.html" },
  "scripts/violencia_genero.py": { org: "Ministerio de Igualdad (DGVG) y CGPJ", code: "Fichas VMortales_AAAA (tabla 2.1), boletín «Principales datos» mensual y Excel «Series trimestrales Procesos de Violencia de Género» del CGPJ", url: "https://violenciagenero.igualdad.gob.es/violenciaencifras/" },
  "scripts/drogas.py": { org: "Ministerio de Sanidad (Plan Nacional sobre Drogas)", code: "ESTUDES y EDADES, informe nacional en PDF (tablas de evolución y por comunidad autónoma)", url: "https://pnsd.sanidad.gob.es/profesionales/sistemasInformacion/sistemaInformacion/encuestas_ESTUDES.htm" },
  "scripts/encuesta_salud.py": { org: "Ministerio de Sanidad", code: "ESdE, libros MOD1 y MOD3 (tablas por sexo y comunidad autónoma: IMC, consumo de tabaco, sedentarismo y cuadros depresivos)", url: "https://www.sanidad.gob.es/estadEstudios/estadisticas/encuestaSaludEspana/ESdE_2025/ESdE2025Detalles.htm" },
  "scripts/corrupcion.py": { org: "CGPJ", code: "Repositorio de datos sobre procesos por corrupción, resumen nacional de cada trimestre (tipo=RN), suma de cuatro trimestres", url: "https://www.poderjudicial.es/cgpj/es/Temas/Transparencia/Repositorio-de-datos-sobre-procesos-por-corrupcion/Consulta-de-datos/" },
  "scripts/condenados.py": { org: "INE", code: "Tablas 25703 y 25707 (condenados, ambos sexos, 18 o más años) y 59238 y 59589 (población a 1 de julio por edad simple)", url: "https://www.ine.es/jaxiT3/Tabla.htm?t=25703" },
  "scripts/ive.py": { org: "Ministerio de Sanidad", code: "Página de datos estadísticos de IVE: tabla de España (tasa por 1.000 mujeres de 15 a 44 años) y tasa por comunidad autónoma de residencia", url: "https://www.sanidad.gob.es/areas/promocionPrevencion/embarazo/datosEstadisticos.htm" },
  "scripts/causas_muerte.py": { org: "INE", code: "Tabla 73035 (capítulos II, IX y X; ambos sexos; todas las edades; por provincia)", url: "https://www.ine.es/jaxiT3/Tabla.htm?t=73035" },
  "scripts/sivira.py": { org: "Instituto de Salud Carlos III", code: "SiVIRA, informe semanal (tasas ponderadas tasa_iras_pond, tasa_sdgripal_pond, tasa_scov_pond y tasa_irag_pond)", url: "https://cne.isciii.es/es/servicios/enfermedades-transmisibles/enfermedades-a-z/gripe-covid-19-y-otros-virus-respiratorios" },
  "scripts/vih_its.py": { org: "Ministerio de Sanidad", code: "Informes anuales de vigilancia del VIH (tabla 1) y de las ITS (tablas 1, 3, II.2 y II.3)", url: "https://www.sanidad.gob.es/areas/DCVIHT/vihSida/vigilancia/home.htm" },
  "scripts/listas_espera.py": { org: "Ministerio de Sanidad", code: "SISLE-SNS, informe semestral de listas de espera (tablas por comunidad)", url: "https://www.sanidad.gob.es/estadEstudios/estadisticas/sisInfSanSNS/UltDatos.htm" },
  "scripts/pvpc.py": { org: "Red Eléctrica", code: "REData mercados/precios-mercados-tiempo-real, serie PVPC del mercado peninsular (horaria; media de cada día)", url: "https://apidatos.ree.es/es/datos/mercados/precios-mercados-tiempo-real" },
  "scripts/demanda_electrica.py": { org: "Red Eléctrica", code: "REData demanda/evolucion (mensual; comunidades con geo_limit y geo_ids)", url: "https://apidatos.ree.es/es/datos/demanda/evolucion" },
  "scripts/generacion_electrica.py": { org: "Red Eléctrica", code: "REData generacion/estructura-generacion (mensual)", url: "https://apidatos.ree.es/es/datos/generacion/estructura-generacion" },
  "scripts/infraestructuras.py": { org: "IGAE", code: "Estadísticas de ejecución del presupuesto del Estado, capítulo 6 y programas 453A, 453B y 453C (datos a 31 de diciembre)", url: "https://www.igae.pap.hacienda.gob.es/sitios/igae/es-ES/Contabilidad/ContabilidadPublica/CPE/EjecucionPresupuestaria/Paginas/imejecucionpresupuesto.aspx" },
  "scripts/censo_municipios.py": { org: "INE", code: "Censo de Población anual, tablas 68541 y 68540", url: "https://www.ine.es/jaxiT3/Tabla.htm?t=68540" },
  "scripts/renta_municipios.py": { org: "INE", code: "Atlas de Distribución de Renta de los Hogares, tablas 30824 (renta) y 37677 (desigualdad)", url: "https://www.ine.es/jaxiT3/Tabla.htm?t=30824" },
  "scripts/poblacion_municipios.py": { org: "INE", code: "Cifras oficiales de población de los municipios, tabla 29005", url: "https://www.ine.es/jaxiT3/Tabla.htm?t=29005" },
  "scripts/ecv_microdatos.py": { org: "INE", code: "Encuesta de Condiciones de Vida, microdatos transversales base 2013 (ficheros esudbAAd/h/r/p; variables HH021, HH060, HH070, HY020, HY070G, HS011, vhPobreza, vhRentaa, DB040)", url: "https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176807&menu=resultados&idp=1254735976608" },
  "scripts/mercado_trabajo_aeat.py": { org: "Agencia Tributaria", code: "Mercado de trabajo y pensiones en las fuentes tributarias (sites/mercado/<año>): asalariados y salario medio por provincia, edad, sexo, tramos de salario y nacionalidad; pensionistas y pensión media por provincia; desempleados y prestación media por provincia; asalariados y salario medio por sector y provincia; salario medio estimado por comunidad y por deciles", url: "https://sede.agenciatributaria.gob.es/AEAT/Contenidos_Comunes/La_Agencia_Tributaria/Estadisticas/Publicaciones/sites/mercado/2025/mapa.html" },
  "scripts/ventas_empresas_aeat.py": { org: "Agencia Tributaria", code: "Ventas, empleo y salarios en grandes empresas y pymes, selección de series trimestrales (BT_series.xlsx): ventas totales, ventas interiores por destino, perceptores y rendimiento bruto medio por sector, datos originales; tasas interanuales deflactadas y corregidas de calendario", url: "https://sede.agenciatributaria.gob.es/static_files/AEAT/Estudios/Estadisticas/Informes_Estadisticos/Informes_VESGE/VESGETRIM/BT_series.xlsx" },
  "scripts/margenes_empresas_aeat.py": { org: "Observatorio de Márgenes Empresariales", code: "Datos anuales (hoja BdD): S.2. Resultado bruto de explotación (IS) entre A. Ventas y otros ingresos (IS), por rama de la CNAE; Datos trimestrales: S.2. Indicador de resultado bruto de explotación entre A. Ventas totales, suma de cuatro trimestres", url: "https://sede.agenciatributaria.gob.es/static_files/Sede/Tema/Estadisticas/Observatorio_margenes_empresariales/Datos_margenes_empresariales/Datos_anuales.xlsx" },
  "scripts/impuesto_patrimonio_aeat.py": { org: "Agencia Tributaria, Estadística de los declarantes del Impuesto sobre el Patrimonio", code: "Resumen del impuesto por comunidades autónomas (partidas del modelo 714) y 025 Base imponible (tramos)", url: "https://sede.agenciatributaria.gob.es/AEAT/Contenidos_Comunes/La_Agencia_Tributaria/Estadisticas/Publicaciones/sites/patrimonio/2024/mapa.html" },
  "scripts/impuesto_sociedades_aeat.py": { org: "Agencia Tributaria, Cuentas anuales no consolidadas del Impuesto sobre Sociedades", code: "Principales variables por comunidad autónoma, por sectores y por dimensión, y por signo del resultado contable", url: "https://sede.agenciatributaria.gob.es/AEAT/Contenidos_Comunes/La_Agencia_Tributaria/Estadisticas/Publicaciones/sites/sociedadest2/2024/mapa.html" },
  "scripts/irpf_conceptos.py": { org: "Agencia Tributaria, Estadística de los declarantes del IRPF", code: "Resumen del impuesto por género (resumen, datos económicos, deducciones y situación familiar), total", url: "https://sede.agenciatributaria.gob.es/AEAT/Contenidos_Comunes/La_Agencia_Tributaria/Estadisticas/Publicaciones/sites/irpf/2024/mapa.html" },
  "scripts/iva_partidas_aeat.py": { org: "Agencia Tributaria, Estadística por partidas del IVA", code: "Estructura comparativa del impuesto, declaraciones agregadas (importes totales) y principales partidas por provincias", url: "https://sede.agenciatributaria.gob.es/AEAT/Contenidos_Comunes/La_Agencia_Tributaria/Estadisticas/Publicaciones/sites/ivapartidas/2025/mapa.html" },
  "scripts/impuestos_especiales_aeat.py": { org: "Agencia Tributaria, Informe anual de Impuestos Especiales", code: "Alcohol.xlsm, Tabaco.xlsm, Hidrocarburos.xlsm y Medios de Transporte.xlsx, hoja BdD", url: "https://sede.agenciatributaria.gob.es/Sede/estadisticas/estadisticas-impuesto/informe-impuestos-especiales.html" },
  "scripts/movilidad_laboral_aeat.py": { org: "Agencia Tributaria, Movilidad del mercado de trabajo en las fuentes tributarias", code: "Movilidad y tasas de variación por comunidades, provincias y edades", url: "https://sede.agenciatributaria.gob.es/AEAT/Contenidos_Comunes/La_Agencia_Tributaria/Estadisticas/Publicaciones/sites/mmt/2024-2025/mapa.html" },
  "scripts/autonomos_irpf.py": { org: "Agencia Tributaria", code: "Estadística de los rendimientos de actividades económicas en el IRPF (sites/rae/<año>): cuadro «Tributación de la actividad por modalidad de determinación del rendimiento y Comunidad autónoma», rendimiento total atribuible / número de empresarios", url: "https://sede.agenciatributaria.gob.es/AEAT/Contenidos_Comunes/La_Agencia_Tributaria/Estadisticas/Publicaciones/sites/rae/2024/mapa.html" },
  "scripts/llegadas_irregulares.py": { org: "Ministerio del Interior (vía ACNUR)", code: "Informe quincenal de inmigración irregular; serie mensual de ACNUR, data.unhcr.org/population/get/timeseries, España (geo 729), grupos 4797 (mar Mediterráneo), 4798 (tierra) y 5634 (ruta atlántica a Canarias)", url: "https://data.unhcr.org/en/situations/europe-sea-arrivals/location/24567" },
  "scripts/pensiones_sexo.py": { org: "Seguridad Social", code: "Pensiones en vigor por régimen, clase de pensión y sexo, fichero mensual REGaaaamm.xlsx: fila «Total sistema», número y pensión media de hombres y mujeres (total pensiones y jubilación)", url: "https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios/Estadisticas/EST23/EST24" },
  "scripts/pensiones_territorios.py": { org: "Seguridad Social", code: "Pensiones en vigor por comunidades autónomas y provincias, fichero mensual CAaaaamm.xlsx", url: "https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios/Estadisticas/EST23" },
  "scripts/afiliados_municipios.py": { org: "Seguridad Social (Tesorería General)", code: "Afiliados en alta laboral, Datos Municipios, último día del mes: Total afiliados por régimen (AfiliadosMuni-MM-AAAA.xlsx)", url: "https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios/Estadisticas/EST8/EST10/EST305/c43ad8ea-fe79-4329-ac8e-e5758f3c4d7a/6609c55f-65e4-4e64-b1ab-8917fce27a84" },
  "scripts/incendios_effis.py": { org: "Comisión Europea, Copernicus EFFIS (evaluación rápida de daños)", code: "API burntareas/current, country=ES, area_ha >= 30, sumando area_ha por año de firedate y provincia", url: "https://api.effis.emergency.copernicus.eu/rest/2/burntareas/current/?country=ES&area_ha__gte=30&ordering=-area_ha" },
  "scripts/terremotos_ign.py": { org: "Instituto Geográfico Nacional (IGN)", code: "Catálogo de terremotos, magnitud 3 o más desde 2003: terremotos con epicentro en cada provincia o a menos de 12 millas de su costa, por año", url: "https://www.ign.es/web/ign/portal/sis-catalogo-terremotos" },
  "scripts/zonas_inundables.py": { org: "Ministerio para la Transición Ecológica (SNCZI)", code: "mapas de riesgo de inundación de origen fluvial, T = 100 y T = 500 años, capa de población: suma de habitantes afectados (num_afe_zi) por municipio", url: "https://www.miteco.gob.es/es/cartografia-y-sig/ide/descargas/agua/riesgo-inundacion-fluvial-t100.html" },
  "scripts/presupuesto_ue.py": { org: "Comisión Europea, DG de Presupuestos", code: "eu_budget_spending_and_revenue_<desde>-<hasta>.xlsx, una hoja por año: TOTAL EXPENDITURE, TOTAL NGEU, TOTAL own resources + TOTAL Balances and adjustments y Gross National Income de cada país", url: "https://commission.europa.eu/strategy-and-policy/eu-budget/long-term-eu-budget/2021-2027/spending-and-revenue_en" },
  "scripts/fondos_cohesion.py": { org: "Comisión Europea, DG de Política Regional (cohesiondata)", code: "conjunto pbbz-hmfu (2021-2027 EU payment details), ms=ES, fondos ERDF, ESF+, JTF y CF: total_net_payments y actual_plan_eu_amt_latest_adop por año", url: "https://cohesiondata.ec.europa.eu/resource/pbbz-hmfu.json?$where=ms=%27ES%27" },
  "scripts/eurobarometro.py": { org: "Comisión Europea, Eurobarómetro estándar", code: "volumen A (xlsx) de cada oleada desde la 94, en el Portal de Datos Abiertos de la UE (conjuntos sNNNN_NNN_N_stdNNN_eng); cada pregunta se busca por su texto en inglés", url: "https://data.europa.eu/api/hub/search/datasets/s3613_105_2_std105_eng" },
  "scripts/sueldos_alcaldes.py": { org: "Ministerio para la Transformación Digital y de la Función Pública (ISPA)", code: "retribuciones_alcaldes.xlsx de cada edición del ISPA (ispa<N + 1>/retrib_<N>): «TOTAL PERCIBIDO» y «RÉGIMEN DEDICACIÓN» por ayuntamiento", url: "https://digital.gob.es/content/dam/portal-mtdfp/funcion-publica/dgfp/ispa/ispa2025/retrib_2024/retribuciones_alcaldes.xlsx" },
  "scripts/deficit_ccaa_igae.py": { org: "IGAE", code: "Contabilidad nacional trimestral de la administración regional, T_CCAA_Det.xlsx: fila B.9 (capacidad o necesidad de financiación) del cuarto trimestre acumulado, hojas «b» (% del PIB)", url: "https://www.igae.pap.hacienda.gob.es/sitios/igae/es-ES/Contabilidad/ContabilidadNacional/Publicaciones/Documents/CCAA-Trimestral/T_CCAA_Det.xlsx" },
  "scripts/contratacion_placsp.py": { org: "Ministerio de Hacienda (Plataforma de Contratación del Sector Público)", code: "Datos abiertos de la Plataforma: ZIP mensuales sindicacion_643 (licitaciones de los perfiles, sin menores), sindicacion_1044 (plataformas agregadas) y sindicacion_1143 (contratos menores); resultados ResultCode 1, 2, 8 y 9 con adjudicatario, la primera vez que se publican; importe TaxExclusiveAmount del lote adjudicado; ofertas ReceivedTenderQuantity; procedimiento ProcedureCode 3 = negociado sin publicidad", url: "https://www.hacienda.gob.es/es-ES/GobiernoAbierto/Datos%20Abiertos/Paginas/LicitacionesContratante.aspx" },
  "scripts/cnmc_telecom.py": { org: "Comisión Nacional de los Mercados y la Competencia (CNMC)", code: "CNMCData, conjuntos «Telecomunicaciones Mensual» (España, mes a mes) y «Telecomunicaciones Geográfico» (provincias, a 31 de diciembre): líneas de banda ancha fija minorista (y las FTTH), líneas de telefonía móvil sin las asociadas a máquinas, portabilidades móviles importadas y estaciones base 5G (NSA, NSA DSS y SA). Licencia CC BY-SA 4.0", url: "https://catalogodatos.cnmc.es/dataset?q=%22Telecomunicaciones+Mensual%22" },
  "scripts/cobertura_banda_ancha.py": { org: "Ministerio para la Transformación Digital y de la Función Pública", code: "Informe de cobertura de banda ancha, Excel Cobertura_BA_España_AAAA-AAAA_MUN_PROV_CCAA_Nacional_datosgob: hojas Municipio_%hogar, Provincia_%hogar, CCAA_%hogar y Nacional_%hogar, columnas «FTTH», «Cob. 1Gbps descarga condiciones máxima demanda» y «5G» de cada junio", url: "https://digital.gob.es/en/telecomunicaciones-infraestructuras-digitales/areas-interes/banda-ancha/informacion-cobertura" },
  "scripts/tesoro_deuda.py": { org: "Tesoro Público", code: "Estadísticas mensuales de la deuda del Estado: hojas 2 (vida media, columna «Total vida media»), 3 (tipo de interés medio, «Tipo interés medio total»), 9 (distribución por tenedores, saldos de «Banco de España», «No residentes» y «Total») y 12 (tipos de las nuevas emisiones, «Rendimiento efectivo medio»), con sus históricos desde 2001", url: "https://www.tesoro.es/deuda-publica/estad%C3%ADsticas-mensuales" },
  "scripts/comercio_exterior.py": { org: "Agencia Tributaria (Aduanas)", code: "Ficheros territoriales mensuales, por provincia de origen o destino. Comercio declarado sin las posiciones WWWWWWWW e YYYYYYYY", url: "https://sede.agenciatributaria.gob.es/Sede/estadisticas/estadisticas-comercio-exterior.html" },
  "scripts/calidad_aire.py": { org: "Ministerio para la Transición Ecológica", code: "Datos oficiales de calidad del aire del año AAAA (página datos-oficiales-AAAA.html): ficheros PM2.5_DD_AAAA.csv y PM10_DD_AAAA.csv del ZIP de datos diarios y PM25_HH_AAAA.csv y PM10_HH_AAAA.csv del de datos horarios, para los puntos de muestreo que no están en el diario", url: "https://www.miteco.gob.es/es/calidad-y-evaluacion-ambiental/temas/atmosfera-y-calidad-del-aire/evaluacion-y-datos-de-calidad-del-aire/datos.html" },
  "scripts/dgt_municipios.py": { org: "Dirección General de Tráfico", code: "Datos municipales de información general, DatosMunicipalesGeneral_AAAA.xlsx (columnas Población Total, Parque Turismos, Parque Turismos (<15 años), Parque Total y Distintivo 0)", url: "https://www.dgt.es/menusecundario/dgt-en-cifras/dgt-en-cifras-resultados/dgt-en-cifras-detalle/Datos-municipales-informacion-general-2025/" },
  "scripts/cgpj_duraciones.py": { org: "Consejo General del Poder Judicial", code: "Estimación de los tiempos medios de los asuntos terminados, un Excel por órgano (AAAAMMDD <órgano> - Duraciones.xlsx): hoja del total del órgano y hoja «despidos» de lo social, fila de cada Tribunal Superior de Justicia y de España", url: "https://www.poderjudicial.es/cgpj/es/Temas/Estadistica-Judicial/Estadistica-por-temas/Actividad-de-los-organos-judiciales/Estimacion-de-los-tiempos-medios-de-los-asuntos-terminados/" },
  "scripts/personal_aapp.py": { org: "Ministerio para la Transformación Digital y de la Función Pública", code: "Boletín estadístico del personal al servicio de las Administraciones Públicas (Registro Central de Personal), tabla 1.6 «Distribución territorial de efectivos por administración pública»: columna Total", url: "https://digital.gob.es/funcion-publica/dgfp/registro-central-personal/boletin" },
  "scripts/delitos_odio.py": { org: "Ministerio del Interior", code: "Portal Estadístico de Criminalidad, tabla 06001 «Hechos conocidos por causa de delitos de odio desglosado por tipo hecho» (carpetas Datos6, Datos62124 y Datos6historico): fila Total general, total de ámbitos y de calificación", url: "https://estadisticasdecriminalidad.ses.mir.es/publico/portalestadistico/delitosOdio" },
  "scripts/prestaciones_desempleo.py": { org: "Ministerio de Trabajo", code: "Prestaciones por Desempleo (PRD), prd_MM_AA.xlsx y su republicación con datos definitivos: hoja PRD-E1 (beneficiarios por nivel y tasa de cobertura de cada mes) y hoja PRD-7 (beneficiarios por comunidad y provincia)", url: "https://www.mites.gob.es/es/estadisticas/prestaciones_SS_otra_proteccion/PRD/welcome.htm" },
  "scripts/paro_provincias.py": { org: "SEPE", code: "Estadística de empleo del mes (ESTADISTICA_DE_EMPLEO.xls), hoja 6.2: demandas pendientes de demandantes parados por comunidad y provincia, columna TOTAL; el último mes, de los datos de avance (paroprovsector.xls)", url: "https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/empleo/estadisticas-nuevas.html" },
  "scripts/bajas_it.py": { org: "Seguridad Social", code: "Estadística de incapacidad temporal, Excel mensual de todo el sistema (Publicacion_IT_SISTEMA_<año>_<mes>.xlsx el año en curso; «mcss+inss+ism» los cerrados), hoja «Datos mensuales»: indicadores 25 (procesos iniciados), 21 (en vigor al final del mes), 19 y 20 (finalizados y sus días) y 22 (trabajadores protegidos por contingencias comunes), por provincia", url: "https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios/Estadisticas/EST45/e7077d9a-8057-465a-909d-c3354c74bffd" },
  "scripts/accidentes_trabajo.py": { org: "Ministerio de Trabajo", code: "Estadística de Accidentes de Trabajo, datos anuales definitivos: ATR_AAAA_I.xlsx, hojas ATR-I.1.2 (índice de incidencia de los accidentes con baja en jornada) y ATR-I.4.2 (de los mortales en jornada), y ATR_AAAA_A.xlsx, hoja ATR-A.1.1 (accidentes en jornada por gravedad), por comunidad y provincia", url: "https://www.mites.gob.es/es/estadisticas/condiciones_trabajo_relac_laborales/EAT/welcome.htm" },
  "scripts/cuentas_ayuntamientos.py": { org: "Ministerio de Hacienda", code: "CONPREL, liquidaciones de los presupuestos de las entidades locales, base Access de cada año (LiquidacionesAAAA.accdb): tablas tb_economica_cons (derechos y obligaciones reconocidas por capítulo, consolidados) y tb_funcional_cons (gasto por área), de los ayuntamientos (código «AA» de tb_inventario)", url: "https://serviciostelematicosext.hacienda.gob.es/SGFAL/CONPREL" },
  "scripts/tipos_municipales.py": { org: "Ministerio de Hacienda", code: "Consulta de información impositiva municipal, ImpuestosExcel.aspx?provincia=TODAS&anosel=AAAA: columnas «Urbana» (tipo del IBI), «De 12 a 15,99 CV» (cuota del IVTM de turismos) y «Tipo Gravamen» del ICIO", url: "https://serviciostelematicosext.hacienda.gob.es/SGFAL/ConsultaTipos" },
  "scripts/viajeros_ine.py": { org: "INE", code: "Estadística de Transporte de Viajeros, tablas 20239 (España por tipo de transporte), 20240 (autobús urbano por comunidad) y 20193 (metro y autobús de las ciudades con metro), viajeros transportados", url: "https://www.ine.es/jaxiT3/Tabla.htm?t=20239" },
  "scripts/precios_alimentos.py": { org: "Ministerio de Agricultura, Pesca y Alimentación", code: "Precios medios nacionales (Excel precios_medios_nacionales_AAAA, hoja «Precios semanales»): Aceite de oliva virgen extra, <0,8º (€/100kg), salida de almazara, dividido entre 100", url: "https://www.mapa.gob.es/es/estadistica/temas/estadisticas-agrarias/economia/precios-medios-nacionales/" },
  "scripts/panel_consumo.py": { org: "Ministerio de Agricultura, Pesca y Alimentación", code: "Panel de consumo alimentario en hogares: <año>-datos-mensuales-panel-consumo-hogares-ccaa-base2021.xlsx (fila .TOTAL ALIMENTACION, columna GASTO X CAPITA)", url: "https://www.mapa.gob.es/es/alimentacion/temas/consumo-tendencias/panel-de-consumo-alimentario/series-anuales/" },
  "scripts/embalses.py": { org: "Ministerio para la Transición Ecológica", code: "Boletín Hidrológico, servicio ArcGIS Embalses_Total (agua_actual y agua_total de cada embalse cada semana), sumado por la provincia donde cae cada embalse (capa Provincias_de_España)", url: "https://www.miteco.gob.es/es/agua/temas/evaluacion-de-los-recursos-hidricos/boletin-hidrologico.html" },
  "scripts/aeropuertos_aena.py": { org: "AENA", code: "Informe mensual de tráfico de la red de AENA (Excel de informes-mensuales.html?anio=AAAA): hoja del mes, columna «Total» de pasajeros de cada aeropuerto español", url: "https://www.aena.es/es/estadisticas/informes-mensuales.html" },
  "scripts/puertos.py": { org: "Puertos del Estado", code: "Cuadros resumen mensuales del tráfico portuario: hojas «Total tráfico» (toneladas), «Pasajeros total» y «Pasajeros crucero» por autoridad portuaria, mes del año", url: "https://www.puertos.es/datos/estadisticas/mensuales" },
  "scripts/regulacion_empleo.py": { org: "Ministerio de Trabajo", code: "Estadística de Regulación de Empleo, reg_MM_AAAA.xlsx: hoja REG-1, fila TOTAL (trabajadores afectados por despidos colectivos, suspensión de contrato y reducción de jornada del mes)", url: "https://www.mites.gob.es/es/estadisticas/condiciones_trabajo_relac_laborales/REG/welcome.htm" },
  "scripts/huelgas.py": { org: "Ministerio de Trabajo", code: "Estadística de Huelgas y Cierres Patronales, hue_MM_AA.xls: hoja HUE-E1 (huelgas, participantes y jornadas no trabajadas de cada mes)", url: "https://www.mites.gob.es/es/estadisticas/condiciones_trabajo_relac_laborales/HUE/welcome.htm" },
  "scripts/convenios_colectivos.py": { org: "Ministerio de Trabajo", code: "Estadística de Convenios Colectivos, avance CCT_MM_AAAA.xls: hoja CCT-2.1 (variación salarial media pactada y jornada media pactada del total de convenios, por año de efectos económicos)", url: "https://www.mites.gob.es/es/estadisticas/condiciones_trabajo_relac_laborales/CCT/welcome.htm" },
  "scripts/viviendas_transmitidas_aeat.py": { org: "Agencia Tributaria, Estadística de viviendas transmitidas en el IRPF", code: "Número de viviendas y valor de transmisión, y viviendas por comunidad autónoma, provincia y año de adquisición; tipo de transmisión: onerosa", url: "https://sede.agenciatributaria.gob.es/AEAT/Contenidos_Comunes/La_Agencia_Tributaria/Estadisticas/Publicaciones/sites/irpfviviendatransmitida/2024/mapa.html" },
  "scripts/irpf_alquiler.py": { org: "Agencia Tributaria", code: "Estadística de viviendas declaradas en el IRPF, irpfvivienda/<año>/mapa.html → cuadro «Rentabilidad y precios de alquiler (como vivienda habitual) por Comunidad autónoma y provincia»", url: "https://sede.agenciatributaria.gob.es/Sede/estadisticas/estadisticas-impuesto/estadistica-viviendas-declaradas-irpf.html" },
  "scripts/reclamaciones_bde.py": { org: "Banco de España", code: "Memoria de Reclamaciones, MSR<año>.pdf o MSR<año>_Anejos.pdf, cuadro A1.1 (reclamaciones presentadas por provincia)", url: "https://www.bde.es/wbe/es/publicaciones/informes-memorias-anuales/memoria-reclamaciones/" },
  "scripts/residencias_imserso.py": { org: "IMSERSO", code: "Censo de Centros Residenciales, datos abiertos cenres_<año>_agregado_provincia (CSV por provincia: N_CENTROS, RES_PERM, RES_PERM_H/M, GES_*, residentes por edad ED2-ED4)", url: "https://imserso.es/el-imserso/documentacion/estadisticas/censo-de-centros-residenciales-en-espana" },
  "scripts/dependencia_saad.py": { org: "IMSERSO", code: "Informe mensual del SAAD, estsisaad_AAAAMMDD.xlsx: hojas EVO_derecho y EVO_resolPIA (personas con derecho y con prestación; la lista de espera es la resta), 9TiempoEspera (días de la solicitud a la resolución de prestación) y 41benpresaad (prestaciones por tipo)", url: "https://imserso.es/el-imserso/documentacion/estadisticas/sistema-autonomia-atencion-dependencia-saad/estadisticas-mensual" },
  "scripts/eticce_tablas.py": { org: "INE", code: "Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas (ETICCE), tablas de INEbase de cada edición (una rama nueva cada año), «Resultados por comunidades autónomas» de las empresas de 10 o más empleados (y la tabla de las de menos de 10, sin fila de «Total Empresas»): fila «Total Empresas» de la variable, buscada por su rótulo (la letra del cuestionario cambia de una edición a otra)", url: "https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176743&menu=resultados&idp=1254735576692" },
  "scripts/demografia_empresas.py": { org: "INE", code: "Demografía Armonizada de Empresas, tablas de INEbase del año (una rama nueva cada año): «Stock de empresas», «Nacimientos de empresas» y «Muertes provisionales de empresas» por comunidades y ciudades autónomas, actividad principal y estrato de asalariados (fila de todas las actividades y todos los estratos), y «Supervivencias de empresas nacidas en N por actividad principal y año» (fila «Todas las actividades (en porcentaje)»)", url: "https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736161927&menu=resultados&idp=1254735576550" },
  "scripts/sector_tic.py": { org: "INE", code: "Indicadores del Sector TIC: series 2008-2021 (tablas 59240 coste salarial por hora, 59241 por trabajador y mes, 59242 valor de la producción de bienes TIC y 59243 saldo comercial de bienes TIC, fila «TOTAL SECTOR TIC») y, desde 2017, las tablas de la rama de cada año «Ganancia media por hora, trabajador y mes en el sector TIC», «Valor y distribución de la producción de bienes TIC por grupo de productos» y «Distribución y saldo del comercio exterior de bienes TIC por grupos de productos»", url: "https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176742&menu=resultados&idp=1254735576692" },
  "scripts/alta_tecnologia.py": { org: "INE", code: "Indicadores de Alta Tecnología, tablas de INEbase del año (una rama nueva cada año): «Ocupados en los sectores de alta y media-alta tecnología por comunidades autónomas» (total nacional), «Indicadores estructurales en los sectores de alta tecnología» (número de empresas y cifra de negocios del total), «Exportaciones de productos de alta tecnología» y «Tasa de cobertura del comercio exterior de productos de alta tecnología»", url: "https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176979&menu=resultados&idp=1254735576669" },
  "scripts/plan_concertado.py": { org: "Ministerio de Derechos Sociales, Consumo y Agenda 2030", code: "Plan Concertado de Prestaciones Básicas de Servicios Sociales, memorias de evaluación: PDF «Evolución del Plan Concertado 1988-AAAA», cuadros de proyectos financiados (centros de servicios sociales), cobertura municipal y poblacional, distribución del gasto por partidas y personas trabajadoras", url: "https://www.dsca.gob.es/es/derechos-sociales/servicios-sociales/prestaciones-basicas/memorias-evaluacion" },
  "scripts/fondo_reserva.py": { org: "Seguridad Social", code: "Fondo de Reserva de la Seguridad Social, Informe a las Cortes Generales (PDF anual): cuadro «Datos acumulados», fila «VALOR FONDO DE RESERVA», y gráfico «Evolución del Fondo de Reserva» para los años anteriores al cuadro", url: "https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios/FondoReserva/39728/1726/1727" },
  "scripts/sepe_estadistica.py": { org: "SEPE", code: "Estadística de empleo del mes (ESTADISTICA_DE_EMPLEO.xls), por comunidad y provincia: hojas 6.2 (parados por edad), 6.2.1 y 6.2.2 (parados hombres y mujeres, columna TOTAL), 6.8 (parados por sección de actividad, agrupada en sectores), 6.11 (demandas de empleo por clasificación, columna TOTAL) y 6.12 (demandantes no ocupados, columna TOTAL)", url: "https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/empleo/estadisticas-nuevas.html" },
  "scripts/pnc_imserso.py": { org: "IMSERSO", code: "Pensiones no contributivas, informe mensual: evolpncs.csv (España) y provpncs.csv (comunidades y provincias)", url: "https://imserso.es/documents/20123/121856/provpncs.csv" },
};

/**
 * De dónde salen los periodos más recientes de un fichero de adelanto (`con-adelanto`): el organismo y la página que
 * apunta el script que lo escribe (`organismo` o lo que va antes de la primera coma de `source`, y `source_url`).
 * Así el MCP y la ficha citan la fuente original del último dato (el BOE, el SEPE…), no la ruta del fichero.
 */
/** Lo que lee un script para cada uno de sus indicadores, cuando cada uno sale de un fichero distinto. Manda sobre `SCRIPT`. */
const POR_INDICADOR: Record<string, Omit<SeriesRef, "role">> = {
  "paro-registrado-extranjeros": { org: "SEPE", code: "Estadística de empleo del mes (ESTADISTICA_DE_EMPLEO.xls), hoja 1.13 (demandas de empleo de extranjeros por clasificación, sexo y edad): columna PARADOS, fila «TOTAL EDAD» de ambos sexos", url: "https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/empleo/estadisticas-nuevas.html" },
  "demandantes-empleo-extranjeros": { org: "SEPE", code: "Estadística de empleo del mes (ESTADISTICA_DE_EMPLEO.xls), hoja 6.13 (demandas de empleo de extranjeros por edad, comunidades y provincias): columna TOTAL", url: "https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/empleo/estadisticas-nuevas.html" },
  "paro-registrado-mas-dos-anos": { org: "SEPE", code: "Estadística de empleo del mes (ESTADISTICA_DE_EMPLEO.xls), hoja 1.7.1 (parados por duración de la demanda, sexo y edad): columna «> 24 MESES», fila «TOTAL EDAD» de ambos sexos", url: "https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/empleo/estadisticas-nuevas.html" },
  "paro-registrado-estudios-primarios": { org: "SEPE", code: "Estadística de empleo del mes (ESTADISTICA_DE_EMPLEO.xls), hoja 6.4 (parados por nivel de estudios terminados, comunidades y provincias): suma de las columnas sin estudios, estudios primarios incompletos y estudios primarios completos", url: "https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/empleo/estadisticas-nuevas.html" },
  "paro-registrado-estudios-secundarios": { org: "SEPE", code: "Estadística de empleo del mes (ESTADISTICA_DE_EMPLEO.xls), hoja 6.4 (parados por nivel de estudios terminados, comunidades y provincias): estudios secundarios, suma de las columnas «PROGRAM. F.P.» y «EDUCACIÓN GENERAL»", url: "https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/empleo/estadisticas-nuevas.html" },
  "paro-registrado-estudios-superiores": { org: "SEPE", code: "Estadística de empleo del mes (ESTADISTICA_DE_EMPLEO.xls), hoja 6.4 (parados por nivel de estudios terminados, comunidades y provincias): estudios postsecundarios, suma de las columnas «TÉC. PROF. SUP.», «PRIMER CICLO», «SEGUNDO Y TERCER CICLO» y «OTROS»", url: "https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/empleo/estadisticas-nuevas.html" },
  "paro-registrado-universitarios": { org: "SEPE", code: "Estadística de empleo del mes (ESTADISTICA_DE_EMPLEO.xls), hoja 6.4 (parados por nivel de estudios terminados, comunidades y provincias): suma de las columnas «PRIMER CICLO» y «SEGUNDO Y TERCER CICLO»", url: "https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/empleo/estadisticas-nuevas.html" },
  "paro-registrado-fp": { org: "SEPE", code: "Estadística de empleo del mes (ESTADISTICA_DE_EMPLEO.xls), hoja 6.4 (parados por nivel de estudios terminados, comunidades y provincias): suma de las columnas «PROGRAM. F.P.» y «TÉC. PROF. SUP.»", url: "https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/empleo/estadisticas-nuevas.html" },
  "fondo-reserva-dotaciones-mei": { org: "Seguridad Social", code: "Fondo de Reserva de la Seguridad Social, Informe a las Cortes Generales (PDF anual): cuadro «Datos acumulados», fila «MEI», diferencia entre el acumulado de un año y el del anterior", url: "https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios/FondoReserva/39728/1726/1727" },
  "paro-registrado-25-44": { org: "SEPE", code: "Estadística de empleo del mes (ESTADISTICA_DE_EMPLEO.xls), hoja 6.2 (parados por edad, comunidades y provincias): suma de las columnas de 25 a 44 años", url: "https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/empleo/estadisticas-nuevas.html" },
  "paro-registrado-mayores-45": { org: "SEPE", code: "Estadística de empleo del mes (ESTADISTICA_DE_EMPLEO.xls), hoja 6.2 (parados por edad, comunidades y provincias): suma de las columnas de 45 años en adelante", url: "https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/empleo/estadisticas-nuevas.html" },
  "paro-registrado-larga-duracion": { org: "SEPE", code: "Estadística de empleo del mes (ESTADISTICA_DE_EMPLEO.xls), hoja 6.10 (parados por edad y duración de la demanda, comunidades y provincias): columnas «DE MAS DE 1 AÑO» de menores y de mayores de 25 años", url: "https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/empleo/estadisticas-nuevas.html" },
  "paro-registrado-larga-duracion-pct": { org: "SEPE", code: "Estadística de empleo del mes (ESTADISTICA_DE_EMPLEO.xls), hoja 6.10: columnas «DE MAS DE 1 AÑO» entre la columna TOTAL, por cien", url: "https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/empleo/estadisticas-nuevas.html" },
  "viviendas-protegidas-iniciadas": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, fichero «VP_M_ 1.3.XLS» (tabla 1.3, calificaciones provisionales, planes estatales y autonómicos, por meses)", url: "https://boletinestadistico.transportes.gob.es/2?orden=31000000" },
  "viviendas-protegidas-terminadas": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, fichero «VP_M_ 1.6.XLS» (tabla 1.6, calificaciones definitivas, planes estatales y autonómicos, por meses)", url: "https://boletinestadistico.transportes.gob.es/2?orden=31000000" },
  "viviendas-protegidas-terminadas-alquiler": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, fichero «VP_M_ 1.6.3.2.XLS» y «VP_M_ 1.6.3.3.XLS» (calificaciones definitivas de viviendas para alquiler sin y con opción a compra, sumadas)", url: "https://boletinestadistico.transportes.gob.es/2?orden=31000000" },
  "viviendas-protegidas-terminadas-promotor-publico": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, fichero «VP_M_ 1.6.2.2.XLS» (tabla 1.6.2.2, calificaciones definitivas de promotor público)", url: "https://boletinestadistico.transportes.gob.es/2?orden=31000000" },
  "rehabilitacion-protegida-viviendas": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, fichero «VP_M_ 2.6.XLS» (tabla 2.6, aprobaciones definitivas de rehabilitación protegida, planes estatales y autonómicos)", url: "https://boletinestadistico.transportes.gob.es/2?orden=31000000" },
  "viviendas-libres-iniciadas": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, fichero 32100500 (tabla 3.1, viviendas libres iniciadas, series mensuales)", url: "https://boletinestadistico.transportes.gob.es/2?orden=32000000" },
  "viviendas-libres-terminadas": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, fichero 32101000 (tabla 3.2, viviendas libres terminadas, series mensuales)", url: "https://boletinestadistico.transportes.gob.es/2?orden=32000000" },
  "parque-viviendas": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, fichero 33100500 (tabla 1, total de viviendas por comunidades autónomas y provincias)", url: "https://boletinestadistico.transportes.gob.es/2?orden=33000000" },
  "viviendas-principales": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, fichero 33102000 (tabla 2, viviendas principales y no principales; columna «Principales»)", url: "https://boletinestadistico.transportes.gob.es/2?orden=33000000" },
  "precio-suelo-urbano": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, fichero 36400500 (tabla 4, precio medio del metro cuadrado de suelo urbano)", url: "https://boletinestadistico.transportes.gob.es/2?orden=36000000" },
  "transacciones-suelo": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, fichero 36100500 (tabla 1, número total de transacciones de suelo)", url: "https://boletinestadistico.transportes.gob.es/2?orden=36000000" },
  "valor-transacciones-suelo": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, fichero 36200500 (tabla 2, valor de las transacciones de suelo, total; de miles a millones de euros)", url: "https://boletinestadistico.transportes.gob.es/2?orden=36000000" },
  "superficie-transacciones-suelo": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, fichero 36300500 (tabla 3, superficie de las transacciones de suelo, total)", url: "https://boletinestadistico.transportes.gob.es/2?orden=36000000" },
  "precio-vivienda-protegida-m2": { org: "Ministerio de Vivienda y Agenda Urbana", code: "Boletín estadístico, fichero 35102500 (tabla 2, valor tasado medio de vivienda protegida)", url: "https://boletinestadistico.transportes.gob.es/2?orden=35000000" },
  "formacion-adultos": { org: "Ministerio de Educación, Formación Profesional y Deportes", code: "EDUCAbase: laborales/epa/forper/forper_1_01 (población de 25 a 64 años que participa en educación-formación, por comunidad autónoma; ambos sexos)", url: "https://estadisticas.educacion.gob.es/EducaDynPx/educabase/index.htm?type=pcaxis&path=/laborales/epa/forper&file=pcaxis&l=s0" },
  "egresados-afiliados": {"org": "Ministerio de Ciencia, Innovación y Universidades", "code": "px_afil_grado_tasaafil_rama_sexo_ca (territorio correspondiente; tipo de universidad, modalidad y rama: Total; 4 años; ambos sexos; tasa de afiliación de todos los egresados)", "url": "https://estadisticas.ciencia.gob.es/jaxiPx/Tabla.htm?L=0&file=px_afil_grado_tasaafil_rama_sexo_ca.px&path=/Universitaria/AFIL/GRADO_TASAAFIL/l0/"},
  "muertes-suicidio": { org: "INE", code: "Tabla 9936 (lista reducida, causa 098 «Suicidio y lesiones autoinfligidas»; ambos sexos; todas las edades; por provincia)", url: "https://www.ine.es/jaxiT3/Tabla.htm?t=9936" },
  "renta-agraria": { org: "Ministerio de Agricultura, Pesca y Alimentación", code: "Cuentas Económicas de la Agricultura: cea-resultados-nacionales-1990-<año>, cea-<año>-avance y cea-resultados-regionales-<año> (fila «G = (C-D+E-F) RENTA AGRARIA»)", url: "https://www.mapa.gob.es/es/estadistica/temas/estadisticas-agrarias/economia/cuentas-economicas-agricultura/" },
  "precio-tierra": { org: "Ministerio de Agricultura, Pesca y Alimentación", code: "Encuesta de Precios de la Tierra: precios-medios-de-las-tierras-de-uso-agrario--resultados-<año>, Cuadro 1 (euros por hectárea)", url: "https://www.mapa.gob.es/es/estadistica/temas/estadisticas-agrarias/economia/tierra-precios/" },
  "cabezas-porcino": { org: "Ministerio de Agricultura, Pesca y Alimentación", code: "Encuestas Ganaderas: efectivos_ganado.xlsx (variable 01Tanimales, porcino) y resultados_<mes><año>_<especie>.xlsx del último periodo", url: "https://www.mapa.gob.es/es/estadistica/temas/estadisticas-agrarias/ganaderia/encuestas-ganaderas/" },
  "cabezas-bovino": { org: "Ministerio de Agricultura, Pesca y Alimentación", code: "Encuestas Ganaderas: efectivos_ganado.xlsx (variable 01Tanimales, bovino) y resultados_<mes><año>_<especie>.xlsx del último periodo", url: "https://www.mapa.gob.es/es/estadistica/temas/estadisticas-agrarias/ganaderia/encuestas-ganaderas/" },
  "cabezas-ovino": { org: "Ministerio de Agricultura, Pesca y Alimentación", code: "Encuestas Ganaderas: efectivos_ganado.xlsx (variable 01Tanimales, ovino) y resultados_<mes><año>_<especie>.xlsx del último periodo", url: "https://www.mapa.gob.es/es/estadistica/temas/estadisticas-agrarias/ganaderia/encuestas-ganaderas/" },
  "cabezas-caprino": { org: "Ministerio de Agricultura, Pesca y Alimentación", code: "Encuestas Ganaderas: efectivos_ganado.xlsx (variable 01Tanimales, caprino) y resultados_<mes><año>_<especie>.xlsx del último periodo", url: "https://www.mapa.gob.es/es/estadistica/temas/estadisticas-agrarias/ganaderia/encuestas-ganaderas/" },
  "profesores-no-universitarios": { org: "Ministerio de Educación, Formación Profesional y Deportes", code: "EDUCAbase: no-universitaria/profesorado/estadistica/series/l0/series03 (profesorado de enseñanzas de régimen general, todos los centros)", url: "https://estadisticas.educacion.gob.es/EducaDynPx/educabase/index.htm?type=pcaxis&path=/no-universitaria/profesorado/estadistica/series&file=pcaxis&l=s0" },
  "profesoras-pct": { org: "Ministerio de Educación, Formación Profesional y Deportes", code: "EDUCAbase: no-universitaria/profesorado/estadistica/series/l0/series06 (porcentaje de mujeres en el profesorado de régimen general, todos los centros)", url: "https://estadisticas.educacion.gob.es/EducaDynPx/educabase/index.htm?type=pcaxis&path=/no-universitaria/profesorado/estadistica/series&file=pcaxis&l=s0" },
  "eutanasias": { org: "Ministerio de Sanidad", code: "InformeAnualEutanasia_<año>.pdf, tabla «Prestaciones por CCAA» (prestaciones de ayuda para morir realizadas)", url: "https://www.sanidad.gob.es/areas/calidadAsistencial/eutanasia/home.htm" },
  "eutanasias-pct-defunciones": { org: "Ministerio de Sanidad", code: "InformeAnualEutanasia_<año>.pdf, tabla «Prestaciones por CCAA» (porcentaje sobre el total de defunciones)", url: "https://www.sanidad.gob.es/areas/calidadAsistencial/eutanasia/home.htm" },
  "donantes-organos": { org: "Organización Nacional de Trasplantes", code: "Balance-Actividad-Donacion-y-Trasplante-Organos-<año>.pdf, tabla 1 (donantes por comunidad) y gráfica de donantes desde 1989", url: "https://www.ont.es/informacion-a-los-profesionales-4/https-www-ont-es-informacion-a-los-profesionales-4-actividad-de-donacion-y-trasplante-4-5/" },
  "donantes-organos-pmp": { org: "Organización Nacional de Trasplantes", code: "Balance-Actividad-Donacion-y-Trasplante-Organos-<año>.pdf, tabla 1 (donantes por millón de población)", url: "https://www.ont.es/informacion-a-los-profesionales-4/https-www-ont-es-informacion-a-los-profesionales-4-actividad-de-donacion-y-trasplante-4-5/" },
  "trasplantes-organos": { org: "Organización Nacional de Trasplantes", code: "Balance-Actividad-Donacion-y-Trasplante-Organos-<año>.pdf (total de trasplantes de órganos)", url: "https://www.ont.es/informacion-a-los-profesionales-4/https-www-ont-es-informacion-a-los-profesionales-4-actividad-de-donacion-y-trasplante-4-5/" },
  "precio-gas-mibgas": { org: "MIBGAS", code: "MIBGAS_Data_<año>.xlsx, hoja del índice, columna «MIBGAS Index [EUR/MWh]» con área ES (media de los días de cada mes)", url: "https://www.mibgas.es/es/market-results" },
  "deficit-estado-mes": { org: "Intervención General de la Administración del Estado (IGAE)", code: "M_ESTADO_<año>.xlsx, Tabla1a, fila B.9 «Capacidad (+) o necesidad (-) de financiación» (millones, acumulado del año)", url: "https://www.igae.pap.hacienda.gob.es/sitios/igae/es-ES/Contabilidad/ContabilidadNacional/Publicaciones/Paginas/EstadoOperacionesNF.aspx" },
  "deficit-estado-mes-pib": { org: "Intervención General de la Administración del Estado (IGAE)", code: "M_ESTADO_<año>.xlsx, Tabla1b, fila B.9 «Capacidad (+) o necesidad (-) de financiación» (% del PIB, acumulado del año)", url: "https://www.igae.pap.hacienda.gob.es/sitios/igae/es-ES/Contabilidad/ContabilidadNacional/Publicaciones/Paginas/EstadoOperacionesNF.aspx" },
  "operaciones-aeropuertos": { org: "AENA", code: "Informe mensual de tráfico (Excel), hoja «Ranking mensual», tabla «OPERACIONES», columna «Total» de cada aeropuerto y fila «Total aeropuertos españoles»", url: "https://www.aena.es/es/estadisticas/informes-mensuales.html" },
  "mercancias-aeropuertos": { org: "AENA", code: "Informe mensual de tráfico (Excel), hoja «Ranking mensual», tabla «MERCANCÍA» (kilos), columna «Total» de cada aeropuerto y fila «Total aeropuertos españoles»", url: "https://www.aena.es/es/estadisticas/informes-mensuales.html" },
  "empresas-innovadoras-pct": { org: "INE", code: "Encuesta sobre Innovación en las Empresas (EIE), «% de empresas innovadoras (de producto o de proceso de negocio)» en el periodo de tres años (titular de la nota de prensa EIE<año>; hasta 2022, nota en PDF eie_<año>)", url: "https://www.ine.es/dyngs/Prensa/EIE2024.htm" },
  "empresas-ia-pct": { org: "INE", code: "Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas (ETICCE), empresas de 10 o más empleados, «% de empresas que emplean tecnologías de Inteligencia Artificial» (titular de la nota de prensa ETICCE<año-1>1T<año>)", url: "https://www.ine.es/dyngs/Prensa/ETICCE20251T2026.htm" },
  "empresas-venden-internet-pct": { org: "INE", code: "Encuesta sobre el Uso de TIC y del Comercio Electrónico en las Empresas (ETICCE), empresas de 10 o más empleados, «% de empresas que han realizado ventas por comercio electrónico» (titular de la nota de prensa ETICCE<año-1>1T<año>)", url: "https://www.ine.es/dyngs/Prensa/ETICCE20251T2026.htm" },
  "personas-sin-hogar-alojadas": { org: "INE", code: "Encuesta de Centros y Servicios de Atención a las Personas Sin Hogar y en Exclusión Residencial (operación 216), «media diaria de personas alojadas» (titular de la nota de prensa ECAPSH<año>; hasta 2022, nota en PDF ecapsh_<año>)", url: "https://www.ine.es/dyngs/Prensa/ECAPSH2024.htm" },
  "familias-numerosas": { org: "Ministerio de Derechos Sociales, Consumo y Agenda 2030", code: "Estadística de familias numerosas, datos básicos de cada año, tabla FAN 3 «Títulos de familia numerosa por categoría, comunidad autónoma y provincia. Total familias» (títulos en vigor, total)", url: "https://www.dsca.gob.es/es/derechos-sociales/familias/estadisticas" },
  "siniestros-trafico-victimas": { org: "Dirección General de Tráfico", code: "Series-Historicas-Anuario-Accidentes-<año>.xlsx, hoja Acc_Vict (tabla 1, TOTAL) y Acc_Vict_I-U_Provincias (tabla 7)", url: "https://www.dgt.es/menusecundario/dgt-en-cifras/dgt-en-cifras-resultados/" },
  "heridos-hospitalizados-trafico": { org: "Dirección General de Tráfico", code: "Series-Historicas-Anuario-Accidentes-<año>.xlsx, hoja Vict_I-U (tabla 2, heridos hospitalizados) y HG_I-U-Provincias (tabla 9)", url: "https://www.dgt.es/menusecundario/dgt-en-cifras/dgt-en-cifras-resultados/" },
  "adjudicaciones-obras-transportes": { org: "Ministerio de Transportes y Movilidad Sostenible", code: "Boletín Estadístico, cuadro 02100200 «Adjudicaciones del Grupo: Ministerio, organismos autónomos y entidades públicas estatales. Total construcción», columna TOTAL (miles de euros)", url: "https://cdn.transportes.gob.es/estadistica/BoletinOnline/02100200.xls" },
  "trafico-autopistas-peaje": { org: "Ministerio de Transportes y Movilidad Sostenible", code: "Boletín Estadístico, cuadro 06010000 «Tráfico en autopistas estatales de peaje. Total», intensidad media diaria, columna TOTAL", url: "https://cdn.transportes.gob.es/estadistica/BoletinOnline/06010000.xls" },
  "trafico-autopistas-peaje-pesados": { org: "Ministerio de Transportes y Movilidad Sostenible", code: "Boletín Estadístico, cuadro 06010000 «Tráfico en autopistas estatales de peaje. Total», intensidad media diaria, columna VEHÍCULOS PESADOS", url: "https://cdn.transportes.gob.es/estadistica/BoletinOnline/06010000.xls" },
  "licitacion-publica": { org: "Ministerio de Transportes y Movilidad Sostenible", code: "Boletín Estadístico, cuadro 01100500 «Licitación oficial por agente contratante. Administraciones Públicas. Total construcción», columna TOTAL (miles de euros)", url: "https://cdn.transportes.gob.es/estadistica/BoletinOnline/01100500.xls" },
  "mercancias-carretera": { org: "Ministerio de Transportes y Movilidad Sostenible", code: "Boletín Estadístico, cuadro 05101000 «Toneladas transportadas, según tipo de desplazamiento» (EPTMC), columna TOTAL (miles de toneladas)", url: "https://cdn.transportes.gob.es/estadistica/BoletinOnline/05101000.xls" },
};

function adelanto(file: string, def: IndicatorDef): Omit<SeriesRef, "role"> {
  try {
    const f = JSON.parse(readFileSync(join(DATA, file), "utf8")) as { organismo?: string; source?: string; source_url?: string };
    if (f.source) {
      const org = f.organismo ?? f.source.split(",")[0].trim();
      const code = f.source.startsWith(`${org}, `) ? f.source.slice(org.length + 2) : f.source;
      return { org, code, ...(f.source_url ? { url: f.source_url } : {}) };
    }
  } catch {
    // sin fichero todavía: se cita la ruta
  }
  return { org: def.source, code: `periodos más recientes: data/${file}` };
}

const filtros = (f: Record<string, string>) => Object.entries(f).map(([k, v]) => `${k}=${v}`).join(", ");

function refs(f: Fetch, def: IndicatorDef, role?: string): SeriesRef[] {
  const r = (x: SeriesRef): SeriesRef[] => [role ? { ...x, role } : x];
  switch (f.kind) {
    case "ine-serie":
      return r({ org: "INE", code: f.code, url: `https://servicios.ine.es/wstempus/js/ES/DATOS_SERIE/${f.code}?nult=24&tip=A` });
    case "ine-tpx":
      return r({ org: "INE", code: `tabla ${f.table} (${f.match.join(", ")}${f.yearVar ? ", cada año" : ""})`, url: `https://www.ine.es/jaxi/Tabla.htm?tpx=${f.table}` });
    case "eurostat": {
      const q = new URLSearchParams({ ...f.filters, geo: f.geo });
      return r({ org: "Eurostat", code: `${f.dataset} (${filtros({ ...f.filters, geo: f.geo })})`, url: `${EUROSTAT_API}/${f.dataset}?${q}` });
    }
    case "ecb":
      return r({ org: "BCE", code: f.key, url: `https://data.ecb.europa.eu/data/datasets/${f.key.split(".")[0]}/${f.key}` });
    case "bde":
      return r({ org: "Banco de España", code: `${f.code} (cuadro ${f.table})`, url: `https://www.bde.es/webbe/es/estadisticas/compartido/datos/csv/${f.table}.csv` });
    case "con-historia":
      return [...refs(f.of, def, role), { org: def.source, code: `años anteriores: data/${f.file}`, role: "años anteriores a la serie actual" }];
    case "con-adelanto":
      return [...refs(f.of, def, role), { ...adelanto(f.file, def), role: "periodos más recientes, que esta fuente publica antes" }];
    case "y-despues":
      return [...refs(f.of, def, role), ...refs(f.then, def, "periodos más recientes, que esta fuente publica antes")];
    case "ratio":
      return [...refs(f.a, def, "numerador"), ...refs(f.b, def, "denominador")];
    case "diff":
      return [...refs(f.a, def, "A, en A − B"), ...refs(f.b, def, "B, en A − B")];
    case "producto":
      return [...refs(f.a, def, "primer factor"), ...refs(f.b, def, "segundo factor")];
    case "suma":
      return f.of.flatMap((x, k) => refs(x, def, `sumando ${k + 1} de ${f.of.length}`));
    case "rolling":
      return refs(f.of, def, role ?? `suma de los últimos ${f.n} periodos`);
    case "aeat":
      return r({ org: "Agencia Tributaria", code: `Informe de Recaudación Tributaria, hoja «Ingresos tributarios», bloque ${f.tax}`, url: "https://sede.agenciatributaria.gob.es/static_files/Sede/Tema/Estadisticas/Recaudacion_Tributaria/Informes_mensuales/Cuadros_estadisticos_series_es_es.xlsx" });
    case "embalses":
      return r({ org: "MITECO", code: `Boletín Hidrológico, Embalses_Total${f.uso ? ` (uso ${f.uso})` : ""}`, url: "https://services-eu1.arcgis.com/RvnYk1PBUJ9rrAuT/arcgis/rest/services/Embalses_Total/FeatureServer/0" });
    case "cgpj":
      return r({ org: "CGPJ", code: `${f.file}, hoja «${f.sheet}»${f.block ? `, bloque «${f.block}»` : ""}`, url: encodeURI(`${CGPJ}/${f.file}.xlsx`) });
    case "cgpj-crisis":
      return r({ org: "CGPJ", code: `Efecto de la crisis en los órganos judiciales, hoja ${f.sheet}`, url: "https://www.poderjudicial.es/cgpj/es/Temas/Estadistica-Judicial/Estudios-e-Informes/Efecto-de-la-Crisis-en-los-organos-judiciales/" });
    case "mir-anual":
      return r({ org: "Ministerio del Interior", code: f.path, url: `${MIR}/${f.path}.csv_bdsc` });
    case "eia":
      return r({ org: "EIA (Estados Unidos)", code: f.series, url: `https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=${f.series}&f=M` });
    case "omie":
      return r({ org: "OMIE", code: "marginalpdbc (precio marginal del mercado diario peninsular, zona española de OMIE, columna española)", url: "https://www.omie.es/es/file-access-list?parents%5B0%5D=/&parents%5B1%5D=Mercado%20Diario&parents%5B2%5D=1.%20Precios&dir=Precios%20horarios%20del%20mercado%20diario%20en%20Espa%C3%B1a&realdir=marginalpdbc" });
    case "oecd-infra":
      return r({ org: "OCDE (Foro Internacional del Transporte)", code: `OECD.ITF,DSD_INFRINV@DF_INFRINV,1.0 / ESP.A.INV.EUR.${f.mode}.${f.real ? "Q" : "V"}`, url: `https://sdmx.oecd.org/public/rest/data/OECD.ITF,DSD_INFRINV@DF_INFRINV,1.0/ESP.A.INV.EUR.${f.mode}.${f.real ? "Q" : "V"}?format=csvfile` });
    case "oecd":
      return r({ org: "OCDE", code: `${f.flow} / ${f.key}${f.then ? ` y, desde el cambio de método, ${f.then}` : ""}`, url: `https://sdmx.oecd.org/public/rest/data/${f.flow}/${f.then ?? f.key}?format=csvfile` });
    case "oil":
      return r({ org: "Comisión Europea", code: `Weekly Oil Bulletin, «Prices with taxes», ${f.area === "ES" ? "España" : "media de la UE"}, ${f.product === "euro95" ? "Euro-super 95" : "gasóleo de automoción"}`, url: "https://energy.ec.europa.eu/data-and-analysis/weekly-oil-bulletin_en" });
    case "ss-afiliacion-media":
      return r({ org: "Seguridad Social", code: "Serie de afiliación media por regímenes, total sistema", url: "https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios/Estadisticas/EST8/EST10/EST290/EST291" });
    case "ss-nacional":
      return r({ org: "Seguridad Social", code: `banco de datos PX «Afiliados en alta laboral», total nacional${f.regimen ? ", regímenes de autónomos (con y sin SETA)" : ""} (${f.cuenta === "media" ? "media mensual" : "último día del mes"})`, url: "https://w6.seg-social.es/PXWeb/pxweb/es/" });
    case "ss-px":
      return r({ org: "Seguridad Social", code: `banco de datos PX, «${f.file.replace(/\.px$/, "")}»${Object.keys(f.match ?? {}).length ? `: ${Object.entries(f.match!).map(([k, v]) => `${k} = ${Array.isArray(v) ? v.join(" + ") : v}`).join("; ")}` : ", totales"}`, url: "https://w6.seg-social.es/PXWeb/pxweb/es/" });
    case "static":
      if (f.script === "scripts/mercados_sociedad.py" || f.script === "scripts/estadisticas_publicas.py") return r({ org: def.source.split(",")[0], code: def.name, url: def.source_url });
      return r(POR_INDICADOR[def.id] ?? SCRIPT[f.script] ?? { org: def.source, code: `elaborada con ${f.script} a partir de la fuente`, ...(def.source_url ? { url: def.source_url } : {}) });
  }
}

/** Las series de origen del dato de España de un indicador. */
export function seriesRefs(def: IndicatorDef): SeriesRef[] {
  if (def.id === "nomina-pensiones") {
    return [
      { ...SCRIPT["scripts/pensiones_territorios.py"], role: "Importe total desde noviembre de 2026" },
      { org: "Banco de España", code: "D_1JCDP000 (cuadro be2420)", role: "Número de pensiones hasta octubre de 2026", url: "https://www.bde.es/webbe/es/estadisticas/compartido/datos/csv/be2420.csv" },
      { org: "Banco de España", code: "D_1JCDI000 (cuadro be2421)", role: "Media hasta octubre de 2026", url: "https://www.bde.es/webbe/es/estadisticas/compartido/datos/csv/be2421.csv" },
    ];
  }
  if (def.fetch.kind === "static" && def.fetch.script === "scripts/comercio_exterior.py") {
    return [{org: "Agencia Tributaria (Aduanas)", code: "Serie Ccio total. Comercio declarado de terceros países y de la UE. Serie histórica hasta diciembre de 2023 y nueva metodología desde enero de 2024", url: "https://sede.agenciatributaria.gob.es/Sede/estadisticas/estadisticas-comercio-exterior/principales-resultados.html"}];
  }
  return refs(def.fetch, def);
}

/** Las series de origen de la media de la UE (y, si es de Eurostat, de cada país, con su código de país en `geo`). */
export function euRefs(def: IndicatorDef): SeriesRef[] {
  return def.eu ? refs(def.eu, def) : [];
}

/** La serie de origen del dato de cada territorio (comunidades, provincias o municipios). */
export function regionRef(spec: RegionFetch, def: IndicatorDef): SeriesRef {
  switch (spec.kind) {
    case "ine-tabla": {
      // Con adelanto: los periodos que otra publicación de la fuente lleva por delante de la tabla también se citan.
      const mas = spec.adelanto ? adelanto(spec.adelanto, def) : undefined;
      return {
        org: "INE",
        code: `tabla ${spec.table} (${spec.match.join(" · ")}${spec.plus ? ` + ${spec.plus.map((x) => x.join(" · ")).join(" + ")}` : ""}${spec.div ? `, dividido entre ${spec.div.join(" · ")}` : ""})` + (mas && !mas.code.startsWith("periodos más recientes") ? `; periodos más recientes: ${mas.code}` : ""),
        url: `https://www.ine.es/jaxiT3/Tabla.htm?t=${spec.table}`,
      };
    }
    case "ine-csv-poblacion":
      return { org: "INE", code: `tabla ${spec.table} (todas las edades, total)`, url: `https://www.ine.es/jaxiT3/Tabla.htm?t=${spec.table}` };
    case "bde-ccaa":
      return { org: "Banco de España", code: `${spec.prefix}_<comunidad> (cuadro ${spec.table})`, url: `https://www.bde.es/webbe/es/estadisticas/compartido/datos/csv/${spec.table}.csv` };
    case "bde-nombres":
      return { org: "Banco de España", code: `«${spec.prefix}. <territorio>» (cuadro ${spec.table})`, url: `https://www.bde.es/webbe/es/estadisticas/compartido/datos/csv/${spec.table}.csv` };
    case "sepe-paro":
      return { org: "SEPE", code: "Paro_por_municipios_<año>_csv (datos abiertos)", url: "https://sede.sepe.gob.es/es/portaltrabaja/resources/sede/datos_abiertos/datos/" };
    case "ss-px":
      return { org: "Seguridad Social", code: `banco de datos PX, «${spec.file.replace(/\.px$/, "")}»${spec.then ? ` y, después, «${spec.then.file.replace(/\.px$/, "")}»` : ""}, por «${spec.region}»`, url: "https://w6.seg-social.es/PXWeb/pxweb/es/" };
    case "ss-afiliados":
      return { org: "Seguridad Social", code: `banco de datos PX «Afiliados en alta laboral», por provincia (${spec.cuenta === "media" ? "media mensual" : "último día del mes"})`, url: "https://w6.seg-social.es/PXWeb/pxweb/es/" };
    case "cgpj":
    case "cgpj-crisis":
    case "mir-anual":
      return refs(spec, def)[0];
    case "suma-provincias": {
      const p = def.prov && def.prov.kind !== "suma-provincias" ? regionRef(def.prov, def) : { org: def.source, code: "provincias" };
      return { ...p, code: `${p.code}, suma de las provincias de cada comunidad` };
    }
    case "ine-op":
      return { org: "INE", code: `series «<comunidad>. ${spec.nombre}. Dato base» de la operación ${spec.op}`, url: `https://servicios.ine.es/wstempus/js/ES/SERIES_OPERACION/${spec.op}` };
    case "static":
      if (spec.script === "scripts/mercados_sociedad.py") return { org: def.source.split(",")[0], code: def.name + " por comunidad autónoma", url: def.source_url };
      if (spec.script === "scripts/estadisticas_publicas.py") return { org: "FOGASA", code: def.name + (spec === def.ccaa ? ", suma de las provincias de cada comunidad" : ", cuadro mensual por provincia"), url: def.source_url };
      return POR_INDICADOR[def.id] ?? SCRIPT[spec.script] ?? { org: def.source, code: `elaborada con ${spec.script} a partir de la fuente`, ...(def.source_url ? { url: def.source_url } : {}) };
  }
}

/** Quién marca el estado de los datos de una descarga; null si la fuente no lo dice o si se mezclan fuentes que no lo dicen. */
export function statusFrom(f: Fetch): StatusFrom {
  switch (f.kind) {
    case "ine-serie":
    case "ine-tpx":
      return "INE";
    case "eurostat":
      return "Eurostat";
    case "ecb":
      return "BCE";
    case "con-historia":
    case "con-adelanto":
    case "rolling":
      return statusFrom(f.of);
    case "y-despues": {
      const [a, b] = [statusFrom(f.of), statusFrom(f.then)];
      return a && a === b ? a : null;
    }
    case "ratio":
    case "producto":
    case "diff": {
      const [a, b] = [statusFrom(f.a), statusFrom(f.b)];
      return a && a === b ? a : null;
    }
    case "suma": {
      const st = f.of.map((x) => statusFrom(x));
      return st[0] && st.every((x) => x === st[0]) ? st[0] : null;
    }
    default:
      return null;
  }
}
