import assert from 'node:assert/strict';
import { yearAgo, computeDelta } from '../../src/lib/format.ts';
import { leerInversionOCDE } from '../../../ingest/src/sources/oecd.ts';
import { mediaDiariaOmie } from '../../../ingest/src/sources/omie.ts';

export async function probarIndicadores({ caso, llamar, leer }) {
  await caso('Los indicadores de las ampliaciones del 17-12-2026 (30, 26, 14, 13, 15, 6, 4 y los de la tanda 7) dan en el MCP el dato, el periodo y la fuente de su serie', async () => {
    const NUEVOS = {
      'temporalidad-sector-privado': 'ccaa', 'temporalidad-sector-publico': 'ccaa', 'vida-laboral-duracion': 'ue', 'horas-semanales-trabajo': 'ue',
      'sobrecualificacion': 'ue', 'formacion-adultos': 'ccaa', 'salario-mediano': 'ccaa', 'salario-percentil-10': 'ccaa', 'salario-percentil-90': 'ccaa',
      'precio-vivienda-nueva': 'ccaa', 'precio-vivienda-segunda-mano': 'ccaa', 'compraventas-vivienda-nueva': 'prov', 'compraventas-vivienda-usada': 'prov',
      'herencias-viviendas': 'prov', 'donaciones-viviendas': 'prov', 'hacinamiento': 'ue', 'esperanza-vida-hombres': 'prov', 'esperanza-vida-mujeres': 'prov',
      'nacidos-madre-no-casada-pct': 'prov', 'edad-primer-hijo': 'prov', 'gasto-turista-diario': '', 'estancia-media-turistas': '', 'estancia-media-hoteles': 'prov',
      'gasto-medio-hogar': 'ccaa', 'gasto-medio-persona': 'ccaa', 'riesgo-pobreza-monetaria': 'ccaa', 'carencia-material-severa': 'ccaa',
      'baja-intensidad-trabajo': 'ccaa', 'trabajadores-pobres': 'ue', 'competencias-digitales-basicas': 'ue',
      // Tanda «todas las familias»: operaciones del INE que no tenían ningún dato.
      'matrimonios': 'ccaa', 'divorcios': 'ccaa', 'separaciones': 'ccaa', 'partos': '', 'muertes-fetales-tardias': '', 'menores-condenados': '',
      'violencia-genero-victimas-protegidas': '', 'pernoctaciones-albergues': 'ccaa', 'precios-hoteleros': '', 'precios-apartamentos-turisticos': '',
      'precios-campings': '', 'precios-turismo-rural': '', 'cifra-negocios-empresas': '', 'existencias-comercio': '', 'altas-empresas-empleadoras': 'ccaa',
      'bajas-empresas-empleadoras': 'ccaa', 'coste-laboral-anual': '', 'precio-trabajo': '', 'coste-laboral-hora': '', 'parados-que-encuentran-empleo': '',
      'ocupados-que-pierden-empleo': '', 'irav': '', 'indice-garantia-competitividad': '', 'precios-servicios-empresas': '', 'viajeros-tren': '', 'mercancias-tren': '',
      // Tanda 2: operaciones del INE y temas de Eurostat que seguían sin ningún dato.
      'produccion-servicios': '', 'pernoctaciones-plataformas': '', 'economia-social-vab-pct': '', 'economia-social-empleo-pct': '',
      'contenido-importado-exportaciones': '', 'administracion-electronica-pct': 'ue', 'empleo-cultural-pct': 'ue', 'empleo-deporte-pct': 'ue',
      'mercancias-tren-cuota': 'ue', 'viajeros-transporte-colectivo-cuota': 'ue', 'viajeros-tren-cuota': 'ue', 'natalidad-empresarial': 'ue',
      'mortalidad-empresarial': 'ue', 'fallecidos-accidentes-tren': 'ue',
      // Tanda 3: capítulos del Boletín Estadístico del Banco de España que no tenían ningún dato.
      'credito-hogares-saldo': '', 'credito-empresas-saldo': '', 'depositos-hogares-saldo': '', 'depositos-empresas-saldo': '', 'banco-espana-balance': '',
      'capitalizacion-bolsa': '', 'renta-fija-saldo-vivo': '', 'competitividad-precios-zona-euro': '', 'competitividad-precios-desarrollados': '',
      'rentabilidad-empresas': '', 'riqueza-neta-hogares': '', 'riqueza-inmobiliaria-hogares': '', 'tasaciones-viviendas': '',
      // Tanda 4: estructura de empresas y tablas del INE que no están en su API de series (cuentas medioambientales, energía, turismo).
      'facturacion-industria': '', 'facturacion-comercio': '', 'facturacion-servicios': '', 'impuestos-ambientales': '', 'consumo-materiales-habitante': '',
      'productividad-materiales': '', 'gasto-proteccion-ambiental-pib': '', 'economia-ambiental-pib': '', 'economia-ambiental-empleo-pct': '',
      'residuos-generados-habitante': '', 'intensidad-energetica': '', 'inversion-ambiental-industria': '', 'gasto-energia-industria': '',
      'turismo-pib-pct': '', 'empleo-turistico': '',
      // Tanda 5: Encuesta de Morbilidad Hospitalaria del INE (programa que busca la tabla de cada año) y Eurostat.
      'altas-hospitalarias': '', 'altas-hospitalarias-100mil': 'ccaa', 'estancia-media-hospital': '',
      'tasa-circularidad': 'ue', 'explotacion-agua': 'ue', 'brecha-empleo-genero': 'ue',
      // Tanda 6: fondos de inversión, seguros y fondos de pensiones (Banco de España con datos de la CNMV y la DGSFP).
      'fondos-inversion-patrimonio': '', 'fondos-inversion-suscripciones-netas': '', 'seguros-activos': '', 'fondos-pensiones-activos': '',
      'precipitacion-media-mes': '', 'precipitacion-anual': '',
      'pensiones-viudedad': '', 'pension-media-viudedad': '', 'pensiones-incapacidad-permanente': '', 'pension-media-incapacidad-permanente': '',
      'pensiones-orfandad': '', 'pension-media-orfandad': '',
      'afiliados-extranjeros': 'ccaa', 'afiliados-mujeres': '', 'afiliados-empleados-hogar': '', 'afiliados-agrario': 'ccaa', 'afiliados-agrario-inactivos': 'ccaa', 'cuentas-cotizacion-agricultura': '', 'cuentas-cotizacion-industria': '', 'cuentas-cotizacion-construccion': '', 'cuentas-cotizacion-comercio': '', 'cuentas-cotizacion-transporte': '', 'cuentas-cotizacion-hosteleria': '', 'cuentas-cotizacion-informacion-comunicaciones': '', 'cuentas-cotizacion-financieras': '', 'cuentas-cotizacion-inmobiliarias': '', 'cuentas-cotizacion-profesionales': '', 'cuentas-cotizacion-administrativas': '', 'cuentas-cotizacion-administracion-publica': '', 'cuentas-cotizacion-educacion': '', 'cuentas-cotizacion-sanidad-servicios-sociales': '', 'cuentas-cotizacion-actividades-artisticas': '', 'cuentas-cotizacion-otros-servicios': '', 'cuentas-cotizacion-hogares': '', 'afiliados-empleo-publico-administracion': '', 'afiliados-empleo-publico-educacion': '', 'afiliados-empleo-publico-sanidad': '', 'afiliados-empleo-publico-servicios-sociales': '', 'afiliados-temporales': '',
      'afiliados-agricultura': '', 'afiliados-industria': '', 'afiliados-construccion': '', 'afiliados-servicios': '', 'afiliados-asalariados': '', 'afiliados-ss-desestacionalizado': '', 'afiliados-empleo-publico': 'ccaa', 'afiliados-empleo-publico-estatal': 'ccaa', 'afiliados-empleo-publico-autonomico': 'ccaa', 'afiliados-empleo-publico-local':
      'ccaa', 'afiliados-indefinidos': 'ccaa', 'afiliados-fijos-discontinuos': 'ccaa', 'afiliados-tiempo-parcial': 'ccaa', 'afiliados-menores-30': 'ccaa', 'afiliados-mayores-55': 'ccaa', 'empresas-inscritas-ss': '',
      'afiliados-extranjeros-ue': 'ccaa', 'afiliados-extranjeros-no-ue': 'ccaa', 'afiliadas-extranjeras': 'ccaa', 'autonomos-extranjeros': 'ccaa', 'afiliados-extranjeros-hogar': 'ccaa', 'afiliados-extranjeros-agrario': 'ccaa',
      'afiliados-nacionalidad-marruecos': '', 'afiliados-nacionalidad-colombia': '', 'afiliados-nacionalidad-rumania': '', 'afiliados-nacionalidad-venezuela': '', 'afiliados-nacionalidad-italia': '',
      'afiliados-nacionalidad-peru': '', 'afiliados-nacionalidad-china': '', 'afiliados-nacionalidad-honduras': '', 'afiliados-nacionalidad-ucrania': '', 'afiliados-nacionalidad-ecuador': '',
      'bajas-afiliacion': '', 'bajas-afiliacion-dimision': '', 'bajas-afiliacion-despido': '', 'bajas-afiliacion-fin-contrato': '', 'bajas-afiliacion-periodo-prueba': '', 'bajas-afiliacion-fijos-discontinuos': '', 'bajas-afiliacion-jubilacion': '',
      'afiliados-temporales-pct': '', 'precios-exportacion-minerales-metalicos': '', 'precios-exportacion-otras-extractivas': '', 'precios-exportacion-alimentacion': '', 'precios-exportacion-bebidas': '', 'precios-exportacion-tabaco': '', 'precios-exportacion-textil': '', 'precios-exportacion-confeccion': '', 'precios-exportacion-cuero-calzado': '', 'precios-exportacion-madera': '', 'precios-exportacion-papel': '', 'precios-exportacion-artes-graficas': '', 'precios-exportacion-refino': '', 'precios-exportacion-quimica': '', 'precios-exportacion-farmaceutica': '', 'precios-exportacion-caucho-plasticos': '', 'precios-exportacion-minerales-no-metalicos': '', 'precios-exportacion-metalurgia': '', 'precios-exportacion-productos-metalicos': '', 'precios-exportacion-informatica-electronica': '', 'precios-exportacion-material-electrico': '', 'precios-exportacion-maquinaria': '', 'precios-exportacion-vehiculos': '', 'precios-exportacion-otro-transporte': '', 'precios-exportacion-muebles': '', 'precios-exportacion-otras-manufactureras': '', 'precios-exportacion-reparacion-maquinaria': '', 'precios-exportacion-electricidad-gas': '', 'precios-importacion-carbon': '', 'precios-importacion-petroleo-gas': '', 'precios-importacion-minerales-metalicos': '', 'precios-importacion-otras-extractivas': '', 'precios-importacion-alimentacion': '', 'precios-importacion-bebidas': '', 'precios-importacion-tabaco': '', 'precios-importacion-textil': '', 'precios-importacion-confeccion': '', 'precios-importacion-cuero-calzado': '', 'precios-importacion-madera': '', 'precios-importacion-papel': '', 'precios-importacion-refino': '', 'precios-importacion-quimica': '', 'precios-importacion-farmaceutica': '', 'precios-importacion-caucho-plasticos': '', 'precios-importacion-minerales-no-metalicos': '', 'precios-importacion-metalurgia': '', 'precios-importacion-productos-metalicos': '', 'precios-importacion-informatica-electronica': '', 'precios-importacion-material-electrico': '', 'precios-importacion-maquinaria': '', 'precios-importacion-vehiculos': '', 'precios-importacion-otro-transporte': '', 'precios-importacion-muebles': '', 'precios-importacion-otras-manufactureras': '', 'precios-importacion-electricidad-gas': '', 'precios-exportacion-consumo': '', 'precios-exportacion-consumo-duradero': '', 'precios-exportacion-consumo-no-duradero': '', 'precios-exportacion-equipo': '', 'precios-exportacion-intermedios': '', 'precios-exportacion-energia': '', 'precios-exportacion-sin-energia': '', 'precios-exportacion-zona-euro': '', 'precios-exportacion-fuera-euro': '', 'precios-importacion-consumo': '', 'precios-importacion-consumo-duradero': '', 'precios-importacion-consumo-no-duradero': '', 'precios-importacion-equipo': '', 'precios-importacion-intermedios': '', 'precios-importacion-energia': '', 'precios-importacion-sin-energia': '', 'precios-importacion-zona-euro': '', 'precios-importacion-fuera-euro': '', 'produccion-construccion-edificios': '', 'produccion-construccion-ingenieria-civil': '', 'produccion-construccion-especializada': '', 'viajeros-hoteles-residentes': 'prov', 'pernoctaciones-hoteleras-residentes': 'prov', 'viajeros-hoteles-extranjeros': 'prov', 'pernoctaciones-hoteleras-extranjeros': 'prov', 'hoteles-abiertos': 'prov', 'plazas-hoteleras': 'prov', 'ocupacion-hotelera-plazas': 'prov', 'ocupacion-hotelera-fin-semana': 'prov', 'personal-hoteles': 'prov', 'pernoctaciones-hoteles-cinco-estrellas': '', 'pernoctaciones-hoteles-cuatro-estrellas': '', 'pernoctaciones-hoteles-tres-estrellas': '', 'pernoctaciones-hoteles-dos-estrellas': '', 'pernoctaciones-hoteles-una-estrella': '', 'pernoctaciones-hoteles-hostales-dos-tres': '', 'pernoctaciones-hoteles-hostales-una': '', 'pernoctaciones-hoteles-reino-unido': '', 'pernoctaciones-hoteles-alemania': '', 'pernoctaciones-hoteles-francia': '', 'pernoctaciones-hoteles-estados-unidos': '', 'pernoctaciones-hoteles-paises-bajos': '', 'pernoctaciones-hoteles-irlanda': '', 'pernoctaciones-hoteles-italia': '', 'pernoctaciones-hoteles-polonia': '', 'pernoctaciones-hoteles-belgica': '', 'pernoctaciones-hoteles-suiza': '', 'pernoctaciones-hoteles-suecia': '', 'pernoctaciones-hoteles-portugal': '', 'pernoctaciones-hoteles-noruega': '', 'pernoctaciones-hoteles-america-sin-eeuu': '', 'viajeros-apartamentos': 'ccaa', 'ocupacion-apartamentos': 'ccaa', 'personal-apartamentos': 'ccaa', 'viajeros-campings': 'ccaa', 'ocupacion-campings': 'ccaa', 'personal-campings': 'ccaa', 'viajeros-turismo-rural': 'ccaa', 'ocupacion-turismo-rural': 'ccaa', 'personal-turismo-rural': 'ccaa', 'hipotecas-total-fincas': 'ccaa', 'hipotecas-fincas-rusticas': 'ccaa', 'hipotecas-fincas-urbanas': 'ccaa', 'hipotecas-solares': 'ccaa', 'hipotecas-otras-urbanas': 'ccaa', 'importe-hipotecas-total': 'ccaa', 'importe-hipotecas-vivienda': 'ccaa', 'hipotecas-bancos': 'ccaa', 'hipotecas-otras-entidades': 'ccaa', 'interes-hipotecas-vivienda': '', 'interes-hipotecas-vivienda-fijo': '', 'interes-hipotecas-vivienda-variable': '', 'interes-hipotecas-fincas': '', 'plazo-hipotecas-vivienda': '', 'plazo-hipotecas-fincas': '', 'hipotecas-cambios': 'ccaa', 'hipotecas-novaciones': 'ccaa', 'hipotecas-subrogacion-deudor': 'ccaa', 'hipotecas-cambio-banco': 'ccaa', 'hipotecas-canceladas': 'ccaa', 'hipotecas-canceladas-vivienda': 'ccaa', 'fincas-transmitidas': 'prov', 'fincas-rusticas-transmitidas': 'prov', 'fincas-urbanas-transmitidas': 'prov', 'solares-transmitidos': 'prov', 'otras-urbanas-transmitidas': 'prov', 'viviendas-transmitidas': 'prov', 'permutas-viviendas': 'prov', 'compraventas-vivienda-libre': 'prov', 'compraventas-vivienda-protegida': 'prov', 'tasa-paro-16-19': '', 'tasa-paro-20-24': '', 'tasa-paro-25-29': '', 'tasa-paro-30-34': '', 'tasa-paro-35-39': '', 'tasa-paro-40-44': '', 'tasa-paro-45-49': '', 'tasa-paro-50-54': '', 'tasa-paro-55-59': '', 'tasa-paro-60-64': '', 'tasa-paro-65-69': '', 'tasa-actividad-hombres': '', 'tasa-actividad-mujeres': '', 'tasa-actividad-16-19': '', 'tasa-actividad-20-24': '', 'tasa-actividad-25-29': '', 'tasa-actividad-30-34': '', 'tasa-actividad-35-39': '', 'tasa-actividad-40-44': '', 'tasa-actividad-45-49': '', 'tasa-actividad-50-54': '', 'tasa-actividad-55-59': '', 'tasa-actividad-60-64': '', 'tasa-actividad-65-69': '', 'tasa-empleo-epa': '', 'tasa-empleo-hombres': '', 'tasa-empleo-mujeres': '', 'tasa-empleo-menores-25': '', 'tasa-empleo-25-54': '', 'tasa-empleo-mayores-55': '', 'ocupados-hombres': '', 'ocupados-mujeres': '', 'parados-hombres': '', 'parados-mujeres': '', 'parados-sector-agricultura': '', 'parados-sector-industria': '', 'parados-sector-construccion': '', 'parados-sector-servicios': '', 'parados-sin-empleo-reciente': '', 'parados-busqueda-ya-encontrado': '', 'parados-busqueda-menos-1-mes': '', 'parados-busqueda-1-3-meses': '', 'parados-busqueda-3-6-meses': '', 'parados-busqueda-6-12-meses': '', 'parados-busqueda-1-2-anos': '', 'parados-busqueda-mas-2-anos': '', 'confianza-empresarial-industria': '', 'confianza-empresarial-construccion': '', 'confianza-empresarial-comercio': '', 'confianza-empresarial-transporte-hosteleria': '', 'confianza-empresarial-resto-servicios': '', 'confianza-empresarial-micro': '', 'confianza-empresarial-pequenas': '', 'confianza-empresarial-medianas': '', 'confianza-empresarial-grandes': '', 'confianza-empresarial-muy-grandes': '', 'confianza-empresarial-trimestre-pasado': 'ccaa', 'confianza-empresarial-expectativas': 'ccaa', 'expectativas-empleo-empresas': '', 'expectativas-empleo-empresas-industria': '', 'expectativas-empleo-empresas-construccion': '', 'expectativas-empleo-empresas-comercio': '', 'expectativas-empleo-empresas-transporte-hosteleria': '', 'expectativas-empleo-empresas-resto-servicios': '', 'expectativas-precios-empresas': '', 'expectativas-precios-empresas-industria': '', 'expectativas-precios-empresas-construccion': '', 'expectativas-precios-empresas-comercio': '', 'expectativas-precios-empresas-transporte-hosteleria': '', 'expectativas-precios-empresas-resto-servicios': '', 'capital-sociedades-creadas': 'ccaa', 'sociedades-amplian-capital': 'ccaa', 'capital-ampliaciones': 'ccaa', 'sociedades-reducen-capital': 'ccaa', 'capital-reducciones': 'ccaa', 'saldo-sociedades-agricultura': '', 'saldo-sociedades-industria-energia': '', 'saldo-sociedades-construccion': '', 'saldo-sociedades-comercio': '', 'saldo-sociedades-transporte': '', 'saldo-sociedades-hosteleria': '', 'saldo-sociedades-informacion-comunicaciones': '', 'saldo-sociedades-inmobiliarias-financieras': '', 'saldo-sociedades-profesionales': '', 'saldo-sociedades-administrativas': '', 'saldo-sociedades-resto-servicios': '', 'ocupados-epa-industrias-extractivas': '', 'ocupados-epa-industria-manufacturera': 'ccaa', 'ocupados-epa-energia': '', 'ocupados-epa-agua-residuos': '', 'ocupados-epa-comercio': '', 'ocupados-epa-transporte': '', 'ocupados-epa-hosteleria': '', 'ocupados-epa-informacion-comunicaciones': 'ccaa', 'ocupados-epa-financieras': 'ccaa', 'ocupados-epa-inmobiliarias': 'ccaa', 'ocupados-epa-profesionales': '', 'ocupados-epa-administrativas': '', 'ocupados-epa-administracion-publica': '', 'ocupados-epa-educacion': '', 'ocupados-epa-sanidad-servicios-sociales': '', 'ocupados-epa-actividades-artisticas': '', 'ocupados-epa-otros-servicios': '', 'ocupados-epa-hogares': '', 'ocupados-ocupacion-directores': '', 'ocupados-ocupacion-profesionales-cientificos': '', 'ocupados-ocupacion-tecnicos-apoyo': '', 'ocupados-ocupacion-empleados-oficina': '', 'ocupados-ocupacion-servicios-vendedores': '', 'ocupados-ocupacion-agricolas-cualificados': '', 'ocupados-ocupacion-artesanos-cualificados': '', 'ocupados-ocupacion-operadores-maquinaria': '', 'ocupados-ocupacion-elementales': '', 'ocupados-ocupacion-militares': '', 'ocupados-ocupacion-profesionales-salud': '', 'ocupados-ocupacion-profesores': '', 'ocupados-ocupacion-profesionales-tic': '', 'ocupados-ocupacion-tecnicos-tic': '', 'ocupados-ocupacion-cuidados-personas': '', 'ocupados-ocupacion-conductores': '', 'ocupados-ocupacion-empleados-domesticos': '', 'ocupados-cuenta-propia': '', 'ocupados-empleadores': '', 'ocupados-autonomos-sin-asalariados': '', 'ocupados-cooperativistas': '', 'ocupados-ayuda-familiar': '', 'ocupados-asalariados': '', 'ocupados-asalariados-privado': '', 'renta-disponible-hogares-variacion': '', 'ahorro-bruto-hogares-variacion': '', 'renta-nacional-variacion': '', 'renta-disponible-nacional-variacion': '', 'ahorro-nacional-variacion': '', 'valor-anadido-empresas-variacion': '', 'excedente-empresas-variacion': '', 'capacidad-financiacion-espana': '', 'deficit-trimestral-pib': '', 'pib-demanda-nacional': '', 'pib-consumo-final': '', 'pib-consumo-hogares-duraderos': '', 'pib-consumo-hogares-semiduraderos': '', 'pib-consumo-hogares-no-duraderos': '', 'pib-consumo-hogares-servicios': '', 'pib-consumo-isflsh': '', 'pib-consumo-publico-individual': '', 'pib-consumo-publico-colectivo': '', 'pib-consumo-individual-efectivo': '', 'pib-formacion-capital': '', 'pib-inversion-construccion': '', 'pib-inversion-vivienda': '', 'pib-inversion-otras-construcciones': '', 'pib-inversion-maquinaria': '', 'pib-inversion-material-transporte': '', 'pib-inversion-otra-maquinaria': '', 'pib-inversion-recursos-biologicos': '', 'pib-inversion-propiedad-intelectual': '', 'pib-exportaciones-bienes': '', 'pib-exportaciones-servicios': '', 'pib-gasto-no-residentes': '', 'pib-importaciones-bienes': '', 'pib-importaciones-servicios': '', 'pib-gasto-residentes-fuera': '', 'remuneracion-contabilidad-nacional': '', 'sueldos-contabilidad-nacional': '', 'cotizaciones-contabilidad-nacional': '', 'excedente-contabilidad-nacional': '', 'impuestos-contabilidad-nacional': '', 'remuneracion-contabilidad-agricultura': '', 'remuneracion-contabilidad-industria': '', 'remuneracion-contabilidad-industria-manufacturera': '', 'remuneracion-contabilidad-construccion': '', 'remuneracion-contabilidad-servicios': '', 'remuneracion-contabilidad-comercio-transporte-hosteleria': '', 'remuneracion-contabilidad-informacion-comunicaciones': '', 'remuneracion-contabilidad-financieras': '', 'remuneracion-contabilidad-inmobiliarias': '', 'remuneracion-contabilidad-profesionales': '', 'remuneracion-contabilidad-administracion-publica': '', 'remuneracion-contabilidad-actividades-artisticas': '', 'productividad-contabilidad-puesto': '', 'productividad-contabilidad-hora': '', 'remuneracion-contabilidad-por-asalariado': '', 'coste-laboral-unitario': '', 'ipc-subgrupo-alimentos': 'ccaa', 'ipc-subgrupo-bebidas-no-alcoholicas': 'ccaa', 'ipc-subgrupo-bebidas-alcoholicas': 'ccaa', 'ipc-subgrupo-tabaco': 'ccaa', 'ipc-subgrupo-vestido': 'ccaa', 'ipc-subgrupo-calzado': 'ccaa', 'ipc-subgrupo-alquiler-vivienda': 'ccaa', 'ipc-subgrupo-mantenimiento-vivienda': 'ccaa', 'ipc-subgrupo-agua-servicios-vivienda': 'ccaa', 'ipc-subgrupo-electricidad-gas': 'ccaa', 'ipc-subgrupo-muebles': 'ccaa', 'ipc-subgrupo-textiles-hogar': 'ccaa', 'ipc-subgrupo-electrodomesticos': 'ccaa', 'ipc-subgrupo-menaje': 'ccaa', 'ipc-subgrupo-herramientas': 'ccaa', 'ipc-subgrupo-mantenimiento-hogar': 'ccaa', 'ipc-subgrupo-medicamentos': 'ccaa', 'ipc-subgrupo-consultas-medicas': 'ccaa', 'ipc-subgrupo-hospitales': 'ccaa', 'ipc-subgrupo-compra-vehiculos': 'ccaa', 'ipc-subgrupo-uso-vehiculos': 'ccaa', 'ipc-subgrupo-transporte-pasajeros': 'ccaa', 'ipc-subgrupo-equipos-comunicacion': 'ccaa', 'ipc-subgrupo-servicios-comunicacion': 'ccaa', 'ipc-subgrupo-articulos-ocio': 'ccaa', 'ipc-subgrupo-jardineria-mascotas': 'ccaa', 'ipc-subgrupo-servicios-ocio': 'ccaa', 'ipc-subgrupo-servicios-culturales': 'ccaa', 'ipc-subgrupo-prensa-libros': 'ccaa', 'ipc-subgrupo-paquetes-turisticos': 'ccaa', 'ipc-subgrupo-educacion-infantil-primaria': 'ccaa', 'ipc-subgrupo-educacion-secundaria': 'ccaa', 'ipc-subgrupo-educacion-superior': 'ccaa', 'ipc-subgrupo-educacion-no-reglada': 'ccaa', 'ipc-subgrupo-restaurantes': 'ccaa', 'ipc-subgrupo-alojamiento': 'ccaa', 'ipc-subgrupo-seguros': 'ccaa', 'ipc-subgrupo-servicios-financieros': 'ccaa', 'ipc-subgrupo-cuidado-personal': 'ccaa', 'ipc-subgrupo-efectos-personales': 'ccaa', 'ipc-subgrupo-proteccion-social': 'ccaa', 'ipc-subgrupo-otros-servicios': 'ccaa', 'precios-servicios-transporte': '', 'precios-servicios-transporte-terrestre': '', 'precios-servicios-transporte-maritimo': '', 'precios-servicios-transporte-maritimo-pasajeros': '', 'precios-servicios-transporte-maritimo-mercancias': '', 'precios-servicios-transporte-aereo': '', 'precios-servicios-almacenamiento': '', 'precios-servicios-deposito': '', 'precios-servicios-manipulacion-mercancias': '', 'precios-servicios-correos': '', 'precios-servicios-hosteleria': '', 'precios-servicios-alojamiento': '', 'precios-servicios-restauracion': '', 'precios-servicios-informacion-comunicaciones': '', 'precios-servicios-edicion': '', 'precios-servicios-cine-video-musica': '', 'precios-servicios-radio-television': '', 'precios-servicios-telecomunicaciones': '', 'precios-servicios-telecomunicaciones-empresas': '', 'precios-servicios-telecomunicaciones-hogares': '', 'precios-servicios-informatica': '', 'precios-servicios-servicios-informacion': '', 'precios-servicios-inmobiliarias': '', 'precios-servicios-profesionales': '', 'precios-servicios-juridicas-contabilidad': '', 'precios-servicios-consultoria': '', 'precios-servicios-arquitectura-ingenieria': '', 'precios-servicios-publicidad': '', 'precios-servicios-estudios-mercado': '', 'precios-servicios-administrativas': '', 'precios-servicios-alquiler': '', 'precios-servicios-empleo': '', 'precios-servicios-agencias-viajes': '', 'precios-servicios-seguridad': '', 'precios-servicios-limpieza': '', 'precios-servicios-oficina': '', 'precios-industriales-otras-extractivas': '', 'precios-industriales-alimentacion': '', 'precios-industriales-bebidas': '', 'precios-industriales-tabaco': '', 'precios-industriales-textil': '', 'precios-industriales-confeccion': '', 'precios-industriales-cuero-calzado': '', 'precios-industriales-madera': '', 'precios-industriales-papel': '', 'precios-industriales-artes-graficas': '', 'precios-industriales-refino': '', 'precios-industriales-quimica': '', 'precios-industriales-farmaceutica': '', 'precios-industriales-caucho-plasticos': '', 'precios-industriales-minerales-no-metalicos': '', 'precios-industriales-metalurgia': '', 'precios-industriales-productos-metalicos': '', 'precios-industriales-informatica-electronica': '', 'precios-industriales-material-electrico': '', 'precios-industriales-maquinaria': '', 'precios-industriales-vehiculos': '', 'precios-industriales-otro-transporte': '', 'precios-industriales-muebles': '', 'precios-industriales-otras-manufactureras': '', 'precios-industriales-reparacion-maquinaria': '', 'precios-industriales-electricidad-gas': '', 'precios-industriales-agua': '', 'cifra-negocios-industria-otras-extractivas': '', 'cifra-negocios-industria-alimentacion': '', 'cifra-negocios-industria-bebidas': '', 'cifra-negocios-industria-tabaco': '', 'cifra-negocios-industria-textil': '', 'cifra-negocios-industria-confeccion': '', 'cifra-negocios-industria-cuero-calzado': '', 'cifra-negocios-industria-madera': '', 'cifra-negocios-industria-papel': '', 'cifra-negocios-industria-artes-graficas': '', 'cifra-negocios-industria-refino': '', 'cifra-negocios-industria-quimica': '', 'cifra-negocios-industria-farmaceutica': '', 'cifra-negocios-industria-caucho-plasticos': '', 'cifra-negocios-industria-minerales-no-metalicos': '', 'cifra-negocios-industria-metalurgia': '', 'cifra-negocios-industria-productos-metalicos': '', 'cifra-negocios-industria-informatica-electronica': '', 'cifra-negocios-industria-material-electrico': '', 'cifra-negocios-industria-maquinaria': '', 'cifra-negocios-industria-vehiculos': '', 'cifra-negocios-industria-otro-transporte': '', 'cifra-negocios-industria-muebles': '', 'cifra-negocios-industria-otras-manufactureras': '', 'cifra-negocios-industria-reparacion-maquinaria': '', 'produccion-industrial-otras-extractivas': '', 'produccion-industrial-alimentacion': '', 'produccion-industrial-bebidas': '', 'produccion-industrial-textil': '', 'produccion-industrial-confeccion': '', 'produccion-industrial-cuero-calzado': '', 'produccion-industrial-madera': '', 'produccion-industrial-papel': '', 'produccion-industrial-artes-graficas': '', 'produccion-industrial-refino': '', 'produccion-industrial-quimica': '', 'produccion-industrial-farmaceutica': '', 'produccion-industrial-caucho-plasticos': '', 'produccion-industrial-minerales-no-metalicos': '', 'produccion-industrial-metalurgia': '', 'produccion-industrial-productos-metalicos': '', 'produccion-industrial-informatica-electronica': '', 'produccion-industrial-material-electrico': '', 'produccion-industrial-maquinaria': '', 'produccion-industrial-vehiculos': '', 'produccion-industrial-otro-transporte': '', 'produccion-industrial-muebles': '', 'produccion-industrial-otras-manufactureras': '', 'produccion-industrial-reparacion-maquinaria': '', 'produccion-industrial-agua': '', 'produccion-industrial-territorios': 'ccaa', 'coste-laboral-hora-industria': 'ccaa', 'coste-laboral-hora-construccion': 'ccaa', 'coste-laboral-hora-servicios': 'ccaa', 'coste-laboral-hora-industrias-extractivas': '', 'coste-laboral-hora-industria-manufacturera': '', 'coste-laboral-hora-energia': '', 'coste-laboral-hora-agua-residuos': '', 'coste-laboral-hora-comercio': '', 'coste-laboral-hora-transporte': '', 'coste-laboral-hora-hosteleria': '', 'coste-laboral-hora-informacion-comunicaciones': '', 'coste-laboral-hora-financieras': '', 'coste-laboral-hora-inmobiliarias': '', 'coste-laboral-hora-profesionales': '', 'coste-laboral-hora-administrativas': '', 'coste-laboral-hora-administracion-publica': '', 'coste-laboral-hora-educacion': '', 'coste-laboral-hora-sanidad-servicios-sociales': '', 'coste-laboral-hora-actividades-artisticas': '', 'coste-laboral-hora-otros-servicios': '', 'horas-efectivas-mes-industria': 'ccaa', 'horas-efectivas-mes-construccion': 'ccaa', 'horas-efectivas-mes-servicios': 'ccaa', 'horas-efectivas-mes-industrias-extractivas': '', 'horas-efectivas-mes-industria-manufacturera': '', 'horas-efectivas-mes-energia': '', 'horas-efectivas-mes-agua-residuos': '', 'horas-efectivas-mes-comercio': '', 'horas-efectivas-mes-transporte': '', 'horas-efectivas-mes-hosteleria': '', 'horas-efectivas-mes-informacion-comunicaciones': '', 'horas-efectivas-mes-financieras': '', 'horas-efectivas-mes-inmobiliarias': '', 'horas-efectivas-mes-profesionales': '', 'horas-efectivas-mes-administrativas': '', 'horas-efectivas-mes-administracion-publica': '', 'horas-efectivas-mes-educacion': '', 'horas-efectivas-mes-sanidad-servicios-sociales': '', 'horas-efectivas-mes-actividades-artisticas': '', 'horas-efectivas-mes-otros-servicios': '', 'coste-laboral-trabajador-industria': 'ccaa', 'coste-laboral-trabajador-construccion': 'ccaa', 'coste-laboral-trabajador-servicios': 'ccaa', 'coste-laboral-trabajador-industrias-extractivas': '', 'coste-laboral-trabajador-industria-manufacturera': '', 'coste-laboral-trabajador-energia': '', 'coste-laboral-trabajador-agua-residuos': '', 'coste-laboral-trabajador-comercio': '', 'coste-laboral-trabajador-transporte': '', 'coste-laboral-trabajador-hosteleria': '', 'coste-laboral-trabajador-informacion-comunicaciones': '', 'coste-laboral-trabajador-financieras': '', 'coste-laboral-trabajador-inmobiliarias': '', 'coste-laboral-trabajador-profesionales': '', 'coste-laboral-trabajador-administrativas': '', 'coste-laboral-trabajador-administracion-publica': '', 'coste-laboral-trabajador-educacion': '', 'coste-laboral-trabajador-sanidad-servicios-sociales': '', 'coste-laboral-trabajador-actividades-artisticas': '', 'coste-laboral-trabajador-otros-servicios': '', 'vacantes-industria': '', 'vacantes-construccion': '', 'vacantes-servicios': '', 'vacantes-industria-manufacturera': '', 'vacantes-agua-residuos': '', 'vacantes-comercio': '', 'vacantes-transporte': '', 'vacantes-hosteleria': '', 'vacantes-informacion-comunicaciones': '', 'vacantes-financieras': '', 'vacantes-profesionales': '', 'vacantes-administrativas': '', 'vacantes-administracion-publica': '', 'vacantes-educacion': '', 'vacantes-sanidad-servicios-sociales': '', 'vacantes-actividades-artisticas': '', 'vacantes-otros-servicios': '', 'coste-laboral-hora-euros': 'ccaa', 'coste-salarial-jornada-completa': '', 'coste-salarial-jornada-parcial': '', 'cotizaciones-empresa-trabajador': '', 'coste-despido-trabajador': '', 'indemnizacion-trabajador-despedido': '', 'coste-hora-extra': '', 'pago-empresa-dia-baja': '', 'cifra-negocios-industria-consumo': '', 'cifra-negocios-industria-consumo-duradero': '', 'cifra-negocios-industria-consumo-no-duradero': '', 'cifra-negocios-industria-equipo': '', 'cifra-negocios-industria-intermedios': '', 'cifra-negocios-industria-energia': '', 'cifra-negocios-industria-manufacturera': '', 'cifra-negocios-industria-extractivas': '', 'ventas-servicios-comercio': '', 'ventas-servicios-vehiculos': '', 'ventas-servicios-comercio-mayor': '', 'ventas-servicios-transporte': '', 'ventas-servicios-transporte-terrestre': '', 'ventas-servicios-transporte-aereo': '', 'ventas-servicios-hosteleria': '', 'ventas-servicios-alojamiento': '', 'ventas-servicios-restauracion': '', 'ventas-servicios-informacion-comunicaciones': '', 'ventas-servicios-telecomunicaciones': '', 'ventas-servicios-informatica': '', 'ventas-servicios-profesionales': '', 'ventas-servicios-administrativas': '', 'produccion-industrial-consumo': '', 'produccion-industrial-consumo-duradero': '', 'produccion-industrial-consumo-no-duradero': '', 'produccion-industrial-equipo': '', 'produccion-industrial-intermedios': '', 'produccion-industrial-energia': '', 'produccion-industrial-manufacturera': '', 'produccion-industrial-extractivas': '', 'produccion-industrial-electricidad-gas': '', 'produccion-industrial-agua-residuos': '', 'precios-industriales-consumo': 'ccaa', 'precios-industriales-consumo-duradero': 'ccaa', 'precios-industriales-consumo-no-duradero': 'ccaa', 'precios-industriales-equipo': 'ccaa', 'precios-industriales-intermedios': 'ccaa', 'precios-industriales-energia': 'ccaa', 'precios-industriales-sin-energia': 'ccaa', 'ventas-comercio-alimentacion': '', 'ventas-comercio-no-alimentacion': '', 'ventas-comercio-equipo-personal': '', 'ventas-comercio-equipo-hogar': '', 'ventas-comercio-salud': '', 'ventas-comercio-estaciones-servicio': '', 'ventas-comercio-internet': '', 'ventas-comercio-grandes-superficies': '', 'ventas-comercio-grandes-cadenas': '', 'ventas-comercio-pequenas-cadenas': '', 'ventas-comercio-unilocalizadas': '', 'empleo-comercio-minorista': '', 'horas-contabilidad-nacional': '', 'horas-contabilidad-agricultura': '', 'horas-contabilidad-industria': '', 'horas-contabilidad-industria-manufacturera': '', 'horas-contabilidad-construccion': '', 'horas-contabilidad-servicios': '', 'horas-contabilidad-comercio-transporte-hosteleria': '', 'horas-contabilidad-informacion-comunicaciones': '', 'horas-contabilidad-financieras': '', 'horas-contabilidad-inmobiliarias': '', 'horas-contabilidad-profesionales': '', 'horas-contabilidad-administracion-publica': '', 'horas-contabilidad-actividades-artisticas': '', 'asalariados-contabilidad-nacional': '', 'asalariados-contabilidad-agricultura': '', 'asalariados-contabilidad-industria': '', 'asalariados-contabilidad-industria-manufacturera': '', 'asalariados-contabilidad-construccion': '', 'asalariados-contabilidad-servicios': '', 'asalariados-contabilidad-comercio-transporte-hosteleria': '', 'asalariados-contabilidad-informacion-comunicaciones': '', 'asalariados-contabilidad-financieras': '', 'asalariados-contabilidad-inmobiliarias': '', 'asalariados-contabilidad-profesionales': '', 'asalariados-contabilidad-administracion-publica': '', 'asalariados-contabilidad-actividades-artisticas': '', 'empleo-contabilidad-tiempo-completo': '', 'inversion-total-euros': '', 'inversion-vivienda': '', 'inversion-otras-construcciones': '', 'inversion-material-transporte': '', 'inversion-equipos-tic': '', 'inversion-otra-maquinaria': '', 'inversion-propiedad-intelectual': '', 'inversion-investigacion-desarrollo': '', 'inversion-software': '', 'stock-capital-neto': '', 'stock-capital-viviendas': '', 'consumo-capital-fijo': '', 'precio-material-cemento': '', 'precio-material-acero': '', 'precio-material-energia': '', 'precio-material-ligantes': '', 'precio-material-aridos-rocas': '', 'precio-material-ceramica': '', 'precio-material-madera': '', 'precio-material-aluminio': '', 'precio-material-cobre': '', 'precio-material-vidrio': '', 'precio-material-plasticos': '', 'precio-material-quimicos': '', 'precio-material-materiales-electronicos': '', 'precio-material-focos-luminarias': '', 'precio-material-explosivos': '', 'gasto-tarjeta-visitantes-extranjeros': 'ccaa', 'turistas-otra-provincia': 'ccaa', 'noches-turismo-otra-provincia': '', 'noches-por-viaje-otra-provincia': '', 'turistas-al-extranjero': '', 'noches-turismo-extranjero': '', 'noches-por-viaje-extranjero': '', 'pib-territorios': 'ccaa', 'pib-crecimiento-territorios': 'ccaa', 'renta-disponible-hogares-habitante': 'ccaa', 'inversion-territorios': 'ccaa', 'remuneracion-asalariados-territorios': 'ccaa', 'ocupados-contabilidad-regional': 'ccaa', 'horas-trabajadas-territorios': 'ccaa', 'peso-pib-agricultura': 'ccaa', 'peso-pib-industria': 'ccaa', 'peso-pib-industria-manufacturera': 'ccaa', 'peso-pib-construccion': 'ccaa', 'peso-pib-comercio-transporte-hosteleria': 'ccaa', 'peso-pib-informacion-comunicaciones': 'ccaa', 'peso-pib-financieras': 'ccaa', 'peso-pib-inmobiliarias': 'ccaa', 'peso-pib-profesionales': 'ccaa', 'peso-pib-administracion-publica': 'ccaa', 'peso-pib-actividades-artisticas': 'ccaa', 'vab-agricultura': 'ue', 'vab-industria': 'ue', 'vab-industria-manufacturera': 'ue', 'vab-construccion': 'ue', 'vab-servicios': '', 'vab-comercio-transporte-hosteleria': 'ue', 'vab-informacion-comunicaciones': 'ue', 'vab-financieras': 'ue', 'vab-inmobiliarias': 'ue', 'vab-profesionales': 'ue', 'vab-administracion-publica': 'ue', 'vab-actividades-artisticas': 'ue', 'empleo-contabilidad-nacional': 'ue', 'empleo-contabilidad-agricultura': 'ue', 'empleo-contabilidad-industria': 'ue', 'empleo-contabilidad-industria-manufacturera': 'ue', 'empleo-contabilidad-construccion': 'ue', 'empleo-contabilidad-servicios': '', 'empleo-contabilidad-comercio-transporte-hosteleria': 'ue', 'empleo-contabilidad-informacion-comunicaciones': 'ue', 'empleo-contabilidad-financieras': 'ue', 'empleo-contabilidad-inmobiliarias': 'ue', 'empleo-contabilidad-profesionales': 'ue', 'empleo-contabilidad-administracion-publica': 'ue', 'empleo-contabilidad-actividades-artisticas': 'ue', 'afiliados-extranjeros-industria': 'ccaa', 'afiliados-extranjeros-construccion': 'ccaa', 'afiliados-extranjeros-comercio': 'ccaa', 'afiliados-extranjeros-transporte': 'ccaa', 'afiliados-extranjeros-hosteleria': 'ccaa', 'afiliados-extranjeros-informacion-comunicaciones': 'ccaa', 'afiliados-extranjeros-profesionales': 'ccaa', 'afiliados-extranjeros-administrativas': 'ccaa', 'afiliados-extranjeros-educacion': 'ccaa', 'afiliados-extranjeros-sanidad-servicios-sociales': 'ccaa', 'afiliados-extranjeros-actividades-artisticas': 'ccaa', 'afiliados-extranjeros-otros-servicios': 'ccaa', 'afiliados-temporales-pct-agricultura': '', 'afiliados-temporales-pct-industria': '', 'afiliados-temporales-pct-construccion': '', 'afiliados-temporales-pct-comercio': '', 'afiliados-temporales-pct-transporte': '', 'afiliados-temporales-pct-hosteleria': '', 'afiliados-temporales-pct-informacion-comunicaciones': '', 'afiliados-temporales-pct-financieras': '', 'afiliados-temporales-pct-inmobiliarias': '', 'afiliados-temporales-pct-profesionales': '', 'afiliados-temporales-pct-administrativas': '', 'afiliados-temporales-pct-administracion-publica': '', 'afiliados-temporales-pct-educacion': '', 'afiliados-temporales-pct-sanidad-servicios-sociales': '', 'afiliados-temporales-pct-actividades-artisticas': '', 'afiliados-temporales-pct-otros-servicios': '', 'cuidadores-no-profesionales': 'ccaa', 'cuidadoras-no-profesionales-mujeres-pct': '', 'afiliados-erte': 'ccaa', 'dias-cotizados-it-pct': '', 'dias-cotizados-erte-pct': '', 'dias-cotizados-otras-prestaciones-pct': '', 'dias-cotizados-temporales-pct': '', 'dias-cotizados-fijos-discontinuos-pct': '', 'dias-cotizados-tiempo-parcial-pct': '', 'afiliados-erte-etop': '', 'afiliados-erte-fuerza-mayor': '', 'afiliados-erte-mecanismo-red': '', 'afiliados-erte-reduccion-jornada': '', 'base-cotizacion-media': 'ccaa',
      'base-cotizacion-media-mujeres': '', 'base-cotizacion-media-hombres': '',
      'paro-registrado-mujeres': 'prov', 'paro-registrado-hombres': 'prov', 'paro-registrado-menores-25': 'prov', 'paro-registrado-servicios': 'prov',
      'paro-registrado-industria': 'prov', 'paro-registrado-construccion': 'prov', 'paro-registrado-agricultura': 'prov', 'paro-registrado-sin-empleo-anterior': 'prov',
      'paro-registrado-extranjeros': '', 'demandantes-empleo-extranjeros': 'prov',
      'paro-registrado-mas-dos-anos': '', 'paro-registrado-estudios-primarios': 'prov', 'paro-registrado-estudios-secundarios': 'prov',
      'paro-registrado-estudios-superiores': 'prov', 'paro-registrado-universitarios': 'prov', 'paro-registrado-fp': 'prov',
      'paro-registrado-25-44': 'prov', 'paro-registrado-mayores-45': 'prov', 'paro-registrado-larga-duracion': 'prov', 'paro-registrado-larga-duracion-pct': 'prov',
      'demandantes-empleo': 'prov', 'demandantes-empleo-no-ocupados': 'prov', 'demandantes-empleo-ocupados': '', 'demandantes-disponibilidad-limitada': '',
      'demandantes-otros-no-ocupados': '', 'contratos-fijos-discontinuos': '', 'contratos-jornada-completa': '', 'contratos-jornada-parcial': '',
      'contratos-conversiones-indefinido': '', 'contratos-circunstancias-produccion': '', 'contratos-sustitucion': '', 'contratos-formativos': '',
      'altas-demandas-empleo': '', 'bajas-demandas-empleo': '', 'puestos-trabajo-ofrecidos': '', 'colocaciones': '',
      'aod-rnb-pct': '', 'aod-euros': '', 'fondo-reserva-seguridad-social': '', 'fondo-reserva-dotaciones-mei': '', 'servicios-sociales-cobertura-poblacion': '', 'servicios-sociales-gasto': '', 'servicios-sociales-gasto-prestaciones-pct': '', 'servicios-sociales-personal': '', 'servicios-sociales-centros': '',
      'ocupados-alta-tecnologia': '', 'ocupados-alta-tecnologia-pct': '', 'empresas-alta-tecnologia': '', 'cifra-negocios-alta-tecnologia': '',
      'exportaciones-alta-tecnologia': '', 'tasa-cobertura-alta-tecnologia': '', 'gasto-id-biotecnologia': '', 'personal-id-biotecnologia': '', 'investigadores-biotecnologia': '',
      'ocupados-sector-tic': '', 'empresas-sector-tic': '', 'cifra-negocios-sector-tic': '', 'valor-anadido-sector-tic': '',
      'empresas-especialistas-tic-pct': 'ccaa', 'empresas-web-pct': 'ccaa', 'microempresas-internet-pct': 'ccaa', 'microempresas-especialistas-tic-pct': 'ccaa', 'microempresas-web-pct': 'ccaa', 'microempresas-medios-sociales-pct': 'ccaa', 'microempresas-cloud-pct': 'ccaa', 'microempresas-conexion-fija-pct': 'ccaa', 'microempresas-banda-ancha-movil-pct': 'ccaa', 'microempresas-ia-pct': 'ccaa', 'empresas-medios-sociales-pct': 'ccaa', 'empresas-teletrabajo-pct': 'ccaa',
      'empresas-cloud-pct': 'ccaa', 'empresas-ia-pct': 'ccaa',
      'empresas-analitica-datos-pct': 'ccaa', 'empresas-erp-pct': 'ccaa', 'empresas-crm-pct': 'ccaa', 'empresas-software-libre-pct': 'ccaa',
      'empresas-fibra-1gb-pct': 'ccaa', 'personal-dispositivo-movil-pct': 'ccaa', 'dias-teletrabajo-semana': 'ccaa',
      'empresas-mujeres-especialistas-tic-pct': 'ccaa', 'gasto-ia-empresas': 'ccaa',
      'ventas-comercio-electronico-empresas': '', 'ventas-comercio-electronico-pct': '', 'empresas-compran-internet-pct': '', 'gasto-seguridad-tic-empresas': '',
      'empresas-activas-demografia': 'ccaa', 'nacimientos-empresas': 'ccaa', 'muertes-empresas': 'ccaa',
      'supervivencia-empresas-1-ano': '', 'supervivencia-empresas-3-anos': '', 'supervivencia-empresas-5-anos': '',
      'gasto-id-sector-tic': '', 'personal-id-sector-tic': '', 'investigadores-sector-tic': '', 'empresas-id-sector-tic': '',
      'coste-salarial-hora-sector-tic': '', 'coste-salarial-mes-sector-tic': '', 'produccion-bienes-tic': '', 'exportaciones-bienes-tic': '', 'importaciones-bienes-tic': '', 'saldo-comercial-bienes-tic': '',
      'base-cotizacion-media-hogar': '', 'base-cotizacion-media-autonomos': 'ccaa',
      'afiliados-industrias-extractivas': 'ccaa', 'afiliados-industria-manufacturera': 'ccaa', 'afiliados-energia': 'ccaa', 'afiliados-agua-residuos': 'ccaa', 'afiliados-comercio': 'ccaa', 'afiliados-transporte': 'ccaa', 'afiliados-hosteleria': 'ccaa', 'afiliados-informacion-comunicaciones': 'ccaa', 'afiliados-financieras': 'ccaa', 'afiliados-inmobiliarias': 'ccaa', 'afiliados-profesionales': 'ccaa', 'afiliados-administrativas': 'ccaa', 'afiliados-administracion-publica': 'ccaa', 'afiliados-educacion': 'ccaa', 'afiliados-sanidad-servicios-sociales': 'ccaa', 'afiliados-actividades-artisticas': 'ccaa', 'afiliados-otros-servicios': 'ccaa', 'base-cotizacion-media-indefinidos-completo': '', 'base-cotizacion-media-indefinidos-parcial': '', 'base-cotizacion-media-temporales-completo': '', 'base-cotizacion-media-temporales-parcial': '', 'base-cotizacion-media-ingenieros-licenciados': '', 'base-cotizacion-media-ingenieros-tecnicos': '', 'base-cotizacion-media-jefes-administrativos-taller': '', 'base-cotizacion-media-administrativos-auxiliares': '', 'base-cotizacion-media-oficiales-peones': '', 'base-cotizacion-media-agricultura': '', 'base-cotizacion-media-industrias-extractivas': '', 'base-cotizacion-media-industria-manufacturera': '', 'base-cotizacion-media-energia': '', 'base-cotizacion-media-agua-residuos': '', 'base-cotizacion-media-construccion': '', 'base-cotizacion-media-comercio': '', 'base-cotizacion-media-transporte': '', 'base-cotizacion-media-hosteleria': '', 'base-cotizacion-media-financieras': '', 'base-cotizacion-media-inmobiliarias': '', 'base-cotizacion-media-profesionales': '', 'base-cotizacion-media-administrativas': '', 'base-cotizacion-media-administracion-publica': '', 'base-cotizacion-media-educacion': '', 'base-cotizacion-media-sanidad-servicios-sociales': '', 'base-cotizacion-media-actividades-artisticas': '', 'base-cotizacion-media-extranjeros': '', 'base-cotizacion-media-autonomos-extranjeros': '', 'pobreza-exclusion-discapacidad': 'ue', 'gasto-discapacidad-pib': 'ue',
      'cortas-madera': 'ue', 'perdidas-clima-habitante': 'ue', 'perdidas-clima': 'ue',
      'viviendas-protegidas-iniciadas': 'prov', 'viviendas-protegidas-terminadas': 'prov', 'viviendas-protegidas-terminadas-alquiler': 'prov',
      'viviendas-protegidas-terminadas-promotor-publico': 'prov', 'rehabilitacion-protegida-viviendas': 'prov', 'viviendas-libres-iniciadas': 'prov',
      'viviendas-libres-terminadas': 'prov', 'parque-viviendas': 'prov', 'viviendas-principales': 'prov',
      'precio-suelo-urbano': 'prov', 'transacciones-suelo': 'prov', 'valor-transacciones-suelo': 'prov',
      'superficie-transacciones-suelo': 'prov', 'precio-vivienda-protegida-m2': 'prov',
      'viajeros-transporte-total': '', 'viajeros-autobus-interurbano': '', 'viajeros-tren-media-distancia': '',
      'viajeros-tren-larga-distancia': '', 'viajeros-avion-interior': '', 'viajeros-barco-cabotaje': '',
      'viajeros-transporte-especial-discrecional': '', 'trafico-autopistas-peaje': '', 'trafico-autopistas-peaje-pesados': '',
      'adjudicaciones-obras-transportes': '',
    };
    for (const [indicador, desglose] of Object.entries(NUEVOS)) {
      const { o: hallados } = await llamar('buscar_indicadores', { consulta: indicador });
      assert.ok(hallados.indicadores.some(i => i.id === indicador), indicador);
      const serie = await leer('data/series/' + indicador + '.json'), ultimo = serie.points.at(-1);
      const { o: dato } = await llamar('consultar_indicador', { indicador });
      assert.equal(dato.ultimo_dato.periodo, ultimo.t, indicador);
      assert.equal(dato.ultimo_dato.valor, ultimo.v, indicador);
      assert.ok(dato.fuente && dato.como_citar && dato.enlace.endsWith('/indicador/' + indicador + '/'), indicador + ': sin fuente, cita o enlace');
      if (desglose === 'ue') assert.ok(Number.isFinite(dato.media_ue?.valor), indicador + ': sin media de la UE');
      if (desglose === 'ccaa' || desglose === 'prov') {
        const nivel = desglose === 'ccaa' ? 'comunidades' : 'provincias';
        const { o: mapa } = await llamar('comparar_territorios', { indicador, nivel });
        const regiones = (await leer('data/series/' + indicador + '.' + desglose + '.json')).regions;
        assert.ok(mapa.clasificacion.length >= 15, indicador + ': pocas ' + nivel);
        const una = mapa.clasificacion.find(x => !x.es_espana), origen = regiones.find(r => r.name === una.nombre || r.code === una.codigo);
        if (origen) assert.equal(una.valor, origen.points.find(p => p.t === mapa.periodo)?.v, indicador + ': ' + una.nombre);
      }
    }
  });
  await caso('Juego, seguros, telecomunicaciones, alimentación, cultura y deporte conservan sus fuentes y cifras', async () => {
    for (const [org, periodo, claves] of [
      ['dgoj', '2026-09', ['importe', 'margen', 'activas', 'nuevas', 'depositos', 'retiradas', 'marketing']],
      ['oaut', '2025', ['recibidas', 'resueltas']],
      ['enesa', '2025', ['polizas', 'superficie', 'capital', 'indemnizaciones']],
      ['aesan', '2025', ['expedientes', 'alertas', 'rechazos']],
      ['bibliotecas', '2024', ['censo', 'visitas', 'prestamos']],
      ['cine', '2025', ['estrenos', 'recaudacion', 'media']],
      ['licencias', '2025', ['mujeres']],
    ]) {
      for (const clave of claves) {
        const indicador = org + '-' + clave;
        const { o } = await llamar('buscar_indicadores', { consulta: indicador });
        assert.ok(o.indicadores.some(i => i.id === indicador), indicador);
        const { o: dato } = await llamar('consultar_indicador', { indicador, desde: periodo, hasta: periodo });
        const p = (await leer('data/series/' + indicador + '.json')).points.find(p => p.t === periodo);
        assert.equal(dato.dato_del_intervalo.valor, p.v, indicador);
        if (org === 'dgoj') assert.equal(dato.indicador.cadencia_publicacion, 'trimestral');
        if (org === 'bibliotecas') assert.equal(dato.indicador.cadencia_publicacion, 'bienal');
        assert.equal(dato.dato_del_intervalo.fuente.url, p.origen.url, indicador);
        assert.match(dato.licencia, /https:/);
        assert.doesNotMatch(dato.licencia, /CC BY/);
      }
    }
  });
  await caso('Las cinco fuentes nuevas conservan la observación, procedencia y condiciones de uso en el MCP', async () => {
    for (const [org, periodo, claves] of [
      ['fogasa', '2026-11', ['expedientes', 'trabajadores', 'salarios', 'indemnizaciones', 'importe']],
      ['oepm', '2026-11', ['patentes', 'modelos-utilidad', 'marcas', 'nombres-comerciales']],
      ['ccs', '2025', ['inundaciones-expedientes', 'inundaciones-indemnizaciones']],
      ['aepd', '2025-12', ['notificaciones']],
      ['aemps', '2026-S1', ['suministro', 'impacto-mayor']],
    ]) {
      const { o } = await llamar('buscar_indicadores', { consulta: org.toUpperCase() });
      for (const clave of claves) {
        const indicador = org + '-' + clave;
        assert.ok(o.indicadores.some(i => i.id === indicador), indicador);
        const { o: dato } = await llamar('consultar_indicador', { indicador, desde: periodo, hasta: periodo });
        const p = (await leer('data/series/' + indicador + '.json')).points.find(p => p.t === periodo);
        assert.equal(dato.dato_del_intervalo.valor, p.v, indicador);
        assert.equal(dato.dato_del_intervalo.fuente.url, p.origen.url, indicador);
        assert.doesNotMatch(dato.licencia, /CC BY/);
        assert.match(dato.licencia, /https:/);
      }
    }
  });
  await caso('INCIBE se encuentra por organismo y cita el balance del año consultado', async () => {
    const { o } = await llamar('buscar_indicadores', { consulta: 'INCIBE' });
    const ids = new Set(o.indicadores.map(i => i.id));
    for (const k of ['incidentes', 'fraude', 'phishing', 'ransomware', 'sistemas-vulnerables', 'consultas-017']) {
      const indicador = 'incibe-' + k;
      assert.ok(ids.has(indicador), indicador);
      const { o: dato } = await llamar('consultar_indicador', { indicador, desde: '2024', hasta: '2024' });
      const p = (await leer('data/series/' + indicador + '.json')).points.find(p => p.t === '2024');
      assert.equal(dato.dato_del_intervalo.valor, p.v);
      assert.equal(dato.dato_del_intervalo.fuente.url, p.origen.url);
      assert.match(dato.como_citar, /INCIBE/);
      assert.match(dato.licencia, /incibe.es\/incibe\/aviso-legal/);
      assert.doesNotMatch(dato.licencia, /CC BY/);
    }
  });
  await caso('OCDE conserva ruptura y provisionalidad como marcas independientes', async () => {
    const cabecera = 'TRANSPORT_MODE,PRICE_BASE,TIME_PERIOD,OBS_VALUE,UNIT_MULT,OBS_STATUS,OBS_STATUS2';
    for (const [primaria, secundaria] of [['B', 'P'], ['P', 'B'], ['B', ''], ['A', '']]) {
      const dato = leerInversionOCDE(cabecera + '\n' + ['ROAD', 'V', '2006', '8411', '6', primaria, secundaria].join(',')).get('ROAD.V')[0];
      assert.equal(dato.v, 8411);
      assert.equal(dato.obs_status_ocde, [primaria, secundaria].includes('B') ? 'B' : undefined);
      assert.equal(dato.s, [primaria, secundaria].includes('P') ? 'provisional' : undefined);
    }
  });
  await caso('IGAE conserva el estado de cada cierre y atribuye el gasto por funciones a su edición', async () => {
    const consulta = async (id, t) => (await llamar('consultar_indicador', { indicador: id, desde: t, hasta: t })).o;
    const ejecucion = await consulta('inversion-transportes-ejecutada-real', '2025');
    assert.equal(ejecucion.dato_del_intervalo.estado, 'provisional');
    assert.match(ejecucion.como_citar, /IGAE.*IPC del INE/);
    const anterior = await consulta('inversion-transportes-presupuesto', '2003');
    assert.equal(anterior.dato_del_intervalo.estado, 'sin indicar');
    const almacen = await leer('data/series/gasto-sanidad-pib.json');
    for (const { t, origen } of almacen.points.filter(p => p.t === '2024' || p.t === '2025')) {
      const respuesta = await consulta('gasto-sanidad-pib', t);
      assert.equal(respuesta.dato_del_intervalo.fuente.organismo, origen.organismo);
      assert.match(respuesta.como_citar, new RegExp('Fuente: ' + origen.organismo));
    }
  });
  await caso('ruptura de la inversión ITF en datos, cita y balance; control de alta velocidad', async () => {
    const { o: dato } = await llamar('consultar_indicador', { indicador: 'inversion-ferrocarril-real', desde: '2006', hasta: '2006' });
    assert.equal(dato.dato_del_intervalo.obs_status_ocde, 'B');
    assert.match(dato.como_citar, /OCDE.*ruptura/);
    assert.deepEqual(dato.serie.obs_status_ocde_por_periodo, { 2006: 'B' });
    assert.equal(dato.periodo_de_extremos.desde, '2006');
    const { o: bal } = await llamar('balance_presidente', { presidente: 'Zapatero', area: 'Infraestructuras', max_filas: 100 });
    const cruces = bal.indicadores.filter(r => r.metodologia_ocde?.rupturas.includes('2006'));
    assert.equal(cruces.length, 8);
    assert.ok(cruces.every(r => r.cambio === 'Sin comparación' && r.valoracion === 'sin valorar' && !r.metodologia_eurostat));
    const { o: av } = await llamar('consultar_indicador', { indicador: 'inversion-ferrocarril-km-av' });
    assert.equal(av.ruptura_de_serie, undefined);
  });
  await caso('agua, gasto ESSPROS, afiliación universitaria y sobrecarga del hogar', async () => {
    const nacional = async (indicador, args={}) => (await llamar('consultar_indicador',{indicador,...args})).o;
    const agua = await nacional('consumo-agua-hogares');
    assert.equal(agua.indicador.frecuencia,'anual');
    assert.equal(agua.indicador.cadencia_publicacion,'bienal');
    assert.equal(agua.contexto_historico.tipo,'mínimo');
    assert.match(agua.contexto_historico.texto,/2022/);
    const hueco = await nacional('consumo-agua-hogares',{desde:'2023',hasta:'2023'});
    assert.equal(hueco.dato_del_intervalo,null);
    const pension = await nacional('gasto-pensiones-pib');
    assert.match(pension.indicador.descripcion,/ESSPROS/);
    if (pension.media_ue.periodo === '2024') {
      assert.equal(pension.media_ue.estado,'provisional');
      assert.equal(pension.media_ue.valor,12.57);
      assert.equal(pension.ultimo_dato.valor,13.19);
      assert.notEqual(pension.ultimo_dato.estado,'provisional');
    }
    const canarias = (await llamar('consultar_territorio',{lugar:'Canarias',tipo:'comunidad',indicador:'egresados-afiliados',desde:'2018',hasta:'2018'})).o;
    assert.equal(canarias.dato_del_intervalo.valor,76.8);
    assert.match(canarias.como_citar,/afiliados a la Seguridad Social/);
    assert.match(canarias.fuente.url,/px_afil_grado_tasaafil_rama_sexo_ca/);
    const grados = await nacional('egresados-afiliados');
    assert.equal(grados.indicador.edicion_cohorte.publicada,'2026-03-13');
    assert.match(grados.ultimo_dato.antiguedad,/marzo de 2024/);
    assert.match((await nacional('alquiler-sobrecarga')).como_citar,/cuyo hogar/);
  });
  await caso('referencia interanual por calendario y sin mezclar frecuencias', async () => {
    const puntos = (...ts) => ts.map((t, v) => ({ t, v }));
    assert.equal(yearAgo(puntos('2025-12-05', '2025-12-06', '2025-12-13', '2026-12-06')).t, '2025-12-06');
    assert.equal(yearAgo(puntos('2025-12-05', '2025-12-07', '2026-12-06')).t, '2025-12-05');
    assert.equal(yearAgo(puntos('2025-12-01', '2025-12-07', '2026-12-06')).t, '2025-12-07');
    assert.equal(yearAgo(puntos('2025-11-28', '2025-12-14', '2026-12-06')), null);
    assert.equal(yearAgo(puntos('2023-02-28', '2023-03-01', '2024-02-29')).t, '2023-02-28');
    for (const t of ['07', 'S2', 'Q1']) assert.equal(yearAgo(puntos(`2024-${t}`, `2025-${t}`)).t, `2024-${t}`);
    assert.equal(yearAgo(puntos('2025-10', '2025-12', '2026-11')), null);
    const precios = (await leer('data/series/precio-electricidad.json')).points;
    const omie = precios.filter((p) => p.t <= '2026-12-06');
    assert.equal(omie.at(-1).v, 2018359 / 9600);
    assert.equal(yearAgo(omie).v, 317497 / 9600);
    assert.match(computeDelta(omie, { unit: '€/MWh' }).text, /535,7/);
    const { o } = await llamar('consultar_indicador', { indicador: 'precio-electricidad', max_puntos: 1 });
    assert.equal(o.variacion_anual.texto, computeDelta(precios, { unit: '€/MWh' }).text.replace(/^[▲▼] /, ''));
  });

  await caso('OMIE compara el aniversario exacto y distingue el mercado peninsular', async () => {
    const id = 'precio-electricidad';
    const opts = { id, unit: '€/MWh' };
    const precios = (await leer('data/series/precio-electricidad.json')).points;
    for (const dia of ['04','07']) {
      const corte = precios.filter(p => p.t <= '2026-12-' + dia);
      assert.equal(yearAgo(corte, id).t, '2025-12-' + dia);
      if (dia === '04') assert.match(computeDelta(corte, opts).text, /269,3/);
    }
    const fechas = (...ts) => ts.map((t, i) => ({t, v:i + 1}));
    const hueco = fechas('2025-12-11','2026-12-04');
    assert.equal(computeDelta(hueco, opts), null);
    assert.equal(yearAgo(hueco, 'brent').t, '2025-12-11');
    assert.equal(yearAgo(fechas('2023-02-28','2024-02-29'), id), null);
    assert.equal(yearAgo(fechas('2024-02-28','2024-02-29','2025-02-28'), id).t, '2024-02-28');
    const { o, r } = await llamar('consultar_indicador', { indicador:id, max_puntos:1 });
    assert.match(o.indicador.ambito,/peninsular.*OMIE/);
    assert.match(o.como_citar,/peninsular.*OMIE/);
    assert.deepEqual(r._meta['comovaespana/grafica'].variacion,computeDelta(precios,{ ...opts, ...r._meta['comovaespana/grafica'].ind }));
  });

  await caso('OMIE suma los precios españoles en céntimos y exige el día completo', async () => {
    for (const [fecha, n] of [['2025-03-30', 23], ['2025-05-08', 24], ['2026-03-29', 92], ['2026-10-25', 100]]) {
      const datos = Array.from({ length: n }, (_, i) => `${fecha.replaceAll('-', ';')};${i + 1};999;${i ? '-0.01' : '0.12'};`);
      assert.equal(mediaDiariaOmie(fecha, datos.join('\n')).v, (12 - (n - 1)) / (100 * n));
      assert.throws(() => mediaDiariaOmie(fecha, datos.slice(1).join('\n')), /periodo/);
      assert.throws(() => mediaDiariaOmie(fecha, datos.slice(0, -1).join('\n')), /periodos/);
    }
  });

  await caso('el barómetro y las notas del presidente pertenecen al Gobierno pedido', async () => {
    const { o } = await llamar('balance_presidente', { presidente: 'Rajoy', desde_gobierno: '2016', area: 'Cuentas públicas' });
    const cis = o.lo_que_preocupaba_segun_el_cis;
    const historico = (await leer('data/encuestas/cis-historico.json')).barometers;
    for (const b of historico) {
      assert.ok(b.fieldwork_start <= b.date && b.date <= b.fieldwork_end, `Periodo de entrevistas del estudio ${b.study}`);
    }
    const estudios = historico
      .filter((b) => b.fieldwork_start >= '2016-10-31' && b.fieldwork_end <= '2018-06-02')
      .sort((a, b) => a.date.localeCompare(b.date));
    const conProblemas = estudios.filter((b) => b.problems?.length && !b.problems_incomplete);
    assert.equal(cis.primer_barometro.estudio, String(conProblemas[0].study));
    assert.equal(cis.ultimo_barometro.estudio, String(conProblemas.at(-1).study));
    assert.equal(cis.primer_barometro.estudio, '3159');
    assert.equal(cis.primer_barometro.entrevistas_desde, '2016-11-01');
    assert.equal(cis.primer_barometro.entrevistas_hasta, '2016-11-11');
    assert.equal(cis.ultimo_barometro.estudio, '3213');
    assert.deepEqual(cis.problemas.find((p) => p.problema === 'El paro'), { problema: 'El paro', al_empezar: '72,9 %', al_acabar: '63,6 %' });
    const conNota = estudios.filter((b) => b.president?.key === 'rajoy' && Number.isFinite(b.president.score));
    assert.equal(cis.nota_del_presidente.primera, conNota[0].date);
    assert.equal(cis.nota_del_presidente.valoraciones, conNota.length);
  });

  await caso('los barómetros que atraviesan la toma de posesión quedan fuera de ese balance', async () => {
    const primeroDe = async (desde_gobierno) => {
      const { o } = await llamar('balance_presidente', { presidente: 'Sánchez', desde_gobierno });
      return o.lo_que_preocupaba_segun_el_cis.primer_barometro;
    };
    // El 3217 abarca el 1–10 de junio de 2018. El 3271 abarca el 2–13 de enero de 2020.
    assert.equal((await primeroDe('2018')).estudio, '3219');
    assert.equal((await primeroDe('2020')).estudio, '3273');
  });

  await caso('medias, periodos y recorrido en los balances nacionales', async () => {
    const { o: deuda } = await llamar('comparar_presidentes', { indicador: 'deuda-pib' });
    const aznar = deuda.mandatos.find((r) => r.presidente.endsWith('Aznar'));
    assert.deepEqual(aznar.periodos_nacionales.al_acabar, { desde: '2003-Q2', hasta: '2004-Q1', observaciones: 4 });
    const { o: precios } = await llamar('comparar_presidentes', { indicador: 'ipc-general' });
    for (const mandato of precios.mandatos) {
      assert.match(mandato.recorrido, /Entre .+ y .+/);
      assert.ok(mandato.periodos_nacionales.media.observaciones > 0);
    }
    const { o: balance } = await llamar('balance_presidente', { presidente: 'Aznar', area: 'Cuentas públicas' });
    assert.deepEqual(balance.indicadores.find((r) => r.indicador === 'deuda-pib').periodos_nacionales, aznar.periodos_nacionales);
  });

  await caso('el dato de Madrid enlaza y cita la tabla municipal del INE', async () => {
    const { o } = await llamar('consultar_territorio', { lugar: '28079', tipo: 'municipio', indicador: 'esperanza-vida' });
    assert.equal(o.fuente.nombre, 'INE');
    assert.equal(new URL(o.fuente.url).searchParams.get('t'), '30687');
    assert.match(o.como_citar, /Fuente: INE,/);
    assert.doesNotMatch(o.como_citar, /Eurostat/);
  });

  await caso('la referencia de España no ocupa un puesto en una selección territorial', async () => {
    const args = { indicador: 'tasa-paro', nivel: 'comunidades' };
    const { o: completa } = await llamar('comparar_territorios', args);
    const regiones = completa.clasificacion.filter((f) => !f.referencia);
    assert.equal(completa.territorios_con_dato, regiones.length);
    const { o } = await llamar('comparar_territorios', { ...args, limite: regiones.length - 1 });
    assert.deepEqual(o.clasificacion, regiones.slice(0, -1));
    assert.equal(o.espana.referencia, true);
    assert.match(o.nota, new RegExp(`de ${regiones.length} territorios`));
  });

  await caso('las dos calculadoras transmiten el estado vigente del IPC', async () => {
    const serie = await leer('data/series/ipc-general.json');
    const t = serie.points.at(-1).t;
    const estado = serie.estado?.[t];
    for (const args of [{ calculo: 'lo_que_ha_subido_la_vida', importe: 480 }, { calculo: 'sueldo_frente_a_precios', sueldo_entonces: 1800, sueldo_ahora: 2200 }]) {
      const { o } = await llamar('calculadoras', args);
      assert.equal(o.estado_del_ultimo_ipc, estado === 'definitivo' ? undefined : estado);
      if (estado && estado !== 'definitivo') { assert.match(o.aviso, new RegExp(estado)); assert.match(o.como_citar, new RegExp(estado)); }
    }
  });
}
