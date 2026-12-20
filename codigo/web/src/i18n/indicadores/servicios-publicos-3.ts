// Indicadores de «servicios-publicos» (3 de 3: dependencia, residencias, justicia, seguridad y comparación europea) en inglés, catalán, gallego y euskera.
// Traducción hecha a mano.
import type { Fila } from '../tipos';
import { f, mas, type T4 } from './servicios-publicos-1';

const RESID: T4 = {
  en: 'It counts care homes for older people, those for people with disabilities and supported housing for both. The 2022 census did not count supported housing and cannot be compared.',
  ca: 'Compta les residències de gent gran, les de persones amb discapacitat i els habitatges per als uns i els altres. El cens del 2022 no comptava els habitatges i no es pot comparar.',
  gl: 'Conta as residencias de maiores, as de persoas con discapacidade e as vivendas para uns e outros. O censo de 2022 non contaba as vivendas e non se pode comparar.',
  eu: 'Adinekoen egoitzak, desgaitasuna duten pertsonenak eta batzuentzako zein besteentzako etxebizitzak kontatzen ditu. 2022ko erroldak ez zituen etxebizitzak kontatzen eta ezin da alderatu.',
};
const CGPJ: T4 = {
  en: 'It is a CGPJ estimate with the cases that end each year and those still pending, not the duration of each case. By region, that of its High Court of Justice: Ceuta and Melilla go with Andalusia.',
  ca: 'És una estimació del CGPJ amb els assumptes que acaben cada any i els que queden pendents, no la durada de cada cas. Per comunitat, la del seu Tribunal Superior de Justícia: Ceuta i Melilla van amb Andalusia.',
  gl: 'É unha estimación do CGPX cos asuntos que rematan cada ano e os que quedan pendentes, non a duración de cada caso. Por comunidade, a do seu Tribunal Superior de Xustiza: Ceuta e Melilla van con Andalucía.',
  eu: 'BJKNren zenbatespena da, urtero amaitzen diren eta zain geratzen diren kasuekin, ez kasu bakoitzaren iraupena. Erkidegoka, bere Justizia Auzitegi Nagusiarena: Ceuta eta Melilla Andaluziarekin doaz.',
};
const FFCC: T4 = {
  en: 'Offences known to the security forces in the last 12 months.',
  ca: 'Fets coneguts per les forces de seguretat en els últims 12 mesos.',
  gl: 'Feitos coñecidos polas forzas de seguridade nos últimos 12 meses.',
  eu: 'Segurtasun-indarrek azken 12 hilabeteetan ezagututako egitateak.',
};
const CRIM = (que: T4, nombre: T4): Fila => f(nombre, mas({
  en: `${que.en} per 100,000 inhabitants.`, ca: `${que.ca} per cada 100.000 habitants.`, gl: `${que.gl} por cada 100.000 habitantes.`, eu: `${que.eu} 100.000 biztanleko.`,
}, FFCC));
const CORRUP: T4 = {
  en: 'in the last twelve months, in the Supreme Court, the National High Court and the courts of the autonomous regions',
  ca: 'en els últims dotze mesos, al Tribunal Suprem, l\'Audiència Nacional i els jutjats de les comunitats autònomes',
  gl: 'nos últimos doce meses, no Tribunal Supremo, a Audiencia Nacional e os xulgados das comunidades autónomas',
  eu: 'azken hamabi hilabeteetan, Auzitegi Gorenean, Auzitegi Nazionalean eta autonomia-erkidegoetako epaitegietan',
};
const ECV: T4 = {
  en: 'It comes from the INE Living Conditions Survey, with the common EU definition.',
  ca: 'Surt de l\'Enquesta de Condicions de Vida de l\'INE, amb la definició comuna de la UE.',
  gl: 'Sae da Enquisa de Condicións de Vida do INE, coa definición común da UE.',
  eu: 'INEren Bizi Baldintzei buruzko Inkestatik dator, EBren definizio komunarekin.',
};
const PISA = (area: T4, nombre: T4): Fila => f(
  { en: `Low achievement in ${nombre.en} (PISA)`, ca: `Baix rendiment en ${nombre.ca} (PISA)`, gl: `Baixo rendemento en ${nombre.gl} (PISA)`, eu: `Errendimendu baxua ${nombre.eu} (PISA)` },
  {
    en: `15-year-old pupils who do not reach the basic level in ${area.en} in the OECD PISA test, held every three or four years.`,
    ca: `Alumnes de 15 anys que no arriben al nivell bàsic en ${area.ca} a la prova PISA de l'OCDE, que es fa cada tres o quatre anys.`,
    gl: `Alumnos de 15 anos que non acadan o nivel básico en ${area.gl} na proba PISA da OCDE, que se fai cada tres ou catro anos.`,
    eu: `ELGAren PISA proban ${area.eu} oinarrizko mailara iristen ez diren 15 urteko ikasleak; proba hiru edo lau urtean behin egiten da.`,
  });

export default {
  'oaut-recibidas': {
    en: ["Telecom complaints received", "Annual cases handled by the Telecom User Office. Resolved cases can include complaints from previous years."],
    ca: ["Reclamacions de telecomunicacions rebudes", "Expedients anuals de l’Oficina d’Atenció a l’Usuari de Telecomunicacions. Els resolts poden incloure reclamacions d’anys anteriors."],
    gl: ["Reclamacións de telecomunicacións recibidas", "Expedientes anuais da Oficina de Atención ao Usuario de Telecomunicacións. Os resoltos poden incluír reclamacións de anos anteriores."],
    eu: ["Jasotako telekomunikazio erreklamazioak", "Telekomunikazio Erabiltzaileen Bulegoko urteko espedienteak. Ebatzitakoak aurreko urteetakoak izan daitezke."],
  },
  'oaut-resueltas': {
    en: ["Telecom complaints resolved", "Annual cases handled by the Telecom User Office. Resolved cases can include complaints from previous years."],
    ca: ["Reclamacions de telecomunicacions resoltes", "Expedients anuals de l’Oficina d’Atenció a l’Usuari de Telecomunicacions. Els resolts poden incloure reclamacions d’anys anteriors."],
    gl: ["Reclamacións de telecomunicacións resoltas", "Expedientes anuais da Oficina de Atención ao Usuario de Telecomunicacións. Os resoltos poden incluír reclamacións de anos anteriores."],
    eu: ["Ebatzitako telekomunikazio erreklamazioak", "Telekomunikazio Erabiltzaileen Bulegoko urteko espedienteak. Ebatzitakoak aurreko urteetakoak izan daitezke."],
  },
  'aesan-expedientes': {
    en: ["Food alert network cases", "Annual SCIRI cases involving Spain. The network records alerts, information notices, border rejections and news."],
    ca: ["Expedients de la xarxa d’alerta alimentària", "Expedients anuals del SCIRI amb participació d’Espanya. La xarxa registra alertes, informacions, rebutjos a la frontera i novetats."],
    gl: ["Expedientes da rede de alerta alimentaria", "Expedientes anuais do SCIRI con implicación de España. A rede rexistra alertas, informacións, rexeitamentos na fronteira e novidades."],
    eu: ["Elikadura alerten sareko espedienteak", "Espainiari dagozkion SCIRIren urteko espedienteak. Sareak alertak, informazioak, mugako ukapenak eta berriak jasotzen ditu."],
  },
  'aesan-alertas': {
    en: ["Food alerts handled by SCIRI", "Annual SCIRI cases involving Spain. The network records alerts, information notices, border rejections and news. Only some alerts are published for consumers."],
    ca: ["Alertes alimentàries gestionades pel SCIRI", "Expedients anuals del SCIRI amb participació d’Espanya. La xarxa registra alertes, informacions, rebutjos a la frontera i novetats. Només algunes alertes es publiquen per als consumidors."],
    gl: ["Alertas alimentarias xestionadas polo SCIRI", "Expedientes anuais do SCIRI con implicación de España. A rede rexistra alertas, informacións, rexeitamentos na fronteira e novidades. Só algunhas alertas se publican para os consumidores."],
    eu: ["SCIRIk kudeatutako elikadura alertak", "Espainiari dagozkion SCIRIren urteko espedienteak. Sareak alertak, informazioak, mugako ukapenak eta berriak jasotzen ditu. Alerta batzuk soilik argitaratzen dira kontsumitzaileentzat."],
  },
  'aesan-rechazos': {
    en: ["Food border rejections", "Annual SCIRI cases involving Spain. The network records alerts, information notices, border rejections and news."],
    ca: ["Rebutjos alimentaris a la frontera", "Expedients anuals del SCIRI amb participació d’Espanya. La xarxa registra alertes, informacions, rebutjos a la frontera i novetats."],
    gl: ["Rexeitamentos alimentarios na fronteira", "Expedientes anuais do SCIRI con implicación de España. A rede rexistra alertas, informacións, rexeitamentos na fronteira e novidades."],
    eu: ["Mugan baztertutako elikagaien espedienteak", "Espainiari dagozkion SCIRIren urteko espedienteak. Sareak alertak, informazioak, mugako ukapenak eta berriak jasotzen ditu."],
  },
  'aepd-notificaciones': {
    en: ["Personal data breach notifications to the AEPD", "Notifications via all channels, including amendments. The latest table covering each month is used. A breach may generate several notifications."],
    ca: ["Notificacions de bretxes de dades personals a l’AEPD", "Notificacions de tots els canals, incloses les modificacions. S’utilitza la darrera taula que recull cada mes. Una bretxa pot generar diverses notificacions."],
    gl: ["Notificacións de fendas de datos persoais á AEPD", "Notificacións de todas as canles, incluídas as modificacións. Úsase a última táboa que recolle cada mes. Unha fenda pode xerar varias notificacións."],
    eu: ["Datu pertsonalen urraketen jakinarazpenak AEPDri", "Kanal guztietako jakinarazpenak, aldaketak barne. Hilabete bakoitza jasotzen duen azken taula erabiltzen da. Urraketa batek hainbat jakinarazpen eragin ditzake."],
  },
  'aemps-suministro': {
    en: ["Medicine presentations with supply problems", "Presentations affected during the six months, including high impact cases. One medicine may come in several strengths or formats."],
    ca: ["Presentacions de medicaments amb problemes de subministrament", "Presentacions afectades durant el semestre, incloses les de més impacte. Un medicament pot tenir diverses dosis o formats."],
    gl: ["Presentacións de medicamentos con problemas de subministración", "Presentacións afectadas no semestre, incluídas as de maior impacto. Un medicamento pode ter varias doses ou formatos."],
    eu: ["Hornidura arazoak dituzten sendagaien aurkezpenak", "Seihilekoan arazoak izan dituzten aurkezpenak, eragin handikoak barne. Sendagai batek hainbat dosi edo formatu izan ditzake."],
  },
  'aemps-impacto-mayor': {
    en: ["Presentations with high impact supply problems", "Medicine presentations classified by the AEMPS as having a high impact on patients in the six months. Included in the total."],
    ca: ["Presentacions amb problemes de subministrament d’impacte major", "Presentacions que l’AEMPS classifica com a casos d’impacte major en els pacients durant el semestre. Formen part del total."],
    gl: ["Presentacións con problemas de subministración de impacto maior", "Presentacións que a AEMPS clasifica como casos de impacto maior nos pacientes durante o semestre. Forman parte do total."],
    eu: ["Eragin handiko hornidura arazoak dituzten aurkezpenak", "AEMPSen arabera seihilekoan pazienteengan eragin handia izan duten sendagaien aurkezpenak. Guztizkoan sartuta daude."],
  },
  'dependencia-ayuda-domicilio': f(
    { en: 'Dependency home help', ca: 'Ajuda a domicili de la dependència', gl: 'Axuda no fogar da dependencia', eu: 'Mendekotasunaren etxez etxeko laguntza' },
    { en: 'Home help benefits of the dependency system in force at the end of the month.', ca: 'Prestacions d\'ajuda a domicili del sistema de dependència en vigor a final de mes.', gl: 'Prestacións de axuda no fogar do sistema de dependencia en vigor a final de mes.', eu: 'Hilabete amaieran indarrean dauden mendekotasun-sistemaren etxez etxeko laguntza-prestazioak.' }),
  'dependencia-residencial': f(
    { en: 'Dependency care home places', ca: 'Places de residència de la dependència', gl: 'Prazas de residencia da dependencia', eu: 'Mendekotasunaren egoitza-plazak' },
    { en: 'Residential care benefits of the dependency system in force at the end of the month (public or publicly funded places; those paid with the service-linked benefit are counted separately).', ca: 'Prestacions d\'atenció residencial del sistema de dependència en vigor a final de mes (places públiques o concertades; les pagades amb la prestació vinculada al servei van a part).', gl: 'Prestacións de atención residencial do sistema de dependencia en vigor a final de mes (prazas públicas ou concertadas; as pagadas coa prestación vinculada ao servizo van á parte).', eu: 'Hilabete amaieran indarrean dauden mendekotasun-sistemaren egoitza-arretako prestazioak (plaza publikoak edo itunpekoak; zerbitzuari lotutako prestazioarekin ordaindutakoak aparte doaz).' }),
  'dependencia-cuidados-familiares': f(
    { en: 'Dependency family care allowances', ca: 'Ajudes per cura familiar de la dependència', gl: 'Axudas por coidado familiar da dependencia', eu: 'Mendekotasunaren familia-zaintzarako laguntzak' },
    { en: 'Cash benefits for a relative to care for the dependent person at home, in force at the end of the month.', ca: 'Prestacions econòmiques perquè un familiar tingui cura de la persona dependent a casa, en vigor a final de mes.', gl: 'Prestacións económicas para que un familiar coide a persoa dependente na casa, en vigor a final de mes.', eu: 'Senide batek mendeko pertsona etxean zaintzeko prestazio ekonomikoak, hilabete amaieran indarrean.' }),
  'cuidadores-no-profesionales': f(
    { en: 'Family carers of dependent people contributing to Social Security', ca: 'Cuidadors familiars de dependents que cotitzen a la Seguretat Social', gl: 'Coidadores familiares de dependentes que cotizan á Seguridade Social', eu: 'Gizarte Segurantzan kotizatzen duten mendekoen familia-zaintzaileak' },
    { en: 'Monthly average of people who care at home for a dependent relative and are registered in the Social Security special agreement for non-professional carers, through which they contribute towards their pension. Since April 2019 the State has paid the contributions.', ca: 'Mitjana del mes de les persones que cuiden a casa un familiar dependent i estan donades d\'alta en el conveni especial de cuidadors no professionals de la Seguretat Social, amb el qual cotitzen per a la seva pensió. Des de l\'abril del 2019 les cotitzacions les paga l\'Estat.', gl: 'Media do mes das persoas que coidan na casa un familiar dependente e están dadas de alta no convenio especial de coidadores non profesionais da Seguridade Social, co que cotizan para a súa pensión. Desde abril de 2019 as cotizacións págaas o Estado.', eu: 'Mendeko senide bat etxean zaintzen duten eta Gizarte Segurantzaren zaintzaile ez-profesionalen hitzarmen berezian alta emanda dauden pertsonen hileko batez bestekoa; hitzarmen horrekin beren pentsiorako kotizatzen dute. 2019ko apiriletik kotizazioak Estatuak ordaintzen ditu.' }),
  'cuidadoras-no-profesionales-mujeres-pct': f(
    { en: 'Women among family carers who contribute', ca: 'Dones entre els cuidadors familiars que cotitzen', gl: 'Mulleres entre os coidadores familiares que cotizan', eu: 'Kotizatzen duten familia-zaintzaileen artean emakumeak' },
    { en: 'Out of every 100 people registered in the Social Security special agreement for non-professional carers, how many are women. They are people who care at home for a dependent relative and contribute towards their pension for it. Since 2017.', ca: 'De cada 100 persones donades d\'alta en el conveni especial de cuidadors no professionals de la Seguretat Social, quantes són dones. Són els qui cuiden a casa un familiar dependent i hi cotitzen per a la seva pensió. Des del 2017.', gl: 'De cada 100 persoas dadas de alta no convenio especial de coidadores non profesionais da Seguridade Social, cantas son mulleres. Son quen coidan na casa un familiar dependente e cotizan por iso para a súa pensión. Desde 2017.', eu: 'Gizarte Segurantzaren zaintzaile ez-profesionalen hitzarmen berezian alta emanda dauden 100 pertsonatik, zenbat diren emakumeak. Mendeko senide bat etxean zaintzen dutenak dira, eta horregatik beren pentsiorako kotizatzen dute. 2017tik.' }),
  'residencias-mayores-pct': f(
    { en: 'Older people living in a care home', ca: 'Gent gran que viu en una residència', gl: 'Maiores que viven nunha residencia', eu: 'Egoitza batean bizi diren adinekoak' },
    { en: 'Out of every 100 people aged 65 or over, how many live in a care home or supported housing. They are the residents aged 65 or over counted by the IMSERSO census divided by the over-65s given by the INE on 1 January.', ca: 'De cada 100 persones de 65 anys o més, quantes viuen en una residència o un habitatge amb suports. Són els residents de 65 o més que compta el cens de l\'IMSERSO entre els més grans de 65 que dona l\'INE a 1 de gener.', gl: 'De cada 100 persoas de 65 anos ou máis, cantas viven nunha residencia ou unha vivenda con apoios. Son os residentes de 65 ou máis que conta o censo do IMSERSO entre os maiores de 65 que dá o INE a 1 de xaneiro.', eu: '65 urte edo gehiagoko 100 pertsonatik, zenbat bizi diren egoitza batean edo laguntzadun etxebizitza batean. IMSERSOren erroldak kontatzen dituen 65 urte edo gehiagoko egoiliarrak dira, INEk urtarrilaren 1ean ematen dituen 65 urtetik gorakoekin zatituta.' }),
  'residencias-plazas': f(
    { en: 'Care home places', ca: 'Places en residències', gl: 'Prazas en residencias', eu: 'Egoitzetako plazak' },
    mas({ en: 'Permanent places in care homes and supported housing.', ca: 'Places permanents en residències i habitatges amb suports.', gl: 'Prazas permanentes en residencias e vivendas con apoios.', eu: 'Egoitza eta laguntzadun etxebizitzetako plaza iraunkorrak.' }, RESID)),
  'residencias-centros': f(
    { en: 'Care homes', ca: 'Residències', gl: 'Residencias', eu: 'Egoitzak' },
    mas({ en: 'Residential centres and supported housing for older people and people with disabilities.', ca: 'Centres residencials i habitatges amb suports per a gent gran i persones amb discapacitat.', gl: 'Centros residenciais e vivendas con apoios para maiores e persoas con discapacidade.', eu: 'Adinekoentzako eta desgaitasuna duten pertsonentzako egoitza-zentroak eta laguntzadun etxebizitzak.' }, RESID)),
  'residencias-ocupacion': f(
    { en: 'Care home places occupied', ca: 'Places de residència ocupades', gl: 'Prazas de residencia ocupadas', eu: 'Okupatutako egoitza-plazak' },
    mas({ en: 'Out of every 100 permanent places in care homes, how many were occupied when the census was taken.', ca: 'De cada 100 places permanents en residències, quantes estaven ocupades quan es va fer el cens.', gl: 'De cada 100 prazas permanentes en residencias, cantas estaban ocupadas cando se fixo o censo.', eu: 'Egoitzetako 100 plaza iraunkorretik, zenbat zeuden okupatuta errolda egin zenean.' }, RESID)),
  'residencias-publicas-pct': f(
    { en: 'Publicly owned care homes', ca: 'Residències públiques', gl: 'Residencias públicas', eu: 'Egoitza publikoak' },
    mas({ en: 'Out of every 100 care homes, how many are publicly owned, whether run by the administration or by a company or organisation.', ca: 'De cada 100 residències, quantes són de titularitat pública, les gestioni l\'Administració o una empresa o entitat.', gl: 'De cada 100 residencias, cantas son de titularidade pública, xestióneas a Administración ou unha empresa ou entidade.', eu: '100 egoitzatik, zenbat diren titulartasun publikokoak, Administrazioak edo enpresa edo erakunde batek kudeatu.' }, RESID)),
  'justicia-duracion-civil': f(
    { en: 'Length of civil lawsuits', ca: 'Durada dels plets civils', gl: 'Duración dos preitos civís', eu: 'Auzi zibilen iraupena' },
    mas({ en: 'Average months civil cases take in the courts of first instance (claims, evictions, divorces, inheritances, enforcements), from filing to conclusion.', ca: 'Mesos que triguen de mitjana els assumptes civils als jutjats de primera instància (reclamacions, desnonaments, divorcis, herències, execucions), des que entren fins que acaben.', gl: 'Meses que tardan de media os asuntos civís nos xulgados de primeira instancia (reclamacións, desafiuzamentos, divorcios, herdanzas, execucións), desde que entran ata que rematan.', eu: 'Lehen auzialdiko epaitegietan kasu zibilek batez beste irauten dituzten hilabeteak (erreklamazioak, etxegabetzeak, dibortzioak, herentziak, betearazpenak), sartzen direnetik amaitzen diren arte.' }, CGPJ)),
  'justicia-duracion-instruccion': f(
    { en: 'Length of criminal investigation', ca: 'Durada de la instrucció penal', gl: 'Duración da instrución penal', eu: 'Zigor-instrukzioaren iraupena' },
    mas({ en: 'Average months criminal cases take in the investigating courts, the phase in which an offence is investigated before trial.', ca: 'Mesos que triguen de mitjana els assumptes penals als jutjats d\'instrucció, la fase en què s\'investiga un delicte abans de jutjar-lo.', gl: 'Meses que tardan de media os asuntos penais nos xulgados de instrución, a fase na que se investiga un delito antes de xulgalo.', eu: 'Instrukzio-epaitegietan zigor-kasuek batez beste irauten dituzten hilabeteak; fase horretan delitu bat ikertzen da epaitu aurretik.' }, CGPJ)),
  'justicia-duracion-penal': f(
    { en: 'Length of criminal trials', ca: 'Durada dels judicis penals', gl: 'Duración dos xuízos penais', eu: 'Zigor-epaiketen iraupena' },
    mas({ en: 'Average months that summary proceedings (offences punishable by up to nine years in prison) take in the criminal courts, from arrival for trial to sentence.', ca: 'Mesos que triguen de mitjana els procediments abreujats (delictes castigats amb fins a nou anys de presó) als jutjats penals, des que arriben per a judici fins a la sentència.', gl: 'Meses que tardan de media os procedementos abreviados (delitos castigados con ata nove anos de prisión) nos xulgados do penal, desde que chegan para xuízo ata a sentenza.', eu: 'Prozedura laburtuek (bederatzi urte arteko espetxe-zigorra duten delituak) zigor-arloko epaitegietan batez beste irauten dituzten hilabeteak, epaiketarako iristen direnetik epaira arte.' }, CGPJ)),
  'justicia-duracion-contencioso': f(
    { en: 'Length of lawsuits against the administration', ca: 'Durada dels plets contra l\'Administració', gl: 'Duración dos preitos contra a Administración', eu: 'Administrazioaren aurkako auzien iraupena' },
    mas({ en: 'Average months cases take in the administrative courts, where decisions of public administrations are appealed.', ca: 'Mesos que triguen de mitjana els assumptes dels jutjats contenciosos administratius, on es recorren les decisions de les administracions.', gl: 'Meses que tardan de media os asuntos dos xulgados do contencioso-administrativo, onde se recorren as decisións das administracións.', eu: 'Administrazioarekiko auzien epaitegietan kasuek batez beste irauten dituzten hilabeteak; bertan errekurritzen dira administrazioen erabakiak.' }, CGPJ)),
  'justicia-duracion-social': f(
    { en: 'Length of labour lawsuits', ca: 'Durada dels plets laborals', gl: 'Duración dos preitos laborais', eu: 'Lan-auzien iraupena' },
    mas({ en: 'Average months cases take in the labour courts: dismissals, wage claims, Social Security and labour disputes.', ca: 'Mesos que triguen de mitjana els assumptes dels jutjats socials: acomiadaments, reclamacions de salari, Seguretat Social i conflictes de treball.', gl: 'Meses que tardan de media os asuntos dos xulgados do social: despedimentos, reclamacións de salario, Seguridade Social e conflitos de traballo.', eu: 'Lan-arloko epaitegietan kasuek batez beste irauten dituzten hilabeteak: kaleratzeak, soldata-erreklamazioak, Gizarte Segurantza eta lan-gatazkak.' }, CGPJ)),
  'justicia-duracion-despidos': f(
    { en: 'Length of dismissal trials', ca: 'Durada dels judicis per acomiadament', gl: 'Duración dos xuízos por despedimento', eu: 'Kaleratze-epaiketen iraupena' },
    mas({ en: 'Average months that dismissal claims take in the labour courts.', ca: 'Mesos que triguen de mitjana les demandes per acomiadament als jutjats socials.', gl: 'Meses que tardan de media as demandas por despedimento nos xulgados do social.', eu: 'Kaleratze-demandek lan-arloko epaitegietan batez beste irauten dituzten hilabeteak.' }, CGPJ)),
  'condenados-tasa': f(
    { en: 'People convicted per 1,000 adults', ca: 'Persones condemnades per cada 1.000 adults', gl: 'Persoas condenadas por cada 1.000 adultos', eu: 'Kondenatutako pertsonak 1.000 helduko' },
    { en: 'People aged 18 or over with at least one final conviction recorded in the year in the Central Register of Convicted Persons, per 1,000 inhabitants of that age on 1 July. Each person counts once even if they have several convictions. By region and province, according to the location of the convicting court, not the person\'s residence. It measures court activity, not how many offences are committed.', ca: 'Persones de 18 anys o més amb almenys una condemna ferma inscrita durant l\'any al Registre Central de Penats, per cada 1.000 habitants d\'aquesta edat a 1 de juliol. Cada persona compta una vegada encara que tingui diverses condemnes. Per comunitat i província, segons el lloc del jutjat que condemna, no la residència de la persona. Mesura l\'activitat dels jutjats, no quants delictes es cometen.', gl: 'Persoas de 18 anos ou máis con polo menos unha condena firme inscrita no ano no Rexistro Central de Penados, por cada 1.000 habitantes desa idade a 1 de xullo. Cada persoa conta unha vez aínda que teña varias condenas. Por comunidade e provincia, segundo o lugar do xulgado que condena, non a residencia da persoa. Mide a actividade dos xulgados, non cantos delitos se cometen.', eu: 'Zigortuen Erregistro Nagusian urtean inskribatutako gutxienez kondena irmo bat duten 18 urte edo gehiagoko pertsonak, adin horretako 1.000 biztanleko uztailaren 1ean. Pertsona bakoitzak behin kontatzen du hainbat kondena izan arren. Erkidegoka eta probintziaka, kondenatzen duen epaitegiaren tokiaren arabera, ez pertsonaren bizilekuaren arabera. Epaitegien jarduera neurtzen du, ez zenbat delitu egiten diren.' }),
  'presos': f(
    { en: 'People in prison', ca: 'Persones a la presó', gl: 'Persoas en prisión', eu: 'Espetxean dauden pertsonak' },
    { en: 'People held in Spain\'s prisons on the reference day of the year (pre-trial detainees and convicted prisoners, including prisons in Catalonia, run by the Generalitat). It is the latest year Eurostat compiles for the whole of Spain: Prison Institutions, the Generalitat of Catalonia and the Basque Government publish more recent monthly figures for their prisons, which the website does not yet include.', ca: 'Persones preses a les presons d\'Espanya el dia de referència de l\'any (presos preventius i penats, incloses les presons de Catalunya, que gestiona la Generalitat). És l\'últim any que reuneix Eurostat per a tot Espanya: Institucions Penitenciàries, la Generalitat de Catalunya i el Govern Basc publiquen cada mes xifres més recents de les seves presons, que la web encara no recull.', gl: 'Persoas presas nos cárceres de España o día de referencia do ano (presos preventivos e penados, incluídos os cárceres de Cataluña, que xestiona a Generalitat). É o último ano que reúne Eurostat para toda España: Institucións Penitenciarias, a Generalitat de Cataluña e o Goberno Vasco publican cada mes cifras máis recentes dos seus cárceres, que a web aínda non recolle.', eu: 'Urteko erreferentzia-egunean Espainiako espetxeetan dauden presoak (behin-behineko presoak eta zigortuak, Generalitatek kudeatzen dituen Kataluniako espetxeak barne). Eurostatek Espainia osorako biltzen duen azken urtea da: Espetxe Erakundeek, Kataluniako Generalitatek eta Eusko Jaurlaritzak beren espetxeen hileko zifra berriagoak argitaratzen dituzte, webguneak oraindik jasotzen ez dituenak.' }),
  'presos-100mil': f(
    { en: 'People in prison per 100,000 inhabitants', ca: 'Persones a la presó per cada 100.000 habitants', gl: 'Persoas en prisión por cada 100.000 habitantes', eu: 'Espetxean dauden pertsonak 100.000 biztanleko' },
    { en: 'Prisoners (pre-trial and convicted) per 100,000 inhabitants, on the reference day of the year. It is used to compare with other EU countries.', ca: 'Persones preses (preventives i penades) per cada 100.000 habitants, el dia de referència de l\'any. Serveix per comparar amb altres països de la UE.', gl: 'Persoas presas (preventivas e penadas) por cada 100.000 habitantes, o día de referencia do ano. Serve para comparar con outros países da UE.', eu: 'Presoak (behin-behinekoak eta zigortuak) 100.000 biztanleko, urteko erreferentzia-egunean. EBko beste herrialde batzuekin alderatzeko balio du.' }),
  'corrupcion-acusados': f(
    { en: 'Defendants in corruption cases', ca: 'Acusats en processos per corrupció', gl: 'Acusados en procesos por corrupción', eu: 'Ustelkeria-prozesuetako akusatuak' },
    { en: `People (and companies or other legal persons) accused or indicted for corruption offences ${CORRUP.en}. Each counts in the quarter in which oral trial is opened against them or they are indicted, not when the investigation starts, and the events being tried are usually from years before. It measures court activity, not how much corruption there is.`, ca: `Persones (i empreses o altres persones jurídiques) acusades o processades per delictes de corrupció ${CORRUP.ca}. Cadascuna compta en el trimestre en què s'obre judici oral contra ella o se'n dicta el processament, no quan comença la investigació, i els fets que es jutgen solen ser d'anys abans. Mesura l'activitat dels tribunals, no quanta corrupció hi ha.`, gl: `Persoas (e empresas ou outras persoas xurídicas) acusadas ou procesadas por delitos de corrupción ${CORRUP.gl}. Cada unha conta no trimestre en que se abre xuízo oral contra ela ou se dita o seu procesamento, non cando comeza a investigación, e os feitos que se xulgan adoitan ser de anos antes. Mide a actividade dos tribunais, non canta corrupción hai.`, eu: `Ustelkeria-delituengatik akusatutako edo auzipetutako pertsonak (eta enpresak edo beste pertsona juridiko batzuk), ${CORRUP.eu}. Bakoitzak bere aurka ahozko epaiketa irekitzen den edo auzipetzea ematen den hiruhilekoan kontatzen du, ez ikerketa hasten denean, eta epaitzen diren egitateak urte batzuk lehenagokoak izan ohi dira. Auzitegien jarduera neurtzen du, ez zenbat ustelkeria dagoen.` }),
  'corrupcion-sentencias': f(
    { en: 'Judgments in corruption cases', ca: 'Sentències en processos per corrupció', gl: 'Sentenzas en procesos por corrupción', eu: 'Ustelkeria-prozesuetako epaiak' },
    { en: `Judgments handed down in corruption proceedings ${CORRUP.en}: convictions, acquittals or cases ending for other reasons.`, ca: `Sentències dictades en procediments per corrupció ${CORRUP.ca}: condemnatòries, absolutòries o que acaben per altres causes.`, gl: `Sentenzas ditadas en procedementos por corrupción ${CORRUP.gl}: condenatorias, absolutorias ou que rematan por outras causas.`, eu: `Ustelkeria-prozeduretan emandako epaiak, ${CORRUP.eu}: kondenatzaileak, absoluzio-epaiak edo beste arrazoi batzuengatik amaitzen direnak.` }),
  'corrupcion-condenas-pct': f(
    { en: 'Corruption judgments that convict', ca: 'Sentències per corrupció que condemnen', gl: 'Sentenzas por corrupción que condenan', eu: 'Kondenatzen duten ustelkeria-epaiak' },
    { en: 'Out of every 100 judgments handed down in corruption proceedings in the last twelve months, how many convict in whole or in part (with or without the defendant\'s agreement). The rest acquit or end for other reasons.', ca: 'De cada 100 sentències dictades en procediments per corrupció en els últims dotze mesos, quantes condemnen del tot o en part (amb conformitat de l\'acusat o sense). La resta absolen o acaben per altres causes.', gl: 'De cada 100 sentenzas ditadas en procedementos por corrupción nos últimos doce meses, cantas condenan do todo ou en parte (con ou sen conformidade do acusado). O resto absolven ou rematan por outras causas.', eu: 'Azken hamabi hilabeteetan ustelkeria-prozeduretan emandako 100 epaitik, zenbatek kondenatzen duten osorik edo zati batean (akusatuaren adostasunarekin edo gabe). Gainerakoek absolbitzen dute edo beste arrazoi batzuengatik amaitzen dira.' }),
  'criminalidad-tasa': f(
    { en: 'Crime rate', ca: 'Taxa de criminalitat', gl: 'Taxa de criminalidade', eu: 'Kriminalitate-tasa' },
    { en: 'Criminal offences per 1,000 inhabitants. Offences known to the security forces in the last 12 months, divided by the INE population.', ca: 'Infraccions penals per cada 1.000 habitants. Fets coneguts per les forces de seguretat en els últims 12 mesos, dividits entre la població de l\'INE.', gl: 'Infraccións penais por cada 1.000 habitantes. Feitos coñecidos polas forzas de seguridade nos últimos 12 meses, divididos entre a poboación do INE.', eu: 'Zigor-arau hausteak 1.000 biztanleko. Segurtasun-indarrek azken 12 hilabeteetan ezagututako egitateak, INEren biztanleriarekin zatituta.' }),
  'criminalidad-infracciones': f(
    { en: 'Criminal offences', ca: 'Infraccions penals', gl: 'Infraccións penais', eu: 'Zigor-arau hausteak' },
    mas({ en: 'Total number of criminal offences (conventional crime and cybercrime).', ca: 'Nombre total d\'infraccions penals (delictes convencionals i ciberdelictes).', gl: 'Número total de infraccións penais (delitos convencionais e ciberdelitos).', eu: 'Zigor-arau hausteen guztizko kopurua (delitu konbentzionalak eta ziberdelituak).' }, FFCC)),
  'criminalidad-hurtos': CRIM({ en: 'Thefts', ca: 'Furts', gl: 'Furtos', eu: 'Lapurretak' }, { en: 'Thefts', ca: 'Furts', gl: 'Furtos', eu: 'Lapurretak' }),
  'criminalidad-robos-violencia': CRIM({ en: 'Robberies with violence or intimidation', ca: 'Robatoris amb violència o intimidació', gl: 'Roubos con violencia ou intimidación', eu: 'Indarkeriazko edo larderiazko lapurretak' }, { en: 'Robberies with violence', ca: 'Robatoris amb violència', gl: 'Roubos con violencia', eu: 'Indarkeriazko lapurretak' }),
  'criminalidad-robos-domicilios': CRIM({ en: 'Burglaries of homes', ca: 'Robatoris amb força en domicilis', gl: 'Roubos con forza en domicilios', eu: 'Etxebizitzetan indarrez egindako lapurretak' }, { en: 'Home burglaries', ca: 'Robatoris en habitatges', gl: 'Roubos en vivendas', eu: 'Etxebizitzetako lapurretak' }),
  'criminalidad-vehiculos': CRIM({ en: 'Vehicle thefts', ca: 'Sostraccions de vehicles', gl: 'Subtraccións de vehículos', eu: 'Ibilgailu-lapurretak' }, { en: 'Vehicle thefts', ca: 'Robatoris de vehicles', gl: 'Roubos de vehículos', eu: 'Ibilgailu-lapurretak' }),
  'criminalidad-drogas': CRIM({ en: 'Drug trafficking offences', ca: 'Delictes de tràfic de drogues', gl: 'Delitos de tráfico de drogas', eu: 'Droga-trafikoko delituak' }, { en: 'Drug trafficking', ca: 'Tràfic de drogues', gl: 'Tráfico de drogas', eu: 'Droga-trafikoa' }),
  'criminalidad-sexual': CRIM({ en: 'Offences against sexual freedom', ca: 'Delictes contra la llibertat sexual', gl: 'Delitos contra a liberdade sexual', eu: 'Sexu-askatasunaren aurkako delituak' }, { en: 'Sexual offences', ca: 'Delictes sexuals', gl: 'Delitos sexuais', eu: 'Sexu-delituak' }),
  'criminalidad-violaciones': CRIM({ en: 'Sexual assaults with penetration', ca: 'Agressions sexuals amb penetració', gl: 'Agresións sexuais con penetración', eu: 'Sartzearekin egindako sexu-erasoak' }, { en: 'Sexual assaults with penetration', ca: 'Agressions sexuals amb penetració', gl: 'Agresións sexuais con penetración', eu: 'Sartzearekin egindako sexu-erasoak' }),
  'incibe-incidentes': f(
    { en: 'Cybersecurity incidents handled by INCIBE', ca: 'Incidents de ciberseguretat gestionats per INCIBE', gl: 'Incidentes de ciberseguridade xestionados por INCIBE', eu: 'INCIBEk kudeatutako zibersegurtasuneko gorabeherak' },
    { en: 'Incidents handled each year by the Spanish National Cybersecurity Institute. This measures its workload. The total differs from both cyberattacks in Spain and cybercrimes recorded by the Interior Ministry.',
      ca: 'Incidents que gestiona cada any l’Institut Nacional de Ciberseguretat. La xifra reflecteix la seva activitat i no equival al total de ciberatacs a Espanya ni als ciberdelictes registrats per Interior.',
      gl: 'Incidentes que xestiona cada ano o Instituto Nacional de Ciberseguridade. A cifra reflicte a súa actividade e non equivale ao total de ciberataques en España nin aos ciberdelitos rexistrados por Interior.',
      eu: 'Zibersegurtasuneko Institutu Nazionalak urtero kudeatzen dituen gorabeherak. Erakundearen jarduera neurtzen du. Espainiako zibererasoen kopurua eta Barne Ministerioak erregistratutako ziberdelituena bestelako neurriak dira.' }),
  'incibe-fraude': f(
    { en: 'Online fraud handled by INCIBE', ca: 'Frau en línia gestionat per INCIBE', gl: 'Fraude en liña xestionada por INCIBE', eu: 'INCIBEk kudeatutako Interneteko iruzurrak' },
    { en: 'Online fraud incidents handled by INCIBE each year. Some cases may also count as phishing, so adding the figures could count them twice.',
      ca: 'Incidents de frau per internet que gestiona INCIBE cada any. Un cas també pot comptar com a pesca de credencials, de manera que no s’han de sumar les dues xifres.',
      gl: 'Incidentes de fraude por internet que xestiona INCIBE cada ano. Un caso tamén pode contar como phishing, polo que non se deben sumar as dúas cifras.',
      eu: 'INCIBEk urtero kudeatzen dituen Interneteko iruzurrak. Kasu bera phishing gisa ere zenbatu daitekeenez, bi kopuruak ez dira batu behar.' }),
  'incibe-phishing': f(
    { en: 'Phishing incidents handled by INCIBE', ca: 'Incidents de pesca de credencials (phishing) gestionats per INCIBE', gl: 'Incidentes de phishing xestionados por INCIBE', eu: 'INCIBEk kudeatutako phishing kasuak' },
    { en: 'Cases where someone impersonates a trusted person or organisation to obtain personal or banking details.',
      ca: 'Casos en què algú es fa passar per una persona o entitat de confiança per obtenir dades personals o bancàries.',
      gl: 'Casos nos que alguén se fai pasar por unha persoa ou entidade de confianza para obter datos persoais ou bancarios.',
      eu: 'Datu pertsonalak edo bankukoak lortzeko, iruzurgileak konfiantzazko pertsona edo erakunde baten izenean jarduten duela sinetsarazten dio biktimari.' }),
  'incibe-ransomware': f(
    { en: 'Ransomware incidents handled by INCIBE', ca: 'Incidents de segrest digital gestionats per INCIBE', gl: 'Incidentes de secuestro dixital xestionados por INCIBE', eu: 'INCIBEk kudeatutako bahiketa digitalak' },
    { en: 'Ransomware cases handled by INCIBE each year. Attackers block access to files or systems and demand a ransom.',
      ca: 'Segrestos digitals que gestiona INCIBE cada any. Els atacants bloquegen l’accés a fitxers o sistemes i demanen un rescat.',
      gl: 'Secuestros dixitais que xestiona INCIBE cada ano. Os atacantes bloquean o acceso a ficheiros ou sistemas e esixen un rescate.',
      eu: 'INCIBEk urtero kudeatzen dituen bahiketa digitalak. Erasotzaileek fitxategi edo sistemetarako sarbidea blokeatu eta erreskatea eskatzen dute.' }),
  'incibe-sistemas-vulnerables': f(
    { en: 'Vulnerable systems detected by INCIBE', ca: 'Sistemes vulnerables detectats per INCIBE', gl: 'Sistemas vulnerables detectados por INCIBE', eu: 'INCIBEk atzemandako sistema kalteberak' },
    { en: 'Systems in which INCIBE finds security weaknesses each year. A vulnerability can exist without anyone exploiting it.',
      ca: 'Sistemes en què INCIBE detecta febleses de seguretat durant l’any. Detectar una vulnerabilitat no implica que algú l’hagi aprofitada.',
      gl: 'Sistemas nos que INCIBE detecta fallos de seguridade durante o ano. Detectar unha vulnerabilidade non implica que alguén a aproveitase.',
      eu: 'INCIBEk urtean zehar segurtasun ahuleziak antzeman dizkien sistemak. Ahulezia bat aurkitzeak ez du esan nahi inork baliatu duenik.' }),
  'incibe-consultas-017': f(
    { en: 'Enquiries to the INCIBE 017 helpline', ca: 'Consultes al 017 d’INCIBE', gl: 'Consultas ao 017 de INCIBE', eu: 'INCIBEren 017 zerbitzuko kontsultak' },
    { en: 'Enquiries handled by the INCIBE cybersecurity helpline by phone, chat and email. Includes prevention advice and requests for help after an incident.',
      ca: 'Consultes que atén la línia d’ajuda en ciberseguretat d’INCIBE per telèfon, xat i correu electrònic. Inclou dubtes sobre prevenció i peticions d’ajuda després d’un incident.',
      gl: 'Consultas que atende a liña de axuda en ciberseguridade de INCIBE por teléfono, chat e correo electrónico. Inclúe dúbidas sobre prevención e peticións de axuda tras un incidente.',
      eu: 'INCIBEren zibersegurtasuneko laguntza zerbitzuak telefonoz, txatez eta posta elektronikoz erantzundako kontsultak. Prebentzioari buruzko galderak eta gorabeheren ondorengo laguntza eskaerak biltzen ditu.' }),
  'delitos-odio': f(
    { en: 'Hate crimes', ca: 'Delictes d\'odi', gl: 'Delitos de odio', eu: 'Gorroto-delituak' },
    { en: 'Hate crimes and incidents known to the security forces in the year: due to racism or xenophobia, ideology, sexual orientation or gender identity, beliefs, disability, aporophobia and other motives. It includes criminal and administrative offences, like the Interior Ministry\'s annual report. It measures what is reported or detected, not everything that happens.', ca: 'Delictes i incidents d\'odi coneguts per les forces de seguretat durant l\'any: per racisme o xenofòbia, ideologia, orientació sexual o identitat de gènere, creences, discapacitat, aporofòbia i altres motius. Inclou les infraccions penals i les administratives, com l\'informe anual d\'Interior. Mesura el que es denuncia o es detecta, no tot el que passa.', gl: 'Delitos e incidentes de odio coñecidos polas forzas de seguridade no ano: por racismo ou xenofobia, ideoloxía, orientación sexual ou identidade de xénero, crenzas, discapacidade, aporofobia e outros motivos. Inclúe as infraccións penais e as administrativas, como o informe anual de Interior. Mide o que se denuncia ou se detecta, non todo o que ocorre.', eu: 'Segurtasun-indarrek urtean ezagututako gorroto-delituak eta -gertakariak: arrazakeria edo xenofobia, ideologia, sexu-orientazioa edo genero-identitatea, sinesmenak, desgaitasuna, aporofobia eta beste arrazoi batzuengatik. Zigor-arau hausteak eta administratiboak barne, Barne Ministerioaren urteko txostenak bezala. Salatzen edo detektatzen dena neurtzen du, ez gertatzen den guztia.' }),
  'delitos-odio-tasa': f(
    { en: 'Hate crimes per inhabitant', ca: 'Delictes d\'odi per habitant', gl: 'Delitos de odio por habitante', eu: 'Gorroto-delituak biztanleko' },
    { en: 'Hate crimes and incidents known to the security forces in the year per 100,000 inhabitants, with the INE population on 1 July. It is used to compare regions of different sizes. It measures what is reported or detected, not everything that happens.', ca: 'Delictes i incidents d\'odi coneguts per les forces de seguretat durant l\'any per cada 100.000 habitants, amb la població de l\'INE a 1 de juliol. Serveix per comparar comunitats de mida diferent. Mesura el que es denuncia o es detecta, no tot el que passa.', gl: 'Delitos e incidentes de odio coñecidos polas forzas de seguridade no ano por cada 100.000 habitantes, coa poboación do INE a 1 de xullo. Serve para comparar comunidades de distinto tamaño. Mide o que se denuncia ou se detecta, non todo o que ocorre.', eu: 'Segurtasun-indarrek urtean ezagututako gorroto-delituak eta -gertakariak 100.000 biztanleko, INEren uztailaren 1eko biztanleriarekin. Tamaina desberdineko erkidegoak alderatzeko balio du. Salatzen edo detektatzen dena neurtzen du, ez gertatzen den guztia.' }),
  'criminalidad-homicidios': CRIM({ en: 'Completed intentional homicides and murders', ca: 'Homicidis dolosos i assassinats consumats', gl: 'Homicidios dolosos e asasinatos consumados', eu: 'Nahitako hilketa eta erailketa burutuak' }, { en: 'Homicides and murders', ca: 'Homicidis i assassinats', gl: 'Homicidios e asasinatos', eu: 'Hilketak eta erailketak' }),
  'criminalidad-ciber': f(
    { en: 'Cybercrime', ca: 'Ciberdelinqüència', gl: 'Ciberdelincuencia', eu: 'Ziberdelinkuentzia' },
    mas({ en: 'Criminal offences committed online, mainly computer fraud. The series starts at the end of 2022. Offences per 100,000 inhabitants.', ca: 'Infraccions penals comeses per internet, sobretot estafes informàtiques. La sèrie comença a finals del 2022. Infraccions per cada 100.000 habitants.', gl: 'Infraccións penais cometidas por internet, sobre todo estafas informáticas. A serie comeza a finais de 2022. Infraccións por cada 100.000 habitantes.', eu: 'Interneten bidez egindako zigor-arau hausteak, batez ere iruzur informatikoak. Seriea 2022 amaieran hasten da. Arau hausteak 100.000 biztanleko.' }, FFCC)),
  'gasto-por-alumno': f(
    { en: 'Education spending per pupil', ca: 'Despesa en educació per alumne', gl: 'Gasto en educación por alumno', eu: 'Hezkuntza-gastua ikasleko' },
    { en: 'What is spent in a year in schools, public and private, per full-time pupil, from the second cycle of pre-school to university (public and private spending, without grants going to families). Eurostat calculates it with the education spending statistics sent by the Ministry of Education; it takes about two years.', ca: 'El que es gasta en un any als centres educatius, públics i privats, per cada alumne a temps complet, des del segon cicle d\'infantil fins a la universitat (despesa pública i privada, sense les beques que van a les famílies). Ho calcula Eurostat amb l\'estadística de despesa en educació que li envia el Ministeri d\'Educació; triga uns dos anys.', gl: 'O que se gasta nun ano nos centros educativos, públicos e privados, por cada alumno a tempo completo, desde o segundo ciclo de infantil ata a universidade (gasto público e privado, sen as bolsas que van ás familias). Calcúlao Eurostat coa estatística de gasto en educación que lle envía o Ministerio de Educación; tarda uns dous anos.', eu: 'Urtebetean ikastetxe publiko eta pribatuetan lanaldi osoko ikasle bakoitzeko gastatzen dena, haur hezkuntzako bigarren ziklotik unibertsitatera (gastu publikoa eta pribatua, familiei doazen bekarik gabe). Eurostatek kalkulatzen du Hezkuntza Ministerioak bidaltzen dion hezkuntza-gastuaren estatistikarekin; bi urte inguru behar ditu.' }),
  'gasto-por-universitario': f(
    { en: 'University spending per student', ca: 'Despesa a la universitat per estudiant', gl: 'Gasto na universidade por estudante', eu: 'Unibertsitateko gastua ikasleko' },
    { en: 'What is spent in a year in universities and higher vocational training, public and private, per full-time student (including the research they carry out). Eurostat calculates it with data sent by the Ministry; it takes about two years.', ca: 'El que es gasta en un any a les universitats i la formació professional superior, públiques i privades, per cada estudiant a temps complet (inclou la recerca que fan). Ho calcula Eurostat amb les dades que li envia el Ministeri; triga uns dos anys.', gl: 'O que se gasta nun ano nas universidades e a formación profesional superior, públicas e privadas, por cada estudante a tempo completo (inclúe a investigación que fan). Calcúlao Eurostat cos datos que lle envía o Ministerio; tarda uns dous anos.', eu: 'Urtebetean unibertsitateetan eta goi-mailako lanbide-heziketan, publiko eta pribatuetan, lanaldi osoko ikasle bakoitzeko gastatzen dena (egiten duten ikerketa barne). Eurostatek kalkulatzen du Ministerioak bidaltzen dizkion datuekin; bi urte inguru behar ditu.' }),
  'anos-vida-saludable': f(
    { en: 'Healthy life years', ca: 'Anys de vida amb bona salut', gl: 'Anos de vida con boa saúde', eu: 'Osasun oneko bizi-urteak' },
    { en: 'Years a person is expected to live at birth without health limitations in daily activities (healthy life expectancy). Eurostat calculates it with life expectancy and the Living Conditions Survey.', ca: 'Anys que s\'espera viure en néixer sense limitacions de salut en les activitats de cada dia (esperança de vida en bona salut). La calcula Eurostat amb l\'esperança de vida i l\'Enquesta de Condicions de Vida.', gl: 'Anos que se espera vivir ao nacer sen limitacións de saúde nas actividades de cada día (esperanza de vida en boa saúde). Calcúlaa Eurostat coa esperanza de vida e a Enquisa de Condicións de Vida.', eu: 'Jaiotzean eguneroko jardueretan osasun-mugarik gabe bizitzea espero den urteak (osasun oneko bizi-itxaropena). Eurostatek kalkulatzen du bizi-itxaropenarekin eta Bizi Baldintzei buruzko Inkestarekin.' }),
  'mortalidad-evitable': f(
    { en: 'Avoidable deaths', ca: 'Morts evitables', gl: 'Mortes evitables', eu: 'Saihets daitezkeen heriotzak' },
    { en: 'Deaths under 75 that could have been avoided through prevention (tobacco, alcohol, accidents, some infections) or timely treatment, per 100,000 inhabitants and with the EU age structure. Eurostat calculates it with the common OECD and Eurostat list from INE causes of death.', ca: 'Morts de menors de 75 anys que s\'haurien pogut evitar amb prevenció (tabac, alcohol, accidents, algunes infeccions) o amb un tractament a temps, per 100.000 habitants i amb l\'estructura d\'edat de la UE. Ho calcula Eurostat amb la llista comuna de l\'OCDE i Eurostat a partir de les causes de mort de l\'INE.', gl: 'Mortes de menores de 75 anos que se poderían evitar con prevención (tabaco, alcohol, accidentes, algunhas infeccións) ou cun tratamento a tempo, por 100.000 habitantes e coa estrutura de idade da UE. Calcúlao Eurostat coa lista común da OCDE e Eurostat a partir das causas de morte do INE.', eu: 'Prebentzioarekin (tabakoa, alkohola, istripuak, infekzio batzuk) edo garaiz emandako tratamendu batekin saihestu zitezkeen 75 urtetik beherakoen heriotzak, 100.000 biztanleko eta EBren adin-egiturarekin. Eurostatek kalkulatzen du ELGAren eta Eurostaten zerrenda komunarekin, INEren heriotza-arrazoietatik abiatuta.' }),
  'mortalidad-tratable': f(
    { en: 'Treatable deaths', ca: 'Morts que es podien haver tractat a temps', gl: 'Mortes que se podían tratar a tempo', eu: 'Garaiz trata zitezkeen heriotzak' },
    { en: 'Deaths under 75 that healthcare could have avoided with timely diagnosis and treatment, per 100,000 inhabitants and with the EU age structure (treatable mortality, according to Eurostat). It is one of the measures of healthcare quality.', ca: 'Morts de menors de 75 anys que la sanitat hauria pogut evitar amb un diagnòstic i un tractament a temps, per 100.000 habitants i amb l\'estructura d\'edat de la UE (mortalitat tractable, segons Eurostat). És una de les mesures de la qualitat de la sanitat.', gl: 'Mortes de menores de 75 anos que a sanidade podería evitar cun diagnóstico e un tratamento a tempo, por 100.000 habitantes e coa estrutura de idade da UE (mortalidade tratable, segundo Eurostat). É unha das medidas da calidade da sanidade.', eu: 'Osasun-sistemak garaiz egindako diagnostiko eta tratamendu batekin saihestu zitzakeen 75 urtetik beherakoen heriotzak, 100.000 biztanleko eta EBren adin-egiturarekin (hilkortasun tratagarria, Eurostaten arabera). Osasun-sistemaren kalitatearen neurrietako bat da.' }),
  'medicos': f(
    { en: 'Practising doctors', ca: 'Metges en exercici', gl: 'Médicos en exercicio', eu: 'Jardunean dauden medikuak' },
    { en: 'Doctors treating patients per 100,000 inhabitants.', ca: 'Metges que atenen pacients per cada 100.000 habitants.', gl: 'Médicos que atenden pacientes por cada 100.000 habitantes.', eu: 'Gaixoak artatzen dituzten medikuak 100.000 biztanleko.' }),
  'enfermeras': f(
    { en: 'Practising nurses', ca: 'Infermeres en exercici', gl: 'Enfermeiras en exercicio', eu: 'Jardunean dauden erizainak' },
    { en: 'Nursing professionals treating patients per 100,000 inhabitants.', ca: 'Professionals d\'infermeria que atenen pacients per cada 100.000 habitants.', gl: 'Profesionais de enfermaría que atenden pacientes por cada 100.000 habitantes.', eu: 'Gaixoak artatzen dituzten erizaintzako profesionalak 100.000 biztanleko.' }),
  'necesidades-medicas-no-atendidas': f(
    { en: 'People who could not see a doctor', ca: 'Persones que no van poder anar al metge', gl: 'Persoas que non puideron ir ao médico', eu: 'Medikuarengana joan ezin izan zuten pertsonak' },
    mas({ en: 'People aged 16 or over who say that in the last year they needed a medical consultation or treatment and did not get it because it was expensive, too far away or because of the waiting list.', ca: 'Persones de 16 anys o més que diuen que l\'últim any van necessitar una consulta o un tractament mèdic i no el van tenir perquè era car, perquè era lluny o per la llista d\'espera.', gl: 'Persoas de 16 anos ou máis que din que no último ano necesitaron unha consulta ou un tratamento médico e non o tiveron porque era caro, porque estaba lonxe ou pola lista de espera.', eu: 'Azken urtean kontsulta edo tratamendu mediko bat behar izan eta garestia zelako, urrun zegoelako edo itxaron-zerrendagatik izan ez zutela dioten 16 urte edo gehiagoko pertsonak.' }, ECV)),
  'necesidades-medicas-lista-espera': f(
    { en: 'People who could not see a doctor because of the waiting list', ca: 'Persones que no van poder anar al metge per la llista d\'espera', gl: 'Persoas que non puideron ir ao médico pola lista de espera', eu: 'Itxaron-zerrendagatik medikuarengana joan ezin izan zuten pertsonak' },
    mas({ en: 'People aged 16 or over who say that in the last year they needed a medical consultation or treatment and did not get it because of the waiting list.', ca: 'Persones de 16 anys o més que diuen que l\'últim any van necessitar una consulta o un tractament mèdic i no el van tenir per la llista d\'espera.', gl: 'Persoas de 16 anos ou máis que din que no último ano necesitaron unha consulta ou un tratamento médico e non o tiveron pola lista de espera.', eu: 'Azken urtean kontsulta edo tratamendu mediko bat behar izan eta itxaron-zerrendagatik izan ez zutela dioten 16 urte edo gehiagoko pertsonak.' }, ECV)),
  'camas-hospital': f(
    { en: 'Hospital beds', ca: 'Llits d\'hospital', gl: 'Camas de hospital', eu: 'Ospitale-oheak' },
    { en: 'Hospital beds in operation per 100,000 inhabitants.', ca: 'Llits hospitalaris en funcionament per cada 100.000 habitants.', gl: 'Camas hospitalarias en funcionamento por cada 100.000 habitantes.', eu: 'Martxan dauden ospitale-oheak 100.000 biztanleko.' }),
  'pisa-matematicas': PISA({ en: 'mathematics', ca: 'matemàtiques', gl: 'matemáticas', eu: 'matematikan' }, { en: 'mathematics', ca: 'matemàtiques', gl: 'matemáticas', eu: 'matematikan' }),
  'pisa-lectura': PISA({ en: 'reading', ca: 'lectura', gl: 'lectura', eu: 'irakurmenean' }, { en: 'reading', ca: 'lectura', gl: 'lectura', eu: 'irakurmenean' }),
  'pisa-ciencias': PISA({ en: 'science', ca: 'ciències', gl: 'ciencias', eu: 'zientzietan' }, { en: 'science', ca: 'ciències', gl: 'ciencias', eu: 'zientzietan' }),
  'alumnos-por-profesor-primaria': f(
    { en: 'Pupils per teacher in primary', ca: 'Alumnes per professor a primària', gl: 'Alumnos por profesor en primaria', eu: 'Ikasleak irakasleko lehen hezkuntzan' },
    { en: 'Primary school pupils per full-time teacher.', ca: 'Alumnes d\'educació primària per cada professor a temps complet.', gl: 'Alumnos de educación primaria por cada profesor a tempo completo.', eu: 'Lehen hezkuntzako ikasleak lanaldi osoko irakasle bakoitzeko.' }),
  'alumnos-por-profesor-eso': f(
    { en: 'Pupils per teacher in lower secondary (ESO)', ca: 'Alumnes per professor a l\'ESO', gl: 'Alumnos por profesor na ESO', eu: 'Ikasleak irakasleko DBHn' },
    { en: 'Pupils in the first stage of secondary education (ESO) per full-time teacher.', ca: 'Alumnes de la primera etapa de secundària (l\'ESO) per cada professor a temps complet.', gl: 'Alumnos da primeira etapa de secundaria (a ESO) por cada profesor a tempo completo.', eu: 'Bigarren hezkuntzako lehen etapako (DBH) ikasleak lanaldi osoko irakasle bakoitzeko.' }),
  "formacion-adultos": {
    en: ["Adults who keep learning", "People aged 25 to 64 who took some course or study, formal or not, in the four weeks before the survey (lifelong learning). The Ministry of Education gives the latest year earlier with the INE's Labour Force Survey, like the figure for each region."],
    ca: ["Adults que continuen formant-se", "Persones de 25 a 64 anys que han seguit algun curs o estudi, reglat o no, en les quatre setmanes anteriors a l'enquesta (formació permanent). L'últim any el dona abans el Ministeri d'Educació amb l'EPA de l'INE, igual que la dada de cada comunitat."],
    gl: ["Adultos que seguen formándose", "Persoas de 25 a 64 anos que seguiron algún curso ou estudo, regrado ou non, nas catro semanas anteriores á enquisa (formación permanente). O último ano dáo antes o Ministerio de Educación coa EPA do INE, igual ca o dato de cada comunidade."],
    eu: ["Prestatzen jarraitzen duten helduak", "Inkestaren aurreko lau asteetan ikastaro edo ikasketaren bat, arautua edo ez, egin duten 25 eta 64 urte bitarteko pertsonak (etengabeko prestakuntza). Azken urtea Hezkuntza Ministerioak lehenago ematen du INEren BAIrekin, erkidego bakoitzeko datua bezala."],
  },
  "menores-condenados": {
    en: ["Convicted minors", "Minors aged 14 to 17 convicted by final judgment in the year, according to the central register of judgments on the criminal responsibility of minors."],
    ca: ["Menors condemnats", "Menors de 14 a 17 anys condemnats per sentència ferma durant l'any, segons el Registre Central de Sentències de Responsabilitat Penal dels Menors."],
    gl: ["Menores condenados", "Menores de 14 a 17 anos condenados por sentenza firme no ano, segundo o Rexistro Central de Sentenzas de Responsabilidade Penal dos Menores."],
    eu: ["Kondenatutako adingabeak", "Urtean epai irmoz kondenatutako 14 eta 17 urte bitarteko adingabeak, Adingabeen Erantzukizun Penaleko Epaien Erregistro Zentralaren arabera."],
  },
  "violencia-genero-victimas-protegidas": {
    en: ["Women with a protection order for gender violence", "Women victims of gender violence with a protection order or precautionary measures in the cases entered in the year in the central register for the protection of victims of domestic and gender violence."],
    ca: ["Dones amb ordre de protecció per violència de gènere", "Dones víctimes de violència de gènere amb ordre de protecció o mesures cautelars en els assumptes inscrits durant l'any al Registre Central per a la Protecció de les Víctimes de la Violència Domèstica i de Gènere."],
    gl: ["Mulleres con orde de protección por violencia de xénero", "Mulleres vítimas de violencia de xénero con orde de protección ou medidas cautelares nos asuntos inscritos no ano no Rexistro Central para a Protección das Vítimas da Violencia Doméstica e de Xénero."],
    eu: ["Genero-indarkeriagatik babes-agindua duten emakumeak", "Genero-indarkeriaren biktima diren emakumeak, babes-agindua edo kautelazko neurriak dituztenak, urtean Etxeko eta Genero Indarkeriaren Biktimak Babesteko Erregistro Zentralean inskribatutako gaietan."],
  },
  "fallecidos-accidentes-tren": {
    en: ["Deaths in railway accidents", "People killed in a year in significant railway accidents: collisions, derailments, level crossings and people hit by moving trains (most are people crossing or walking on the track). Suicides are not counted. Published by Eurostat with data from Spain's railway safety agency."],
    ca: ["Morts en accidents ferroviaris", "Persones mortes en un any en accidents ferroviaris greus: col·lisions, descarrilaments, passos a nivell i atropellaments per trens en moviment (la majoria són persones que creuen o caminen per la via). No compta els suïcidis. Ho publica Eurostat amb les dades de l'Agència Estatal de Seguretat Ferroviària."],
    gl: ["Mortos en accidentes ferroviarios", "Persoas falecidas nun ano en accidentes ferroviarios graves: colisións, descarrilamentos, pasos a nivel e atropelos por trens en movemento (a maioría son persoas que cruzan ou camiñan pola vía). Non conta os suicidios. Publícao Eurostat cos datos da Axencia Estatal de Seguridade Ferroviaria."],
    eu: ["Tren-istripuetan hildakoak", "Urtebetean tren-istripu larrietan hildako pertsonak: talkak, errailetik ateratzeak, trenbide-pasaguneak eta mugitzen ari diren trenek harrapatutakoak (gehienak trenbidea gurutzatzen edo bertan oinez dabiltzan pertsonak dira). Ez ditu suizidioak zenbatzen. Eurostatek argitaratzen du, Trenbide Segurtasuneko Estatu Agentziaren datuekin."],
  },
  "altas-hospitalarias": {
    en: ["Hospital discharges", "Discharges in a year from Spanish hospitals (public, private and military) of patients who had been admitted. It counts completed admissions, not people: someone admitted twice counts twice. Emergency visits and consultations without admission are not included. Since 2016 INE has applied a new methodology and classifies diagnoses with ICD-10 (previously ICD-9)."],
    ca: ["Altes hospitalàries", "Altes que donen en un any els hospitals d'Espanya, públics, privats i militars, a pacients que han estat ingressats. Compta ingressos acabats, no persones: qui ingressa dues vegades compta dues. No hi entren les urgències ni les consultes sense ingrés. Des del 2016 l'INE aplica una metodologia nova i classifica els diagnòstics amb la CIM-10 (abans, la CIM-9)."],
    gl: ["Altas hospitalarias", "Altas que dan nun ano os hospitais de España, públicos, privados e militares, a pacientes que estiveron ingresados. Conta ingresos rematados, non persoas: quen ingresa dúas veces conta dúas. Non entran as urxencias nin as consultas sen ingreso. Desde 2016 o INE aplica unha metodoloxía nova e clasifica os diagnósticos coa CIE-10 (antes, a CIE-9)."],
    eu: ["Ospitaleko altak", "Espainiako ospitaleek (publikoek, pribatuek eta militarrek) urtebetean ospitaleratuta egon diren pazienteei ematen dizkieten altak. Amaitutako ospitaleratzeak zenbatzen ditu, ez pertsonak: bi aldiz ospitaleratzen denak bi balio du. Ez dira sartzen larrialdiak, ezta ospitaleratzerik gabeko kontsultak ere. 2016tik INEk metodologia berria aplikatzen du eta diagnostikoak GNS-10arekin sailkatzen ditu (lehen, GNS-9arekin)."],
  },
  "altas-hospitalarias-100mil": {
    en: ["Hospital discharges per 100,000 people", "Discharges in a year from hospitals, public and private, of admitted patients, per 100,000 inhabitants. It is INE's hospital morbidity rate. In each region it counts the discharges of the people who live there, even if the hospital is elsewhere. It counts completed admissions, not people. Since 2016 INE has applied a new methodology."],
    ca: ["Altes hospitalàries per cada 100.000 habitants", "Altes que donen en un any els hospitals, públics i privats, a pacients ingressats, per cada 100.000 habitants. És la taxa de morbiditat hospitalària de l'INE. A cada comunitat compten les altes dels qui hi viuen, encara que l'hospital sigui en una altra. Compta ingressos acabats, no persones. Des del 2016 l'INE aplica una metodologia nova."],
    gl: ["Altas hospitalarias por cada 100.000 habitantes", "Altas que dan nun ano os hospitais, públicos e privados, a pacientes ingresados, por cada 100.000 habitantes. É a taxa de morbilidade hospitalaria do INE. En cada comunidade contan as altas dos que viven nela, aínda que o hospital estea noutra. Conta ingresos rematados, non persoas. Desde 2016 o INE aplica unha metodoloxía nova."],
    eu: ["Ospitaleko altak 100.000 biztanleko", "Ospitaleek (publikoek eta pribatuek) urtebetean ospitaleratutako pazienteei ematen dizkieten altak, 100.000 biztanleko. INEren ospitaleko erikortasun-tasa da. Erkidego bakoitzean bertan bizi direnen altak zenbatzen dira, ospitalea beste batean egon arren. Amaitutako ospitaleratzeak zenbatzen ditu, ez pertsonak. 2016tik INEk metodologia berria aplikatzen du."],
  },
  "estancia-media-hospital": {
    en: ["Average length of hospital stay", "Days that each patient discharged from a hospital, public or private, spends admitted on average. The stay is the discharge date minus the admission date; admissions of zero days are not counted. Since 2016 INE has applied a new methodology."],
    ca: ["Estada mitjana a l'hospital", "Dies que passa ingressat, de mitjana, cada pacient a qui es dona l'alta en un hospital, públic o privat. L'estada és la data d'alta menys la d'ingrés; no compten els ingressos de zero dies. Des del 2016 l'INE aplica una metodologia nova."],
    gl: ["Estadía media no hospital", "Días que pasa ingresado, de media, cada paciente ao que se lle dá a alta nun hospital, público ou privado. A estadía é a data de alta menos a de ingreso; non contan os ingresos de cero días. Desde 2016 o INE aplica unha metodoloxía nova."],
    eu: ["Batez besteko egonaldia ospitalean", "Ospitale batean (publikoan edo pribatuan) alta ematen zaion paziente bakoitzak, batez beste, ospitaleratuta ematen dituen egunak. Egonaldia alta-data ken ospitaleratze-data da; zero eguneko ospitaleratzeak ez dira zenbatzen. 2016tik INEk metodologia berria aplikatzen du."],
  },
  "victimas-violencia-domestica": {
    en: ["Victims of domestic violence", "Victims of domestic violence with a protection order or precautionary measures. Cases entered during the year in the Central Register for the Protection of Victims of Domestic and Gender Violence. Domestic violence is violence against children, parents, siblings or other relatives living together; it excludes gender violence against a female partner or ex-partner."],
    ca: ["Víctimes de violència domèstica", "Víctimes de violència domèstica amb ordre de protecció o mesures cautelars. Assumptes inscrits en l'any al Registre Central per a la Protecció de les Víctimes de la Violència Domèstica i de Gènere. La violència domèstica és la que s'exerceix sobre fills, pares, germans o altres familiars que conviuen; no inclou la violència de gènere contra la parella o exparella dona."],
    gl: ["Vítimas de violencia doméstica", "Vítimas de violencia doméstica con orde de protección ou medidas cautelares. Asuntos inscritos no ano no Rexistro Central para a Protección das Vítimas da Violencia Doméstica e de Xénero. A violencia doméstica é a que se exerce sobre fillos, pais, irmáns ou outros familiares que conviven; non inclúe a violencia de xénero contra a parella ou exparella muller."],
    eu: ["Etxeko indarkeriaren biktimak", "Babes-agindua edo kautela-neurriak dituzten etxeko indarkeriaren biktimak. Urtean Etxeko eta Genero Indarkeriaren Biktimak Babesteko Erregistro Zentralean inskribatutako gaiak. Etxeko indarkeria seme-alaben, gurasoen, anai-arreben edo elkarrekin bizi diren beste senide batzuen aurkakoa da; ez du barne hartzen emakumezko bikotekide edo bikotekide ohiaren aurkako genero-indarkeria."],
  },
  "victimas-violencia-domestica-mujeres": {
    en: ["Victims of domestic violence (women)", "Victims of domestic violence (women) with a protection order or precautionary measures. Cases entered during the year in the Central Register for the Protection of Victims of Domestic and Gender Violence. Domestic violence is violence against children, parents, siblings or other relatives living together; it excludes gender violence against a female partner or ex-partner."],
    ca: ["Víctimes dones de violència domèstica", "Víctimes dones de violència domèstica amb ordre de protecció o mesures cautelars. Assumptes inscrits en l'any al Registre Central per a la Protecció de les Víctimes de la Violència Domèstica i de Gènere. La violència domèstica és la que s'exerceix sobre fills, pares, germans o altres familiars que conviuen; no inclou la violència de gènere contra la parella o exparella dona."],
    gl: ["Vítimas mulleres de violencia doméstica", "Vítimas mulleres de violencia doméstica con orde de protección ou medidas cautelares. Asuntos inscritos no ano no Rexistro Central para a Protección das Vítimas da Violencia Doméstica e de Xénero. A violencia doméstica é a que se exerce sobre fillos, pais, irmáns ou outros familiares que conviven; non inclúe a violencia de xénero contra a parella ou exparella muller."],
    eu: ["Etxeko indarkeriaren biktimak (emakumeak)", "Babes-agindua edo kautela-neurriak dituzten etxeko indarkeriaren biktimak (emakumeak). Urtean Etxeko eta Genero Indarkeriaren Biktimak Babesteko Erregistro Zentralean inskribatutako gaiak. Etxeko indarkeria seme-alaben, gurasoen, anai-arreben edo elkarrekin bizi diren beste senide batzuen aurkakoa da; ez du barne hartzen emakumezko bikotekide edo bikotekide ohiaren aurkako genero-indarkeria."],
  },
  "victimas-violencia-domestica-hombres": {
    en: ["Victims of domestic violence (men)", "Victims of domestic violence (men) with a protection order or precautionary measures. Cases entered during the year in the Central Register for the Protection of Victims of Domestic and Gender Violence. Domestic violence is violence against children, parents, siblings or other relatives living together; it excludes gender violence against a female partner or ex-partner."],
    ca: ["Víctimes homes de violència domèstica", "Víctimes homes de violència domèstica amb ordre de protecció o mesures cautelars. Assumptes inscrits en l'any al Registre Central per a la Protecció de les Víctimes de la Violència Domèstica i de Gènere. La violència domèstica és la que s'exerceix sobre fills, pares, germans o altres familiars que conviuen; no inclou la violència de gènere contra la parella o exparella dona."],
    gl: ["Vítimas homes de violencia doméstica", "Vítimas homes de violencia doméstica con orde de protección ou medidas cautelares. Asuntos inscritos no ano no Rexistro Central para a Protección das Vítimas da Violencia Doméstica e de Xénero. A violencia doméstica é a que se exerce sobre fillos, pais, irmáns ou outros familiares que conviven; non inclúe a violencia de xénero contra a parella ou exparella muller."],
    eu: ["Etxeko indarkeriaren biktimak (gizonak)", "Babes-agindua edo kautela-neurriak dituzten etxeko indarkeriaren biktimak (gizonak). Urtean Etxeko eta Genero Indarkeriaren Biktimak Babesteko Erregistro Zentralean inskribatutako gaiak. Etxeko indarkeria seme-alaben, gurasoen, anai-arreben edo elkarrekin bizi diren beste senide batzuen aurkakoa da; ez du barne hartzen emakumezko bikotekide edo bikotekide ohiaren aurkako genero-indarkeria."],
  },
  "denunciados-violencia-domestica": {
    en: ["People accused of domestic violence", "People accused of domestic violence in cases with a protection order or precautionary measures. Cases entered during the year in the Central Register for the Protection of Victims of Domestic and Gender Violence. Domestic violence is violence against children, parents, siblings or other relatives living together; it excludes gender violence against a female partner or ex-partner."],
    ca: ["Denunciats per violència domèstica", "Persones denunciades per violència domèstica en assumptes amb ordre de protecció o mesures cautelars. Assumptes inscrits en l'any al Registre Central per a la Protecció de les Víctimes de la Violència Domèstica i de Gènere. La violència domèstica és la que s'exerceix sobre fills, pares, germans o altres familiars que conviuen; no inclou la violència de gènere contra la parella o exparella dona."],
    gl: ["Denunciados por violencia doméstica", "Persoas denunciadas por violencia doméstica en asuntos con orde de protección ou medidas cautelares. Asuntos inscritos no ano no Rexistro Central para a Protección das Vítimas da Violencia Doméstica e de Xénero. A violencia doméstica é a que se exerce sobre fillos, pais, irmáns ou outros familiares que conviven; non inclúe a violencia de xénero contra a parella ou exparella muller."],
    eu: ["Etxeko indarkeriagatik salatuak", "Babes-agindua edo kautela-neurriak dituzten gaietan etxeko indarkeriagatik salatutako pertsonak. Urtean Etxeko eta Genero Indarkeriaren Biktimak Babesteko Erregistro Zentralean inskribatutako gaiak. Etxeko indarkeria seme-alaben, gurasoen, anai-arreben edo elkarrekin bizi diren beste senide batzuen aurkakoa da; ez du barne hartzen emakumezko bikotekide edo bikotekide ohiaren aurkako genero-indarkeria."],
  },
  "condenados-violencia-domestica": {
    en: ["People convicted of domestic violence", "People convicted of domestic violence by final judgment. Cases entered during the year in the Central Register for the Protection of Victims of Domestic and Gender Violence. Domestic violence is violence against children, parents, siblings or other relatives living together; it excludes gender violence against a female partner or ex-partner."],
    ca: ["Condemnats per violència domèstica", "Persones condemnades per violència domèstica en sentència ferma. Assumptes inscrits en l'any al Registre Central per a la Protecció de les Víctimes de la Violència Domèstica i de Gènere. La violència domèstica és la que s'exerceix sobre fills, pares, germans o altres familiars que conviuen; no inclou la violència de gènere contra la parella o exparella dona."],
    gl: ["Condenados por violencia doméstica", "Persoas condenadas por violencia doméstica en sentenza firme. Asuntos inscritos no ano no Rexistro Central para a Protección das Vítimas da Violencia Doméstica e de Xénero. A violencia doméstica é a que se exerce sobre fillos, pais, irmáns ou outros familiares que conviven; non inclúe a violencia de xénero contra a parella ou exparella muller."],
    eu: ["Etxeko indarkeriagatik kondenatuak", "Etxeko indarkeriagatik epai irmoz kondenatutako pertsonak. Urtean Etxeko eta Genero Indarkeriaren Biktimak Babesteko Erregistro Zentralean inskribatutako gaiak. Etxeko indarkeria seme-alaben, gurasoen, anai-arreben edo elkarrekin bizi diren beste senide batzuen aurkakoa da; ez du barne hartzen emakumezko bikotekide edo bikotekide ohiaren aurkako genero-indarkeria."],
  },
  "victimas-menores-violencia-genero": {
    en: ["Minors who are victims of gender violence", "Girls under 18 who are victims of gender violence (by a partner or ex-partner) with a protection order or precautionary measures. Cases entered during the year in the Central Register for the Protection of Victims of Domestic and Gender Violence."],
    ca: ["Menors víctimes de violència de gènere", "Noies menors de 18 anys víctimes de violència de gènere (de la seva parella o exparella) amb ordre de protecció o mesures cautelars. Assumptes inscrits en l'any al Registre Central per a la Protecció de les Víctimes de la Violència Domèstica i de Gènere."],
    gl: ["Menores vítimas de violencia de xénero", "Rapazas menores de 18 anos vítimas de violencia de xénero (da súa parella ou exparella) con orde de protección ou medidas cautelares. Asuntos inscritos no ano no Rexistro Central para a Protección das Vítimas da Violencia Doméstica e de Xénero."],
    eu: ["Genero-indarkeriaren biktima adingabeak", "Genero-indarkeriaren (bikotekidearen edo bikotekide ohiaren) biktima diren 18 urtetik beherako neskak, babes-aginduarekin edo kautela-neurriekin. Urtean Etxeko eta Genero Indarkeriaren Biktimak Babesteko Erregistro Zentralean inskribatutako gaiak."],
  },
  "denunciados-violencia-genero": {
    en: ["Men accused of gender violence", "Men accused of gender violence in cases with a protection order or precautionary measures. Cases entered during the year in the Central Register for the Protection of Victims of Domestic and Gender Violence."],
    ca: ["Denunciats per violència de gènere", "Homes denunciats per violència de gènere en assumptes amb ordre de protecció o mesures cautelars. Assumptes inscrits en l'any al Registre Central per a la Protecció de les Víctimes de la Violència Domèstica i de Gènere."],
    gl: ["Denunciados por violencia de xénero", "Homes denunciados por violencia de xénero en asuntos con orde de protección ou medidas cautelares. Asuntos inscritos no ano no Rexistro Central para a Protección das Vítimas da Violencia Doméstica e de Xénero."],
    eu: ["Genero-indarkeriagatik salatuak", "Babes-agindua edo kautela-neurriak dituzten gaietan genero-indarkeriagatik salatutako gizonak. Urtean Etxeko eta Genero Indarkeriaren Biktimak Babesteko Erregistro Zentralean inskribatutako gaiak."],
  },
  "condenados-violencia-genero": {
    en: ["Men convicted of gender violence", "Men convicted of gender violence by final judgment. Cases entered during the year in the Central Register for the Protection of Victims of Domestic and Gender Violence."],
    ca: ["Condemnats per violència de gènere", "Homes condemnats per violència de gènere en sentència ferma. Assumptes inscrits en l'any al Registre Central per a la Protecció de les Víctimes de la Violència Domèstica i de Gènere."],
    gl: ["Condenados por violencia de xénero", "Homes condenados por violencia de xénero en sentenza firme. Asuntos inscritos no ano no Rexistro Central para a Protección das Vítimas da Violencia Doméstica e de Xénero."],
    eu: ["Genero-indarkeriagatik kondenatuak", "Genero-indarkeriagatik epai irmoz kondenatutako gizonak. Urtean Etxeko eta Genero Indarkeriaren Biktimak Babesteko Erregistro Zentralean inskribatutako gaiak."],
  },
  "independencia-justicia-buena-pct": {
    en: ["People who see the justice system as independent", "Share of people who say the independence of courts and judges in Spain is very or fairly good. From the Eurobarometer survey for the European Commission's Justice Scoreboard; published by Eurostat."],
    ca: ["Persones que veuen independent la justícia", "Part de la població que diu que la independència dels jutges i tribunals a Espanya és molt bona o bastant bona. Surt de l'enquesta de l'Eurobaròmetre per al Quadre d'Indicadors de la Justícia de la Comissió Europea; ho publica Eurostat."],
    gl: ["Persoas que ven independente a xustiza", "Parte da poboación que di que a independencia dos xuíces e tribunais en España é moi boa ou bastante boa. Sae da enquisa do Eurobarómetro para o Cadro de Indicadores da Xustiza da Comisión Europea; publícao Eurostat."],
    eu: ["Justizia independentetzat dutenak", "Espainiako epaileen eta auzitegien independentzia oso ona edo nahiko ona dela dioen biztanleriaren zatia. Europako Batzordearen Justiziaren Adierazleen Koadrorako Eurobarometroko inkestatik dator; Eurostatek argitaratzen du."],
  },
  "independencia-justicia-mala-pct": {
    en: ["People who do not see the justice system as independent", "Share of people who say the independence of courts and judges in Spain is very or fairly bad. From the Eurobarometer survey for the European Commission's Justice Scoreboard; published by Eurostat."],
    ca: ["Persones que no veuen independent la justícia", "Part de la població que diu que la independència dels jutges i tribunals a Espanya és molt dolenta o bastant dolenta. Surt de l'enquesta de l'Eurobaròmetre per al Quadre d'Indicadors de la Justícia de la Comissió Europea; ho publica Eurostat."],
    gl: ["Persoas que non ven independente a xustiza", "Parte da poboación que di que a independencia dos xuíces e tribunais en España é moi mala ou bastante mala. Sae da enquisa do Eurobarómetro para o Cadro de Indicadores da Xustiza da Comisión Europea; publícao Eurostat."],
    eu: ["Justizia independentetzat ez dutenak", "Espainiako epaileen eta auzitegien independentzia oso txarra edo nahiko txarra dela dioen biztanleriaren zatia. Europako Batzordearen Justiziaren Adierazleen Koadrorako Eurobarometroko inkestatik dator; Eurostatek argitaratzen du."],
  },
  "victimas-trata": {
    en: ["Victims of human trafficking", "Identified or presumed victims of trafficking (sexual, labour and other exploitation) registered in Spain in the year. Collected by Eurostat from Ministry of the Interior data."],
    ca: ["Víctimes de tràfic de persones", "Persones identificades o presumptes víctimes de tràfic (explotació sexual, laboral i altres) registrades a Espanya l'any. Eurostat ho recull amb les dades del Ministeri de l'Interior."],
    gl: ["Vítimas de trata de persoas", "Persoas identificadas ou presuntas vítimas de trata (explotación sexual, laboral e outras) rexistradas en España no ano. Eurostat recólleo cos datos do Ministerio do Interior."],
    eu: ["Pertsonen salerosketaren biktimak", "Urtean Espainian erregistratutako salerosketaren biktima identifikatuak edo ustezkoak (sexu-, lan- eta bestelako esplotazioa). Eurostatek Barne Ministerioaren datuekin biltzen du."],
  },
  "victimas-trata-100mil": {
    en: ["Victims of human trafficking per 100,000 people", "Identified or presumed victims of trafficking registered in Spain in the year per 100,000 people. Calculated by Eurostat from Ministry of the Interior data."],
    ca: ["Víctimes de tràfic per 100.000 habitants", "Persones identificades o presumptes víctimes de tràfic registrades a Espanya l'any per cada 100.000 habitants. Eurostat ho calcula amb les dades del Ministeri de l'Interior."],
    gl: ["Vítimas de trata por 100.000 habitantes", "Persoas identificadas ou presuntas vítimas de trata rexistradas en España no ano por cada 100.000 habitantes. Eurostat calcúlao cos datos do Ministerio do Interior."],
    eu: ["Salerosketaren biktimak 100.000 biztanleko", "Urtean Espainian erregistratutako salerosketaren biktima identifikatuak edo ustezkoak 100.000 biztanleko. Eurostatek kalkulatzen du Barne Ministerioaren datuekin."],
  },
  "condenas-delitos": {
    en: ["Offences with a conviction", "Offences for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per delictes", "Delictes pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por delitos", "Delitos polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Delituengatiko kondenak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak, Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-homicidio": {
    en: ["Convictions for homicide and murder", "Offences of homicide and murder for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per homicidi i assassinat", "Delictes de homicidi i assassinat pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por homicidio e asasinato", "Delitos de homicidio e asasinato polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: giza hilketa eta erailketa", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (giza hilketa eta erailketa), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-lesiones": {
    en: ["Convictions for assault", "Offences of assault (bodily harm) for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per lesions", "Delictes de lesions pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por lesións", "Delitos de lesións polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: lesioak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (lesioak), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-amenazas": {
    en: ["Convictions for threats", "Offences of threats for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per amenaces", "Delictes de amenaces pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por ameazas", "Delitos de ameazas polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: mehatxuak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (mehatxuak), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-integridad-moral": {
    en: ["Convictions for torture and offences against moral integrity", "Offences of torture and offences against moral integrity (including habitual abuse) for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per tortures i contra la integritat moral", "Delictes de tortures i contra la integritat moral (inclou el maltractament habitual) pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por torturas e contra a integridade moral", "Delitos de torturas e contra a integridade moral (inclúe o maltrato habitual) polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: torturak eta osotasun moralaren aurkakoak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (torturak eta osotasun moralaren aurkakoak (ohiko tratu txarrak barne)), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-sexuales": {
    en: ["Convictions for sexual offences", "Offences of sexual offences for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per delictes sexuals", "Delictes de delictes sexuals pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por delitos sexuais", "Delitos de delitos sexuais polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: sexu-delituak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (sexu-delituak), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-patrimonio": {
    en: ["Convictions for property offences", "Offences of property offences (robbery, theft, fraud, damage…) for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per delictes contra el patrimoni", "Delictes de delictes contra el patrimoni (robatoris, furts, estafes, danys…) pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por delitos contra o patrimonio", "Delitos de delitos contra o patrimonio (roubos, furtos, estafas, danos…) polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: ondarearen aurkako delituak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (ondarearen aurkako delituak (lapurretak, ebasketak, iruzurrak, kalteak…)), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-hurtos": {
    en: ["Convictions for theft", "Offences of theft for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per furts", "Delictes de furts pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por furtos", "Delitos de furtos polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: ebasketak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (ebasketak), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-robos": {
    en: ["Convictions for robbery and burglary", "Offences of robbery and burglary for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per robatoris", "Delictes de robatoris pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por roubos", "Delitos de roubos polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: lapurretak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (lapurretak), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-robo-vehiculos": {
    en: ["Convictions for vehicle theft", "Offences of vehicle theft for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per robatori i furt de vehicles", "Delictes de robatori i furt de vehicles pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por roubo e furto de vehículos", "Delitos de roubo e furto de vehículos polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: ibilgailuen lapurreta eta ebasketa", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (ibilgailuen lapurreta eta ebasketa), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-estafas": {
    en: ["Convictions for fraud", "Offences of fraud for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per estafes i altres defraudacions", "Delictes de estafes i altres defraudacions pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por estafas e outras defraudacións", "Delitos de estafas e outras defraudacións polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: iruzurrak eta bestelako defraudazioak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (iruzurrak eta bestelako defraudazioak), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-danos": {
    en: ["Convictions for criminal damage", "Offences of criminal damage for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per danys", "Delictes de danys pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por danos", "Delitos de danos polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: kalteak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (kalteak), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-hacienda": {
    en: ["Convictions for tax and social security fraud", "Offences of tax and social security fraud for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per delictes contra Hisenda i la Seguretat Social", "Delictes de delictes contra Hisenda i la Seguretat Social pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por delitos contra Facenda e a Seguridade Social", "Delitos de delitos contra Facenda e a Seguridade Social polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: ogasunaren eta Gizarte Segurantzaren aurkako delituak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (Ogasunaren eta Gizarte Segurantzaren aurkako delituak), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-trabajadores": {
    en: ["Convictions for offences against workers' rights", "Offences of offences against workers' rights for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per delictes contra els drets dels treballadors", "Delictes de delictes contra els drets dels treballadors pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por delitos contra os dereitos dos traballadores", "Delitos de delitos contra os dereitos dos traballadores polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: langileen eskubideen aurkako delituak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (langileen eskubideen aurkako delituak), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-drogas": {
    en: ["Convictions for public health offences", "Offences of public health offences (mainly drug trafficking) for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per delictes contra la salut pública", "Delictes de delictes contra la salut pública (sobretot tràfic de drogues) pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por delitos contra a saúde pública", "Delitos de delitos contra a saúde pública (sobre todo tráfico de drogas) polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: osasun publikoaren aurkako delituak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (osasun publikoaren aurkako delituak (batez ere droga-trafikoa)), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-seguridad-vial": {
    en: ["Convictions for road safety offences", "Offences of road safety offences (drink-driving, speeding, driving without a licence) for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per delictes contra la seguretat viària", "Delictes de delictes contra la seguretat viària (alcohol, velocitat, conduir sense carnet) pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por delitos contra a seguridade viaria", "Delitos de delitos contra a seguridade viaria (alcol, velocidade, conducir sen carné) polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: bide-segurtasunaren aurkako delituak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (bide-segurtasunaren aurkako delituak (alkohola, abiadura, gidabaimenik gabe gidatzea)), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-falsedades": {
    en: ["Convictions for forgery", "Offences of forgery (documents, currency) for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per falsedats", "Delictes de falsedats (documents, moneda) pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por falsidades", "Delitos de falsidades (documentos, moeda) polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: faltsutzeak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (faltsutzeak (agiriak, dirua)), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-administracion-publica": {
    en: ["Convictions for offences against public administration", "Offences of offences against public administration (malfeasance, bribery, embezzlement…) for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per delictes contra l'Administració pública", "Delictes de delictes contra l'Administració pública (prevaricació, suborn, malversació…) pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por delitos contra a Administración pública", "Delitos de delitos contra a Administración pública (prevaricación, suborno, malversación…) polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: administrazio publikoaren aurkako delituak", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (Administrazio publikoaren aurkako delituak (prebarikazioa, eroskeria, bidegabeko erabilera…)), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-quebrantamiento": {
    en: ["Convictions for breach of sentence", "Offences of breach of sentence (including breaching a restraining order) for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per trencament de condemna", "Delictes de trencament de condemna (inclou saltar-se una ordre d'allunyament) pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por quebrantamento de condena", "Delitos de quebrantamento de condena (inclúe saltarse unha orde de afastamento) polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: zigorra haustea", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (zigorra haustea (urruntze-agindua ez betetzea barne)), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "condenas-atentados-autoridad": {
    en: ["Convictions for assault on and resistance to authority", "Offences of assault on and resistance to authority for which a judge issued a final conviction against an adult in the year, according to the Central Criminal Records Register. If someone is convicted of several offences, all count."],
    ca: ["Condemnes per atemptats, resistència i desobediència a l'autoritat", "Delictes de atemptats, resistència i desobediència a l'autoritat pels quals un jutge va condemnar en ferm una persona adulta l'any, segons el Registre Central de Penats. Si una persona és condemnada per diversos delictes, compten tots."],
    gl: ["Condenas por atentados, resistencia e desobediencia á autoridade", "Delitos de atentados, resistencia e desobediencia á autoridade polos que un xuíz condenou en firme a unha persoa adulta no ano, segundo o Rexistro Central de Penados. Se unha persoa é condenada por varios delitos, contan todos."],
    eu: ["Kondenak: agintaritzaren aurkako atentatuak, erresistentzia eta desobedientzia", "Urtean epaile batek pertsona heldu bat behin betiko kondenatu zuen delituak (agintaritzaren aurkako atentatuak, erresistentzia eta desobedientzia), Zigortuen Erregistro Zentralaren arabera. Pertsona bat hainbat delitugatik kondenatzen badute, guztiak zenbatzen dira."],
  },
  "farmaceuticos-colegiados": {
    en: ["Registered pharmacists", "Pharmacists registered with their professional association on 31 December. Retired members are not counted. It is where they are registered, not where they work, and includes those in private practice or not practising."],
    ca: ["Farmacèutics col·legiats", "Farmacèutics inscrits al seu col·legi professional a 31 de desembre. No compta els jubilats. És on estan col·legiats, no on treballen, i inclou qui treballa a la privada o no exerceix."],
    gl: ["Farmacéuticos colexiados", "Farmacéuticos inscritos no seu colexio profesional a 31 de decembro. Non conta os xubilados. É onde están colexiados, non onde traballan, e inclúe a quen traballa na privada ou non exerce."],
    eu: ["Farmazialariak elkargokideak", "Abenduaren 31n beren lanbide-elkargoan inskribatutako farmazialariak. Ez ditu erretiratuak zenbatzen. Elkargokide diren lekua da, ez lan egiten duten lekua, eta pribatuan lan egiten dutenak edo jarduten ez dutenak ere sartzen dira."],
  },
  "farmaceuticos-colegiados-100mil": {
    en: ["Registered pharmacists per 100,000 inhabitants", "Registered pharmacists (not retired) per 100,000 inhabitants. By region, where they are registered."],
    ca: ["Farmacèutics col·legiats per cada 100.000 habitants", "Farmacèutics col·legiats (no jubilats) per cada 100.000 habitants. Per comunitat, la de col·legiació."],
    gl: ["Farmacéuticos colexiados por cada 100.000 habitantes", "Farmacéuticos colexiados (non xubilados) por cada 100.000 habitantes. Por comunidade, a de colexiación."],
    eu: ["Farmazialariak elkargokideak 100.000 biztanleko", "Farmazialariak elkargokideak (erretiratu gabeak) 100.000 biztanleko. Erkidegoka, elkargokide direnekoa."],
  },
  "dentistas-colegiados": {
    en: ["Registered dentists", "Dentists registered with their professional association on 31 December. Retired members are not counted. It is where they are registered, not where they work, and includes those in private practice or not practising."],
    ca: ["Dentistes col·legiats", "Dentistes inscrits al seu col·legi professional a 31 de desembre. No compta els jubilats. És on estan col·legiats, no on treballen, i inclou qui treballa a la privada o no exerceix."],
    gl: ["Dentistas colexiados", "Dentistas inscritos no seu colexio profesional a 31 de decembro. Non conta os xubilados. É onde están colexiados, non onde traballan, e inclúe a quen traballa na privada ou non exerce."],
    eu: ["Dentistak elkargokideak", "Abenduaren 31n beren lanbide-elkargoan inskribatutako dentistak. Ez ditu erretiratuak zenbatzen. Elkargokide diren lekua da, ez lan egiten duten lekua, eta pribatuan lan egiten dutenak edo jarduten ez dutenak ere sartzen dira."],
  },
  "dentistas-colegiados-100mil": {
    en: ["Registered dentists per 100,000 inhabitants", "Registered dentists (not retired) per 100,000 inhabitants. By region, where they are registered."],
    ca: ["Dentistes col·legiats per cada 100.000 habitants", "Dentistes col·legiats (no jubilats) per cada 100.000 habitants. Per comunitat, la de col·legiació."],
    gl: ["Dentistas colexiados por cada 100.000 habitantes", "Dentistas colexiados (non xubilados) por cada 100.000 habitantes. Por comunidade, a de colexiación."],
    eu: ["Dentistak elkargokideak 100.000 biztanleko", "Dentistak elkargokideak (erretiratu gabeak) 100.000 biztanleko. Erkidegoka, elkargokide direnekoa."],
  },
  "psicologos-colegiados": {
    en: ["Registered psychologists", "Psychologists registered with their professional association on 31 December. Retired members are not counted. It is where they are registered, not where they work, and includes those in private practice or not practising."],
    ca: ["Psicòlegs col·legiats", "Psicòlegs inscrits al seu col·legi professional a 31 de desembre. No compta els jubilats. És on estan col·legiats, no on treballen, i inclou qui treballa a la privada o no exerceix."],
    gl: ["Psicólogos colexiados", "Psicólogos inscritos no seu colexio profesional a 31 de decembro. Non conta os xubilados. É onde están colexiados, non onde traballan, e inclúe a quen traballa na privada ou non exerce."],
    eu: ["Psikologoak elkargokideak", "Abenduaren 31n beren lanbide-elkargoan inskribatutako psikologoak. Ez ditu erretiratuak zenbatzen. Elkargokide diren lekua da, ez lan egiten duten lekua, eta pribatuan lan egiten dutenak edo jarduten ez dutenak ere sartzen dira."],
  },
  "psicologos-colegiados-100mil": {
    en: ["Registered psychologists per 100,000 inhabitants", "Registered psychologists (not retired) per 100,000 inhabitants. By region, where they are registered."],
    ca: ["Psicòlegs col·legiats per cada 100.000 habitants", "Psicòlegs col·legiats (no jubilats) per cada 100.000 habitants. Per comunitat, la de col·legiació."],
    gl: ["Psicólogos colexiados por cada 100.000 habitantes", "Psicólogos colexiados (non xubilados) por cada 100.000 habitantes. Por comunidade, a de colexiación."],
    eu: ["Psikologoak elkargokideak 100.000 biztanleko", "Psikologoak elkargokideak (erretiratu gabeak) 100.000 biztanleko. Erkidegoka, elkargokide direnekoa."],
  },
  "fisioterapeutas-colegiados": {
    en: ["Registered physiotherapists", "Physiotherapists registered with their professional association on 31 December. Retired members are not counted. It is where they are registered, not where they work, and includes those in private practice or not practising."],
    ca: ["Fisioterapeutes col·legiats", "Fisioterapeutes inscrits al seu col·legi professional a 31 de desembre. No compta els jubilats. És on estan col·legiats, no on treballen, i inclou qui treballa a la privada o no exerceix."],
    gl: ["Fisioterapeutas colexiados", "Fisioterapeutas inscritos no seu colexio profesional a 31 de decembro. Non conta os xubilados. É onde están colexiados, non onde traballan, e inclúe a quen traballa na privada ou non exerce."],
    eu: ["Fisioterapeutak elkargokideak", "Abenduaren 31n beren lanbide-elkargoan inskribatutako fisioterapeutak. Ez ditu erretiratuak zenbatzen. Elkargokide diren lekua da, ez lan egiten duten lekua, eta pribatuan lan egiten dutenak edo jarduten ez dutenak ere sartzen dira."],
  },
  "fisioterapeutas-colegiados-100mil": {
    en: ["Registered physiotherapists per 100,000 inhabitants", "Registered physiotherapists (not retired) per 100,000 inhabitants. By region, where they are registered."],
    ca: ["Fisioterapeutes col·legiats per cada 100.000 habitants", "Fisioterapeutes col·legiats (no jubilats) per cada 100.000 habitants. Per comunitat, la de col·legiació."],
    gl: ["Fisioterapeutas colexiados por cada 100.000 habitantes", "Fisioterapeutas colexiados (non xubilados) por cada 100.000 habitantes. Por comunidade, a de colexiación."],
    eu: ["Fisioterapeutak elkargokideak 100.000 biztanleko", "Fisioterapeutak elkargokideak (erretiratu gabeak) 100.000 biztanleko. Erkidegoka, elkargokide direnekoa."],
  },
  "podologos-colegiados": {
    en: ["Registered podiatrists", "Podiatrists registered with their professional association on 31 December. Retired members are not counted. It is where they are registered, not where they work, and includes those in private practice or not practising."],
    ca: ["Podòlegs col·legiats", "Podòlegs inscrits al seu col·legi professional a 31 de desembre. No compta els jubilats. És on estan col·legiats, no on treballen, i inclou qui treballa a la privada o no exerceix."],
    gl: ["Podólogos colexiados", "Podólogos inscritos no seu colexio profesional a 31 de decembro. Non conta os xubilados. É onde están colexiados, non onde traballan, e inclúe a quen traballa na privada ou non exerce."],
    eu: ["Podologoak elkargokideak", "Abenduaren 31n beren lanbide-elkargoan inskribatutako podologoak. Ez ditu erretiratuak zenbatzen. Elkargokide diren lekua da, ez lan egiten duten lekua, eta pribatuan lan egiten dutenak edo jarduten ez dutenak ere sartzen dira."],
  },
  "podologos-colegiados-100mil": {
    en: ["Registered podiatrists per 100,000 inhabitants", "Registered podiatrists (not retired) per 100,000 inhabitants. By region, where they are registered."],
    ca: ["Podòlegs col·legiats per cada 100.000 habitants", "Podòlegs col·legiats (no jubilats) per cada 100.000 habitants. Per comunitat, la de col·legiació."],
    gl: ["Podólogos colexiados por cada 100.000 habitantes", "Podólogos colexiados (non xubilados) por cada 100.000 habitantes. Por comunidade, a de colexiación."],
    eu: ["Podologoak elkargokideak 100.000 biztanleko", "Podologoak elkargokideak (erretiratu gabeak) 100.000 biztanleko. Erkidegoka, elkargokide direnekoa."],
  },
  "opticos-colegiados": {
    en: ["Registered opticians and optometrists", "Opticians and optometrists registered with their professional association on 31 December. Retired members are not counted. It is where they are registered, not where they work, and includes those in private practice or not practising."],
    ca: ["Òptics optometristes col·legiats", "Òptics optometristes inscrits al seu col·legi professional a 31 de desembre. No compta els jubilats. És on estan col·legiats, no on treballen, i inclou qui treballa a la privada o no exerceix."],
    gl: ["Ópticos-optometristas colexiados", "Ópticos-optometristas inscritos no seu colexio profesional a 31 de decembro. Non conta os xubilados. É onde están colexiados, non onde traballan, e inclúe a quen traballa na privada ou non exerce."],
    eu: ["Optiko-optometristak elkargokideak", "Abenduaren 31n beren lanbide-elkargoan inskribatutako optiko-optometristak. Ez ditu erretiratuak zenbatzen. Elkargokide diren lekua da, ez lan egiten duten lekua, eta pribatuan lan egiten dutenak edo jarduten ez dutenak ere sartzen dira."],
  },
  "opticos-colegiados-100mil": {
    en: ["Registered opticians and optometrists per 100,000 inhabitants", "Registered opticians and optometrists (not retired) per 100,000 inhabitants. By region, where they are registered."],
    ca: ["Òptics optometristes col·legiats per cada 100.000 habitants", "Òptics optometristes col·legiats (no jubilats) per cada 100.000 habitants. Per comunitat, la de col·legiació."],
    gl: ["Ópticos-optometristas colexiados por cada 100.000 habitantes", "Ópticos-optometristas colexiados (non xubilados) por cada 100.000 habitantes. Por comunidade, a de colexiación."],
    eu: ["Optiko-optometristak elkargokideak 100.000 biztanleko", "Optiko-optometristak elkargokideak (erretiratu gabeak) 100.000 biztanleko. Erkidegoka, elkargokide direnekoa."],
  },
  "logopedas-colegiados": {
    en: ["Registered speech therapists", "Speech therapists registered with their professional association on 31 December. Retired members are not counted. It is where they are registered, not where they work, and includes those in private practice or not practising."],
    ca: ["Logopedes col·legiats", "Logopedes inscrits al seu col·legi professional a 31 de desembre. No compta els jubilats. És on estan col·legiats, no on treballen, i inclou qui treballa a la privada o no exerceix."],
    gl: ["Logopedas colexiados", "Logopedas inscritos no seu colexio profesional a 31 de decembro. Non conta os xubilados. É onde están colexiados, non onde traballan, e inclúe a quen traballa na privada ou non exerce."],
    eu: ["Logopedak elkargokideak", "Abenduaren 31n beren lanbide-elkargoan inskribatutako logopedak. Ez ditu erretiratuak zenbatzen. Elkargokide diren lekua da, ez lan egiten duten lekua, eta pribatuan lan egiten dutenak edo jarduten ez dutenak ere sartzen dira."],
  },
  "logopedas-colegiados-100mil": {
    en: ["Registered speech therapists per 100,000 inhabitants", "Registered speech therapists (not retired) per 100,000 inhabitants. By region, where they are registered."],
    ca: ["Logopedes col·legiats per cada 100.000 habitants", "Logopedes col·legiats (no jubilats) per cada 100.000 habitants. Per comunitat, la de col·legiació."],
    gl: ["Logopedas colexiados por cada 100.000 habitantes", "Logopedas colexiados (non xubilados) por cada 100.000 habitantes. Por comunidade, a de colexiación."],
    eu: ["Logopedak elkargokideak 100.000 biztanleko", "Logopedak elkargokideak (erretiratu gabeak) 100.000 biztanleko. Erkidegoka, elkargokide direnekoa."],
  },
  "terapeutas-ocupacionales-colegiados": {
    en: ["Registered occupational therapists", "Occupational therapists registered with their professional association on 31 December. Retired members are not counted. It is where they are registered, not where they work, and includes those in private practice or not practising."],
    ca: ["Terapeutes ocupacionals col·legiats", "Terapeutes ocupacionals inscrits al seu col·legi professional a 31 de desembre. No compta els jubilats. És on estan col·legiats, no on treballen, i inclou qui treballa a la privada o no exerceix."],
    gl: ["Terapeutas ocupacionais colexiados", "Terapeutas ocupacionais inscritos no seu colexio profesional a 31 de decembro. Non conta os xubilados. É onde están colexiados, non onde traballan, e inclúe a quen traballa na privada ou non exerce."],
    eu: ["Terapeuta okupazionalak elkargokideak", "Abenduaren 31n beren lanbide-elkargoan inskribatutako terapeuta okupazionalak. Ez ditu erretiratuak zenbatzen. Elkargokide diren lekua da, ez lan egiten duten lekua, eta pribatuan lan egiten dutenak edo jarduten ez dutenak ere sartzen dira."],
  },
  "terapeutas-ocupacionales-colegiados-100mil": {
    en: ["Registered occupational therapists per 100,000 inhabitants", "Registered occupational therapists (not retired) per 100,000 inhabitants. By region, where they are registered."],
    ca: ["Terapeutes ocupacionals col·legiats per cada 100.000 habitants", "Terapeutes ocupacionals col·legiats (no jubilats) per cada 100.000 habitants. Per comunitat, la de col·legiació."],
    gl: ["Terapeutas ocupacionais colexiados por cada 100.000 habitantes", "Terapeutas ocupacionais colexiados (non xubilados) por cada 100.000 habitantes. Por comunidade, a de colexiación."],
    eu: ["Terapeuta okupazionalak elkargokideak 100.000 biztanleko", "Terapeuta okupazionalak elkargokideak (erretiratu gabeak) 100.000 biztanleko. Erkidegoka, elkargokide direnekoa."],
  },
  "protesicos-dentales-colegiados": {
    en: ["Registered dental technicians", "Dental technicians registered with their professional association on 31 December. Retired members are not counted. It is where they are registered, not where they work, and includes those in private practice or not practising."],
    ca: ["Protètics dentals col·legiats", "Protètics dentals inscrits al seu col·legi professional a 31 de desembre. No compta els jubilats. És on estan col·legiats, no on treballen, i inclou qui treballa a la privada o no exerceix."],
    gl: ["Protésicos dentais colexiados", "Protésicos dentais inscritos no seu colexio profesional a 31 de decembro. Non conta os xubilados. É onde están colexiados, non onde traballan, e inclúe a quen traballa na privada ou non exerce."],
    eu: ["Hortz-protesigileak elkargokideak", "Abenduaren 31n beren lanbide-elkargoan inskribatutako hortz-protesigileak. Ez ditu erretiratuak zenbatzen. Elkargokide diren lekua da, ez lan egiten duten lekua, eta pribatuan lan egiten dutenak edo jarduten ez dutenak ere sartzen dira."],
  },
  "protesicos-dentales-colegiados-100mil": {
    en: ["Registered dental technicians per 100,000 inhabitants", "Registered dental technicians (not retired) per 100,000 inhabitants. By region, where they are registered."],
    ca: ["Protètics dentals col·legiats per cada 100.000 habitants", "Protètics dentals col·legiats (no jubilats) per cada 100.000 habitants. Per comunitat, la de col·legiació."],
    gl: ["Protésicos dentais colexiados por cada 100.000 habitantes", "Protésicos dentais colexiados (non xubilados) por cada 100.000 habitantes. Por comunidade, a de colexiación."],
    eu: ["Hortz-protesigileak elkargokideak 100.000 biztanleko", "Hortz-protesigileak elkargokideak (erretiratu gabeak) 100.000 biztanleko. Erkidegoka, elkargokide direnekoa."],
  },
  "limitaciones-graves-pct": {
    en: ["People severely limited by a health problem", "Share of people aged 16 or over who have been severely limited in everyday activities by a health problem for at least six months."],
    ca: ["Persones greument limitades per un problema de salut", "Percentatge de les persones de 16 anys o més que fa almenys sis mesos que estan greument limitades per a les activitats de la vida diària per un problema de salut."],
    gl: ["Persoas gravemente limitadas por un problema de saúde", "Porcentaxe das persoas de 16 anos ou máis que levan polo menos seis meses gravemente limitadas para as actividades da vida diaria por un problema de saúde."],
    eu: ["Osasun-arazo batek larriki mugatutako pertsonak", "Osasun-arazo batengatik gutxienez sei hilabetez eguneroko jardueretan larriki mugatuta dauden 16 urteko edo gehiagoko pertsonen ehunekoa."],
  },
  "limitaciones-leves-pct": {
    en: ["People somewhat limited by a health problem", "Share of people aged 16 or over who have been limited, but not severely, in everyday activities by a health problem for at least six months."],
    ca: ["Persones una mica limitades per un problema de salut", "Percentatge de les persones de 16 anys o més que fa almenys sis mesos que estan limitades, però no greument, per a les activitats de la vida diària per un problema de salut."],
    gl: ["Persoas algo limitadas por un problema de saúde", "Porcentaxe das persoas de 16 anos ou máis que levan polo menos seis meses limitadas, pero non gravemente, para as actividades da vida diaria por un problema de saúde."],
    eu: ["Osasun-arazo batek zertxobait mugatutako pertsonak", "Osasun-arazo batengatik gutxienez sei hilabetez eguneroko jardueretan mugatuta (baina ez larriki) dauden 16 urteko edo gehiagoko pertsonen ehunekoa."],
  },
  "enfermedad-cronica-pct": {
    en: ["People with a chronic illness or health problem", "Share of people aged 16 or over who report a long-standing illness or health problem (lasting, or expected to last, six months or more)."],
    ca: ["Persones amb una malaltia o problema de salut crònic", "Percentatge de les persones de 16 anys o més que diuen tenir una malaltia o un problema de salut de llarga durada (que dura o s'espera que duri sis mesos o més)."],
    gl: ["Persoas cunha enfermidade ou problema de saúde crónico", "Porcentaxe das persoas de 16 anos ou máis que din ter unha enfermidade ou un problema de saúde de longa duración (que dura ou se espera que dure seis meses ou máis)."],
    eu: ["Gaixotasun edo osasun-arazo kronikoa duten pertsonak", "Iraupen luzeko gaixotasun edo osasun-arazo bat (sei hilabete edo gehiago irauten duena edo iraungo duela espero dena) dutela dioten 16 urteko edo gehiagoko pertsonen ehunekoa."],
  },
  "anos-vida-saludable-hombres": {
    en: ["Healthy life expectancy for men", "Years a newborn can expect to live without health-related limitations in daily activities (men), given each year's mortality and reported health."],
    ca: ["Esperança de vida en bona salut dels homes", "Anys que s'espera viure en néixer sense limitacions en l'activitat diària per problemes de salut (homes), amb la mortalitat i la salut declarada de cada any."],
    gl: ["Esperanza de vida en boa saúde dos homes", "Anos que se espera vivir ao nacer sen limitacións na actividade diaria por problemas de saúde (homes), coa mortalidade e a saúde declarada de cada ano."],
    eu: ["Osasun oneko bizi-itxaropena (gizonak)", "Jaiotzean osasun-arazoengatik eguneroko jardueran mugarik gabe bizitzea espero den urteak (gizonak), urte bakoitzeko hilkortasunarekin eta adierazitako osasunarekin."],
  },
  "anos-vida-saludable-mujeres": {
    en: ["Healthy life expectancy for women", "Years a newborn can expect to live without health-related limitations in daily activities (women), given each year's mortality and reported health."],
    ca: ["Esperança de vida en bona salut de les dones", "Anys que s'espera viure en néixer sense limitacions en l'activitat diària per problemes de salut (dones), amb la mortalitat i la salut declarada de cada any."],
    gl: ["Esperanza de vida en boa saúde das mulleres", "Anos que se espera vivir ao nacer sen limitacións na actividade diaria por problemas de saúde (mulleres), coa mortalidade e a saúde declarada de cada ano."],
    eu: ["Osasun oneko bizi-itxaropena (emakumeak)", "Jaiotzean osasun-arazoengatik eguneroko jardueran mugarik gabe bizitzea espero den urteak (emakumeak), urte bakoitzeko hilkortasunarekin eta adierazitako osasunarekin."],
  },
  "muertes-tuberculosis-vih-hepatitis": {
    en: ["Deaths from tuberculosis, HIV and hepatitis", "Deaths from tuberculosis, HIV and viral hepatitis per 100,000 people, age-standardised to a European standard population so years and countries can be compared. Calculated by Eurostat from the INE's causes of death statistics."],
    ca: ["Morts per tuberculosi, sida i hepatitis", "Morts per tuberculosi, VIH i hepatitis vírica per cada 100.000 habitants, amb la taxa ajustada a una població europea tipus per poder comparar entre anys i països. Ho calcula Eurostat amb l'estadística de causes de mort de l'INE."],
    gl: ["Mortes por tuberculose, sida e hepatite", "Mortes por tuberculose, VIH e hepatite vírica por cada 100.000 habitantes, coa taxa axustada a unha poboación europea tipo para poder comparar entre anos e países. Calcúlao Eurostat coa estatística de causas de morte do INE."],
    eu: ["Tuberkulosiak, hiesak eta hepatitisak eragindako heriotzak", "Tuberkulosiak, GIBak eta hepatitis birikoak eragindako heriotzak 100.000 biztanleko, Europako biztanleria estandar batera doitutako tasarekin, urteak eta herrialdeak alderatu ahal izateko. Eurostatek kalkulatzen du INEren heriotza-kausen estatistikarekin."],
  },
  "muertes-tuberculosis": {
    en: ["Deaths from tuberculosis", "Deaths from tuberculosis and its after-effects per 100,000 people, age-standardised to a European standard population. Calculated by Eurostat from the INE's causes of death statistics."],
    ca: ["Morts per tuberculosi", "Morts per tuberculosi i les seves seqüeles per cada 100.000 habitants, amb la taxa ajustada a una població europea tipus. Ho calcula Eurostat amb l'estadística de causes de mort de l'INE."],
    gl: ["Mortes por tuberculose", "Mortes por tuberculose e as súas secuelas por cada 100.000 habitantes, coa taxa axustada a unha poboación europea tipo. Calcúlao Eurostat coa estatística de causas de morte do INE."],
    eu: ["Tuberkulosiak eragindako heriotzak", "Tuberkulosiak eta haren ondorioek eragindako heriotzak 100.000 biztanleko, Europako biztanleria estandar batera doitutako tasarekin. Eurostatek kalkulatzen du INEren heriotza-kausen estatistikarekin."],
  },
  "muertes-hepatitis": {
    en: ["Deaths from viral hepatitis", "Deaths from viral hepatitis and its after-effects per 100,000 people, age-standardised to a European standard population. Calculated by Eurostat from the INE's causes of death statistics."],
    ca: ["Morts per hepatitis vírica", "Morts per hepatitis vírica i les seves seqüeles per cada 100.000 habitants, amb la taxa ajustada a una població europea tipus. Ho calcula Eurostat amb l'estadística de causes de mort de l'INE."],
    gl: ["Mortes por hepatite vírica", "Mortes por hepatite vírica e as súas secuelas por cada 100.000 habitantes, coa taxa axustada a unha poboación europea tipo. Calcúlao Eurostat coa estatística de causas de morte do INE."],
    eu: ["Hepatitis birikoak eragindako heriotzak", "Hepatitis birikoak eta haren ondorioek eragindako heriotzak 100.000 biztanleko, Europako biztanleria estandar batera doitutako tasarekin. Eurostatek kalkulatzen du INEren heriotza-kausen estatistikarekin."],
  },
  "muertes-vih": {
    en: ["Deaths from HIV disease", "Deaths from HIV disease (AIDS) per 100,000 people, age-standardised to a European standard population. Calculated by Eurostat from the INE's causes of death statistics."],
    ca: ["Morts per VIH i sida", "Morts per la malaltia del VIH (sida) per cada 100.000 habitants, amb la taxa ajustada a una població europea tipus. Ho calcula Eurostat amb l'estadística de causes de mort de l'INE."],
    gl: ["Mortes por VIH e sida", "Mortes pola enfermidade do VIH (sida) por cada 100.000 habitantes, coa taxa axustada a unha poboación europea tipo. Calcúlao Eurostat coa estatística de causas de morte do INE."],
    eu: ["GIBak eta hiesak eragindako heriotzak", "GIBaren gaixotasunak (hiesa) eragindako heriotzak 100.000 biztanleko, Europako biztanleria estandar batera doitutako tasarekin. Eurostatek kalkulatzen du INEren heriotza-kausen estatistikarekin."],
  },
  "indice-percepcion-corrupcion": {
    en: ["Corruption Perceptions Index", "Score from 0 (highly corrupt) to 100 (very clean) given by Transparency International to Spain's public sector, based on surveys of experts and businesses. Published by Eurostat with the same latest year."],
    ca: ["Índex de Percepció de la Corrupció", "Nota de 0 (molt corrupte) a 100 (molt net) que dona Transparència Internacional al sector públic d'Espanya segons enquestes a experts i empreses. Ho publica Eurostat amb el mateix últim any."],
    gl: ["Índice de Percepción da Corrupción", "Nota de 0 (moi corrupto) a 100 (moi limpo) que dá Transparencia Internacional ao sector público de España segundo enquisas a expertos e empresas. Publícao Eurostat co mesmo último ano."],
    eu: ["Ustelkeriaren Pertzepzio Indizea", "Transparency Internationalek Espainiako sektore publikoari ematen dion nota, 0tik (oso ustela) 100era (oso garbia), adituei eta enpresei egindako inkesten arabera. Eurostatek argitaratzen du azken urte berarekin."],
  },
  "gasto-sanitario-total-pib": {
    en: ["Total health spending, public and private", "All that is spent on health care in Spain in a year (public system, private insurance and what families pay out of pocket), as a percentage of GDP. Calculated by Eurostat from the health accounts (joint OECD, Eurostat and WHO method) sent by the Ministry of Health."],
    ca: ["Despesa sanitària total, pública i privada", "Tot el que es gasta a Espanya en sanitat en un any (sistema públic, assegurances privades i el que paguen les famílies de la seva butxaca), en percentatge del PIB. Ho calcula Eurostat amb els comptes de salut (mètode comú de l'OCDE, Eurostat i l'OMS) que li envia el Ministeri de Sanitat."],
    gl: ["Gasto sanitario total, público e privado", "Todo o que se gasta en España en sanidade nun ano (sistema público, seguros privados e o que pagan as familias do seu peto), en porcentaxe do PIB. Calcúlao Eurostat coas contas de saúde (método común da OCDE, Eurostat e a OMS) que lle envía o Ministerio de Sanidade."],
    eu: ["Osasun-gastu osoa, publikoa eta pribatua", "Espainian urtean osasunean gastatzen den guztia (sistema publikoa, aseguru pribatuak eta familiek beren poltsikotik ordaintzen dutena), BPGaren ehunekotan. Eurostatek kalkulatzen du Osasun Ministerioak bidaltzen dizkion osasun-kontuekin (ELGA, Eurostat eta OMEren metodo komuna)."],
  },
  "gasto-sanitario-total-habitante": {
    en: ["Total health spending per person", "All health spending in Spain in a year, public and private, divided by the population. Calculated by Eurostat from the health accounts (joint OECD, Eurostat and WHO method) sent by the Ministry of Health."],
    ca: ["Despesa sanitària total per habitant", "Tot el que es gasta a Espanya en sanitat en un any, públic i privat, dividit entre els habitants. Ho calcula Eurostat amb els comptes de salut (mètode comú de l'OCDE, Eurostat i l'OMS) que li envia el Ministeri de Sanitat."],
    gl: ["Gasto sanitario total por habitante", "Todo o que se gasta en España en sanidade nun ano, público e privado, dividido entre os habitantes. Calcúlao Eurostat coas contas de saúde (método común da OCDE, Eurostat e a OMS) que lle envía o Ministerio de Sanidade."],
    eu: ["Osasun-gastu osoa biztanleko", "Espainian urtean osasunean gastatzen den guztia, publikoa eta pribatua, biztanle kopuruaz zatituta. Eurostatek kalkulatzen du Osasun Ministerioak bidaltzen dizkion osasun-kontuekin (ELGA, Eurostat eta OMEren metodo komuna)."],
  },
  "gasto-sanitario-bolsillo-pct": {
    en: ["Out-of-pocket health spending", "Share of current health spending paid directly by households, with no insurance or public system covering it: dentist, glasses, prescription co-payments, private visits. Calculated by Eurostat from the health accounts (joint OECD, Eurostat and WHO method) sent by the Ministry of Health."],
    ca: ["Despesa sanitària que paguen les famílies de la seva butxaca", "Part de la despesa sanitària corrent que paguen directament les llars, sense assegurança ni sistema públic que la cobreixi: dentista, ulleres, copagament de medicaments, consultes privades. Ho calcula Eurostat amb els comptes de salut (mètode comú de l'OCDE, Eurostat i l'OMS) que li envia el Ministeri de Sanitat."],
    gl: ["Gasto sanitario que pagan as familias do seu peto", "Parte do gasto sanitario corrente que pagan directamente os fogares, sen seguro nin sistema público que o cubra: dentista, lentes, copagamento de medicamentos, consultas privadas. Calcúlao Eurostat coas contas de saúde (método común da OCDE, Eurostat e a OMS) que lle envía o Ministerio de Sanidade."],
    eu: ["Familiek beren poltsikotik ordaintzen duten osasun-gastua", "Etxeek zuzenean ordaintzen duten osasun-gastu arruntaren zatia, aseguru edo sistema publikorik gabe: dentista, betaurrekoak, botiken koordainketa, kontsulta pribatuak. Eurostatek kalkulatzen du Osasun Ministerioak bidaltzen dizkion osasun-kontuekin (ELGA, Eurostat eta OMEren metodo komuna)."],
  },
  "gasto-sanitario-voluntario-pct": {
    en: ["Health spending by voluntary schemes and private insurance", "Share of current health spending paid by private medical insurance, non-profits and employers for their staff. Calculated by Eurostat from the health accounts (joint OECD, Eurostat and WHO method) sent by the Ministry of Health."],
    ca: ["Despesa sanitària d'assegurances privades i altres pagaments voluntaris", "Part de la despesa sanitària corrent que paguen les assegurances mèdiques privades, les ONG i les empreses per als seus treballadors. Ho calcula Eurostat amb els comptes de salut (mètode comú de l'OCDE, Eurostat i l'OMS) que li envia el Ministeri de Sanitat."],
    gl: ["Gasto sanitario de seguros privados e outros pagamentos voluntarios", "Parte do gasto sanitario corrente que pagan os seguros médicos privados, as ONG e as empresas para os seus traballadores. Calcúlao Eurostat coas contas de saúde (método común da OCDE, Eurostat e a OMS) que lle envía o Ministerio de Sanidade."],
    eu: ["Aseguru pribatuen eta borondatezko beste ordainketen osasun-gastua", "Osasun-gastu arruntetik aseguru mediko pribatuek, GKEek eta enpresek beren langileentzat ordaintzen duten zatia. Eurostatek kalkulatzen du Osasun Ministerioak bidaltzen dizkion osasun-kontuekin (ELGA, Eurostat eta OMEren metodo komuna)."],
  },
  "camas-uci-100mil": {
    en: ["Intensive care beds per 100,000 people", "Intensive care beds (adult, paediatric and neonatal) available on average during the year in hospitals, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Llits d'UCI per 100.000 habitants", "Llits de cures intensives (adults, infants i nadons) disponibles de mitjana l'any als hospitals, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Camas de UCI por 100.000 habitantes", "Camas de coidados intensivos (adultos, nenos e recentemente nados) dispoñibles de media no ano nos hospitais, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["ZIUko oheak 100.000 biztanleko", "Ospitaleetan urtean batez beste erabilgarri dauden zainketa intentsiboetako oheak (helduak, haurrak eta jaioberriak), 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "ocupacion-camas-hospital-pct": {
    en: ["Hospital bed occupancy rate", "Share of the year that acute-care hospital beds (not long-stay) are occupied, on average. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Ocupació dels llits d'hospital", "Part de l'any en què els llits d'hospital per a malalts aguts (no de llarga estada) estan ocupats, de mitjana. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Ocupación das camas de hospital", "Parte do ano en que as camas de hospital para enfermos agudos (non de longa estancia) están ocupadas, de media. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Ospitaleko oheen okupazioa", "Gaixo akutuentzako ospitaleko oheak (ez egonaldi luzekoak) urtean batez beste okupatuta dauden zatia. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "camas-cuidados-larga-duracion": {
    en: ["Beds in nursing and long-term care facilities", "Beds in care homes and other facilities that look after dependent people over long periods (not hospitals). Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Llits en residències i centres de cures de llarga durada", "Llits en residències de gent gran i altres centres que cuiden persones dependents durant molt de temps (no hospitals). Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Camas en residencias e centros de coidados de longa duración", "Camas en residencias de maiores e outros centros que coidan persoas dependentes durante moito tempo (non hospitais). Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Egoitzetako eta epe luzeko zainketa-zentroetako oheak", "Adinekoen egoitzetan eta mendeko pertsonak denbora luzez zaintzen dituzten beste zentroetan dauden oheak (ez ospitaleak). Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "camas-cuidados-larga-duracion-100mil": {
    en: ["Long-term care beds per 100,000 people", "Beds in care homes and other long-term care facilities per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Llits en residències i centres de cures de llarga durada per 100.000 habitants", "Llits en residències de gent gran i altres centres de cures de llarga durada per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Camas en residencias e centros de coidados de longa duración por 100.000 habitantes", "Camas en residencias de maiores e outros centros de coidados de longa duración por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Epe luzeko zainketa-oheak 100.000 biztanleko", "Adinekoen egoitzetako eta epe luzeko beste zainketa-zentroetako oheak 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "tac-100mil": {
    en: ["CT scanners per 100,000 people", "Computed tomography (CT) scanners in hospitals and outpatient centres, public and private, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Escàners de TAC per 100.000 habitants", "Aparells de tomografia computada (TAC o escàner) en hospitals i centres de consultes, públics i privats, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Escáneres de TAC por 100.000 habitantes", "Aparellos de tomografía computarizada (TAC ou escáner) en hospitais e centros de consultas, públicos e privados, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["TAC eskanerrak 100.000 biztanleko", "Tomografia konputatuko aparatuak (TAC edo eskanerra) ospitaleetan eta kontsulta-zentroetan, publikoak eta pribatuak, 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "resonancias-100mil": {
    en: ["MRI units per 100,000 people", "Magnetic resonance imaging (MRI) units in hospitals and outpatient centres, public and private, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Aparells de ressonància magnètica per 100.000 habitants", "Aparells de ressonància magnètica en hospitals i centres de consultes, públics i privats, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Aparellos de resonancia magnética por 100.000 habitantes", "Aparellos de resonancia magnética en hospitais e centros de consultas, públicos e privados, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Erresonantzia magnetikoko aparatuak 100.000 biztanleko", "Erresonantzia magnetikoko aparatuak ospitaleetan eta kontsulta-zentroetan, publikoak eta pribatuak, 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "pet-100mil": {
    en: ["PET scanners per 100,000 people", "Positron emission tomography (PET) scanners, used mainly for cancer in hospitals and outpatient centres, public and private, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Escàners PET per 100.000 habitants", "Escàners de tomografia per emissió de positrons (PET), que serveixen sobretot per al càncer en hospitals i centres de consultes, públics i privats, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Escáneres PET por 100.000 habitantes", "Escáneres de tomografía por emisión de positróns (PET), que serven sobre todo para o cancro en hospitais e centros de consultas, públicos e privados, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["PET eskanerrak 100.000 biztanleko", "Positroi-igorpenezko tomografiako (PET) eskanerrak, batez ere minbizirako erabiltzen direnak ospitaleetan eta kontsulta-zentroetan, publikoak eta pribatuak, 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "radioterapia-100mil": {
    en: ["Radiation therapy equipment per 100,000 people", "Radiation therapy equipment for treating cancer in hospitals and outpatient centres, public and private, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Equips de radioteràpia per 100.000 habitants", "Equips de radioteràpia per tractar el càncer en hospitals i centres de consultes, públics i privats, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Equipos de radioterapia por 100.000 habitantes", "Equipos de radioterapia para tratar o cancro en hospitais e centros de consultas, públicos e privados, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Erradioterapia-ekipoak 100.000 biztanleko", "Minbizia tratatzeko erradioterapia-ekipoak ospitaleetan eta kontsulta-zentroetan, publikoak eta pribatuak, 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "mamografos-100mil": {
    en: ["Mammographs per 100,000 people", "Mammographs for detecting breast cancer in hospitals and outpatient centres, public and private, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Mamògrafs per 100.000 habitants", "Mamògrafs per detectar el càncer de mama en hospitals i centres de consultes, públics i privats, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Mamógrafos por 100.000 habitantes", "Mamógrafos para detectar o cancro de mama en hospitais e centros de consultas, públicos e privados, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Mamografoak 100.000 biztanleko", "Bularreko minbizia detektatzeko mamografoak ospitaleetan eta kontsulta-zentroetan, publikoak eta pribatuak, 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "pruebas-tac-100mil": {
    en: ["CT scans per 100,000 people", "CT examinations carried out in a year in hospitals and outpatient centres, public and private, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Proves de TAC per 100.000 habitants", "Proves de TAC (escàner) que es fan en un any en hospitals i centres de consultes, públics i privats, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Probas de TAC por 100.000 habitantes", "Probas de TAC (escáner) que se fan nun ano en hospitais e centros de consultas, públicos e privados, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["TAC probak 100.000 biztanleko", "Ospitaleetan eta kontsulta-zentroetan, publikoetan eta pribatuetan, urtean egiten diren TAC (eskaner) probak, 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "pruebas-resonancia-100mil": {
    en: ["MRI exams per 100,000 people", "MRI examinations carried out in a year in hospitals and outpatient centres, public and private, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Ressonàncies magnètiques per 100.000 habitants", "Proves de ressonància magnètica que es fan en un any en hospitals i centres de consultes, públics i privats, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Resonancias magnéticas por 100.000 habitantes", "Probas de resonancia magnética que se fan nun ano en hospitais e centros de consultas, públicos e privados, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Erresonantzia magnetikoak 100.000 biztanleko", "Ospitaleetan eta kontsulta-zentroetan, publikoetan eta pribatuetan, urtean egiten diren erresonantzia magnetiko probak, 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "pruebas-pet-100mil": {
    en: ["PET scans per 100,000 people", "PET examinations carried out in a year in hospitals and outpatient centres, public and private, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Proves PET per 100.000 habitants", "Proves de PET que es fan en un any en hospitals i centres de consultes, públics i privats, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Probas PET por 100.000 habitantes", "Probas de PET que se fan nun ano en hospitais e centros de consultas, públicos e privados, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["PET probak 100.000 biztanleko", "Ospitaleetan eta kontsulta-zentroetan, publikoetan eta pribatuetan, urtean egiten diren PET probak, 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "medicos-familia-100mil": {
    en: ["General practitioners per 100,000 people", "General practitioners seeing patients, in public and private health care, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Metges de família per 100.000 habitants", "Metges de família (medicina general) que atenen pacients, a la sanitat pública i la privada, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Médicos de familia por 100.000 habitantes", "Médicos de familia (medicina xeral) que atenden pacientes, na sanidade pública e na privada, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Familia-medikuak 100.000 biztanleko", "Gaixoak artatzen dituzten familia-medikuak (medikuntza orokorra), osasun publikoan eta pribatuan, 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "pediatras-100mil": {
    en: ["Paediatricians per 100,000 people", "Paediatricians seeing patients, in public and private health care, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Pediatres per 100.000 habitants", "Pediatres que atenen pacients, a la sanitat pública i la privada, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Pediatras por 100.000 habitantes", "Pediatras que atenden pacientes, na sanidade pública e na privada, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Pediatrak 100.000 biztanleko", "Gaixoak artatzen dituzten pediatrak, osasun publikoan eta pribatuan, 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "psiquiatras-100mil": {
    en: ["Psychiatrists per 100,000 people", "Psychiatrists seeing patients, in public and private health care, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Psiquiatres per 100.000 habitants", "Psiquiatres que atenen pacients, a la sanitat pública i la privada, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Psiquiatras por 100.000 habitantes", "Psiquiatras que atenden pacientes, na sanidade pública e na privada, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Psikiatrak 100.000 biztanleko", "Gaixoak artatzen dituzten psikiatrak, osasun publikoan eta pribatuan, 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "ginecologos-100mil": {
    en: ["Gynaecologists per 100,000 people", "Gynaecologists and obstetricians seeing patients, in public and private health care, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Ginecòlegs per 100.000 habitants", "Ginecòlegs i obstetres que atenen pacients, a la sanitat pública i la privada, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Xinecólogos por 100.000 habitantes", "Xinecólogos e obstetras que atenden pacientes, na sanidade pública e na privada, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Ginekologoak 100.000 biztanleko", "Gaixoak artatzen dituzten ginekologoak eta obstetrak, osasun publikoan eta pribatuan, 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "consultas-medico-habitante": {
    en: ["Doctor consultations per person", "Number of doctor consultations (GP or specialist, in person or remote) per person in a year, on average. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Consultes al metge per habitant", "Vegades que es va al metge (de família o especialista, en persona o a distància) en un any, de mitjana per habitant. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Consultas ao médico por habitante", "Veces que se vai ao médico (de familia ou especialista, en persoa ou a distancia) nun ano, de media por habitante. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Medikuarenera biztanleko kontsultak", "Urtean medikuarenera (familiakoa edo espezialista, aurrez aurre edo urrutitik) zenbat aldiz joaten den, batez beste biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "teleconsultas-habitante": {
    en: ["Remote doctor consultations per person", "Doctor consultations by phone or video call in a year, per person on average. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Consultes mèdiques per telèfon o vídeo per habitant", "Consultes al metge per telèfon o videotrucada en un any, de mitjana per habitant. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Consultas médicas por teléfono ou vídeo por habitante", "Consultas ao médico por teléfono ou videochamada nun ano, de media por habitante. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Telefono edo bideo bidezko kontsulta medikoak biztanleko", "Urtean telefonoz edo bideodeiz egindako kontsulta medikoak, batez beste biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "titulados-medicina-100mil": {
    en: ["Medical graduates per 100,000 people", "People completing a medical degree in the year, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Nous titulats en Medicina per 100.000 habitants", "Persones que acaben la carrera de Medicina l'any, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Novos titulados en Medicina por 100.000 habitantes", "Persoas que rematan a carreira de Medicina no ano, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Medikuntzako titulu berriak 100.000 biztanleko", "Urtean Medikuntzako karrera amaitzen dutenak, 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "titulados-enfermeria-100mil": {
    en: ["Nursing graduates per 100,000 people", "People completing a nursing degree in the year, per 100,000 people. Published by Eurostat from data sent by the Ministry of Health."],
    ca: ["Nous titulats en Infermeria per 100.000 habitants", "Persones que acaben la carrera d'Infermeria l'any, per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envia el Ministeri de Sanitat."],
    gl: ["Novos titulados en Enfermaría por 100.000 habitantes", "Persoas que rematan a carreira de Enfermaría no ano, por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envía o Ministerio de Sanidade."],
    eu: ["Erizaintzako titulu berriak 100.000 biztanleko", "Urtean Erizaintzako karrera amaitzen dutenak, 100.000 biztanleko. Eurostatek argitaratzen du Osasun Ministerioak bidaltzen dizkion datuekin."],
  },
  "idiomas-alumno-primaria": {
    en: ["Foreign languages per pupil in primary school", "Average number of foreign languages studied per pupil in primary school (English, French, German…). Spain's co-official languages are not counted. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Idiomes estrangers per alumne a primària", "Nombre mitjà de llengües estrangeres que estudia cada alumne de primària (anglès, francès, alemany…). No compta les llengües cooficials. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Idiomas estranxeiros por alumno en primaria", "Número medio de linguas estranxeiras que estuda cada alumno de primaria (inglés, francés, alemán…). Non conta as linguas cooficiais. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Atzerriko hizkuntzak ikasleko lehen hezkuntzan", "Ikasle bakoitzak lehen hezkuntzan ikasten dituen atzerriko hizkuntzen batez besteko kopurua (ingelesa, frantsesa, alemana…). Hizkuntza koofizialak ez dira kontatzen. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "idiomas-alumno-eso": {
    en: ["Foreign languages per pupil in lower secondary", "Average number of foreign languages studied per pupil in lower secondary school (English, French, German…). Spain's co-official languages are not counted. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Idiomes estrangers per alumne a l'ESO", "Nombre mitjà de llengües estrangeres que estudia cada alumne de l'ESO (anglès, francès, alemany…). No compta les llengües cooficials. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Idiomas estranxeiros por alumno na ESO", "Número medio de linguas estranxeiras que estuda cada alumno de a ESO (inglés, francés, alemán…). Non conta as linguas cooficiais. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Atzerriko hizkuntzak ikasleko DBHn", "Ikasle bakoitzak DBHn ikasten dituen atzerriko hizkuntzen batez besteko kopurua (ingelesa, frantsesa, alemana…). Hizkuntza koofizialak ez dira kontatzen. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "idiomas-alumno-bachillerato": {
    en: ["Foreign languages per pupil in general upper secondary", "Average number of foreign languages studied per pupil in general upper secondary (bachillerato) (English, French, German…). Spain's co-official languages are not counted. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Idiomes estrangers per alumne al batxillerat", "Nombre mitjà de llengües estrangeres que estudia cada alumne de batxillerat (anglès, francès, alemany…). No compta les llengües cooficials. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Idiomas estranxeiros por alumno no bacharelato", "Número medio de linguas estranxeiras que estuda cada alumno de bacharelato (inglés, francés, alemán…). Non conta as linguas cooficiais. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Atzerriko hizkuntzak ikasleko batxilergoan", "Ikasle bakoitzak batxilergoan ikasten dituen atzerriko hizkuntzen batez besteko kopurua (ingelesa, frantsesa, alemana…). Hizkuntza koofizialak ez dira kontatzen. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "idiomas-alumno-fp": {
    en: ["Foreign languages per pupil in vocational upper secondary", "Average number of foreign languages studied per pupil in intermediate vocational training (English, French, German…). Spain's co-official languages are not counted. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Idiomes estrangers per alumne a FP de grau mitjà", "Nombre mitjà de llengües estrangeres que estudia cada alumne de FP de grau mitjà (anglès, francès, alemany…). No compta les llengües cooficials. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Idiomas estranxeiros por alumno en FP de grao medio", "Número medio de linguas estranxeiras que estuda cada alumno de FP de grao medio (inglés, francés, alemán…). Non conta as linguas cooficiais. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Atzerriko hizkuntzak ikasleko erdi-mailako LHn", "Ikasle bakoitzak erdi-mailako lanbide-heziketan ikasten dituen atzerriko hizkuntzen batez besteko kopurua (ingelesa, frantsesa, alemana…). Hizkuntza koofizialak ez dira kontatzen. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "titulados-stem-1000": {
    en: ["STEM tertiary graduates", "People completing a degree, master's, doctorate or higher vocational course in science, maths, computing or engineering in the year, per 1,000 young people aged 20 to 29. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Titulats universitaris i de FP superior en ciències, tecnologia i enginyeria", "Persones que acaben l'any una carrera, un màster, un doctorat o una FP superior de ciències, matemàtiques, informàtica o enginyeria, per cada 1.000 joves de 20 a 29 anys. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Titulados universitarios e de FP superior en ciencias, tecnoloxía e enxeñaría", "Persoas que rematan no ano unha carreira, un máster, un doutoramento ou unha FP superior de ciencias, matemáticas, informática ou enxeñaría, por cada 1.000 mozos de 20 a 29 anos. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Zientzia, teknologia eta ingeniaritzako unibertsitateko eta goi-mailako LHko tituludunak", "Urtean zientzietako, matematikako, informatikako edo ingeniaritzako karrera, masterra, doktoretza edo goi-mailako LH amaitzen dutenak, 20 eta 29 urte bitarteko 1.000 gazteko. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "titulados-stem-1000-mujeres": {
    en: ["Female STEM tertiary graduates", "People completing a degree, master's, doctorate or higher vocational course in science, maths, computing or engineering in the year, per 1,000 women aged 20 to 29. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Titulades en ciències, tecnologia i enginyeria", "Persones que acaben l'any una carrera, un màster, un doctorat o una FP superior de ciències, matemàtiques, informàtica o enginyeria, per cada 1.000 dones de 20 a 29 anys. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Tituladas en ciencias, tecnoloxía e enxeñaría", "Persoas que rematan no ano unha carreira, un máster, un doutoramento ou unha FP superior de ciencias, matemáticas, informática ou enxeñaría, por cada 1.000 mulleres de 20 a 29 anos. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Zientzia, teknologia eta ingeniaritzako emakume tituludunak", "Urtean zientzietako, matematikako, informatikako edo ingeniaritzako karrera, masterra, doktoretza edo goi-mailako LH amaitzen dutenak, 20 eta 29 urte bitarteko 1.000 emakumeko. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "titulados-stem-1000-hombres": {
    en: ["Male STEM tertiary graduates", "People completing a degree, master's, doctorate or higher vocational course in science, maths, computing or engineering in the year, per 1,000 men aged 20 to 29. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Titulats (homes) en ciències, tecnologia i enginyeria", "Persones que acaben l'any una carrera, un màster, un doctorat o una FP superior de ciències, matemàtiques, informàtica o enginyeria, per cada 1.000 homes de 20 a 29 anys. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Titulados (homes) en ciencias, tecnoloxía e enxeñaría", "Persoas que rematan no ano unha carreira, un máster, un doutoramento ou unha FP superior de ciencias, matemáticas, informática ou enxeñaría, por cada 1.000 homes de 20 a 29 anos. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Zientzia, teknologia eta ingeniaritzako gizonezko tituludunak", "Urtean zientzietako, matematikako, informatikako edo ingeniaritzako karrera, masterra, doktoretza edo goi-mailako LH amaitzen dutenak, 20 eta 29 urte bitarteko 1.000 gizonko. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "doctores-1000": {
    en: ["New doctoral graduates", "People completing a doctorate in the year, per 1,000 people aged 25 to 34. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Nous doctors", "Persones que llegeixen la tesi doctoral l'any, per cada 1.000 habitants de 25 a 34 anys. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Novos doutores", "Persoas que len a tese de doutoramento no ano, por cada 1.000 habitantes de 25 a 34 anos. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Doktore berriak", "Urtean doktorego-tesia defendatzen dutenak, 25 eta 34 urte bitarteko 1.000 biztanleko. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "anos-escolarizacion-esperados": {
    en: ["Expected years of schooling", "Years a child would spend in education, from early childhood to university, if this year's enrolment rates at each age held throughout their life. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Anys que s'espera passar estudiant", "Anys que passaria estudiant, des de l'escola bressol fins a la universitat, un infant que seguís al llarg de la seva vida les taxes d'escolarització de cada edat d'aquest any. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Anos que se espera pasar estudando", "Anos que pasaría estudando, desde a escola infantil ata a universidade, un neno que seguise ao longo da súa vida as taxas de escolarización de cada idade deste ano. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Ikasten igarotzea espero den urteak", "Haur batek ikasten igaroko lituzkeen urteak, haur-eskolatik unibertsitatera, bere bizitza osoan aurtengo adin bakoitzeko eskolatze-tasak izango balitu. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "escolarizacion-3-anos": {
    en: ["Three-year-olds in education", "Share of three-year-olds enrolled in early childhood education or school. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Infants de 3 anys escolaritzats", "Part dels infants de 3 anys que van a l'escola bressol o a l'escola. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Nenos de 3 anos escolarizados", "Parte dos nenos de 3 anos que van á escola infantil ou ao colexio. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Eskolatutako 3 urteko haurrak", "Haur-eskolara edo ikastetxera joaten diren 3 urteko haurren zatia. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "alumnos-fp-grado-medio-pct": {
    en: ["Vocational share of upper secondary students", "Share of upper secondary students (bachillerato and intermediate vocational training) who are in vocational programmes. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Alumnes d'FP de grau mitjà davant del batxillerat", "Part dels alumnes de secundària postobligatòria (batxillerat i FP de grau mitjà) que estudien FP. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Alumnos de FP de grao medio fronte a bacharelato", "Parte dos alumnos de secundaria postobrigatoria (bacharelato e FP de grao medio) que estudan FP. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Erdi-mailako LHko ikasleak batxilergoaren aldean", "Derrigorrezkoaren ondoko bigarren hezkuntzako ikasleetatik (batxilergoa eta erdi-mailako LH) LH ikasten dutenen zatia. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "alumnos-por-profesor-infantil": {
    en: ["Pupils per teacher in early childhood education", "Students enrolled in early childhood education (ages 0 to 5) per teacher, in full-time equivalents, using the international definition. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Alumnes per professor a infantil", "Alumnes matriculats a l'escola infantil (0 a 5 anys) per cada professor, comptant la jornada completa equivalent, amb la definició internacional. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Alumnos por profesor en infantil", "Alumnos matriculados en a escola infantil (0 a 5 anos) por cada profesor, contando a xornada completa equivalente, coa definición internacional. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Ikasleak irakasleko haur hezkuntzan", "Haur hezkuntzan (0-5 urte) matrikulatutako ikasleak irakasle bakoitzeko, lanaldi oso baliokidean, nazioarteko definizioarekin. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "alumnos-por-profesor-bachillerato-fp": {
    en: ["Pupils per teacher in upper secondary", "Students enrolled in upper secondary (bachillerato and intermediate vocational training) per teacher, in full-time equivalents, using the international definition. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Alumnes per professor al batxillerat i l'FP de grau mitjà", "Alumnes matriculats a batxillerat i FP de grau mitjà per cada professor, comptant la jornada completa equivalent, amb la definició internacional. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Alumnos por profesor no bacharelato e a FP de grao medio", "Alumnos matriculados en bacharelato e FP de grao medio por cada profesor, contando a xornada completa equivalente, coa definición internacional. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Ikasleak irakasleko batxilergoan eta erdi-mailako LHn", "Batxilergoan eta erdi-mailako lhn matrikulatutako ikasleak irakasle bakoitzeko, lanaldi oso baliokidean, nazioarteko definizioarekin. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "alumnos-por-profesor-universidad": {
    en: ["Students per academic staff in tertiary education", "Students enrolled in tertiary education (university and higher vocational training) per teacher, in full-time equivalents, using the international definition. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Alumnes per professor a la universitat i l'FP superior", "Alumnes matriculats a la universitat i l'FP superior per cada professor, comptant la jornada completa equivalent, amb la definició internacional. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Alumnos por profesor na universidade e a FP superior", "Alumnos matriculados en a universidade e a FP superior por cada profesor, contando a xornada completa equivalente, coa definición internacional. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Ikasleak irakasleko unibertsitatean eta goi-mailako LHn", "Unibertsitatean eta goi-mailako lhn matrikulatutako ikasleak irakasle bakoitzeko, lanaldi oso baliokidean, nazioarteko definizioarekin. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "profesores-50-mas-primaria-pct": {
    en: ["Primary teachers aged 50 or over", "Share of primary teachers aged 50 or over: those who will retire within the next fifteen years. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Professors de primària amb 50 anys o més", "Part dels professors de primària que tenen 50 anys o més: els que es jubilaran en els propers quinze anys. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Profesores de primaria con 50 anos ou máis", "Parte dos profesores de primaria que teñen 50 anos ou máis: os que se xubilarán nos próximos quince anos. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["50 urte edo gehiagoko lehen hezkuntzako irakasleak", "50 urte edo gehiago dituzten lehen hezkuntzako irakasleen zatia: hurrengo hamabost urteetan erretiratuko direnak. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "profesores-50-mas-secundaria-pct": {
    en: ["Secondary teachers aged 50 or over", "Share of secondary (lower, upper and post-secondary) teachers aged 50 or over: those who will retire within the next fifteen years. Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Professors de secundària amb 50 anys o més", "Part dels professors de ESO, batxillerat i FP que tenen 50 anys o més: els que es jubilaran en els propers quinze anys. Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Profesores de secundaria con 50 anos ou máis", "Parte dos profesores de ESO, bacharelato e FP que teñen 50 anos ou máis: os que se xubilarán nos próximos quince anos. Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["50 urte edo gehiagoko bigarren hezkuntzako irakasleak", "50 urte edo gehiago dituzten DBH, batxilergo eta LHko irakasleen zatia: hurrengo hamabost urteetan erretiratuko direnak. Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "profesores-universidad-tiempo-parcial-pct": {
    en: ["Part-time tertiary teaching staff", "Share of university and higher vocational teaching staff working part-time (associate lecturers and others). Published by Eurostat from the international education questionnaire (UOE) sent by the Ministry of Education."],
    ca: ["Professors d'universitat a temps parcial", "Part del professorat de la universitat i l'FP superior que treballa a temps parcial (associats i altres). Ho publica Eurostat amb el qüestionari internacional d'educació (UOE) que li envia el Ministeri d'Educació."],
    gl: ["Profesores de universidade a tempo parcial", "Parte do profesorado da universidade e a FP superior que traballa a tempo parcial (asociados e outros). Publícao Eurostat co cuestionario internacional de educación (UOE) que lle envía o Ministerio de Educación."],
    eu: ["Lanaldi partzialeko unibertsitateko irakasleak", "Unibertsitateko eta goi-mailako LHko irakasleetatik lanaldi partzialean lan egiten dutenen zatia (elkartuak eta beste batzuk). Eurostatek argitaratzen du Hezkuntza Ministerioak bidaltzen dion hezkuntzari buruzko nazioarteko galdetegiarekin (UOE)."],
  },
  "jueces-100mil": {
    en: ["Professional judges per 100,000 people", "Professional judges in office per 100,000 people. Published by Eurostat from data sent by the General Council of the Judiciary, the Ministry of the Interior and the prison service."],
    ca: ["Jutges i magistrats per 100.000 habitants", "Jutges i magistrats de carrera en actiu per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envien el Consell General del Poder Judicial, el Ministeri de l'Interior i Institucions Penitenciàries."],
    gl: ["Xuíces e maxistrados por 100.000 habitantes", "Xuíces e maxistrados de carreira en activo por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envían o Consello Xeral do Poder Xudicial, o Ministerio do Interior e Institucións Penitenciarias."],
    eu: ["Epaileak eta magistratuak 100.000 biztanleko", "Karrerako epaile eta magistratu aktiboak, 100.000 biztanleko. Eurostatek argitaratzen du Botere Judizialaren Kontseilu Nagusiak, Barne Ministerioak eta Espetxe Erakundeek bidaltzen dizkioten datuekin."],
  },
  "policias-100mil": {
    en: ["Police officers per 100,000 people", "Police officers (National Police, Civil Guard, regional and local police) per 100,000 people. Published by Eurostat from data sent by the General Council of the Judiciary, the Ministry of the Interior and the prison service."],
    ca: ["Policies per 100.000 habitants", "Agents de policia (Policia Nacional, Guàrdia Civil, policies autonòmiques i locals) per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envien el Consell General del Poder Judicial, el Ministeri de l'Interior i Institucions Penitenciàries."],
    gl: ["Policías por 100.000 habitantes", "Axentes de policía (Policía Nacional, Garda Civil, policías autonómicas e locais) por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envían o Consello Xeral do Poder Xudicial, o Ministerio do Interior e Institucións Penitenciarias."],
    eu: ["Poliziak 100.000 biztanleko", "Polizia-agenteak (Polizia Nazionala, Guardia Zibila, polizia autonomikoak eta udaltzaingoak), 100.000 biztanleko. Eurostatek argitaratzen du Botere Judizialaren Kontseilu Nagusiak, Barne Ministerioak eta Espetxe Erakundeek bidaltzen dizkioten datuekin."],
  },
  "personal-prisiones-100mil": {
    en: ["Adult prison staff per 100,000 people", "People working in adult prisons (guards, health staff, educators and administration) per 100,000 people. Published by Eurostat from data sent by the General Council of the Judiciary, the Ministry of the Interior and the prison service."],
    ca: ["Treballadors de presons per 100.000 habitants", "Persones que treballen a les presons d'adults (funcionaris de vigilància, sanitaris, educadors i administració) per cada 100.000 habitants. Ho publica Eurostat amb les dades que li envien el Consell General del Poder Judicial, el Ministeri de l'Interior i Institucions Penitenciàries."],
    gl: ["Traballadores de prisións por 100.000 habitantes", "Persoas que traballan nos cárceres de adultos (funcionarios de vixilancia, sanitarios, educadores e administración) por cada 100.000 habitantes. Publícao Eurostat cos datos que lle envían o Consello Xeral do Poder Xudicial, o Ministerio do Interior e Institucións Penitenciarias."],
    eu: ["Espetxeetako langileak 100.000 biztanleko", "Helduen espetxeetan lan egiten dutenak (zaintzako funtzionarioak, osasun-langileak, hezitzaileak eta administrazioa), 100.000 biztanleko. Eurostatek argitaratzen du Botere Judizialaren Kontseilu Nagusiak, Barne Ministerioak eta Espetxe Erakundeek bidaltzen dizkioten datuekin."],
  },
  "presos-extranjeros": {
    en: ["Foreign prisoners", "People held in Spanish prisons who are not Spanish nationals, on the reference day of the year. Published by Eurostat from data supplied by the Spanish prison service and the Government of Catalonia."],
    ca: ["Presos estrangers", "Persones preses a les presons d'Espanya que no tenen la nacionalitat espanyola, el dia de referència de l'any. Ho publica Eurostat amb les dades d'Institucions Penitenciàries i de la Generalitat de Catalunya."],
    gl: ["Presos estranxeiros", "Persoas presas nos cárceres de España que non teñen a nacionalidade española, o día de referencia do ano. Publícao Eurostat cos datos de Institucións Penitenciarias e da Generalitat de Cataluña."],
    eu: ["Atzerriko presoak", "Espainiako espetxeetan dauden eta Espainiako nazionalitatea ez duten presoak, urteko erreferentzia-egunean. Eurostatek argitaratzen du Espetxe Erakundeen eta Kataluniako Generalitatearen datuekin."],
  },
  "presos-preventivos-pct": {
    en: ["Pre-trial prisoners", "Share of prisoners held awaiting trial or a final judgment, on the reference day of the year. Published by Eurostat from data supplied by the Spanish prison service and the Government of Catalonia."],
    ca: ["Presos preventius (sense judici)", "Part dels presos que són a la presó a l'espera de judici o de sentència ferma, el dia de referència de l'any. Ho publica Eurostat amb les dades d'Institucions Penitenciàries i de la Generalitat de Catalunya."],
    gl: ["Presos preventivos (sen xuízo)", "Parte dos presos que están no cárcere á espera de xuízo ou de sentenza firme, o día de referencia do ano. Publícao Eurostat cos datos de Institucións Penitenciarias e da Generalitat de Cataluña."],
    eu: ["Behin-behineko presoak (epaiketarik gabe)", "Epaiketaren edo epai irmoaren zain espetxean dauden presoen zatia, urteko erreferentzia-egunean. Eurostatek argitaratzen du Espetxe Erakundeen eta Kataluniako Generalitatearen datuekin."],
  },
  "presos-homicidio": {
    en: ["Prisoners for intentional homicide", "People held in Spanish prisons for intentional homicide, on the reference day of the year. Published by Eurostat from data supplied by the Spanish prison service and the Government of Catalonia."],
    ca: ["Presos per homicidi o assassinat", "Persones a les presons d'Espanya per un delicte de homicidi o assassinat, el dia de referència de l'any. Ho publica Eurostat amb les dades d'Institucions Penitenciàries i de la Generalitat de Catalunya."],
    gl: ["Presos por homicidio ou asasinato", "Persoas nos cárceres de España por un delito de homicidio ou asasinato, o día de referencia do ano. Publícao Eurostat cos datos de Institucións Penitenciarias e da Generalitat de Cataluña."],
    eu: ["Hilketagatiko presoak", "Espainiako espetxeetan hilketagatik dauden pertsonak, urteko erreferentzia-egunean. Eurostatek argitaratzen du Espetxe Erakundeen eta Kataluniako Generalitatearen datuekin."],
  },
  "presos-violacion": {
    en: ["Prisoners for rape", "People held in Spanish prisons for rape, on the reference day of the year. Published by Eurostat from data supplied by the Spanish prison service and the Government of Catalonia."],
    ca: ["Presos per violació", "Persones a les presons d'Espanya per un delicte de violació, el dia de referència de l'any. Ho publica Eurostat amb les dades d'Institucions Penitenciàries i de la Generalitat de Catalunya."],
    gl: ["Presos por violación", "Persoas nos cárceres de España por un delito de violación, o día de referencia do ano. Publícao Eurostat cos datos de Institucións Penitenciarias e da Generalitat de Cataluña."],
    eu: ["Bortxaketagatiko presoak", "Espainiako espetxeetan bortxaketagatik dauden pertsonak, urteko erreferentzia-egunean. Eurostatek argitaratzen du Espetxe Erakundeen eta Kataluniako Generalitatearen datuekin."],
  },
  "presos-agresion-sexual": {
    en: ["Prisoners for other sexual assault", "People held in Spanish prisons for sexual assault other than rape, on the reference day of the year. Published by Eurostat from data supplied by the Spanish prison service and the Government of Catalonia."],
    ca: ["Presos per altres agressions sexuals", "Persones a les presons d'Espanya per un delicte de agressions sexuals diferents de la violació, el dia de referència de l'any. Ho publica Eurostat amb les dades d'Institucions Penitenciàries i de la Generalitat de Catalunya."],
    gl: ["Presos por outras agresións sexuais", "Persoas nos cárceres de España por un delito de agresións sexuais distintas da violación, o día de referencia do ano. Publícao Eurostat cos datos de Institucións Penitenciarias e da Generalitat de Cataluña."],
    eu: ["Beste sexu-erasoengatiko presoak", "Espainiako espetxeetan bortxaketa ez diren sexu-erasoengatik dauden pertsonak, urteko erreferentzia-egunean. Eurostatek argitaratzen du Espetxe Erakundeen eta Kataluniako Generalitatearen datuekin."],
  },
} satisfies Record<string, Fila>;
