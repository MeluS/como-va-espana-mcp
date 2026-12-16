// /contratos-subvenciones/ («A dónde va el dinero público») en castellano, inglés, catalán, gallego y euskera. La página
// es una sola: src/components/contratos/ContratosSubvenciones.astro. Los rótulos de los datos (estado de cada licitación,
// procedimiento, tipo de órgano y de contrato) van por su código o por su texto en castellano: si la fuente trae uno
// nuevo, sale en castellano con lang="es" y la prueba de traducciones avisa. Los títulos de las ayudas y de las
// licitaciones, los órganos y los beneficiarios van como los publica la fuente, en castellano. Sin imports de node: lo
// importa el MCP. En euskera las frases no pegan sufijos a una marca.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_CONTRATOS: Cuatro = ['contracts-and-grants', 'contractes-i-subvencions', 'contratos-e-subvencions', 'kontratuak-eta-diru-laguntzak'];
export const contratosHref = (l: Idioma | 'es') => (l === 'es' ? '/contratos-subvenciones/' : `/${l}/${RUTA_CONTRATOS[K[l]]}/`);
/** Las licitaciones del buscador de la página, con la fecha, el estado y la adjudicación en cada lengua. */
export const licitacionesJson = (l: Idioma | 'es') => (l === 'es' ? '/contratos-subvenciones/licitaciones.json' : `/contratos-subvenciones/licitaciones-${l}.json`);

/** Nivel de la administración que da la ayuda. */
export const NIVEL_AYUDA: Record<string, Cuatro> = {
  estatal: ['State', 'Estat', 'Estado', 'Estatua'],
  autonomica: ['Region', 'Comunitat autònoma', 'Comunidade autónoma', 'Autonomia-erkidegoa'],
  local: ['Local authority', 'Ens local', 'Entidade local', 'Toki-erakundea'],
  otros: ['Other', 'Altres', 'Outros', 'Beste batzuk'],
};

/** Estado de cada licitación por su código: rótulo, en plural y qué quiere decir. */
export const ESTADOS_LICITACION: Record<string, { label: Cuatro; plural: Cuatro; que: Cuatro }> = {
  PUB: { label: ['Open', 'En termini', 'En prazo', 'Epean'], plural: ['Open', 'En termini', 'En prazo', 'Epean'], que: ['Open: bids can still be submitted.', 'Obertes: encara s\'hi poden presentar ofertes.', 'Abertas: aínda se poden presentar ofertas.', 'Irekiak: oraindik eskaintzak aurkez daitezke.'] },
  EV: { label: ['Under evaluation', 'En avaluació', 'En avaliación', 'Ebaluatzen'], plural: ['Under evaluation', 'En avaluació', 'En avaliación', 'Ebaluatzen'], que: ['Deadline passed: bids are being assessed.', 'Termini tancat: s\'estan valorant les ofertes.', 'Prazo pechado: estanse valorando as ofertas.', 'Epea itxita: eskaintzak baloratzen ari dira.'] },
  ADJ: { label: ['Awarded', 'Adjudicada', 'Adxudicada', 'Esleitua'], plural: ['Awarded', 'Adjudicades', 'Adxudicadas', 'Esleituak'], que: ['A company has already been chosen.', 'Ja tenen empresa escollida.', 'Xa teñen empresa escollida.', 'Enpresa aukeratuta dute jada.'] },
  RES: { label: ['Closed', 'Resolta', 'Resolta', 'Ebatzia'], plural: ['Closed', 'Resoltes', 'Resoltas', 'Ebatziak'], que: ['Contract signed or procedure closed.', 'Contracte signat o procediment tancat.', 'Contrato asinado ou procedemento pechado.', 'Kontratua sinatuta edo prozedura itxita.'] },
  PRE: { label: ['Prior notice', 'Anunci previ', 'Anuncio previo', 'Aurretiazko iragarkia'], plural: ['Prior notices', 'Anuncis previs', 'Anuncios previos', 'Aurretiazko iragarkiak'], que: ['Notice that a tender is on the way.', 'Avís que es licitarà.', 'Aviso de que se vai licitar.', 'Lizitazio bat etorriko dela jakinarazten du.'] },
  ANUL: { label: ['Cancelled', 'Anul·lada', 'Anulada', 'Baliogabetua'], plural: ['Cancelled', 'Anul·lades', 'Anuladas', 'Baliogabetuak'], que: ['Called off.', 'Cancel·lades.', 'Canceladas.', 'Bertan behera utziak.'] },
};

/** Procedimientos de adjudicación, por su nombre en castellano en contratos/placsp.json. */
export const PROCEDIMIENTOS: Record<string, Cuatro> = {
  'Abierto': ['Open', 'Obert', 'Aberto', 'Irekia'],
  'Negociado sin publicidad': ['Negotiated without publication', 'Negociat sense publicitat', 'Negociado sen publicidade', 'Publizitaterik gabeko negoziatua'],
  'Abierto simplificado': ['Simplified open', 'Obert simplificat', 'Aberto simplificado', 'Irekia, sinplifikatua'],
  'Restringido': ['Restricted', 'Restringit', 'Restrinxido', 'Murriztua'],
  'Licitación con negociación': ['Competitive procedure with negotiation', 'Licitació amb negociació', 'Licitación con negociación', 'Negoziazioa duen lizitazioa'],
  'Otros': ['Other', 'Altres', 'Outros', 'Beste batzuk'],
  'Normas internas': ['Internal rules', 'Normes internes', 'Normas internas', 'Barne-arauak'],
  'Negociado con publicidad': ['Negotiated with publication', 'Negociat amb publicitat', 'Negociado con publicidade', 'Publizitatedun negoziatua'],
  'Derivado de acuerdo marco': ['Under a framework agreement', 'Derivat d\'un acord marc', 'Derivado dun acordo marco', 'Esparru-akordio batetik eratorria'],
  'Diálogo competitivo': ['Competitive dialogue', 'Diàleg competitiu', 'Diálogo competitivo', 'Lehiaketa-elkarrizketa'],
  'Concurso de proyectos': ['Design contest', 'Concurs de projectes', 'Concurso de proxectos', 'Proiektu-lehiaketa'],
  'Asociación para la innovación': ['Innovation partnership', 'Associació per a la innovació', 'Asociación para a innovación', 'Berrikuntzarako elkartzea'],
};

/** Tipos de órgano de contratación, por su nombre en castellano. */
export const TIPOS_ORGANO: Record<string, Cuatro> = {
  'Sin clasificar en la fuente': ['Not classified by the source', 'Sense classificar a la font', 'Sen clasificar na fonte', 'Iturrian sailkatu gabea'],
  'Administración General del Estado': ['Central Government', 'Administració General de l\'Estat', 'Administración Xeral do Estado', 'Estatuko Administrazio Orokorra'],
  'Comunidades autónomas': ['Regional governments', 'Comunitats autònomes', 'Comunidades autónomas', 'Autonomia-erkidegoak'],
  'Entidades locales': ['Local authorities', 'Ens locals', 'Entidades locais', 'Toki-erakundeak'],
  'Empresas públicas del Estado': ['State-owned companies', 'Empreses públiques de l\'Estat', 'Empresas públicas do Estado', 'Estatuko enpresa publikoak'],
  'Organismos del Estado': ['State agencies', 'Organismes de l\'Estat', 'Organismos do Estado', 'Estatuko organismoak'],
  'Organismos autonómicos': ['Regional agencies', 'Organismes autonòmics', 'Organismos autonómicos', 'Erkidegoetako organismoak'],
  'Organismos locales': ['Local agencies', 'Organismes locals', 'Organismos locais', 'Toki-organismoak'],
  'Empresas públicas locales': ['Local public companies', 'Empreses públiques locals', 'Empresas públicas locais', 'Toki-enpresa publikoak'],
  'Empresas públicas autonómicas': ['Regional public companies', 'Empreses públiques autonòmiques', 'Empresas públicas autonómicas', 'Erkidegoetako enpresa publikoak'],
  'Entidades con derechos especiales': ['Entities with special rights', 'Entitats amb drets especials', 'Entidades con dereitos especiais', 'Eskubide bereziak dituzten erakundeak'],
  'Otras entidades del sector público': ['Other public sector bodies', 'Altres entitats del sector públic', 'Outras entidades do sector público', 'Sektore publikoko beste erakunde batzuk'],
  'Organismos de derecho público': ['Public-law bodies', 'Organismes de dret públic', 'Organismos de dereito público', 'Zuzenbide publikoko organismoak'],
};

/** Tipos de contrato, por su nombre en castellano. */
export const TIPOS_CONTRATO: Record<string, Cuatro> = {
  'Suministros': ['Supplies', 'Subministraments', 'Subministracións', 'Hornikuntzak'],
  'Servicios': ['Services', 'Serveis', 'Servizos', 'Zerbitzuak'],
  'Obras': ['Works', 'Obres', 'Obras', 'Obrak'],
  'Concesión de servicios': ['Service concession', 'Concessió de serveis', 'Concesión de servizos', 'Zerbitzu-emakida'],
  'Patrimonial': ['Property', 'Patrimonial', 'Patrimonial', 'Ondarezkoa'],
  'Privado': ['Private', 'Privat', 'Privado', 'Pribatua'],
  'Administrativo especial': ['Special administrative', 'Administratiu especial', 'Administrativo especial', 'Administrazio-kontratu berezia'],
  'Otros': ['Other', 'Altres', 'Outros', 'Beste batzuk'],
  'Concesión de obras': ['Works concession', 'Concessió d\'obres', 'Concesión de obras', 'Obra-emakida'],
  'Gestión de servicios públicos': ['Public service management', 'Gestió de serveis públics', 'Xestión de servizos públicos', 'Zerbitzu publikoen kudeaketa'],
  'Concesión de obras públicas': ['Public works concession', 'Concessió d\'obres públiques', 'Concesión de obras públicas', 'Obra publikoen emakida'],
  'Colaboración público-privada': ['Public-private partnership', 'Col·laboració publicoprivada', 'Colaboración público-privada', 'Lankidetza publiko-pribatua'],
};

/** Las fuentes de la página, por su nombre en castellano. */
export const FUENTES_CONTRATOS: Record<string, Cuatro> = {
  'Ministerio de Hacienda, Sistema Nacional de Publicidad de Subvenciones y Ayudas Públicas': ['Ministry of Finance, National System for the Publication of Grants and Public Aid', 'Ministeri d\'Hisenda, Sistema Nacional de Publicitat de Subvencions i Ajuts Públics', 'Ministerio de Facenda, Sistema Nacional de Publicidade de Subvencións e Axudas Públicas', 'Ogasun Ministerioa, Diru-laguntzen eta Laguntza Publikoen Publizitate Sistema Nazionala'],
  'Plataforma de Contratación del Sector Público': ['Public Sector Procurement Platform', 'Plataforma de Contractació del Sector Públic', 'Plataforma de Contratación do Sector Público', 'Sektore Publikoko Kontratazio Plataforma'],
  'Ministerio de Hacienda, Plataforma de Contratación del Sector Público (datos abiertos)': ['Ministry of Finance, Public Sector Procurement Platform (open data)', 'Ministeri d\'Hisenda, Plataforma de Contractació del Sector Públic (dades obertes)', 'Ministerio de Facenda, Plataforma de Contratación do Sector Público (datos abertos)', 'Ogasun Ministerioa, Sektore Publikoko Kontratazio Plataforma (datu irekiak)'],
};

/** Un rótulo de los datos en la lengua, o null si falta (se enseña en castellano). */
export const rotuloL = (mapa: Record<string, Cuatro>, l: Idioma, es: string): string | null => mapa[es]?.[K[l]] ?? null;

export type TextosContratos = {
  title: string; description: string; kicker: string; h1: [string, string, string]; lead: string;
  pPorAno: string; pMayores: string; pQuien: string; pConv: string; pDoce: string; pLicit: string; pAdj: string;
  kSub: string; h2Ano: string; masQue: string; menosQue: string; localShare: string; notaConv: string; fuente: string;
  thAno: string; thBarra: string; thTotal: string; thEstado: string; thCcaa: string; thLocal: string; hastaHoy: string; notaTotal: string;
  kMes: string; h2Mayores: string; leadMayores: string; fuenteMayores: string; siguientes: string;
  kBen: string; h2Ben: string; leadBen: string; ariaAno: string; notaBen: string; noTermina: string; fuenteBen: string;
  kRecien: string; h2Conv: string; leadConv: string; portal: string;
  kDoce: string; h2Doce: string; leadDoce: string;
  fAdj: string; fAdjN: string; fMen: string; fMenN: string; fUna: string; fUnaN: string;
  hComo: string; nComo: string; hQuien: string; nQuien: string; hQue: string; nQue: string; otrosTipos: string;
  hEmp: string; nEmp: string; thEmpresa: string; thContratos: string; thImporte: string; hOrg: string; nOrg: string; thOrgano: string;
  /** Nota con los cuatro indicadores mensuales: {i1}…{i4} son sus enlaces. */
  notaDoce: string; fuenteDoce: [string, string];
  kContratos: string; h2Licit: string; leadLicit: string; desdeF: string;
  mayor: [string, string]; ademas: string; enEstado: string; y: string;
  h2Adj: string; notaAdj: string; fUnaAdj: string; fUnaAdjN: string; fOfertas: string; fOfertasN: string; fRebaja: string; fRebajaN: string; fImporte: string; fImporteN: string;
  hGanan: string; nGanan: string; hCompiten: string; nCompiten: string; ofertas: [string, string, string, string, string];
  fuenteAdj: string; personas: string;
  buscarSr: string; placeholder: string; ariaEstado: string; todas: string; ariaOrden: string; recientes: string; mayorImporte: string;
  muestran: string; sinImporte: string; verMas: string; fuenteT: string;
  /** Textos del buscador en el navegador. */
  cuenta: string; filtro: string; ninguna: string;
  hOrigen: string; pOrigen: string; dtSub: string; ddSub: [string, string]; condiciones: string; dtCon: string; ddCon: string; ddConP: [string, string, string];
  dtPer: string; ddPer: string; dtLim: string; ddLim: string;
  /** Adjudicación de una licitación: a quién, por cuánto y con cuántas ofertas. */
  adjUna: string; adjPor: string; adjOferta1: string; adjOfertas: string; adjPersona: string; adjLotes: string; adjMas: string;
};

const ES: TextosContratos = {
  title: 'Contratos públicos y subvenciones en España',
  description: 'A quién subvenciona y qué contrata el sector público en España: convocatorias de ayudas por año, mayores subvenciones y beneficiarios, y las últimas licitaciones, con datos de Hacienda y de la Plataforma de Contratación.',
  kicker: 'Contratos y subvenciones · Actualizado el {f}', h1: ['A dónde va el ', 'dinero público', ''],
  lead: 'Las ayudas que conceden las administraciones y los contratos que sacan a concurso, tal como los publican el Ministerio de Hacienda y la Plataforma de Contratación del Sector Público.',
  pPorAno: 'Ayudas por año', pMayores: 'Mayores ayudas del mes', pQuien: 'Quién recibe más', pConv: 'Últimas convocatorias', pDoce: 'Un año de contratos', pLicit: 'Licitaciones', pAdj: 'Quién se lleva los contratos',
  kSub: 'Subvenciones', h2Ano: '{n} convocatorias de ayudas en {y}', masQue: 'Son un {g} más que en {y0}.', menosQue: 'Son un {g} menos que en {y0}.',
  localShare: '{s} de cada 100 las publican ayuntamientos, diputaciones y otras entidades locales.',
  notaConv: 'Una convocatoria es el anuncio de una ayuda, no la ayuda concedida: puede repartirse entre miles de beneficiarios o ir a uno solo. El recuento no dice cuánto dinero se reparte.',
  fuente: 'Fuente: {s}.',
  thAno: 'Año', thBarra: 'Total, en barra', thTotal: 'Total', thEstado: 'Estado', thCcaa: 'Comunidades', thLocal: 'Locales', hastaHoy: ' hasta hoy',
  notaTotal: 'El total incluye además las convocatorias de otros organismos, que no aparecen en las tres columnas.',
  kMes: 'Últimos 30 días', h2Mayores: 'Las mayores ayudas de los últimos 30 días',
  leadMayores: 'La más alta, de {x}, es para {b}. Solo aparecen empresas, entidades y administraciones: las ayudas a personas no se republican aquí.',
  fuenteMayores: 'Fuente: {s}. Concesiones registradas entre el {a} y el {b}.', siguientes: 'Ver las {n} siguientes',
  kBen: 'Mayores beneficiarios', h2Ben: 'Quién recibe más ayudas cada año', leadBen: 'Las 20 entidades con más ayudas registradas, en millones de euros. Los nombres van como los escribe la fuente.',
  ariaAno: 'Año', notaBen: 'En la lista hay universidades, organismos y administraciones porque también reciben fondos de otras administraciones.', noTermina: 'El año {y} no ha terminado.',
  fuenteBen: 'Fuente: {s}, grandes beneficiarios.',
  kRecien: 'Recién publicadas', h2Conv: 'Las últimas convocatorias', leadConv: 'Las {n} ayudas más recientes que han registrado las administraciones. Cada una enlaza a su ficha oficial, con las bases y los plazos.',
  portal: 'Buscar en el portal oficial de subvenciones',
  kDoce: 'Contratos públicos · de {a} a ', h2Doce: '{x} en contratos públicos en un año',
  leadDoce: 'Es lo que suman, sin IVA, todos los contratos que adjudicaron las administraciones, sus organismos y sus empresas en los doce últimos meses publicados: {n1} adjudicaciones por {x1} y {n2} contratos menores por {x2}.',
  fAdj: 'Adjudicado (sin menores)', fAdjN: '{n} adjudicaciones', fMen: 'Contratos menores', fMenN: '{n} contratos sin concurso', fUna: 'Con una sola oferta', fUnaN: 'De las adjudicaciones que dicen cuántas hubo',
  hComo: 'Cómo se adjudica', nComo: 'Parte del importe adjudicado (sin menores) por procedimiento.',
  hQuien: 'Quién contrata', nQuien: 'Parte de todo el importe, con los contratos menores, por tipo de administración.',
  hQue: 'Qué se contrata', nQue: 'Parte de todo el importe, con los contratos menores, por tipo de contrato.', otrosTipos: 'Otros ({n} tipos)',
  hEmp: 'Las empresas que más se adjudican', nEmp: 'Con los contratos menores. En los acuerdos marco con varias empresas por lote, el importe se reparte a partes iguales.',
  thEmpresa: 'Empresa', thContratos: 'Contratos', thImporte: 'Importe', hOrg: 'Los órganos que más adjudican', nOrg: 'Con los contratos menores.', thOrgano: 'Órgano',
  notaDoce: 'Cada adjudicación cuenta una vez, en el mes en que se publica por primera vez, aunque se vuelva a publicar al firmarse el contrato. En los acuerdos marco cuenta el importe máximo del lote, repartido entre las empresas que lo ganan, aunque luego se gaste menos. Los contratos menores son los de menos de 40.000 euros en obras y de 15.000 en servicios y suministros; muchos órganos los publican de golpe cada trimestre. Solo se nombra a empresas y entidades, no a personas. Cada mes, por separado: <a href="{i1}">importe adjudicado</a>, <a href="{i2}">contratos menores</a>, <a href="{i3}">con una sola oferta</a> y <a href="{i4}">por negociado sin publicidad</a>. Lo de cada ayuntamiento, en la ficha de su municipio.',
  fuenteDoce: ['Fuente: ', ', con las plataformas autonómicas que se agregan a ella. Cálculo propio.'],
  kContratos: 'Contratos públicos', h2Licit: 'Las {n} licitaciones que más recientemente se han movido',
  leadLicit: 'Cada vez que una administración publica un contrato, cierra el plazo o elige empresa, la licitación se actualiza en la Plataforma de Contratación. Estas son las últimas{desde}.', desdeF: ', desde el {f}',
  mayor: ['La de mayor importe entre ellas: ', ', de {b}, por {x} sin impuestos.'], ademas: ' Además hay {lista}.', enEstado: '{n} en estado «{s}»', y: ' y ',
  h2Adj: 'Quién se lleva los contratos', notaAdj: 'De esas {n} licitaciones, {a} ya tienen adjudicatario, por {x} en total. No son todos los contratos del año: solo los últimos que se han movido.',
  fUnaAdj: 'Con una sola oferta', fUnaAdjN: '{a} de {b} adjudicaciones', fOfertas: 'Ofertas por contrato', fOfertasN: 'Mediana de empresas que se presentan',
  fRebaja: 'Rebaja sobre el precio de salida', fRebajaN: 'Mediana en {n} contratos', fImporte: 'Importe adjudicado', fImporteN: 'En {n} licitaciones, sin impuestos',
  hGanan: 'Las empresas con más importe adjudicado', nGanan: 'Entre las últimas licitaciones. Entre paréntesis, cuántos contratos.',
  hCompiten: 'Cuántas empresas compiten', nCompiten: 'Adjudicaciones según el número de ofertas recibidas.',
  ofertas: ['1 oferta', '2 ofertas', '3 ofertas', '4 o 5 ofertas', '6 o más'],
  fuenteAdj: 'Fuente: {s}. Cálculo propio sobre las últimas {n} licitaciones. La rebaja compara el importe adjudicado con el presupuesto de salida, sin impuestos.', personas: ' {n} adjudicaciones son a personas y no se muestra su nombre.',
  buscarSr: 'Buscar en las licitaciones', placeholder: 'Buscar: limpieza, ayuntamiento…', ariaEstado: 'Estado', todas: 'Todas', ariaOrden: 'Orden', recientes: 'Más recientes', mayorImporte: 'Mayor importe',
  muestran: 'Se muestran las {a} más recientes de {b}.', sinImporte: 'Sin importe', verMas: 'Ver más licitaciones',
  fuenteT: 'Fuente: {s}. Importes sin impuestos. Solo se guardan las licitaciones más recientes: no son totales del año.',
  cuenta: 'Se muestran {a} de {b} licitaciones{f}.', filtro: ' que cumplen el filtro', ninguna: 'Ninguna de las últimas licitaciones cumple ese filtro.',
  hOrigen: 'De dónde salen estos datos', pOrigen: 'Se descargan cada noche de los dos registros oficiales y se muestran sin retocar.',
  dtSub: 'Subvenciones', ddSub: ['. Recoge las ayudas que registran el Estado, las comunidades y las entidades locales. ', '.'], condiciones: 'Condiciones de uso de la fuente',
  dtCon: 'Contratos', ddCon: '. Publica las licitaciones del sector público estatal y de las administraciones que la usan.',
  ddConP: [' El año de contratos sale de sus ', 'ficheros mensuales de datos abiertos', ', que incluyen las plataformas autonómicas y los contratos menores.'],
  dtPer: 'Personas', ddPer: 'Esta web solo muestra empresas, entidades y administraciones. Las ayudas concedidas a personas no se republican.',
  dtLim: 'Límites', ddLim: 'Las cifras son las que cada administración ha registrado. Puede haber ayudas y contratos que todavía no figuren o que se corrijan después.',
  adjUna: 'Adjudicada a {w}{x}{o}', adjPor: ' por {x}', adjOferta1: ' · 1 oferta', adjOfertas: ' · {n} ofertas', adjPersona: 'una persona (no se publica el nombre)',
  adjLotes: 'Adjudicada en {n} lotes{x} a {w}{mas}', adjMas: ' y {n} más',
};

export const CONTRATOS_UI: Record<Idioma | 'es', TextosContratos> = {
  es: ES,
  en: {
    title: 'Public contracts and grants in Spain',
    description: 'Who the Spanish public sector funds and what it buys: calls for grants by year, the largest grants and recipients, and the latest tenders, with data from the Ministry of Finance and the Public Sector Procurement Platform.',
    kicker: 'Contracts and grants · Updated {f}', h1: ['Where ', 'public money', ' goes'],
    lead: 'The grants that public administrations award and the contracts they put out to tender, as published by the Ministry of Finance and the Public Sector Procurement Platform.',
    pPorAno: 'Grants by year', pMayores: 'Largest grants this month', pQuien: 'Who gets the most', pConv: 'Latest calls', pDoce: 'A year of contracts', pLicit: 'Tenders', pAdj: 'Who wins the contracts',
    kSub: 'Grants', h2Ano: '{n} calls for grants in {y}', masQue: 'That is {g} more than in {y0}.', menosQue: 'That is {g} fewer than in {y0}.',
    localShare: '{s} out of every 100 are published by town councils, provincial councils and other local authorities.',
    notaConv: 'A call is the announcement of a grant, not the grant awarded: it may be shared among thousands of recipients or go to just one. The count does not say how much money is handed out.',
    fuente: 'Source: {s}.',
    thAno: 'Year', thBarra: 'Total, as a bar', thTotal: 'Total', thEstado: 'State', thCcaa: 'Regions', thLocal: 'Local', hastaHoy: ' to date',
    notaTotal: 'The total also includes calls from other bodies, which do not appear in the three columns.',
    kMes: 'Last 30 days', h2Mayores: 'The largest grants of the last 30 days',
    leadMayores: 'The largest, {x}, goes to {b}. Only companies, organisations and administrations are listed: grants to individuals are not republished here.',
    fuenteMayores: 'Source: {s}. Awards recorded between {a} and {b}.', siguientes: 'See the next {n}',
    kBen: 'Largest recipients', h2Ben: 'Who receives the most grants each year', leadBen: 'The 20 organisations with the most recorded grants, in millions of euros. Names are given as the source writes them.',
    ariaAno: 'Year', notaBen: 'The list includes universities, agencies and administrations because they also receive funds from other administrations.', noTermina: '{y} is not over yet.',
    fuenteBen: 'Source: {s}, largest recipients.',
    kRecien: 'Just published', h2Conv: 'The latest calls for grants', leadConv: 'The {n} most recent grants recorded by public administrations. Each one links to its official page, with the rules and deadlines.',
    portal: 'Search the official grants portal',
    kDoce: 'Public contracts · {a} to ', h2Doce: '{x} in public contracts in one year',
    leadDoce: 'That is the total, excluding VAT, of all the contracts awarded by public administrations, their agencies and their companies in the last twelve months published: {n1} awards worth {x1} and {n2} minor contracts worth {x2}.',
    fAdj: 'Awarded (excluding minor contracts)', fAdjN: '{n} awards', fMen: 'Minor contracts', fMenN: '{n} contracts without a tender', fUna: 'With a single bid', fUnaN: 'Of the awards that say how many bids there were',
    hComo: 'How contracts are awarded', nComo: 'Share of the amount awarded (excluding minor contracts) by procedure.',
    hQuien: 'Who awards them', nQuien: 'Share of the total amount, including minor contracts, by type of administration.',
    hQue: 'What is bought', nQue: 'Share of the total amount, including minor contracts, by type of contract.', otrosTipos: 'Other ({n} types)',
    hEmp: 'The companies that win the most', nEmp: 'Including minor contracts. In framework agreements with several companies per lot, the amount is split equally.',
    thEmpresa: 'Company', thContratos: 'Contracts', thImporte: 'Amount', hOrg: 'The bodies that award the most', nOrg: 'Including minor contracts.', thOrgano: 'Contracting body',
    notaDoce: 'Each award counts once, in the month it is first published, even if it is published again when the contract is signed. In framework agreements the maximum amount of the lot counts, split among the companies that win it, even if less is spent later. Minor contracts are those below 40,000 euros for works and 15,000 for services and supplies; many bodies publish them all at once every quarter. Only companies and organisations are named, never individuals. Month by month: <a href="{i1}">amount awarded</a>, <a href="{i2}">minor contracts</a>, <a href="{i3}">with a single bid</a> and <a href="{i4}">negotiated without publication</a>. Each town council’s figures are on its municipality page.',
    fuenteDoce: ['Source: ', ', with the regional platforms that feed into it. Own calculation.'],
    kContratos: 'Public contracts', h2Licit: 'The {n} tenders that moved most recently',
    leadLicit: 'Every time an administration publishes a contract, closes the deadline or picks a company, the tender is updated on the Procurement Platform. These are the latest{desde}.', desdeF: ', since {f}',
    mayor: ['The largest among them: ', ', from {b}, for {x} before tax.'], ademas: ' Also: {lista}.', enEstado: '{n} with status “{s}”', y: ' and ',
    h2Adj: 'Who wins the contracts', notaAdj: 'Of those {n} tenders, {a} already have a winner, for {x} in total. These are not all the contracts of the year: only the latest ones to move.',
    fUnaAdj: 'With a single bid', fUnaAdjN: '{a} of {b} awards', fOfertas: 'Bids per contract', fOfertasN: 'Median number of companies that bid',
    fRebaja: 'Discount on the starting price', fRebajaN: 'Median across {n} contracts', fImporte: 'Amount awarded', fImporteN: 'In {n} tenders, before tax',
    hGanan: 'The companies with the largest amount awarded', nGanan: 'Among the latest tenders. In brackets, how many contracts.',
    hCompiten: 'How many companies compete', nCompiten: 'Awards by the number of bids received.',
    ofertas: ['1 bid', '2 bids', '3 bids', '4 or 5 bids', '6 or more'],
    fuenteAdj: 'Source: {s}. Own calculation on the latest {n} tenders. The discount compares the amount awarded with the starting budget, before tax.', personas: ' {n} awards went to individuals and their names are not shown.',
    buscarSr: 'Search the tenders', placeholder: 'Search (titles are in Spanish): limpieza, ayuntamiento…', ariaEstado: 'Status', todas: 'All', ariaOrden: 'Order', recientes: 'Most recent', mayorImporte: 'Largest amount',
    muestran: 'Showing the {a} most recent of {b}.', sinImporte: 'No amount', verMas: 'See more tenders',
    fuenteT: 'Source: {s}. Amounts before tax. Only the most recent tenders are kept: these are not yearly totals.',
    cuenta: 'Showing {a} of {b} tenders{f}.', filtro: ' that match the filter', ninguna: 'None of the latest tenders matches that filter.',
    hOrigen: 'Where these data come from', pOrigen: 'They are downloaded every night from the two official registers and shown untouched.',
    dtSub: 'Grants', ddSub: ['. It records the grants registered by the State, the regions and local authorities. ', '.'], condiciones: 'The source’s terms of use',
    dtCon: 'Contracts', ddCon: '. It publishes the tenders of the State public sector and of the administrations that use it.',
    ddConP: [' The year of contracts comes from its ', 'monthly open data files', ', which include the regional platforms and minor contracts.'],
    dtPer: 'Individuals', ddPer: 'This site only shows companies, organisations and administrations. Grants awarded to individuals are not republished.',
    dtLim: 'Limits', ddLim: 'The figures are those each administration has recorded. Some grants and contracts may not appear yet or may be corrected later.',
    adjUna: 'Awarded to {w}{x}{o}', adjPor: ' for {x}', adjOferta1: ' · 1 bid', adjOfertas: ' · {n} bids', adjPersona: 'an individual (name not published)',
    adjLotes: 'Awarded in {n} lots{x} to {w}{mas}', adjMas: ' and {n} more',
  },
  ca: {
    title: 'Contractes públics i subvencions a Espanya',
    description: 'A qui subvenciona i què contracta el sector públic a Espanya: convocatòries d\'ajuts per any, les subvencions i els beneficiaris més grans i les últimes licitacions, amb dades d\'Hisenda i de la Plataforma de Contractació.',
    kicker: 'Contractes i subvencions · Actualitzat el {f}', h1: ['On va el ', 'diner públic', ''],
    lead: 'Els ajuts que concedeixen les administracions i els contractes que treuen a concurs, tal com els publiquen el Ministeri d\'Hisenda i la Plataforma de Contractació del Sector Públic.',
    pPorAno: 'Ajuts per any', pMayores: 'Ajuts més grans del mes', pQuien: 'Qui en rep més', pConv: 'Últimes convocatòries', pDoce: 'Un any de contractes', pLicit: 'Licitacions', pAdj: 'Qui s\'emporta els contractes',
    kSub: 'Subvencions', h2Ano: '{n} convocatòries d\'ajuts el {y}', masQue: 'Són un {g} més que el {y0}.', menosQue: 'Són un {g} menys que el {y0}.',
    localShare: '{s} de cada 100 les publiquen ajuntaments, diputacions i altres ens locals.',
    notaConv: 'Una convocatòria és l\'anunci d\'un ajut, no l\'ajut concedit: es pot repartir entre milers de beneficiaris o anar a un de sol. El recompte no diu quants diners es reparteixen.',
    fuente: 'Font: {s}.',
    thAno: 'Any', thBarra: 'Total, en barra', thTotal: 'Total', thEstado: 'Estat', thCcaa: 'Comunitats', thLocal: 'Locals', hastaHoy: ' fins avui',
    notaTotal: 'El total inclou, a més, les convocatòries d\'altres organismes, que no apareixen a les tres columnes.',
    kMes: 'Últims 30 dies', h2Mayores: 'Els ajuts més grans dels últims 30 dies',
    leadMayores: 'El més alt, de {x}, és per a {b}. Només hi apareixen empreses, entitats i administracions: els ajuts a persones no es republiquen aquí.',
    fuenteMayores: 'Font: {s}. Concessions registrades entre el {a} i el {b}.', siguientes: 'Veure els {n} següents',
    kBen: 'Beneficiaris més grans', h2Ben: 'Qui rep més ajuts cada any', leadBen: 'Les 20 entitats amb més ajuts registrats, en milions d\'euros. Els noms van tal com els escriu la font.',
    ariaAno: 'Any', notaBen: 'A la llista hi ha universitats, organismes i administracions perquè també reben fons d\'altres administracions.', noTermina: 'L\'any {y} no s\'ha acabat.',
    fuenteBen: 'Font: {s}, grans beneficiaris.',
    kRecien: 'Acabades de publicar', h2Conv: 'Les últimes convocatòries', leadConv: 'Els {n} ajuts més recents que han registrat les administracions. Cadascun enllaça a la seva fitxa oficial, amb les bases i els terminis.',
    portal: 'Cercar al portal oficial de subvencions',
    kDoce: 'Contractes públics · {a} a ', h2Doce: '{x} en contractes públics en un any',
    leadDoce: 'És el que sumen, sense IVA, tots els contractes que van adjudicar les administracions, els seus organismes i les seves empreses en els dotze últims mesos publicats: {n1} adjudicacions per {x1} i {n2} contractes menors per {x2}.',
    fAdj: 'Adjudicat (sense menors)', fAdjN: '{n} adjudicacions', fMen: 'Contractes menors', fMenN: '{n} contractes sense concurs', fUna: 'Amb una sola oferta', fUnaN: 'De les adjudicacions que diuen quantes n\'hi va haver',
    hComo: 'Com s\'adjudica', nComo: 'Part de l\'import adjudicat (sense menors) per procediment.',
    hQuien: 'Qui contracta', nQuien: 'Part de tot l\'import, amb els contractes menors, per tipus d\'administració.',
    hQue: 'Què es contracta', nQue: 'Part de tot l\'import, amb els contractes menors, per tipus de contracte.', otrosTipos: 'Altres ({n} tipus)',
    hEmp: 'Les empreses que se n\'adjudiquen més', nEmp: 'Amb els contractes menors. En els acords marc amb diverses empreses per lot, l\'import es reparteix a parts iguals.',
    thEmpresa: 'Empresa', thContratos: 'Contractes', thImporte: 'Import', hOrg: 'Els òrgans que més adjudiquen', nOrg: 'Amb els contractes menors.', thOrgano: 'Òrgan',
    notaDoce: 'Cada adjudicació compta una vegada, el mes en què es publica per primer cop, encara que es torni a publicar quan se signa el contracte. En els acords marc compta l\'import màxim del lot, repartit entre les empreses que el guanyen, encara que després se\'n gasti menys. Els contractes menors són els de menys de 40.000 euros en obres i de 15.000 en serveis i subministraments; molts òrgans els publiquen de cop cada trimestre. Només s\'anomenen empreses i entitats, no persones. Cada mes, per separat: <a href="{i1}">import adjudicat</a>, <a href="{i2}">contractes menors</a>, <a href="{i3}">amb una sola oferta</a> i <a href="{i4}">per negociat sense publicitat</a>. El de cada ajuntament, a la fitxa del seu municipi.',
    fuenteDoce: ['Font: ', ', amb les plataformes autonòmiques que s\'hi agreguen. Càlcul propi.'],
    kContratos: 'Contractes públics', h2Licit: 'Les {n} licitacions que s\'han mogut més recentment',
    leadLicit: 'Cada vegada que una administració publica un contracte, tanca el termini o tria empresa, la licitació s\'actualitza a la Plataforma de Contractació. Aquestes són les últimes{desde}.', desdeF: ', des del {f}',
    mayor: ['La d\'import més alt entre elles: ', ', de {b}, per {x} sense impostos.'], ademas: ' A més, n\'hi ha {lista}.', enEstado: '{n} en estat «{s}»', y: ' i ',
    h2Adj: 'Qui s\'emporta els contractes', notaAdj: 'D\'aquestes {n} licitacions, {a} ja tenen adjudicatari, per {x} en total. No són tots els contractes de l\'any: només els últims que s\'han mogut.',
    fUnaAdj: 'Amb una sola oferta', fUnaAdjN: '{a} de {b} adjudicacions', fOfertas: 'Ofertes per contracte', fOfertasN: 'Mediana d\'empreses que s\'hi presenten',
    fRebaja: 'Rebaixa sobre el preu de sortida', fRebajaN: 'Mediana en {n} contractes', fImporte: 'Import adjudicat', fImporteN: 'En {n} licitacions, sense impostos',
    hGanan: 'Les empreses amb més import adjudicat', nGanan: 'Entre les últimes licitacions. Entre parèntesis, quants contractes.',
    hCompiten: 'Quantes empreses competeixen', nCompiten: 'Adjudicacions segons el nombre d\'ofertes rebudes.',
    ofertas: ['1 oferta', '2 ofertes', '3 ofertes', '4 o 5 ofertes', '6 o més'],
    fuenteAdj: 'Font: {s}. Càlcul propi sobre les últimes {n} licitacions. La rebaixa compara l\'import adjudicat amb el pressupost de sortida, sense impostos.', personas: ' {n} adjudicacions són a persones i no se\'n mostra el nom.',
    buscarSr: 'Cercar a les licitacions', placeholder: 'Cercar (els títols són en castellà): limpieza, ayuntamiento…', ariaEstado: 'Estat', todas: 'Totes', ariaOrden: 'Ordre', recientes: 'Més recents', mayorImporte: 'Import més alt',
    muestran: 'Es mostren les {a} més recents de {b}.', sinImporte: 'Sense import', verMas: 'Veure més licitacions',
    fuenteT: 'Font: {s}. Imports sense impostos. Només es guarden les licitacions més recents: no són totals de l\'any.',
    cuenta: 'Es mostren {a} de {b} licitacions{f}.', filtro: ' que compleixen el filtre', ninguna: 'Cap de les últimes licitacions no compleix aquest filtre.',
    hOrigen: 'D\'on surten aquestes dades', pOrigen: 'Es descarreguen cada nit dels dos registres oficials i es mostren sense retocar.',
    dtSub: 'Subvencions', ddSub: ['. Recull els ajuts que registren l\'Estat, les comunitats i els ens locals. ', '.'], condiciones: 'Condicions d\'ús de la font',
    dtCon: 'Contractes', ddCon: '. Publica les licitacions del sector públic estatal i de les administracions que la fan servir.',
    ddConP: [' L\'any de contractes surt dels seus ', 'fitxers mensuals de dades obertes', ', que inclouen les plataformes autonòmiques i els contractes menors.'],
    dtPer: 'Persones', ddPer: 'Aquest web només mostra empreses, entitats i administracions. Els ajuts concedits a persones no es republiquen.',
    dtLim: 'Límits', ddLim: 'Les xifres són les que cada administració ha registrat. Hi pot haver ajuts i contractes que encara no hi figurin o que es corregeixin després.',
    adjUna: 'Adjudicada a {w}{x}{o}', adjPor: ' per {x}', adjOferta1: ' · 1 oferta', adjOfertas: ' · {n} ofertes', adjPersona: 'una persona (no se\'n publica el nom)',
    adjLotes: 'Adjudicada en {n} lots{x} a {w}{mas}', adjMas: ' i {n} més',
  },
  gl: {
    title: 'Contratos públicos e subvencións en España',
    description: 'A quen subvenciona e que contrata o sector público en España: convocatorias de axudas por ano, as maiores subvencións e beneficiarios e as últimas licitacións, con datos de Facenda e da Plataforma de Contratación.',
    kicker: 'Contratos e subvencións · Actualizado o {f}', h1: ['Onde vai o ', 'diñeiro público', ''],
    lead: 'As axudas que conceden as administracións e os contratos que sacan a concurso, tal como os publican o Ministerio de Facenda e a Plataforma de Contratación do Sector Público.',
    pPorAno: 'Axudas por ano', pMayores: 'Maiores axudas do mes', pQuien: 'Quen recibe máis', pConv: 'Últimas convocatorias', pDoce: 'Un ano de contratos', pLicit: 'Licitacións', pAdj: 'Quen leva os contratos',
    kSub: 'Subvencións', h2Ano: '{n} convocatorias de axudas en {y}', masQue: 'Son un {g} máis ca en {y0}.', menosQue: 'Son un {g} menos ca en {y0}.',
    localShare: '{s} de cada 100 publícanas concellos, deputacións e outras entidades locais.',
    notaConv: 'Unha convocatoria é o anuncio dunha axuda, non a axuda concedida: pode repartirse entre miles de beneficiarios ou ir a un só. O reconto non di canto diñeiro se reparte.',
    fuente: 'Fonte: {s}.',
    thAno: 'Ano', thBarra: 'Total, en barra', thTotal: 'Total', thEstado: 'Estado', thCcaa: 'Comunidades', thLocal: 'Locais', hastaHoy: ' ata hoxe',
    notaTotal: 'O total inclúe ademais as convocatorias doutros organismos, que non aparecen nas tres columnas.',
    kMes: 'Últimos 30 días', h2Mayores: 'As maiores axudas dos últimos 30 días',
    leadMayores: 'A máis alta, de {x}, é para {b}. Só aparecen empresas, entidades e administracións: as axudas a persoas non se republican aquí.',
    fuenteMayores: 'Fonte: {s}. Concesións rexistradas entre o {a} e o {b}.', siguientes: 'Ver as {n} seguintes',
    kBen: 'Maiores beneficiarios', h2Ben: 'Quen recibe máis axudas cada ano', leadBen: 'As 20 entidades con máis axudas rexistradas, en millóns de euros. Os nomes van como os escribe a fonte.',
    ariaAno: 'Ano', notaBen: 'Na lista hai universidades, organismos e administracións porque tamén reciben fondos doutras administracións.', noTermina: 'O ano {y} non rematou.',
    fuenteBen: 'Fonte: {s}, grandes beneficiarios.',
    kRecien: 'Recén publicadas', h2Conv: 'As últimas convocatorias', leadConv: 'As {n} axudas máis recentes que rexistraron as administracións. Cada unha enlaza á súa ficha oficial, coas bases e os prazos.',
    portal: 'Buscar no portal oficial de subvencións',
    kDoce: 'Contratos públicos · de {a} a ', h2Doce: '{x} en contratos públicos nun ano',
    leadDoce: 'É o que suman, sen IVE, todos os contratos que adxudicaron as administracións, os seus organismos e as súas empresas nos doce últimos meses publicados: {n1} adxudicacións por {x1} e {n2} contratos menores por {x2}.',
    fAdj: 'Adxudicado (sen menores)', fAdjN: '{n} adxudicacións', fMen: 'Contratos menores', fMenN: '{n} contratos sen concurso', fUna: 'Cunha soa oferta', fUnaN: 'Das adxudicacións que din cantas houbo',
    hComo: 'Como se adxudica', nComo: 'Parte do importe adxudicado (sen menores) por procedemento.',
    hQuien: 'Quen contrata', nQuien: 'Parte de todo o importe, cos contratos menores, por tipo de administración.',
    hQue: 'Que se contrata', nQue: 'Parte de todo o importe, cos contratos menores, por tipo de contrato.', otrosTipos: 'Outros ({n} tipos)',
    hEmp: 'As empresas que máis se adxudican', nEmp: 'Cos contratos menores. Nos acordos marco con varias empresas por lote, o importe repártese a partes iguais.',
    thEmpresa: 'Empresa', thContratos: 'Contratos', thImporte: 'Importe', hOrg: 'Os órganos que máis adxudican', nOrg: 'Cos contratos menores.', thOrgano: 'Órgano',
    notaDoce: 'Cada adxudicación conta unha vez, no mes en que se publica por primeira vez, aínda que se volva publicar ao asinarse o contrato. Nos acordos marco conta o importe máximo do lote, repartido entre as empresas que o gañan, aínda que despois se gaste menos. Os contratos menores son os de menos de 40.000 euros en obras e de 15.000 en servizos e subministracións; moitos órganos publícanos de golpe cada trimestre. Só se nomean empresas e entidades, non persoas. Cada mes, por separado: <a href="{i1}">importe adxudicado</a>, <a href="{i2}">contratos menores</a>, <a href="{i3}">cunha soa oferta</a> e <a href="{i4}">por negociado sen publicidade</a>. O de cada concello, na ficha do seu municipio.',
    fuenteDoce: ['Fonte: ', ', coas plataformas autonómicas que se agregan a ela. Cálculo propio.'],
    kContratos: 'Contratos públicos', h2Licit: 'As {n} licitacións que se moveron máis recentemente',
    leadLicit: 'Cada vez que unha administración publica un contrato, pecha o prazo ou escolle empresa, a licitación actualízase na Plataforma de Contratación. Estas son as últimas{desde}.', desdeF: ', desde o {f}',
    mayor: ['A de maior importe entre elas: ', ', de {b}, por {x} sen impostos.'], ademas: ' Ademais hai {lista}.', enEstado: '{n} en estado «{s}»', y: ' e ',
    h2Adj: 'Quen leva os contratos', notaAdj: 'Desas {n} licitacións, {a} xa teñen adxudicatario, por {x} en total. Non son todos os contratos do ano: só os últimos que se moveron.',
    fUnaAdj: 'Cunha soa oferta', fUnaAdjN: '{a} de {b} adxudicacións', fOfertas: 'Ofertas por contrato', fOfertasN: 'Mediana de empresas que se presentan',
    fRebaja: 'Rebaixa sobre o prezo de saída', fRebajaN: 'Mediana en {n} contratos', fImporte: 'Importe adxudicado', fImporteN: 'En {n} licitacións, sen impostos',
    hGanan: 'As empresas con máis importe adxudicado', nGanan: 'Entre as últimas licitacións. Entre parénteses, cantos contratos.',
    hCompiten: 'Cantas empresas compiten', nCompiten: 'Adxudicacións segundo o número de ofertas recibidas.',
    ofertas: ['1 oferta', '2 ofertas', '3 ofertas', '4 ou 5 ofertas', '6 ou máis'],
    fuenteAdj: 'Fonte: {s}. Cálculo propio sobre as últimas {n} licitacións. A rebaixa compara o importe adxudicado co orzamento de saída, sen impostos.', personas: ' {n} adxudicacións son a persoas e non se mostra o seu nome.',
    buscarSr: 'Buscar nas licitacións', placeholder: 'Buscar (os títulos están en castelán): limpieza, ayuntamiento…', ariaEstado: 'Estado', todas: 'Todas', ariaOrden: 'Orde', recientes: 'Máis recentes', mayorImporte: 'Maior importe',
    muestran: 'Móstranse as {a} máis recentes de {b}.', sinImporte: 'Sen importe', verMas: 'Ver máis licitacións',
    fuenteT: 'Fonte: {s}. Importes sen impostos. Só se gardan as licitacións máis recentes: non son totais do ano.',
    cuenta: 'Móstranse {a} de {b} licitacións{f}.', filtro: ' que cumpren o filtro', ninguna: 'Ningunha das últimas licitacións cumpre ese filtro.',
    hOrigen: 'De onde saen estes datos', pOrigen: 'Descárganse cada noite dos dous rexistros oficiais e móstranse sen retocar.',
    dtSub: 'Subvencións', ddSub: ['. Recolle as axudas que rexistran o Estado, as comunidades e as entidades locais. ', '.'], condiciones: 'Condicións de uso da fonte',
    dtCon: 'Contratos', ddCon: '. Publica as licitacións do sector público estatal e das administracións que a usan.',
    ddConP: [' O ano de contratos sae dos seus ', 'ficheiros mensuais de datos abertos', ', que inclúen as plataformas autonómicas e os contratos menores.'],
    dtPer: 'Persoas', ddPer: 'Esta web só mostra empresas, entidades e administracións. As axudas concedidas a persoas non se republican.',
    dtLim: 'Límites', ddLim: 'As cifras son as que cada administración rexistrou. Pode haber axudas e contratos que aínda non figuren ou que se corrixan despois.',
    adjUna: 'Adxudicada a {w}{x}{o}', adjPor: ' por {x}', adjOferta1: ' · 1 oferta', adjOfertas: ' · {n} ofertas', adjPersona: 'unha persoa (non se publica o nome)',
    adjLotes: 'Adxudicada en {n} lotes{x} a {w}{mas}', adjMas: ' e {n} máis',
  },
  eu: {
    title: 'Kontratu publikoak eta diru-laguntzak Espainian',
    description: 'Espainiako sektore publikoak nori ematen dion diru-laguntza eta zer kontratatzen duen: laguntza-deialdiak urteka, diru-laguntza eta onuradun handienak eta azken lizitazioak, Ogasunaren eta Kontratazio Plataformaren datuekin.',
    kicker: 'Kontratuak eta diru-laguntzak · Eguneratze-data: {f}', h1: ['Nora doa ', 'diru publikoa', '?'],
    lead: 'Administrazioek ematen dituzten laguntzak eta lehiaketara ateratzen dituzten kontratuak, Ogasun Ministerioak eta Sektore Publikoko Kontratazio Plataformak argitaratzen dituzten bezala.',
    pPorAno: 'Laguntzak urteka', pMayores: 'Hilabeteko laguntza handienak', pQuien: 'Nork jasotzen du gehien', pConv: 'Azken deialdiak', pDoce: 'Urtebeteko kontratuak', pLicit: 'Lizitazioak', pAdj: 'Nork eramaten ditu kontratuak',
    kSub: 'Diru-laguntzak', h2Ano: 'Laguntza-deialdiak, {y}: {n}', masQue: '{g} gehiago dira; erreferentzia: {y0}.', menosQue: '{g} gutxiago dira; erreferentzia: {y0}.',
    localShare: '100etik {s} udalek, foru- eta probintzia-aldundiek eta beste toki-erakunde batzuek argitaratzen dituzte.',
    notaConv: 'Deialdia laguntza baten iragarkia da, ez emandako laguntza: milaka onuradunen artean bana daiteke edo bakar batentzat izan. Zenbaketak ez du esaten zenbat diru banatzen den.',
    fuente: 'Iturria: {s}.',
    thAno: 'Urtea', thBarra: 'Guztira, barran', thTotal: 'Guztira', thEstado: 'Estatua', thCcaa: 'Erkidegoak', thLocal: 'Tokikoak', hastaHoy: ' gaur arte',
    notaTotal: 'Guztizkoan beste organismo batzuen deialdiak ere badaude, hiru zutabeetan agertzen ez direnak.',
    kMes: 'Azken 30 egunak', h2Mayores: 'Azken 30 egunetako laguntza handienak',
    leadMayores: 'Handiena ({x}) honentzat da: {b}. Enpresak, erakundeak eta administrazioak bakarrik agertzen dira: pertsonei emandako laguntzak ez dira hemen berriro argitaratzen.',
    fuenteMayores: 'Iturria: {s}. Erregistratutako emakidak, tartea: {a} – {b}.', siguientes: 'Ikusi hurrengoak ({n})',
    kBen: 'Onuradun handienak', h2Ben: 'Nork jasotzen ditu laguntza gehien urtero', leadBen: 'Laguntza gehien erregistratuta dituzten 20 erakundeak, milioi eurotan. Izenak iturriak idazten dituen bezala doaz.',
    ariaAno: 'Urtea', notaBen: 'Zerrendan unibertsitateak, organismoak eta administrazioak daude, beste administrazio batzuen funtsak ere jasotzen dituztelako.', noTermina: 'Urte hau ez da amaitu: {y}.',
    fuenteBen: 'Iturria: {s}, onuradun handiak.',
    kRecien: 'Argitaratu berriak', h2Conv: 'Azken deialdiak', leadConv: 'Administrazioek erregistratu dituzten laguntza berrienak: {n}. Bakoitzak bere fitxa ofizialera darama, oinarriekin eta epeekin.',
    portal: 'Bilatu diru-laguntzen atari ofizialean',
    kDoce: 'Kontratu publikoak · {a} – ', h2Doce: 'Kontratu publikoak urtebetean: {x}',
    leadDoce: 'Hori da administrazioek, haien organismoek eta enpresek argitaratutako azken hamabi hilabeteetan esleitutako kontratu guztien batura, BEZik gabe: {n1} esleipen ({x1}) eta {n2} kontratu txiki ({x2}).',
    fAdj: 'Esleitua (txikiak kanpo)', fAdjN: 'Esleipenak: {n}', fMen: 'Kontratu txikiak', fMenN: 'Lehiaketarik gabeko kontratuak: {n}', fUna: 'Eskaintza bakarrarekin', fUnaN: 'Zenbat eskaintza egon ziren esaten duten esleipenetatik',
    hComo: 'Nola esleitzen den', nComo: 'Esleitutako zenbatekoaren zatia (txikiak kanpo), prozeduraren arabera.',
    hQuien: 'Nork kontratatzen du', nQuien: 'Zenbateko osoaren zatia, kontratu txikiekin, administrazio motaren arabera.',
    hQue: 'Zer kontratatzen den', nQue: 'Zenbateko osoaren zatia, kontratu txikiekin, kontratu motaren arabera.', otrosTipos: 'Beste batzuk ({n} mota)',
    hEmp: 'Esleipen gehien jasotzen dituzten enpresak', nEmp: 'Kontratu txikiekin. Lote bakoitzeko enpresa batzuk dituzten esparru-akordioetan, zenbatekoa zati berdinetan banatzen da.',
    thEmpresa: 'Enpresa', thContratos: 'Kontratuak', thImporte: 'Zenbatekoa', hOrg: 'Gehien esleitzen duten organoak', nOrg: 'Kontratu txikiekin.', thOrgano: 'Organoa',
    notaDoce: 'Esleipen bakoitza behin zenbatzen da, lehen aldiz argitaratzen den hilabetean, kontratua sinatzean berriro argitaratu arren. Esparru-akordioetan lotearen gehieneko zenbatekoa zenbatzen da, irabazten duten enpresen artean banatuta, gero gutxiago gastatu arren. Kontratu txikiak obretan 40.000 euro baino gutxiagokoak dira, eta zerbitzu eta hornikuntzetan 15.000 baino gutxiagokoak; organo askok hiru hilean behin argitaratzen dituzte denak batera. Enpresak eta erakundeak bakarrik izendatzen dira, ez pertsonak. Hilabetez hilabete, bereiz: <a href="{i1}">esleitutako zenbatekoa</a>, <a href="{i2}">kontratu txikiak</a>, <a href="{i3}">eskaintza bakarrarekin</a> eta <a href="{i4}">publizitaterik gabeko negoziatu bidez</a>. Udal bakoitzarena, bere udalerriaren fitxan.',
    fuenteDoce: ['Iturria: ', ', hari gehitzen zaizkion erkidegoetako plataformekin. Kalkulu propioa.'],
    kContratos: 'Kontratu publikoak', h2Licit: 'Azkenaldian mugitu diren lizitazioak: {n}',
    leadLicit: 'Administrazio batek kontratu bat argitaratzen duen, epea ixten duen edo enpresa aukeratzen duen bakoitzean, lizitazioa Kontratazio Plataforman eguneratzen da. Hauek dira azkenak{desde}.', desdeF: ' (noiztik: {f})',
    mayor: ['Haien artean zenbateko handiena duena: ', '. Organoa: {b}. Zenbatekoa, zergarik gabe: {x}.'], ademas: ' Gainera: {lista}.', enEstado: '{n} «{s}» egoeran', y: ' eta ',
    h2Adj: 'Nork eramaten ditu kontratuak', notaAdj: 'Lizitazio horietatik ({n}), {a} esleituta daude jada, guztira {x}. Ez dira urteko kontratu guztiak: mugitu diren azkenak bakarrik.',
    fUnaAdj: 'Eskaintza bakarrarekin', fUnaAdjN: '{a} / {b} esleipen', fOfertas: 'Eskaintzak kontratuko', fOfertasN: 'Aurkezten diren enpresen mediana',
    fRebaja: 'Irteera-prezioaren gaineko beherapena', fRebajaN: 'Mediana, {n} kontratutan', fImporte: 'Esleitutako zenbatekoa', fImporteN: 'Lizitazioak: {n}, zergarik gabe',
    hGanan: 'Esleitutako zenbateko handiena duten enpresak', nGanan: 'Azken lizitazioen artean. Parentesi artean, zenbat kontratu.',
    hCompiten: 'Zenbat enpresa lehiatzen diren', nCompiten: 'Esleipenak, jasotako eskaintza kopuruaren arabera.',
    ofertas: ['Eskaintza 1', '2 eskaintza', '3 eskaintza', '4 edo 5 eskaintza', '6 edo gehiago'],
    fuenteAdj: 'Iturria: {s}. Kalkulu propioa, azken lizitazioen gainean ({n}). Beherapenak esleitutako zenbatekoa irteera-aurrekontuarekin alderatzen du, zergarik gabe.', personas: ' Pertsonei egindako esleipenak: {n}; ez da haien izena erakusten.',
    buscarSr: 'Bilatu lizitazioetan', placeholder: 'Bilatu (izenburuak gaztelaniaz daude): limpieza, ayuntamiento…', ariaEstado: 'Egoera', todas: 'Denak', ariaOrden: 'Ordena', recientes: 'Berrienak', mayorImporte: 'Zenbateko handiena',
    muestran: 'Berrienak erakusten dira: {a} / {b}.', sinImporte: 'Zenbatekorik ez', verMas: 'Ikusi lizitazio gehiago',
    fuenteT: 'Iturria: {s}. Zenbatekoak zergarik gabe. Lizitazio berrienak bakarrik gordetzen dira: ez dira urteko guztizkoak.',
    cuenta: 'Lizitazioak: {a} / {b}{f}.', filtro: ' (iragazkia betetzen dutenak)', ninguna: 'Azken lizitazioetako batek ere ez du iragazki hori betetzen.',
    hOrigen: 'Nondik datozen datu hauek', pOrigen: 'Gauero deskargatzen dira bi erregistro ofizialetatik, eta ukitu gabe erakusten dira.',
    dtSub: 'Diru-laguntzak', ddSub: ['. Estatuak, erkidegoek eta toki-erakundeek erregistratzen dituzten laguntzak biltzen ditu. ', '.'], condiciones: 'Iturriaren erabilera-baldintzak',
    dtCon: 'Kontratuak', ddCon: '. Estatuko sektore publikoaren eta hura erabiltzen duten administrazioen lizitazioak argitaratzen ditu.',
    ddConP: [' Urtebeteko kontratuak bere ', 'datu irekien hileko fitxategietatik', ' ateratzen dira; erkidegoetako plataformak eta kontratu txikiak barne hartzen dituzte.'],
    dtPer: 'Pertsonak', ddPer: 'Webgune honek enpresak, erakundeak eta administrazioak bakarrik erakusten ditu. Pertsonei emandako laguntzak ez dira berriro argitaratzen.',
    dtLim: 'Mugak', ddLim: 'Zifrak administrazio bakoitzak erregistratu dituenak dira. Baliteke laguntza eta kontratu batzuk oraindik ez agertzea edo geroago zuzentzea.',
    adjUna: 'Esleipenduna: {w}{x}{o}', adjPor: ' · {x}', adjOferta1: ' · eskaintza 1', adjOfertas: ' · {n} eskaintza', adjPersona: 'pertsona bat (izena ez da argitaratzen)',
    adjLotes: 'Esleitua, {n} lotetan{x}: {w}{mas}', adjMas: ' eta beste {n}',
  },
};
