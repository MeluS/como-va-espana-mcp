// Indicadores de «empresas-hogares» en inglés, catalán, gallego y euskera: [nombre, explicación]. Traducción hecha a mano.
import type { Fila } from '../tipos';

type L = 'en' | 'ca' | 'gl' | 'eu';
type T4 = Record<L, string>;
const DGT_PARQUE: T4 = {
  en: 'Vehicles count in the municipality of their owner\'s address, so rental and fleet companies push up the figure in some municipalities. Regions, provinces and Spain are the sum of their municipalities (our own calculation).',
  ca: 'Els vehicles compten al municipi del domicili del titular, de manera que les empreses de lloguer i de flotes disparen la xifra d\'alguns municipis. Les comunitats, les províncies i Espanya són la suma dels seus municipis (càlcul propi).',
  gl: 'Os vehículos contan no concello do domicilio do seu titular, así que as empresas de alugueiro e de frotas disparan a cifra dalgúns concellos. As comunidades, as provincias e España son a suma dos seus concellos (cálculo propio).',
  eu: 'Ibilgailuak titularraren helbideko udalerrian zenbatzen dira; beraz, alokairu- eta flota-enpresek udalerri batzuetako zifra puzten dute. Erkidegoak, probintziak eta Espainia beren udalerrien batura dira (kalkulu propioa).',
};
const MATR: T4 = {
  en: 'Each car counts in the province of the address with which it is registered:',
  ca: 'Cada cotxe compta a la província del domicili amb què es matricula:',
  gl: 'Cada coche conta na provincia do domicilio co que se matricula:',
  eu: 'Auto bakoitza matrikulatzen den helbideko probintzian zenbatzen da:',
};
const NOCHE: T4 = { en: '(each person and night counts once).', ca: '(cada persona i nit compta una vegada).', gl: '(cada persoa e noite conta unha vez).', eu: '(pertsona eta gau bakoitza behin zenbatzen da).' };
const GANADO = (n: [string, string, string, string], que: [string, string, string, string], fecha: [string, string, string, string], extra: [string, string, string, string] = ['', '', '', '']): Fila => ({
  en: [n[0], `${que[0]}. It is the census on ${fecha[0]} according to the Ministry of Agriculture's livestock surveys, by province${extra[0]}.`],
  ca: [n[1], `${que[1]}. És el cens a ${fecha[1]} segons les enquestes ramaderes del Ministeri d'Agricultura, per província${extra[1]}.`],
  gl: [n[2], `${que[2]}. É o censo a ${fecha[2]} segundo as enquisas gandeiras do Ministerio de Agricultura, por provincia${extra[2]}.`],
  eu: [n[3], `${que[3]}. Nekazaritza Ministerioaren abeltzaintza-inkesten araberako errolda da, ${fecha[3]}, probintziaka${extra[3]}.`],
});
const MAYNOV: [string, string, string, string] = ['1 May and 1 November', '1 de maig i de novembre', '1 de maio e de novembro', 'maiatzaren 1ean eta azaroaren 1ean'];
const NOV: [string, string, string, string] = ['1 November', '1 de novembre', '1 de novembro', 'azaroaren 1ean'];
const CEC: T4 = {
  en: 'in the European Commission\'s monthly surveys.',
  ca: 'a les enquestes mensuals de la Comissió Europea.',
  gl: 'nas enquisas mensuais da Comisión Europea.',
  eu: 'Europako Batzordearen hileko inkestetan.',
};

export default {
  "sociedades-creadas": {
    en: ["Companies created", "Commercial companies incorporated each month."],
    ca: ["Empreses creades", "Societats mercantils que es constitueixen cada mes."],
    gl: ["Empresas creadas", "Sociedades mercantís que se constitúen cada mes."],
    eu: ["Sortutako enpresak", "Hilero eratzen diren merkataritza-sozietateak."],
  },
  "turistas-extranjeros": {
    en: ["International tourists", "Tourists resident abroad who arrive in Spain each month: those who spend at least one night (without same-day visitors, who come and go in a day). It is the «international tourists» figure given every month."],
    ca: ["Turistes internacionals", "Turistes residents a l'estranger que arriben a Espanya cada mes: els que hi passen almenys una nit (sense els excursionistes, que vénen i se'n van el mateix dia). És la xifra de «turistes internacionals» que es dona cada mes."],
    gl: ["Turistas internacionais", "Turistas residentes no estranxeiro que chegan a España cada mes: os que pasan polo menos unha noite (sen os excursionistas, que veñen e se van no día). É a cifra de «turistas internacionais» que se dá cada mes."],
    eu: ["Nazioarteko turistak", "Hilero Espainiara iristen diren atzerrian bizi diren turistak: gutxienez gau bat igarotzen dutenak (egunean bertan etorri eta joaten diren txangozaleak gabe). Hilero ematen den «nazioarteko turisten» zifra da."],
  },
  "turistas-internacionales": {
    en: ["International visitors", "People resident abroad who enter Spain each month, tourists and same-day visitors combined."],
    ca: ["Visitants internacionals", "Persones residents a l'estranger que entren a Espanya cada mes, entre turistes i excursionistes."],
    gl: ["Visitantes internacionais", "Persoas residentes no estranxeiro que entran en España cada mes, entre turistas e excursionistas."],
    eu: ["Nazioarteko bisitariak", "Hilero Espainian sartzen diren atzerrian bizi diren pertsonak, turistak eta txangozaleak batera."],
  },
  "renta-agraria": {
    en: ["Agricultural income", "What farming as a whole (agriculture and livestock) earns in the year from its activity: the value of what it produces, minus what it spends on seeds, feed, fertilisers, energy and other inputs and machinery depreciation, plus subsidies and minus taxes, in current euros. The latest year first comes out as a preview. By region it arrives a year later."],
    ca: ["Renda agrària", "El que guanya durant l'any el conjunt del camp (agricultura i ramaderia) amb la seva activitat: el valor del que produeix, menys el que gasta en llavors, pinsos, adobs, energia i altres consums i el desgast de la maquinària, més les subvencions i menys els impostos, en euros de cada any. L'últim any surt primer com a avanç. Per comunitat autònoma arriba un any més tard."],
    gl: ["Renda agraria", "O que gaña no ano o conxunto do campo (agricultura e gandaría) coa súa actividade: o valor do que produce, menos o que gasta en sementes, pensos, abonos, enerxía e outros consumos e o desgaste da maquinaria, máis as subvencións e menos os impostos, en euros de cada ano. O último ano sae primeiro como avance. Por comunidade autónoma chega un ano máis tarde."],
    eu: ["Nekazaritza-errenta", "Landa osoak (nekazaritza eta abeltzaintza) urtean bere jarduerarekin irabazten duena: ekoizten duenaren balioa, haziak, pentsuak, ongarriak, energia eta beste kontsumo batzuk eta makineriaren higadura kenduta, dirulaguntzak gehituta eta zergak kenduta, urte bakoitzeko eurotan. Azken urtea aurrerapen gisa ateratzen da lehenik. Autonomia-erkidegoka urtebete beranduago iristen da."],
  },
  "precio-tierra": {
    en: ["Price of farmland", "Average price of one hectare of cropland or pasture, in current euros, with all types of land combined according to the area each occupies. The Canary Islands come out very high because of banana plantations and greenhouse crops. The series starts in 2020 because earlier years were calculated on another basis and cannot be compared."],
    ca: ["Preu de la terra agrària", "Preu mitjà d'una hectàrea de terra de conreu o de pastura, en euros de cada any, amb tots els tipus de terra junts segons el que ocupa cadascun. Les Canàries surten molt altes per les plataneres i els conreus sota plàstic. La sèrie comença el 2020 perquè els anys anteriors es van calcular amb una altra base i no es poden comparar."],
    gl: ["Prezo da terra agraria", "Prezo medio dunha hectárea de terra de cultivo ou de pasto, en euros de cada ano, con todos os tipos de terra xuntos segundo o que ocupa cada un. Canarias sae moi alta polas plataneiras e os cultivos baixo plástico. A serie comeza en 2020 porque os anos anteriores se calcularon con outra base e non se poden comparar."],
    eu: ["Nekazaritza-lurraren prezioa", "Laborantza- edo larre-lurreko hektarea baten batez besteko prezioa, urte bakoitzeko eurotan, lur mota guztiak batera bakoitzak hartzen duenaren arabera. Kanariak oso altu ateratzen dira platano-sailengatik eta plastiko azpiko laboreengatik. Seriea 2020an hasten da, aurreko urteak beste oinarri batekin kalkulatu zirelako eta ezin direlako alderatu."],
  },
  "cabezas-porcino": GANADO(['Pigs on farms', 'Porcs a les granges', 'Porcos nas granxas', 'Txerriak etxaldeetan'], ['Pigs on farms, of all ages (piglets, fattening pigs and breeding stock)', 'Porcs que hi ha a les granges, de totes les edats (garrins, engreix i reproductors)', 'Porcos que hai nas granxas, de todas as idades (leitóns, ceba e reprodutores)', 'Etxaldeetan dauden txerriak, adin guztietakoak (txerrikumeak, gizentzekoak eta ugaltzaileak)'], MAYNOV, ['; the latest survey first comes out as provisional', '; l\'última enquesta surt primer com a provisional', '; a última enquisa sae primeiro como provisional', '; azken inkesta behin-behineko gisa ateratzen da lehenik']),
  "cabezas-bovino": GANADO(['Cows and calves', 'Vaques i vedells', 'Vacas e becerros', 'Behiak eta txahalak'], ['Cattle of all ages: dairy and beef cows, heifers, bulls and calves', 'Bestiar boví de totes les edats: vaques de llet i de carn, vedelles, toros i vedells', 'Gando vacún de todas as idades: vacas de leite e de carne, xovencas, touros e becerros', 'Adin guztietako behi-azienda: esne- eta haragi-behiak, bigantxak, zezenak eta txahalak'], MAYNOV),
  "cabezas-ovino": GANADO(['Sheep', 'Ovelles', 'Ovellas', 'Ardiak'], ['Sheep of all ages: ewes, lambs and rams', 'Bestiar oví de totes les edats: ovelles, xais i mascles reproductors', 'Gando ovino de todas as idades: ovellas, cordeiros e sementais', 'Adin guztietako ardi-azienda: ardiak, arkumeak eta aker ugaltzaileak'], NOV),
  "cabezas-caprino": GANADO(['Goats', 'Cabres', 'Cabras', 'Ahuntzak'], ['Goats of all ages: nannies, kids and billies', 'Bestiar cabrum de totes les edats: cabres, cabrits i mascles reproductors', 'Gando cabrún de todas as idades: cabras, cabritos e sementais', 'Adin guztietako ahuntz-azienda: ahuntzak, antxumeak eta aker ugaltzaileak'], NOV),
  "autonomos": {
    en: ["Self-employed affiliation (RETA) on the last day of the month", "Registration in the Special Scheme for Self-Employed Workers (RETA), including the SETA agricultural system, on the last day of the month. The total also includes categories other than self-employed individuals. The monthly average is calculated separately. The General Treasury of Social Security (TGSS) publishes the end-of-month figure and the Banco de España disseminates the historical series."],
    ca: ["Afiliació d'autònoms al RETA l'últim dia del mes", "Afiliació en alta laboral al Règim Especial de Treballadors Autònoms (RETA), inclòs el sistema agrari SETA, l'últim dia del mes. El total inclou també categories diferents dels autònoms persones físiques. La mitjana mensual es calcula per separat. La TGSS publica el tancament i el Banc d'Espanya difon la sèrie històrica."],
    gl: ["Afiliación de autónomos ao RETA o último día do mes", "Afiliación en alta laboral ao Réxime Especial de Traballadores Autónomos (RETA), incluído o sistema agrario SETA, o último día do mes. O total inclúe tamén categorías distintas dos autónomos persoas físicas. A media mensual calcúlase por separado. A TXSS publica o peche e o Banco de España difunde a serie histórica."],
    eu: ["Autonomoen afiliazioa RETAn hilabeteko azken egunean", "Langile Autonomoen Erregimen Berezian (RETA) alta emanda dauden afiliatuak, SETA nekazaritza-sistema barne, hilabeteko azken egunean. Guztizkoak pertsona fisiko autonomoez bestelako kategoriak ere barne hartzen ditu. Hileko batez bestekoa bereiz kalkulatzen da. GSDNk itxiera argitaratzen du eta Espainiako Bankuak serie historikoa zabaltzen du."],
  },
  "rendimiento-medio-autonomos": {
    en: ["Average income of the self-employed in income tax", "What people with an economic activity of their own (self-employed, professionals, shopkeepers, farmers) earn on average per year according to their income tax return: the net income (revenue minus deductible expenses) of all their activities, under direct assessment and modules, divided by the number of business owners (the division is done by ¿Cómo va España? with the two Tax Agency figures). It is not what they invoice. Without the Basque Country or Navarre, which have their own tax: the figure for Spain is that of the rest. Each year's tax year comes out at the end of the year after next."],
    ca: ["Rendiment mitjà dels autònoms a l'IRPF", "El que guanyen de mitjana l'any, segons la declaració de la renda, les persones que tenen una activitat econòmica pel seu compte (autònoms, professionals, comerciants, agricultors): el rendiment net (ingressos menys despeses deduïbles) de totes les seves activitats, en estimació directa i en mòduls, dividit entre el nombre d'empresaris (la divisió la fa ¿Cómo va España? amb les dues xifres de l'Agència Tributària). No és el que facturen. Sense el País Basc ni Navarra, que tenen el seu propi impost: la dada d'Espanya és la de la resta. L'exercici de cada any surt a finals de l'any següent al següent."],
    gl: ["Rendemento medio dos autónomos no IRPF", "O que gañan de media ao ano, segundo a súa declaración da renda, as persoas que teñen unha actividade económica pola súa conta (autónomos, profesionais, comerciantes, agricultores): o rendemento neto (ingresos menos gastos deducibles) de todas as súas actividades, en estimación directa e en módulos, dividido entre o número de empresarios (a división faina ¿Cómo va España? coas dúas cifras da Axencia Tributaria). Non é o que facturan. Sen o País Vasco nin Navarra, que teñen o seu propio imposto: o dato de España é o do resto. O exercicio de cada ano sae a finais do ano seguinte ao seguinte."],
    eu: ["Autonomoen batez besteko etekina PFEZean", "Beren kontura jarduera ekonomikoa duten pertsonek (autonomoak, profesionalak, merkatariak, nekazariak) errenta-aitorpenaren arabera urtean batez beste irabazten dutena: beren jarduera guztien etekin garbia (diru-sarrerak ken gastu kengarriak), zuzeneko zenbatespenean eta moduluetan, enpresaburu kopuruaren artean zatituta (zatiketa ¿Cómo va España?-k egiten du Zerga Agentziaren bi zifrekin). Ez da fakturatzen dutena. Euskadi eta Nafarroa gabe, beren zerga propioa baitute: Espainiako datua gainerakoena da. Urte bakoitzeko ekitaldia hurrengoaren hurrengo urtearen amaieran argitaratzen da."],
  },
  "matriculaciones-turismos": {
    en: ["Cars registered (last 12 months)", "Passenger cars registered in the last 12 months. It is a barometer of household consumption."],
    ca: ["Cotxes matriculats (darrers 12 mesos)", "Turismes matriculats en els darrers 12 mesos. És un termòmetre del consum de les llars."],
    gl: ["Coches matriculados (últimos 12 meses)", "Turismos matriculados nos últimos 12 meses. É un termómetro do consumo dos fogares."],
    eu: ["Matrikulatutako autoak (azken 12 hilabeteak)", "Azken 12 hilabeteetan matrikulatutako turismoak. Etxeen kontsumoaren termometroa da."],
  },
  "matriculaciones-electrificados": {
    en: ["Electric and hybrid vehicles registered (last 12 months)", "Electric, plug-in hybrid and hybrid vehicles registered in the last 12 months."],
    ca: ["Vehicles elèctrics i híbrids matriculats (darrers 12 mesos)", "Vehicles elèctrics, híbrids endollables i híbrids matriculats en els darrers 12 mesos."],
    gl: ["Vehículos eléctricos e híbridos matriculados (últimos 12 meses)", "Vehículos eléctricos, híbridos enchufables e híbridos matriculados nos últimos 12 meses."],
    eu: ["Matrikulatutako ibilgailu elektrikoak eta hibridoak (azken 12 hilabeteak)", "Azken 12 hilabeteetan matrikulatutako ibilgailu elektrikoak, hibrido entxufagarriak eta hibridoak."],
  },
  "turismos-matriculados-mes": {
    en: ["Cars registered each month", `Passenger cars registered in the month (new and imported used), counted one by one in the DGT monthly file. ${MATR.en} rental and leasing companies register them where they have their head office, which pushes up Madrid. August is always a low month: compare it with the same month in other years.`],
    ca: ["Cotxes matriculats cada mes", `Turismes matriculats durant el mes (nous i usats importats), comptats un a un al fitxer mensual de la DGT. ${MATR.ca} les empreses de lloguer i de rènting ho fan on tenen la seu, cosa que fa pujar Madrid. L'agost sempre és un mes baix: compareu-lo amb el mateix mes d'altres anys.`],
    gl: ["Coches matriculados cada mes", `Turismos matriculados no mes (novos e usados importados), contados un a un no ficheiro mensual da DGT. ${MATR.gl} as empresas de alugueiro e de renting fano onde teñen a sede, o que fai subir Madrid. Agosto é sempre un mes baixo: compárao co mesmo mes doutros anos.`],
    eu: ["Hilero matrikulatutako autoak", `Hilean matrikulatutako turismoak (berriak eta inportatutako erabiliak), DGTren hileko fitxategian banan-banan zenbatuta. ${MATR.eu} alokairu- eta renting-enpresek egoitza duten tokian egiten dute, eta horrek Madril igotzen du. Abuztua beti hilabete baxua da: alderatu beste urteetako hilabete berarekin.`],
  },
  "turismos-enchufables-pct": {
    en: ["Plug-in cars among those registered", `Out of every 100 passenger cars registered in the last 12 months (new and imported used), how many are plug-ins: battery electric, extended-range and plug-in hybrids, according to the technical data sheet. Hybrids without a plug do not count. ${MATR.en} rental and leasing companies register them where they have their head office, which pushes up Madrid and some provinces. Our own calculation with each registration in the DGT file.`],
    ca: ["Cotxes endollables entre els matriculats", `De cada 100 turismes matriculats en els darrers 12 mesos (nous i usats importats), quants són endollables: elèctrics de bateria, d'autonomia estesa i híbrids endollables, segons la fitxa tècnica. Els híbrids sense endoll no compten. ${MATR.ca} les empreses de lloguer i de rènting ho fan on tenen la seu, cosa que fa pujar Madrid i algunes províncies. Càlcul propi amb cada matriculació del fitxer de la DGT.`],
    gl: ["Coches enchufables entre os matriculados", `De cada 100 turismos matriculados nos últimos 12 meses (novos e usados importados), cantos son enchufables: eléctricos de batería, de autonomía estendida e híbridos enchufables, segundo a ficha técnica. Os híbridos sen enchufe non contan. ${MATR.gl} as empresas de alugueiro e de renting fano onde teñen a sede, o que fai subir Madrid e algunhas provincias. Cálculo propio con cada matriculación do ficheiro da DGT.`],
    eu: ["Matrikulatutakoen artean auto entxufagarriak", `Azken 12 hilabeteetan matrikulatutako 100 turismotik (berriak eta inportatutako erabiliak) zenbat diren entxufagarriak: bateria-elektrikoak, autonomia luzatukoak eta hibrido entxufagarriak, fitxa teknikoaren arabera. Entxuferik gabeko hibridoak ez dira zenbatzen. ${MATR.eu} alokairu- eta renting-enpresek egoitza duten tokian egiten dute, eta horrek Madril eta probintzia batzuk igotzen ditu. DGTren fitxategiko matrikulazio bakoitzarekin egindako kalkulu propioa.`],
  },
  "turismos-electricos-pct": {
    en: ["Electric cars among those registered", `Out of every 100 passenger cars registered in the last 12 months (new and imported used), how many are pure electric: battery or extended-range, according to the technical data sheet. Without plug-in hybrids. ${MATR.en} rental and leasing companies register them where they have their head office. Our own calculation with each registration in the DGT file.`],
    ca: ["Cotxes elèctrics entre els matriculats", `De cada 100 turismes matriculats en els darrers 12 mesos (nous i usats importats), quants són elèctrics purs: de bateria o d'autonomia estesa, segons la fitxa tècnica. Sense els híbrids endollables. ${MATR.ca} les empreses de lloguer i de rènting ho fan on tenen la seu. Càlcul propi amb cada matriculació del fitxer de la DGT.`],
    gl: ["Coches eléctricos entre os matriculados", `De cada 100 turismos matriculados nos últimos 12 meses (novos e usados importados), cantos son eléctricos puros: de batería ou de autonomía estendida, segundo a ficha técnica. Sen os híbridos enchufables. ${MATR.gl} as empresas de alugueiro e de renting fano onde teñen a sede. Cálculo propio con cada matriculación do ficheiro da DGT.`],
    eu: ["Matrikulatutakoen artean auto elektrikoak", `Azken 12 hilabeteetan matrikulatutako 100 turismotik (berriak eta inportatutako erabiliak) zenbat diren elektriko hutsak: bateriakoak edo autonomia luzatukoak, fitxa teknikoaren arabera. Hibrido entxufagarriak gabe. ${MATR.eu} alokairu- eta renting-enpresek egoitza duten tokian egiten dute. DGTren fitxategiko matrikulazio bakoitzarekin egindako kalkulu propioa.`],
  },
  "turismos-enchufables-matriculados": {
    en: ["Plug-in cars registered", "Plug-in passenger cars (battery electric, extended-range and plug-in hybrids) registered in the last 12 months, new and imported used. Each car counts in the province of the address with which it is registered. Our own calculation with each registration in the DGT file."],
    ca: ["Cotxes endollables matriculats", "Turismes endollables (elèctrics de bateria, d'autonomia estesa i híbrids endollables) matriculats en els darrers 12 mesos, nous i usats importats. Cada cotxe compta a la província del domicili amb què es matricula. Càlcul propi amb cada matriculació del fitxer de la DGT."],
    gl: ["Coches enchufables matriculados", "Turismos enchufables (eléctricos de batería, de autonomía estendida e híbridos enchufables) matriculados nos últimos 12 meses, novos e usados importados. Cada coche conta na provincia do domicilio co que se matricula. Cálculo propio con cada matriculación do ficheiro da DGT."],
    eu: ["Matrikulatutako auto entxufagarriak", "Azken 12 hilabeteetan matrikulatutako turismo entxufagarriak (bateria-elektrikoak, autonomia luzatukoak eta hibrido entxufagarriak), berriak eta inportatutako erabiliak. Auto bakoitza matrikulatzen den helbideko probintzian zenbatzen da. DGTren fitxategiko matrikulazio bakoitzarekin egindako kalkulu propioa."],
  },
  "turismos-por-mil-habitantes": {
    en: ["Passenger cars per 1,000 inhabitants", `Cars (passenger cars) registered with the DGT at the end of the year per 1,000 inhabitants registered on 1 January. ${DGT_PARQUE.en}`],
    ca: ["Turismes per cada 1.000 habitants", `Cotxes (turismes) donats d'alta a la DGT al final de l'any per cada 1.000 habitants empadronats a 1 de gener. ${DGT_PARQUE.ca}`],
    gl: ["Turismos por cada 1.000 habitantes", `Coches (turismos) dados de alta na DGT ao remate do ano por cada 1.000 habitantes empadroados a 1 de xaneiro. ${DGT_PARQUE.gl}`],
    eu: ["Turismoak 1.000 biztanleko", `Urtearen amaieran DGTn alta emanda dauden autoak (turismoak), urtarrilaren 1ean erroldatutako 1.000 biztanleko. ${DGT_PARQUE.eu}`],
  },
  "parque-etiqueta-cero-pct": {
    en: ["Vehicles with the Zero label", `Vehicles with the DGT Zero environmental label (battery electric, extended-range, plug-in hybrids with more than 40 km of range and hydrogen), as a percentage of all vehicles (cars, motorbikes, mopeds, vans and lorries) at the end of the year. ${DGT_PARQUE.en}`],
    ca: ["Vehicles amb etiqueta Zero", `Vehicles amb el distintiu ambiental Zero de la DGT (elèctrics de bateria, d'autonomia estesa, híbrids endollables amb més de 40 km d'autonomia i d'hidrogen), en percentatge de tots els vehicles (turismes, motos, ciclomotors, furgonetes i camions) al final de l'any. ${DGT_PARQUE.ca}`],
    gl: ["Vehículos con etiqueta Cero", `Vehículos co distintivo ambiental Cero da DGT (eléctricos de batería, de autonomía estendida, híbridos enchufables con máis de 40 km de autonomía e de hidróxeno), en porcentaxe de todos os vehículos (turismos, motos, ciclomotores, furgonetas e camións) ao remate do ano. ${DGT_PARQUE.gl}`],
    eu: ["Zero etiketa duten ibilgailuak", `DGTren Zero ingurumen-bereizgarria duten ibilgailuak (bateria-elektrikoak, autonomia luzatukoak, 40 km baino gehiagoko autonomiako hibrido entxufagarriak eta hidrogenozkoak), ibilgailu guztien ehunekotan (turismoak, motoak, ziklomotorrak, furgonetak eta kamioiak) urtearen amaieran. ${DGT_PARQUE.eu}`],
  },
  "turismos-15-anos-pct": {
    en: ["Cars aged 15 or more", `Passenger cars 15 years old or more, as a percentage of all passenger cars registered with the DGT at the end of the year. ${DGT_PARQUE.en}`],
    ca: ["Cotxes amb 15 anys o més", `Turismes amb 15 anys o més d'antiguitat, en percentatge de tots els turismes donats d'alta a la DGT al final de l'any. ${DGT_PARQUE.ca}`],
    gl: ["Coches con 15 anos ou máis", `Turismos con 15 anos ou máis de antigüidade, en porcentaxe de todos os turismos dados de alta na DGT ao remate do ano. ${DGT_PARQUE.gl}`],
    eu: ["15 urte edo gehiagoko autoak", `15 urte edo gehiagoko antzinatasuna duten turismoak, urtearen amaieran DGTn alta emanda dauden turismo guztien ehunekotan. ${DGT_PARQUE.eu}`],
  },
  "comercio-minorista": {
    en: ["Retail sales", "How much shop sales have changed in a year, after discounting price rises."],
    ca: ["Vendes del comerç minorista", "Quant han variat en un any les vendes de les botigues, descomptada la pujada de preus."],
    gl: ["Vendas do comercio polo miúdo", "Canto variaron nun ano as vendas das tendas, descontada a suba de prezos."],
    eu: ["Txikizkako merkataritzaren salmentak", "Denden salmentak urtebetean zenbat aldatu diren, prezio-igoera kenduta."],
  },
  "cifra-negocios-servicios": {
    en: ["Sales of service companies", "How much the turnover (what they invoice) of companies in retail and wholesale, transport, hospitality, information and communication, professional and administrative activities has changed in a year. It is at current prices: it includes price rises, unlike retail sales. Original series, not calendar adjusted."],
    ca: ["Vendes de les empreses de serveis", "Quant ha variat en un any la xifra de negocis (el que facturen) de les empreses de comerç, transport, hostaleria, informació i comunicacions, activitats professionals i administratives. És a preus corrents: inclou la pujada de preus, a diferència de les vendes del comerç minorista. Sèrie original, sense corregir de calendari."],
    gl: ["Vendas das empresas de servizos", "Canto variou nun ano a cifra de negocios (o que facturan) das empresas de comercio, transporte, hostalaría, información e comunicacións, actividades profesionais e administrativas. É a prezos correntes: inclúe a suba de prezos, a diferenza das vendas do comercio polo miúdo. Serie orixinal, sen corrixir de calendario."],
    eu: ["Zerbitzu-enpresen salmentak", "Merkataritza, garraio, ostalaritza, informazio eta komunikazio, jarduera profesional eta administratiboetako enpresen negozio-zifra (fakturatzen dutena) urtebetean zenbat aldatu den. Uneko prezioetan dago: prezio-igoera barne hartzen du, txikizkako merkataritzaren salmentek ez bezala. Jatorrizko seriea, egutegiaren arabera zuzendu gabe."],
  },
  "gasto-turistico": {
    en: ["Spending by foreign tourists", "Total spending each month by international tourists visiting Spain."],
    ca: ["Despesa dels turistes estrangers", "El que gasten en total cada mes els turistes internacionals que visiten Espanya."],
    gl: ["Gasto dos turistas estranxeiros", "O que gastan en total cada mes os turistas internacionais que visitan España."],
    eu: ["Atzerriko turisten gastua", "Espainia bisitatzen duten nazioarteko turistek hilero guztira gastatzen dutena."],
  },
  "gasto-turista-medio": {
    en: ["Average spending per tourist", "What each international tourist spends on average on their trip to Spain."],
    ca: ["Despesa mitjana per turista", "El que gasta de mitjana cada turista internacional en el seu viatge a Espanya."],
    gl: ["Gasto medio por turista", "O que gasta de media cada turista internacional na súa viaxe a España."],
    eu: ["Turista bakoitzeko batez besteko gastua", "Nazioarteko turista bakoitzak Espainiara egindako bidaian batez beste gastatzen duena."],
  },
  "pernoctaciones-hoteleras": {
    en: ["Nights in hotels", `Nights spent in Spanish hotels by resident and foreign travellers each month ${NOCHE.en}`],
    ca: ["Nits en hotels", `Nits que passen en hotels d'Espanya els viatgers residents i estrangers cada mes ${NOCHE.ca}`],
    gl: ["Noites en hoteis", `Noites que pasan en hoteis de España os viaxeiros residentes e estranxeiros cada mes ${NOCHE.gl}`],
    eu: ["Hoteletako gauak", `Bidaiari egoiliarrek eta atzerritarrek hilero Espainiako hoteletan igarotzen dituzten gauak ${NOCHE.eu}`],
  },
  "pernoctaciones-apartamentos": {
    en: ["Nights in tourist apartments", `Nights spent by travellers, resident and foreign, in registered tourist apartments each month ${NOCHE.en} It does not include homes for tourist use rented through platforms, which the INE measures separately.`],
    ca: ["Nits en apartaments turístics", `Nits que passen els viatgers, residents i estrangers, en apartaments turístics registrats cada mes ${NOCHE.ca} No inclou els habitatges d'ús turístic que es lloguen per plataformes, que l'INE mesura a part.`],
    gl: ["Noites en apartamentos turísticos", `Noites que pasan os viaxeiros, residentes e estranxeiros, en apartamentos turísticos rexistrados cada mes ${NOCHE.gl} Non inclúe as vivendas de uso turístico que se alugan por plataformas, que o INE mide á parte.`],
    eu: ["Apartamentu turistikoetako gauak", `Bidaiariek, egoiliarrek eta atzerritarrek, hilero erregistratutako apartamentu turistikoetan igarotzen dituzten gauak ${NOCHE.eu} Ez ditu plataformen bidez alokatzen diren erabilera turistikoko etxebizitzak barne hartzen; INEk bereiz neurtzen ditu.`],
  },
  "pernoctaciones-campings": {
    en: ["Nights at campsites", `Nights spent by travellers, resident and foreign, at campsites each month ${NOCHE.en}`],
    ca: ["Nits en càmpings", `Nits que passen els viatgers, residents i estrangers, en càmpings cada mes ${NOCHE.ca}`],
    gl: ["Noites en campings", `Noites que pasan os viaxeiros, residentes e estranxeiros, en campings cada mes ${NOCHE.gl}`],
    eu: ["Kanpinetako gauak", `Bidaiariek, egoiliarrek eta atzerritarrek, hilero kanpinetan igarotzen dituzten gauak ${NOCHE.eu}`],
  },
  "pernoctaciones-turismo-rural": {
    en: ["Nights in rural houses", `Nights spent by travellers, resident and foreign, in rural tourism accommodation (rural houses, agritourism and similar) each month ${NOCHE.en}`],
    ca: ["Nits en cases rurals", `Nits que passen els viatgers, residents i estrangers, en allotjaments de turisme rural (cases rurals, agroturismes i similars) cada mes ${NOCHE.ca}`],
    gl: ["Noites en casas rurais", `Noites que pasan os viaxeiros, residentes e estranxeiros, en aloxamentos de turismo rural (casas rurais, agroturismos e similares) cada mes ${NOCHE.gl}`],
    eu: ["Landetxeetako gauak", `Bidaiariek, egoiliarrek eta atzerritarrek, hilero landa-turismoko ostatuetan (landetxeak, agroturismoak eta antzekoak) igarotzen dituzten gauak ${NOCHE.eu}`],
  },
  "viajeros-hoteles": {
    en: ["Hotel guests", "Travellers, resident in Spain and foreign, staying in hotels each month."],
    ca: ["Viatgers en hotels", "Viatgers, residents a Espanya i estrangers, que s'allotgen en hotels cada mes."],
    gl: ["Viaxeiros en hoteis", "Viaxeiros, residentes en España e estranxeiros, que se aloxan en hoteis cada mes."],
    eu: ["Hoteletako bidaiariak", "Hilero hoteletan ostatu hartzen duten bidaiariak, Espainiako egoiliarrak eta atzerritarrak."],
  },
  "viajes-residentes": {
    en: ["Trips by residents", "Trips with at least one night away made in the quarter by people living in Spain, within Spain or abroad, for any reason. By region, that of the traveller's residence (where they leave from, not where they go)."],
    ca: ["Viatges dels residents", "Viatges amb almenys una nit fora que fan durant el trimestre les persones que viuen a Espanya, dins d'Espanya o a l'estranger, per qualsevol motiu. Per comunitat, la de residència del viatger (d'on surt, no on va)."],
    gl: ["Viaxes dos residentes", "Viaxes con polo menos unha noite fóra que fan no trimestre as persoas que viven en España, dentro de España ou ao estranxeiro, por calquera motivo. Por comunidade, a de residencia do viaxeiro (de onde sae, non a onde vai)."],
    eu: ["Egoiliarren bidaiak", "Espainian bizi diren pertsonek hiruhilekoan kanpoan gutxienez gau bat igarota egiten dituzten bidaiak, Espainia barruan edo atzerrira, edozein arrazoirengatik. Erkidegoka, bidaiariaren bizilekukoa (nondik irteten den, ez nora doan)."],
  },
  "personas-viajeras": {
    en: ["People who travel for leisure", "Out of every 100 people aged 15 or over living in Spain, how many made at least one trip with an overnight stay for personal reasons (holidays, visiting family or friends) in the year, within or outside Spain."],
    ca: ["Persones que viatgen per lleure", "De cada 100 persones de 15 anys o més que viuen a Espanya, quantes van fer durant l'any almenys un viatge amb nit per motius personals (vacances, visites a familiars o amics), dins o fora d'Espanya."],
    gl: ["Persoas que viaxan por lecer", "De cada 100 persoas de 15 anos ou máis que viven en España, cantas fixeron no ano polo menos unha viaxe con noite por motivos persoais (vacacións, visitas a familiares ou amigos), dentro ou fóra de España."],
    eu: ["Aisialdirako bidaiatzen duten pertsonak", "Espainian bizi diren 15 urte edo gehiagoko 100 pertsonatik zenbatek egin zuten urtean gutxienez gau bateko bidaia bat arrazoi pertsonalengatik (oporrak, senide edo lagunei bisitak), Espainia barruan edo kanpoan."],
  },
  "ocupacion-hotelera": {
    en: ["Hotel occupancy", "Share of the rooms in open hotels that were occupied in the month."],
    ca: ["Ocupació dels hotels", "Part de les habitacions dels hotels oberts que van estar ocupades durant el mes."],
    gl: ["Ocupación dos hoteis", "Parte das habitacións dos hoteis abertos que estiveron ocupadas no mes."],
    eu: ["Hotelen okupazioa", "Irekita dauden hoteletako logeletatik hilean okupatuta egon zirenen zatia."],
  },
  "precio-habitacion-hotel": {
    en: ["Average price of a hotel room", "What hotels charge on average per occupied room per night (average daily rate, ADR)."],
    ca: ["Preu mitjà d'una habitació d'hotel", "El que cobren de mitjana els hotels per cada habitació ocupada i nit (tarifa mitjana diària, ADR)."],
    gl: ["Prezo medio dunha habitación de hotel", "O que cobran de media os hoteis por cada habitación ocupada e noite (tarifa media diaria, ADR)."],
    eu: ["Hotel-logela baten batez besteko prezioa", "Hotelek okupatutako logela eta gau bakoitzeko batez beste kobratzen dutena (eguneko batez besteko tarifa, ADR)."],
  },
  "ahorro-hogares": {
    en: ["Household saving", "Share of disposable income that households do not spend. Seasonally adjusted data."],
    ca: ["Estalvi de les llars", "Part de la renda disponible que les llars no gasten. Dades sense efectes estacionals."],
    gl: ["Aforro dos fogares", "Parte da renda dispoñible que os fogares non gastan. Datos sen efectos estacionais."],
    eu: ["Etxeen aurrezkia", "Etxeek gastatzen ez duten errenta erabilgarriaren zatia. Urtaroko efekturik gabeko datuak."],
  },
  "deuda-hogares": {
    en: ["Household debt", "What households owe in loans (mainly mortgages) compared with one year's disposable income."],
    ca: ["Deute de les llars", "El que deuen les llars en préstecs (sobretot hipoteques) en comparació amb la seva renda disponible d'un any."],
    gl: ["Débeda dos fogares", "O que deben os fogares en préstamos (sobre todo hipotecas) en comparación coa súa renda dispoñible dun ano."],
    eu: ["Etxeen zorra", "Etxeek maileguetan (batez ere hipotekak) zor dutena, urtebeteko errenta erabilgarriarekin alderatuta."],
  },
  "margen-empresas": {
    en: ["Corporate profit share", "Share of what non-financial corporations produce that remains as surplus after paying wages. Seasonally adjusted data."],
    ca: ["Marge de les empreses", "Part del que produeixen les empreses no financeres que queda com a excedent després de pagar salaris. Dades sense efectes estacionals."],
    gl: ["Marxe das empresas", "Parte do que producen as empresas non financeiras que queda como excedente tras pagar salarios. Datos sen efectos estacionais."],
    eu: ["Enpresen marjina", "Finantzarioak ez diren enpresek ekoizten dutenetik soldatak ordaindu ondoren soberakin gisa geratzen den zatia. Urtaroko efekturik gabeko datuak."],
  },
  "inversion-empresas": {
    en: ["Business investment", "Share of what non-financial corporations produce that they devote to investment. Seasonally adjusted data."],
    ca: ["Inversió de les empreses", "Part del que produeixen les empreses no financeres que dediquen a invertir. Dades sense efectes estacionals."],
    gl: ["Investimento das empresas", "Parte do que producen as empresas non financeiras que dedican a investir. Datos sen efectos estacionais."],
    eu: ["Enpresen inbertsioa", "Finantzarioak ez diren enpresek ekoizten dutenetik inbertitzera bideratzen duten zatia. Urtaroko efekturik gabeko datuak."],
  },
  "quiebras-empresas": {
    en: ["Business bankruptcies", "Declarations of insolvency of companies, as an index: 100 is the 2021 average. Seasonally adjusted data."],
    ca: ["Fallides d'empreses", "Declaracions de concurs d'empreses, en índex: 100 és la mitjana del 2021. Dades sense efectes estacionals."],
    gl: ["Quebras de empresas", "Declaracións de concurso de empresas, en índice: 100 é a media de 2021. Datos sen efectos estacionais."],
    eu: ["Enpresen porrotak", "Enpresen konkurtso-deklarazioak, indizetan: 100 2021eko batez bestekoa da. Urtaroko efekturik gabeko datuak."],
  },
  "sociedades-disueltas": {
    en: ["Companies dissolved", "Commercial companies dissolved each month."],
    ca: ["Empreses dissoltes", "Societats mercantils que es dissolen cada mes."],
    gl: ["Empresas disoltas", "Sociedades mercantís que se disolven cada mes."],
    eu: ["Desegindako enpresak", "Hilero desegiten diren merkataritza-sozietateak."],
  },
  "confianza-consumidor": {
    en: ["Consumer confidence", `Balance between consumers who are optimistic and pessimistic about their financial situation, the country's and their plans for major purchases, in the European Commission's monthly survey. Above zero there are more optimists than pessimists. Seasonally adjusted.`],
    ca: ["Confiança del consumidor", "Saldo entre els consumidors optimistes i els pessimistes sobre la seva situació econòmica, la del país i els seus plans de compres importants, a l'enquesta mensual de la Comissió Europea. Per sobre de zero hi ha més optimistes que pessimistes. Corregit d'estacionalitat."],
    gl: ["Confianza do consumidor", "Saldo entre os consumidores optimistas e os pesimistas sobre a súa situación económica, a do país e os seus plans de compras importantes, na enquisa mensual da Comisión Europea. Por riba de cero hai máis optimistas ca pesimistas. Corrixido de estacionalidade."],
    eu: ["Kontsumitzaileen konfiantza", "Beren egoera ekonomikoari, herrialdekoari eta erosketa garrantzitsuen asmoei buruz baikorrak eta ezkorrak diren kontsumitzaileen arteko saldoa, Europako Batzordearen hileko inkestan. Zerotik gora ezkorrak baino baikor gehiago daude. Urtarokotasunaren arabera zuzendua."],
  },
  "sentimiento-economico": {
    en: ["Economic sentiment indicator", `Index summarising the confidence of industry, services, retail, construction and consumers ${CEC.en} 100 is each country's long-term average: above it, the climate is better than usual. Seasonally adjusted.`],
    ca: ["Indicador de sentiment econòmic", `Índex que resumeix la confiança de la indústria, els serveis, el comerç, la construcció i els consumidors ${CEC.ca} 100 és la mitjana a llarg termini de cada país: per sobre, el clima és millor que l'habitual. Corregit d'estacionalitat.`],
    gl: ["Indicador de sentimento económico", `Índice que resume a confianza da industria, os servizos, o comercio, a construción e os consumidores ${CEC.gl} 100 é a media a longo prazo de cada país: por riba, o clima é mellor do habitual. Corrixido de estacionalidade.`],
    eu: ["Sentimendu ekonomikoaren adierazlea", `Industriaren, zerbitzuen, merkataritzaren, eraikuntzaren eta kontsumitzaileen konfiantza laburbiltzen duen indizea ${CEC.eu} 100 herrialde bakoitzaren epe luzeko batez bestekoa da: horren gainetik, giroa ohikoa baino hobea da. Urtarokotasunaren arabera zuzendua.`],
  },
  "empresas-activas": {
    en: ["Active companies", "Companies active in Spain on 1 January each year, including self-employed people with an economic activity, according to the INE business register. It does not count agriculture, livestock farming and fishing, or public administrations."],
    ca: ["Empreses actives", "Empreses amb activitat a Espanya a 1 de gener de cada any, inclosos els autònoms amb activitat econòmica, segons el directori de l'INE. No compta l'agricultura, la ramaderia i la pesca, ni les administracions públiques."],
    gl: ["Empresas activas", "Empresas con actividade en España a 1 de xaneiro de cada ano, incluídos os autónomos con actividade económica, segundo o directorio do INE. Non conta a agricultura, a gandaría e a pesca, nin as administracións públicas."],
    eu: ["Enpresa aktiboak", "Urte bakoitzeko urtarrilaren 1ean Espainian jarduera duten enpresak, jarduera ekonomikoa duten autonomoak barne, INEren direktorioaren arabera. Ez ditu nekazaritza, abeltzaintza eta arrantza, ezta administrazio publikoak ere zenbatzen."],
  },
  "concursos-acreedores": {
    en: ["Insolvency proceedings filed", "Insolvency proceedings filed each quarter in the courts by companies and people who cannot pay their debts."],
    ca: ["Concursos de creditors presentats", "Concursos presentats cada trimestre als jutjats per empreses i persones que no poden pagar els seus deutes."],
    gl: ["Concursos de acredores presentados", "Concursos presentados cada trimestre nos xulgados por empresas e persoas que non poden pagar as súas débedas."],
    eu: ["Aurkeztutako hartzekodun-konkurtsoak", "Beren zorrak ordaindu ezin dituzten enpresek eta pertsonek hiruhilekoero epaitegietan aurkeztutako konkurtsoak."],
  },
  "concursos-empresas": {
    en: ["Corporate insolvency proceedings", "Insolvency proceedings filed each quarter by companies and other legal entities."],
    ca: ["Concursos d'empreses", "Concursos de creditors presentats cada trimestre per societats i altres persones jurídiques."],
    gl: ["Concursos de empresas", "Concursos de acredores presentados cada trimestre por sociedades e outras persoas xurídicas."],
    eu: ["Enpresen konkurtsoak", "Sozietateek eta beste pertsona juridiko batzuek hiruhilekoero aurkeztutako hartzekodun-konkurtsoak."],
  },
  "concursos-personas": {
    en: ["Insolvency proceedings of people without a business", "Insolvency proceedings filed each quarter by individuals who are not business owners."],
    ca: ["Concursos de persones sense activitat empresarial", "Concursos de creditors presentats cada trimestre per particulars que no són empresaris."],
    gl: ["Concursos de persoas sen actividade empresarial", "Concursos de acredores presentados cada trimestre por particulares que non son empresarios."],
    eu: ["Enpresa-jarduerarik gabeko pertsonen konkurtsoak", "Enpresaburu ez diren partikularrek hiruhilekoero aurkeztutako hartzekodun-konkurtsoak."],
  },
  "monitorios": {
    en: ["Debt claims (payment orders)", "Payment order proceedings filed each quarter: the fast court route to claim unpaid debts."],
    ca: ["Reclamacions de deutes (monitoris)", "Procediments monitoris presentats cada trimestre: la via judicial ràpida per reclamar deutes impagats."],
    gl: ["Reclamacións de débedas (monitorios)", "Procedementos monitorios presentados cada trimestre: a vía xudicial rápida para reclamar débedas impagadas."],
    eu: ["Zor-erreklamazioak (monitorioak)", "Hiruhilekoero aurkeztutako prozedura monitorioak: ordaindu gabeko zorrak erreklamatzeko bide judizial azkarra."],
  },
  "cine-espectadores": {
    en: ["Cinema attendance", "Cinema tickets sold in the year in Spanish cinemas, in millions, for feature films. It counts tickets, not people: someone who goes ten times counts ten. Since 2020, closures and capacity restrictions due to COVID-19 must be taken into account."],
    ca: ["Espectadors de cinema", "Entrades de cinema venudes durant l'any a les sales d'Espanya, en milions, per a llargmetratges. Compta entrades, no persones: qui hi va deu vegades compta deu. Des del 2020 cal tenir en compte el tancament i les restriccions d'aforament per la COVID-19."],
    gl: ["Espectadores de cine", "Entradas de cine vendidas no ano nas salas de España, en millóns, para longametraxes. Conta entradas, non persoas: quen vai dez veces conta dez. Desde 2020 hai que ter en conta o peche e as restricións de aforo pola COVID-19."],
    eu: ["Zinema-ikusleak", "Urtean Espainiako aretoetan film luzeetarako saldutako zinema-sarrerak, milioitan. Sarrerak zenbatzen ditu, ez pertsonak: hamar aldiz doana hamar aldiz zenbatzen da. 2020tik COVID-19agatiko itxierak eta edukiera-murrizketak kontuan hartu behar dira."],
  },
  "cine-cuota-espanola": {
    en: ["Market share of Spanish films", "Out of every 100 cinema tickets sold in Spain in the year, how many were for Spanish films (including co-productions with Spanish participation)."],
    ca: ["Quota del cinema espanyol", "De cada 100 entrades de cinema venudes a Espanya durant l'any, quantes van ser per veure pel·lícules espanyoles (incloses les coproduccions amb participació espanyola)."],
    gl: ["Cota do cine español", "De cada 100 entradas de cine vendidas en España no ano, cantas foron para ver películas españolas (incluídas as coproducións con participación española)."],
    eu: ["Espainiako zinemaren kuota", "Urtean Espainian saldutako 100 zinema-sarreratik zenbat izan ziren Espainiako filmak ikusteko (Espainiako partaidetza duten koprodukzioak barne)."],
  },
  "libros-editados": {
    en: ["Books published", "Books registered in the year with the ISBN Agency, in print and other formats (e-book, audiobook). It counts titles, not copies. By region, that of the publisher: which is why Madrid and Catalonia account for most of them."],
    ca: ["Llibres editats", "Llibres inscrits durant l'any a l'Agència de l'ISBN, en paper i en altres suports (llibre electrònic, audiollibre). Compta títols, no exemplars. Per comunitat, la de l'editorial que el publica: per això Madrid i Catalunya concentren la majoria."],
    gl: ["Libros editados", "Libros inscritos no ano na Axencia do ISBN, en papel e noutros soportes (libro electrónico, audiolibro). Conta títulos, non exemplares. Por comunidade, a da editorial que o publica: por iso Madrid e Cataluña concentran a maioría."],
    eu: ["Argitaratutako liburuak", "Urtean ISBN Agentzian inskribatutako liburuak, paperean eta beste euskarri batzuetan (liburu elektronikoa, audio-liburua). Tituluak zenbatzen ditu, ez aleak. Erkidegoka, argitaratzen duen argitaletxearena: horregatik biltzen dituzte Madrilek eta Kataluniak gehienak."],
  },
  "museos-visitantes": {
    en: ["Museum visitors", "Estimated visitors in the year to museums and museum collections in Spain, in millions. The statistic is produced every two years (even years). In 2020 museums were closed for part of the year due to COVID-19."],
    ca: ["Visitants dels museus", "Visitants estimats durant l'any dels museus i col·leccions museogràfiques d'Espanya, en milions. L'estadística es fa cada dos anys (els anys parells). El 2020 els museus van estar tancats una part de l'any per la COVID-19."],
    gl: ["Visitantes dos museos", "Visitantes estimados no ano dos museos e coleccións museográficas de España, en millóns. A estatística faise cada dous anos (os anos pares). En 2020 os museos estiveron pechados unha parte do ano pola COVID-19."],
    eu: ["Museoetako bisitariak", "Espainiako museo eta museo-bildumetako urteko bisitari estimatuak, milioitan. Estatistika bi urtean behin egiten da (urte bikoitietan). 2020an museoak urtearen zati batean itxita egon ziren COVID-19agatik."],
  },
  "gasto-cultura-ccaa-habitante": {
    en: ["Regional government spending on culture per inhabitant", "What each regional government spends on culture (heritage, museums, libraries, archives, performing arts, cinema, books, cultural promotion), per inhabitant, according to its executed budgets. It does not include spending by the State or city councils. Spain is the total of the regions. The latest year is provisional."],
    ca: ["Despesa de les comunitats en cultura per habitant", "El que gasta en cultura (patrimoni, museus, biblioteques, arxius, arts escèniques, cinema, llibre, promoció cultural) l'administració de cada comunitat autònoma, per habitant, segons els seus pressupostos liquidats. No inclou el que gasten l'Estat ni els ajuntaments. Espanya és el total de les comunitats. L'últim any és provisional."],
    gl: ["Gasto das comunidades en cultura por habitante", "O que gasta en cultura (patrimonio, museos, bibliotecas, arquivos, artes escénicas, cine, libro, promoción cultural) a administración de cada comunidade autónoma, por habitante, segundo os seus orzamentos liquidados. Non inclúe o que gastan o Estado nin os concellos. España é o total das comunidades. O último ano é provisional."],
    eu: ["Erkidegoen kultura-gastua biztanleko", "Autonomia-erkidego bakoitzeko administrazioak kulturan (ondarea, museoak, liburutegiak, artxiboak, arte eszenikoak, zinema, liburua, kultura-sustapena) gastatzen duena, biztanleko, likidatutako aurrekontuen arabera. Ez du Estatuak eta udalek gastatzen dutena barne hartzen. Espainia erkidegoen guztizkoa da. Azken urtea behin-behinekoa da."],
  },
  "licencias-federadas": {
    en: ["Sports federation licences", "Licences issued by sports federations at the end of the year. It counts licences, not people: someone registered in two sports counts twice. Spain includes a few licences that federations do not assign to any region."],
    ca: ["Llicències esportives federades", "Llicències de les federacions esportives a final d'any. Compta llicències, no persones: qui està federat en dos esports compta dues vegades. Espanya inclou unes quantes llicències que les federacions no assignen a cap comunitat."],
    gl: ["Licenzas deportivas federadas", "Licenzas das federacións deportivas a final de ano. Conta licenzas, non persoas: quen está federado en dous deportes conta dúas veces. España inclúe unhas poucas licenzas que as federacións non asignan a ningunha comunidade."],
    eu: ["Federatutako kirol-lizentziak", "Kirol-federazioen lizentziak urte amaieran. Lizentziak zenbatzen ditu, ez pertsonak: bi kiroletan federatuta dagoena bi aldiz zenbatzen da. Espainiak federazioek inongo erkidegori esleitzen ez dizkieten lizentzia gutxi batzuk barne hartzen ditu."],
  },
  "licencias-federadas-por-mil": {
    en: ["Sports federation licences per 1,000 inhabitants", "Sports federation licences per 1,000 inhabitants, with INE population on 1 July. It counts licences, not people: someone registered in two sports counts twice."],
    ca: ["Llicències esportives federades per cada 1.000 habitants", "Llicències de les federacions esportives per cada 1.000 habitants, amb la població a 1 de juliol de l'INE. Compta llicències, no persones: qui està federat en dos esports compta dues vegades."],
    gl: ["Licenzas deportivas federadas por cada 1.000 habitantes", "Licenzas das federacións deportivas por cada 1.000 habitantes, coa poboación a 1 de xullo do INE. Conta licenzas, non persoas: quen está federado en dous deportes conta dúas veces."],
    eu: ["Federatutako kirol-lizentziak 1.000 biztanleko", "Kirol-federazioen lizentziak 1.000 biztanleko, INEren uztailaren 1eko biztanleriarekin. Lizentziak zenbatzen ditu, ez pertsonak: bi kiroletan federatuta dagoena bi aldiz zenbatzen da."],
  },
} satisfies Record<string, Fila>;
