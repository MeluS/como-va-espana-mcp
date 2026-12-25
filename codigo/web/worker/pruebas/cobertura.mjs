// Que el servidor MCP tenga todo lo que tiene la web, y con el mismo periodo. Decidido el 3-12-2026:
// «hay que asegurarse de que el mcp siempre está actualizado con los datos de la web y si hay que ampliar las
// herramientas se amplían».
//
//   node web/worker/pruebas/cobertura.mjs        contra `npx wrangler dev --port 8787 --local`, con web/dist recién compilada
//   WEB_URL=https://comovaespana.es node web/worker/pruebas/cobertura.mjs     contra producción (lo lanza produccion.py --mcp)
//
// Falla si:
//  1. Hay un fichero de data/, un apartado de la web (una carpeta de primer nivel de dist/) o una página fija dentro de un
//     apartado (src/pages/<apartado>/<página>, SUBPAGINAS) que no está en COBERTURA,
//     con la herramienta del MCP que lo da o con el motivo por el que no hace falta. Un fichero o una página nuevos
//     obligan a decidir aquí cómo llegan al MCP. Solo en local, porque mira el repositorio.
//  2. La herramienta que se declara para cada uno da error o no trae el campo que se pide.
//  3. Un indicador que enlaza la web no existe en el MCP.
//  4. El periodo que da el MCP no es el que enseña la web: cada ficha de indicador, cada comunidad y provincia, una
//     muestra de municipios, la portada, las secciones, el mapa de la inflación, el alquiler anunciado y la ECV.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';

const WEB = (process.env.WEB_URL ?? 'http://127.0.0.1:8787').replace(/\/$/, '');
const URL_MCP = process.env.MCP_URL ?? `${WEB}/mcp`;
const LOCAL = ['127.0.0.1', 'localhost', '[::1]'].includes(new URL(WEB).hostname);
const RAIZ = new URL('../../../', import.meta.url).pathname;
const DIST = path.join(RAIZ, 'web/dist');
// En producción pasan 200 ms entre el comienzo de una consulta al MCP y el de la siguiente, vayan en fila o a la vez:
// 300 por minuto, por debajo de las 450 que el servidor deja a cada cliente (worker/mcp/limites.js).
const PAUSA = LOCAL ? 0 : 200;
// En producción los indicadores se comprueban de varios en varios. De uno en uno, con 3.600 datos, la prueba pasaba de
// una hora, `produccion.py` la cortaba a los 15 minutos y la noche se quedó sin ella del 20 al 22-12-2026.
const PARALELO = Math.max(1, Number(process.env.PARALELO ?? (LOCAL ? 1 : 6)));
const MUESTRA_MUNICIPIOS = Number(process.env.MUNICIPIOS ?? (LOCAL ? 60 : 12));

// --- Lo que se declara a mano ---------------------------------------------------------------------------------
// Cada entrada: [herramienta, argumentos, campo que tiene que venir] o { fuera: 'por qué no hace falta en el MCP' }.
// Las claves admiten «*» (cualquier texto sin barras).

const DATOS = {
  'europa/informes-cruces.json': ['cruzar_datos', { cruce: 'infancia' }, 'ediciones'],
  'europa/tipsho60.json': ['cruzar_datos', { cruce: 'precio-frente-a-ingresos' }, 'ventanas'],
  'lgtbi/fuentes.json': ['fuentes_lgtbi', {}, 'fuentes'],
  'lgtbi/evidencia/cis-3568-2026.csv': ['fuentes_lgtbi', {id:'cis-3568'}, 'fuentes.0.evidencia_encuesta.hash_csv'],
  'lgtbi/evidencia/fra-d1_1-espana-2023.csv': ['fuentes_lgtbi', {id:'fra-iii-2023'}, 'fuentes.0.agregado_verificado.hash_csv'],
  'catalog.json': ['buscar_indicadores', { consulta: 'paro' }, 'indicadores'],
  'podcast/episodios.json': ['sobre_los_datos', {}, 'podcast.feed'], // episodios del podcast semanal (ingest/podcast)
  'adelantos/*.json': { fuera: 'la descarga nocturna completa con ellos la serie del indicador; llegan al MCP dentro de cada indicador' },
  'historico/*.json': { fuera: 'la descarga nocturna los une a la serie (paro desde 1976); llegan dentro de consultar_indicador' },
  // El aviso de revisión caduca cuando cambia el dato. Se comprueba para cada serie en indicadores().
  'estado/revision-fuentes.json': ['consultar_indicador', { indicador: 'graduacion-eso' }, 'ultimo_dato'],
  'estado/universidades.json': { fuera: 'diagnóstico de descarga por tabla para el panel. Las series se consultan en consultar_indicador' },
  'estado/reintentos.json': { fuera: 'lista interna del revisor de datos (reintentos.py); lo que se está reintentando lo da sobre_los_datos en control_de_calidad.se_esta_reintentando' },
  'cambios.json': { fuera: 'registro interno de qué cambió cada noche (fechas de las páginas para los buscadores)' },
  'cuentas-locales/deuda-viva.json': { fuera: 'deuda de cada ayuntamiento en miles de euros, de la que sale la serie ayto-deuda-habitante; la deuda por habitante llega en consultar_territorio y consultar_indicador' },
  'cuentas-locales/conprel.json': { fuera: 'registro interno de qué año de CONPREL se leyó y en qué estado (avance o definitivo); el estado de cada año llega en ultimo_dato.estado de los indicadores ayto-*' },
  'balance/index.json': ['comparar_presidentes', {}, 'presidentes'],
  'balance/*.json': ['balance_presidente', { presidente: 'Sánchez' }, 'indicadores'],
  'balance/ipc-indice.json': { fuera: 'índice de precios que usa el cálculo del balance; llega dentro de cada balance' },
  'calendario/calendario.json': ['proximas_publicaciones', { dias: 30 }, 'publicaciones'],
  'calendario/ultimas.json': ['ultimos_datos', {}, null],
  'informes/calendario.json': ['informes_de_organismos', { dias: 400 }, 'proximos'],
  'informes/recientes.json': ['informes_de_organismos', {}], // la lista puede estar vacía si no ha salido nada
  'articulos-datos/*.json': ['ultimos_datos', { dias: 45, limite: 40 }, null], // `noticia` en cada publicación con artículo
  'informes/articulos/*.json': ['informes_de_organismos', {}], // `articulos`, y el texto entero con `articulo`
  'ocu/catalogo.json': ['estudios_consumo', { fuente: 'ocu' }, 'estudios'],
  'ocu/ediciones/*.json': ['estudios_consumo', { fuente: 'ocu' }, 'estudios'], // cifras solo con permiso del canal y validación
  'ocu/estado.json': { fuera: 'vigilancia y revisiones internas; la ficha pública comunica las ediciones y los motivos de ausencia de resultados' },
  'parametros/parametros.json': ['parametros_oficiales', {}, 'grupos'],
  'vivienda/censo-viviendas.json': ['datos_a_fondo', { tema: 'viviendas_sin_residentes' }, 'vacias'],
  'europa/regiones-ue.json': ['consultar_territorio', { lugar: 'Andalucía' }, 'europa'],
  'trafico/fallecidos-24h.json': ['consultar_indicador', { indicador: 'muertes-trafico' }, 'en_lo_que_va_de_ano'],
  'trabajo/nomina.json': ['calculadoras', { calculo: 'sueldo_neto', sueldo: 30000 }, 'entre_los_asalariados'],
  'impuestos/esfuerzo-fiscal.json': ['datos_a_fondo', { tema: 'presion_y_esfuerzo_fiscal' }, 'esfuerzo_fiscal'],
  'impuestos/gasto-funciones.json': ['calculadoras', { calculo: 'recibo_impuestos', sueldo: 30000 }, 'a_que_se_dedica'],
  'trabajo/accidentes-avance.json': ['consultar_indicador', { indicador: 'accidentes-trabajo-mortales' }, 'en_lo_que_va_de_ano'],
  'alimentos/precios-origen.json': ['datos_a_fondo', { tema: 'precios_de_los_alimentos', consulta: 'aceite' }, 'precios_en_origen'],
  'alimentos/origen-mercas.json': ['datos_a_fondo', { tema: 'precios_de_los_alimentos' }, 'origen_y_mercas'],
  'alimentos/consumo-hogares.json': ['datos_a_fondo', { tema: 'consumo_de_alimentos' }, 'categorias'],
  'catalogo-fuentes/catalogo.json': ['buscar_catalogo', { consulta: 'defunciones causa' }, 'tablas'],
  'catalogo-fuentes/estado.json': { fuera: 'fecha de la última comprobación del índice del INE y Eurostat; la da buscar_catalogo en sus resultados y la vigila frescura.py' },
  'agua/sequia.json': ['consultar_indicador', { indicador: 'agua-embalsada' }, 'sequia_y_escasez'],
  'medio-ambiente/clima-normales.json': ['donde_vivir', { sol: 3, invierno: 2 }, 'primeros.0.por_que.0.texto'],
  'medio-ambiente/incendios-effis/mayores.json': ['consultar_indicador', { indicador: 'superficie-quemada' }, 'mayores_incendios'],
  'medio-ambiente/incendios-effis/*.json': { fuera: 'incendios de cada año sin la geometría, que incendios_effis.py guarda para sumar; lo que suman llega en consultar_indicador y consultar_territorio (superficie-quemada)' },
  'medio-ambiente/riesgos-naturales.json': ['datos_a_fondo', { tema: 'riesgos_naturales' }, 'desastres_que_mas_costaron.0'],
  'medio-ambiente/zonas-inundables.json': ['datos_a_fondo', { tema: 'riesgos_naturales', consulta: 'Paiporta' }, 'municipios_en_zona_inundable.0.en_zona_inundable'],
  'medio-ambiente/terremotos.json': ['datos_a_fondo', { tema: 'terremotos' }, 'por_anio.0.el_mayor'],
  'europa/presupuesto-ue.json': ['consultar_indicador', { indicador: 'ue-saldo-presupuesto' }, 'presupuesto_ue'],
  'justicia/balances-criminalidad.json': ['consultar_indicador', { indicador: 'criminalidad-infracciones', desde:'2025-Q4', hasta:'2025-Q4' }, 'dato_del_intervalo'],
  'justicia/corrupcion-trimestres.json': ['consultar_indicador', { indicador: 'corrupcion-acusados' }, 'por_trimestre'],
  'europa/fondos-cohesion.json': ['consultar_indicador', { indicador: 'fondos-cohesion-pagado-pct' }, 'por_programa'],
  'europa/eurobarometro.json': { fuera: 'oleadas del Eurobarómetro que eurobarometro.py guarda para no volver a bajarlas; sus cifras llegan en consultar_indicador (confianza-ue, confianza-gobierno…), con la UE y los 27 países' },
  'igualdad/victimas-mortales.json': ['consultar_indicador', { indicador: 'victimas-mortales-violencia-genero' }, 'fecha_de_corte'],
  'vivienda/zonas-tensionadas.json': ['datos_a_fondo', { tema: 'zonas_tensionadas' }, 'por_comunidad'],
  'agua/embalses.json': ['datos_a_fondo', { tema: 'embalses', consulta: 'Almendra' }, 'embalses'],
  'comercio/socios.json': ['datos_a_fondo', { tema: 'comercio_exterior', consulta: 'Huelva' }, 'territorios'],
  'comercio/meses/*.csv.gz': { fuera: 'resumen de cada uno de los doce últimos meses que comercio_exterior.py guarda para no volver a bajar 120 ficheros de la AEAT; lo que suman llega en datos_a_fondo (comercio_exterior)' },
  'empleo/personal-administraciones.json': ['consultar_indicador', { indicador: 'personal-administraciones' }, 'por_administracion'],
  'telecom/operadores.json': ['datos_a_fondo', { tema: 'telecomunicaciones' }, 'movil'],
  'comercio/paises.json': { fuera: 'nombres de los países de la clasificación de la AEAT, que comercio_exterior.py guarda para no volver a bajarla; llegan dentro de cada país en datos_a_fondo' },
  'agua/embalses-provincia.json': { fuera: 'la provincia de cada embalse, que embalses.py guarda para no volver a preguntarla; llega dentro de cada embalse en datos_a_fondo' },
  'demografia/proyecciones.json': ['consultar_indicador', { indicador: 'poblacion' }, 'proyeccion_ine'],
  'energia/importaciones-origen.json': ['consultar_indicador', { indicador: 'importaciones-crudo' }, 'origen_por_pais'],
  'transporte/puntualidad-renfe.json': ['consultar_indicador', { indicador: 'puntualidad-cercanias' }, 'detalle_renfe.por_nucleo'],
  'transporte/matriculaciones-provincia.json': { fuera: 'recuento de turismos por mes, provincia y motor que guarda matriculaciones_provincia.py para no volver a bajar los ficheros de la DGT; lo que suman llega en consultar_indicador, consultar_territorio y comparar_territorios (turismos-enchufables-pct, turismos-electricos-pct, turismos-enchufables-matriculados)' },
  'europa/fondos-recuperacion.json': ['consultar_indicador', { indicador: 'fondos-recuperacion-territorio' }, 'plan_de_recuperacion.mayores_perceptores'],
  // El gasto sin redondear alimenta el total en millones y el acumulado por habitante.
  'salud/recetas-gasto-euros.json': ['consultar_indicador', { indicador: 'recetas-gasto' }, 'ultimo_dato.valor'],
  'salud/vacunacion-sivamin.json': ['consultar_indicador', { indicador: 'vacunacion-sarampion-1' }, 'todas_las_vacunas.espana'],
  'transporte/aeropuertos.json': ['consultar_indicador', { indicador: 'pasajeros-aeropuertos' }, 'por_aeropuerto'],
  'transporte/puertos.json': ['consultar_indicador', { indicador: 'mercancias-puertos' }, 'por_autoridad_portuaria'],
  'transporte/aeropuertos-meses.json': { fuera: 'Histórico mes a mes de cada aeropuerto que guarda el script para no volver a descargar los años ya leídos; la serie de España, comunidad y provincia ya está en consultar_indicador y consultar_territorio' },
  'transporte/aeropuertos-meses-operaciones.json': { fuera: 'Operaciones mes a mes de cada aeropuerto que guarda el script para no volver a descargar los años ya leídos; la serie de España, comunidad y provincia ya está en consultar_indicador y consultar_territorio' },
  'transporte/aeropuertos-meses-mercancias.json': { fuera: 'Mercancía mes a mes de cada aeropuerto que guarda el script para no volver a descargar los años ya leídos; la serie de España, comunidad y provincia ya está en consultar_indicador y consultar_territorio' },
  'transporte/puertos-meses.json': { fuera: 'Histórico mes a mes de cada autoridad portuaria que guarda el script para no volver a descargar los años ya leídos; la serie de España, comunidad y provincia ya está en consultar_indicador y consultar_territorio' },
  'calidad/calidad.json': ['sobre_los_datos', {}, 'control_de_calidad'],
  'calidad/contraste.json': ['sobre_los_datos', {}, 'control_de_calidad'],
  'calidad/frescura.json': ['sobre_los_datos', {}, 'control_de_calidad'],
  'calidad/produccion.json': ['sobre_los_datos', {}, 'control_de_calidad'],
  'contratos/contratos.json': ['contratos_y_subvenciones', { ver: 'licitaciones', consulta: 'obras' }, null],
  'contratos/placsp.json': ['contratos_y_subvenciones', { ver: 'doce_meses' }, 'por_procedimiento'],
  'contratos/placsp-mayores.json': ['contratos_y_subvenciones', { ver: 'mayores' }, 'contratos'],
  'contratos/placsp/*.json.gz': { fuera: 'resumen de cada mes que contratacion_placsp.py guarda para no volver a bajar los ficheros de la Plataforma de Contratación; lo que suman los doce últimos llega en contratos_y_subvenciones (doce_meses, organos, adjudicatarios) y en consultar_territorio (contratos_del_ayuntamiento)' },
  'contratos/placsp/*.claves': { fuera: 'huellas de las adjudicaciones ya contadas, que contratacion_placsp.py guarda para no contar dos veces una que se vuelve a publicar; no son datos' },
  'subvenciones/subvenciones.json': ['contratos_y_subvenciones', { ver: 'convocatorias' }, null],
  'demografia/demografia.json': ['datos_a_fondo', { tema: 'piramide_de_poblacion' }, null],
  'elecciones/*.json': ['resultados_elecciones', {}, null],
  'elecciones/*.ccaa.json': ['resultados_elecciones', { fecha: '2026-11-29', lugar: 'Andalucía' }, 'comparado_con'],
  'elecciones/*.prov.json': ['resultados_elecciones', { fecha: '2026-11-29', lugar: 'Soria' }, 'comparado_con'],
  'elecciones/*.muni.json': ['resultados_elecciones', { fecha: '2026-11-29', lugar: 'Getafe' }, 'comparado_con'],
  'elecciones/autonomicas.json': ['resultados_elecciones', { convocatoria: 'autonomicas' }, null],
  'elecciones/europeas.json': ['resultados_elecciones', { convocatoria: 'europeas' }, null],
  'elecciones/municipales.json': ['resultados_elecciones', { convocatoria: 'municipales' }, null],
  'empleo/municipios.json': ['consultar_territorio', { lugar: '28065' }, 'empleo'],
  'renta/barrios.json': ['consultar_territorio', { lugar: '28079' }, 'renta_por_barrios'],
  'vivienda/serpavi-detalle.json': ['consultar_territorio', { lugar: '28079', seccion: 'vivienda' }, 'alquiler_en_contratos.distritos'],
  'encuestas/encuestas.json': ['encuestas_electorales', {}, null],
  'encuestas/cis.json': ['barometro_cis', {}, 'principales_problemas_de_espana'],
  'encuestas/cis-historico.json': ['barometro_cis', { ver: 'historico' }, 'barometros'],
  'energia/generacion.json': ['datos_a_fondo', { tema: 'generacion_electrica' }, null],
  'erratas/erratas.json': ['sobre_los_datos', { ver: 'erratas' }, null],
  'erratas/revisiones.json': ['sobre_los_datos', { ver: 'revisiones' }, null],
  'registro-cambios/*.json': ['sobre_los_datos', { ver: 'cambios' }, 'cambios'],
  'gobierno/gobierno.json': ['gobierno', {}, null],
  'gobierno/historico.json': ['gobierno', { ver: 'historico' }, null],
  'gobierno/ccaa.json': ['gobierno', { ver: 'comunidades' }, null],
  'gobierno/sueldos-cargos.json': ['gobierno', { ver: 'sueldos' }, 'sueldos'],
  'gobierno/congreso.json': ['congreso_de_los_diputados', {}, null],
  'gobierno/legislatura.json': ['seguimiento_del_gobierno', {}, 'pasos_hasta_el_gobierno'],
  'gobierno/votaciones.json': ['buscar_votaciones', {}, null],
  'europa/parlamento-europeo.json': ['parlamento_europeo', {}, 'eurodiputados'],
  'europa/parlamento-europeo/plenos/*.json': { fuera: 'Copia de cada sesión del Pleno que guarda el script para no volver a bajarla; lo que se vota y el voto de cada partido están en parlamento_europeo' },
  'ia/indicadores.json': ['consultar_indicador', { indicador: 'tasa-paro' }, 'resumen'],
  'ia/balance.json': ['balance_presidente', { presidente: 'Sánchez' }, 'resumen'],
  // Traducciones con IA de los artículos que escribe la web (ingest/ia/traducir.py): el MCP da el texto una vez, en
  // castellano, y el enlace a la página en cada lengua (`en_ingles`/`otras_lenguas`, con `idioma`).
  'traducciones/articulos-datos/*.json': ['ultimos_datos', { dias: 45, limite: 40 }, null],
  'traducciones/informes/*.json': ['informes_de_organismos', {}],
  'traducciones/detras-del-dato/*.json': ['cruzar_datos', {}],
  'traducciones/balance/*.json': { fuera: 'el «En resumen» del balance traducido para las páginas en otras lenguas; balance_presidente da el resumen una vez y el enlace a la página en cada lengua' },
  'ia/leyes.json': ['buscar_leyes', {}, null],
  'ia/secciones.json': ['resumen_de_espana', {}, null],
  'ia/semana.json': ['resumen_de_espana', {}, 'lo_ultimo'],
  'ia/estado.json': { fuera: 'control interno de qué textos con IA hay que rehacer' },
  'ia/leyes-cotejo.json': { fuera: 'control interno del cotejo de las explicaciones de leyes con el BOE; las que no lo pasan no salen en ia/leyes.json' },
  'ia/demanda.json': { fuera: 'recuento interno de visitas para decidir qué leyes se explican' },
  'inflacion/hogares.json': ['datos_a_fondo', { tema: 'inflacion_por_hogar' }, null],
  'inflacion/coste-vida.json': ['datos_a_fondo', { tema: 'coste_de_vida' }, 'quien_busca_alquiler'],
  'inflacion/cestas.json': ['calcular_tu_inflacion', { tipo_de_hogar: 'alquiler' }, 'tu_inflacion'],
  'infraestructuras/ejecucion.json': ['datos_a_fondo', { tema: 'ejecucion_de_la_inversion' }, null],
  'leyes/leyes.json': ['buscar_leyes', { consulta: 'vivienda' }, null],
  'leyes/normas.json': ['buscar_leyes', {}, null],
  'leyes/tramitacion.json': ['iniciativas_legislativas', {}, null],
  'mundo/comparativa.json': ['datos_a_fondo', { tema: 'espana_en_el_mundo' }, null],
  'mundo/previsiones-fmi.json': ['datos_a_fondo', { tema: 'previsiones_del_fmi' }, null],
  'previsiones/previsiones.json': ['previsiones_economicas', {}, 'por_variable'],
  'noticias/titulares.json': ['titulares_de_prensa', {}, null],
  'noticias/historias.json': ['titulares_de_prensa', {}, null],
  'noticias/medios.json': ['medios_de_comunicacion', {}, null],
  'presupuestos/*.json': ['presupuestos_del_estado', {}, null],
  'vivienda/alquiler-anuncio-fotocasa.json': ['consultar_indicador', { indicador: 'alquiler-medio' }, 'alquiler_anunciado.segun_fotocasa'],
  'vivienda/alquiler-anuncio-idealista.json': ['consultar_indicador', { indicador: 'alquiler-medio' }, 'alquiler_anunciado.segun_idealista'],
  'vivienda/ecv-alquiler.json': ['datos_a_fondo', { tema: 'lo_que_se_lleva_el_alquiler' }, 'esfuerzo_por_renta'],
  'vivienda/propiedad-alquiler.json': ['datos_a_fondo', { tema: 'propiedad_del_alquiler' }, null],
  // Las series y su historial se comprueban indicador a indicador más abajo; los borradores de X no son de la web.
  'series/*': { fuera: 'cada serie se comprueba aparte, indicador a indicador' },
  'historial/*.json': ['consultar_indicador', { indicador: 'tasa-paro' }, 'revisiones_de_la_fuente'],
  'historial/territorios.json': ['ultimos_datos', { territorio: 'Palencia', tipo: 'municipio', dias: 45 }, 'lugar'],
  'x/*': { fuera: 'borradores de los posts de X, no son de la web' },
  'prensa/*': { fuera: 'registro interno de los correos a medios locales (enviados, rebotes, respuestas) para el panel privado; no son datos de la web' },
  'videos-cortos/*': { fuera: 'registro de los vídeos subidos a YouTube, TikTok e Instagram (ingest/video/youtube.py, tiktok.py, instagram.py); el dato y su artículo ya llegan con ultimos_datos (noticia)' },
  'videos-especiales/*': { fuera: 'fichas de texto de los vídeos especiales y carruseles para YouTube, Instagram y TikTok (ingest/video/especial.py); el informe y su artículo ya llegan con informes_de_organismos' },
};

const SECCION = (slug) => ['resumen_de_espana', {}, null, slug];
const PAGINAS = {
  'riesgos-naturales': ['datos_a_fondo', { tema: 'riesgos_naturales' }, 'en_zona_inundable.personas'],
  terremotos: ['datos_a_fondo', { tema: 'terremotos' }, 'ultimos_30_dias.ultimos'],
  'revision.json': ['buscar_indicadores', {}, 'version_catalogo'],
  'lgtbi': ['fuentes_lgtbi', {}, 'fuentes'],
  'index.html': ['resumen_de_espana', {}, 'cifras_principales'],
  'indicador': ['consultar_indicador', { indicador: 'ipc-general' }, 'ultimo_dato'],
  'grafica': ['consultar_indicador', { indicador: 'ipc-general' }, 'grafica'],
  // Las gráficas insertables; el widget de un lugar (/insertar/municipio/ y /insertar/lugar/<id>/, worker/widget-lugar.js) va en
  // `insertar_en_tu_web` de consultar_territorio, que comprueba la prueba del MCP (mcp.mjs).
  'insertar': ['consultar_indicador', { indicador: 'ipc-general' }, 'ultimo_dato'],
  'datos': ['consultar_indicador', { indicador: 'ipc-general' }, 'integridad.sha256_json'],
  'buscar': ['buscar_indicadores', { consulta: 'paro juvenil' }, 'indicadores'],
  'buscador': { fuera: 'interfaz que orquesta las herramientas MCP existentes; no incorpora otra fuente ni nuevos datos' },
  'buscar.json': ['buscar_indicadores', { consulta: 'paro juvenil' }, 'indicadores'],
  'preguntas': ['search', { query: 'tasa de paro en Sevilla' }, null],
  'preguntas.json': ['search', { query: 'tasa de paro en Sevilla' }, null],
  'territorios': ['consultar_territorio', { lugar: 'Soria', tipo: 'provincia' }, 'datos'],
  'municipio': ['consultar_territorio', { lugar: 'Getafe' }, 'datos'],
  'como-va': ['informe_de_lugar', { lugar: 'Palencia' }, 'cifras'],
  'prensa-local': ['informe_de_lugar', { lugar: 'Palencia', tipo: 'provincia' }, 'notas_de_prensa'],
  'sitemap-informes.xml': { fuera: 'mapa del sitio de los informes' },
  'tablas': ['buscar_catalogo', { consulta: 'hipotecas' }, 'tablas'],
  'sitemap-tablas.xml': { fuera: 'mapa del sitio de las páginas de tablas' },
  'mapas': ['comparar_territorios', { indicador: 'tasa-paro', nivel: 'provincias' }, null],
  'mapa': ['comparar_territorios', { indicador: 'tasa-paro', nivel: 'provincias' }, 'mapa'],
  'clasificacion': ['comparar_territorios', { indicador: 'renta-media', nivel: 'municipios' }, 'entre_todos_los_municipios'],
  'donde-vivir': ['donde_vivir', { alquiler: 4, paro: 3, sol: 1 }, 'primeros'],
  'desde-que-naciste': ['desde_que_naciste', { ano: 1990 }, 'datos'],
  'juego': ['juego_mas_o_menos', {}, 'preguntas'],
  'juegos': ['juegos_del_dia', {}, 'ordena'],
  'comparar': ['comparar_territorios', { indicador: 'renta-media', nivel: 'comunidades' }, null],
  'europa': ['comparar_territorios', { indicador: 'tasa-paro', nivel: 'paises_ue' }, null],
  'mundo': ['datos_a_fondo', { tema: 'espana_en_el_mundo' }, null],
  'inflacion': ['datos_a_fondo', { tema: 'mapa_de_la_inflacion' }, 'provincias'],
  'impuestos': ['datos_a_fondo', { tema: 'presion_y_esfuerzo_fiscal' }, 'presion_fiscal'],
  'media': ['datos_a_fondo', { tema: 'presion_y_esfuerzo_fiscal' }, 'video'], // vídeos pequeños de la web (public/media)
  'calculadoras': ['calculadoras', { calculo: 'cuota_hipoteca', importe: 200000, anos: 30 }, 'cuota_al_mes'],
  'detras-del-dato': ['cruzar_datos', {}, 'cruces'],
  'historias': ['historias', {}, 'titular'],
  'previsiones': ['previsiones_economicas', {}, 'por_variable'],
  'grafica-a-medida': ['consultar_indicador', { indicador: 'ipc-general' }, 'grafica.a_medida'],
  'parametros': ['parametros_oficiales', {}, 'grupos'],
  'alquiler-fotocasa.json': ['consultar_indicador', { indicador: 'alquiler-medio' }, 'alquiler_anunciado'],
  'balance': ['balance_presidente', { presidente: 'Sánchez' }, 'video'],
  'gobierno': ['gobierno', {}, null],
  'legislatura': ['seguimiento_del_gobierno', {}, 'marcador'],
  'leyes': ['buscar_leyes', { ano: 2025 }, null],
  'presupuestos': ['presupuestos_del_estado', {}, null],
  'contratos-subvenciones': ['contratos_y_subvenciones', {}, null],
  'encuestas': ['encuestas_electorales', {}, null],
  'encuestas.json': ['encuestas_electorales', {}, null],
  // También noticias/pagina/[pagina]: navegación por lotes de los mismos artículos y titulares.
  // Incluye contexto estadístico relacionado; resaltado, plegado y marcas locales son presentación del navegador.
  'noticias': ['titulares_de_prensa', {}, null],
  'calendario': ['proximas_publicaciones', {}, null],
  'informes': ['informes_de_organismos', {}], // `articulos` (vacía hasta el primer informe)
  'calendario.ics': ['proximas_publicaciones', {}, null],
  'avisos': ['proximas_publicaciones', { dias: 30 }, 'avisos'],
  'novedades': ['ultimos_datos', {}, null],
  'noticias-de-datos': ['ultimos_datos', { dias: 45, limite: 40 }, null], // el artículo de cada dato nuevo, en `noticia`
  'glosario': ['glosario', { termino: 'IPC' }, null],
  'metodologia': ['sobre_los_datos', {}, null],
  'estado': ['sobre_los_datos', {}, 'control_de_calidad'],
  'erratas': ['sobre_los_datos', { ver: 'erratas' }, null],
  'cambios': ['sobre_los_datos', { ver: 'cambios' }, 'cambios'],
  'datos-abiertos': ['sobre_los_datos', {}, 'licencia'],
  'profesionales': ['sobre_los_datos', { ver: 'profesionales' }, 'guias'],
  'medios-y-centros': { fuera: 'lleva a /profesionales/ (se partió en Prensa y Para docentes el 2026-12-10)' },
  'prensa': ['ultimos_datos', {}, 'publicaciones'], // /prensa/errores/ y /prensa/kit/: sobre_los_datos con ver: "prensa"
  'docentes': ['actividades_de_clase', {}, 'actividades'],
  'docentes/politica-monetaria': ['actividades_de_clase', { actividad: 'politica-monetaria' }, 'simulador_hipotecario'],
  'en': ['consultar_indicador', { indicador: 'tasa-paro' }, 'en_ingles.enlace'],
  // Catalán, gallego y euskera (idea A4): todos los indicadores, con su página en cada lengua.
  'ca': ['consultar_indicador', { indicador: 'tasa-paro' }, 'otras_lenguas.ca.enlace'],
  'gl': ['consultar_indicador', { indicador: 'tasa-paro' }, 'otras_lenguas.gl.enlace'],
  'eu': ['consultar_indicador', { indicador: 'tasa-paro' }, 'otras_lenguas.eu.enlace'],
  'boletin': { fuera: 'alta en el boletín por correo: lo que cuenta son los mismos datos' },
  'podcast': ['sobre_los_datos', {}, 'podcast.feed'], // el boletín leído; el episodio y su transcripción, en `podcast`
  'mcp': { fuera: 'el propio servidor MCP y su página' },
  'mcp-datos': { fuera: 'los ficheros que lee el servidor MCP' },
  'panel-salud.json': { fuera: 'estado interno de la publicación' },
  'apoya': ['sobre_los_datos', {}, 'financiacion'],
  'cuentas': ['sobre_los_datos', {}, 'financiacion'],
  'socios': ['sobre_los_datos', {}, 'financiacion'],
  'contacto': ['sobre_los_datos', {}, 'contacto'],
  'privacidad': { fuera: 'política de privacidad' },
  'condiciones': { fuera: 'condiciones de uso de la web y del MCP, sin datos' },
  'accesibilidad': { fuera: 'declaración de accesibilidad de la propia web, sin datos' },
  'sin-conexion': { fuera: 'aviso de la app cuando no hay conexión' },
  'app': { fuera: 'pasos para instalar la web como app en el móvil; no es un dato' },
  'lo-tuyo': { fuera: 'tu lugar y tus datos guardados en el navegador (localStorage); enseña cifras que ya dan consultar_indicador y consultar_territorio, sin datos propios' },
  '404.html': { fuera: 'página de error' },
  'fuentes': ['estudios_consumo', { fuente: 'ocu' }, 'estudios'], // /fuentes/ocu; los woff2 no son contenido
  '.well-known': { fuera: 'ficheros técnicos para navegadores y buscadores' },
};
// Las páginas fijas de segundo nivel (src/pages/<apartado>/<página>.astro o <página>/index.astro): una página nueva dentro
// de un apartado también obliga a decidir cómo llega al MCP. Las de un apartado que está `fuera` no hace falta declararlas.
// Las de rutas con parámetros ([id], [slug]...) las cubren las herramientas de su apartado.
const SUBPAGINAS = {
  'avisos/baja': { fuera: 'baja de los avisos por correo' },
  'balance/comparar': ['comparar_presidentes', {}, 'presidentes'],
  'calculadoras/recibo-de-impuestos': ['calculadoras', { calculo: 'recibo_impuestos', sueldo: 30000 }, 'a_que_se_dedica'],
  'tablas/plantilla': { fuera: 'plantilla que el Worker rellena con cada tabla del INE, Eurostat y el Banco de España (buscar_catalogo da su `pagina`; consultar_ine, consultar_eurostat y consultar_bde, sus cifras)' },
  'como-va/plantilla': { fuera: 'plantilla que el Worker rellena con el informe de cada lugar (informe_de_lugar)' },
  'docentes/ia-en-clase': ['actividades_de_clase', { guia: 'ia en clase' }, 'preguntas_que_funcionan'],
  'docentes/reto': ['actividades_de_clase', { municipio: 'Teruel' }, 'retos'],
  'empresas-hogares/solvencia': ['estudios_consumo', { fuente: 'ocu', consulta: 'solvencia' }, 'estudios'],
  'ca/territoris': ['consultar_territorio', { lugar: 'Andalucía' }, 'otras_lenguas.ca.enlace'],
  'en/methodology': ['sobre_los_datos', {}, 'en_ingles.paginas.metodologia'],
  'ca/metodologia': ['sobre_los_datos', {}, 'otras_lenguas.paginas.ca.metodologia'],
  'gl/metodoloxia': ['sobre_los_datos', {}, 'otras_lenguas.paginas.gl.metodologia'],
  'eu/metodologia': ['sobre_los_datos', {}, 'otras_lenguas.paginas.eu.metodologia'],
  'en/open-data': ['sobre_los_datos', {}, 'en_ingles.paginas.datos_abiertos'],
  'ca/dades-obertes': ['sobre_los_datos', {}, 'otras_lenguas.paginas.ca.datos_abiertos'],
  'gl/datos-abertos': ['sobre_los_datos', {}, 'otras_lenguas.paginas.gl.datos_abiertos'],
  'eu/datu-irekiak': ['sobre_los_datos', {}, 'otras_lenguas.paginas.eu.datos_abiertos'],
  'en/contact': ['sobre_los_datos', {}, 'en_ingles.paginas.contacto'],
  'ca/contacte': ['sobre_los_datos', {}, 'otras_lenguas.paginas.ca.contacto'],
  'gl/contacto': ['sobre_los_datos', {}, 'otras_lenguas.paginas.gl.contacto'],
  'eu/harremanetan': ['sobre_los_datos', {}, 'otras_lenguas.paginas.eu.contacto'],
  'en/accessibility': ['sobre_los_datos', {}, 'en_ingles.paginas.accesibilidad'],
  'ca/accessibilitat': ['sobre_los_datos', {}, 'otras_lenguas.paginas.ca.accesibilidad'],
  'gl/accesibilidade': ['sobre_los_datos', {}, 'otras_lenguas.paginas.gl.accesibilidad'],
  'eu/irisgarritasuna': ['sobre_los_datos', {}, 'otras_lenguas.paginas.eu.accesibilidad'],
  'en/glossary': ['sobre_los_datos', {}, 'en_ingles.paginas.glosario'],
  'ca/glossari': ['sobre_los_datos', {}, 'otras_lenguas.paginas.ca.glosario'],
  'gl/glosario': ['sobre_los_datos', {}, 'otras_lenguas.paginas.gl.glosario'],
  'eu/glosarioa': ['sobre_los_datos', {}, 'otras_lenguas.paginas.eu.glosario'],
  'en/terms': ['sobre_los_datos', {}, 'en_ingles.paginas.condiciones'],
  'ca/condicions': ['sobre_los_datos', {}, 'otras_lenguas.paginas.ca.condiciones'],
  'gl/condicions': ['sobre_los_datos', {}, 'otras_lenguas.paginas.gl.condiciones'],
  'eu/baldintzak': ['sobre_los_datos', {}, 'otras_lenguas.paginas.eu.condiciones'],
  'en/privacy': ['sobre_los_datos', {}, 'en_ingles.paginas.privacidad'],
  'ca/privadesa': ['sobre_los_datos', {}, 'otras_lenguas.paginas.ca.privacidad'],
  'gl/privacidade': ['sobre_los_datos', {}, 'otras_lenguas.paginas.gl.privacidad'],
  'eu/pribatutasuna': ['sobre_los_datos', {}, 'otras_lenguas.paginas.eu.privacidad'],
  'en/corrections': ['sobre_los_datos', {}, 'en_ingles.paginas.erratas'],
  'ca/fe-derrades': ['sobre_los_datos', {}, 'otras_lenguas.paginas.ca.erratas'],
  'gl/fe-de-erratas': ['sobre_los_datos', {}, 'otras_lenguas.paginas.gl.erratas'],
  'eu/zuzenketak': ['sobre_los_datos', {}, 'otras_lenguas.paginas.eu.erratas'],
  'en/map': ['comparar_territorios', { indicador: 'tasa-paro', nivel: 'provincias' }, 'en_ingles.mapa'],
  'ca/mapa': ['comparar_territorios', { indicador: 'tasa-paro', nivel: 'provincias' }, 'otras_lenguas.ca.mapa'],
  'gl/mapa': ['comparar_territorios', { indicador: 'tasa-paro', nivel: 'provincias' }, 'otras_lenguas.gl.mapa'],
  'eu/mapa': ['comparar_territorios', { indicador: 'tasa-paro', nivel: 'provincias' }, 'otras_lenguas.eu.mapa'],
  'en/custom-chart': ['consultar_indicador', { indicador: 'ipc-general' }, 'en_ingles.grafica_a_medida'],
  'ca/grafic-a-mida': ['consultar_indicador', { indicador: 'ipc-general' }, 'otras_lenguas.ca.grafica_a_medida'],
  'gl/grafica-a-medida': ['consultar_indicador', { indicador: 'ipc-general' }, 'otras_lenguas.gl.grafica_a_medida'],
  'eu/neurrirako-grafikoa': ['consultar_indicador', { indicador: 'ipc-general' }, 'otras_lenguas.eu.grafica_a_medida'],
  'en/custom-chart/embed': ['consultar_indicador', { indicador: 'ipc-general' }, 'en_ingles.grafica_a_medida'],
  'ca/grafic-a-mida/insereix': ['consultar_indicador', { indicador: 'ipc-general' }, 'otras_lenguas.ca.grafica_a_medida'],
  'gl/grafica-a-medida/inserir': ['consultar_indicador', { indicador: 'ipc-general' }, 'otras_lenguas.gl.grafica_a_medida'],
  'eu/neurrirako-grafikoa/txertatu': ['consultar_indicador', { indicador: 'ipc-general' }, 'otras_lenguas.eu.grafica_a_medida'],
  'en/compare': ['comparar_territorios', { indicador: 'renta-media', nivel: 'comunidades' }, 'en_ingles.comparador'],
  'ca/comparar': ['comparar_territorios', { indicador: 'renta-media', nivel: 'comunidades' }, 'otras_lenguas.ca.comparador'],
  'gl/comparar': ['comparar_territorios', { indicador: 'renta-media', nivel: 'comunidades' }, 'otras_lenguas.gl.comparador'],
  'eu/alderatu': ['comparar_territorios', { indicador: 'renta-media', nivel: 'comunidades' }, 'otras_lenguas.eu.comparador'],
  'en/data-status': ['sobre_los_datos', {}, 'control_de_calidad.en_ingles'],
  'ca/estat-de-les-dades': ['sobre_los_datos', {}, 'control_de_calidad.otras_lenguas.ca'],
  'gl/estado-dos-datos': ['sobre_los_datos', {}, 'control_de_calidad.otras_lenguas.gl'],
  'eu/datuen-egoera': ['sobre_los_datos', {}, 'control_de_calidad.otras_lenguas.eu'],
  'en/latest': ['sobre_los_datos', {}, 'en_ingles.paginas.novedades'],
  'ca/novetats': ['sobre_los_datos', {}, 'otras_lenguas.paginas.ca.novedades'],
  'gl/novidades': ['sobre_los_datos', {}, 'otras_lenguas.paginas.gl.novedades'],
  'eu/berritasunak': ['sobre_los_datos', {}, 'otras_lenguas.paginas.eu.novedades'],
  'en/changelog': ['sobre_los_datos', {}, 'en_ingles.paginas.cambios'],
  'ca/registre-de-canvis': ['sobre_los_datos', {}, 'otras_lenguas.paginas.ca.cambios'],
  'gl/rexistro-de-cambios': ['sobre_los_datos', {}, 'otras_lenguas.paginas.gl.cambios'],
  'eu/aldaketen-erregistroa': ['sobre_los_datos', {}, 'otras_lenguas.paginas.eu.cambios'],
  'en/support': ['sobre_los_datos', {}, 'en_ingles.paginas.apoya'],
  'ca/dona-suport': ['sobre_los_datos', {}, 'otras_lenguas.paginas.ca.apoya'],
  'gl/apoia': ['sobre_los_datos', {}, 'otras_lenguas.paginas.gl.apoya'],
  'eu/lagundu': ['sobre_los_datos', {}, 'otras_lenguas.paginas.eu.apoya'],
  'en/accounts': ['sobre_los_datos', {}, 'en_ingles.paginas.cuentas'],
  'ca/comptes': ['sobre_los_datos', {}, 'otras_lenguas.paginas.ca.cuentas'],
  'gl/contas': ['sobre_los_datos', {}, 'otras_lenguas.paginas.gl.cuentas'],
  'eu/kontuak': ['sobre_los_datos', {}, 'otras_lenguas.paginas.eu.cuentas'],
  'en/members': ['sobre_los_datos', {}, 'en_ingles.paginas.socios'],
  'ca/socis': ['sobre_los_datos', {}, 'otras_lenguas.paginas.ca.socios'],
  'gl/socios': ['sobre_los_datos', {}, 'otras_lenguas.paginas.gl.socios'],
  'eu/bazkideak': ['sobre_los_datos', {}, 'otras_lenguas.paginas.eu.socios'],
  'en/mcp': { fuera: 'la explicación del propio servidor MCP y su guía, en inglés' },
  'ca/mcp': { fuera: 'la explicación del propio servidor MCP y su guía, en catalán' },
  'gl/mcp': { fuera: 'la explicación del propio servidor MCP y su guía, en gallego' },
  'eu/mcp': { fuera: 'la explicación del propio servidor MCP y su guía, en euskera' },
  'en/europe': ['comparar_territorios', { indicador: 'tasa-paro', nivel: 'paises_ue' }, 'en_ingles.espana_en_la_ue'],
  'ca/europa': ['comparar_territorios', { indicador: 'tasa-paro', nivel: 'paises_ue' }, 'otras_lenguas.ca.espana_en_la_ue'],
  'gl/europa': ['comparar_territorios', { indicador: 'tasa-paro', nivel: 'paises_ue' }, 'otras_lenguas.gl.espana_en_la_ue'],
  'eu/europa': ['comparar_territorios', { indicador: 'tasa-paro', nivel: 'paises_ue' }, 'otras_lenguas.eu.espana_en_la_ue'],
  'en/government': ['gobierno', {}, 'en_ingles.enlace'],
  'en/legislature': ['seguimiento_del_gobierno', {}, 'en_ingles.enlace'],
  'ca/legislatura': ['seguimiento_del_gobierno', {}, 'otras_lenguas.ca.enlace'],
  'gl/lexislatura': ['seguimiento_del_gobierno', {}, 'otras_lenguas.gl.enlace'],
  'eu/legegintzaldia': ['seguimiento_del_gobierno', {}, 'otras_lenguas.eu.enlace'],
  'en/teachers': ['actividades_de_clase', {}, 'en_ingles.enlace'],
  'en/inflation': ['datos_a_fondo', { tema: 'mapa_de_la_inflacion' }, 'en_ingles.enlace'],
  'ca/inflacio': ['datos_a_fondo', { tema: 'mapa_de_la_inflacion' }, 'otras_lenguas.ca.enlace'],
  'gl/inflacion': ['datos_a_fondo', { tema: 'mapa_de_la_inflacion' }, 'otras_lenguas.gl.enlace'],
  'eu/inflazioa': ['datos_a_fondo', { tema: 'mapa_de_la_inflacion' }, 'otras_lenguas.eu.enlace'],
  'en/forecasts': ['previsiones_economicas', {}, 'en_ingles.enlace'],
  'ca/previsions': ['previsiones_economicas', {}, 'otras_lenguas.ca.enlace'],
  'gl/previsions': ['previsiones_economicas', {}, 'otras_lenguas.gl.enlace'],
  'eu/aurreikuspenak': ['previsiones_economicas', {}, 'otras_lenguas.eu.enlace'],
  'en/taxes': ['datos_a_fondo', { tema: 'presion_y_esfuerzo_fiscal' }, 'en_ingles.enlace'],
  'ca/impostos': ['datos_a_fondo', { tema: 'presion_y_esfuerzo_fiscal' }, 'otras_lenguas.ca.enlace'],
  'gl/impostos': ['datos_a_fondo', { tema: 'presion_y_esfuerzo_fiscal' }, 'otras_lenguas.gl.enlace'],
  'eu/zergak': ['datos_a_fondo', { tema: 'presion_y_esfuerzo_fiscal' }, 'otras_lenguas.eu.enlace'],
  'en/official-figures': ['parametros_oficiales', {}, 'en_ingles.enlace'],
  'ca/parametres-oficials': ['parametros_oficiales', {}, 'otras_lenguas.ca.enlace'],
  'gl/parametros-oficiais': ['parametros_oficiales', {}, 'otras_lenguas.gl.enlace'],
  'eu/parametro-ofizialak': ['parametros_oficiales', {}, 'otras_lenguas.eu.enlace'],
  'en/calendar': ['proximas_publicaciones', {}, 'en_ingles.enlace'],
  'ca/calendari': ['proximas_publicaciones', {}, 'otras_lenguas.ca.enlace'],
  'gl/calendario': ['proximas_publicaciones', {}, 'otras_lenguas.gl.enlace'],
  'eu/egutegia': ['proximas_publicaciones', {}, 'otras_lenguas.eu.enlace'],
  'en/rankings': ['comparar_territorios', { indicador: 'renta-media', nivel: 'municipios' }, 'en_ingles.enlace'],
  'ca/classificacions': ['comparar_territorios', { indicador: 'renta-media', nivel: 'municipios' }, 'otras_lenguas.ca.enlace'],
  'gl/clasificacions': ['comparar_territorios', { indicador: 'renta-media', nivel: 'municipios' }, 'otras_lenguas.gl.enlace'],
  'eu/sailkapenak': ['comparar_territorios', { indicador: 'renta-media', nivel: 'municipios' }, 'otras_lenguas.eu.enlace'],
  // Noticias de datos e informes traducidos con IA: el MCP da cada artículo una vez y su enlace en cada lengua cuando está traducido.
  'en/data-news': ['ultimos_datos', { dias: 45, limite: 40 }, null],
  'ca/noticies-de-dades': ['ultimos_datos', { dias: 45, limite: 40 }, null],
  'gl/noticias-de-datos': ['ultimos_datos', { dias: 45, limite: 40 }, null],
  'eu/datu-berriak': ['ultimos_datos', { dias: 45, limite: 40 }, null],
  'en/reports': ['informes_de_organismos', {}],
  'ca/informes': ['informes_de_organismos', {}],
  'gl/informes': ['informes_de_organismos', {}],
  'eu/txostenak': ['informes_de_organismos', {}],
  // «Detrás del dato»: el MCP da el informe una vez (en castellano) y el enlace a la página en cada lengua.
  'en/behind-the-data': ['cruzar_datos', {}, 'en_ingles.enlace'],
  'ca/darrere-la-dada': ['cruzar_datos', {}, 'otras_lenguas.ca.enlace'],
  'gl/detras-do-dato': ['cruzar_datos', {}, 'otras_lenguas.gl.enlace'],
  'eu/datuaren-atzean': ['cruzar_datos', {}, 'otras_lenguas.eu.enlace'],
  // «Historias con datos»: el MCP da la historia una vez (en castellano) y el enlace a la página en cada lengua.
  'en/data-stories': ['historias', {}, 'en_ingles.enlace'],
  'ca/histories-amb-dades': ['historias', {}, 'otras_lenguas.ca.enlace'],
  'gl/historias-con-datos': ['historias', {}, 'otras_lenguas.gl.enlace'],
  'eu/datu-istorioak': ['historias', {}, 'otras_lenguas.eu.enlace'],
  // LGTBI+: el MCP da cada ficha una vez (en castellano) y el enlace a la página en cada lengua.
  // El podcast (audio en castellano): sobre_los_datos da el enlace a su página en cada lengua.
  // Sala de prensa (también su kit y su guía de errores) y prensa local: sobre_los_datos con ver: "prensa" da el enlace en cada lengua.
  'en/press': ['sobre_los_datos', { ver: 'prensa' }, 'en_ingles.enlace'],
  'ca/premsa': ['sobre_los_datos', { ver: 'prensa' }, 'otras_lenguas.ca.enlace'],
  'gl/prensa': ['sobre_los_datos', { ver: 'prensa' }, 'otras_lenguas.gl.enlace'],
  'eu/prentsa': ['sobre_los_datos', { ver: 'prensa' }, 'otras_lenguas.eu.enlace'],
  'en/local-press': ['sobre_los_datos', { ver: 'prensa' }, 'prensa_local.en_ingles.enlace'],
  'ca/premsa-local': ['sobre_los_datos', { ver: 'prensa' }, 'prensa_local.otras_lenguas.ca.enlace'],
  'gl/prensa-local': ['sobre_los_datos', { ver: 'prensa' }, 'prensa_local.otras_lenguas.gl.enlace'],
  'eu/tokiko-prentsa': ['sobre_los_datos', { ver: 'prensa' }, 'prensa_local.otras_lenguas.eu.enlace'],
  'en/app': { fuera: 'pasos para instalar la web como app, en inglés; no es un dato' },
  'ca/app': { fuera: 'pasos para instalar la web como app, en catalán; no es un dato' },
  'gl/app': { fuera: 'pasos para instalar la web como app, en gallego; no es un dato' },
  'eu/aplikazioa': { fuera: 'pasos para instalar la web como app, en euskera; no es un dato' },
  'en/offline': { fuera: 'aviso de la app cuando no hay conexión, en inglés' },
  'ca/sense-connexio': { fuera: 'aviso de la app cuando no hay conexión, en catalán' },
  'gl/sen-conexion': { fuera: 'aviso de la app cuando no hay conexión, en gallego' },
  'eu/konexiorik-gabe': { fuera: 'aviso de la app cuando no hay conexión, en euskera' },
  'en/podcast': ['sobre_los_datos', {}, 'podcast.en_ingles.enlace'],
  'ca/podcast': ['sobre_los_datos', {}, 'podcast.otras_lenguas.ca.enlace'],
  'gl/podcast': ['sobre_los_datos', {}, 'podcast.otras_lenguas.gl.enlace'],
  'eu/podcasta': ['sobre_los_datos', {}, 'podcast.otras_lenguas.eu.enlace'],
  'en/lgbti': ['fuentes_lgtbi', {}, 'en_ingles.enlace'],
  'ca/lgtbi': ['fuentes_lgtbi', {}, 'otras_lenguas.ca.enlace'],
  'gl/lgtbi': ['fuentes_lgtbi', {}, 'otras_lenguas.gl.enlace'],
  'eu/lgtbi': ['fuentes_lgtbi', {}, 'otras_lenguas.eu.enlace'],
  'en/record': ['balance_presidente', { presidente: 'Sánchez' }, 'en_ingles.enlace'],
  'ca/balanc': ['balance_presidente', { presidente: 'Sánchez' }, 'otras_lenguas.ca.enlace'],
  'gl/balance': ['balance_presidente', { presidente: 'Sánchez' }, 'otras_lenguas.gl.enlace'],
  'eu/balantzea': ['balance_presidente', { presidente: 'Sánchez' }, 'otras_lenguas.eu.enlace'],
  'en/record/compare': ['comparar_presidentes', {}, 'en_ingles.enlace'],
  'ca/balanc/comparar': ['comparar_presidentes', {}, 'otras_lenguas.ca.enlace'],
  'gl/balance/comparar': ['comparar_presidentes', {}, 'otras_lenguas.gl.enlace'],
  'eu/balantzea/alderatu': ['comparar_presidentes', {}, 'otras_lenguas.eu.enlace'],
  'ca/docents': ['actividades_de_clase', {}, 'otras_lenguas.ca.enlace'],
  'gl/docentes': ['actividades_de_clase', {}, 'otras_lenguas.gl.enlace'],
  'eu/irakasleak': ['actividades_de_clase', {}, 'otras_lenguas.eu.enlace'],
  'ca/govern': ['gobierno', {}, 'otras_lenguas.ca.enlace'],
  'gl/goberno': ['gobierno', {}, 'otras_lenguas.gl.enlace'],
  'eu/gobernua': ['gobierno', {}, 'otras_lenguas.eu.enlace'],
  'en/elections': ['resultados_elecciones', {}, 'en_ingles.enlace'],
  'ca/eleccions': ['resultados_elecciones', {}, 'otras_lenguas.ca.enlace'],
  'gl/eleccions': ['resultados_elecciones', {}, 'otras_lenguas.gl.enlace'],
  'eu/hauteskundeak': ['resultados_elecciones', {}, 'otras_lenguas.eu.enlace'],
  'en/polls': ['encuestas_electorales', {}, 'en_ingles.enlace'],
  'ca/enquestes': ['encuestas_electorales', {}, 'otras_lenguas.ca.enlace'],
  'gl/enquisas': ['encuestas_electorales', {}, 'otras_lenguas.gl.enlace'],
  'eu/inkestak': ['encuestas_electorales', {}, 'otras_lenguas.eu.enlace'],
  'en/budget': ['presupuestos_del_estado', { ano: 2023 }, 'en_ingles.enlace'],
  'ca/pressupostos': ['presupuestos_del_estado', { ano: 2023 }, 'otras_lenguas.ca.enlace'],
  'gl/orzamentos': ['presupuestos_del_estado', { ano: 2023 }, 'otras_lenguas.gl.enlace'],
  'eu/aurrekontuak': ['presupuestos_del_estado', { ano: 2023 }, 'otras_lenguas.eu.enlace'],
  'en/laws': ['buscar_leyes', {}, 'en_ingles.enlace'],
  'ca/lleis': ['buscar_leyes', {}, 'otras_lenguas.ca.enlace'],
  'gl/leis': ['buscar_leyes', {}, 'otras_lenguas.gl.enlace'],
  'eu/legeak': ['buscar_leyes', {}, 'otras_lenguas.eu.enlace'],
  'en/since-you-were-born': ['desde_que_naciste', { ano: 1990 }, 'en_ingles.enlace'],
  'ca/des-que-vas-neixer': ['desde_que_naciste', { ano: 1990 }, 'otras_lenguas.ca.enlace'],
  'gl/desde-que-naciches': ['desde_que_naciste', { ano: 1990 }, 'otras_lenguas.gl.enlace'],
  'eu/jaio-zinenetik': ['desde_que_naciste', { ano: 1990 }, 'otras_lenguas.eu.enlace'],
  'en/calculators': ['calculadoras', { calculo: 'cuota_hipoteca' }, 'en_ingles.enlace'],
  'en/calculators/tax-receipt': ['calculadoras', { calculo: 'recibo_impuestos', sueldo: 30000 }, 'en_ingles.enlace'],
  'ca/calculadores/rebut-d-impostos': ['calculadoras', { calculo: 'recibo_impuestos', sueldo: 30000 }, 'otras_lenguas.ca.enlace'],
  'gl/calculadoras/recibo-de-impostos': ['calculadoras', { calculo: 'recibo_impuestos', sueldo: 30000 }, 'otras_lenguas.gl.enlace'],
  'eu/kalkulagailuak/zergen-ordainagiria': ['calculadoras', { calculo: 'recibo_impuestos', sueldo: 30000 }, 'otras_lenguas.eu.enlace'],
  'ca/calculadores': ['calculadoras', { calculo: 'cuota_hipoteca' }, 'otras_lenguas.ca.enlace'],
  'gl/calculadoras': ['calculadoras', { calculo: 'cuota_hipoteca' }, 'otras_lenguas.gl.enlace'],
  'eu/kalkulagailuak': ['calculadoras', { calculo: 'cuota_hipoteca' }, 'otras_lenguas.eu.enlace'],
  'en/professionals': ['sobre_los_datos', { ver: 'profesionales' }, 'en_ingles.enlace'],
  'ca/professionals': ['sobre_los_datos', { ver: 'profesionales' }, 'otras_lenguas.ca.enlace'],
  'gl/profesionais': ['sobre_los_datos', { ver: 'profesionales' }, 'otras_lenguas.gl.enlace'],
  'eu/profesionalak': ['sobre_los_datos', { ver: 'profesionales' }, 'otras_lenguas.eu.enlace'],
  'en/where-to-live': ['donde_vivir', {}, 'en_ingles.enlace'],
  'ca/on-viure': ['donde_vivir', {}, 'otras_lenguas.ca.enlace'],
  'gl/onde-vivir': ['donde_vivir', {}, 'otras_lenguas.gl.enlace'],
  'eu/non-bizi': ['donde_vivir', {}, 'otras_lenguas.eu.enlace'],
  'en/world': ['datos_a_fondo', { tema: 'espana_en_el_mundo' }, 'en_ingles.enlace'],
  'ca/mon': ['datos_a_fondo', { tema: 'espana_en_el_mundo' }, 'otras_lenguas.ca.enlace'],
  'gl/mundo': ['datos_a_fondo', { tema: 'espana_en_el_mundo' }, 'otras_lenguas.gl.enlace'],
  'eu/mundua': ['datos_a_fondo', { tema: 'espana_en_el_mundo' }, 'otras_lenguas.eu.enlace'],
  'en/regions': ['consultar_territorio', { lugar: 'Andalucía' }, 'en_ingles.enlace'],
  'en/regions/municipalities': ['comparar_territorios', { indicador: 'renta-media', nivel: 'municipios' }, 'en_ingles.buscador_de_municipios'],
  'ca/territoris/municipis': ['comparar_territorios', { indicador: 'renta-media', nivel: 'municipios' }, 'otras_lenguas.ca.buscador_de_municipios'],
  'gl/territorios/concellos': ['comparar_territorios', { indicador: 'renta-media', nivel: 'municipios' }, 'otras_lenguas.gl.buscador_de_municipios'],
  'eu/lurraldeak/udalerriak': ['comparar_territorios', { indicador: 'renta-media', nivel: 'municipios' }, 'otras_lenguas.eu.buscador_de_municipios'],
  'eu/lurraldeak': ['consultar_territorio', { lugar: 'Andalucía' }, 'otras_lenguas.eu.enlace'],
  'gl/territorios': ['consultar_territorio', { lugar: 'Andalucía' }, 'otras_lenguas.gl.enlace'],
  'encuestas/cis': ['barometro_cis', {}, null],
  'europa/parlamento': ['parlamento_europeo', {}, null],
  'en/europe/parliament': ['parlamento_europeo', {}, 'en_ingles.enlace'],
  'ca/europa/parlament': ['parlamento_europeo', {}, 'otras_lenguas.ca.enlace'],
  'gl/europa/parlamento': ['parlamento_europeo', {}, 'otras_lenguas.gl.enlace'],
  'eu/europa/parlamentua': ['parlamento_europeo', {}, 'otras_lenguas.eu.enlace'],
  'fuentes/ocu': ['estudios_consumo', { fuente: 'ocu' }, 'estudios'],
  'gobierno/comunidades': ['gobierno', { ver: 'comunidades' }, 'gobiernos_autonomicos'],
  'gobierno/elecciones': ['resultados_elecciones', {}, null],
  'gobierno/sueldos': ['gobierno', { ver: 'sueldos' }, null],
  'gobierno/votaciones': ['buscar_votaciones', {}, null],
  'grafica-a-medida/insertar': ['consultar_indicador', { indicador: 'ipc-general' }, 'grafica.a_medida'],
  'insertar/municipio': ['consultar_territorio', { lugar: 'Getafe' }, 'insertar_en_tu_web'],
  'juegos/afina': ['juegos_del_dia', { juego: 'afina' }, 'afina'],
  'juegos/ano': ['juegos_del_dia', { juego: 'ano' }, 'ano'],
  'juegos/grafica': ['juegos_del_dia', { juego: 'grafica' }, 'grafica'],
  'juegos/ordena': ['juegos_del_dia', { juego: 'ordena' }, 'ordena'],
  'juegos/provincia': ['juegos_del_dia', { juego: 'provincia' }, 'provincia'],
  'juegos/cadena': ['juego_libre', { juego: 'cadena', tema: 'alquiler-fotocasa' }, 'eslabones'],
  'juegos/contrarreloj': ['juego_libre', { juego: 'contrarreloj' }, 'preguntas'],
  'juegos/mapa': { fuera: '«El mapa mudo» se juega tocando un mapa sin nombres: no tiene sentido en texto. Los otros dos juegos libres los da juego_libre' },
  'leyes/tramitacion': ['iniciativas_legislativas', {}, null],
  'en/laws/bills': ['iniciativas_legislativas', {}, 'en_ingles.enlace'],
  'ca/lleis/tramitacio': ['iniciativas_legislativas', {}, 'otras_lenguas.ca.enlace'],
  'gl/leis/tramitacion': ['iniciativas_legislativas', {}, 'otras_lenguas.gl.enlace'],
  'eu/legeak/izapidetzea': ['iniciativas_legislativas', {}, 'otras_lenguas.eu.enlace'],
  'municipio/plantilla': { fuera: 'plantilla que el Worker rellena con la ficha de los municipios pequeños (consultar_territorio)' },
  'precios/navidad': ['estudios_consumo', { fuente: 'ocu', consulta: 'navidad' }, 'estudios'],
  'riesgos-naturales/municipios.json': ['datos_a_fondo', { tema: 'riesgos_naturales', consulta: 'Paiporta' }, 'municipios_en_zona_inundable'],
  'en/natural-hazards': ['datos_a_fondo', { tema: 'riesgos_naturales' }, 'en_ingles.enlace'],
  'ca/riscos-naturals': ['datos_a_fondo', { tema: 'riesgos_naturales' }, 'otras_lenguas.ca.enlace'],
  'gl/riscos-naturais': ['datos_a_fondo', { tema: 'riesgos_naturales' }, 'otras_lenguas.gl.enlace'],
  'eu/arrisku-naturalak': ['datos_a_fondo', { tema: 'riesgos_naturales' }, 'otras_lenguas.eu.enlace'],
  'en/earthquakes': ['datos_a_fondo', { tema: 'terremotos' }, 'en_ingles.enlace'],
  'ca/terratremols': ['datos_a_fondo', { tema: 'terremotos' }, 'otras_lenguas.ca.enlace'],
  'gl/terremotos': ['datos_a_fondo', { tema: 'terremotos' }, 'otras_lenguas.gl.enlace'],
  'eu/lurrikarak': ['datos_a_fondo', { tema: 'terremotos' }, 'otras_lenguas.eu.enlace'],
  'mercados/del-dia': ['datos_a_fondo', { tema: 'precios_del_dia' }, 'grupos.0.precios.0.texto'],
  'en/markets/today': ['datos_a_fondo', { tema: 'precios_del_dia' }, 'en_ingles.enlace'],
  'ca/mercats/del-dia': ['datos_a_fondo', { tema: 'precios_del_dia' }, 'otras_lenguas.ca.enlace'],
  'gl/mercados/do-dia': ['datos_a_fondo', { tema: 'precios_del_dia' }, 'otras_lenguas.gl.enlace'],
  'eu/merkatuak/gaurkoak': ['datos_a_fondo', { tema: 'precios_del_dia' }, 'otras_lenguas.eu.enlace'],
  'en/contracts-and-grants': ['contratos_y_subvenciones', {}, 'en_ingles.enlace'],
  'ca/contractes-i-subvencions': ['contratos_y_subvenciones', {}, 'otras_lenguas.ca.enlace'],
  'gl/contratos-e-subvencions': ['contratos_y_subvenciones', {}, 'otras_lenguas.gl.enlace'],
  'eu/kontratuak-eta-diru-laguntzak': ['contratos_y_subvenciones', {}, 'otras_lenguas.eu.enlace'],
  'en/newsletter': { fuera: 'el boletín en otra lengua: alta por correo (el boletín va en castellano) y enlaces a lo último publicado' },
  'ca/butlleti': { fuera: 'el boletín en otra lengua: alta por correo (el boletín va en castellano) y enlaces a lo último publicado' },
  'gl/boletin': { fuera: 'el boletín en otra lengua: alta por correo (el boletín va en castellano) y enlaces a lo último publicado' },
  'eu/buletina': { fuera: 'el boletín en otra lengua: alta por correo (el boletín va en castellano) y enlaces a lo último publicado' },
  'en/search': { fuera: 'el buscador por palabras en otra lengua: lleva a las páginas, que ya están en el MCP' },
  'ca/cerca': { fuera: 'el buscador por palabras en otra lengua: lleva a las páginas, que ya están en el MCP' },
  'gl/buscar': { fuera: 'el buscador por palabras en otra lengua: lleva a las páginas, que ya están en el MCP' },
  'eu/bilatu': { fuera: 'el buscador por palabras en otra lengua: lleva a las páginas, que ya están en el MCP' },
  'en/alerts': { fuera: 'los avisos de datos en otra lengua: alta por correo, navegador, calendario o RSS (los avisos van en castellano); no son datos' },
  'ca/avisos': { fuera: 'los avisos de datos en otra lengua: alta por correo, navegador, calendario o RSS (los avisos van en castellano); no son datos' },
  'gl/avisos': { fuera: 'los avisos de datos en otra lengua: alta por correo, navegador, calendario o RSS (los avisos van en castellano); no son datos' },
  'eu/oharrak': { fuera: 'los avisos de datos en otra lengua: alta por correo, navegador, calendario o RSS (los avisos van en castellano); no son datos' },
  'en/your-data': { fuera: '«Lo tuyo» en otra lengua: lo guardado en el navegador, con cifras que ya dan consultar_indicador y consultar_territorio' },
  'ca/el-teu': { fuera: '«Lo tuyo» en otra lengua: lo guardado en el navegador, con cifras que ya dan consultar_indicador y consultar_territorio' },
  'gl/o-teu': { fuera: '«Lo tuyo» en otra lengua: lo guardado en el navegador, con cifras que ya dan consultar_indicador y consultar_territorio' },
  'eu/zurea': { fuera: '«Lo tuyo» en otra lengua: lo guardado en el navegador, con cifras que ya dan consultar_indicador y consultar_territorio' },
  'en/how-is': ['informe_de_lugar', { lugar: 'Palencia', idioma: 'en' }, 'en_ingles.enlace'],
  'ca/com-va': ['informe_de_lugar', { lugar: 'Palencia', idioma: 'ca' }, 'otras_lenguas.ca.enlace'],
  'gl/como-vai': ['informe_de_lugar', { lugar: 'Palencia', idioma: 'gl' }, 'otras_lenguas.gl.enlace'],
  'eu/nola-doa': ['informe_de_lugar', { lugar: 'Palencia', idioma: 'eu' }, 'otras_lenguas.eu.enlace'],
  'en/headlines': ['titulares_de_prensa', { limite: 2, idioma: 'en' }, 'en_ingles.enlace'],
  'en/games': ['juegos_del_dia', { juego: 'ano', idioma: 'en' }, 'en_ingles.enlace'],
  'ca/jocs': ['juegos_del_dia', { juego: 'ano', idioma: 'ca' }, 'otras_lenguas.ca.enlace'],
  'gl/xogos': ['juegos_del_dia', { juego: 'ano', idioma: 'gl' }, 'otras_lenguas.gl.enlace'],
  'eu/jokoak': ['juegos_del_dia', { juego: 'ano', idioma: 'eu' }, 'otras_lenguas.eu.enlace'],
  'ca/titulars': ['titulares_de_prensa', { limite: 2, idioma: 'ca' }, 'otras_lenguas.ca.enlace'],
  'gl/titulares': ['titulares_de_prensa', { limite: 2, idioma: 'gl' }, 'otras_lenguas.gl.enlace'],
  'eu/izenburuak': ['titulares_de_prensa', { limite: 2, idioma: 'eu' }, 'otras_lenguas.eu.enlace'],
  'precios/supermercados': ['estudios_consumo', { fuente: 'ocu', consulta: 'supermercados' }, 'estudios'],
  'prensa/errores': ['sobre_los_datos', { ver: 'prensa' }, 'errores_frecuentes.errores'],
  'prensa/kit': ['sobre_los_datos', { ver: 'prensa' }, 'kit.logos'],
  'previsiones/aciertos': ['previsiones_economicas', { anio: 2024 }, null],
  'territorios/municipios': ['comparar_territorios', { indicador: 'renta-media', nivel: 'municipios' }, null],
};
// Ficheros de la web que no son contenido: estilos, iconos, el manifiesto, el sitemap...
const ACTIVO = /^(_astro|recursos|_headers|_redirects|.*\.(png|svg|ico|txt|xml|webmanifest|js|woff2))$/;

// --- Llamadas -----------------------------------------------------------------------------------------------------

const fallos = [];
const falla = (m) => { fallos.push(m); if (fallos.length <= 60) console.error(`✗ ${m}`); };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
let id = 0;
const memo = new Map();
let turno = 0;
/** Espera a que toque la siguiente consulta: los turnos se reparten al llamar, así que valen también en paralelo. */
async function esperarTurno() {
  if (!PAUSA) return;
  const ahora = Date.now();
  turno = Math.max(ahora, turno + PAUSA);
  if (turno > ahora) await espera(turno - ahora);
}

async function llamar(name, args = {}) {
  const k = `${name} ${JSON.stringify(args)}`;
  if (memo.has(k)) return memo.get(k);
  await esperarTurno();
  let o = null;
  let error = null;
  for (let intento = 0; intento < 3; intento++) {
    try {
      const r = await fetch(URL_MCP, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: ++id, method: 'tools/call', params: { name, arguments: args } }) });
      if (r.status === 429) { await espera(20_000); continue; }
      const t = await r.text();
      const j = JSON.parse(t.includes('\ndata: ') || t.startsWith('event:') || t.startsWith('data: ') ? t.split('\n').filter((l) => l.startsWith('data: ')).pop().slice(6) : t);
      if (j.error) error = JSON.stringify(j.error);
      else {
        const texto = j.result?.content?.[0]?.text ?? '';
        if (j.result?.isError) error = texto.slice(0, 300);
        else { try { o = JSON.parse(texto); } catch { o = { texto }; } }
      }
      break;
    } catch (e) { error = String(e); await espera(2000); }
  }
  const res = { o, error };
  memo.set(k, res);
  return res;
}

const campo = (o, ruta) => ruta.split('.').reduce((x, k) => (x == null ? undefined : x[k]), o);
const vacio = (v) => v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length) || (typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length);

/** Una página de la web, en HTML: de dist/ en local y de la web publicada en producción. */
// Un GET a la web local. Si el servidor cierra una conexión reutilizada justo al pedir («other side closed», pasó en
// el PR 952 al empezar los territorios), se repite una vez con una conexión nueva: la respuesta se comprueba igual.
async function traer(url, opts) {
  try { return await fetch(url, opts); } catch (e) {
    // Una conexión que el Worker ya cerró tras una pausa: UND_ERR_SOCKET al leer, EPIPE o ECONNRESET al escribir.
    if (!['UND_ERR_SOCKET', 'EPIPE', 'ECONNRESET'].includes(e?.cause?.code)) throw e;
    await espera(500);
    return fetch(url, opts);
  }
}

async function pagina(ruta) {
  if (LOCAL) {
    const f = path.join(DIST, ruta.replace(/^\//, ''), ruta.endsWith('/') ? 'index.html' : '');
    if (fs.existsSync(f)) return fs.readFileSync(f, 'utf8');
    // Las fichas de los municipios pequeños no están en dist: las escribe el Worker (worker/municipios-pequenos.js).
    if (!ruta.startsWith('/municipio/')) return null;
  }
  if (PAUSA) await espera(100);
  const r = await traer(`${WEB}${ruta}`, { headers: { 'user-agent': 'comovaespana-pruebas' } });
  return r.ok ? r.text() : null;
}

// --- El periodo, tal como lo enseña la web --------------------------------------------------------------------------

/** «Dato de tercer trimestre de 2026, el último publicado por la fuente (…)» → «tercer trimestre de 2026». */
const periodoDe = (title) => title.replace(/^Dato del? /, '').replace(/, el último publicado.*$/, '').trim();
const PTAG = /class="ptag[^"]*" title="([^"]*)"/;
const desescapar = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

/** Las cifras de una página con `id="dato-<indicador>"`: el periodo de la primera etiqueta que lleva cada una. */
function cifrasConId(html) {
  const out = new Map();
  const marcas = [...html.matchAll(/id="dato-([a-z0-9-]+)"/g)];
  marcas.forEach((m, k) => {
    const trozo = html.slice(m.index, marcas[k + 1]?.index ?? m.index + 4000);
    const p = trozo.match(PTAG);
    if (p && !out.has(m[1])) out.set(m[1], periodoDe(desescapar(p[1])));
  });
  return out;
}

/** Las tarjetas que enlazan a la ficha de un indicador y llevan su periodo dentro del enlace. */
function tarjetas(html) {
  const out = [];
  for (const m of html.matchAll(/<a\b[^>]*href="\/indicador\/([a-z0-9-]+)\/"[^>]*>((?:(?!<\/a>)[\s\S]){0,3000}?)<\/a>/g)) {
    const p = m[2].match(PTAG);
    if (p) out.push([m[1], periodoDe(desescapar(p[1]))]);
  }
  return out;
}

/** Las filas de la tabla de indicadores (TablaCifras.astro): el periodo va en su celda, fuera del enlace. */
function filasTabla(html) {
  const out = [];
  for (const m of html.matchAll(/<tr\b[^>]*data-update-key="dato-([a-z0-9-]+)"[^>]*>((?:(?!<\/tr>)[\s\S]){0,4000}?)<\/tr>/g)) {
    const p = m[2].match(PTAG);
    if (p) out.push([m[1], periodoDe(desescapar(p[1]))]);
  }
  return out;
}

// --- 1 y 2. Lo declarado --------------------------------------------------------------------------------------------

const patron = (k) => new RegExp(`^${k.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*')}$`);
const quien = (mapa, ruta) => {
  // La clave sin comodines manda sobre la que los tiene.
  if (mapa[ruta]) return mapa[ruta];
  const k = Object.keys(mapa).filter((x) => x.includes('*') && patron(x).test(ruta)).sort((a, b) => b.length - a.length)[0];
  return k ? mapa[k] : null;
};
const listar = (dir, base = dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (e.name === 'fotos' ? [] : listar(path.join(dir, e.name), base)) : [path.relative(base, path.join(dir, e.name))]));

async function comprobarDeclarada(que, d) {
  if (!d) return falla(`${que}: no está en COBERTURA de web/worker/pruebas/cobertura.mjs. Añade la herramienta del MCP que lo da (o amplía el MCP) o el motivo por el que no hace falta.`);
  if (d.fuera) return;
  const [h, args, c] = d;
  const r = await llamar(h, args);
  if (r.error) return falla(`${que}: ${h}(${JSON.stringify(args)}) da error: ${r.error}`);
  if (c && vacio(campo(r.o, c))) falla(`${que}: ${h}(${JSON.stringify(args)}) no trae «${c}».`);
}

async function cobertura() {
  if (!LOCAL) return;
  const datos = listar(path.join(RAIZ, 'data')).filter((f) => !f.startsWith('series/') && !f.startsWith('x/'));
  for (const f of datos) await comprobarDeclarada(`data/${f}`, quien(DATOS, f));
  // Las series: cada una tiene que ser un indicador del catálogo (o su desglose por territorios o por la UE).
  const cat = JSON.parse(fs.readFileSync(path.join(RAIZ, 'data/catalog.json'), 'utf8'));
  const ids = new Set(cat.map((i) => i.id));
  for (const f of fs.readdirSync(path.join(RAIZ, 'data/series'))) {
    const base = f.replace(/\.(ccaa|prov|muni|eu|paises|cuencas)?\.?json$/, '').replace(/\.json$/, '');
    if (!ids.has(base)) falla(`data/series/${f}: no es de ningún indicador del catálogo, así que el MCP no lo da.`);
  }
  // Los apartados de la web.
  const secciones = new Set(((await llamar('resumen_de_espana', {})).o?.secciones ?? []).map((s) => s.id));
  if (!secciones.size) falla('resumen_de_espana no da la lista de secciones.');
  for (const e of fs.readdirSync(DIST)) {
    if (ACTIVO.test(e)) continue;
    const d = PAGINAS[e] ?? (secciones.has(e) ? SECCION(e) : null);
    await comprobarDeclarada(`web/${e}`, d);
  }
  // Actividad generada en la ruta dinámica /docentes/[id]/.
  await comprobarDeclarada('web/docentes/politica-monetaria/', PAGINAS['docentes/politica-monetaria']);
  // Las páginas fijas dentro de cada apartado.
  const PAGES = path.join(RAIZ, 'web/src/pages');
  let subpaginas = 0;
  for (const e of fs.readdirSync(PAGES, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name.startsWith('[')) continue;
    const padre = PAGINAS[e.name] ?? (secciones.has(e.name) ? SECCION(e.name) : null);
    if (padre?.fuera) continue;
    for (const f of fs.readdirSync(path.join(PAGES, e.name), { withFileTypes: true })) {
      const n = f.isDirectory() ? f.name : f.name.replace(/\.(astro|mdx?)$/, '');
      if (n === f.name && !f.isDirectory()) continue; // un .ts (CSV, JSON...) no es una página
      if (n.startsWith('[') || n === 'index') continue;
      if (f.isDirectory() && !['index.astro', 'index.md', 'index.mdx'].some((x) => fs.existsSync(path.join(PAGES, e.name, n, x)))) continue;
      subpaginas++;
      await comprobarDeclarada(`web/${e.name}/${n}/`, SUBPAGINAS[`${e.name}/${n}`]);
    }
  }
  console.log(`Cobertura: ${datos.length} ficheros de datos, ${fs.readdirSync(DIST).filter((e) => !ACTIVO.test(e)).length} apartados y ${subpaginas} páginas dentro de ellos declarados.`);
}

// --- 3 y 4. Indicadores y periodos -------------------------------------------------------------------------------

const igual = (a, b) => a.replace(/\s+/g, ' ').toLowerCase() === b.replace(/\s+/g, ' ').toLowerCase();
const periodoMcp = new Map();

async function indicadores() {
  const lista = await (await traer(`${WEB}/datos/indicadores.json`)).json();
  let n = 0;
  let records = 0;
  const revision = await (await traer(`${WEB}/revision.json`)).json();
  const bytes = Buffer.from(await (await traer(WEB + '/datos/integridad.json')).arrayBuffer());
  const manifiesto = JSON.parse(bytes.toString('utf8'));
  if (createHash('sha256').update(bytes).digest('hex') !== revision.integridad ||
      manifiesto.catalogo !== revision.catalogo) falla('La huella de las descargas no corresponde a la revisión.');
  const catalogo = await llamar('buscar_indicadores', {});
  if (!revision.catalogo || catalogo.o?.version_catalogo !== revision.catalogo ||
      catalogo.o?.total_indicadores !== lista.indicators.length) falla('La revisión, el MCP y la descarga de indicadores no coinciden.');
  const revisadas = LOCAL ? JSON.parse(fs.readFileSync(path.join(RAIZ, 'data/estado/revision-fuentes.json'), 'utf8')).series : {};
  const uno = async (ind) => {
    const r = await llamar('consultar_indicador', { indicador: ind.id, max_puntos: 1 });
    if (r.error) { falla(`Indicador ${ind.id}: el MCP da error: ${r.error}`); return; }
    const huella = manifiesto.archivos['/datos/' + ind.id + '.json']?.sha256;
    if (!huella || r.o?.integridad?.sha256_json !== huella || r.o.integridad.version_catalogo !== revision.catalogo)
      falla('Huella del JSON distinta en el MCP para ' + ind.id);
    const p = r.o?.ultimo_dato?.periodo_texto;
    if (!p) { falla(`Indicador ${ind.id}: el MCP no da el periodo del último dato.`); return; }
    const u = r.o.ultimo_dato;
    const nota = revisadas[ind.id];
    if (nota) {
      const vigente = ind.last.t === nota.t && ind.last.v === nota.v && r.o.estado_del_dato?.estado === 'Dato antiguo';
      const visible = Boolean(r.o.estado_del_dato?.aviso?.includes(nota.aviso));
      if (vigente !== visible) falla('Revisión de la fuente ausente o desfasada en el MCP para ' + ind.id);
    }
    if (u.periodo !== ind.last.t || u.valor !== ind.last.v) falla(`Indicador ${ind.id}: valor o periodo distinto de la descarga pública (MCP ${u.periodo} = ${u.valor}; descarga ${ind.last.t} = ${ind.last.v}).`);
    if (r.o.indicador?.unidad !== ind.unit || r.o.fuente?.nombre !== ind.source || r.o.fuente?.url !== ind.source_url) falla(`Indicador ${ind.id}: unidad o procedencia distinta de la descarga pública.`);
    if (u.estado !== (ind.last.status ?? 'sin indicar')) falla(`Indicador ${ind.id}: estado distinto de la descarga pública.`);
    if (ind.last.origen && (u.fuente?.organismo !== ind.last.origen.organismo || u.fuente?.url !== ind.last.origen.url)) falla(`Indicador ${ind.id}: la procedencia del periodo difiere de la descarga.`);
    for (const parte of [u.periodo_texto, ind.last.origen?.nombre ?? r.o.fuente?.nombre, r.o.enlace, u.texto?.replace(/ \([^)]*\)$/, '')]) if (!parte || !r.o.como_citar?.includes(parte)) falla(`Indicador ${ind.id}: la cita no conserva cifra, periodo, fuente y enlace.`);
    periodoMcp.set(ind.id, p);
    const html = await pagina(`/indicador/${ind.id}/`);
    if (!html) { falla(`Indicador ${ind.id}: la web no tiene su ficha.`); return; }
    const m = html.match(/class="ptag ptag-grande[^"]*" title="([^"]*)"/);
    if (!m) { falla(`Indicador ${ind.id}: su ficha no enseña el periodo con la etiqueta grande.`); return; }
    const w = periodoDe(desescapar(m[1]));
    if (!igual(w, p)) falla(`Indicador ${ind.id}: la web enseña ${w} y el MCP da ${p}.`);
    else n++;
    // El récord del último dato («Mínimo en un tercer trimestre desde 2007»): el mismo en la ficha y en el MCP, o en ninguno.
    const rw = html.match(/class="record-tag" title="([^"]*)"/);
    const rm = r.o?.contexto_historico?.texto ?? null;
    if ((rw ? desescapar(rw[1]) : null) !== rm) falla(`Indicador ${ind.id}: la ficha dice «${rw ? desescapar(rw[1]) : 'nada'}» del récord y el MCP «${rm ?? 'nada'}».`);
    else if (rm) records++;
  };
  const cola = [...lista.indicators];
  await Promise.all(Array.from({ length: PARALELO }, async () => { for (let ind; (ind = cola.shift());) await uno(ind); }));
  console.log(`Indicadores: ${n} de ${lista.indicators.length} con el mismo valor, unidad, fuente, estado, cita y periodo; ${records} con el mismo récord.`);
}

/** Toda la web enlaza solo indicadores que el MCP conoce (en local se mira cada página). */
function enlacesDeLaWeb() {
  if (!LOCAL) return;
  const vistos = new Set();
  const recorrer = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const f = path.join(dir, e.name);
      if (e.isDirectory()) { if (!['_astro', 'recursos', 'mcp-datos', 'datos', 'grafica'].includes(e.name)) recorrer(f); continue; }
      if (!e.name.endsWith('.html')) continue;
      for (const m of fs.readFileSync(f, 'utf8').matchAll(/href="\/indicador\/([a-z0-9-]+)\//g)) vistos.add(m[1]);
    }
  };
  recorrer(DIST);
  for (const idInd of vistos) if (!periodoMcp.has(idInd)) falla(`La web enlaza el indicador ${idInd} y el MCP no lo da.`);
  console.log(`Enlaces: ${vistos.size} indicadores enlazados desde la web, todos en el MCP.`);
}

/** Portada y secciones: cada tarjeta con un dato de España y su periodo. */
async function tarjetasNacionales() {
  const secciones = ((await llamar('resumen_de_espana', {})).o?.secciones ?? []).map((s) => s.id);
  let n = 0;
  for (const ruta of ['/', '/calculadoras/', ...secciones.map((s) => `/${s}/`)]) {
    const html = await pagina(ruta);
    if (!html) continue;
    for (const [idInd, w] of [...tarjetas(html), ...filasTabla(html)]) {
      const p = periodoMcp.get(idInd);
      if (!p) continue; // ya se avisa en los enlaces
      // El alquiler de la cabecera de vivienda es el de Fotocasa, que tiene su propia prueba.
      if (igual(w, p) || (ruta === '/territorios/' || ruta === '/europa/' || ruta === '/mundo/')) { n++; continue; }
      falla(`${ruta}: la tarjeta de ${idInd} enseña ${w} y el MCP da ${p}.`);
    }
  }
  console.log(`Portada y secciones: ${n} tarjetas con el mismo periodo que el MCP.`);
}

/** Comunidades y provincias: cada cifra de su página frente a consultar_territorio. */
async function territorios() {
  let n = 0;
  const vistas = new Set();
  for (const [nivel, tipo] of [['ccaa', 'comunidad'], ['prov', 'provincia']]) {
    const T = await (await traer(`${WEB}/mcp-datos/territorios/${nivel}.json`)).json();
    for (const reg of Object.values(T.regions)) {
      // Las comunidades de una sola provincia (Madrid, Murcia…) tienen una sola página: ya se ha mirado.
      if (!reg.h.startsWith('/territorios/') || reg.h === '/territorios/' || vistas.has(reg.h)) continue;
      vistas.add(reg.h);
      const html = await pagina(reg.h);
      if (!html) { falla(`${reg.n}: la web no tiene su página (${reg.h}).`); continue; }
      const web = cifrasConId(html);
      // La ficha entera: por defecto el MCP da solo los datos principales de cada sección.
      const r = await llamar('consultar_territorio', { lugar: reg.n, tipo, detalle: 'todo' });
      if (r.error) { falla(`${reg.n}: consultar_territorio da error: ${r.error}`); continue; }
      if (!String(r.o?.lugar?.tipo ?? '').startsWith(tipo === 'comunidad' ? (reg.n === 'Ceuta' || reg.n === 'Melilla' ? 'ciudad' : 'comunidad') : 'provincia')) { falla(`${reg.n}: consultar_territorio con tipo «${tipo}» devuelve un ${r.o?.lugar?.tipo}.`); continue; }
      const mcp = new Map((r.o.datos ?? []).map((d) => [d.indicador, periodoFila(d)]));
      // Una comunidad con más de 370 datos no cabe entera en una respuesta: lo que deja fuera lo anuncia en
      // `faltan_por_seccion` y se pide con `seccion`, como haría un asistente.
      for (const f of r.o.faltan_por_seccion ?? []) {
        const s = await llamar('consultar_territorio', { lugar: reg.n, tipo, seccion: f.seccion });
        if (s.error) { falla(`${reg.n}: consultar_territorio con seccion «${f.seccion}» da error: ${s.error}`); continue; }
        // Una sección que no cabe en una respuesta va en `partes`: se piden todas.
        for (let parte = 2; parte <= (s.o.partes ?? 1); parte++) s.o.datos.push(...((await llamar('consultar_territorio', { lugar: reg.n, tipo, seccion: f.seccion, parte })).o?.datos ?? []));
        for (const d of s.o.datos ?? []) if (!mcp.has(d.indicador)) mcp.set(d.indicador, periodoFila(d));
      }
      for (const [idInd, w] of web) {
        if (!mcp.has(idInd)) falla(`${reg.h}: la web enseña ${idInd} y consultar_territorio no lo da.`);
        else if (!igual(w, mcp.get(idInd))) falla(`${reg.h}: ${idInd} es de ${w} en la web y de ${mcp.get(idInd)} en el MCP.`);
        else n++;
      }
    }
  }
  console.log(`Comunidades y provincias: ${n} cifras con el mismo periodo en la web y en el MCP.`);
}

/** El periodo de una fila de la ficha de un lugar: sin `seccion` no va aparte, sino entre paréntesis al final de `texto`. */
const periodoFila = (d) => d.periodo ?? d.texto?.match(/\(([^()]*)\)$/)?.[1];

/** Una muestra de municipios, siempre los mismos en un mismo día (para poder repetir un fallo). */
async function municipios() {
  const pv = ['28', '08', '41', '46', '15', '33', '50', '35', '07', '30', '48', '42', '05', '29', '03', '38'];
  let n = 0;
  let k = 0;
  const dia = Number(new Date().toISOString().slice(8, 10));
  for (const p of pv) {
    if (k >= MUESTRA_MUNICIPIOS) break;
    const M = await (await traer(`${WEB}/mcp-datos/municipios/${p}.json`)).json();
    const conPagina = M.rows.map((r, i) => [r, M.href[i]]).filter(([, h]) => h.startsWith('/municipio/'));
    const cuantos = Math.max(1, Math.ceil(MUESTRA_MUNICIPIOS / pv.length));
    for (let j = 0; j < cuantos && conPagina.length; j++) {
      const [r, h] = conPagina[(dia * 7 + j * 31) % conPagina.length];
      k++;
      const html = await pagina(h);
      if (!html) { falla(`Municipio ${r[0]}: la web no tiene ${h}.`); continue; }
      const web = cifrasConId(html);
      const res = await llamar('consultar_territorio', { lugar: r[0], detalle: 'todo' });
      if (res.error) { falla(`Municipio ${r[0]}: consultar_territorio da error: ${res.error}`); continue; }
      const mcp = new Map((res.o.datos ?? []).map((d) => [d.indicador, periodoFila(d)]));
      for (const [idInd, w] of web) {
        if (!mcp.has(idInd)) falla(`${h}: la web enseña ${idInd} y consultar_territorio no lo da.`);
        else if (!igual(w, mcp.get(idInd))) falla(`${h}: ${idInd} es de ${w} en la web y de ${mcp.get(idInd)} en el MCP.`);
        else n++;
      }
      // El alquiler anunciado del municipio.
      const fc = res.o.alquiler_anunciado?.segun_fotocasa?.periodo;
      const fw = html.match(/Índice Inmobiliario Fotocasa[\s\S]{0,1500}?class="ptag[^"]*" title="([^"]*)"/);
      if (fc && fw && !igual(periodoDe(desescapar(fw[1])), fc)) falla(`${h}: Fotocasa es de ${periodoDe(fw[1])} en la web y de ${fc} en el MCP.`);
    }
  }
  console.log(`Municipios: ${k} comprobados, ${n} cifras con el mismo periodo.`);
}

/** Los apartados con datos propios: mapa de la inflación, alquiler anunciado y lo que se lleva el alquiler. */
async function apartados() {
  const vistos = [];
  const comparar = (que, w, p) => {
    if (!w) falla(`${que}: la web no enseña el periodo.`);
    else if (!p) falla(`${que}: el MCP no da el periodo.`);
    else if (!igual(w, p)) falla(`${que}: la web enseña ${w} y el MCP da ${p}.`);
    else vistos.push(`${que} (${p})`);
  };
  const inf = await pagina('/inflacion/');
  const mapa = (await llamar('datos_a_fondo', { tema: 'mapa_de_la_inflacion' })).o;
  if (inf && mapa) {
    // La cifra de España junto al mapa lleva el mes del mapa; el adelanto, el suyo.
    const fig = inf.match(/<a class="figure"[^>]*href="\/indicador\/ipc-general\/"[\s\S]{0,800}?class="ptag[^"]*" title="([^"]*)"/);
    comparar('Mapa de la inflación', fig && periodoDe(desescapar(fig[1])), mapa.periodo);
    const ad = inf.match(/class="adelanto"[\s\S]{0,600}?class="ptag[^"]*" title="([^"]*)"/);
    if (ad || mapa.adelanto_de_espana) comparar('Adelanto del IPC en /inflacion/', ad && periodoDe(desescapar(ad[1])), mapa.adelanto_de_espana?.periodo);
    const calc = inf.match(/Tu inflación[\s\S]{0,600}?class="ptag[^"]*" title="([^"]*)"/);
    comparar('«Tu inflación»', calc && periodoDe(desescapar(calc[1])), (await llamar('calcular_tu_inflacion', {})).o?.periodo);
    const cv = (await llamar('datos_a_fondo', { tema: 'coste_de_vida' })).o;
    const cvw = inf.slice(inf.indexOf('id="coste-vida"')).match(PTAG);
    comparar('Coste de vida real (quien busca alquiler)', cvw && periodoDe(desescapar(cvw[1])), cv?.periodo?.quien_busca_alquiler);
  } else falla('Mapa de la inflación: no se ha podido leer la página o el MCP.');
  // «¿Dónde vivirías mejor?»: el periodo de cada cosa, en provincias y en municipios, el mismo en la página y en el MCP.
  const dv = await pagina('/donde-vivir/');
  if (dv) {
    for (const nivel of ['provincias', 'municipios']) {
      const cosas = (await llamar('donde_vivir', { nivel })).o?.cosas_que_se_pueden_pesar ?? [];
      if (!cosas.length) falla(`donde_vivir (${nivel}): no da la lista de cosas.`);
      for (const c of cosas) {
        const w = dv.match(new RegExp(`data-dv-periodo="${nivel === 'provincias' ? 'prov' : 'muni'}-${c.cosa}"[^>]*title="([^"]*)"`));
        comparar(`¿Dónde vivirías mejor? ${c.nombre} (${nivel})`, w && periodoDe(desescapar(w[1])), c.periodo);
      }
    }
  } else falla('¿Dónde vivirías mejor?: no se ha podido leer la página.');
  const viv = await pagina('/vivienda/');
  const alq = (await llamar('consultar_indicador', { indicador: 'alquiler-medio', max_puntos: 1 })).o?.alquiler_anunciado;
  if (viv && alq) {
    const fc = viv.slice(viv.indexOf('id="anuncios"')).match(PTAG);
    comparar('Alquiler anunciado de España (Fotocasa)', fc && periodoDe(desescapar(fc[1])), alq.segun_fotocasa?.periodo);
    const ecv = viv.slice(viv.indexOf('id="esfuerzo"')).match(PTAG);
    comparar('Lo que se lleva el alquiler (ECV)', ecv && periodoDe(desescapar(ecv[1])), String((await llamar('datos_a_fondo', { tema: 'lo_que_se_lleva_el_alquiler' })).o?.encuesta_de ?? ''));
  } else falla('Vivienda: no se ha podido leer la página o el alquiler anunciado del MCP.');
  // La participación de las últimas generales: la misma cifra en /gobierno/, en /gobierno/elecciones/ y en el MCP.
  const num = (t) => (t ? Number(String(t).replace(/\./g, '').replace(',', '.').match(/-?\d+(\.\d+)?/)?.[0]) : null);
  const plano = (h) => (h ?? '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\s+/g, ' ');
  const cong = (await llamar('congreso_de_los_diputados', {})).o;
  const gob = plano(await pagina('/gobierno/'));
  const pg = gob.match(/Participación: ([\d,]+) %/);
  if (pg && cong?.participacion) comparar('Participación en /gobierno/', pg[1], cong.participacion.split(' %')[0]);
  else if (pg) falla('Participación en /gobierno/: congreso_de_los_diputados no la da.');
  const res = (await llamar('resultados_elecciones', {})).o;
  const pe = plano(await pagina('/gobierno/elecciones/')).match(/Participación en \d{4}(?: \(provisional\))? ([\d,]+) %/);
  if (pe && res) {
    const m = res.participacion;
    if (Math.abs(num(pe[1]) - num(m)) > 0.05) falla(`Participación en /gobierno/elecciones/: la web enseña ${pe[1]} % y el MCP da ${m}.`);
    else vistos.push(`participación de las generales (${pe[1]} %)`);
    if (pg && Math.abs(num(pe[1]) - num(pg[1])) > 0.05) falla(`Participación: /gobierno/ dice ${pg[1]} % y /gobierno/elecciones/ ${pe[1]} %.`);
  }
  // Un informe anunciado que ya ha salido (tiene artículo o la web lo ha visto) no sigue como «próximo».
  const io = (await llamar('informes_de_organismos', { dias: 30 })).o;
  if (io) {
    const ya = new Set([...(io.ultimos_publicados ?? []).map((v) => `${v.organismo}|${v.informe}`)]);
    const hoy = new Date().toISOString().slice(0, 10);
    for (const p of io.proximos ?? []) if (p.fecha <= hoy && ya.has(`${p.organismo}|${p.informe}`)) falla(`Informes: «${p.informe}» (${p.organismo}) ya ha salido y el MCP lo sigue dando como próximo.`);
    vistos.push(`${(io.proximos ?? []).length} informes próximos`);
  }
  // Las claves de los avisos: el enlace «avisame» del MCP tiene que llevar a un tema que existe.
  const cal = (await llamar('proximas_publicaciones', { dias: 30 })).o;
  const av = await pagina('/avisos/');
  if (av && cal?.publicaciones?.length) {
    for (const p of cal.publicaciones.slice(0, 20)) {
      if (!p.avisame) { falla(`Avisos: «${p.que_se_publica}» no trae el enlace \`avisame\`.`); break; }
      const clave = new URL(p.avisame).searchParams.get('tema');
      if (!av.includes(`"${clave}"`) && !av.includes(`=${clave}"`) && !av.includes(`value="${clave}"`)) falla(`Avisos: «${p.que_se_publica}» lleva al tema ${clave}, que no está en /avisos/.`);
    }
    vistos.push(`${Math.min(20, cal.publicaciones.length)} enlaces de avisos`);
  }
  console.log(`Apartados: ${vistos.join('; ')}.`);
}

// --- En marcha ---------------------------------------------------------------------------------------------------

const inicio = Date.now();
await cobertura();
await indicadores();
enlacesDeLaWeb();
await tarjetasNacionales();
await territorios();
await municipios();
await apartados();
const s = Math.round((Date.now() - inicio) / 1000);
if (fallos.length) {
  console.log(`\n${fallos.length} fallos de cobertura del MCP (${s} s).${fallos.length > 60 ? ' Se enseñan los 60 primeros.' : ''}`);
  process.exit(1);
}
console.log(`\nParidad de indicadores y cobertura declarada correctas (${s} s). Los municipios se comprueban por muestra; la disponibilidad de fuentes externas no forma parte de este control.`);
