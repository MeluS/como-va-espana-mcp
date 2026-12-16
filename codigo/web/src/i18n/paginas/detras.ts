// «Detrás del dato» (/detras-del-dato/) en inglés, catalán, gallego y euskera. Sin imports de node: el Worker (MCP)
// lee detrasHref.
//
// Lo fijo de cada informe (pregunta, tema, tipo, fórmula, límite, método, avisos) se traduce aquí, por su id o por su
// texto en castellano; si llega uno nuevo sin traducir, sale en castellano marcado con lang="es" y la prueba de
// traducciones falla. Las tres frases que cambian con las cifras (conclusión, explicación y matiz) las traduce
// ingest/ia/traducir.py en data/traducciones/detras-del-dato/<id>.json.
import type { Idioma } from '../unidades';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };

export const RUTA_DETRAS: Record<Idioma, string> = { en: 'behind-the-data', ca: 'darrere-la-dada', gl: 'detras-do-dato', eu: 'datuaren-atzean' };
/** /en/behind-the-data/ o la página de un informe (/en/behind-the-data/<id>/). */
export const detrasHref = (l: Idioma, id?: string) => `/${l}/${RUTA_DETRAS[l]}/${id ? `${id}/` : ''}`;

/** Las preguntas de cada informe, por su id (ingest/scripts/pares.py). */
export const PREGUNTAS: Record<string, Cuatro> = {
  "cruce-comida-proteinas-no-puede-y-gastos-imprevistos-no-puede": ["What is harder in Spain than in the EU, affording a protein-rich meal or meeting unexpected expenses?", "Què resulta més difícil a Espanya que a la UE, pagar un àpat amb proteïnes o afrontar imprevistos?", "Que resulta máis difícil en España que na UE, pagar unha comida con proteínas ou afrontar imprevistos?", "Zer da zailagoa Espainian EBn baino, proteinadun otordua ordaintzea edo ustekabeko gastuei aurre egitea?"],
  "cruce-cotizaciones-empresas-pib-y-presion-fiscal": ["How does Spain compare with the EU on tax revenue and compulsory employer contributions?", "Com se situa Espanya respecte a la UE en pressió fiscal i cotitzacions obligatòries de les empreses?", "Como se sitúa España fronte á UE en presión fiscal e cotizacións obrigatorias das empresas?", "Nolakoak dira Espainiako presio fiskala eta enpresen nahitaezko kotizazioak EBkoekin alderatuta?"],
  "cruce-jovenes-con-sus-padres-y-sobrecarga-vivienda": ["Do living with parents and excessive housing costs go hand in hand?", "Van de bracet la convivència amb els pares i la sobrecàrrega de les despeses d’habitatge?", "Van da man a convivencia cos pais e a sobrecarga do gasto en vivenda?", "Batera doaz gurasoekin bizitzea eta etxebizitza gastuen gehiegizko zama?"],
  exterior: ['Is renewable energy rising while dependence on energy from abroad falls?', 'Augmenten les renovables i baixa la dependència de l\'exterior?', 'Aumentan as renovables e baixa a dependencia do exterior?', 'Energia berriztagarriak gora eta kanpoarekiko mendekotasuna behera?'],
  generaciones: ['How far apart are children and older people in their risk of poverty or social exclusion?', 'Quina distància separa menors i grans en risc de pobresa o exclusió?', 'Que distancia separa menores e maiores en risco de pobreza ou exclusión?', 'Zer alde dago adingabeen eta adinekoen artean pobrezia- edo bazterketa-arriskuan?'],
  infancia: ['Is the risk of poverty or social exclusion also falling among children?', 'Es redueix el risc de pobresa o exclusió també en la infància?', 'Redúcese o risco de pobreza ou exclusión tamén na infancia?', 'Haurren artean ere murrizten ari al da pobrezia- edo bazterketa-arriskua?'],
  iva: ['What part of tax revenue comes from VAT?', 'Quina part de la pressió fiscal equival a l\'IVA?', 'Que parte da presión fiscal equivale ao IVE?', 'Presio fiskalaren zer zati dagokio BEZari?'],
  'saldo-publico': ['What is the gap between public revenue and spending as a share of GDP?', 'Quina diferència hi ha entre ingressos i despeses públiques sobre el PIB?', 'Que diferenza hai entre ingresos e gastos públicos sobre o PIB?', 'Zer alde dago diru-sarrera publikoen eta gastu publikoen artean, BPGarekiko?'],
  acceso: ['Do difficulties in seeing a doctor and waiting-list problems move together?', 'Coincideixen les dificultats d\'accés al metge i les de llista d\'espera?', 'Coinciden as dificultades de acceso ao médico e as de lista de espera?', 'Bat al datoz medikuarengana joateko zailtasunak eta itxaron-zerrendakoak?'],
  cotizaciones: ['What part of tax revenue comes from social security contributions?', 'Quina part de la pressió fiscal correspon a cotitzacions?', 'Que parte da presión fiscal corresponde a cotizacións?', 'Presio fiskalaren zer zati dagokio kotizazioei?'],
  intereses: ['What part of public revenue would interest payments take up?', 'Quina part dels ingressos públics equivaldria al pagament d\'interessos?', 'Que parte dos ingresos públicos equivalería ao pagamento de xuros?', 'Diru-sarrera publikoen zer zati izango litzateke interesen ordainketa?'],
  mayores: ['Does the risk of poverty or social exclusion change in the same way from age 65?', 'Canvia igual el risc de pobresa o exclusió a partir dels 65 anys?', 'Cambia igual o risco de pobreza ou exclusión a partir dos 65 anos?', 'Berdin aldatzen al da pobrezia- edo bazterketa-arriskua 65 urtetik aurrera?'],
  'precio-frente-a-ingresos': ['Is housing getting further out of reach of incomes?', 'S\'allunya l\'habitatge dels ingressos?', 'Afástase a vivenda dos ingresos?', 'Etxebizitza diru-sarreretatik urruntzen ari al da?'],
  'renta-sociedades': ['What is the gap between personal income tax and corporate tax as a share of GDP?', 'Quina distància hi ha entre els impostos sobre la renda personal i els de societats sobre el PIB?', 'Que distancia hai entre os impostos sobre a renda persoal e os de sociedades sobre o PIB?', 'Zer alde dago pertsonen errentaren gaineko zergen eta sozietateen gaineko zergen artean, BPGarekiko?'],
  'saldo-primario': ['How does the public balance change if interest is left out?', 'Com canvia el saldo públic si s\'exclouen els interessos?', 'Como cambia o saldo público se se exclúen os xuros?', 'Nola aldatzen da saldo publikoa interesak kanpoan utzita?'],
  migracion: ['Does migration make up for the natural balance of the population?', 'Compensa la migració el saldo natural de la població?', 'Compensa a migración o saldo natural da poboación?', 'Migrazioak konpentsatzen al du biztanleriaren saldo naturala?'],
  alimentacion: ['Do difficulties in eating protein and in making ends meet change in parallel?', 'Canvien en paral·lel les dificultats per menjar proteïnes i per arribar a final de mes?', 'Cambian en paralelo as dificultades para comer proteínas e para chegar a fin de mes?', 'Batera aldatzen al dira proteinak jateko eta hilabete amaierara iristeko zailtasunak?'],
  'alquiler-nacionalidad': ['How is the renting gap by nationality changing?', 'Com canvia la bretxa del lloguer per nacionalitat?', 'Como cambia a fenda do aluguer por nacionalidade?', 'Nola aldatzen da alokairuko arrakala nazionalitatearen arabera?'],
  calefaccion: ['Is it harder to keep the home warm even as housing cost overburden falls?', 'Costa més mantenir la casa calenta encara que baixi la sobrecàrrega d\'habitatge?', 'Custa máis manter a casa quente aínda que baixe a sobrecarga de vivenda?', 'Garestiagoa al da etxea epel mantentzea, etxebizitzako gainkarga jaitsi arren?'],
  consumo: ['How is the gap between private and public consumption as a share of GDP changing?', 'Com varia la distància entre consum privat i públic sobre el PIB?', 'Como varía a distancia entre consumo privado e público sobre o PIB?', 'Nola aldatzen da kontsumo pribatuaren eta publikoaren arteko aldea, BPGarekiko?'],
  imprevistos: ['Does the ability to face unexpected expenses improve as the risk of exclusion falls?', 'Millora la capacitat d\'afrontar imprevistos quan baixa el risc d\'exclusió?', 'Mellora a capacidade de afrontar imprevistos cando baixa o risco de exclusión?', 'Hobetzen al da ustekabeko gastuei aurre egiteko gaitasuna bazterketa-arriskua jaisten denean?'],
  nacimientos: ['Are more people being born than are dying?', 'Neixen més persones de les que moren?', 'Nacen máis persoas das que morren?', 'Hiltzen direnak baino jende gehiago jaiotzen al da?'],
  'saldo-comercial': ['By how much do exports exceed imports relative to GDP?', 'Quant superen les exportacions les importacions respecte al PIB?', 'Canto superan as exportacións as importacións respecto do PIB?', 'Zenbat gainditzen dituzte esportazioek inportazioak, BPGarekiko?'],
  titulaciones: ['Is higher education rising while early school leaving falls?', 'Puja la formació superior alhora que baixa l\'abandonament escolar?', 'Sobe a formación superior á vez que baixa o abandono escolar?', 'Goi-mailako prestakuntza igotzen al da eskola-uztea jaisten den bitartean?'],
  vacaciones: ['Are holidays and the margin for unexpected expenses recovering together?', 'Es recuperen alhora les vacances i el marge per a imprevistos?', 'Recupéranse á vez as vacacións e a marxe para imprevistos?', 'Batera berreskuratzen al dira oporrak eta ustekabekoetarako tartea?'],
  'alquiler-mercado': ['What part of the population lives at a reduced rent or in housing provided free?', 'Quina part de la població viu de lloguer reduït o en un habitatge cedit?', 'Que parte da poboación vive de aluguer reducido ou nunha vivenda cedida?', 'Biztanleriaren zer zati bizi da alokairu murriztuan edo lagatako etxebizitza batean?'],
  'alquiler-y-esfuerzo': ['Is renting growing at the same time as housing cost overburden?', 'Creix el lloguer alhora que la sobrecàrrega d\'habitatge?', 'Medra o aluguer á vez que a sobrecarga de vivenda?', 'Alokairua hazten al da etxebizitzako gainkargarekin batera?'],
  'consumo-energia': ['Are total energy consumption and consumption per person heading the same way?', 'El consum d\'energia total i per persona segueixen el mateix rumb?', 'O consumo de enerxía total e por persoa seguen o mesmo rumbo?', 'Energia-kontsumo osoak eta pertsonakoak norabide bera al daramate?'],
  emancipacion: ['Are the age of leaving home and living with parents rising together?', 'Pugen alhora l\'edat d\'emancipació i la convivència amb els pares?', 'Soben á vez a idade de emancipación e a convivencia cos pais?', 'Batera igotzen al dira emantzipazio-adina eta gurasoekin bizitzea?'],
  'empleo-temporal': ['Is the employment rate rising while temporary work falls?', 'Augmenta la taxa d\'ocupació mentre baixa la temporalitat?', 'Aumenta a taxa de emprego mentres baixa a temporalidade?', 'Enplegu-tasa igotzen al da behin-behinekotasuna jaisten den bitartean?'],
  'empleo-y-pobreza': ['Is employment rising and the risk of exclusion falling?', 'Puja l\'ocupació i es redueix el risc d\'exclusió?', 'Sobe o emprego e redúcese o risco de exclusión?', 'Enplegua igotzen eta bazterketa-arriskua murrizten al da?'],
  'inversion-consumo': ['How is the gap between household consumption and investment as a share of GDP changing?', 'Com varia la distància entre consum de les llars i inversió sobre el PIB?', 'Como varía a distancia entre consumo dos fogares e investimento sobre o PIB?', 'Nola aldatzen da etxeen kontsumoaren eta inbertsioaren arteko aldea, BPGarekiko?'],
  jovenes: ['Do employment and young people\'s disconnection from education and work change together?', 'L\'ocupació i la desconnexió dels joves de l\'estudi i la feina canvien alhora?', 'O emprego e a desconexión dos mozos do estudo e o traballo cambian á vez?', 'Enplegua eta gazteen ikasketetatik eta lanetik deskonexioa batera aldatzen al dira?'],
  'larga-duracion': ['Is employment improving and long-term unemployment falling?', 'Millora l\'ocupació i retrocedeix l\'atur de llarga durada?', 'Mellora o emprego e retrocede o paro de longa duración?', 'Enplegua hobetzen eta iraupen luzeko langabezia atzeratzen al da?'],
  productividad: ['Are productivity per hour and GDP per head advancing equally against the EU?', 'Avancen igual la productivitat per hora i el PIB per habitant respecte a la UE?', 'Avanzan igual a produtividade por hora e o PIB por habitante fronte á UE?', 'Berdin aurreratzen al dira orduko produktibitatea eta biztanleko BPGa EBrekiko?'],
  abandono: ['Are early school leaving and the share of young people neither in education nor in work falling?', 'Disminueixen l\'abandonament escolar i el percentatge de joves que ni estudien ni treballen?', 'Diminúen o abandono escolar e a porcentaxe de mozos que nin estudan nin traballan?', 'Murrizten al dira eskola-uztea eta ez ikasten ez lanean ari ez diren gazteen ehunekoa?'],
  desigualdad: ['Do the two measures of inequality agree on the direction of change?', 'Coincideixen les dues mesures de desigualtat en la direcció del canvi?', 'Coinciden as dúas medidas de desigualdade na dirección do cambio?', 'Bat al datoz desberdintasunaren bi neurriak aldaketaren norabidean?'],
  'deuda-y-vivienda': ['Do household debt and housing cost overburden move together?', 'El deute de les llars i la sobrecàrrega d\'habitatge es mouen junts?', 'A débeda dos fogares e a sobrecarga de vivenda móvense xuntas?', 'Etxeen zorra eta etxebizitzako gainkarga batera mugitzen al dira?'],
  innovacion: ['Do R&D investment and patent applications move in parallel?', 'Es mouen en paral·lel la inversió en R+D i les sol·licituds de patents?', 'Móvense en paralelo o investimento en I+D e as solicitudes de patentes?', 'Batera mugitzen al dira I+Gko inbertsioa eta patente-eskaerak?'],
  inversion: ['Is public investment moving in line with total investment?', 'Es mou la inversió pública en línia amb la inversió total?', 'Móvese o investimento público en liña co investimento total?', 'Inbertsio publikoa inbertsio osoarekin bat mugitzen al da?'],
  'pobreza-y-renta': ['Are the risk of exclusion and inequality moving in the same direction?', 'El risc d\'exclusió i la desigualtat evolucionen en la mateixa direcció?', 'O risco de exclusión e a desigualdade evolucionan na mesma dirección?', 'Bazterketa-arriskua eta desberdintasuna norabide berean doaz?'],
  residuos: ['Is less waste being produced per inhabitant while recycling increases?', 'Es generen menys residus per habitant alhora que augmenta el reciclatge?', 'Xéranse menos residuos por habitante á vez que aumenta a reciclaxe?', 'Biztanleko hondakin gutxiago sortzen al da birziklapena handitzen den bitartean?'],
  hospitales: ['How are hospital beds and health spending relative to GDP changing?', 'Com canvien els llits d\'hospital i la despesa sanitària respecte al PIB?', 'Como cambian as camas de hospital e o gasto sanitario respecto do PIB?', 'Nola aldatzen dira ospitale-oheak eta osasun-gastua BPGarekiko?'],
  prioridades: ['How is the gap between defence and education spending as a share of GDP changing?', 'Com canvia la distància entre la despesa en defensa i l\'educativa sobre el PIB?', 'Como cambia a distancia entre o gasto en defensa e o educativo sobre o PIB?', 'Nola aldatzen da defentsako eta hezkuntzako gastuen arteko aldea, BPGarekiko?'],
  'proteccion-social': ['How much weight does social protection carry in public spending?', 'Quin pes té la protecció social en la despesa pública?', 'Que peso ten a protección social no gasto público?', 'Zer pisu du gizarte-babesak gastu publikoan?'],
  transporte: ['What part of public spending on transport is investment?', 'Quina part de la despesa pública en transport és inversió?', 'Que parte do gasto público en transporte é investimento?', 'Garraioko gastu publikoaren zer zati da inbertsioa?'],
  'vida-saludable': ['How many years of life expectancy are lived with health limitations?', 'Quants anys de l\'esperança de vida es viuen amb limitacions?', 'Cantos anos da esperanza de vida se viven con limitacións?', 'Bizi-itxaropenaren zenbat urte bizi dira mugekin?'],
  salarios: ['Does the pay gap narrow when the employment rate rises?', 'S\'estreny la bretxa salarial quan augmenta la taxa d\'ocupació?', 'Estréitase a fenda salarial cando aumenta a taxa de emprego?', 'Soldata-arrakala estutzen al da enplegu-tasa igotzen denean?'],
  'sanidad-educacion': ['How much weight do health and education add up to relative to GDP?', 'Quin pes sumen sanitat i educació respecte al PIB?', 'Que peso suman sanidade e educación respecto do PIB?', 'Zer pisu dute osasunak eta hezkuntzak batera, BPGarekiko?'],
  alumnado: ['At which stage are there more pupils per teacher?', 'En quina etapa hi ha més alumnes per professor?', 'En que etapa hai máis alumnos por profesor?', 'Zer etapatan daude ikasle gehiago irakasle bakoitzeko?'],
  longevidad: ['Is life expectancy improving at birth and also at 65?', 'Millora l\'esperança de vida en néixer i també als 65 anys?', 'Mellora a esperanza de vida ao nacer e tamén aos 65 anos?', 'Hobetzen al da bizi-itxaropena jaiotzean eta baita 65 urterekin ere?'],
  'gasto-estudiante': ['How far does spending per university student differ from the education average?', 'Quant s\'allunya la despesa per universitari de la mitjana educativa?', 'Canto se separa o gasto por universitario da media educativa?', 'Zenbat urruntzen da unibertsitateko ikasleko gastua hezkuntzako batez bestekotik?'],
  mortalidad: ['Are avoidable and treatable mortality falling together?', 'Baixen alhora la mortalitat evitable i la tractable?', 'Descenden á vez a mortalidade evitable e a tratable?', 'Batera jaisten al dira heriotza-tasa saihesgarria eta tratagarria?'],
};

/** Los temas, por su nombre en castellano. */
export const TEMAS: Record<string, Cuatro> = {
  "Acceso a la salud": ["Access to healthcare", "Accés a la sanitat", "Acceso á sanidade", "Osasun arretarako sarbidea"],
  "Gasto por funciones": ["Spending by function", "Despesa per funcions", "Gasto por funcións", "Gastuaren sailkapen funtzionala"],
  'Condiciones de vida': ['Living conditions', 'Condicions de vida', 'Condicións de vida', 'Bizi-baldintzak'],
  'Cuentas públicas': ['Public finances', 'Comptes públics', 'Contas públicas', 'Kontu publikoak'],
  'Economía': ['Economy', 'Economia', 'Economía', 'Ekonomia'],
  'Educación': ['Education', 'Educació', 'Educación', 'Hezkuntza'],
  'Empleo': ['Employment', 'Ocupació', 'Emprego', 'Enplegua'],
  'Energía': ['Energy', 'Energia', 'Enerxía', 'Energia'],
  'Fiscalidad': ['Taxation', 'Fiscalitat', 'Fiscalidade', 'Zergak'],
  'Población': ['Population', 'Població', 'Poboación', 'Biztanleria'],
  'Salud': ['Health', 'Salut', 'Saúde', 'Osasuna'],
  'Vivienda': ['Housing', 'Habitatge', 'Vivenda', 'Etxebizitza'],
};

/** Qué ha pasado en cada informe (lecturas.py). */
export const TIPOS: Record<string, Cuatro> = {
  "Contraste persistente frente a la UE": ["Persistent contrast with the EU", "Contrast persistent amb la UE", "Contraste persistente coa UE", "EBrekiko alde iraunkorra"],
  "Tendencias opuestas a tres y cinco años": ["Opposite trends over three and five years", "Tendències oposades a tres i cinc anys", "Tendencias opostas a tres e cinco anos", "Aurkako joerak hiru eta bost urteko epeetan"],
  "Informe de archivo": ["Archived report", "Informe arxivat", "Informe arquivado", "Artxibatutako txostena"],
  'Comparación europea': ['European comparison', 'Comparació europea', 'Comparación europea', 'Europako konparazioa'],
  'Evoluciones opuestas': ['Opposite trends', 'Evolucions oposades', 'Evolucións opostas', 'Bilakaera kontrajarriak'],
  'Cambio de dirección al acortar el periodo': ['Change of direction over a shorter period', 'Canvi de direcció en escurçar el període', 'Cambio de dirección ao acurtar o período', 'Norabide-aldaketa aldia laburtzean'],
  'Con advertencias': ['With caveats', 'Amb advertiments', 'Con advertencias', 'Oharrekin'],
};

/** Cómo se calcula (agente_cruces.py FORMULAS), por su texto en castellano. */
export const FORMULAS: Record<string, Cuatro> = {
  "Cambio de cada serie por separado, valor final menos inicial. Cada una conserva su propia base. Por cada 100 euros recaudados se calcula 100 × segunda serie / primera serie. Aproximación con datos redondeados.": ["For each series subtract the initial value from the final value. Each keeps its own base. Per 100 euros collected, calculate 100 × second series / first series using rounded figures.", "Per a cada sèrie es resta el valor inicial del final. Cadascuna conserva la seva base. Per cada 100 euros recaptats es calcula 100 × segona sèrie / primera sèrie amb dades arrodonides.", "En cada serie réstase o valor inicial do final. Cada unha conserva a súa base. Por cada 100 euros recadados calcúlase 100 × segunda serie / primeira serie con datos arredondados.", "Serie bakoitzean, azken balioari hasierakoa kendu. Bakoitzak bere oinarria du. Bildutako 100 euroko, 100 × bigarren seriea / lehen seriea kalkulatzen da, datu biribilduekin."],
  'Cambio de cada serie por separado, valor final menos inicial. Cada una conserva su propia base.': [
    'Change in each series separately, final value minus initial value. Each keeps its own base.',
    'Canvi de cada sèrie per separat, valor final menys inicial. Cadascuna conserva la seva pròpia base.',
    'Cambio de cada serie por separado, valor final menos inicial. Cada unha conserva a súa propia base.',
    'Serie bakoitzaren aldaketa bereiz: azken balioa ken hasierakoa. Bakoitzak bere oinarria gordetzen du.'],
  'Primera serie menos segunda serie en cada año. Después se resta el resultado inicial al final.': [
    'First series minus second series in each year. The initial result is then subtracted from the final one.',
    'Primera sèrie menys segona sèrie cada any. Després es resta el resultat inicial al final.',
    'Primeira serie menos segunda serie en cada ano. Despois réstase o resultado inicial ao final.',
    'Lehen seriea ken bigarrena urte bakoitzean. Ondoren, azken emaitzari hasierakoa kentzen zaio.'],
  'Suma de ambas series en cada año. Después se resta el resultado inicial al final.': [
    'Sum of both series in each year. The initial result is then subtracted from the final one.',
    'Suma de totes dues sèries cada any. Després es resta el resultat inicial al final.',
    'Suma de ambas as series en cada ano. Despois réstase o resultado inicial ao final.',
    'Bi serieen batura urte bakoitzean. Ondoren, azken emaitzari hasierakoa kentzen zaio.'],
  'Primera serie dividida por la segunda y multiplicada por 100. Se compara el porcentaje final con el inicial.': [
    'First series divided by the second and multiplied by 100. The final percentage is compared with the initial one.',
    'Primera sèrie dividida per la segona i multiplicada per 100. Es compara el percentatge final amb l\'inicial.',
    'Primeira serie dividida pola segunda e multiplicada por 100. Compárase a porcentaxe final coa inicial.',
    'Lehen seriea bigarrenaz zatituta eta 100ez biderkatuta. Azken ehunekoa hasierakoarekin alderatzen da.'],
  '100 × (índice final / índice inicial − 1). Eurostat divide el índice de precios de vivienda por la renta disponible bruta ajustada de los hogares por habitante.': [
    '100 × (final index / initial index − 1). Eurostat divides the house price index by households\' adjusted gross disposable income per head.',
    '100 × (índex final / índex inicial − 1). Eurostat divideix l\'índex de preus d\'habitatge per la renda disponible bruta ajustada de les llars per habitant.',
    '100 × (índice final / índice inicial − 1). Eurostat divide o índice de prezos de vivenda pola renda dispoñible bruta axustada dos fogares por habitante.',
    '100 × (azken indizea / hasierako indizea − 1). Eurostatek etxebizitzen prezioen indizea etxeen biztanleko xedagarri gordin doituaz zatitzen du.'],
};

/** Qué conviene tener en cuenta (agente_cruces.py LIMITES), por su texto en castellano. */
export const LIMITES: Record<string, Cuatro> = {
  "El peso sobre el PIB puede cambiar tanto por la partida como por el propio PIB. La comparación no demuestra causalidad.": ["The share of GDP can change because the item or GDP itself changes. This comparison does not establish causation.", "El pes sobre el PIB pot variar tant per la partida com pel PIB mateix. La comparació no demostra causalitat.", "O peso sobre o PIB pode variar tanto pola partida como polo propio PIB. A comparación non demostra causalidade.", "BPGaren gaineko pisua alda daiteke partidagatik nahiz BPGagatik. Konparazioak ez du kausalitatea frogatzen."],
  "La recaudación se expresa sobre el PIB. No mide el tipo efectivo en una nómina. La comparación no demuestra causalidad.": ["Revenue is expressed as a share of GDP. It does not measure the effective rate on a payslip. This comparison does not establish causation.", "La recaptació es mesura en relació amb el PIB. No indica el tipus efectiu en una nòmina. La comparació no demostra causalitat.", "A recadación mídese sobre o PIB. Non indica o tipo efectivo nunha nómina. A comparación non demostra causalidade.", "Bilketa BPGaren ehuneko gisa adierazten da. Ez du nomina baten tasa efektiboa neurtzen. Konparazioak ez du kausalitatea frogatzen."],
  "Cada porcentaje conserva su propia base. Los datos no permiten identificar a las mismas personas en ambas series. La comparación no demuestra causalidad.": ["Each percentage has its own base. The two series cannot identify the same individuals. This comparison does not establish causation.", "Cada percentatge té la seva base. Les dades no permeten identificar les mateixes persones en totes dues sèries. La comparació no demostra causalitat.", "Cada porcentaxe ten a súa base. Os datos non permiten identificar as mesmas persoas nas dúas series. A comparación non demostra causalidade.", "Ehuneko bakoitzak bere oinarria du. Datuek ez dute uzten bi serieetan pertsona berak identifikatzen. Konparazioak ez du kausalitatea frogatzen."],
  "Quienes viven con sus padres figuran en el hogar familiar. Su gasto actual en vivienda no indica qué parte de sus ingresos necesitarían para vivir por su cuenta. La comparación no demuestra causalidad.": ["Those living with parents are part of the family household. Current housing costs do not show how much of their income they would need to live independently. This comparison does not establish causation.", "Qui viu amb els pares forma part de la llar familiar. La despesa actual en habitatge no indica quina part dels ingressos necessitaria per viure pel seu compte. La comparació no demostra causalitat.", "Quen vive cos pais forma parte do fogar familiar. O gasto actual en vivenda non indica que parte dos ingresos precisaría para vivir pola súa conta. A comparación non demostra causalidade.", "Gurasoekin bizi direnak familiaren etxeko kide dira. Etxebizitzaren egungo gastuak ez du adierazten diru-sarreren zer zati beharko luketen beren kabuz bizitzeko. Konparazioak ez du kausalitatea frogatzen."],
  'La comparación describe cambios y no permite inferir causas.': [
    'The comparison describes changes and does not allow causes to be inferred.',
    'La comparació descriu canvis i no permet inferir-ne causes.',
    'A comparación describe cambios e non permite inferir causas.',
    'Konparazioak aldaketak deskribatzen ditu, eta ez du kausak ondorioztatzeko aukerarik ematen.'],
  'Los menores de 18 años también forman parte del total. Se mide riesgo de pobreza o exclusión social (AROPE).': [
    'Under-18s are also part of the total. The measure is the risk of poverty or social exclusion (AROPE).',
    'Els menors de 18 anys també formen part del total. Es mesura el risc de pobresa o exclusió social (AROPE).',
    'Os menores de 18 anos tamén forman parte do total. Mídese o risco de pobreza ou exclusión social (AROPE).',
    '18 urtetik beherakoak ere guztizkoaren parte dira. Pobrezia- edo gizarte-bazterketa arriskua neurtzen da (AROPE).'],
  'El total incluye a las personas de 65 años y más. Se mide riesgo de pobreza o exclusión social (AROPE).': [
    'The total includes people aged 65 and over. The measure is the risk of poverty or social exclusion (AROPE).',
    'El total inclou les persones de 65 anys i més. Es mesura el risc de pobresa o exclusió social (AROPE).',
    'O total inclúe as persoas de 65 anos e máis. Mídese o risco de pobreza ou exclusión social (AROPE).',
    'Guztizkoak 65 urteko eta gehiagoko pertsonak barne hartzen ditu. Pobrezia- edo gizarte-bazterketa arriskua neurtzen da (AROPE).'],
  'Una subida indica deterioro de la accesibilidad relativa de compra. No mide la cuota hipotecaria ni permite ordenar países por precio.': [
    'A rise means that buying has become relatively less affordable. It does not measure mortgage payments, nor does it allow countries to be ranked by price.',
    'Una pujada indica que l\'accessibilitat relativa de compra empitjora. No mesura la quota hipotecària ni permet ordenar països per preu.',
    'Unha suba indica que a accesibilidade relativa de compra empeora. Non mide a cota hipotecaria nin permite ordenar países por prezo.',
    'Igoera batek esan nahi du erosteko irisgarritasun erlatiboa okertu dela. Ez du hipoteka-kuota neurtzen, eta ez du herrialdeak prezioaren arabera ordenatzeko balio.'],
  'Estimación al nacer basada en las condiciones del año, sin seguimiento individual.': [
    'Estimate at birth based on that year\'s conditions, without following individuals over time.',
    'Estimació en néixer basada en les condicions de l\'any, sense seguiment individual.',
    'Estimación ao nacer baseada nas condicións do ano, sen seguimento individual.',
    'Jaiotzean egindako estimazioa, urte horretako baldintzetan oinarritua, banakako jarraipenik gabe.'],
  'El saldo migratorio incluye ajustes estadísticos. Las tasas se publican redondeadas.': [
    'Net migration includes statistical adjustments. The rates are published rounded.',
    'El saldo migratori inclou ajustos estadístics. Les taxes es publiquen arrodonides.',
    'O saldo migratorio inclúe axustes estatísticos. As taxas publícanse arredondadas.',
    'Migrazio-saldoak doikuntza estatistikoak ditu. Tasak biribilduta argitaratzen dira.'],
  'Euros corrientes. El promedio también incluye a los universitarios.': [
    'Current euros. The average also includes university students.',
    'Euros corrents. La mitjana també inclou els universitaris.',
    'Euros correntes. A media tamén inclúe os universitarios.',
    'Uneko euroak. Batez bestekoak unibertsitateko ikasleak ere barne hartzen ditu.'],
  'Población de 18 años y más. La nacionalidad se define respecto a cada país.': [
    'Population aged 18 and over. Nationality is defined with respect to each country.',
    'Població de 18 anys i més. La nacionalitat es defineix respecte a cada país.',
    'Poboación de 18 anos e máis. A nacionalidade defínese respecto de cada país.',
    '18 urteko eta gehiagoko biztanleria. Nazionalitatea herrialde bakoitzarekiko definitzen da.'],
  'Aproximación con el saldo público y el gasto en intereses de dos tablas redondeadas.': [
    'Approximation using the public balance and interest spending from two rounded tables.',
    'Aproximació amb el saldo públic i la despesa en interessos de dues taules arrodonides.',
    'Aproximación co saldo público e o gasto en xuros de dúas táboas arredondadas.',
    'Hurbilketa, saldo publikoa eta interesetako gastua erabilita, biribildutako bi taulatatik.'],
  'La tasa de mortalidad depende de la estructura por edad. Las cifras se publican redondeadas.': [
    'The death rate depends on the age structure. The figures are published rounded.',
    'La taxa de mortalitat depèn de l\'estructura per edat. Les xifres es publiquen arrodonides.',
    'A taxa de mortalidade depende da estrutura por idade. As cifras publícanse arredondadas.',
    'Heriotza-tasa adin-egituraren araberakoa da. Zifrak biribilduta argitaratzen dira.'],
};

export const METODO: Record<string, Cuatro> = {
  'Eurostat. El agregado oficial de la UE-27 incluye España. Los cambios son descriptivos. Las señales comparan el sentido de los cambios y no prueban causalidad ni significación estadística.': [
    'Eurostat. The official EU-27 aggregate includes Spain. The changes are descriptive. The signals compare the direction of the changes and prove neither causality nor statistical significance.',
    'Eurostat. L\'agregat oficial de la UE-27 inclou Espanya. Els canvis són descriptius. Els senyals comparen el sentit dels canvis i no proven causalitat ni significació estadística.',
    'Eurostat. O agregado oficial da UE-27 inclúe España. Os cambios son descritivos. Os sinais comparan o sentido dos cambios e non proban causalidade nin significación estatística.',
    'Eurostat. EB-27ren agregatu ofizialak Espainia barne hartzen du. Aldaketak deskribatzaileak dira. Seinaleek aldaketen norabidea alderatzen dute, eta ez dute kausalitaterik ez esangura estatistikorik frogatzen.'],
};

/** Las marcas de las series (agente_cruces.py MARCAS) y los dos agregados. */
export const MARCAS: Record<string, Cuatro> = {
  ruptura: ['break in series', 'ruptura', 'ruptura', 'etena'],
  'definición distinta': ['different definition', 'definició diferent', 'definición distinta', 'definizio desberdina'],
  provisional: ['provisional', 'provisional', 'provisional', 'behin-behinekoa'],
  'estimación': ['estimate', 'estimació', 'estimación', 'estimazioa'],
  estimado: ['estimated', 'estimat', 'estimado', 'estimatua'],
};
export const AGREGADOS: Record<string, Cuatro> = {
  EU27_2020: ['EU-27', 'UE-27', 'UE-27', 'EB-27'],
  EA21: ['Euro area (21)', 'Zona euro (21)', 'Zona euro (21)', 'Eurogunea (21)'],
};
/** Los avisos de cada informe que son frases (no «país · año · marca»). */
export const AVISOS_FRASE: Record<string, Cuatro> = {
  "Edición histórica. El cruce ya no está en la selección actual.": ["Archived edition. This comparison is no longer in the current selection.", "Edició històrica. Aquesta comparació ja no forma part de la selecció actual.", "Edición histórica. Esta comparación xa non forma parte da selección actual.", "Artxibatutako edizioa. Konparazio hau jada ez dago uneko hautaketan."],
  'Alguna serie ya dispone de datos posteriores': ['One of the series already has later data', 'Alguna sèrie ja té dades posteriors', 'Algunha serie xa dispón de datos posteriores', 'Serieren batek datu berriagoak ditu jada'],
  'La forma de medir ha cambiado o hay diferencias de definición': ['The way of measuring has changed or there are differences in definition', 'La manera de mesurar ha canviat o hi ha diferències de definició', 'A forma de medir cambiou ou hai diferenzas de definición', 'Neurtzeko modua aldatu da edo definizio-desberdintasunak daude'],
  'Último año común disponible, #': ['Latest common year available, #', 'Darrer any comú disponible, #', 'Último ano común dispoñible, #', 'Eskuragarri dagoen azken urte komuna: #'],
};

/** Unidades propias de estos informes que no están en i18n/unidades.ts. */
export const UNIDADES_DETRAS: Record<string, Cuatro> = {
  'UE = 100': ['EU = 100', 'UE = 100', 'UE = 100', 'EB = 100'],
  'índice 2025 = 100': ['index 2025 = 100', 'índex 2025 = 100', 'índice 2025 = 100', 'indizea 2025 = 100'],
  'puntos de índice': ['index points', 'punts d\'índex', 'puntos de índice', 'indize-puntu'],
  pp: ['pp', 'pp', 'pp', 'pp'],
};
/** El nombre de la serie de Eurostat que no es un indicador de la web. */
export const SERIES_PROPIAS: Record<string, Cuatro> = {
  tipsho60: ['House prices relative to income per head', 'Preu de l\'habitatge respecte als ingressos per habitant', 'Prezo da vivenda fronte aos ingresos por habitante', 'Etxebizitzaren prezioa biztanleko diru-sarrerekiko'],
};
/** El eje calculado (Proporción, Suma, Diferencia). */
export const EJES: Record<string, Cuatro> = {
  'Proporción': ['Share', 'Proporció', 'Proporción', 'Proportzioa'],
  Suma: ['Sum', 'Suma', 'Suma', 'Batura'],
  Diferencia: ['Difference', 'Diferència', 'Diferenza', 'Aldea'],
};

export const tx4 = (d: Record<string, Cuatro>, l: Idioma, clave: string): string | null => d[clave]?.[K[l]] ?? null;

export type TextosDetras = {
  titulo: string; desc: string; portada: string; lead: string; destacado: string; verPaises: string; panel: string; panelNota: string;
  tema: string; todosTemas: string; quePaso: string; todosInformes: string; buscar: string; buscarPh: string; limpiar: string;
  informes: string; informe: string; sinResultados: string; deA: string; informeDel: string; primera: string; revisado: string;
  consultaAvisos: string; sinPeriodos: string; historias: string; enCastellano: string;
  informeDelFuente: string; recursos: string; recursosNota: string; enEspanol: string; excel: string; csv: string; png: string; svg: string; pdf: string;
  cita: string; insertar: string; linkedin: string; copiar: string; copiado: string; seleccionado: string;
  profesionales: string; avisosDatos: string; significa: string; corto: string; tenerCuenta: string; comoLeer: string; leer1: string; leer2: string; leer3: string;
  antes: string; otroIntervalo: string; periodoComp: string; ambito: string; cambio: string; ppNota: string; porPais: string; porPaisNota: string;
  sinExtremos: string; avisosSeries: string; comoCalculado: string; metodoMas: string; fichaInd: string; edicionesEs: string;
  chatTexto: string; chatPregunta: string; mas: string; tituloInforme: string; citaTexto: string; fuenteLinkedin: string;
};

export const DETRAS_UI: Record<Idioma, TextosDetras> = {
  en: {
    titulo: 'Behind the data · Spain compared with Europe', desc: 'What changes when Spain\'s data are compared with the European Union\'s. Housing, jobs, health and more, with the calculations and the Eurostat sources.',
    portada: 'Home', lead: 'Reports that explain what is changing in Spain, what is happening in Europe and what gets lost when you look at a single figure.',
    destacado: 'Featured report', verPaises: 'See the countries and the calculations →', panel: 'All reports',
    panelNota: 'The figures are reviewed every night. If they change, we keep the previous edition. Each report distinguishes the date it was produced from the period studied.',
    tema: 'Topic', todosTemas: 'All topics', quePaso: 'What happened', todosInformes: 'All reports', buscar: 'Search', buscarPh: 'Housing, wages…', limpiar: 'Clear',
    informes: 'reports', informe: 'report', sinResultados: 'No reports match those filters. Try another topic or clear the search.',
    deA: 'From {a} to', informeDel: 'Report of {f}', primera: 'First edition', revisado: 'Revised', consultaAvisos: 'Check the caveats before comparing.',
    sinPeriodos: 'No comparable periods.', historias: 'See also the stories of Spanish cities (in Spanish) →', enCastellano: 'in Spanish',
    informeDelFuente: 'Report of {f} · Eurostat · Automatic calculation', recursos: 'Cite, download or share this report',
    recursosNota: 'The chart and the citation summarise {p}. Excel and CSV include all available periods and countries. Changes in percentage points are shown as pp.',
    enEspanol: 'The files and the chart are in Spanish.', excel: 'Excel', csv: 'CSV', png: 'PNG chart', svg: 'SVG chart', pdf: 'Save as PDF',
    cita: 'Citation', insertar: 'Code to embed the chart', linkedin: 'Text for LinkedIn', copiar: 'Copy', copiado: 'Copied to the clipboard.', seleccionado: 'Text selected. Use your browser\'s Copy option.',
    profesionales: 'Guides for professionals', avisosDatos: 'Data alerts', significa: 'What it means', corto: 'And if we look at a shorter period?', tenerCuenta: 'Worth bearing in mind.',
    comoLeer: 'How to read the figures', leer1: 'A rise from 20% to 23% is three percentage points (pp). If we are talking about people, that is like going from 20 to 23 out of every 100.',
    leer2: 'GDP is the value of what a country produces. An item can gain weight relative to GDP either because the item grows or because GDP shrinks.',
    leer3: 'The EU-27 figure brings together the 27 countries, including Spain. The data do not allow us to say that one change caused the other.',
    antes: 'Before comparing', otroIntervalo: 'The explanation above uses the full period. Choose another range to compare the figures and charts.', periodoComp: 'Comparison period',
    ambito: 'Area', cambio: 'Change', ppNota: 'pp means percentage points. Figures are rounded for display.', porPais: '{e} · change by country ({c})',
    porPaisNota: 'From largest to smallest change. The centre marks zero. An asterisk refers to the source\'s caveats.', sinExtremos: 'Both end points are not comparable in {p}.',
    avisosSeries: '* Caveats on the series used', comoCalculado: 'How it was calculated', metodoMas: 'The periods end in the latest common year with data. A change of sign may depend on the starting year.',
    fichaInd: 'Indicator page', edicionesEs: 'Earlier editions of this report (in Spanish)',
    chatTexto: 'Explore other comparisons', chatPregunta: '{q} Which other indicators help to interpret it? Cite the sources and point out what cannot be concluded.',
    mas: 'More on {t}', tituloInforme: '{q} Spain and the EU, {p}', citaTexto: '¿Cómo va España? «{t}». Calculations with Eurostat data ({s}). Edition of {f}.', fuenteLinkedin: 'Source · Eurostat. Calculation by ¿Cómo va España?',
  },
  ca: {
    titulo: 'Darrere la dada · Espanya davant d\'Europa', desc: 'Què canvia en comparar les dades d\'Espanya amb les de la Unió Europea. Habitatge, ocupació, salut i més, amb els càlculs i les fonts d\'Eurostat.',
    portada: 'Portada', lead: 'Informes que expliquen què canvia a Espanya, què passa a Europa i què es perd de vista quan es mira una sola xifra.',
    destacado: 'Informe destacat', verPaises: 'Veure els països i els càlculs →', panel: 'Tauler d\'informes',
    panelNota: 'Les xifres es revisen cada nit. Si canvien, en conservem l\'edició anterior. Cada informe distingeix la data d\'elaboració del període estudiat.',
    tema: 'Tema', todosTemas: 'Tots els temes', quePaso: 'Què ha passat', todosInformes: 'Tots els informes', buscar: 'Cercar', buscarPh: 'Habitatge, salaris…', limpiar: 'Netejar',
    informes: 'informes', informe: 'informe', sinResultados: 'No hi ha informes amb aquests filtres. Prova un altre tema o neteja la cerca.',
    deA: 'Del {a} al', informeDel: 'Informe del {f}', primera: 'Primera edició', revisado: 'Revisat', consultaAvisos: 'Consulta els avisos abans de comparar.',
    sinPeriodos: 'Sense períodes comparables.', historias: 'Vegeu també les històries de les ciutats espanyoles (en castellà) →', enCastellano: 'en castellà',
    informeDelFuente: 'Informe del {f} · Eurostat · Càlcul automàtic', recursos: 'Citar, descarregar o compartir aquest informe',
    recursosNota: 'El gràfic i la cita resumeixen {p}. L\'Excel i el CSV inclouen tots els períodes i països disponibles. Els canvis en punts percentuals s\'indiquen amb pp.',
    enEspanol: 'Els fitxers i el gràfic són en castellà.', excel: 'Excel', csv: 'CSV', png: 'Gràfic PNG', svg: 'Gràfic SVG', pdf: 'Desar en PDF',
    cita: 'Cita', insertar: 'Codi per inserir el gràfic', linkedin: 'Text per a LinkedIn', copiar: 'Copiar', copiado: 'Copiat al porta-retalls.', seleccionado: 'Text seleccionat. Fes servir l\'opció Copiar del navegador.',
    profesionales: 'Guies per a professionals', avisosDatos: 'Avisos de dades', significa: 'Què vol dir', corto: 'I si mirem un període més curt?', tenerCuenta: 'Què convé tenir en compte.',
    comoLeer: 'Com llegir les xifres', leer1: 'Un augment del 20 % al 23 % són tres punts percentuals (pp). Si parlem de persones, equival a passar de 20 a 23 de cada 100.',
    leer2: 'El PIB és el valor del que es produeix en un país. Una partida pot guanyar pes sobre el PIB tant si augmenta la partida com si es redueix el PIB.',
    leer3: 'La dada de la UE-27 aplega els 27 països, inclosa Espanya. Les dades no permeten afirmar que un canvi hagi provocat l\'altre.',
    antes: 'Abans de comparar', otroIntervalo: 'L\'explicació anterior fa servir el període complet. Tria un altre interval per comparar les xifres i els gràfics.', periodoComp: 'Període de comparació',
    ambito: 'Àmbit', cambio: 'Canvi', ppNota: 'pp vol dir punts percentuals. Les xifres s\'arrodoneixen en mostrar-les.', porPais: '{e} · variació per país ({c})',
    porPaisNota: 'De més a menys variació. El centre marca el zero. Un asterisc remet als avisos de la font.', sinExtremos: 'Sense tots dos extrems comparables a {p}.',
    avisosSeries: '* Avisos de les sèries utilitzades', comoCalculado: 'Com s\'ha calculat', metodoMas: 'Els períodes acaben en el darrer any comú amb dades. Un canvi de signe pot dependre de l\'any de partida.',
    fichaInd: 'Fitxa de l\'indicador', edicionesEs: 'Edicions anteriors d\'aquest informe (en castellà)',
    chatTexto: 'Explorar altres comparacions', chatPregunta: '{q} Quins altres indicadors ajuden a interpretar-ho? Cita les fonts i assenyala què no es pot concloure.',
    mas: 'Més sobre {t}', tituloInforme: '{q} Espanya i la UE, {p}', citaTexto: '¿Cómo va España? «{t}». Càlculs amb dades d\'Eurostat ({s}). Edició del {f}.', fuenteLinkedin: 'Font · Eurostat. Càlcul de ¿Cómo va España?',
  },
  gl: {
    titulo: 'Detrás do dato · España fronte a Europa', desc: 'Que cambia ao comparar os datos de España cos da Unión Europea. Vivenda, emprego, saúde e máis, coas contas e as fontes de Eurostat.',
    portada: 'Portada', lead: 'Informes que explican que cambia en España, que ocorre en Europa e que se perde de vista ao mirar unha soa cifra.',
    destacado: 'Informe destacado', verPaises: 'Ver os países e as contas →', panel: 'Panel de informes',
    panelNota: 'As cifras revísanse cada noite. Se cambian, conservamos a edición anterior. Cada informe distingue a data de elaboración do período estudado.',
    tema: 'Tema', todosTemas: 'Todos os temas', quePaso: 'Que pasou', todosInformes: 'Todos os informes', buscar: 'Buscar', buscarPh: 'Vivenda, salarios…', limpiar: 'Limpar',
    informes: 'informes', informe: 'informe', sinResultados: 'Non hai informes con eses filtros. Proba outro tema ou limpa a busca.',
    deA: 'De {a} a', informeDel: 'Informe do {f}', primera: 'Primeira edición', revisado: 'Revisado', consultaAvisos: 'Consulta os avisos antes de comparar.',
    sinPeriodos: 'Sen períodos comparables.', historias: 'Ver tamén as historias das cidades españolas (en castelán) →', enCastellano: 'en castelán',
    informeDelFuente: 'Informe do {f} · Eurostat · Cálculo automático', recursos: 'Citar, descargar ou compartir este informe',
    recursosNota: 'O gráfico e a cita resumen {p}. O Excel e o CSV inclúen todos os períodos e países dispoñibles. Os cambios en puntos porcentuais indícanse con pp.',
    enEspanol: 'Os ficheiros e o gráfico están en castelán.', excel: 'Excel', csv: 'CSV', png: 'Gráfico PNG', svg: 'Gráfico SVG', pdf: 'Gardar en PDF',
    cita: 'Cita', insertar: 'Código para inserir o gráfico', linkedin: 'Texto para LinkedIn', copiar: 'Copiar', copiado: 'Copiado no portapapeis.', seleccionado: 'Texto seleccionado. Usa a opción Copiar do navegador.',
    profesionales: 'Guías para profesionais', avisosDatos: 'Avisos de datos', significa: 'Que significa', corto: 'E se miramos un período máis curto?', tenerCuenta: 'Que convén ter en conta.',
    comoLeer: 'Como ler as cifras', leer1: 'Un aumento do 20 % ao 23 % son tres puntos porcentuais (pp). Se falamos de persoas, equivale a pasar de 20 a 23 de cada 100.',
    leer2: 'O PIB é o valor do que se produce nun país. Unha partida pode gañar peso sobre o PIB tanto se aumenta a partida como se se reduce o PIB.',
    leer3: 'O dato da UE-27 reúne os 27 países, incluída España. Os datos non permiten afirmar que un cambio provocase o outro.',
    antes: 'Antes de comparar', otroIntervalo: 'A explicación anterior usa o período completo. Escolle outro intervalo para comparar as cifras e os gráficos.', periodoComp: 'Período de comparación',
    ambito: 'Ámbito', cambio: 'Cambio', ppNota: 'pp significa puntos porcentuais. As cifras arredóndanse ao mostralas.', porPais: '{e} · variación por país ({c})',
    porPaisNota: 'De maior a menor variación. O centro marca o cero. Un asterisco remite aos avisos da fonte.', sinExtremos: 'Sen ambos os extremos comparables en {p}.',
    avisosSeries: '* Avisos das series utilizadas', comoCalculado: 'Como se calculou', metodoMas: 'Os períodos rematan no último ano común con datos. Un cambio de signo pode depender do ano de partida.',
    fichaInd: 'Ficha do indicador', edicionesEs: 'Edicións anteriores deste informe (en castelán)',
    chatTexto: 'Explorar outras comparacións', chatPregunta: '{q} Que outros indicadores axudan a interpretalo? Cita as fontes e sinala o que non se pode concluír.',
    mas: 'Máis sobre {t}', tituloInforme: '{q} España e a UE, {p}', citaTexto: '¿Cómo va España? «{t}». Cálculos con datos de Eurostat ({s}). Edición do {f}.', fuenteLinkedin: 'Fonte · Eurostat. Cálculo de ¿Cómo va España?',
  },
  eu: {
    titulo: 'Datuaren atzean · Espainia Europaren aurrean', desc: 'Zer aldatzen den Espainiako datuak Europar Batasunekoekin alderatzean. Etxebizitza, enplegua, osasuna eta gehiago, kalkuluekin eta Eurostaten iturriekin.',
    portada: 'Hasiera', lead: 'Espainian zer aldatzen den, Europan zer gertatzen den eta zifra bakar bati begiratzean zer galtzen den azaltzen duten txostenak.',
    destacado: 'Txosten nabarmendua', verPaises: 'Ikusi herrialdeak eta kalkuluak →', panel: 'Txosten guztiak',
    panelNota: 'Zifrak gauero berrikusten dira. Aldatzen badira, aurreko edizioa gordetzen dugu. Txosten bakoitzak bereizi egiten ditu egin zen eguna eta aztertutako aldia.',
    tema: 'Gaia', todosTemas: 'Gai guztiak', quePaso: 'Zer gertatu da', todosInformes: 'Txosten guztiak', buscar: 'Bilatu', buscarPh: 'Etxebizitza, soldatak…', limpiar: 'Garbitu',
    informes: 'txosten', informe: 'txosten', sinResultados: 'Ez dago iragazki horiekin bat datorren txostenik. Saiatu beste gai batekin edo garbitu bilaketa.',
    deA: '{a} –', informeDel: 'Txostenaren data: {f}', primera: 'Lehen edizioa', revisado: 'Berrikusia', consultaAvisos: 'Begiratu oharrak alderatu aurretik.',
    sinPeriodos: 'Ez dago aldi alderagarririk.', historias: 'Ikusi Espainiako hirien istorioak ere (gaztelaniaz) →', enCastellano: 'gaztelaniaz',
    informeDelFuente: 'Txostenaren data: {f} · Eurostat · Kalkulu automatikoa', recursos: 'Aipatu, deskargatu edo partekatu txosten hau',
    recursosNota: 'Grafikoak eta aipuak {p} laburtzen dute. Excelek eta CSVak eskuragarri dauden aldi eta herrialde guztiak dituzte. Puntu portzentualetako aldaketak pp gisa adierazten dira.',
    enEspanol: 'Fitxategiak eta grafikoa gaztelaniaz daude.', excel: 'Excel', csv: 'CSV', png: 'PNG grafikoa', svg: 'SVG grafikoa', pdf: 'Gorde PDF gisa',
    cita: 'Aipua', insertar: 'Grafikoa txertatzeko kodea', linkedin: 'LinkedInerako testua', copiar: 'Kopiatu', copiado: 'Arbelean kopiatuta.', seleccionado: 'Testua hautatuta. Erabili nabigatzailearen Kopiatu aukera.',
    profesionales: 'Profesionalentzako gidak', avisosDatos: 'Datu-abisuak', significa: 'Zer esan nahi du', corto: 'Eta aldi laburrago bati begiratzen badiogu?', tenerCuenta: 'Kontuan hartzekoa.',
    comoLeer: 'Nola irakurri zifrak', leer1: '% 20tik % 23ra igotzea hiru puntu portzentual (pp) dira. Pertsonez ari bagara, 100etik 20 izatetik 23 izatera igarotzea bezala da.',
    leer2: 'BPGa herrialde batean ekoizten denaren balioa da. Partida batek pisua irabaz dezake BPGarekiko, partida handitzen delako edo BPGa txikitzen delako.',
    leer3: 'EB-27ko datuak 27 herrialdeak biltzen ditu, Espainia barne. Datuek ez dute baieztatzeko aukerarik ematen aldaketa batek bestea eragin duenik.',
    antes: 'Alderatu aurretik', otroIntervalo: 'Goiko azalpenak aldi osoa erabiltzen du. Aukeratu beste tarte bat zifrak eta grafikoak alderatzeko.', periodoComp: 'Konparazio-aldia',
    ambito: 'Eremua', cambio: 'Aldaketa', ppNota: 'pp: puntu portzentualak. Zifrak biribildu egiten dira erakustean.', porPais: '{e} · aldakuntza herrialdeka ({c})',
    porPaisNota: 'Aldakuntza handienetik txikienera. Erdiak zeroa markatzen du. Izartxoak iturriaren oharretara bidaltzen du.', sinExtremos: 'Bi muturrak ez dira alderagarriak hemen: {p}.',
    avisosSeries: '* Erabilitako serieen oharrak', comoCalculado: 'Nola kalkulatu den', metodoMas: 'Aldiak datuak dituen azken urte komunean amaitzen dira. Zeinu-aldaketa bat hasierako urtearen araberakoa izan daiteke.',
    fichaInd: 'Adierazlearen fitxa', edicionesEs: 'Txosten honen aurreko edizioak (gaztelaniaz)',
    chatTexto: 'Arakatu beste konparazio batzuk', chatPregunta: '{q} Zer beste adierazlek laguntzen dute hori interpretatzen? Aipatu iturriak eta adierazi zer ezin den ondorioztatu.',
    mas: 'Gehiago: {t}', tituloInforme: '{q} Espainia eta EB, {p}', citaTexto: '¿Cómo va España? «{t}». Eurostaten datuekin egindako kalkuluak ({s}). Edizioa: {f}.', fuenteLinkedin: 'Iturria · Eurostat. ¿Cómo va España?-ren kalkulua',
  },
};
