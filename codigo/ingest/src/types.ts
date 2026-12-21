// Contrato de datos compartido con la web (web/ lee lo que ingest/ escribe en data/).

export type Section =
  | "empleo"
  | "economia"
  | "precios"
  | "cuentas-publicas"
  | "vivienda"
  | "mercados"
  | "demografia"
  | "desigualdad"
  | "servicios-publicos"
  | "energia-clima"
  | "infraestructuras"
  | "europa"
  | "empresas-hogares"
  | "presupuestos"
  | "gobierno"
  | "leyes"
  | "noticias"
  | "territorios";

export type Frequency = "censal" | "anual" | "semestral" | "trimestral" | "mensual" | "semanal" | "diaria";

/** Campos optativos: una fecha de captura nunca acredita una publicación ni una edición. */
export interface OrigenObservacion {
  organismo: string;
  nombre: string;
  url: string;
  tipo?: "estadística oficial" | "cálculo propio";
  referencia?: string;
  captura_utc?: string;
  sha256?: string;
  publicacion_oficial?: string;
  url_publicacion?: string;
  url_archivo?: string;
  codigo?: string;
  codigo_numerador?: string;
  codigo_denominador?: string;
  denominador?: string;
}

/** t = "YYYY" | "YYYY-Qn" | "YYYY-MM" | "YYYY-MM-DD" */
export interface Point {
  edicion_bde?: string;
  t: string;
  v: number;
  calculo?: { numerador: number; denominador: number; escala: number; periodo_denominador?: string };
  /** Estado del dato cuando la fuente lo marca (solo en memoria: en el fichero va aparte, en `estado`). Sin marca: definitivo o la fuente no lo dice. */
  s?: Status;
  /** Marcas metodológicas originales de Eurostat: b (ruptura), d (definición distinta). */
  marca_eurostat?: string;
  obs_status_ocde?: "B";
  origen?: OrigenObservacion;
}

/** Puntos de una serie con el nombre que le da la fuente (INE, BdE, BCE o Eurostat), si lo da. */
export type Points = Point[] & { nombre?: string };

export type Status = "provisional" | "avance" | "estimado" | "previsión";

export interface Region {
  code: string; // código INE de comunidad (01..19)
  name: string;
  points: Point[];
}

/** Dónde se descarga una serie. */
export type Fetch =
  | { kind: "ine-serie"; code: string; scale?: number }
  /** Serie de España de una tabla de INEbase que no está en la API de series (`jaxi/Tabla.htm?tpx=`): la fila cuyos
   * valores de variable son exactamente los de `match` (como en `ine-tabla`). Tiene que salir una sola fila. */
  // `yearVar`: tablas en las que el año es una variable más (una fila por año, con un solo dato sin periodo). `yearNote`: la
  // nota del año que vale cuando el INE da un año con dos definiciones («2013 (ámbito ampliado)»).
  | { kind: "ine-tpx"; table: number; match: string[]; scale?: number; yearVar?: boolean; yearNote?: string }
  | { kind: "eurostat"; dataset: string; filters: Record<string, string>; geo: string }
  | { kind: "ecb"; key: string }
  // trimestral: el cuadro llama «mensual» a una serie que solo tiene datos a fin de trimestre (crédito por finalidades).
  | { kind: "bde"; table: string; code: string; scale?: number; trimestral?: boolean }
  | { kind: "diff"; a: Fetch; b: Fetch; scale?: number }
  /** Suma de varias series, en los periodos que tienen todas (p. ej. salud «muy buena» + «buena»). */
  | { kind: "suma"; of: Fetch[] }
  /** a × b · scale, en los periodos que tienen los dos (la nómina de pensiones: número × pensión media). */
  | { kind: "producto"; a: Fetch; b: Fetch; scale?: number }
  /** a / b · scale, en los periodos que tienen los dos. */
  | { kind: "ratio"; a: Fetch; b: Fetch; scale?: number }
  /** Suma de los últimos `n` periodos (12 meses, 4 trimestres), para series con mucha estacionalidad. */
  | { kind: "rolling"; of: Fetch; n: number; scale?: number }
  /** Precio medio diario de la electricidad en el mercado mayorista (OMIE). Descarga incremental. */
  | {
      kind: "aeat";
      tax: "total" | "irpf" | "sociedades" | "iva" | "especiales" | "irnr" | "hidrocarburos" | "tabaco" | "alcohol" | "cerveza"
        | "electricidad" | "envases-plastico" | "primas-seguros" | "trafico-exterior"
        | "transacciones-financieras" | "servicios-digitales" | "juego" | "medioambientales";
      /** En millones de euros en vez de miles de millones (impuestos pequeños). */
      millones?: boolean;
    }
  | { kind: "embalses"; uso?: "Consuntivo" | "Hidroeléctrico"; cuencas?: boolean }
  | { kind: "cgpj"; file: string; sheet: string; block?: string }
  /** Series trimestrales del informe «Efecto de la crisis en los órganos judiciales» (CGPJ). `sheet` es una expresión regular sobre el nombre de la hoja. */
  | { kind: "cgpj-crisis"; sheet: string }
  /** Tabla anual del Portal Estadístico de Criminalidad (Interior), ruta sin extensión, p. ej. «Datos11/l0/11001». */
  | { kind: "mir-anual"; path: string }
  /** Media mensual de una serie de precios de la EIA de Estados Unidos (RBRTE = Brent). */
  | { kind: "eia"; series: string; diaria?: boolean }
  | { kind: "omie" }
  /** Inversión en infraestructuras de un modo de transporte (RAIL, ROAD…), según el Foro Internacional del Transporte de la OCDE. */
  | { kind: "oecd-infra"; mode: "RAIL" | "ROAD" | "AIR" | "MAR"; real?: boolean }
  /** Serie anual de un flujo SDMX de la OCDE; `then` es la clave con la que sigue la serie tras un cambio de método. */
  | { kind: "oecd"; flow: string; key: string; then?: string }
  /** Precio semanal de carburantes con impuestos (Weekly Oil Bulletin de la Comisión Europea), en €/litro. */
  | { kind: "oil"; area: "ES" | "EU"; product: "euro95" | "diesel" }
  /** Serie que no se descarga cada noche: la escribe un script de ingest/scripts cuando la fuente publica. */
  | { kind: "static"; script: string }
  /** Serie actual con sus años anteriores delante: los de `file` (en `data/`, escrito una vez por un script) hasta donde empieza `of`. */
  | { kind: "con-historia"; file: string; of: Fetch }
  /** Serie de `of` más los periodos recientes que `file` (en `data/`, escrito por un script) lleve por delante: la fuente directa publica antes que la intermedia. */
  | { kind: "con-adelanto"; file: string; organismo?: "IGAE" | "AEMET"; of: Fetch }
  /** La serie `of` y, detrás, los periodos más recientes que otra fuente ya ha publicado (p. ej. el INE antes que Eurostat). */
  | { kind: "y-despues"; of: Fetch; then: Fetch }
  /** Afiliación media mensual de toda España, de la serie histórica de la Seguridad Social (desde 2001). */
  | { kind: "ss-afiliacion-media" }
  /** Afiliados de toda España del banco de datos PX de la Seguridad Social (desde 2012): media del mes o último día. */
  | { kind: "ss-nacional"; cuenta: "media" | "ultimo-dia"; regimen?: "autonomos" }
  /** Una celda por mes de cualquier fichero del banco de datos PX de la Seguridad Social (ruta desde «Databases»):
   * `match` fija el valor de cada variable (varios se suman); las que no se nombran van por su total. `minMeses`: los meses
   * que tiene que traer como mínimo (12 si no se dice; menos en un fichero que acaba de empezar). */
  | { kind: "ss-px"; file: string; match?: Record<string, string | string[]>; decimals?: number; minMeses?: number };

/** Desglose territorial (comunidades, provincias o municipios) desde una tabla del INE. */
export interface CcaaFetch {
  kind: "ine-tabla";
  table: number;
  /** Todos estos valores de variable deben aparecer en la serie (MetaData.Nombre). «Variable=Valor» si el valor se repite en varias variables. */
  match: string[];
  /** Otros filtros de la misma tabla que se suman a `match` (p. ej. «Muy bueno» + «Bueno»). */
  plus?: string[][];
  /** Filtro del denominador en la misma tabla: el resultado es match / div · scale. Sin `div`, el valor · scale (cambio de unidad). */
  div?: string[];
  scale?: number;
  /** Últimos periodos que se piden, para tablas con miles de series. */
  nult?: number;
  /** Fichero de `data/` (`{regions:[{code,points}]}`, escrito por un script) con los periodos que otra publicación de
   * la fuente lleve por delante de la tabla: se añaden a cada territorio, como `con-adelanto` en la serie de España. */
  adelanto?: string;
}

export interface IndicatorDef {
  id: string;
  section: Section;
  name: string;
  unit: string;
  decimals: number;
  frequency: Frequency;
  cadencia_publicacion?: string;
  edicion_cohorte?: { periodo: string; publicada: string; url: string };
  /** El dato de cada trimestre es la foto de su primer día (la población a 1 de octubre), no algo medido a lo largo del trimestre.
   * «curso»: el año es el del comienzo de un curso escolar (2025 = curso 2025-26). */
  moment?: "inicio" | "curso";
  source: string;
  source_url: string;
  better: "up" | "down" | "neutral";
  description?: string;
  delta?: "pp" | "pct";
  fetch: Fetch;
  eu?: Fetch;
  /** Los países de la UE de un conjunto de Eurostat que no publica la media de la UE (médicos, enfermeras). */
  paises?: { dataset: string; filters: Record<string, string> };
  ccaa?: RegionFetch;
  prov?: RegionFetch;
  muni?: RegionFetch;
  /** Primer periodo a guardar (para cortar series con rupturas). */
  since?: string;
  /** Teléfono o recurso de ayuda que va siempre junto a la cifra, en la web y en el MCP (el 024 en el suicidio). */
  ayuda?: string;
  /** Dato delicado: no sale en la portada, el boletín ni los posts automáticos (X, Bluesky, Telegram). Sigue en su
   * ficha, su sección, las fichas de territorio, el buscador y el MCP. Decisión (2026-12-05). */
  sin_difusion?: true;
  /** Dato de un tercero que se puede reproducir con su permiso pero no redistribuir con licencia abierta (los portales
   * inmobiliarios): no va a las descargas de /datos/ y lleva estas condiciones en lugar de CC BY 4.0. */
  licencia_propia?: string;
  /** Fuente oficial cuyas condiciones de uso son más estrictas que la CC BY 4.0 de la web (la CNMC obliga a compartir igual;
   * Red Eléctrica, reutilizada con su autorización y citándola): van en la ficha, las descargas y el MCP en su lugar. */
  licencia_fuente?: { nombre: string; url: string; condiciones: string };
}

export type RegionFetch =
  | CcaaFetch
  | { kind: "static"; script: string }
  | { kind: "sepe-paro" }
  | { kind: "bde-ccaa"; table: string; prefix: string; scale?: number }
  /** Cuadros del BdE con una serie por comunidad o provincia cuya descripción es «<prefix>. <territorio>» (capítulo 4: crédito, depósitos, oficinas). */
  | { kind: "bde-nombres"; table: string; prefix: string; scale?: number }
  | { kind: "ine-csv-poblacion"; table: number }
  | { kind: "cgpj"; file: string; sheet: string; block?: string }
  | { kind: "cgpj-crisis"; sheet: string }
  | { kind: "mir-anual"; path: string }
  /** Afiliados por provincia (banco de datos PX de la Seguridad Social): media del mes o último día; las comunidades son la suma de sus provincias. */
  | { kind: "ss-afiliados"; cuenta: "media" | "ultimo-dia" }
  /** Comunidades de un fichero del banco de datos PX de la Seguridad Social: `region` es la variable que las lleva. Con
   * `then`, otro fichero que sigue al primero (como `y-despues`: de él solo los meses posteriores al último del primero). */
  | { kind: "ss-px"; file: string; region: string; match?: Record<string, string | string[]>; decimals?: number;
      then?: { file: string; match?: Record<string, string | string[]>; minMeses?: number } }
  /** Comunidades como suma de las provincias de `prov` (una tabla del INE), para recuentos que el INE solo da por provincia. */
  | { kind: "suma-provincias" }
  /** Operaciones del INE sin tablas, con una serie por comunidad «<Comunidad>. <nombre>. Dato base.» (agua, residuos). */
  | { kind: "ine-op"; op: number; nombre: string };

export type CatalogEntry = Omit<IndicatorDef, "fetch" | "eu" | "ccaa" | "prov" | "muni" | "since"> & {
  /** Código de cada serie de origen del dato de España, para comprobarlo en la fuente. */
  series: import("./series-ref.ts").SeriesRef[];
  /** Serie de origen del dato por comunidades, provincias o municipios. */
  /** Serie de origen de la media de la UE (y de los países, cambiando `geo`). */
  series_eu?: import("./series-ref.ts").SeriesRef[];
  series_regions?: Partial<Record<"ccaa" | "prov" | "muni", import("./series-ref.ts").SeriesRef>>;
  /** Quién marca cada dato como provisional, avance o definitivo (null: la fuente no lo indica). */
  status_from: import("./series-ref.ts").StatusFrom;
  has_eu: boolean;
  /** Hay `<id>.paises.json` con la serie de cada país de la UE. */
  has_paises: boolean;
  /** Hay `<id>.cuencas.json` con la serie de cada cuenca hidrográfica. */
  has_cuencas: boolean;
  has_ccaa: boolean;
  has_prov: boolean;
  has_muni: boolean;
};
