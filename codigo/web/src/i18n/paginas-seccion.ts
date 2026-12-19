// Las páginas de sección (empleo, economía, precios…) en inglés, catalán, gallego y euskera (fase 2 de «traducir la
// web», 15-12-2026): su dirección en cada lengua, la entradilla, el titular con la cifra y los rótulos de bloques,
// listas de barras y gráficas de src/lib/section-pages.ts, que aquí se traducen por su texto en castellano. Cada
// lista va en el orden [en, ca, gl, eu]. Traducción hecha a mano, sin IA en la compilación ni en la web. La prueba
// web/scripts/traducciones.test.mjs falla si un rótulo nuevo de section-pages.ts no está aquí.
import type { Idioma } from './unidades';

type Cuatro = [string, string, string, string];

/** Las secciones con página en las otras lenguas, en el orden de la portada, y su dirección en cada una. */
export const RUTAS_SECCION: Record<string, Cuatro> = {
  'empleo': ['jobs', 'ocupacio', 'emprego', 'enplegua'],
  'economia': ['economy', 'economia', 'economia', 'ekonomia'],
  'precios': ['prices', 'preus', 'prezos', 'prezioak'],
  'vivienda': ['housing', 'habitatge', 'vivenda', 'etxebizitza'],
  'cuentas-publicas': ['public-finances', 'comptes-publics', 'contas-publicas', 'kontu-publikoak'],
  'mercados': ['markets', 'mercats', 'mercados', 'merkatuak'],
  'empresas-hogares': ['business-and-households', 'empreses-i-llars', 'empresas-e-fogares', 'enpresak-eta-etxeak'],
  'demografia': ['population', 'poblacio', 'poboacion', 'biztanleria'],
  'desigualdad': ['inequality', 'desigualtat', 'desigualdade', 'desberdintasuna'],
  'servicios-publicos': ['public-services', 'serveis-publics', 'servizos-publicos', 'zerbitzu-publikoak'],
  'infraestructuras': ['infrastructure', 'infraestructures', 'infraestruturas', 'azpiegiturak'],
  'energia-clima': ['energy-and-climate', 'energia-i-clima', 'enerxia-e-clima', 'energia-eta-klima'],
};

/** La entradilla de cada sección (la de src/lib/sections.ts). */
export const LEAD_SECCION: Record<string, Cuatro> = {
  'empleo': ['How many people work, how many are looking for a job and how much they earn.', 'Quanta gent treballa, quanta busca feina i quant es cobra.', 'Canta xente traballa, canta busca traballo e canto se cobra.', 'Zenbat jendek egiten duen lan, zenbatek bilatzen duen lana eta zenbat kobratzen den.'],
  'economia': ['How much the country produces and how it is doing compared with Europe.', 'Quant produeix el país i com evoluciona davant d\'Europa.', 'Canto produce o país e como evoluciona fronte a Europa.', 'Zenbat ekoizten duen herrialdeak eta nola doan Europarekin alderatuta.'],
  'precios': ['The cost of living: inflation, what goes up and what goes down, the basket of basics and fuel.', 'El que costa viure: la inflació, què puja i què baixa, la cistella de bàsics i els carburants.', 'O que custa vivir: a inflación, que sobe e que baixa, a cesta de básicos e os carburantes.', 'Bizitzeak zenbat balio duen: inflazioa, zer igotzen eta zer jaisten den, oinarrizko saskia eta erregaiak.'],
  'vivienda': ['Buying, renting and building: prices, mortgages, sales and what it takes to afford a home.', 'Comprar, llogar i construir: preus, hipoteques, compravendes i el que costa accedir a un habitatge.', 'Comprar, alugar e construír: prezos, hipotecas, compravendas e o que custa acceder a unha vivenda.', 'Erosi, alokatu eta eraiki: prezioak, hipotekak, salerosketak eta etxebizitza bat eskuratzeak zenbat balio duen.'],
  'cuentas-publicas': ['What the State takes in, spends and owes.', 'El que l\'Estat ingressa, gasta i deu.', 'O que o Estado ingresa, gasta e debe.', 'Estatuak zer jasotzen, gastatzen eta zor duen.'],
  'mercados': ['Interest rates, banks, government debt, the stock market and the euro.', 'Els tipus d\'interès, els bancs, el deute de l\'Estat, la borsa i l\'euro.', 'Os tipos de xuro, os bancos, a débeda do Estado, a bolsa e o euro.', 'Interes-tasak, bankuak, Estatuaren zorra, burtsa eta euroa.'],
  'empresas-hogares': ['The economy up close: businesses, what households save and spend, and tourism.', 'L\'economia de prop: les empreses, el que estalvien i gasten les llars i el turisme.', 'A economía de preto: as empresas, o que aforran e gastan os fogares e o turismo.', 'Ekonomia gertutik: enpresak, etxeek aurrezten eta gastatzen dutena eta turismoa.'],
  'demografia': ['How many we are, how many are born, how many arrive and how long we live.', 'Quants som, quants neixen, quants arriben i quant vivim.', 'Cantos somos, cantos nacen, cantos chegan e canto vivimos.', 'Zenbat garen, zenbat jaiotzen diren, zenbat etortzen diren eta zenbat bizi garen.'],
  'desigualdad': ['Poverty, income and how wealth is shared out.', 'Pobresa, renda i repartiment de la riquesa.', 'Pobreza, renda e reparto da riqueza.', 'Pobrezia, errenta eta aberastasunaren banaketa.'],
  'servicios-publicos': ['Health, education, justice and security.', 'Sanitat, educació, justícia i seguretat.', 'Sanidade, educación, xustiza e seguridade.', 'Osasuna, hezkuntza, justizia eta segurtasuna.'],
  'infraestructuras': ['How much is invested in roads and railways, how much of it is actually carried out and how many people use public transport, airports and ports.', 'Quant s\'inverteix en carreteres i ferrocarril, quant se n\'acaba executant i quanta gent fa servir el transport públic, els aeroports i els ports.', 'Canto se inviste en estradas e ferrocarril, canto se acaba executando e canta xente usa o transporte público, os aeroportos e os portos.', 'Zenbat inbertitzen den errepideetan eta trenbidean, zenbat gauzatzen den azkenean eta zenbat jendek erabiltzen dituen garraio publikoa, aireportuak eta portuak.'],
  'energia-clima': ['What electricity is generated with and what it costs, the water in reservoirs and in the tap, waste and recycling, emissions and dependence on imports.', 'Amb què es produeix l\'electricitat i el que costa, l\'aigua dels embassaments i la de l\'aixeta, les escombraries i el reciclatge, les emissions i la dependència de l\'exterior.', 'Con que se produce a electricidade e o que custa, a auga dos encoros e a da billa, o lixo e a reciclaxe, as emisións e a dependencia do exterior.', 'Zerekin sortzen den elektrizitatea eta zenbat balio duen, urtegietako eta txorrotako ura, zaborra eta birziklatzea, isurketak eta kanpoarekiko mendekotasuna.'],
};

/** Lo que hace falta para escribir un titular: la cifra, la de hace un año, el periodo ya escrito y el formato de número. */
export interface CtxL { v: number; prev: number | null; period: string; n: (v: number, dec: number) => string }
type Titular = (c: CtxL) => [string, string, string];

const pctL = (l: Idioma, s: string) => (l === 'en' ? `${s}%` : l === 'eu' ? `% ${s}` : `${s} %`);
const PUNTO: Record<Idioma, [string, string]> = { en: ['point', 'points'], ca: ['punt', 'punts'], gl: ['punto', 'puntos'], eu: ['puntu', 'puntu'] };
/** «, 0.27 points lower than a year ago», «, 0,27 punts menys que fa un any», « (duela urtebete baino 0,27 puntu gutxiago)». */
function puntos(l: Idioma, c: CtxL, dec: number, arriba = false): string {
  if (c.prev === null) return '';
  const d = c.v - c.prev;
  if (Math.abs(d) < 0.5 * 10 ** -dec) return { en: ', the same as a year ago', ca: ', igual que fa un any', gl: ', igual que hai un ano', eu: ' (duela urtebeteko berbera)' }[l];
  const q = `${c.n(Math.abs(d), dec)} ${PUNTO[l][Math.abs(d) === 1 ? 0 : 1]}`;
  const up = d > 0;
  if (arriba) {
    return {
      en: `, ${q} ${up ? 'above' : 'below'} the level of a year ago`,
      ca: `, ${q} ${up ? 'per sobre' : 'per sota'} del de fa un any`,
      gl: `, ${q} ${up ? 'por riba' : 'por baixo'} do de hai un ano`,
      eu: ` (duela urtebete baino ${q} ${up ? 'gorago' : 'beherago'})`,
    }[l];
  }
  return {
    en: `, ${q} ${up ? 'higher' : 'lower'} than a year ago`,
    ca: `, ${q} ${up ? 'més' : 'menys'} que fa un any`,
    gl: `, ${q} ${up ? 'máis' : 'menos'} que hai un ano`,
    eu: ` (duela urtebete baino ${q} ${up ? 'gehiago' : 'gutxiago'})`,
  }[l];
}
/** «, 3.2% more than a year earlier», en porcentaje de cambio. */
function cambio(l: Idioma, c: CtxL): string {
  if (c.prev === null || c.prev === 0) return '';
  const d = ((c.v - c.prev) / Math.abs(c.prev)) * 100;
  if (Math.abs(d) < 0.05) return { en: ', the same as a year earlier', ca: ', el mateix que un any abans', gl: ', o mesmo que un ano antes', eu: ' (urtebete lehenagoko berbera)' }[l];
  const q = pctL(l, c.n(Math.abs(d), 1));
  const up = d > 0;
  return {
    en: `, ${q} ${up ? 'more' : 'fewer'} than a year earlier`,
    ca: `, un ${q} ${up ? 'més' : 'menys'} que un any abans`,
    gl: `, un ${q} ${up ? 'máis' : 'menos'} que un ano antes`,
    eu: ` (urtebete lehenago baino ${q} ${up ? 'gehiago' : 'gutxiago'})`,
  }[l];
}

/** El titular de cada sección en tres trozos: antes de la cifra, la cifra (que se resalta) y después. Solo dice el dato. */
export const TITULAR_SECCION: Record<string, Record<Idioma, Titular>> = {
  'empleo': {
    en: (c) => ['Unemployment stands at ', pctL('en', c.n(c.v, 2)), puntos('en', c, 2)],
    ca: (c) => ['L\'atur és del ', pctL('ca', c.n(c.v, 2)), puntos('ca', c, 2)],
    gl: (c) => ['O paro está no ', pctL('gl', c.n(c.v, 2)), puntos('gl', c, 2)],
    eu: (c) => ['Langabezia-tasa: ', pctL('eu', c.n(c.v, 2)), puntos('eu', c, 2)],
  },
  'economia': {
    en: (c) => [c.v >= 0 ? 'The economy grows ' : 'The economy shrinks ', pctL('en', c.n(Math.abs(c.v), 1)), ' in a year'],
    ca: (c) => [c.v >= 0 ? 'L\'economia creix un ' : 'L\'economia cau un ', pctL('ca', c.n(Math.abs(c.v), 1)), ' en un any'],
    gl: (c) => [c.v >= 0 ? 'A economía crece un ' : 'A economía cae un ', pctL('gl', c.n(Math.abs(c.v), 1)), ' nun ano'],
    eu: (c) => [c.v >= 0 ? 'Ekonomiaren hazkundea urtebetean: ' : 'Ekonomiaren beherakada urtebetean: ', pctL('eu', c.n(Math.abs(c.v), 1)), ''],
  },
  'empresas-hogares': {
    en: (c) => ['', c.n(c.v, 0), ` new companies were set up (${c.period})${cambio('en', c)}`],
    ca: (c) => ['Es van crear ', c.n(c.v, 0), ` empreses (${c.period})${cambio('ca', c)}`],
    gl: (c) => ['Creáronse ', c.n(c.v, 0), ` empresas (${c.period})${cambio('gl', c)}`],
    eu: (c) => [`Sortutako enpresak (${c.period}): `, c.n(c.v, 0), cambio('eu', c)],
  },
  'precios': {
    en: (c) => [c.v >= 0 ? 'Prices rise ' : 'Prices fall ', pctL('en', c.n(Math.abs(c.v), 1)), ' in a year'],
    ca: (c) => [c.v >= 0 ? 'Els preus pugen un ' : 'Els preus baixen un ', pctL('ca', c.n(Math.abs(c.v), 1)), ' en un any'],
    gl: (c) => [c.v >= 0 ? 'Os prezos soben un ' : 'Os prezos baixan un ', pctL('gl', c.n(Math.abs(c.v), 1)), ' nun ano'],
    eu: (c) => [c.v >= 0 ? 'Prezioen igoera urtebetean: ' : 'Prezioen jaitsiera urtebetean: ', pctL('eu', c.n(Math.abs(c.v), 1)), ''],
  },
  'cuentas-publicas': {
    en: (c) => ['Public debt stands at ', pctL('en', c.n(c.v, 1)), ` of GDP${puntos('en', c, 1)}`],
    ca: (c) => ['El deute públic equival al ', pctL('ca', c.n(c.v, 1)), ` del PIB${puntos('ca', c, 1)}`],
    gl: (c) => ['A débeda pública equivale ao ', pctL('gl', c.n(c.v, 1)), ` do PIB${puntos('gl', c, 1)}`],
    eu: (c) => ['Zor publikoa, BPGaren gainean: ', pctL('eu', c.n(c.v, 1)), puntos('eu', c, 1)],
  },
  'mercados': {
    en: (c) => ['Euribor stands at ', pctL('en', c.n(c.v, 3)), puntos('en', c, 2, true)],
    ca: (c) => ['L\'euríbor és del ', pctL('ca', c.n(c.v, 3)), puntos('ca', c, 2, true)],
    gl: (c) => ['O euríbor está no ', pctL('gl', c.n(c.v, 3)), puntos('gl', c, 2, true)],
    eu: (c) => ['Euriborra: ', pctL('eu', c.n(c.v, 3)), puntos('eu', c, 2, true)],
  },
  'demografia': {
    en: (c) => ['', `${c.n(c.v / 1e6, 1)} million`, ` people live in Spain${c.prev === null ? '' : `, ${c.n(Math.abs(c.v - c.prev), 0)} ${c.v >= c.prev ? 'more' : 'fewer'} than a year ago`}`],
    ca: (c) => ['A Espanya hi viuen ', `${c.n(c.v / 1e6, 1)} milions`, ` de persones${c.prev === null ? '' : `, ${c.n(Math.abs(c.v - c.prev), 0)} ${c.v >= c.prev ? 'més' : 'menys'} que fa un any`}`],
    gl: (c) => ['En España viven ', `${c.n(c.v / 1e6, 1)} millóns`, ` de persoas${c.prev === null ? '' : `, ${c.n(Math.abs(c.v - c.prev), 0)} ${c.v >= c.prev ? 'máis' : 'menos'} que hai un ano`}`],
    eu: (c) => ['Espainiako biztanleak: ', `${c.n(c.v / 1e6, 1)} milioi`, c.prev === null ? '' : ` (duela urtebete baino ${c.n(Math.abs(c.v - c.prev), 0)} ${c.v >= c.prev ? 'gehiago' : 'gutxiago'})`],
  },
  'desigualdad': {
    en: (c) => ['', pctL('en', c.n(c.v, 1)), ' of the population is at risk of poverty or social exclusion'],
    ca: (c) => ['El ', pctL('ca', c.n(c.v, 1)), ' de la població és en risc de pobresa o exclusió'],
    gl: (c) => ['O ', pctL('gl', c.n(c.v, 1)), ' da poboación está en risco de pobreza ou exclusión'],
    eu: (c) => ['Pobrezia- edo bazterketa-arriskuan dagoen biztanleria: ', pctL('eu', c.n(c.v, 1)), ''],
  },
  'servicios-publicos': {
    en: (c) => ['Waiting for an operation in the public health system takes ', `${c.n(c.v, 0)} days`, ' on average'],
    ca: (c) => ['Per operar-se a la sanitat pública cal esperar ', `${c.n(c.v, 0)} dies`, ' de mitjana'],
    gl: (c) => ['Para operarse na sanidade pública agárdanse ', `${c.n(c.v, 0)} días`, ' de media'],
    eu: (c) => ['Osasun publikoan ebakuntza egiteko batez besteko itxaronaldia: ', `${c.n(c.v, 0)} egun`, ''],
  },
  'infraestructuras': {
    en: (c) => ['Public investment stands at ', pctL('en', c.n(c.v, 1)), ` of GDP${puntos('en', c, 1)}`],
    ca: (c) => ['La inversió pública equival al ', pctL('ca', c.n(c.v, 1)), ` del PIB${puntos('ca', c, 1)}`],
    gl: (c) => ['O investimento público equivale ao ', pctL('gl', c.n(c.v, 1)), ` do PIB${puntos('gl', c, 1)}`],
    eu: (c) => ['Inbertsio publikoa, BPGaren gainean: ', pctL('eu', c.n(c.v, 1)), puntos('eu', c, 1)],
  },
  'energia-clima': {
    en: (c) => ['', pctL('en', c.n(c.v, 1)), ' of the energy consumed is renewable'],
    ca: (c) => ['El ', pctL('ca', c.n(c.v, 1)), ' de l\'energia que es consumeix és renovable'],
    gl: (c) => ['O ', pctL('gl', c.n(c.v, 1)), ' da enerxía que se consome é renovable'],
    eu: (c) => ['Kontsumitzen den energia berriztagarria: ', pctL('eu', c.n(c.v, 1)), ''],
  },
};

/** Rótulos de bloques, listas de barras y gráficas de section-pages.ts, por su texto en castellano. */
export const TEXTOS_SECCION: Record<string, Cuatro> = {
  // Empleo
  'Paro': ['Unemployment', 'Atur', 'Paro', 'Langabezia'],
  'El paro registrado, por nivel de estudios': ['Registered unemployment by level of education', 'L\'atur registrat, per nivell d\'estudis', 'O paro rexistrado, por nivel de estudos', 'Erregistratutako langabezia, ikasketa-mailaren arabera'],
  'El paro registrado, por sexo, edad y sector': ['Registered unemployment by sex, age and sector', 'L\'atur registrat, per sexe, edat i sector', 'O paro rexistrado, por sexo, idade e sector', 'Erregistratutako langabezia, sexuaren, adinaren eta sektorearen arabera'],
  'Bosques y daños del clima': ['Forests and climate damage', 'Boscos i danys del clima', 'Montes e danos do clima', 'Basoak eta klimaren kalteak'],
  'El paro según los estudios': ['Unemployment by level of education', 'L\'atur segons els estudis', 'O paro segundo os estudos', 'Langabezia ikasketen arabera'],
  'El paro según la nacionalidad': ['Unemployment by nationality', 'L\'atur segons la nacionalitat', 'O paro segundo a nacionalidade', 'Langabezia nazionalitatearen arabera'],
  'Activos, parados e inactivos': ['Active, unemployed and inactive', 'Actius, aturats i inactius', 'Activos, parados e inactivos', 'Aktiboak, langabeak eta inaktiboak'],
  'Jornada': ['Working hours', 'Jornada', 'Xornada', 'Lanaldia'],
  'Afiliación por sector, contrato y edad': ['Registered workers by sector, contract and age', 'Afiliació per sector, contracte i edat', 'Afiliación por sector, contrato e idade', 'Afiliazioa sektorearen, kontratuaren eta adinaren arabera'],
  'Trabajadores extranjeros': ['Foreign workers', 'Treballadors estrangers', 'Traballadores estranxeiros', 'Langile atzerritarrak'],
  'Bajas de afiliación por causa': ['Registration exits by cause', 'Baixes d\'afiliació per causa', 'Baixas de afiliación por causa', 'Afiliazio-bajak arrazoiaren arabera'],
  'Trabajo': ['Employment', 'Feina', 'Traballo', 'Lana'],
  'Contratos y despidos': ['Contracts and dismissals', 'Contractes i acomiadaments', 'Contratos e despedimentos', 'Kontratuak eta kaleratzeak'],
  'Demandantes de empleo': ['Jobseekers', 'Demandants d\'ocupació', 'Demandantes de emprego', 'Enplegu-eskatzaileak'],
  'Contratos por modalidad y jornada': ['Contracts by type and working time', 'Contractes per modalitat i jornada', 'Contratos por modalidade e xornada', 'Kontratuak, modalitatearen eta lanaldiaren arabera'],
  'Oficinas de empleo: altas, bajas, puestos y colocaciones': ['Employment offices: registrations, deregistrations, vacancies and placements', 'Oficines d\'ocupació: altes, baixes, llocs i col·locacions', 'Oficinas de emprego: altas, baixas, postos e colocacións', 'Enplegu-bulegoak: altak, bajak, lanpostuak eta laneratzeak'],
  'Salarios': ['Wages', 'Salaris', 'Salarios', 'Soldatak'],
  'Días cotizados': ['Days contributed', 'Dies cotitzats', 'Días cotizados', 'Kotizatutako egunak'],
  'Bases de cotización por contrato, grupo y actividad': ['Contribution bases by contract, group and activity', 'Bases de cotització per contracte, grup i activitat', 'Bases de cotización por contrato, grupo e actividade', 'Kotizazio-oinarriak kontratuaren, taldearen eta jardueraren arabera'],
  'Cultura, deporte y economía social': ['Culture, sport and the social economy', 'Cultura, esport i economia social', 'Cultura, deporte e economía social', 'Kultura, kirola eta gizarte-ekonomia'],
  'Economía y medio ambiente': ['Economy and the environment', 'Economia i medi ambient', 'Economía e medio ambiente', 'Ekonomia eta ingurumena'],
  'Personas con discapacidad': ['People with disabilities', 'Persones amb discapacitat', 'Persoas con discapacidade', 'Desgaitasuna duten pertsonak'],
  'Huelgas': ['Strikes', 'Vagues', 'Folgas', 'Grebak'],
  'Bajas por enfermedad o accidente': ['Sick leave', 'Baixes per malaltia o accident', 'Baixas por enfermidade ou accidente', 'Gaixotasun edo istripuagatiko bajak'],
  'Accidentes de trabajo': ['Workplace accidents', 'Accidents de treball', 'Accidentes de traballo', 'Lan-istripuak'],
  'Quién cobra el paro': ['Who receives unemployment benefit', 'Qui cobra l\'atur', 'Quen cobra o paro', 'Nork kobratzen duen langabezia-saria'],
  'El paro, según quién': ['Unemployment, by who', 'L\'atur, segons qui', 'O paro, segundo quen', 'Langabezia, nor den kontuan hartuta'],
  'Tasa de paro por sexo y por edad, frente a la del conjunto.': ['Unemployment rate by sex and age, compared with the overall rate.', 'Taxa d\'atur per sexe i per edat, davant la del conjunt.', 'Taxa de paro por sexo e por idade, fronte á do conxunto.', 'Langabezia-tasa sexuaren eta adinaren arabera, guztizkoarekin alderatuta.'],
  'Total': ['Total', 'Total', 'Total', 'Guztira'],
  'Hombres': ['Men', 'Homes', 'Homes', 'Gizonak'],
  'Mujeres': ['Women', 'Dones', 'Mulleres', 'Emakumeak'],
  'Menores de 25 años': ['Under 25', 'Menors de 25 anys', 'Menores de 25 anos', '25 urtetik beherakoak'],
  'De 25 a 54 años': ['Aged 25 to 54', 'De 25 a 54 anys', 'De 25 a 54 anos', '25 eta 54 urte artekoak'],
  'Mayores de 55 años': ['Over 55', 'Més grans de 55 anys', 'Maiores de 55 anos', '55 urtetik gorakoak'],
  'En qué trabaja la gente': ['What people work in', 'En què treballa la gent', 'En que traballa a xente', 'Zertan egiten duen lan jendeak'],
  'Personas con empleo en cada sector y su peso en el total.': ['People in work in each sector and their share of the total.', 'Persones ocupades a cada sector i el seu pes en el total.', 'Persoas con emprego en cada sector e o seu peso no total.', 'Sektore bakoitzean lana duten pertsonak eta guztizkoan duten pisua.'],
  'Servicios': ['Services', 'Serveis', 'Servizos', 'Zerbitzuak'],
  'Industria': ['Industry', 'Indústria', 'Industria', 'Industria'],
  'Construcción': ['Construction', 'Construcció', 'Construción', 'Eraikuntza'],
  'Agricultura': ['Agriculture', 'Agricultura', 'Agricultura', 'Nekazaritza'],
  // Economía
  'Crecimiento': ['Growth', 'Creixement', 'Crecemento', 'Hazkundea'],
  'Industria y construcción, mes a mes': ['Industry and construction, month by month', 'Indústria i construcció, mes a mes', 'Industria e construción, mes a mes', 'Industria eta eraikuntza, hilabetez hilabete'],
  'Comercio electrónico de las empresas': ['E-commerce by companies', 'Comerç electrònic de les empreses', 'Comercio electrónico das empresas', 'Enpresen merkataritza elektronikoa'],
  'Digitalización de las microempresas': ['Digitalisation of micro-firms', 'Digitalització de les microempreses', 'Dixitalización das microempresas', 'Mikroenpresen digitalizazioa'],
  'Empresas por actividad': ['Employers by activity', 'Empreses per activitat', 'Empresas por actividade', 'Enpresak jardueraren arabera'],
  'Temporalidad por actividad': ['Temporary contracts by activity', 'Temporalitat per activitat', 'Temporalidade por actividade', 'Behin-behinekotasuna jardueraren arabera'],
  'Extranjeros por actividad': ['Foreign workers by activity', 'Estrangers per activitat', 'Estranxeiros por actividade', 'Atzerritarrak jardueraren arabera'],
  'Afiliados por actividad': ['Registered workers by activity', 'Afiliats per activitat', 'Afiliados por actividade', 'Afiliatuak jardueraren arabera'],
  'Digitalización de las empresas': ['Digitalisation of companies', 'Digitalització de les empreses', 'Dixitalización das empresas', 'Enpresen digitalizazioa'],
  'El sector TIC': ['The ICT sector', 'El sector TIC', 'O sector TIC', 'IKT sektorea'],
  'Salarios, producción y comercio exterior del sector TIC': ['Wages, production and foreign trade of the ICT sector', 'Salaris, producció i comerç exterior del sector TIC', 'Salarios, produción e comercio exterior do sector TIC', 'IKT sektoreko soldatak, ekoizpena eta kanpo-merkataritza'],
  'Alta tecnología y biotecnología': ['High technology and biotechnology', 'Alta tecnologia i biotecnologia', 'Alta tecnoloxía e biotecnoloxía', 'Goi-teknologia eta bioteknologia'],
  'Productividad e innovación': ['Productivity and innovation', 'Productivitat i innovació', 'Produtividade e innovación', 'Produktibitatea eta berrikuntza'],
  'Con el exterior': ['With the rest of the world', 'Amb l\'exterior', 'Co exterior', 'Kanpoaldearekin'],
  'Lo que se vende y se compra fuera': ['What is sold and bought abroad', 'El que es ven i es compra fora', 'O que se vende e se compra fóra', 'Kanpoan saltzen eta erosten dena'],
  'Qué crece y qué no': ['What is growing and what is not', 'Què creix i què no', 'Que crece e que non', 'Zer hazten den eta zer ez'],
  'Cambio en un año de cada parte de la economía, frente al del PIB.': ['Change in a year in each part of the economy, compared with GDP.', 'Canvi en un any de cada part de l\'economia, davant el del PIB.', 'Cambio nun ano de cada parte da economía, fronte ao do PIB.', 'Ekonomiaren zati bakoitzaren urtebeteko aldaketa, BPGarenarekin alderatuta.'],
  'PIB': ['GDP', 'PIB', 'PIB', 'BPG'],
  'Consumo de los hogares': ['Household consumption', 'Consum de les llars', 'Consumo dos fogares', 'Etxeen kontsumoa'],
  'Consumo público': ['Government consumption', 'Consum públic', 'Consumo público', 'Kontsumo publikoa'],
  'Inversión': ['Investment', 'Inversió', 'Investimento', 'Inbertsioa'],
  'Exportaciones': ['Exports', 'Exportacions', 'Exportacións', 'Esportazioak'],
  'Importaciones': ['Imports', 'Importacions', 'Importacións', 'Inportazioak'],
  'En qué se va el PIB': ['Where GDP goes', 'En què se\'n va el PIB', 'En que se vai o PIB', 'Zertara doan BPGa'],
  'Peso de cada parte en el PIB. Las cuatro primeras suman más de 100 porque hay que restar las importaciones, que se producen fuera.': ['Share of each part in GDP. The first four add up to more than 100 because imports, which are produced abroad, have to be subtracted.', 'Pes de cada part en el PIB. Les quatre primeres sumen més de 100 perquè cal restar-hi les importacions, que es produeixen fora.', 'Peso de cada parte no PIB. As catro primeiras suman máis de 100 porque hai que restar as importacións, que se producen fóra.', 'Zati bakoitzaren pisua BPGan. Lehen laurek 100 baino gehiago egiten dute, kanpoan ekoizten diren inportazioak kendu behar direlako.'],
  'Importaciones (restan)': ['Imports (subtracted)', 'Importacions (resten)', 'Importacións (restan)', 'Inportazioak (kendu egiten dira)'],
  // Empresas y hogares
  'Empresas': ['Companies', 'Empreses', 'Empresas', 'Enpresak'],
  'Confianza': ['Confidence', 'Confiança', 'Confianza', 'Konfiantza'],
  'Quiebras y deudas sin pagar': ['Bankruptcies and unpaid debts', 'Fallides i deutes impagats', 'Quebras e débedas sen pagar', 'Porrotak eta ordaindu gabeko zorrak'],
  'Hogares y consumo': ['Households and consumption', 'Llars i consum', 'Fogares e consumo', 'Etxeak eta kontsumoa'],
  'Coches y vehículos': ['Cars and vehicles', 'Cotxes i vehicles', 'Coches e vehículos', 'Autoak eta ibilgailuak'],
  'Turismo': ['Tourism', 'Turisme', 'Turismo', 'Turismoa'],
  'Hoteles': ['Hotels', 'Hotels', 'Hoteis', 'Hotelak'],
  'Los viajes de los que viven en España': ['Trips by people living in Spain', 'Els viatges dels qui viuen a Espanya', 'As viaxes dos que viven en España', 'Espainian bizi direnen bidaiak'],
  'El campo: agricultura y ganadería': ['Farming: agriculture and livestock', 'El camp: agricultura i ramaderia', 'O campo: agricultura e gandaría', 'Landa: nekazaritza eta abeltzaintza'],
  "Juego en línea": ["Online gambling", "Joc en línia", "Xogo en liña", "Sareko jokoa"],
  "Seguro agrario": ["Agricultural insurance", "Assegurança agrària", "Seguro agrario", "Nekazaritza asegurua"],
  "Bibliotecas": ["Libraries", "Biblioteques", "Bibliotecas", "Liburutegiak"],
  "Reclamaciones de telecomunicaciones": ["Telecom complaints", "Reclamacions de telecomunicacions", "Reclamacións de telecomunicacións", "Telekomunikazio erreklamazioak"],
  "Seguridad alimentaria": ["Food safety", "Seguretat alimentària", "Seguridade alimentaria", "Elikadura segurtasuna"],
  'Cultura y deporte': ['Culture and sport', 'Cultura i esport', 'Cultura e deporte', 'Kultura eta kirola'],
  // Precios
  'La inflación': ['Inflation', 'La inflació', 'A inflación', 'Inflazioa'],
  'Inflación armonizada y precios del comercio exterior': ['Harmonised inflation and foreign trade prices', 'Inflació harmonitzada i preus del comerç exterior', 'Inflación harmonizada e prezos do comercio exterior', 'Inflazio harmonizatua eta kanpo-merkataritzako prezioak'],
  'Del campo a la mesa': ['From farm to table', 'Del camp a la taula', 'Do campo á mesa', 'Landatik mahaira'],
  'Carburantes': ['Fuel', 'Carburants', 'Carburantes', 'Erregaiak'],
  'Carburantes: para comparar con la UE': ['Fuel: for comparison with the EU', 'Carburants: per comparar amb la UE', 'Carburantes: para comparar coa UE', 'Erregaiak: EBrekin alderatzeko'],
  'Qué sube y qué baja': ['What goes up and what goes down', 'Què puja i què baixa', 'Que sobe e que baixa', 'Zer igotzen eta zer jaisten den'],
  'Cambio de los precios en un año en cada uno de los trece grupos de gasto del IPC, de mayor a menor.': ['Change in prices in a year in each of the thirteen spending groups of the CPI, from highest to lowest.', 'Canvi dels preus en un any en cadascun dels tretze grups de despesa de l\'IPC, de més a menys.', 'Cambio dos prezos nun ano en cada un dos trece grupos de gasto do IPC, de maior a menor.', 'Prezioen urtebeteko aldaketa KPIaren hamahiru gastu-taldeetako bakoitzean, handienetik txikienera.'],
  'Inflación general': ['Headline inflation', 'Inflació general', 'Inflación xeral', 'Inflazio orokorra'],
  'La cesta de básicos': ['The basket of basics', 'La cistella de bàsics', 'A cesta de básicos', 'Oinarrizkoen saskia'],
  'Cambio en un año del precio de catorce cosas que casi todos los hogares pagan, según el IPC.': ['Change in a year in the price of fourteen things almost every household pays for, according to the CPI.', 'Canvi en un any del preu de catorze coses que gairebé totes les llars paguen, segons l\'IPC.', 'Cambio nun ano do prezo de catorce cousas que case todos os fogares pagan, segundo o IPC.', 'Ia etxe guztiek ordaintzen dituzten hamalau gauzaren prezioaren urtebeteko aldaketa, KPIaren arabera.'],
  'La inflación general y la subyacente': ['Headline and core inflation', 'La inflació general i la subjacent', 'A inflación xeral e a subxacente', 'Inflazio orokorra eta azpikoa'],
  'La subyacente deja fuera los alimentos frescos y la energía, que son los precios que más oscilan, y enseña la tendencia de fondo.': ['Core inflation leaves out fresh food and energy, the prices that swing the most, and shows the underlying trend.', 'La subjacent deixa fora els aliments frescos i l\'energia, que són els preus que més oscil·len, i mostra la tendència de fons.', 'A subxacente deixa fóra os alimentos frescos e a enerxía, que son os prezos que máis oscilan, e mostra a tendencia de fondo.', 'Azpiko inflazioak kanpoan uzten ditu elikagai freskoak eta energia, gehien aldatzen diren prezioak, eta oinarrizko joera erakusten du.'],
  'General': ['Headline', 'General', 'Xeral', 'Orokorra'],
  'Subyacente': ['Core', 'Subjacent', 'Subxacente', 'Azpikoa'],
  'Gasolina 95: España frente a la UE': ['Petrol 95: Spain compared with the EU', 'Gasolina 95: Espanya davant la UE', 'Gasolina 95: España fronte á UE', '95 gasolina: Espainia EBrekin alderatuta'],
  'El mapa de la inflación y la calculadora de tu propia inflación': ['The inflation map and the calculator of your own inflation', 'El mapa de la inflació i la calculadora de la teva pròpia inflació', 'O mapa da inflación e a calculadora da túa propia inflación', 'Inflazioaren mapa eta zure inflazioa kalkulatzeko tresna'],
  // Cuentas públicas
  'Deuda y déficit': ['Debt and deficit', 'Deute i dèficit', 'Débeda e déficit', 'Zorra eta defizita'],
  'Lo que cuesta la deuda del Estado y quién la tiene': ['What government debt costs and who holds it', 'El que costa el deute de l\'Estat i qui el té', 'O que custa a débeda do Estado e quen a ten', 'Estatuaren zorrak zenbat balio duen eta norena den'],
  'Ingresos': ['Revenue', 'Ingressos', 'Ingresos', 'Diru-sarrerak'],
  'De dónde sale la presión fiscal': ['Where the tax burden comes from', 'D\'on surt la pressió fiscal', 'De onde sae a presión fiscal', 'Nondik datorren zerga-presioa'],
  'Gasto': ['Spending', 'Despesa', 'Gasto', 'Gastua'],
  'España y el presupuesto de la UE': ['Spain and the EU budget', 'Espanya i el pressupost de la UE', 'España e o orzamento da UE', 'Espainia eta EBren aurrekontua'],
  'Fondos de cohesión 2021-2027': ['Cohesion funds 2021-2027', 'Fons de cohesió 2021-2027', 'Fondos de cohesión 2021-2027', '2021-2027ko kohesio-funtsak'],
  'Cuentas de los ayuntamientos': ['Local council finances', 'Comptes dels ajuntaments', 'Contas dos concellos', 'Udalen kontuak'],
  'Contratos públicos': ['Public contracts', 'Contractes públics', 'Contratos públicos', 'Kontratu publikoak'],
  'Impuestos de los ayuntamientos': ['Local council taxes', 'Impostos dels ajuntaments', 'Impostos dos concellos', 'Udal-zergak'],
  'Pensiones': ['Pensions', 'Pensions', 'Pensións', 'Pentsioak'],
  'De quién es la deuda': ['Whose debt it is', 'De qui és el deute', 'De quen é a débeda', 'Norena den zorra'],
  'Lo que debe cada administración. Las cuatro suman más que el total porque una parte es deuda de unas administraciones con otras.': ['What each level of government owes. The four add up to more than the total because part of it is debt that one administration owes another.', 'El que deu cada administració. Les quatre sumen més que el total perquè una part és deute d\'unes administracions amb unes altres.', 'O que debe cada administración. As catro suman máis que o total porque unha parte é débeda dunhas administracións con outras.', 'Administrazio bakoitzak zor duena. Laurek guztizkoa baino gehiago egiten dute, zati bat administrazio batzuek beste batzuei zor dietelako.'],
  'Estado y sus organismos': ['The State and its agencies', 'L\'Estat i els seus organismes', 'O Estado e os seus organismos', 'Estatua eta haren erakundeak'],
  'Comunidades autónomas': ['Autonomous regions', 'Comunitats autònomes', 'Comunidades autónomas', 'Autonomia-erkidegoak'],
  'Seguridad Social': ['Social Security', 'Seguretat Social', 'Seguridade Social', 'Gizarte Segurantza'],
  'Ayuntamientos y diputaciones': ['Municipalities and provincial councils', 'Ajuntaments i diputacions', 'Concellos e deputacións', 'Udalak eta foru- edo probintzia-aldundiak'],
  'Qué impuestos recaudan más': ['Which taxes raise the most', 'Quins impostos recapten més', 'Que impostos recadan máis', 'Zein zergak biltzen duten gehien'],
  'Lo que ha ingresado la Agencia Tributaria por cada impuesto en los últimos doce meses, y su peso en el total.': ['What the Tax Agency has collected from each tax over the last twelve months, and its share of the total.', 'El que ha ingressat l\'Agència Tributària per cada impost en els últims dotze mesos, i el seu pes en el total.', 'O que ingresou a Axencia Tributaria por cada imposto nos últimos doce meses, e o seu peso no total.', 'Zerga Agentziak zerga bakoitzagatik azken hamabi hilabeteetan bildu duena eta guztizkoan duen pisua.'],
  'Otros impuestos y tasas': ['Other taxes and fees', 'Altres impostos i taxes', 'Outros impostos e taxas', 'Beste zerga eta tasa batzuk'],
  'IRPF': ['Personal income tax (IRPF)', 'IRPF', 'IRPF', 'PFEZ (IRPF)'],
  'IVA': ['VAT (IVA)', 'IVA', 'IVE', 'BEZ (IVA)'],
  'Impuesto de sociedades': ['Corporate income tax', 'Impost de societats', 'Imposto de sociedades', 'Sozietateen gaineko zerga'],
  'Impuestos especiales': ['Excise duties', 'Impostos especials', 'Impostos especiais', 'Zerga bereziak'],
  'Lo que gastan y lo que ingresan las administraciones': ['What government spends and takes in', 'El que gasten i el que ingressen les administracions', 'O que gastan e o que ingresan as administracións', 'Administrazioek gastatzen eta jasotzen dutena'],
  'En porcentaje del PIB. La distancia entre las dos líneas es el déficit o el superávit de cada año.': ['As a percentage of GDP. The gap between the two lines is each year\'s deficit or surplus.', 'En percentatge del PIB. La distància entre les dues línies és el dèficit o el superàvit de cada any.', 'En porcentaxe do PIB. A distancia entre as dúas liñas é o déficit ou o superávit de cada ano.', 'BPGaren ehunekotan. Bi lerroen arteko tartea urte bakoitzeko defizita edo superabita da.'],
  'La deuda de cada comunidad autónoma': ['The debt of each autonomous region', 'El deute de cada comunitat autònoma', 'A débeda de cada comunidade autónoma', 'Autonomia-erkidego bakoitzaren zorra'],
  'En porcentaje del PIB de cada comunidad.': ['As a percentage of each region\'s GDP.', 'En percentatge del PIB de cada comunitat.', 'En porcentaxe do PIB de cada comunidade.', 'Erkidego bakoitzaren BPGaren ehunekotan.'],
  'Impuestos: presión fiscal y esfuerzo fiscal, frente a la UE y la OCDE': ['Taxes: tax burden and tax effort, compared with the EU and the OECD', 'Impostos: pressió fiscal i esforç fiscal, davant la UE i l\'OCDE', 'Impostos: presión fiscal e esforzo fiscal, fronte á UE e a OCDE', 'Zergak: zerga-presioa eta zerga-ahalegina, EBrekin eta ELGArekin alderatuta'],
  // Bolsa y mercados
  'Tipos de interés': ['Interest rates', 'Tipus d\'interès', 'Tipos de xuro', 'Interes-tasak'],
  'Lo que cobran y pagan los bancos': ['What banks charge and pay', 'El que cobren i paguen els bancs', 'O que cobran e pagan os bancos', 'Bankuek kobratzen eta ordaintzen dutena'],
  'Crédito y depósitos de hogares y empresas': ['Lending to and deposits of households and businesses', 'Crèdit i dipòsits de llars i empreses', 'Crédito e depósitos de fogares e empresas', 'Etxeen eta enpresen kreditua eta gordailuak'],
  'Banco de España y emisiones de deuda': ['Banco de España and debt issues', 'Banc d\'Espanya i emissions de deute', 'Banco de España e emisións de débeda', 'Espainiako Bankua eta zor-jaulkipenak'],
  'Los bancos en cada territorio': ['Banks in each region', 'Els bancs a cada territori', 'Os bancos en cada territorio', 'Bankuak lurralde bakoitzean'],
  'Reclamaciones de los clientes': ['Customer complaints', 'Reclamacions dels clients', 'Reclamacións dos clientes', 'Bezeroen erreklamazioak'],
  'Deuda del Estado': ['Government debt', 'Deute de l\'Estat', 'Débeda do Estado', 'Estatuaren zorra'],
  'Bolsa, divisa, petróleo y oro': ['Stock market, currency, oil and gold', 'Borsa, divisa, petroli i or', 'Bolsa, divisa, petróleo e ouro', 'Burtsa, dibisa, petrolioa eta urrea'],
  'Calcula la cuota de una hipoteca con el euríbor de hoy': ['Work out a mortgage payment with today\'s Euribor', 'Calcula la quota d\'una hipoteca amb l\'euríbor d\'avui', 'Calcula a cota dunha hipoteca co euríbor de hoxe', 'Kalkulatu hipoteka baten kuota gaurko euriborrarekin'],
  // Demografía
  'Cuántos somos': ['How many we are', 'Quants som', 'Cantos somos', 'Zenbat garen'],
  'Quién llega y quién se va': ['Who arrives and who leaves', 'Qui arriba i qui se\'n va', 'Quen chega e quen se vai', 'Nor etortzen den eta nor joaten den'],
  'Llegadas irregulares': ['Irregular arrivals', 'Arribades irregulars', 'Chegadas irregulares', 'Etorrera irregularrak'],
  'Asilo': ['Asylum', 'Asil', 'Asilo', 'Asiloa'],
  'Hogares': ['Households', 'Llars', 'Fogares', 'Etxeak'],
  'Nacer y morir': ['Birth and death', 'Néixer i morir', 'Nacer e morrer', 'Jaio eta hil'],
  'Vida y muerte por habitante': ['Life and death per inhabitant', 'Vida i mort per habitant', 'Vida e morte por habitante', 'Bizitza eta heriotza biztanleko'],
  'Edad de la población': ['Age of the population', 'Edat de la població', 'Idade da poboación', 'Biztanleriaren adina'],
  'Nacionalidad': ['Nationality', 'Nacionalitat', 'Nacionalidade', 'Nazionalitatea'],
  'De qué se muere': ['What people die of', 'De què es mor', 'De que se morre', 'Zerk eragiten dituen heriotzak'],
  'Exceso de mortalidad, calor y frío': ['Excess mortality, heat and cold', 'Excés de mortalitat, calor i fred', 'Exceso de mortalidade, calor e frío', 'Gehiegizko hilkortasuna, beroa eta hotza'],
  'Otros índices de precios': ['Other price indices', 'Altres índexs de preus', 'Outros índices de prezos', 'Beste prezio-indize batzuk'],
  'Bodas y divorcios': ['Weddings and divorces', 'Casaments i divorcis', 'Vodas e divorcios', 'Ezkontzak eta dibortzioak'],
  'Nacimientos y defunciones': ['Births and deaths', 'Naixements i defuncions', 'Nacementos e defuncións', 'Jaiotzak eta heriotzak'],
  'Cuando mueren más personas de las que nacen, la población solo crece si llega gente de fuera.': ['When more people die than are born, the population only grows if people arrive from abroad.', 'Quan moren més persones de les que neixen, la població només creix si arriba gent de fora.', 'Cando morren máis persoas das que nacen, a poboación só crece se chega xente de fóra.', 'Jaiotzen direnak baino jende gehiago hiltzen denean, biztanleria kanpotik jendea etortzen bada bakarrik hazten da.'],
  'Nacimientos': ['Births', 'Naixements', 'Nacementos', 'Jaiotzak'],
  'Defunciones': ['Deaths', 'Defuncions', 'Defuncións', 'Heriotzak'],
  // Desigualdad
  'Pobreza': ['Poverty', 'Pobresa', 'Pobreza', 'Pobrezia'],
  'Lo que no se pueden permitir': ['What people cannot afford', 'El que no es poden permetre', 'O que non se poden permitir', 'Ordaindu ezin dutena'],
  'Ingreso mínimo vital': ['Minimum living income', 'Ingrés mínim vital', 'Ingreso mínimo vital', 'Bizitzeko gutxieneko diru-sarrera'],
  'Reparto de la renta': ['Distribution of income', 'Repartiment de la renda', 'Reparto da renda', 'Errentaren banaketa'],
  'Reparto de la riqueza': ['Distribution of wealth', 'Repartiment de la riquesa', 'Reparto da riqueza', 'Aberastasunaren banaketa'],
  'Ahorros de los hogares': ['Household savings', 'Estalvis de les llars', 'Aforros dos fogares', 'Etxeen aurrezkiak'],
  'Bienestar': ['Well-being', 'Benestar', 'Benestar', 'Ongizatea'],
  'La riqueza del 10 % más rico y la de la mitad más pobre': ['The wealth of the richest 10% and of the poorest half', 'La riquesa del 10 % més ric i la de la meitat més pobra', 'A riqueza do 10 % máis rico e a da metade máis pobre', '% 10 aberatsenaren eta erdi pobrenaren aberastasuna'],
  'Parte de toda la riqueza de los hogares (casas, ahorros e inversiones, menos deudas) que tiene cada grupo.': ['Share of all household wealth (homes, savings and investments, minus debts) held by each group.', 'Part de tota la riquesa de les llars (cases, estalvis i inversions, menys deutes) que té cada grup.', 'Parte de toda a riqueza dos fogares (casas, aforros e investimentos, menos débedas) que ten cada grupo.', 'Etxeen aberastasun osotik (etxeak, aurrezkiak eta inbertsioak, zorrak kenduta) talde bakoitzak duen zatia.'],
  '10 % más rico': ['Richest 10%', '10 % més ric', '10 % máis rico', '% 10 aberatsena'],
  'Mitad más pobre': ['Poorest half', 'Meitat més pobra', 'Metade máis pobre', 'Erdi pobrena'],
  // Servicios públicos
  'Sanidad': ['Health care', 'Sanitat', 'Sanidade', 'Osasun-sistema'],
  'Salud y hábitos': ['Health and habits', 'Salut i hàbits', 'Saúde e hábitos', 'Osasuna eta ohiturak'],
  'Alcohol, tabaco y drogas': ['Alcohol, tobacco and drugs', 'Alcohol, tabac i drogues', 'Alcohol, tabaco e drogas', 'Alkohola, tabakoa eta drogak'],
  'Gripe, COVID-19 y virus respiratorios, cada semana': ['Flu, COVID-19 and respiratory viruses, every week', 'Grip, COVID-19 i virus respiratoris, cada setmana', 'Gripe, COVID-19 e virus respiratorios, cada semana', 'Gripea, COVID-19 eta arnas birusak, astero'],
  'VIH e infecciones de transmisión sexual': ['HIV and sexually transmitted infections', 'VIH i infeccions de transmissió sexual', 'VIH e infeccións de transmisión sexual', 'GIBa eta sexu-transmisiozko infekzioak'],
  'Donación y trasplante de órganos': ['Organ donation and transplants', 'Donació i trasplantament d\'òrgans', 'Doazón e transplante de órganos', 'Organo-dohaintza eta -transplantea'],
  'Eutanasia': ['Euthanasia', 'Eutanàsia', 'Eutanasia', 'Eutanasia'],
  'Gasto sanitario y recetas': ['Health spending and prescriptions', 'Despesa sanitària i receptes', 'Gasto sanitario e receitas', 'Osasun-gastua eta errezetak'],
  'Dependencia': ['Long-term care', 'Dependència', 'Dependencia', 'Mendekotasuna'],
  'Servicios sociales de los ayuntamientos': ['Municipal social services', 'Serveis socials dels ajuntaments', 'Servizos sociais dos concellos', 'Udalen gizarte-zerbitzuak'],
  'Residencias': ['Care homes', 'Residències', 'Residencias', 'Egoitzak'],
  'Educación': ['Education', 'Educació', 'Educación', 'Hezkuntza'],
  'Gasto por alumno': ['Spending per pupil', 'Despesa per alumne', 'Gasto por alumno', 'Ikasleko gastua'],
  'Profesorado': ['Teachers', 'Professorat', 'Profesorado', 'Irakasleak'],
  'Alumnos por profesor': ['Pupils per teacher', 'Alumnes per professor', 'Alumnos por profesor', 'Ikasleak irakasleko'],
  'Justicia': ['Justice', 'Justícia', 'Xustiza', 'Justizia'],
  'Corrupción en los tribunales': ['Corruption cases in the courts', 'Corrupció als tribunals', 'Corrupción nos tribunais', 'Ustelkeria auzitegietan'],
  'Cuánto tarda la justicia': ['How long justice takes', 'Quant triga la justícia', 'Canto tarda a xustiza', 'Zenbat behar duen justiziak'],
  'Fondo de Garantía Salarial': ['Wage Guarantee Fund', 'Fons de Garantia Salarial', 'Fondo de Garantía Salarial', 'Soldatak Bermatzeko Funtsa'],
  'Propiedad industrial': ['Industrial property', 'Propietat industrial', 'Propiedade industrial', 'Jabetza industriala'],
  'Daños por inundaciones': ['Flood damage', 'Danys per inundacions', 'Danos por inundacións', 'Uholdeek eragindako kalteak'],
  'Suministro de medicamentos': ['Medicine supply', 'Subministrament de medicaments', 'Subministración de medicamentos', 'Sendagaien hornidura'],
  'Ciberseguridad': ['Cybersecurity', 'Ciberseguretat', 'Ciberseguridade', 'Zibersegurtasuna'],
  'Seguridad': ['Security', 'Seguretat', 'Seguridade', 'Segurtasuna'],
  'Seguridad: para comparar con la UE': ['Security: for comparison with the EU', 'Seguretat: per comparar amb la UE', 'Seguridade: para comparar coa UE', 'Segurtasuna: EBrekin alderatzeko'],
  'Violencia contra las mujeres': ['Violence against women', 'Violència contra les dones', 'Violencia contra as mulleres', 'Emakumeen aurkako indarkeria'],
  'Dónde se acumulan los asuntos': ['Where cases pile up', 'On s\'acumulen els assumptes', 'Onde se acumulan os asuntos', 'Non pilatzen diren auziak'],
  'Asuntos pendientes en los juzgados al acabar el año, por tipo de justicia, y su peso en el total.': ['Cases pending in the courts at the end of the year, by type of jurisdiction, and their share of the total.', 'Assumptes pendents als jutjats en acabar l\'any, per tipus de justícia, i el seu pes en el total.', 'Asuntos pendentes nos xulgados ao acabar o ano, por tipo de xustiza, e o seu peso no total.', 'Urte amaieran epaitegietan zain dauden auziak, jurisdikzio motaren arabera, eta guztizkoan duten pisua.'],
  'Civil': ['Civil', 'Civil', 'Civil', 'Zibila'],
  'Penal': ['Criminal', 'Penal', 'Penal', 'Zigor-arloa'],
  'Social (laboral)': ['Social (employment)', 'Social (laboral)', 'Social (laboral)', 'Soziala (lan-arloa)'],
  'Contencioso-administrativa': ['Administrative', 'Contenciosa administrativa', 'Contencioso-administrativa', 'Administrazioarekiko auzibidea'],
  'Qué delitos se registran más': ['Which crimes are recorded most', 'Quins delictes es registren més', 'Que delitos se rexistran máis', 'Zein delitu erregistratzen diren gehien'],
  'Casos conocidos por la policía en los últimos doce meses, por cada 100.000 habitantes.': ['Cases known to the police over the last twelve months, per 100,000 people.', 'Casos coneguts per la policia en els últims dotze mesos, per cada 100.000 habitants.', 'Casos coñecidos pola policía nos últimos doce meses, por cada 100.000 habitantes.', 'Poliziak azken hamabi hilabeteetan ezagutu dituen kasuak, 100.000 biztanleko.'],
  // Infraestructuras
  'Cuánto se invierte': ['How much is invested', 'Quant s\'inverteix', 'Canto se inviste', 'Zenbat inbertitzen den'],
  'La red y lo invertido por kilómetro': ['The network and investment per kilometre', 'La xarxa i el que s\'ha invertit per quilòmetre', 'A rede e o investido por quilómetro', 'Sarea eta kilometroko inbertsioa'],
  'Tráfico en las autopistas de peaje': ['Traffic on toll motorways', 'Trànsit a les autopistes de peatge', 'Tráfico nas autoestradas de peaxe', 'Bidesaridun autobideetako trafikoa'],
  'Viajeros del transporte público': ['Public transport passengers', 'Viatgers del transport públic', 'Viaxeiros do transporte público', 'Garraio publikoko bidaiariak'],
  'Aeropuertos y puertos': ['Airports and ports', 'Aeroports i ports', 'Aeroportos e portos', 'Aireportuak eta portuak'],
  'Internet: fibra, 1 Gbps y 5G': ['Internet: fibre, 1 Gbps and 5G', 'Internet: fibra, 1 Gbps i 5G', 'Internet: fibra, 1 Gbps e 5G', 'Internet: zuntza, 1 Gbps eta 5G'],
  'Internet y móvil contratados': ['Internet and mobile subscriptions', 'Internet i mòbil contractats', 'Internet e móbil contratados', 'Kontratatutako Internet eta mugikorra'],
  'Presupuesto y ejecución': ['Budget and execution', 'Pressupost i execució', 'Orzamento e execución', 'Aurrekontua eta gauzatzea'],
  'Lo que se invierte en ferrocarril y en carreteras, descontando la inflación': ['Investment in railways and roads, adjusted for inflation', 'El que s\'inverteix en ferrocarril i en carreteres, descomptant la inflació', 'O que se inviste en ferrocarril e en estradas, descontando a inflación', 'Trenbidean eta errepideetan inbertitzen dena, inflazioa kenduta'],
  'Millones de euros a precios constantes de 2015, para que la subida de precios no distorsione la comparación entre años. Obra nueva, ampliación y renovación de la red, de todas las administraciones y de entidades públicas como Adif, sin el mantenimiento ordinario.': ['Millions of euros at constant 2015 prices, so that rising prices do not distort the comparison between years. New works, extension and renewal of the network, by all levels of government and public bodies such as Adif, excluding routine maintenance.', 'Milions d\'euros a preus constants de 2015, perquè la pujada de preus no distorsioni la comparació entre anys. Obra nova, ampliació i renovació de la xarxa, de totes les administracions i d\'entitats públiques com Adif, sense el manteniment ordinari.', 'Millóns de euros a prezos constantes de 2015, para que a suba de prezos non distorsione a comparación entre anos. Obra nova, ampliación e renovación da rede, de todas as administracións e de entidades públicas como Adif, sen o mantemento ordinario.', 'Milioi eurotan, 2015eko prezio konstanteetan, prezioen igoerak urteen arteko alderaketa distortsiona ez dezan. Obra berria eta sarearen handitzea eta berritzea, administrazio guztiena eta Adif bezalako erakunde publikoena, ohiko mantentze-lanik gabe.'],
  'Ferrocarril': ['Railways', 'Ferrocarril', 'Ferrocarril', 'Trenbidea'],
  'Carreteras': ['Roads', 'Carreteres', 'Estradas', 'Errepideak'],
  'Inversión en ferrocarril por cada kilómetro de alta velocidad': ['Railway investment per kilometre of high-speed line', 'Inversió en ferrocarril per cada quilòmetre d\'alta velocitat', 'Investimento en ferrocarril por cada quilómetro de alta velocidade', 'Trenbideko inbertsioa abiadura handiko kilometro bakoitzeko'],
  'Ver lo presupuestado y lo ejecutado, año a año': ['See what was budgeted and what was spent, year by year', 'Veure el que s\'ha pressupostat i el que s\'ha executat, any a any', 'Ver o orzamentado e o executado, ano a ano', 'Ikusi aurrekontuan jarritakoa eta gauzatutakoa, urtez urte'],
  // Energía y clima
  'Energía y clima': ['Energy and climate', 'Energia i clima', 'Enerxía e clima', 'Energia eta klima'],
  'Calidad del aire': ['Air quality', 'Qualitat de l\'aire', 'Calidade do aire', 'Airearen kalitatea'],
  'Electricidad': ['Electricity', 'Electricitat', 'Electricidade', 'Elektrizitatea'],
  'Lo que pagan los hogares por la energía': ['What households pay for energy', 'El que paguen les llars per l\'energia', 'O que pagan os fogares pola enerxía', 'Etxeek energiagatik ordaintzen dutena'],
  'Electricidad: para comparar con la UE': ['Electricity: for comparison with the EU', 'Electricitat: per comparar amb la UE', 'Electricidade: para comparar coa UE', 'Elektrizitatea: EBrekin alderatzeko'],
  'Agua embalsada': ['Water in reservoirs', 'Aigua embassada', 'Auga encorada', 'Urtegietako ura'],
  'El agua del grifo: consumo y precio': ['Tap water: consumption and price', 'L\'aigua de l\'aixeta: consum i preu', 'A auga da billa: consumo e prezo', 'Txorrotako ura: kontsumoa eta prezioa'],
  'Basura y reciclaje': ['Waste and recycling', 'Escombraries i reciclatge', 'Lixo e reciclaxe', 'Zaborra eta birziklatzea'],
  'Incendios forestales': ['Forest fires', 'Incendis forestals', 'Incendios forestais', 'Baso-suteak'],
  'Gasolina y gasóleo que se venden': ['Petrol and diesel sold', 'Gasolina i gasoil que es venen', 'Gasolina e gasóleo que se venden', 'Saltzen den gasolina eta gasolioa'],
  'Gas natural y petróleo: cuánto se consume y de dónde viene': ['Natural gas and oil: how much is consumed and where it comes from', 'Gas natural i petroli: quant se\'n consumeix i d\'on ve', 'Gas natural e petróleo: canto se consome e de onde vén', 'Gas naturala eta petrolioa: zenbat kontsumitzen den eta nondik datorren'],
  'Coche eléctrico: puntos de recarga': ['Electric cars: charging points', 'Cotxe elèctric: punts de recàrrega', 'Coche eléctrico: puntos de recarga', 'Auto elektrikoa: kargatzeko puntuak'],
  'Autoconsumo con placas solares': ['Self-consumption with solar panels', 'Autoconsum amb plaques solars', 'Autoconsumo con placas solares', 'Autokontsumoa eguzki-plakekin'],
  'Con qué se genera la electricidad': ['What electricity is generated with', 'Amb què es genera l\'electricitat', 'Con que se xera a electricidade', 'Zerekin sortzen den elektrizitatea'],
  'Peso de cada tecnología en la electricidad generada en el mes. No suman 100 porque faltan otras fuentes menores.': ['Share of each technology in the electricity generated in the month. They do not add up to 100 because other minor sources are missing.', 'Pes de cada tecnologia en l\'electricitat generada al mes. No sumen 100 perquè hi falten altres fonts menors.', 'Peso de cada tecnoloxía na electricidade xerada no mes. Non suman 100 porque faltan outras fontes menores.', 'Teknologia bakoitzaren pisua hilean sortutako elektrizitatean. Ez dute 100 egiten, beste iturri txiki batzuk falta direlako.'],
  'Solar': ['Solar', 'Solar', 'Solar', 'Eguzki-energia'],
  'Gas natural': ['Natural gas', 'Gas natural', 'Gas natural', 'Gas naturala'],
  'Nuclear': ['Nuclear', 'Nuclear', 'Nuclear', 'Nuklearra'],
  'Eólica': ['Wind', 'Eòlica', 'Eólica', 'Eolikoa'],
  'Hidráulica': ['Hydro', 'Hidràulica', 'Hidráulica', 'Hidraulikoa'],
  'Carbón': ['Coal', 'Carbó', 'Carbón', 'Ikatza'],
  'El agua de los embalses, por cuencas': ['Water in reservoirs, by river basin', 'L\'aigua dels embassaments, per conques', 'A auga dos encoros, por concas', 'Urtegietako ura, arroen arabera'],
  'Agua embalsada en cada cuenca hidrográfica, en porcentaje de su capacidad.': ['Water stored in each river basin, as a percentage of its capacity.', 'Aigua embassada a cada conca hidrogràfica, en percentatge de la seva capacitat.', 'Auga encorada en cada conca hidrográfica, en porcentaxe da súa capacidade.', 'Arro hidrografiko bakoitzeko urtegietako ura, edukieraren ehunekotan.'],
  'España': ['Spain', 'Espanya', 'España', 'Espainia'],
  'Electricidad renovable: España frente a la UE': ['Renewable electricity: Spain compared with the EU', 'Electricitat renovable: Espanya davant la UE', 'Electricidade renovable: España fronte á UE', 'Elektrizitate berriztagarria: Espainia EBrekin alderatuta'],
  'Precio de la electricidad · Mercado diario peninsular · zona española de OMIE': ['Electricity price · Day-ahead market, mainland · Spanish zone of OMIE', 'Preu de l\'electricitat · Mercat diari peninsular · zona espanyola d\'OMIE', 'Prezo da electricidade · Mercado diario peninsular · zona española de OMIE', 'Elektrizitatearen prezioa · Eguneko merkatu penintsularra · OMIEren Espainiako eremua'],
  'Mercado diario peninsular · zona española de OMIE': ['Day-ahead market, mainland · Spanish zone of OMIE', 'Mercat diari peninsular · zona espanyola d\'OMIE', 'Mercado diario peninsular · zona española de OMIE', 'Eguneko merkatu penintsularra · OMIEren Espainiako eremua'],
  'Ver con qué se produce la electricidad en cada comunidad': ['See what electricity is produced with in each region', 'Veure amb què es produeix l\'electricitat a cada comunitat', 'Ver con que se produce a electricidade en cada comunidade', 'Ikusi zerekin ekoizten den elektrizitatea erkidego bakoitzean'],
};

/** Rótulos de la página de sección en cada lengua. */
export const UI_SECCION: Record<Idioma, Record<string, string>> = {
  en: {
    secciones: 'Sections', seccionesLead: 'Each section with its headline figure, all its indicators, the comparison with the EU and the regions.',
    indicador: 'indicator', indicadores: 'indicators', titularDe: 'The headline figure is for {p}.', verFicha: 'See the indicator →',
    todas: 'All the figures', tablaNota: 'Exact value, period and change from the same period a year earlier. Each name links to its full series.',
    masCifras: 'More figures', periodo: 'Period: {p}.', delTotal: '{x} of the total', resto: 'Rest', cadaLinea: ' Each line links to its full series.',
    verInd: 'See the full indicator', comparativa: 'Comparison', frenteUe: 'Spain and the European Union', mediaUe: 'EU average', fuenteUe: 'Source: Eurostat and the bodies cited in each indicator.',
    masQueUe: '{x} more than the EU', menosQueUe: '{x} less than the EU', igualUe: 'Same as the EU', noComparable: 'Sources not directly comparable', ueEn: 'EU: {p}',
    territorios: 'Regions', porCcaa: '{x} by region', mayorMenor: '{p}, from highest to lowest.', espanaFila: 'Spain',
    leerEs: 'Read this section in Spanish, with more maps, tools and texts', enCastellano: ' (in Spanish)', desde: 'since {y}', fuente: 'Source', y: 'and',
  },
  ca: {
    secciones: 'Seccions', seccionesLead: 'Cada secció amb la seva xifra destacada, tots els seus indicadors, la comparació amb la UE i les comunitats.',
    indicador: 'indicador', indicadores: 'indicadors', titularDe: 'Xifra del titular: {p}.', verFicha: 'Veure la fitxa →',
    todas: 'Totes les xifres', tablaNota: 'Valor exacte, període i variació respecte al mateix període de fa un any. Cada nom porta a la seva sèrie completa.',
    masCifras: 'Més xifres', periodo: 'Període: {p}.', delTotal: '{x} del total', resto: 'Resta', cadaLinea: ' Cada línia porta a la seva sèrie completa.',
    verInd: 'Veure l\'indicador complet', comparativa: 'Comparativa', frenteUe: 'Espanya davant la Unió Europea', mediaUe: 'Mitjana de la UE', fuenteUe: 'Font: Eurostat i els organismes citats a cada indicador.',
    masQueUe: '{x} més que la UE', menosQueUe: '{x} menys que la UE', igualUe: 'Igual que la UE', noComparable: 'Fonts no directament comparables', ueEn: 'UE: {p}',
    territorios: 'Territoris', porCcaa: '{x} per comunitats', mayorMenor: '{p}, de més a menys.', espanaFila: 'Espanya',
    leerEs: 'Llegeix aquesta secció en castellà, amb més mapes, eines i textos', enCastellano: ' (en castellà)', desde: 'des de {y}', fuente: 'Font', y: 'i',
  },
  gl: {
    secciones: 'Seccións', seccionesLead: 'Cada sección coa súa cifra destacada, todos os seus indicadores, a comparación coa UE e as comunidades.',
    indicador: 'indicador', indicadores: 'indicadores', titularDe: 'Cifra do titular: {p}.', verFicha: 'Ver a ficha →',
    todas: 'Todas as cifras', tablaNota: 'Valor exacto, período e variación fronte ao mesmo período de hai un ano. Cada nome leva á súa serie completa.',
    masCifras: 'Máis cifras', periodo: 'Período: {p}.', delTotal: '{x} do total', resto: 'Resto', cadaLinea: ' Cada liña leva á súa serie completa.',
    verInd: 'Ver o indicador completo', comparativa: 'Comparativa', frenteUe: 'España fronte á Unión Europea', mediaUe: 'Media da UE', fuenteUe: 'Fonte: Eurostat e os organismos citados en cada indicador.',
    masQueUe: '{x} máis ca a UE', menosQueUe: '{x} menos ca a UE', igualUe: 'Igual ca a UE', noComparable: 'Fontes non directamente comparables', ueEn: 'UE: {p}',
    territorios: 'Territorios', porCcaa: '{x} por comunidades', mayorMenor: '{p}, de maior a menor.', espanaFila: 'España',
    leerEs: 'Le esta sección en castelán, con máis mapas, ferramentas e textos', enCastellano: ' (en castelán)', desde: 'desde {y}', fuente: 'Fonte', y: 'e',
  },
  eu: {
    secciones: 'Atalak', seccionesLead: 'Atal bakoitza bere datu nagusiarekin, bere adierazle guztiekin, EBrekiko alderaketarekin eta erkidegoekin.',
    indicador: 'adierazle', indicadores: 'adierazle', titularDe: 'Titularreko datua: {p}.', verFicha: 'Ikusi fitxa →',
    todas: 'Datu guztiak', tablaNota: 'Balio zehatza, aldia eta duela urtebeteko aldi berarekiko aldaketa. Izen bakoitzak bere serie osora darama.',
    masCifras: 'Datu gehiago', periodo: 'Aldia: {p}.', delTotal: 'guztizkoaren {x}', resto: 'Gainerakoa', cadaLinea: ' Lerro bakoitzak bere serie osora darama.',
    verInd: 'Ikusi adierazle osoa', comparativa: 'Alderaketa', frenteUe: 'Espainia eta Europar Batasuna', mediaUe: 'EBko batez bestekoa', fuenteUe: 'Iturria: Eurostat eta adierazle bakoitzean aipatutako erakundeak.',
    masQueUe: 'EB baino {x} gehiago', menosQueUe: 'EB baino {x} gutxiago', igualUe: 'EBren berdina', noComparable: 'Iturriak ez dira zuzenean konparagarriak', ueEn: 'EB: {p}',
    territorios: 'Lurraldeak', porCcaa: '{x}, erkidegoka', mayorMenor: '{p}, handienetik txikienera.', espanaFila: 'Espainia',
    leerEs: 'Irakurri atal hau gaztelaniaz, mapa, tresna eta testu gehiagorekin', enCastellano: ' (gaztelaniaz)', desde: '{y}tik', fuente: 'Iturria', y: 'eta',
  },
};

/** Dirección de la página de una sección en una lengua: /en/jobs/, /ca/ocupacio/… */
export const seccionHref = (l: Idioma, slug: string) => (RUTAS_SECCION[slug] ? `/${l}/${RUTAS_SECCION[slug][['en', 'ca', 'gl', 'eu'].indexOf(l)]}/` : null);
/** Un rótulo de section-pages.ts en otra lengua (o el original, si faltara: la prueba lo impide). */
export const textoSeccion = (l: Idioma, es: string) => TEXTOS_SECCION[es]?.[['en', 'ca', 'gl', 'eu'].indexOf(l)] ?? es;
/** La página de una sección en catalán, gallego y euskera, para las etiquetas hreflang de la página en español. */
export const hrefsSeccion = (slug: string) => (RUTAS_SECCION[slug] ? { ca: seccionHref('ca', slug)!, gl: seccionHref('gl', slug)!, eu: seccionHref('eu', slug)! } : undefined);
