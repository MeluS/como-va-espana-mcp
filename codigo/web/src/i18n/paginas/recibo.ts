// «Tu recibo de impuestos» (/calculadoras/recibo-de-impuestos/) en castellano, inglés, catalán, gallego y euskera. Lo usa
// components/calculadoras/ReciboImpuestos.astro, que pinta las cinco lenguas (en castellano sale como siempre). Las
// funciones de gasto van por su `id` (data/impuestos/gasto-funciones.json): si la IGAE trae una nueva sin traducir, la
// prueba de traducciones falla. Traducción hecha a mano. «{x}» se rellena con la cifra ya escrita en la lengua.
import type { Idioma } from '../unidades';
import { calculadorasHref, CALC_UI } from './calculadoras';
import { ES as SCRIPT_ES, type TextosRecibo } from '../../scripts/recibo-textos';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, number> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_RECIBO: Cuatro = ['tax-receipt', 'rebut-d-impostos', 'recibo-de-impostos', 'zergen-ordainagiria'];
export const reciboHref = (l: Idioma | 'es') => (l === 'es' ? '/calculadoras/recibo-de-impuestos/' : `${calculadorasHref(l)}${RUTA_RECIBO[K[l]]}/`);

export type TextosPaginaRecibo = {
  title: string; description: string; h1: string; kicker: string; impuestos: string; lead: string;
  bruto: string; contrato: string; contIndef: string; contTemp: string; situacion: string; sitGeneral: string; sitConyuge: string; sitMono: string; hijos: string; ninguno: string;
  totalKicker: string; reglas: string; ssTu: string; ssEmp: string;
  funcH2: string; provisional: string; cols: [string, string, string]; proporcion: string; source: string; provDato: string;
  comoH2: string; irpfNota: string; agencia: string; netoLink: string; ssNota: string; repartoNota: string; publicado: string; mcpLink: string;
  /** Nombre de la estadística de la IGAE; en castellano, el del fichero. */
  fuente: string | null;
  /** Funciones de gasto por id; en castellano, las del fichero. */
  funciones: Record<string, string> | null;
  script: TextosRecibo;
};

const campos = (l: Idioma) => {
  const C = CALC_UI[l];
  return { kicker: C.kicker, bruto: C.bruto, contrato: C.contrato, contIndef: C.contIndef, contTemp: C.contTemp, situacion: C.situacion, sitGeneral: C.sitGeneral, sitConyuge: C.sitConyuge, sitMono: C.sitMono, hijos: C.hijos, ninguno: C.ninguno, reglas: C.reglas, netoLink: C.pNeto };
};

export const FUNCIONES_RECIBO: Record<string, Cuatro> = {
  pensiones: ['Retirement and survivors\' pensions', 'Pensions de jubilació i viduïtat', 'Pensións de xubilación e viuvez', 'Erretiro- eta alarguntasun-pentsioak'],
  sanidad: ['Health', 'Sanitat', 'Sanidade', 'Osasuna'],
  educacion: ['Education', 'Educació', 'Educación', 'Hezkuntza'],
  administracion: ['Running the administrations and contribution to the EU', 'Funcionament de les administracions i aportació a la UE', 'Funcionamento das administracións e achega á UE', 'Administrazioen funtzionamendua eta EBri ekarpena'],
  economia: ['Industry, agriculture, energy and employment', 'Indústria, agricultura, energia i ocupació', 'Industria, agricultura, enerxía e emprego', 'Industria, nekazaritza, energia eta enplegua'],
  bajas: ['Sick leave and disability', 'Baixes i incapacitat', 'Baixas e incapacidade', 'Bajak eta ezintasuna'],
  intereses: ['Interest on the debt', 'Interessos del deute', 'Xuros da débeda', 'Zorraren interesak'],
  seguridad: ['Public order, justice and prisons', 'Ordre públic, justícia i presons', 'Orde público, xustiza e prisións', 'Ordena publikoa, justizia eta espetxeak'],
  transporte: ['Roads, railways and transport', 'Carreteres, trens i transport', 'Estradas, trens e transporte', 'Errepideak, trenak eta garraioa'],
  paro: ['Unemployment', 'Atur', 'Paro', 'Langabezia'],
  cultura: ['Culture, sport and leisure', 'Cultura, esport i lleure', 'Cultura, deporte e lecer', 'Kultura, kirola eta aisia'],
  defensa: ['Defence', 'Defensa', 'Defensa', 'Defentsa'],
  'medio-ambiente': ['Environment', 'Medi ambient', 'Medio ambiente', 'Ingurumena'],
  familia: ['Family and children', 'Família i fills', 'Familia e fillos', 'Familia eta seme-alabak'],
  ayudas: ['Other social benefits: housing, social exclusion and others', 'Altres ajudes socials: habitatge, exclusió social i altres', 'Outras axudas sociais: vivenda, exclusión social e outras', 'Beste gizarte-laguntza batzuk: etxebizitza, gizarte-bazterketa eta beste'],
  vivienda: ['Housing and community services', 'Habitatge i serveis urbans', 'Vivenda e servizos urbanos', 'Etxebizitza eta hiri-zerbitzuak'],
};
const funciones = (l: Idioma) => Object.fromEntries(Object.entries(FUNCIONES_RECIBO).map(([id, t]) => [id, t[K[l]]]));

export const RECIBO_UI: Record<Idioma | 'es', TextosPaginaRecibo> = {
  es: {
    title: 'Tu recibo de impuestos: ¿a dónde van tus impuestos?',
    description: 'Calcula lo que pagáis tú y tu empresa por tu sueldo (IRPF y Seguridad Social, reglas de {ej}) y a qué se dedica cada euro según el gasto de las administraciones de {p}: pensiones, sanidad, educación, intereses de la deuda…',
    h1: '¿A dónde van tus impuestos?', kicker: 'Calculadoras', impuestos: 'Impuestos',
    lead: 'Lo que pagáis tú y tu empresa por tu sueldo, y a qué se dedica cada euro según el gasto de todas las administraciones públicas. Nada de lo que escribas sale de tu navegador.',
    bruto: 'Sueldo bruto al año', contrato: 'Contrato', contIndef: 'Indefinido o de un año o más', contTemp: 'De menos de un año', situacion: 'Situación familiar', sitGeneral: 'General', sitConyuge: 'Mi cónyuge no tiene ingresos', sitMono: 'Vivo solo con mis hijos', hijos: 'Hijos menores de 25 años', ninguno: 'Ninguno',
    totalKicker: 'Pagáis al año tú y tu empresa', reglas: 'Reglas de {ej}', ssTu: 'Seguridad Social, tú', ssEmp: 'Seguridad Social, la empresa',
    funcH2: 'A qué se dedica', provisional: ' · provisional', cols: ['Función', 'Tus euros', 'Del gasto'], proporcion: 'Proporción',
    source: 'Reparto ilustrativo: lo que pagas no va a una función concreta; se divide como se divide el gasto de todas las administraciones (Estado, comunidades, ayuntamientos y Seguridad Social), {m} miles de millones de euros en {p}{prov}. Ese gasto es mayor que lo que se ingresa: la diferencia es el déficit, que se paga con deuda. No incluye el IVA ni los impuestos especiales, que dependen de lo que gastas.',
    provDato: ', dato provisional',
    comoH2: 'Cómo se calcula',
    irpfNota: 'IRPF: la retención de la nómina con el algoritmo de la {a} de {ej}, como en {n}. No es el impuesto final: la declaración de la renta puede salir a pagar o a devolver, y en ella sí cuenta la comunidad autónoma. No sirve para el País Vasco y Navarra.',
    agencia: 'Agencia Tributaria', netoLink: 'Tu sueldo neto',
    ssNota: 'Seguridad Social: tu parte (contingencias comunes, desempleo, formación y mecanismo de equidad) y la de la empresa: {c} de contingencias comunes, {d} de desempleo ({t} en contratos temporales), {f} de Fogasa, {fo} de formación, {m} de equidad intergeneracional y {a} de accidentes de trabajo, el de oficinas (cambia según la actividad), hasta la base máxima, más la cuota de solidaridad por encima (Orden PJC/297/2026).',
    repartoNota: 'Reparto: {f}, {p}{fecha}. Cada función suma grupos de la clasificación COFOG: pensiones de jubilación y viudedad son los grupos 10.2 y 10.3; las bajas e incapacidad, el 10.1; el paro, el 10.5; los intereses de la deuda, el 01.7. El cálculo es el mismo en el {mcp} (herramienta {c1}, {c2}).',
    publicado: ', publicado el {f}', mcpLink: 'servidor MCP',
    fuente: null, funciones: null, script: SCRIPT_ES,
  },
  en: {
    ...campos('en'),
    title: 'Your tax receipt: where do your taxes go?',
    description: 'Work out what you and your employer pay on your salary (income tax and Social Security, {ej} rules) and what each euro goes to according to public spending in {p}: pensions, health, education, interest on the debt…',
    h1: 'Where do your taxes go?', impuestos: 'Taxes',
    lead: 'What you and your employer pay on your salary, and what each euro goes to according to the spending of all public administrations. Nothing you type leaves your browser.',
    totalKicker: 'You and your employer pay each year', ssTu: 'Social Security, you', ssEmp: 'Social Security, your employer',
    funcH2: 'What it goes to', provisional: ' · provisional', cols: ['Function', 'Your euros', 'Of spending'], proporcion: 'Share',
    source: 'Illustrative breakdown: what you pay does not go to any particular function; it is divided the way the spending of all administrations (central government, regions, local councils and Social Security) is divided, €{m} billion in {p}{prov}. That spending is higher than what comes in: the difference is the deficit, which is paid for with debt. It does not include VAT or excise duties, which depend on what you spend.',
    provDato: ', provisional figure',
    comoH2: 'How it is calculated',
    irpfNota: 'Income tax (IRPF): payslip withholding with the {a} algorithm for {ej}, as in “{n}”. It is not the final tax: the income tax return may end in a payment or a refund, and that is where the region counts. It does not apply to the Basque Country and Navarre.',
    agencia: 'Spanish Tax Agency',
    ssNota: 'Social Security: your share (common contingencies, unemployment, training and the intergenerational equity mechanism) and your employer\'s: {c} for common contingencies, {d} for unemployment ({t} on temporary contracts), {f} for Fogasa (the wage guarantee fund), {fo} for training, {m} for intergenerational equity and {a} for work accidents, the rate for offices (it depends on the activity), up to the maximum base, plus the solidarity contribution above it (Order PJC/297/2026).',
    repartoNota: 'Breakdown: {f}, {p}{fecha}. Each function adds up groups of the COFOG classification: retirement and survivors\' pensions are groups 10.2 and 10.3; sick leave and disability, 10.1; unemployment, 10.5; interest on the debt, 01.7. The calculation is the same in the {mcp} ({c1} tool, {c2}).',
    publicado: ', published on {f}', mcpLink: 'MCP server',
    fuente: 'IGAE, general government expenditure by function (COFOG)', funciones: funciones('en'),
    script: {
      sinSueldo: 'No salary', escribe: 'Type your gross annual salary to do the sum.',
      text: 'That is {p} of what your job costs ({c}). Your payslip shows {n}; your employer pays another {e} on top.',
      aria: 'Income tax {i}, your Social Security {t} and your employer\'s {e}.', irpfLabel: 'Income tax withheld ({p})',
      exento: 'On this salary no income tax is withheld from your payslip: everything you pay is Social Security contributions.',
    },
  },
  ca: {
    ...campos('ca'),
    title: 'El teu rebut d\'impostos: on van els teus impostos?',
    description: 'Calcula el que pagueu tu i la teva empresa pel teu sou (IRPF i Seguretat Social, regles del {ej}) i a què es dedica cada euro segons la despesa de les administracions del {p}: pensions, sanitat, educació, interessos del deute…',
    h1: 'On van els teus impostos?', impuestos: 'Impostos',
    lead: 'El que pagueu tu i la teva empresa pel teu sou, i a què es dedica cada euro segons la despesa de totes les administracions públiques. Res del que escriguis surt del teu navegador.',
    totalKicker: 'Pagueu a l\'any tu i la teva empresa', ssTu: 'Seguretat Social, tu', ssEmp: 'Seguretat Social, l\'empresa',
    funcH2: 'A què es dedica', provisional: ' · provisional', cols: ['Funció', 'Els teus euros', 'De la despesa'], proporcion: 'Proporció',
    source: 'Repartiment il·lustratiu: el que pagues no va a una funció concreta; es divideix com es divideix la despesa de totes les administracions (Estat, comunitats, ajuntaments i Seguretat Social), {m} milers de milions d\'euros el {p}{prov}. Aquesta despesa és més gran que el que s\'ingressa: la diferència és el dèficit, que es paga amb deute. No inclou l\'IVA ni els impostos especials, que depenen del que gastes.',
    provDato: ', dada provisional',
    comoH2: 'Com es calcula',
    irpfNota: 'IRPF: la retenció de la nòmina amb l\'algoritme de l\'{a} del {ej}, com a «{n}». No és l\'impost final: la declaració de la renda pot sortir a pagar o a tornar, i en aquesta sí que hi compta la comunitat autònoma. No serveix per al País Basc i Navarra.',
    agencia: 'Agència Tributària',
    ssNota: 'Seguretat Social: la teva part (contingències comunes, atur, formació i mecanisme d\'equitat intergeneracional) i la de l\'empresa: {c} de contingències comunes, {d} d\'atur ({t} en contractes temporals), {f} de Fogasa, {fo} de formació, {m} d\'equitat intergeneracional i {a} d\'accidents de treball, el d\'oficines (canvia segons l\'activitat), fins a la base màxima, més la quota de solidaritat per sobre (Ordre PJC/297/2026).',
    repartoNota: 'Repartiment: {f}, {p}{fecha}. Cada funció suma grups de la classificació COFOG: les pensions de jubilació i viduïtat són els grups 10.2 i 10.3; les baixes i la incapacitat, el 10.1; l\'atur, el 10.5; els interessos del deute, el 01.7. El càlcul és el mateix al {mcp} (eina {c1}, {c2}).',
    publicado: ', publicat el {f}', mcpLink: 'servidor MCP',
    fuente: 'IGAE, despesa de les administracions públiques per funcions (COFOG)', funciones: funciones('ca'),
    script: {
      sinSueldo: 'Sense sou', escribe: 'Escriu el teu sou brut anual per fer el compte.',
      text: 'És el {p} del que costa el teu lloc de treball ({c}). A la nòmina hi veus {n}; l\'empresa en paga a part {e} més.',
      aria: 'IRPF {i}, la teva Seguretat Social {t} i la de l\'empresa {e}.', irpfLabel: 'IRPF retingut ({p})',
      exento: 'Amb aquest sou no es reté IRPF a la nòmina: tot el que pagues és cotització a la Seguretat Social.',
    },
  },
  gl: {
    ...campos('gl'),
    title: 'O teu recibo de impostos: a onde van os teus impostos?',
    description: 'Calcula o que pagades ti e a túa empresa polo teu soldo (IRPF e Seguridade Social, regras de {ej}) e a que se dedica cada euro segundo o gasto das administracións de {p}: pensións, sanidade, educación, xuros da débeda…',
    h1: 'A onde van os teus impostos?', impuestos: 'Impostos',
    lead: 'O que pagades ti e a túa empresa polo teu soldo, e a que se dedica cada euro segundo o gasto de todas as administracións públicas. Nada do que escribas sae do teu navegador.',
    totalKicker: 'Pagades ao ano ti e a túa empresa', ssTu: 'Seguridade Social, ti', ssEmp: 'Seguridade Social, a empresa',
    funcH2: 'A que se dedica', provisional: ' · provisional', cols: ['Función', 'Os teus euros', 'Do gasto'], proporcion: 'Proporción',
    source: 'Reparto ilustrativo: o que pagas non vai a unha función concreta; divídese como se divide o gasto de todas as administracións (Estado, comunidades, concellos e Seguridade Social), {m} miles de millóns de euros en {p}{prov}. Ese gasto é maior que o que se ingresa: a diferenza é o déficit, que se paga con débeda. Non inclúe o IVE nin os impostos especiais, que dependen do que gastas.',
    provDato: ', dato provisional',
    comoH2: 'Como se calcula',
    irpfNota: 'IRPF: a retención da nómina co algoritmo da {a} de {ej}, como en «{n}». Non é o imposto final: a declaración da renda pode saír a pagar ou a devolver, e nela si conta a comunidade autónoma. Non serve para o País Vasco e Navarra.',
    agencia: 'Axencia Tributaria',
    ssNota: 'Seguridade Social: a túa parte (continxencias comúns, desemprego, formación e mecanismo de equidade interxeracional) e a da empresa: {c} de continxencias comúns, {d} de desemprego ({t} en contratos temporais), {f} de Fogasa, {fo} de formación, {m} de equidade interxeracional e {a} de accidentes de traballo, o de oficinas (cambia segundo a actividade), ata a base máxima, máis a cota de solidariedade por riba (Orde PJC/297/2026).',
    repartoNota: 'Reparto: {f}, {p}{fecha}. Cada función suma grupos da clasificación COFOG: as pensións de xubilación e viuvez son os grupos 10.2 e 10.3; as baixas e a incapacidade, o 10.1; o paro, o 10.5; os xuros da débeda, o 01.7. O cálculo é o mesmo no {mcp} (ferramenta {c1}, {c2}).',
    publicado: ', publicado o {f}', mcpLink: 'servidor MCP',
    fuente: 'IGAE, gasto das administracións públicas por funcións (COFOG)', funciones: funciones('gl'),
    script: {
      sinSueldo: 'Sen soldo', escribe: 'Escribe o teu soldo bruto anual para facer a conta.',
      text: 'É o {p} do que custa o teu posto ({c}). Na túa nómina ves {n}; a empresa paga á parte outros {e}.',
      aria: 'IRPF {i}, a túa Seguridade Social {t} e a da empresa {e}.', irpfLabel: 'IRPF retido ({p})',
      exento: 'Con este soldo non se retén IRPF na nómina: todo o que pagas é cotización á Seguridade Social.',
    },
  },
  eu: {
    ...campos('eu'),
    title: 'Zure zergen ordainagiria: nora doaz zure zergak?',
    description: 'Kalkulatu zuk eta zure enpresak zure soldatagatik ordaintzen duzuena (PFEZ eta Gizarte Segurantza, {ej} urteko arauak) eta euro bakoitza zertara bideratzen den, administrazioen gastuaren arabera (urtea: {p}): pentsioak, osasuna, hezkuntza, zorraren interesak…',
    h1: 'Nora doaz zure zergak?', impuestos: 'Zergak',
    lead: 'Zuk eta zure enpresak zure soldatagatik ordaintzen duzuena, eta euro bakoitza zertara bideratzen den, administrazio publiko guztien gastuaren arabera. Idazten duzun ezer ez da zure nabigatzailetik ateratzen.',
    totalKicker: 'Zuk eta zure enpresak urtean ordaintzen duzuena', ssTu: 'Gizarte Segurantza, zuk', ssEmp: 'Gizarte Segurantza, enpresak',
    funcH2: 'Zertara bideratzen den', provisional: ' · behin-behinekoa', cols: ['Funtzioa', 'Zure euroak', 'Gastutik'], proporcion: 'Proportzioa',
    source: 'Banaketa adierazgarria: ordaintzen duzuna ez doa funtzio jakin batera; administrazio guztien (Estatua, erkidegoak, udalak eta Gizarte Segurantza) gastua banatzen den bezala banatzen da: {m} mila milioi euro (urtea: {p}{prov}). Gastu hori sartzen dena baino handiagoa da: aldea defizita da, eta zorrarekin ordaintzen da. Ez ditu barne hartzen BEZa eta zerga bereziak, gastatzen duzunaren araberakoak baitira.',
    provDato: ', behin-behineko datua',
    comoH2: 'Nola kalkulatzen den',
    irpfNota: 'PFEZ: nominako atxikipena, {a} algoritmoarekin (urtea: {ej}), «{n}» kalkulagailuan bezala. Ez da azken zerga: errenta-aitorpena ordaintzeko edo itzultzeko atera daiteke, eta hor bai, autonomia-erkidegoak eragina du. Ez du balio Euskadirako eta Nafarroarako.',
    agencia: 'Zerga Agentziaren',
    ssNota: 'Gizarte Segurantza: zure zatia (kontingentzia arruntak, langabezia, prestakuntza eta belaunaldien arteko ekitate-mekanismoa) eta enpresarena: kontingentzia arruntak, {c}; langabezia, {d} (aldi baterako kontratuetan, {t}); Fogasa, {f}; prestakuntza, {fo}; belaunaldien arteko ekitatea, {m}; eta lan-istripuak, {a}, bulegoetakoa (jardueraren arabera aldatzen da), gehieneko oinarriraino, eta gainetik elkartasun-kuota (PJC/297/2026 Agindua).',
    repartoNota: 'Banaketa: {f}, {p}{fecha}. Funtzio bakoitzak COFOG sailkapeneko taldeak batzen ditu: erretiro- eta alarguntasun-pentsioak 10.2 eta 10.3 taldeak dira; bajak eta ezintasuna, 10.1; langabezia, 10.5; zorraren interesak, 01.7. Kalkulua bera da {mcp} ({c1} tresna, {c2}).',
    publicado: ', argitaratze-data: {f}', mcpLink: 'MCP zerbitzarian',
    fuente: 'IGAE, administrazio publikoen gastua funtzioen arabera (COFOG)', funciones: funciones('eu'),
    script: {
      sinSueldo: 'Soldatarik gabe', escribe: 'Idatzi zure urteko soldata gordina kontua egiteko.',
      text: 'Zure lanpostuak kostatzen duenaren {p} da ({c}). Zure nominan {n} ikusten duzu; enpresak beste {e} ordaintzen ditu aparte.',
      aria: 'PFEZ: {i}; zure Gizarte Segurantza: {t}; enpresarena: {e}.', irpfLabel: 'Atxikitako PFEZ ({p})',
      exento: 'Soldata honekin ez da PFEZik atxikitzen nominan: ordaintzen duzun guztia Gizarte Segurantzako kotizazioa da.',
    },
  },
};
