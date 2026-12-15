// La web en catalán (/ca/), gallego (/gl/) y euskera (/eu/) (idea A4 de la lista de mejoras, 11-12-2026), hecha como
// la versión en inglés (/en/): portada con los 50 indicadores de `EN_GROUPS` y una ficha de cada uno. Aquí solo se
// traducen las palabras (nombre, explicación, unidad, fuente, periodos y rótulos): las cifras, los periodos y el cálculo
// del cambio en un año son los mismos de la ficha en español. La web y el MCP (`otras_lenguas` de
// `consultar_indicador`) leen esta misma lista. Traducción hecha a mano, sin IA en la compilación ni en la web.
import { computeDelta, datoAntiguo, yearAgo, fmtNumber, type Point } from './format';
import { EN_GROUPS } from './en';
import { TRAD, unidadEn } from './traducciones';

export type Lengua = 'ca' | 'gl' | 'eu';
export const LENGUAS: Lengua[] = ['ca', 'gl', 'eu'];

interface Ind { name: string; about: string; source?: string }
interface Grupo { name: string; lead: string }

export interface Def {
  code: Lengua;
  /** Nombre del idioma en el propio idioma («Català») y para enlazarlo desde otra página («En català»). */
  nombre: string;
  enLengua: string;
  /** Nombre de la web en este idioma, como «How is Spain doing?» en inglés. */
  sitio: string;
  locale: string;
  /** Carpeta de las fichas: /ca/indicador/<id>/, /gl/indicador/<id>/, /eu/adierazlea/<id>/. */
  ruta: string;
  grupos: Record<string, Grupo>;
  ind: Record<string, Ind>;
  unidades: Record<string, string>;
  ccaa: Record<string, string>;
  meses: string[];
  /** Periodo de un dato: «3r trimestre de 2026», «novembre de 2026», «2026ko azaroa». */
  periodo: (t: string, moment?: string, short?: boolean) => string;
  /** Etiqueta de un dato que acabó hace más de un año (va en amarillo): «Dada de 2024». */
  antiguo: (p: string) => string;
  /** Rótulos de la web. */
  t: Record<string, string>;
  /** Frases del cambio en un año. */
  sube: (cant: string) => string;
  baja: (cant: string) => string;
  igual: string;
  /** Cola de las frases del cambio, que la tabla quita: « en un any». */
  cola: string;
  deficit: (reduce: boolean, cant: string) => string;
  puntos: (n: string, uno: boolean) => string;
  millones: (unit: string) => string;
  /** El euskera escribe el signo del tanto por ciento delante: «% 10,2». */
  pctDelante: boolean;
}

// ——— Periodos ———
const CA_MES = ['gener', 'febrer', 'març', 'abril', 'maig', 'juny', 'juliol', 'agost', 'setembre', 'octubre', 'novembre', 'desembre'];
const GL_MES = ['xaneiro', 'febreiro', 'marzo', 'abril', 'maio', 'xuño', 'xullo', 'agosto', 'setembro', 'outubro', 'novembro', 'decembro'];
const EU_MES = ['urtarrila', 'otsaila', 'martxoa', 'apirila', 'maiatza', 'ekaina', 'uztaila', 'abuztua', 'iraila', 'urria', 'azaroa', 'abendua'];

const ORD_CA = ['1r', '2n', '3r', '4t'];
/** «de gener», «d'abril». */
const deCa = (m: string) => (/^[aeiouàèéíòóú]/i.test(m) ? `d'${m}` : `de ${m}`);

function periodoCa(t: string, moment?: string, short = false): string {
  const y = t.slice(0, 4);
  if (moment === 'inicio' && t.length === 4) return `1 de gener de ${y}`;
  if (moment === 'inicio' && t[5] === 'Q') return `1 ${deCa(CA_MES[(Number(t[6]) - 1) * 3])} de ${y}`;
  if (t.length === 4) return y;
  if (t[5] === 'Q') return short ? `T${t[6]} ${y}` : `${ORD_CA[Number(t[6]) - 1]} trimestre de ${y}`;
  if (t[5] === 'S') return short ? `S${t[6]} ${y}` : `${ORD_CA[Number(t[6]) - 1]} semestre de ${y}`;
  const m = CA_MES[Number(t.slice(5, 7)) - 1];
  if (t.length === 7) return short ? `${m.slice(0, 3)}. ${y}` : `${m} de ${y}`;
  return `${Number(t.slice(8, 10))} ${deCa(short ? `${m.slice(0, 3)}.` : m)} de ${y}`;
}
function antiguoCa(p: string): string {
  if (/^\d{4}$/.test(p)) return `Dada de ${p}`;
  if (/^\d/.test(p)) return `Dada del ${p}`;
  return `Dada ${deCa(p)}`;
}

function periodoGl(t: string, moment?: string, short = false): string {
  const y = t.slice(0, 4);
  if (moment === 'inicio' && t.length === 4) return `1 de xaneiro de ${y}`;
  if (moment === 'inicio' && t[5] === 'Q') return `1 de ${GL_MES[(Number(t[6]) - 1) * 3]} de ${y}`;
  if (t.length === 4) return y;
  if (t[5] === 'Q') return short ? `T${t[6]} ${y}` : `${t[6]}.º trimestre de ${y}`;
  if (t[5] === 'S') return short ? `S${t[6]} ${y}` : `${t[6]}.º semestre de ${y}`;
  const m = GL_MES[Number(t.slice(5, 7)) - 1];
  if (t.length === 7) return short ? `${m.slice(0, 3)}. ${y}` : `${m} de ${y}`;
  return `${Number(t.slice(8, 10))} de ${short ? `${m.slice(0, 3)}.` : m} de ${y}`;
}
function antiguoGl(p: string): string {
  if (/^\d{4}$/.test(p)) return `Dato de ${p}`;
  if (/^\d/.test(p)) return `Dato do ${p}`;
  return `Dato de ${p}`;
}

/** Sufijo del año en euskera: «2026ko», «2021eko», «2010eko», «2011ko». Depende de cómo se lee el número. */
export function urteaEu(y: string | number): string {
  const n = Number(y), r = n % 100, u = n % 10;
  let eko = false;
  if (r === 11) eko = false;
  else if (u === 1 || u === 5) eko = true; // bat → bateko, bost → bosteko
  else if (u === 0 && r !== 0) eko = Math.floor(r / 10) % 2 === 1; // hamar, hogeita hamar… → hamarreko; hogei, berrogei… → hogeiko
  return `${n}${eko ? 'eko' : 'ko'}`;
}
/** El día en euskera va en absolutivo: «azaroaren 30a». */
const egunaEu = (d: number) => `${d}a`;

function periodoEu(t: string, moment?: string, short = false): string {
  const y = t.slice(0, 4);
  if (moment === 'inicio' && t.length === 4) return `${urteaEu(y)} urtarrilaren 1a`;
  if (moment === 'inicio' && t[5] === 'Q') return `${urteaEu(y)} ${EU_MES[(Number(t[6]) - 1) * 3]}ren 1a`;
  if (t.length === 4) return y;
  if (t[5] === 'Q') return short ? `${y} H${t[6]}` : `${urteaEu(y)} ${t[6]}. hiruhilekoa`;
  if (t[5] === 'S') return short ? `${y} S${t[6]}` : `${urteaEu(y)} ${t[6]}. seihilekoa`;
  const m = EU_MES[Number(t.slice(5, 7)) - 1];
  if (t.length === 7) return short ? `${urteaEu(y)} ${m.slice(0, 3)}.` : `${urteaEu(y)} ${m}`;
  return `${urteaEu(y)} ${m}ren ${egunaEu(Number(t.slice(8, 10)))}`;
}

// ——— Comunidades autónomas (por código del INE) ———
const CCAA_CA: Record<string, string> = { '01': 'Andalusia', '02': 'Aragó', '03': 'Astúries', '04': 'Illes Balears', '05': 'Canàries', '06': 'Cantàbria', '07': 'Castella i Lleó', '08': 'Castella-la Manxa', '09': 'Catalunya', '10': 'Comunitat Valenciana', '11': 'Extremadura', '12': 'Galícia', '13': 'Madrid', '14': 'Múrcia', '15': 'Navarra', '16': 'País Basc', '17': 'La Rioja', '18': 'Ceuta', '19': 'Melilla' };
const CCAA_GL: Record<string, string> = { '01': 'Andalucía', '02': 'Aragón', '03': 'Asturias', '04': 'Illas Baleares', '05': 'Canarias', '06': 'Cantabria', '07': 'Castela e León', '08': 'Castela-A Mancha', '09': 'Cataluña', '10': 'Comunidade Valenciana', '11': 'Estremadura', '12': 'Galicia', '13': 'Madrid', '14': 'Murcia', '15': 'Navarra', '16': 'País Vasco', '17': 'A Rioxa', '18': 'Ceuta', '19': 'Melilla' };
const CCAA_EU: Record<string, string> = { '01': 'Andaluzia', '02': 'Aragoi', '03': 'Asturias', '04': 'Balear Uharteak', '05': 'Kanariak', '06': 'Kantabria', '07': 'Gaztela eta Leon', '08': 'Gaztela-Mantxa', '09': 'Katalunia', '10': 'Valentziako Erkidegoa', '11': 'Extremadura', '12': 'Galizia', '13': 'Madril', '14': 'Murtzia', '15': 'Nafarroa', '16': 'Euskadi', '17': 'Errioxa', '18': 'Ceuta', '19': 'Melilla' };

// ——— Catalán ———
const CA: Def = {
  code: 'ca', nombre: 'Català', enLengua: 'En català', sitio: 'Com va Espanya?', locale: 'ca_ES', ruta: 'indicador',
  meses: CA_MES, periodo: periodoCa, antiguo: antiguoCa, ccaa: CCAA_CA, pctDelante: false,
  grupos: {
    jobs: { name: 'Feina i salaris', lead: 'Atur, ocupació i el que es guanya.' },
    economy: { name: 'Economia', lead: 'Creixement, producció i comerç amb la resta del món.' },
    prices: { name: 'Preus', lead: 'La inflació i el que costen les coses.' },
    'public-finances': { name: 'Comptes públics', lead: 'Deute, dèficit, impostos i pensions.' },
    housing: { name: 'Habitatge', lead: 'Preus de compra, lloguers i el que costa accedir a una casa.' },
    markets: { name: 'Tipus d\'interès i mercats', lead: 'El que costa endeutar-se a les famílies i a l\'Estat.' },
    population: { name: 'Població', lead: 'Quanta gent viu a Espanya, quant de temps viu i qui hi arriba.' },
    inequality: { name: 'Pobresa i desigualtat', lead: 'Qui es queda enrere i com es reparteix la renda.' },
    services: { name: 'Educació i sanitat', lead: 'Escoles, hospitals i el que s\'hi gasta l\'Estat.' },
    energy: { name: 'Energia i clima', lead: 'Renovables i emissions.' },
  },
  unidades: { 'personas': 'persones', '€/mes': '€/mes', 'UE = 100': 'UE = 100', 'miles de millones €': 'milers de milions d\'€', '% del PIB': '% del PIB', '€/litro': '€/litre', 'pensiones': 'pensions', '€/m² al mes': '€/m² al mes', 'viviendas': 'habitatges', 'hipotecas': 'hipoteques', 'años': 'anys', 'puntos básicos': 'punts bàsics', 'hijos': 'fills per dona', 'por 1.000 habitantes': 'per 1.000 habitants', '% de la población': '% de la població', 'puntos': 'punts', 'días': 'dies', 'toneladas por habitante': 'tones per habitant' },
  ind: {
    'tasa-paro': { name: 'Taxa d\'atur', about: 'Percentatge de la població activa (persones que treballen o busquen feina) que no té feina. La definició d\'aturat es va fer més estricta el 2001, de manera que les xifres anteriors no són directament comparables.', source: 'INE, Enquesta de població activa (EPA)' },
    'tasa-paro-juvenil': { name: 'Atur juvenil (menors de 25 anys)', about: 'Percentatge de joves de menys de 25 anys de la població activa que busquen feina i no en tenen.', source: 'INE, Enquesta de població activa (EPA)' },
    'afiliados-ss': { name: 'Afiliats a la Seguretat Social', about: 'Mitjana de persones donades d\'alta a la Seguretat Social cada dia del mes, en tots els règims. És la xifra mensual de referència de l\'ocupació.', source: 'Ministeri d\'Inclusió, Seguretat Social i Migracions' },
    'paro-registrado': { name: 'Atur registrat', about: 'Persones inscrites com a demandants de feina sense ocupació a les oficines públiques d\'ocupació. És diferent de la taxa d\'atur, que surt d\'una enquesta.', source: 'SEPE, Servei Públic d\'Ocupació Estatal' },
    'tasa-empleo': { name: 'Taxa d\'ocupació (de 20 a 64 anys)', about: 'Percentatge de persones de 20 a 64 anys que tenen feina.', source: 'Eurostat' },
    'temporalidad': { name: 'Temporalitat', about: 'Percentatge d\'assalariats de 15 a 64 anys amb contracte temporal.', source: 'Eurostat' },
    'salario-medio': { name: 'Salari mitjà anual', about: 'Guany brut mitjà per treballador en un any, abans d\'impostos i cotitzacions. L\'enquesta es publica amb molt de retard; la pàgina en castellà enllaça xifres de salaris més recents.', source: 'INE, Enquesta anual d\'estructura salarial' },
    'salario-minimo': { name: 'Salari mínim', about: 'Salari mínim interprofessional mensual, en 14 pagues l\'any.', source: 'Ministeri de Treball i Butlletí Oficial de l\'Estat (BOE)' },
    'pib-variacion-anual': { name: 'Creixement del PIB', about: 'Quant ha crescut l\'economia respecte al mateix trimestre de l\'any anterior, descomptada la inflació. Corregit d\'efectes estacionals i de calendari.', source: 'INE, Comptabilitat nacional trimestral' },
    'pib-per-capita': { name: 'PIB per habitant', about: 'El que produeix l\'economia en un any dividit pel nombre de residents, a preus corrents.', source: 'Eurostat; l\'últim any, INE' },
    'productividad-hora': { name: 'Productivitat per hora treballada', about: 'PIB per hora treballada, en paritat de poder adquisitiu, respecte a la mitjana de la UE (100).', source: 'Eurostat' },
    'produccion-industrial': { name: 'Producció industrial, variació anual', about: 'Variació de la producció de la indústria (sense la construcció) respecte al mateix mes de l\'any anterior, corregida d\'efectes de calendari.', source: 'INE, Índex de producció industrial' },
    'balanza-cuenta-corriente': { name: 'Saldo per compte corrent (últims 12 mesos)', about: 'El que Espanya ha ingressat de la resta del món menys el que hi ha pagat en els últims dotze mesos, per béns, serveis (turisme inclòs), rendes i transferències. Una xifra positiva vol dir que el país presta a la resta del món.', source: 'Banc d\'Espanya, balança de pagaments' },
    'gasto-id-pib': { name: 'Despesa en R+D', about: 'Despesa en recerca i desenvolupament d\'empreses, universitats i administracions.', source: 'Eurostat; l\'últim any, INE' },
    'ipc-general': { name: 'Inflació (IPC)', about: 'Quant han pujat els preus respecte al mateix mes de l\'any anterior. La mitjana de la UE és l\'índex harmonitzat (IPCH).', source: 'INE, Índex de preus de consum' },
    'ipc-subyacente': { name: 'Inflació subjacent', about: 'Pujada anual dels preus sense els aliments frescos ni l\'energia, que són els que més varien. Mostra la tendència de fons de la inflació.', source: 'INE, Índex de preus de consum' },
    'ipc-grupo-alimentos': { name: 'Preus dels aliments', about: 'Variació anual dels preus del grup de l\'IPC «Aliments i begudes no alcohòliques».', source: 'INE, Índex de preus de consum' },
    'gasolina-95': { name: 'Gasolina 95', about: 'Preu mitjà de la gasolina de 95 octans al sortidor, amb impostos, cada dilluns.', source: 'Comissió Europea, Weekly Oil Bulletin' },
    'precios-industriales': { name: 'Preus industrials, variació anual', about: 'Variació anual dels preus als quals la indústria ven els seus productes a Espanya, a la sortida de fàbrica i abans d\'impostos. Sovint avancen part del que després arriba als preus de consum.', source: 'INE, Índex de preus industrials' },
    'deuda-pib': { name: 'Deute públic', about: 'El que deuen totes les administracions públiques, en percentatge del que produeix el país en un any.', source: 'Banc d\'Espanya, deute segons el Protocol de dèficit excessiu' },
    'deficit-pib': { name: 'Dèficit públic', about: 'Diferència entre el que ingressen i el que gasten les administracions públiques en un any. Una xifra negativa vol dir dèficit.', source: 'Eurostat; l\'últim any, IGAE (Intervenció General de l\'Administració de l\'Estat)' },
    'gasto-publico-pib': { name: 'Despesa pública', about: 'Tot el que gasten les administracions públiques en un any, en percentatge del PIB.', source: 'Eurostat; l\'últim any, IGAE' },
    'ingresos-publicos-pib': { name: 'Ingressos públics', about: 'Tot el que ingressen les administracions públiques en un any (impostos, cotitzacions socials i altres ingressos), en percentatge del PIB.', source: 'Eurostat; l\'últim any, IGAE' },
    'presion-fiscal': { name: 'Pressió fiscal', about: 'Impostos i cotitzacions socials que recapten les administracions públiques, en percentatge del PIB.', source: 'Eurostat' },
    'pension-media': { name: 'Pensió mitjana', about: 'Import mensual mitjà de totes les pensions contributives.', source: 'Seguretat Social' },
    'pensiones-numero': { name: 'Pensions contributives', about: 'Nombre de pensions contributives que paga la Seguretat Social cada mes: jubilació, viduïtat, incapacitat, orfandat i a favor de familiars.', source: 'Seguretat Social' },
    'precio-vivienda': { name: 'Preu de l\'habitatge', about: 'Variació anual del preu de compra de l\'habitatge (nou i de segona mà) respecte al mateix trimestre de l\'any anterior.', source: 'INE, Índex de preus d\'habitatge' },
    'alquiler-fotocasa': { name: 'Lloguer anunciat, segons l\'Índex Immobiliari Fotocasa', about: 'Lloguer mitjà que es demana als anuncis de Fotocasa, en euros per metre quadrat al mes: el que costa avui llogar un pis. No és una dada oficial ni el que es firma al contracte. És la referència de lloguer d\'aquesta web; la xifra oficial del Ministeri d\'Habitatge (SERPAVI) es publica amb molt de retard.', source: 'Índex Immobiliari Fotocasa' },
    'compraventas-vivienda': { name: 'Compravendes d\'habitatges', about: 'Habitatges que canvien de mans per compravenda cada mes, nous i de segona mà.', source: 'INE, Estadística de transmissions de drets de la propietat' },
    'hipotecas-vivienda': { name: 'Hipoteques sobre habitatges', about: 'Nombre d\'hipoteques noves sobre habitatges firmades cada mes.', source: 'INE, Estadística d\'hipoteques' },
    'edad-emancipacion': { name: 'Edat d\'emancipació', about: 'Edat mitjana a la qual els joves se\'n van de casa dels pares.', source: 'Eurostat' },
    'sobrecarga-vivienda': { name: 'Sobrecàrrega de la despesa en habitatge', about: 'Percentatge de la població que viu en llars on el cost total de l\'habitatge supera el 40% de la renda disponible.', source: 'Eurostat' },
    'euribor-12m': { name: 'Euríbor a 12 mesos', about: 'Tipus d\'interès de referència de la majoria d\'hipoteques variables a Espanya. Mitjana mensual.', source: 'Banc Central Europeu' },
    'prima-riesgo': { name: 'Prima de risc', about: 'Quant més que Alemanya paga Espanya per endeutar-se a 10 anys. Mitjana mensual.', source: 'Banc Central Europeu' },
    'bono-10-anos': { name: 'Rendibilitat del bo a 10 anys', about: 'Rendibilitat de mercat del deute públic espanyol a 10 anys, mitjana mensual: el que li costa a l\'Estat endeutar-se a llarg termini.', source: 'Eurostat' },
    'tipo-bce': { name: 'Tipus d\'interès del BCE', about: 'Tipus de la facilitat de dipòsit, la referència que fa servir el Banc Central Europeu per encarir o abaratir els diners a la zona euro.', source: 'Banc Central Europeu' },
    'poblacion': { name: 'Població resident', about: 'Persones que viuen a Espanya a l\'inici de cada trimestre.', source: 'INE, Estadística contínua de població' },
    'esperanza-vida': { name: 'Esperança de vida en néixer', about: 'Anys que viuria de mitjana una persona nascuda avui si es mantinguessin les taxes de mortalitat actuals.', source: 'Eurostat; l\'últim any, INE' },
    'fecundidad': { name: 'Fecunditat', about: 'Nombre mitjà de fills per dona (indicador conjuntural de fecunditat).', source: 'Eurostat; l\'últim any, INE' },
    'saldo-migratorio': { name: 'Saldo migratori', about: 'Persones que arriben menys persones que se\'n van en un any, per cada 1.000 habitants.', source: 'Eurostat' },
    'poblacion-nacida-extranjero': { name: 'Població nascuda a l\'estranger', about: 'De cada 100 persones que viuen a Espanya, quantes han nascut en un altre país, tinguin o no la nacionalitat espanyola.', source: 'INE, Estadística contínua de població' },
    'riesgo-pobreza': { name: 'Risc de pobresa o exclusió social (AROPE)', about: 'Percentatge de la població en risc de pobresa, amb privació material severa o que viu en llars amb molt baixa intensitat laboral.', source: 'Eurostat; l\'últim any, INE' },
    'gini': { name: 'Desigualtat de renda (Gini)', about: 'De 0 (tothom guanya el mateix) a 100 (una sola persona ho guanya tot).', source: 'Eurostat; l\'últim any, INE' },
    'pobreza-infantil': { name: 'Pobresa o exclusió social infantil', about: 'Percentatge de nens i adolescents de menys de 18 anys que viuen en llars en risc de pobresa, amb privació material severa o amb molt baixa intensitat laboral.', source: 'Eurostat' },
    'brecha-salarial': { name: 'Bretxa salarial de gènere', about: 'Quant menys guanyen per hora les dones que els homes, de mitjana i sense ajustar pel tipus de feina.', source: 'Eurostat' },
    'abandono-escolar': { name: 'Abandonament escolar prematur', about: 'Joves de 18 a 24 anys que no han acabat la segona etapa de secundària i ja no estudien.', source: 'Eurostat; l\'últim any, Ministeri d\'Educació' },
    'gasto-sanidad-pib': { name: 'Despesa pública en sanitat', about: 'El que gasten les administracions públiques en sanitat, en percentatge del PIB.', source: 'Eurostat; els últims anys, IGAE i INE' },
    'espera-quirurgica-dias': { name: 'Espera per a una operació', about: 'Dies que fa, de mitjana, que esperen els pacients pendents d\'una operació a la sanitat pública, a 30 de juny i a 31 de desembre.', source: 'Ministeri de Sanitat, Sistema d\'informació sobre llistes d\'espera del SNS' },
    'renovables': { name: 'Energia renovable', about: 'Percentatge del consum final d\'energia que prové de fonts renovables.', source: 'Eurostat' },
    'emisiones-gei': { name: 'Emissions de gasos d\'efecte d\'hivernacle', about: 'Emissions netes de gasos d\'efecte d\'hivernacle dins del país, en tones de CO₂ equivalent per habitant.', source: 'Eurostat; l\'últim any, Ministeri per a la Transició Ecològica (MITECO)' },
  },
  sube: (c) => `▲ Puja ${c} en un any`, baja: (c) => `▼ Baixa ${c} en un any`, igual: 'Igual que fa un any', cola: ' en un any',
  deficit: (reduce, c) => `El dèficit ${reduce ? 'es redueix' : 's\'amplia'} ${c} en un any`,
  puntos: (n, uno) => `${n} ${uno ? 'punt' : 'punts'}`,
  millones: (u) => `milions de ${u}`,
  t: {
    inicio: 'Inici', indicadores50: 'Tots els indicadors', saltar: 'Salta al contingut', actualizado: 'Dades actualitzades el', sinFecha: 'Dades oficials, amb la seva font',
    leerEs: 'Llegir en castellà', otrasLenguas: 'Altres llengües', principal: 'Principal', paginas: 'Pàgines', redes: 'Xarxes socials',
    kicker: 'Les dades oficials d\'Espanya, en català',
    lead: 'Atur, creixement, preus, deute, habitatge i més, directament de les fonts oficials i actualitzat cada dia. Cada xifra porta el seu període i la seva font, i la web no opina ni atribueix causes.',
    clave: '50 indicadors clau',
    claveLead: 'El canvi compara cada xifra amb el mateix període de l\'any anterior. Un període en groc vol dir que la dada té més d\'un any: és l\'última que ha publicat la font.',
    completa: 'La web en castellà té {n} indicadors, amb totes les comunitats autònomes, províncies i municipis:',
    iaT: 'Pregunta al teu assistent d\'IA', iaP: 'Connecta Claude, ChatGPT, Gemini o qualsevol assistent compatible amb MCP a aquestes dades. Respon amb la xifra oficial, el període i l\'enllaç a la font, en la teva llengua.', iaB: 'Com connectar-lo (en castellà)',
    usaT: 'Fes servir les dades', usaP: 'Cada sèrie es pot baixar en CSV o JSON i reutilitzar amb la llicència CC BY 4.0, citant ¿Cómo va España? i la font original. Les gràfiques es poden inserir en qualsevol web.', usaB: 'Dades obertes i API (en castellà)',
    prensaT: 'Per a periodistes i investigadors', prensaP: 'Cada indicador dona el codi exacte de la sèrie a la font (INE, Eurostat, Banc d\'Espanya, BCE) perquè la xifra es pugui comprovar. Les correccions es publiquen en un registre públic.', prensaB: 'Escriu-nos',
    viejo: 'És l\'última dada que ha publicat la font.', frente: 'en comparació amb', mediaUe: 'Mitjana de la UE:', otroPeriodo: 'no és el mateix període que la dada d\'Espanya',
    desde: 'Des de', espana: 'Espanya', ue: 'UE', y: 'i', aMediaUe: 'mitjana de la UE', de: 'de', a: 'a',
    lineaEs: 'Línia contínua: Espanya', lineaUe: 'Línia discontínua: mitjana de la UE', maximo: 'Màxim', minimo: 'Mínim',
    ultimos: 'Últimes dades', periodoCol: 'Període', enUnidad: 'En {u}. Sèrie completa:',
    porCcaa: 'Per comunitat autònoma', ccaaCol: 'Comunitat', suman: 'Les comunitats sumen el total d\'Espanya.', ordenadas: 'Les comunitats van de la xifra més alta a la més baixa.', provincias: 'Les províncies i els municipis són a la', paginaEs: 'pàgina en castellà',
    fuenteT: 'Font i com citar-la', fuente: 'Font', serie: 'Sèrie', verFuente: 'consulta-la a la font', cita: 'Cita', via: 'a través de',
    licencia: 'Les xifres que recull ¿Cómo va España? tenen llicència CC BY 4.0. La {es} afegeix províncies, municipis, les revisions de la font i com es mesura la sèrie.',
    mas: 'Més sobre', migas: 'Ruta de navegació',
    enEspana: 'a Espanya', tituloDesc: 'Última dada d\'Espanya, {p}, amb la seva font oficial i la comparació amb la UE.',
    colInd: 'Indicador', colUlt: 'Última dada', colPer: 'Període', colVar: 'Canvi en un any', colSen: 'Sentit', colEvo: 'Evolució', colFue: 'Font',
    mejor: 'Millor', peor: 'Pitjor', sinSentido: 'Ni millor ni pitjor',
    descSitio: 'Atur, creixement, inflació, deute, habitatge i més: les estadístiques oficials d\'Espanya en català, actualitzades cada dia i amb el període i la font de cada xifra.',
    lema: 'les dades oficials d\'Espanya, clares i amb font',
    sobre: 'Una auditoria pública d\'Espanya amb dades oficials. Cada xifra porta el seu període, la seva font i el codi exacte de la sèrie, perquè tothom la pugui comprovar. Sense opinions ni causes atribuïdes.',
    contacto: 'Premsa, idees o col·laboració:', webEs: 'En castellà (web completa)', masInd: 'Més de 550 indicadors', terr: 'Totes les comunitats, províncies i municipis', abiertos: 'Dades obertes i API (CSV, JSON)', metodo: 'Metodologia i fonts', apoya: 'Dona suport a aquesta web', mcp: 'Per a assistents d\'IA (MCP)',
    legal: 'Fonts: INE, Eurostat, Banc d\'Espanya, BCE, Seguretat Social, SEPE, ministeris i altres organismes oficials. El que recull aquesta web té llicència CC BY 4.0; les dades originals, les condicions de cada font.',
    hecho: 'Una web de',
  },
};

// ——— Gallego ———
const GL: Def = {
  code: 'gl', nombre: 'Galego', enLengua: 'En galego', sitio: 'Como vai España?', locale: 'gl_ES', ruta: 'indicador',
  meses: GL_MES, periodo: periodoGl, antiguo: antiguoGl, ccaa: CCAA_GL, pctDelante: false,
  grupos: {
    jobs: { name: 'Emprego e salarios', lead: 'Paro, emprego e o que se gaña.' },
    economy: { name: 'Economía', lead: 'Crecemento, produción e comercio co resto do mundo.' },
    prices: { name: 'Prezos', lead: 'A inflación e o que custan as cousas.' },
    'public-finances': { name: 'Contas públicas', lead: 'Débeda, déficit, impostos e pensións.' },
    housing: { name: 'Vivenda', lead: 'Prezos de compra, alugueres e o que custa acceder a unha casa.' },
    markets: { name: 'Tipos de xuro e mercados', lead: 'O que lles custa endebedarse ás familias e ao Estado.' },
    population: { name: 'Poboación', lead: 'Canta xente vive en España, canto tempo vive e quen chega.' },
    inequality: { name: 'Pobreza e desigualdade', lead: 'Quen queda atrás e como se reparte a renda.' },
    services: { name: 'Educación e sanidade', lead: 'Escolas, hospitais e o que gasta neles o Estado.' },
    energy: { name: 'Enerxía e clima', lead: 'Renovables e emisións.' },
  },
  unidades: { 'personas': 'persoas', '€/mes': '€/mes', 'UE = 100': 'UE = 100', 'miles de millones €': 'miles de millóns de €', '% del PIB': '% do PIB', '€/litro': '€/litro', 'pensiones': 'pensións', '€/m² al mes': '€/m² ao mes', 'viviendas': 'vivendas', 'hipotecas': 'hipotecas', 'años': 'anos', 'puntos básicos': 'puntos básicos', 'hijos': 'fillos por muller', 'por 1.000 habitantes': 'por 1.000 habitantes', '% de la población': '% da poboación', 'puntos': 'puntos', 'días': 'días', 'toneladas por habitante': 'toneladas por habitante' },
  ind: {
    'tasa-paro': { name: 'Taxa de paro', about: 'Porcentaxe da poboación activa (persoas que traballan ou buscan traballo) que non ten emprego. A definición de parado fíxose máis estrita en 2001, polo que as cifras anteriores non son directamente comparables.', source: 'INE, Enquisa de poboación activa (EPA)' },
    'tasa-paro-juvenil': { name: 'Paro xuvenil (menores de 25 anos)', about: 'Porcentaxe de mozos e mozas de menos de 25 anos da poboación activa que buscan traballo e non o teñen.', source: 'INE, Enquisa de poboación activa (EPA)' },
    'afiliados-ss': { name: 'Afiliados á Seguridade Social', about: 'Media de persoas dadas de alta na Seguridade Social cada día do mes, en todos os réximes. É a cifra mensual de referencia do emprego.', source: 'Ministerio de Inclusión, Seguridade Social e Migracións' },
    'paro-registrado': { name: 'Paro rexistrado', about: 'Persoas inscritas como demandantes de emprego sen traballo nas oficinas públicas de emprego. É distinto da taxa de paro, que sae dunha enquisa.', source: 'SEPE, Servizo Público de Emprego Estatal' },
    'tasa-empleo': { name: 'Taxa de emprego (de 20 a 64 anos)', about: 'Porcentaxe de persoas de 20 a 64 anos que teñen traballo.', source: 'Eurostat' },
    'temporalidad': { name: 'Temporalidade', about: 'Porcentaxe de asalariados de 15 a 64 anos con contrato temporal.', source: 'Eurostat' },
    'salario-medio': { name: 'Salario medio anual', about: 'Ganancia bruta media por traballador nun ano, antes de impostos e cotizacións. A enquisa publícase con moito atraso; a páxina en castelán enlaza cifras de salarios máis recentes.', source: 'INE, Enquisa anual de estrutura salarial' },
    'salario-minimo': { name: 'Salario mínimo', about: 'Salario mínimo interprofesional mensual, en 14 pagas ao ano.', source: 'Ministerio de Traballo e Boletín Oficial do Estado (BOE)' },
    'pib-variacion-anual': { name: 'Crecemento do PIB', about: 'Canto creceu a economía respecto do mesmo trimestre do ano anterior, descontada a inflación. Corrixido de efectos estacionais e de calendario.', source: 'INE, Contabilidade nacional trimestral' },
    'pib-per-capita': { name: 'PIB por habitante', about: 'O que produce a economía nun ano dividido polo número de residentes, a prezos correntes.', source: 'Eurostat; o último ano, INE' },
    'productividad-hora': { name: 'Produtividade por hora traballada', about: 'PIB por hora traballada, en paridade de poder adquisitivo, respecto da media da UE (100).', source: 'Eurostat' },
    'produccion-industrial': { name: 'Produción industrial, variación anual', about: 'Variación da produción da industria (sen a construción) respecto do mesmo mes do ano anterior, corrixida de efectos de calendario.', source: 'INE, Índice de produción industrial' },
    'balanza-cuenta-corriente': { name: 'Saldo da conta corrente (últimos 12 meses)', about: 'O que España ingresou do resto do mundo menos o que lle pagou nos últimos doce meses, por bens, servizos (turismo incluído), rendas e transferencias. Unha cifra positiva quere dicir que o país lle presta ao resto do mundo.', source: 'Banco de España, balanza de pagamentos' },
    'gasto-id-pib': { name: 'Gasto en I+D', about: 'Gasto en investigación e desenvolvemento de empresas, universidades e administracións.', source: 'Eurostat; o último ano, INE' },
    'ipc-general': { name: 'Inflación (IPC)', about: 'Canto subiron os prezos respecto do mesmo mes do ano anterior. A media da UE é o índice harmonizado (IPCH).', source: 'INE, Índice de prezos de consumo' },
    'ipc-subyacente': { name: 'Inflación subxacente', about: 'Suba anual dos prezos sen os alimentos frescos nin a enerxía, que son os que máis varían. Mostra a tendencia de fondo da inflación.', source: 'INE, Índice de prezos de consumo' },
    'ipc-grupo-alimentos': { name: 'Prezos dos alimentos', about: 'Variación anual dos prezos do grupo do IPC «Alimentos e bebidas non alcohólicas».', source: 'INE, Índice de prezos de consumo' },
    'gasolina-95': { name: 'Gasolina 95', about: 'Prezo medio da gasolina de 95 octanos no surtidor, con impostos, cada luns.', source: 'Comisión Europea, Weekly Oil Bulletin' },
    'precios-industriales': { name: 'Prezos industriais, variación anual', about: 'Variación anual dos prezos aos que a industria vende os seus produtos en España, á saída da fábrica e antes de impostos. Adoitan adiantar parte do que despois chega aos prezos de consumo.', source: 'INE, Índice de prezos industriais' },
    'deuda-pib': { name: 'Débeda pública', about: 'O que deben todas as administracións públicas, en porcentaxe do que produce o país nun ano.', source: 'Banco de España, débeda segundo o Protocolo de déficit excesivo' },
    'deficit-pib': { name: 'Déficit público', about: 'Diferenza entre o que ingresan e o que gastan as administracións públicas nun ano. Unha cifra negativa quere dicir déficit.', source: 'Eurostat; o último ano, IGAE (Intervención Xeral da Administración do Estado)' },
    'gasto-publico-pib': { name: 'Gasto público', about: 'Todo o que gastan as administracións públicas nun ano, en porcentaxe do PIB.', source: 'Eurostat; o último ano, IGAE' },
    'ingresos-publicos-pib': { name: 'Ingresos públicos', about: 'Todo o que ingresan as administracións públicas nun ano (impostos, cotizacións sociais e outros ingresos), en porcentaxe do PIB.', source: 'Eurostat; o último ano, IGAE' },
    'presion-fiscal': { name: 'Presión fiscal', about: 'Impostos e cotizacións sociais que recadan as administracións públicas, en porcentaxe do PIB.', source: 'Eurostat' },
    'pension-media': { name: 'Pensión media', about: 'Importe mensual medio de todas as pensións contributivas.', source: 'Seguridade Social' },
    'pensiones-numero': { name: 'Pensións contributivas', about: 'Número de pensións contributivas que paga a Seguridade Social cada mes: xubilación, viuvez, incapacidade, orfandade e en favor de familiares.', source: 'Seguridade Social' },
    'precio-vivienda': { name: 'Prezo da vivenda', about: 'Variación anual do prezo de compra da vivenda (nova e de segunda man) respecto do mesmo trimestre do ano anterior.', source: 'INE, Índice de prezos de vivenda' },
    'alquiler-fotocasa': { name: 'Aluguer anunciado, segundo o Índice Inmobiliario Fotocasa', about: 'Aluguer medio que se pide nos anuncios de Fotocasa, en euros por metro cadrado ao mes: o que custa hoxe alugar un piso. Non é un dato oficial nin o que se asina no contrato. É a referencia de aluguer desta web; a cifra oficial do Ministerio de Vivenda (SERPAVI) publícase con moito atraso.', source: 'Índice Inmobiliario Fotocasa' },
    'compraventas-vivienda': { name: 'Compravendas de vivendas', about: 'Vivendas que cambian de mans por compravenda cada mes, novas e de segunda man.', source: 'INE, Estatística de transmisións de dereitos da propiedade' },
    'hipotecas-vivienda': { name: 'Hipotecas sobre vivendas', about: 'Número de hipotecas novas sobre vivendas asinadas cada mes.', source: 'INE, Estatística de hipotecas' },
    'edad-emancipacion': { name: 'Idade de emancipación', about: 'Idade media á que a mocidade marcha da casa dos pais.', source: 'Eurostat' },
    'sobrecarga-vivienda': { name: 'Sobrecarga do gasto en vivenda', about: 'Porcentaxe da poboación que vive en fogares onde o custo total da vivenda supera o 40% da renda dispoñible.', source: 'Eurostat' },
    'euribor-12m': { name: 'Euríbor a 12 meses', about: 'Tipo de xuro de referencia da maioría das hipotecas variables en España. Media mensual.', source: 'Banco Central Europeo' },
    'prima-riesgo': { name: 'Prima de risco', about: 'Canto máis ca Alemaña paga España por se endebedar a 10 anos. Media mensual.', source: 'Banco Central Europeo' },
    'bono-10-anos': { name: 'Rendibilidade do bono a 10 anos', about: 'Rendibilidade de mercado da débeda pública española a 10 anos, media mensual: o que lle custa ao Estado endebedarse a longo prazo.', source: 'Eurostat' },
    'tipo-bce': { name: 'Tipo de xuro do BCE', about: 'Tipo da facilidade de depósito, a referencia que usa o Banco Central Europeo para encarecer ou abaratar o diñeiro na zona euro.', source: 'Banco Central Europeo' },
    'poblacion': { name: 'Poboación residente', about: 'Persoas que viven en España ao comezo de cada trimestre.', source: 'INE, Estatística continua de poboación' },
    'esperanza-vida': { name: 'Esperanza de vida ao nacer', about: 'Anos que viviría de media unha persoa nada hoxe se se mantivesen as taxas de mortalidade actuais.', source: 'Eurostat; o último ano, INE' },
    'fecundidad': { name: 'Fecundidade', about: 'Número medio de fillos por muller (indicador conxuntural de fecundidade).', source: 'Eurostat; o último ano, INE' },
    'saldo-migratorio': { name: 'Saldo migratorio', about: 'Persoas que chegan menos persoas que marchan nun ano, por cada 1.000 habitantes.', source: 'Eurostat' },
    'poblacion-nacida-extranjero': { name: 'Poboación nada no estranxeiro', about: 'De cada 100 persoas que viven en España, cantas naceron noutro país, teñan ou non a nacionalidade española.', source: 'INE, Estatística continua de poboación' },
    'riesgo-pobreza': { name: 'Risco de pobreza ou exclusión social (AROPE)', about: 'Porcentaxe da poboación en risco de pobreza, con privación material severa ou que vive en fogares con moi baixa intensidade laboral.', source: 'Eurostat; o último ano, INE' },
    'gini': { name: 'Desigualdade de renda (Gini)', about: 'De 0 (todo o mundo gaña o mesmo) a 100 (unha soa persoa gáñao todo).', source: 'Eurostat; o último ano, INE' },
    'pobreza-infantil': { name: 'Pobreza ou exclusión social infantil', about: 'Porcentaxe de nenos e adolescentes de menos de 18 anos que viven en fogares en risco de pobreza, con privación material severa ou con moi baixa intensidade laboral.', source: 'Eurostat' },
    'brecha-salarial': { name: 'Fenda salarial de xénero', about: 'Canto menos gañan por hora as mulleres ca os homes, de media e sen axustar polo tipo de traballo.', source: 'Eurostat' },
    'abandono-escolar': { name: 'Abandono escolar temperán', about: 'Mozos e mozas de 18 a 24 anos que non remataron a segunda etapa de secundaria e xa non estudan.', source: 'Eurostat; o último ano, Ministerio de Educación' },
    'gasto-sanidad-pib': { name: 'Gasto público en sanidade', about: 'O que gastan as administracións públicas en sanidade, en porcentaxe do PIB.', source: 'Eurostat; os últimos anos, IGAE e INE' },
    'espera-quirurgica-dias': { name: 'Espera para unha operación', about: 'Días que levan esperando, de media, os pacientes pendentes dunha operación na sanidade pública, a 30 de xuño e a 31 de decembro.', source: 'Ministerio de Sanidade, Sistema de información sobre listas de espera do SNS' },
    'renovables': { name: 'Enerxía renovable', about: 'Porcentaxe do consumo final de enerxía que procede de fontes renovables.', source: 'Eurostat' },
    'emisiones-gei': { name: 'Emisións de gases de efecto invernadoiro', about: 'Emisións netas de gases de efecto invernadoiro dentro do país, en toneladas de CO₂ equivalente por habitante.', source: 'Eurostat; o último ano, Ministerio para a Transición Ecolóxica (MITECO)' },
  },
  sube: (c) => `▲ Sobe ${c} nun ano`, baja: (c) => `▼ Baixa ${c} nun ano`, igual: 'Igual ca hai un ano', cola: ' nun ano',
  deficit: (reduce, c) => `O déficit ${reduce ? 'redúcese' : 'amplíase'} ${c} nun ano`,
  puntos: (n, uno) => `${n} ${uno ? 'punto' : 'puntos'}`,
  millones: (u) => `millóns de ${u}`,
  t: {
    inicio: 'Inicio', indicadores50: 'Todos os indicadores', saltar: 'Ir ao contido', actualizado: 'Datos actualizados o', sinFecha: 'Datos oficiais, coa súa fonte',
    leerEs: 'Ler en castelán', otrasLenguas: 'Outras linguas', principal: 'Principal', paginas: 'Páxinas', redes: 'Redes sociais',
    kicker: 'Os datos oficiais de España, en galego',
    lead: 'Paro, crecemento, prezos, débeda, vivenda e máis, directamente das fontes oficiais e actualizado cada día. Cada cifra leva o seu período e a súa fonte, e a web non opina nin atribúe causas.',
    clave: '50 indicadores clave',
    claveLead: 'O cambio compara cada cifra co mesmo período do ano anterior. Un período en amarelo quere dicir que o dato ten máis dun ano: é o último que publicou a fonte.',
    completa: 'A web en castelán ten {n} indicadores, con todas as comunidades autónomas, provincias e concellos:',
    iaT: 'Pregúntalle ao teu asistente de IA', iaP: 'Conecta Claude, ChatGPT, Gemini ou calquera asistente compatible con MCP a estes datos. Responde coa cifra oficial, o período e a ligazón á fonte, na túa lingua.', iaB: 'Como conectalo (en castelán)',
    usaT: 'Usa os datos', usaP: 'Cada serie pódese descargar en CSV ou JSON e reutilizar coa licenza CC BY 4.0, citando ¿Cómo va España? e a fonte orixinal. As gráficas pódense inserir en calquera web.', usaB: 'Datos abertos e API (en castelán)',
    prensaT: 'Para xornalistas e investigadores', prensaP: 'Cada indicador dá o código exacto da serie na fonte (INE, Eurostat, Banco de España, BCE) para que a cifra se poida comprobar. As correccións publícanse nun rexistro público.', prensaB: 'Escríbenos',
    viejo: 'É o último dato que publicou a fonte.', frente: 'fronte a', mediaUe: 'Media da UE:', otroPeriodo: 'non é o mesmo período ca o dato de España',
    desde: 'Desde', espana: 'España', ue: 'UE', y: 'e', aMediaUe: 'media da UE', de: 'de', a: 'a',
    lineaEs: 'Liña continua: España', lineaUe: 'Liña descontinua: media da UE', maximo: 'Máximo', minimo: 'Mínimo',
    ultimos: 'Últimos datos', periodoCol: 'Período', enUnidad: 'En {u}. Serie completa:',
    porCcaa: 'Por comunidade autónoma', ccaaCol: 'Comunidade', suman: 'As comunidades suman o total de España.', ordenadas: 'As comunidades van da cifra máis alta á máis baixa.', provincias: 'As provincias e os concellos están na', paginaEs: 'páxina en castelán',
    fuenteT: 'Fonte e como citala', fuente: 'Fonte', serie: 'Serie', verFuente: 'consúltaa na fonte', cita: 'Cita', via: 'a través de',
    licencia: 'As cifras que recolle ¿Cómo va España? teñen licenza CC BY 4.0. A {es} engade provincias, concellos, as revisións da fonte e como se mide a serie.',
    mas: 'Máis sobre', migas: 'Ruta de navegación',
    enEspana: 'en España', tituloDesc: 'Último dato de España, {p}, coa súa fonte oficial e a comparación coa UE.',
    colInd: 'Indicador', colUlt: 'Último dato', colPer: 'Período', colVar: 'Cambio nun ano', colSen: 'Sentido', colEvo: 'Evolución', colFue: 'Fonte',
    mejor: 'Mellor', peor: 'Peor', sinSentido: 'Nin mellor nin peor',
    descSitio: 'Paro, crecemento, inflación, débeda, vivenda e máis: as estatísticas oficiais de España en galego, actualizadas cada día e co período e a fonte de cada cifra.',
    lema: 'os datos oficiais de España, claros e con fonte',
    sobre: 'Unha auditoría pública de España con datos oficiais. Cada cifra leva o seu período, a súa fonte e o código exacto da serie, para que calquera a poida comprobar. Sen opinións nin causas atribuídas.',
    contacto: 'Prensa, ideas ou colaboración:', webEs: 'En castelán (web completa)', masInd: 'Máis de 550 indicadores', terr: 'Todas as comunidades, provincias e concellos', abiertos: 'Datos abertos e API (CSV, JSON)', metodo: 'Metodoloxía e fontes', apoya: 'Apoia esta web', mcp: 'Para asistentes de IA (MCP)',
    legal: 'Fontes: INE, Eurostat, Banco de España, BCE, Seguridade Social, SEPE, ministerios e outros organismos oficiais. O que recolle esta web ten licenza CC BY 4.0; os datos orixinais, as condicións de cada fonte.',
    hecho: 'Unha web de',
  },
};

// ——— Euskera ———
const EU: Def = {
  code: 'eu', nombre: 'Euskara', enLengua: 'Euskaraz', sitio: 'Nola dabil Espainia?', locale: 'eu_ES', ruta: 'adierazlea',
  meses: EU_MES, periodo: periodoEu, antiguo: (p) => `Datua: ${p}`, ccaa: CCAA_EU, pctDelante: true,
  grupos: {
    jobs: { name: 'Lana eta soldatak', lead: 'Langabezia, enplegua eta irabaziak.' },
    economy: { name: 'Ekonomia', lead: 'Hazkundea, ekoizpena eta munduko gainerako herrialdeekiko merkataritza.' },
    prices: { name: 'Prezioak', lead: 'Inflazioa eta gauzek zenbat balio duten.' },
    'public-finances': { name: 'Kontu publikoak', lead: 'Zorra, defizita, zergak eta pentsioak.' },
    housing: { name: 'Etxebizitza', lead: 'Erosteko prezioak, alokairuak eta etxebizitza bat lortzeak zenbat kostatzen duen.' },
    markets: { name: 'Interes-tasak eta merkatuak', lead: 'Familiei eta Estatuari zorpetzeak zenbat kostatzen zaien.' },
    population: { name: 'Biztanleria', lead: 'Zenbat jende bizi den Espainian, zenbat urte bizi den eta nor etortzen den.' },
    inequality: { name: 'Pobrezia eta desberdintasuna', lead: 'Nor geratzen den atzean eta nola banatzen den errenta.' },
    services: { name: 'Hezkuntza eta osasuna', lead: 'Eskolak, ospitaleak eta Estatuak haietan gastatzen duena.' },
    energy: { name: 'Energia eta klima', lead: 'Berriztagarriak eta isuriak.' },
  },
  unidades: { 'personas': 'pertsona', '€/mes': '€/hilean', 'UE = 100': 'EB = 100', 'miles de millones €': 'mila milioi €', '% del PIB': 'BPGaren gainean', '€/litro': '€/litroko', 'pensiones': 'pentsio', '€/m² al mes': '€/m² hilean', 'viviendas': 'etxebizitza', 'hipotecas': 'hipoteka', 'años': 'urte', 'puntos básicos': 'oinarrizko puntu', 'hijos': 'seme-alaba emakumeko', 'por 1.000 habitantes': '1.000 biztanleko', '% de la población': 'biztanleriaren gainean', 'puntos': 'puntu', 'días': 'egun', 'toneladas por habitante': 'tona biztanleko' },
  ind: {
    'tasa-paro': { name: 'Langabezia-tasa', about: 'Biztanleria aktiboaren (lan egiten duten edo lana bilatzen duten pertsonen) zer ehunekok ez duen lanik. Langabearen definizioa zorrotzagoa egin zen 2001ean; beraz, aurreko zifrak ezin dira zuzenean alderatu.', source: 'INE, Biztanleria Aktiboaren Inkesta (EPA)' },
    'tasa-paro-juvenil': { name: 'Gazteen langabezia (25 urtetik beherakoak)', about: 'Biztanleria aktiboko 25 urtetik beherakoen artean, lana bilatzen ari diren eta lanik ez dutenen ehunekoa.', source: 'INE, Biztanleria Aktiboaren Inkesta (EPA)' },
    'afiliados-ss': { name: 'Gizarte Segurantzako afiliatuak', about: 'Hilabeteko egun bakoitzean Gizarte Segurantzan alta emanda dauden pertsonen batez bestekoa, erregimen guztietan. Enpleguaren hileko erreferentziazko zifra da.', source: 'Inklusio, Gizarte Segurantza eta Migrazio Ministerioa' },
    'paro-registrado': { name: 'Erregistratutako langabezia', about: 'Enplegu-bulego publikoetan lan-eskatzaile gisa izena emanda dauden eta lanik ez duten pertsonak. Langabezia-tasaz bestelakoa da, hura inkesta batetik ateratzen baita.', source: 'SEPE, Estatuko Enplegu Zerbitzu Publikoa' },
    'tasa-empleo': { name: 'Enplegu-tasa (20 eta 64 urte bitartekoak)', about: '20 eta 64 urte bitarteko pertsonen artean lana dutenen ehunekoa.', source: 'Eurostat' },
    'temporalidad': { name: 'Behin-behinekotasuna', about: '15 eta 64 urte bitarteko soldatapekoen artean aldi baterako kontratua dutenen ehunekoa.', source: 'Eurostat' },
    'salario-medio': { name: 'Urteko batez besteko soldata', about: 'Langile bakoitzak urtebetean irabazten duen batez besteko soldata gordina, zergen eta kotizazioen aurretik. Inkesta oso berandu argitaratzen da; gaztelaniazko orrian soldaten zifra berriagoak daude.', source: 'INE, Soldata Egituraren Urteko Inkesta' },
    'salario-minimo': { name: 'Gutxieneko soldata', about: 'Lanbide arteko gutxieneko hileko soldata, urtean 14 ordainalditan.', source: 'Lan Ministerioa eta Estatuko Aldizkari Ofiziala (BOE)' },
    'pib-variacion-anual': { name: 'BPGaren hazkundea', about: 'Ekonomia zenbat hazi den aurreko urteko hiruhileko berarekin alderatuta, inflazioa kenduta. Urtaroko eta egutegiko efektuak zuzenduta.', source: 'INE, Hiruhileko Kontabilitate Nazionala' },
    'pib-per-capita': { name: 'Biztanleko BPG', about: 'Ekonomiak urtebetean ekoizten duena zati egoiliar kopurua, prezio korronteetan.', source: 'Eurostat; azken urtea, INE' },
    'productividad-hora': { name: 'Lan-orduko produktibitatea', about: 'Lan-orduko BPG, erosahalmenaren parekotasunean, EBko batez bestekoarekin alderatuta (100).', source: 'Eurostat' },
    'produccion-industrial': { name: 'Industria-ekoizpena, urteko aldakuntza', about: 'Industriaren ekoizpenaren aldakuntza (eraikuntza kanpo) aurreko urteko hilabete berarekin alderatuta, egutegiko efektuak zuzenduta.', source: 'INE, Industria Ekoizpenaren Indizea' },
    'balanza-cuenta-corriente': { name: 'Kontu korrontearen saldoa (azken 12 hilabeteak)', about: 'Espainiak munduko gainerako herrialdeetatik jaso duena ken haiei ordaindu diena azken hamabi hilabeteetan, ondasun, zerbitzu (turismoa barne), errenta eta transferentziengatik. Zifra positiboak esan nahi du herrialdeak munduko gainerakoei maileguan ematen diela.', source: 'Espainiako Bankua, ordainketa-balantza' },
    'gasto-id-pib': { name: 'I+G gastua', about: 'Enpresek, unibertsitateek eta administrazioek ikerketan eta garapenean egiten duten gastua.', source: 'Eurostat; azken urtea, INE' },
    'ipc-general': { name: 'Inflazioa (KPI)', about: 'Prezioak zenbat igo diren aurreko urteko hilabete berarekin alderatuta. EBko batez bestekoa indize harmonizatua da (KPIH).', source: 'INE, Kontsumoko Prezioen Indizea' },
    'ipc-subyacente': { name: 'Azpiko inflazioa', about: 'Prezioen urteko igoera, elikagai freskoak eta energia kanpo utzita, horiek baitira gehien aldatzen direnak. Inflazioaren oinarrizko joera erakusten du.', source: 'INE, Kontsumoko Prezioen Indizea' },
    'ipc-grupo-alimentos': { name: 'Elikagaien prezioak', about: 'KPIko «Elikagaiak eta alkoholik gabeko edariak» taldeko prezioen urteko aldakuntza.', source: 'INE, Kontsumoko Prezioen Indizea' },
    'gasolina-95': { name: '95 gasolina', about: '95 oktanoko gasolinaren batez besteko prezioa hornigailuan, zergak barne, astelehenero.', source: 'Europako Batzordea, Weekly Oil Bulletin' },
    'precios-industriales': { name: 'Industria-prezioak, urteko aldakuntza', about: 'Industriak Espainian bere produktuak saltzen dituen prezioen urteko aldakuntza, fabrikatik irtetean eta zergen aurretik. Askotan aurreratzen dute geroago kontsumoko prezioetara iristen denaren zati bat.', source: 'INE, Industria Prezioen Indizea' },
    'deuda-pib': { name: 'Zor publikoa', about: 'Administrazio publiko guztiek zor dutena, herrialdeak urtebetean ekoizten duenaren ehuneko gisa.', source: 'Espainiako Bankua, Gehiegizko Defizitaren Prozeduraren araberako zorra' },
    'deficit-pib': { name: 'Defizit publikoa', about: 'Administrazio publikoek urtebetean jasotzen dutenaren eta gastatzen dutenaren arteko aldea. Zifra negatiboak defizita esan nahi du.', source: 'Eurostat; azken urtea, IGAE (Estatuko Administrazioaren Kontu-hartzailetza Nagusia)' },
    'gasto-publico-pib': { name: 'Gastu publikoa', about: 'Administrazio publikoek urtebetean gastatzen duten guztia, BPGaren ehuneko gisa.', source: 'Eurostat; azken urtea, IGAE' },
    'ingresos-publicos-pib': { name: 'Diru-sarrera publikoak', about: 'Administrazio publikoek urtebetean jasotzen duten guztia (zergak, gizarte-kotizazioak eta beste diru-sarrera batzuk), BPGaren ehuneko gisa.', source: 'Eurostat; azken urtea, IGAE' },
    'presion-fiscal': { name: 'Zerga-presioa', about: 'Administrazio publikoek biltzen dituzten zergak eta gizarte-kotizazioak, BPGaren ehuneko gisa.', source: 'Eurostat' },
    'pension-media': { name: 'Batez besteko pentsioa', about: 'Kotizazio-pentsio guztien hileko batez besteko zenbatekoa.', source: 'Gizarte Segurantza' },
    'pensiones-numero': { name: 'Kotizazio-pentsioak', about: 'Gizarte Segurantzak hilero ordaintzen dituen kotizazio-pentsioen kopurua: erretiroa, alarguntasuna, ezintasuna, zurztasuna eta senideen aldekoak.', source: 'Gizarte Segurantza' },
    'precio-vivienda': { name: 'Etxebizitzaren prezioa', about: 'Etxebizitzaren erosketa-prezioaren urteko aldakuntza (berria eta bigarren eskukoa), aurreko urteko hiruhileko berarekin alderatuta.', source: 'INE, Etxebizitzaren Prezioen Indizea' },
    'alquiler-fotocasa': { name: 'Iragarritako alokairua, Fotocasa Higiezinen Indizearen arabera', about: 'Fotocasako iragarkietan eskatzen den batez besteko alokairua, euro metro koadroko eta hileko: gaur egun pisu bat alokatzeak zenbat balio duen. Ez da datu ofiziala, ezta kontratuan sinatzen dena ere. Webgune honen alokairuko erreferentzia da; Etxebizitza Ministerioaren zifra ofiziala (SERPAVI) oso berandu argitaratzen da.', source: 'Fotocasa Higiezinen Indizea' },
    'compraventas-vivienda': { name: 'Etxebizitzen salerosketak', about: 'Hilero salerosketa bidez jabez aldatzen diren etxebizitzak, berriak eta bigarren eskukoak.', source: 'INE, Jabetza Eskubideen Eskualdaketen Estatistika' },
    'hipotecas-vivienda': { name: 'Etxebizitzen hipotekak', about: 'Hilero etxebizitzen gainean sinatzen diren hipoteka berrien kopurua.', source: 'INE, Hipoteken Estatistika' },
    'edad-emancipacion': { name: 'Emantzipazio-adina', about: 'Gazteek gurasoen etxetik alde egiten duten batez besteko adina.', source: 'Eurostat' },
    'sobrecarga-vivienda': { name: 'Etxebizitza-gastuaren gainkarga', about: 'Etxebizitzaren kostu osoa errenta erabilgarriaren % 40tik gorakoa den etxeetan bizi den biztanleriaren ehunekoa.', source: 'Eurostat' },
    'euribor-12m': { name: '12 hilabeteko Euriborra', about: 'Espainiako hipoteka aldakor gehienen erreferentziazko interes-tasa. Hileko batez bestekoa.', source: 'Europako Banku Zentrala' },
    'prima-riesgo': { name: 'Arrisku-prima', about: 'Espainiak Alemaniak baino zenbat gehiago ordaintzen duen 10 urterako zorpetzeko. Hileko batez bestekoa.', source: 'Europako Banku Zentrala' },
    'bono-10-anos': { name: '10 urteko bonuaren errentagarritasuna', about: 'Espainiako 10 urteko zor publikoaren merkatuko errentagarritasuna, hileko batez bestekoa: Estatuari epe luzera zorpetzeak zenbat kostatzen zaion.', source: 'Eurostat' },
    'tipo-bce': { name: 'EBZren interes-tasa', about: 'Gordailu-erraztasunaren tasa, Europako Banku Zentralak euroguneko dirua garestitzeko edo merkatzeko erabiltzen duen erreferentzia.', source: 'Europako Banku Zentrala' },
    'poblacion': { name: 'Biztanleria egoiliarra', about: 'Hiruhileko bakoitzaren hasieran Espainian bizi diren pertsonak.', source: 'INE, Biztanleriaren Etengabeko Estatistika' },
    'esperanza-vida': { name: 'Jaiotzako bizi-itxaropena', about: 'Gaur jaiotako pertsona batek batez beste biziko lituzkeen urteak, egungo heriotza-tasek berdin jarraituko balute.', source: 'Eurostat; azken urtea, INE' },
    'fecundidad': { name: 'Ugalkortasuna', about: 'Emakume bakoitzeko batez besteko seme-alaba kopurua (ugalkortasun-adierazle konjunturala).', source: 'Eurostat; azken urtea, INE' },
    'saldo-migratorio': { name: 'Migrazio-saldoa', about: 'Urtebetean etortzen diren pertsonak ken joaten direnak, 1.000 biztanleko.', source: 'Eurostat' },
    'poblacion-nacida-extranjero': { name: 'Atzerrian jaiotako biztanleria', about: 'Espainian bizi diren 100 pertsonatik zenbat jaio diren beste herrialde batean, Espainiako nazionalitatea izan zein ez.', source: 'INE, Biztanleriaren Etengabeko Estatistika' },
    'riesgo-pobreza': { name: 'Pobrezia- edo gizarte-bazterketa arriskua (AROPE)', about: 'Pobrezia-arriskuan dagoen, gabezia material larria duen edo lan-intentsitate oso txikiko etxeetan bizi den biztanleriaren ehunekoa.', source: 'Eurostat; azken urtea, INE' },
    'gini': { name: 'Errenta-desberdintasuna (Gini)', about: '0tik (denek berdin irabazten dute) 100era (pertsona bakar batek irabazten du dena).', source: 'Eurostat; azken urtea, INE' },
    'pobreza-infantil': { name: 'Haurren pobrezia edo gizarte-bazterketa', about: 'Pobrezia-arriskuan, gabezia material larrian edo lan-intentsitate oso txikiko etxeetan bizi diren 18 urtetik beherako haur eta nerabeen ehunekoa.', source: 'Eurostat' },
    'brecha-salarial': { name: 'Soldata-arrakala generoaren arabera', about: 'Emakumeek gizonek baino zenbat gutxiago irabazten duten orduko, batez beste eta lan motaren arabera doitu gabe.', source: 'Eurostat' },
    'abandono-escolar': { name: 'Eskola-uzte goiztiarra', about: 'Bigarren hezkuntzako bigarren etapa amaitu ez duten eta jada ikasten ari ez diren 18 eta 24 urte bitarteko gazteak.', source: 'Eurostat; azken urtea, Hezkuntza Ministerioa' },
    'gasto-sanidad-pib': { name: 'Osasunerako gastu publikoa', about: 'Administrazio publikoek osasunean gastatzen dutena, BPGaren ehuneko gisa.', source: 'Eurostat; azken urteak, IGAE eta INE' },
    'espera-quirurgica-dias': { name: 'Ebakuntza baten zain', about: 'Osasun publikoan ebakuntza baten zain dauden pazienteek batez beste zenbat egun daramatzaten zain, ekainaren 30ean eta abenduaren 31n.', source: 'Osasun Ministerioa, OSNko Itxaron Zerrenden Informazio Sistema' },
    'renovables': { name: 'Energia berriztagarria', about: 'Azken energia-kontsumoaren zer ehuneko datorren iturri berriztagarrietatik.', source: 'Eurostat' },
    'emisiones-gei': { name: 'Berotegi-efektuko gasen isuriak', about: 'Herrialdearen barruko berotegi-efektuko gasen isuri garbiak, CO₂ baliokidearen tonatan biztanleko.', source: 'Eurostat; azken urtea, Trantsizio Ekologikorako Ministerioa (MITECO)' },
  },
  sube: (c) => `▲ Gora: ${c} urtebetean`, baja: (c) => `▼ Behera: ${c} urtebetean`, igual: 'Berdin urtebetean', cola: ' urtebetean',
  deficit: (reduce, c) => `Defizita ${reduce ? 'txikitu' : 'handitu'} da: ${c} urtebetean`,
  puntos: (n) => `${n} puntu`,
  millones: (u) => `milioi ${u}`,
  t: {
    inicio: 'Hasiera', indicadores50: 'Adierazle guztiak', saltar: 'Joan edukira', actualizado: 'Datuak eguneratuta:', sinFecha: 'Datu ofizialak, iturriarekin',
    leerEs: 'Gaztelaniaz irakurri', otrasLenguas: 'Beste hizkuntza batzuk', principal: 'Nagusia', paginas: 'Orriak', redes: 'Sare sozialak',
    kicker: 'Espainiako datu ofizialak, euskaraz',
    lead: 'Langabezia, hazkundea, prezioak, zorra, etxebizitza eta gehiago, iturri ofizialetatik zuzenean eta egunero eguneratuta. Zifra bakoitzak bere aldia eta iturria ditu, eta webguneak ez du iritzirik ematen ezta kausarik egozten ere.',
    clave: '50 adierazle nagusi',
    claveLead: 'Aldaketak zifra bakoitza aurreko urteko aldi berarekin alderatzen du. Aldia horiz badago, datuak urtebete baino gehiago ditu: iturriak argitaratu duen azkena da.',
    completa: 'Gaztelaniazko webguneak {n} adierazle ditu, autonomia-erkidego, probintzia eta udalerri guztiekin:',
    iaT: 'Galdetu zure AA laguntzaileari', iaP: 'Konektatu Claude, ChatGPT, Gemini edo MCP onartzen duen edozein laguntzaile datu hauetara. Zifra ofizialarekin, aldiarekin eta iturriaren estekarekin erantzuten du, zure hizkuntzan.', iaB: 'Nola konektatu (gaztelaniaz)',
    usaT: 'Erabili datuak', usaP: 'Serie bakoitza CSV edo JSON formatuan deskargatu eta CC BY 4.0 lizentziarekin berrerabil daiteke, ¿Cómo va España? eta jatorrizko iturria aipatuta. Grafikoak edozein webgunetan txerta daitezke.', usaB: 'Datu irekiak eta APIa (gaztelaniaz)',
    prensaT: 'Kazetari eta ikertzaileentzat', prensaP: 'Adierazle bakoitzak iturriko seriearen kode zehatza ematen du (INE, Eurostat, Espainiako Bankua, EBZ), zifra egiaztatu ahal izateko. Zuzenketak erregistro publiko batean argitaratzen dira.', prensaB: 'Idatzi iezaguzu',
    viejo: 'Iturriak argitaratu duen azken datua da.', frente: 'honekin alderatuta:', mediaUe: 'EBko batez bestekoa:', otroPeriodo: 'ez da Espainiako datuaren aldi bera',
    desde: 'Noiztik:', espana: 'Espainia', ue: 'EB', y: 'eta', aMediaUe: 'EBko batez bestekoa', de: '', a: '–',
    lineaEs: 'Lerro jarraitua: Espainia', lineaUe: 'Marra etena: EBko batez bestekoa', maximo: 'Gehienezkoa', minimo: 'Gutxienekoa',
    ultimos: 'Azken datuak', periodoCol: 'Aldia', enUnidad: 'Unitatea: {u}. Serie osoa:',
    porCcaa: 'Autonomia-erkidegoka', ccaaCol: 'Erkidegoa', suman: 'Erkidegoen batura Espainiako guztizkoa da.', ordenadas: 'Erkidegoak zifra handienetik txikienera daude.', provincias: 'Probintziak eta udalerriak:', paginaEs: 'gaztelaniazko orria',
    fuenteT: 'Iturria eta nola aipatu', fuente: 'Iturria', serie: 'Seriea', verFuente: 'ikusi iturrian', cita: 'Aipatu', via: 'honen bidez:',
    licencia: '¿Cómo va España? webguneak biltzen dituen zifrek CC BY 4.0 lizentzia dute. Probintziak, udalerriak, iturriaren berrikuspenak eta seriea nola neurtzen den: {es}.',
    mas: 'Gehiago:', migas: 'Nabigazio-bidea',
    enEspana: 'Espainian', tituloDesc: 'Espainiako azken datua ({p}), iturri ofizialarekin eta EBrekiko alderaketarekin.',
    colInd: 'Adierazlea', colUlt: 'Azken datua', colPer: 'Aldia', colVar: 'Urteko aldaketa', colSen: 'Norabidea', colEvo: 'Bilakaera', colFue: 'Iturria',
    mejor: 'Hobera', peor: 'Okerrera', sinSentido: 'Ez hobera ez okerrera',
    descSitio: 'Langabezia, hazkundea, inflazioa, zorra, etxebizitza eta gehiago: Espainiako estatistika ofizialak euskaraz, egunero eguneratuta, zifra bakoitzaren aldiarekin eta iturriarekin.',
    lema: 'Espainiako datu ofizialak, argi eta iturriarekin',
    sobre: 'Espainiaren ikuskapen publikoa, datu ofizialekin. Zifra bakoitzak bere aldia, iturria eta seriearen kode zehatza ditu, edonork egiaztatu ahal izateko. Iritzirik gabe eta kausarik egotzi gabe.',
    contacto: 'Prentsa, ideiak edo lankidetza:', webEs: 'Gaztelaniaz (webgune osoa)', masInd: '550 adierazle baino gehiago', terr: 'Erkidego, probintzia eta udalerri guztiak', abiertos: 'Datu irekiak eta APIa (CSV, JSON)', metodo: 'Metodologia eta iturriak', apoya: 'Lagundu webgune honi', mcp: 'AA laguntzaileentzat (MCP)',
    legal: 'Iturriak: INE, Eurostat, Espainiako Bankua, EBZ, Gizarte Segurantza, SEPE, ministerioak eta beste erakunde ofizial batzuk. Webgune honek biltzen duenak CC BY 4.0 lizentzia du; jatorrizko datuek, iturri bakoitzaren baldintzak.',
    hecho: 'Egilea:',
  },
};

export const DEFS: Record<Lengua, Def> = { ca: CA, gl: GL, eu: EU };
// El resto del catálogo, con su nombre y su explicación de src/i18n (la fuente y su código, los de la ficha en español).
for (const l of LENGUAS) for (const [id, f] of Object.entries(TRAD)) if (!DEFS[l].ind[id]) DEFS[l].ind[id] = { name: f[l][0], about: f[l][1] };
export const def = (l: Lengua) => DEFS[l];

/** Los mismos 50 indicadores y grupos que /en/ (EN_GROUPS). */
export const IDS_LENGUAS = EN_GROUPS.flatMap((g) => g.ids);
/** Todos los indicadores con ficha en las tres lenguas: los 50 y los traducidos en src/i18n. */
export const IDS_FICHAS = Object.keys(DEFS.ca.ind).filter((id) => LENGUAS.every((l) => DEFS[l].ind[id]));
export const gruposDe = (l: Lengua) => EN_GROUPS.map((g) => ({ slug: g.slug, ids: g.ids, ...DEFS[l].grupos[g.slug] }));

export const portadaHref = (l: Lengua) => `/${l}/`;
export const fichaHref = (l: Lengua, id: string) => `/${l}/${DEFS[l].ruta}/${id}/`;
/** Las páginas equivalentes en las tres lenguas (para hreflang): `id` vacío, la portada. */
export function hrefsLenguas(id?: string): Record<Lengua, string> | undefined {
  if (id && !IDS_FICHAS.includes(id)) return undefined;
  return Object.fromEntries(LENGUAS.map((l) => [l, id ? fichaHref(l, id) : portadaHref(l)])) as Record<Lengua, string>;
}

export const unidad = (l: Lengua, unit: string) => DEFS[l].unidades[unit] ?? unidadEn(l, unit);
export const num = (v: number, dec = 1) => fmtNumber(v, dec);
const esPct = (unit: string) => unit === '%' || unit.startsWith('% ');

/** La cifra partida en trozos para pintarla grande: «10,2» + «%», o en euskera «%» + «10,2». `unit` es la unidad en español. */
export function partes(l: Lengua, v: number, unit: string, dec = 1): { antes: string; num: string; despues: string } {
  const d = DEFS[l], n = num(v, dec);
  if (unit === '%') return d.pctDelante ? { antes: '% ', num: n, despues: '' } : { antes: '', num: n, despues: '%' };
  if (esPct(unit)) return d.pctDelante ? { antes: '% ', num: n, despues: ` ${unidad(l, unit)}` } : { antes: '', num: n, despues: unidad(l, unit) };
  return { antes: '', num: n, despues: ` ${unidad(l, unit)}` };
}
/** La cifra con su unidad en una línea: «10,2%», «% 10,2», «21.874.500 persones». */
export function valor(l: Lengua, v: number, unit: string, dec = 1): string {
  const p = partes(l, v, unit, dec);
  return `${p.antes}${p.num}${p.despues}`.trim();
}
/** Solo el número con el signo del tanto por ciento (sin la coletilla «del PIB»), para la gráfica y las tablas. */
export function corto(l: Lengua, v: number, unit: string, dec = 1): string {
  const n = num(v, dec);
  if (!esPct(unit)) return n;
  return DEFS[l].pctDelante ? `% ${n}` : `${n}%`;
}

/** El periodo como en la etiqueta de la web: si acabó hace más de un año, en amarillo y con «Dada de 2024». */
export function etiqueta(l: Lengua, t: string, moment?: string): { text: string; old: boolean } {
  const old = datoAntiguo(t);
  const p = DEFS[l].periodo(t, moment);
  return { text: old ? DEFS[l].antiguo(p) : p, old };
}

export interface DeltaL { text: string; dir: 'up' | 'down' | 'flat'; tone: 'good' | 'bad' | 'neutral'; ref: string }

/** El cambio en un año con el mismo cálculo que la ficha en español (computeDelta), dicho en cada lengua. */
export function delta(l: Lengua, points: Point[], i: { id: string; unit: string; decimals?: number; better?: string; delta?: string; moment?: string }): DeltaL | null {
  const d = computeDelta(points, i);
  const prev = yearAgo(points, i.id);
  if (!d || !prev) return null;
  const D = DEFS[l];
  const last = points[points.length - 1];
  const mode = i.delta ?? (i.unit === '%' ? 'pp' : 'pct');
  const dec = i.decimals ?? 1;
  const ref = D.periodo(prev.t, i.moment, true);
  if (d.dir === 'flat') return { text: D.igual, dir: 'flat', tone: 'neutral', ref };
  const diff = mode === 'pp' ? Math.abs(last.v - prev.v) : Math.abs((last.v - prev.v) / Math.abs(prev.v)) * 100;
  const cant = mode === 'pp' ? D.puntos(num(diff, Math.min(dec, 2)), diff === 1) : D.pctDelante ? `% ${num(diff, 1)}` : `${num(diff, 1)}%`;
  if (i.id.startsWith('deficit-') && last.v < 0 && prev.v < 0) return { text: D.deficit(d.dir === 'up', cant), dir: d.dir, tone: d.tone, ref };
  return { text: d.dir === 'up' ? D.sube(cant) : D.baja(cant), dir: d.dir, tone: d.tone, ref };
}

/** Nombre de una comunidad autónoma en la lengua (por su código del INE), o el de la fuente si no se conoce. */
export const ccaaNombre = (l: Lengua, code: string | undefined, name: string) => (code && DEFS[l].ccaa[code.padStart(2, '0').slice(-2)]) || name;
