// /gobierno/sueldos/ en inglés, catalán, gallego y euskera. Traducción a mano de src/pages/gobierno/sueldos/index.astro.
// Los cargos van por su id (data/gobierno/sueldos-cargos.json) y las notas de la fuente, por su texto en español: si
// cambia una, la página la enseña en español (lang="es") y la prueba de traducciones avisa.
import type { Idioma } from '../unidades';
import { gobiernoHref } from './gobierno';

type Cuatro = [string, string, string, string];
const K: Record<Idioma, 0 | 1 | 2 | 3> = { en: 0, ca: 1, gl: 2, eu: 3 };
export const RUTA_SUELDOS: Cuatro = ['salaries', 'sous', 'soldos', 'soldatak'];
export const sueldosHref = (l: Idioma) => `${gobiernoHref(l)}${RUTA_SUELDOS[K[l]]}/`;

/** Cada cargo del Estado por su id. */
export const CARGOS: Record<string, Cuatro> = {
  'presidente-gobierno': ['Prime Minister', 'President del Govern', 'Presidente do Goberno', 'Gobernuko presidentea'],
  'vicepresidente-gobierno': ['Deputy Prime Minister', 'Vicepresident del Govern', 'Vicepresidente do Goberno', 'Gobernuko presidenteordea'],
  'secretario-estado': ['Secretary of State', 'Secretari d\'Estat', 'Secretario de Estado', 'Estatu-idazkaria'],
  'ministro': ['Minister', 'Ministre', 'Ministro', 'Ministroa'],
  'subsecretario': ['Undersecretary', 'Sotssecretari', 'Subsecretario', 'Idazkariordea'],
  'director-general': ['Director-General', 'Director general', 'Director xeral', 'Zuzendari nagusia'],
};

/** Notas de la fuente, por su texto en español. */
export const NOTAS_SUELDOS: Record<string, Cuatro> = {
  'Sueldo bruto anual del puesto, sin antigüedad (trienios). El presidente, los vicepresidentes y los ministros cobran una cantidad fija en doce pagas; los demás altos cargos, sueldo y complementos en doce pagas y dos extra.': [
    'Gross annual pay of the post, without seniority (three-year increments). The Prime Minister, deputy prime ministers and ministers are paid a fixed amount in twelve payments; other senior officials get a salary and supplements in twelve payments plus two extra ones.',
    'Sou brut anual del lloc, sense antiguitat (triennis). El president, els vicepresidents i els ministres cobren una quantitat fixa en dotze pagues; els altres alts càrrecs, sou i complements en dotze pagues i dues d\'extra.',
    'Soldo bruto anual do posto, sen antigüidade (trienios). O presidente, os vicepresidentes e os ministros cobran unha cantidade fixa en doce pagas; os demais altos cargos, soldo e complementos en doce pagas e dúas extra.',
    'Postuaren urteko soldata gordina, antzinatasunik gabe (hirurtekoak). Presidenteak, presidenteordeek eta ministroek kopuru finko bat kobratzen dute hamabi ordainsaritan; gainerako goi-karguek, soldata eta osagarriak hamabi ordainsaritan eta bi apartekotan.',
  ],
  'Sueldo bruto anual del cargo, sin antigüedad. Cada comunidad lo reparte en 12 o 14 pagas; la cifra es el total del año. Ceuta y Melilla no se incluyen.': [
    'Gross annual pay of the post, without seniority. Each region spreads it over 12 or 14 payments; the figure is the total for the year. Ceuta and Melilla are not included.',
    'Sou brut anual del càrrec, sense antiguitat. Cada comunitat el reparteix en 12 o 14 pagues; la xifra és el total de l\'any. Ceuta i Melilla no s\'hi inclouen.',
    'Soldo bruto anual do cargo, sen antigüidade. Cada comunidade repárteo en 12 ou 14 pagas; a cifra é o total do ano. Ceuta e Melilla non se inclúen.',
    'Karguaren urteko soldata gordina, antzinatasunik gabe. Erkidego bakoitzak 12 edo 14 ordainsaritan banatzen du; zifra urte osoko guztizkoa da. Ceuta eta Melilla ez daude barne.',
  ],
  'Congelado por decisión de la presidenta; los consejeros cobran más (124.851,84 €).': [
    'Frozen by decision of the regional president; regional ministers earn more (€124,851.84).',
    'Congelat per decisió de la presidenta; els consellers cobren més (124.851,84 €).',
    'Conxelado por decisión da presidenta; os conselleiros cobran máis (124.851,84 €).',
    'Presidentearen erabakiz izoztua; kontseilariek gehiago kobratzen dute (124.851,84 €).',
  ],
  'El presidente cobra lo mismo que un consejero.': [
    'The regional president earns the same as a regional minister.',
    'El president cobra el mateix que un conseller.',
    'O presidente cobra o mesmo ca un conselleiro.',
    'Presidenteak kontseilari batek beste kobratzen du.',
  ],
};
export const notaSueldo = (l: Idioma, es?: string | null) => (es ? NOTAS_SUELDOS[es]?.[K[l]] ?? null : null);

export type TextosSueldos = {
  title: string; description: string; gobierno: string; kicker: string; h1: string; lead: string;
  tuAyto: string; busca: string; escribe: string; nota: string; masMenos: string;
  salMedio: string; salMedioCol: string; salMinimo: string; cargo: string; alAno: string; pagas: string; nPagas: string; veces: string; periodo: string;
  diputado: string; diputadoNota: string; alcaldeMedia: string;
  fuenteEstado: string; fuenteCongreso: string; fuenteResto: string;
  presidentes: string; presidentesNota: string; comunidad: string; fuente: string; sinCifra: string; fuenteAuto: string; mcp: string;
  // En el navegador
  cobro: string; cobroProv: string; noCobra: string; igual: string; mas: string; menos: string; ficha: string; ninguno: string;
};

export const SUELDOS_UI: Record<Idioma, TextosSueldos> = {
  en: {
    title: 'Salaries of public office holders: Prime Minister, ministers, MPs, regional presidents and mayors',
    description: 'What the Prime Minister ({pres} a year in {periodo}), ministers, secretaries of state, members of parliament and the mayor of each municipality earn, compared with the average wage, and the pay of regional presidents. Official sources: Treasury, Congress, Civil Service and each region.',
    gobierno: 'Government', kicker: 'Salaries', h1: 'How much public office holders earn',
    lead: 'The gross annual salary set by law for each post, compared with the average wage in Spain. Nobody\'s name: it is the pay of the post.',
    tuAyto: 'Your town hall', busca: 'Find your municipality', escribe: 'Type the name',
    nota: 'What the mayor was paid in {t}, according to the ISPA of the Civil Service (each town hall reports it). The average of those working full time is {media}.',
    masMenos: 'Who earns the most and the least →',
    salMedio: 'Average gross wage per year', salMedioCol: 'Average wage', salMinimo: 'Minimum wage per year', cargo: 'Post', alAno: 'Per year', pagas: 'Payments', nPagas: '{n} payments', veces: '{x} times', periodo: 'Period',
    diputado: 'Member of parliament', diputadoNota: 'plus an allowance for expenses', alcaldeMedia: 'Full-time mayor (average)',
    fuenteEstado: 'Government and senior officials: <a href="{url}" rel="noopener">Ministry of Finance, pay scales for {periodo}</a>.',
    fuenteCongreso: 'Members of parliament: <a href="{url}" rel="noopener">Congress</a>, constitutional allowance of {asig} a month in {pagas} payments; on top of that they receive a tax-free allowance for expenses of {resto} a month ({madrid} for those elected for Madrid), and supplements if they hold a post (the Speaker of Congress, {mesa} more a month plus representation expenses).',
    fuenteResto: 'Mayors: Civil Service, ISPA. Average wage: INE.',
    presidentes: 'Regional presidents',
    presidentesNota: 'Each region sets the pay of its president in its budget law, in a government agreement or on its transparency portal. {mas} of the {n} with a published figure earn more than the Prime Minister ({pres}).',
    comunidad: 'Region', fuente: 'source', sinCifra: 'No official figure published',
    fuenteAuto: 'Each figure is the one in the law or portal linked (in Spanish). Checked on {fecha}.',
    mcp: 'The same data, in the <a href="/mcp/">MCP server</a> (tool <code>gobierno</code>, <code>ver: "sueldos"</code>).',
    cobro: 'The mayor of {m} was paid', cobroProv: 'The mayor of {m} ({p}) was paid', noCobra: 'Is not paid a salary by the town hall: works neither full time nor part time for it.',
    igual: 'The same as the average of full-time mayors ({media}).', mas: '{d}% more than the average of full-time mayors ({media}).', menos: '{d}% less than the average of full-time mayors ({media}).',
    ficha: '{m} page →', ninguno: 'No municipality with that name has data.',
  },
  ca: {
    title: 'Sous dels càrrecs públics: president, ministres, diputats, presidents autonòmics i alcaldes',
    description: 'El que cobren el president del Govern ({pres} l\'any el {periodo}), els ministres, els secretaris d\'Estat, els diputats i l\'alcalde de cada municipi, davant del salari mitjà, i el dels presidents autonòmics. Fonts oficials: Hisenda, Congrés, Funció Pública i cada comunitat.',
    gobierno: 'Govern', kicker: 'Sous', h1: 'Quant cobren els càrrecs públics',
    lead: 'El sou brut anual que fixa la llei per a cada càrrec, davant del salari mitjà d\'Espanya. Sense el nom de ningú: és el sou del lloc.',
    tuAyto: 'El teu ajuntament', busca: 'Busca el teu municipi', escribe: 'Escriu el nom',
    nota: 'El que va percebre l\'alcalde o alcaldessa el {t}, segons l\'ISPA de Funció Pública (ho comunica cada ajuntament). La mitjana dels que tenen dedicació exclusiva és de {media}.',
    masMenos: 'Els que més i menys cobren →',
    salMedio: 'Salari mitjà brut l\'any', salMedioCol: 'Salari mitjà', salMinimo: 'Salari mínim l\'any', cargo: 'Càrrec', alAno: 'L\'any', pagas: 'Pagues', nPagas: '{n} pagues', veces: '{x} vegades', periodo: 'Període',
    diputado: 'Diputat o diputada', diputadoNota: 'més indemnització per despeses', alcaldeMedia: 'Alcalde amb dedicació exclusiva (mitjana)',
    fuenteEstado: 'Govern i alts càrrecs: <a href="{url}" rel="noopener">Ministeri d\'Hisenda, quanties retributives del {periodo}</a>.',
    fuenteCongreso: 'Diputats: <a href="{url}" rel="noopener">Congrés</a>, assignació constitucional de {asig} al mes en {pagas} pagues; a part cobren una indemnització per despeses que no tributa, de {resto} al mes ({madrid} els elegits per Madrid), i complements si tenen càrrec (la presidència del Congrés, {mesa} més al mes i despeses de representació).',
    fuenteResto: 'Alcaldes: Funció Pública, ISPA. Salari mitjà: INE.',
    presidentes: 'Presidents autonòmics',
    presidentesNota: 'Cada comunitat fixa el sou del seu president a la seva llei de pressupostos, en un acord del seu govern o al seu portal de transparència. {mas} dels {n} amb xifra publicada cobren més que el president del Govern ({pres}).',
    comunidad: 'Comunitat', fuente: 'font', sinCifra: 'Sense xifra oficial publicada',
    fuenteAuto: 'Cada xifra és la de la norma o el portal enllaçat (en castellà). Revisat el {fecha}.',
    mcp: 'Les mateixes dades, al <a href="/mcp/">servidor MCP</a> (eina <code>gobierno</code>, <code>ver: "sueldos"</code>).',
    cobro: 'L\'alcalde de {m} va cobrar', cobroProv: 'L\'alcalde de {m} ({p}) va cobrar', noCobra: 'No cobra sou de l\'ajuntament: no té dedicació exclusiva ni parcial.',
    igual: 'El mateix que la mitjana dels alcaldes amb dedicació exclusiva ({media}).', mas: 'Un {d} % més que la mitjana dels alcaldes amb dedicació exclusiva ({media}).', menos: 'Un {d} % menys que la mitjana dels alcaldes amb dedicació exclusiva ({media}).',
    ficha: 'Fitxa de {m} →', ninguno: 'Cap municipi amb aquest nom té dada.',
  },
  gl: {
    title: 'Soldos dos cargos públicos: presidente, ministros, deputados, presidentes autonómicos e alcaldes',
    description: 'O que cobran o presidente do Goberno ({pres} ao ano en {periodo}), os ministros, os secretarios de Estado, os deputados e o alcalde de cada concello, fronte ao salario medio, e o dos presidentes autonómicos. Fontes oficiais: Facenda, Congreso, Función Pública e cada comunidade.',
    gobierno: 'Goberno', kicker: 'Soldos', h1: 'Canto cobran os cargos públicos',
    lead: 'O soldo bruto ao ano que fixa a lei para cada cargo, fronte ao salario medio de España. Sen o nome de ninguén: é o soldo do posto.',
    tuAyto: 'O teu concello', busca: 'Busca o teu concello', escribe: 'Escribe o nome',
    nota: 'O que percibiu o alcalde ou alcaldesa en {t}, segundo o ISPA de Función Pública (comunícao cada concello). A media dos que teñen dedicación exclusiva é de {media}.',
    masMenos: 'Os que máis e menos cobran →',
    salMedio: 'Salario medio bruto ao ano', salMedioCol: 'Salario medio', salMinimo: 'Salario mínimo ao ano', cargo: 'Cargo', alAno: 'Ao ano', pagas: 'Pagas', nPagas: '{n} pagas', veces: '{x} veces', periodo: 'Período',
    diputado: 'Deputado ou deputada', diputadoNota: 'máis indemnización por gastos', alcaldeMedia: 'Alcalde con dedicación exclusiva (media)',
    fuenteEstado: 'Goberno e altos cargos: <a href="{url}" rel="noopener">Ministerio de Facenda, contías retributivas de {periodo}</a>.',
    fuenteCongreso: 'Deputados: <a href="{url}" rel="noopener">Congreso</a>, asignación constitucional de {asig} ao mes en {pagas} pagas; á parte cobran unha indemnización por gastos que non tributa, de {resto} ao mes ({madrid} os elixidos por Madrid), e complementos se teñen cargo (a presidencia do Congreso, {mesa} máis ao mes e gastos de representación).',
    fuenteResto: 'Alcaldes: Función Pública, ISPA. Salario medio: INE.',
    presidentes: 'Presidentes autonómicos',
    presidentesNota: 'Cada comunidade fixa o soldo do seu presidente na súa lei de orzamentos, nun acordo do seu goberno ou no seu portal de transparencia. {mas} dos {n} con cifra publicada cobran máis ca o presidente do Goberno ({pres}).',
    comunidad: 'Comunidade', fuente: 'fonte', sinCifra: 'Sen cifra oficial publicada',
    fuenteAuto: 'Cada cifra é a da norma ou o portal ligado (en castelán). Revisado o {fecha}.',
    mcp: 'Os mesmos datos, no <a href="/mcp/">servidor MCP</a> (ferramenta <code>gobierno</code>, <code>ver: "sueldos"</code>).',
    cobro: 'O alcalde de {m} cobrou', cobroProv: 'O alcalde de {m} ({p}) cobrou', noCobra: 'Non cobra soldo do concello: non ten dedicación exclusiva nin parcial.',
    igual: 'O mesmo ca a media dos alcaldes con dedicación exclusiva ({media}).', mas: 'Un {d} % máis ca a media dos alcaldes con dedicación exclusiva ({media}).', menos: 'Un {d} % menos ca a media dos alcaldes con dedicación exclusiva ({media}).',
    ficha: 'Ficha de {m} →', ninguno: 'Ningún concello con ese nome ten dato.',
  },
  eu: {
    title: 'Kargu publikoen soldatak: presidentea, ministroak, diputatuak, erkidegoetako presidenteak eta alkateak',
    description: 'Zenbat kobratzen duten Gobernuko presidenteak ({pres} urtean, {periodo}), ministroek, estatu-idazkariek, diputatuek eta udalerri bakoitzeko alkateak, batez besteko soldatarekin alderatuta, eta erkidegoetako presidenteen soldata. Iturri ofizialak: Ogasuna, Kongresua, Funtzio Publikoa eta erkidego bakoitza.',
    gobierno: 'Gobernua', kicker: 'Soldatak', h1: 'Zenbat kobratzen duten kargu publikoek',
    lead: 'Legeak kargu bakoitzerako finkatzen duen urteko soldata gordina, Espainiako batez besteko soldatarekin alderatuta. Inoren izenik gabe: postuaren soldata da.',
    tuAyto: 'Zure udala', busca: 'Bilatu zure udalerria', escribe: 'Idatzi izena',
    nota: 'Alkateak jaso zuena, {t}, Funtzio Publikoaren ISPAren arabera (udal bakoitzak jakinarazten du). Erabateko dedikazioa dutenen batez bestekoa: {media}.',
    masMenos: 'Gehien eta gutxien kobratzen dutenak →',
    salMedio: 'Urteko batez besteko soldata gordina', salMedioCol: 'Batez besteko soldata', salMinimo: 'Urteko gutxieneko soldata', cargo: 'Kargua', alAno: 'Urtean', pagas: 'Ordainsariak', nPagas: '{n} ordainsari', veces: '{x} aldiz', periodo: 'Aldia',
    diputado: 'Diputatua', diputadoNota: 'gehi gastuengatiko kalte-ordaina', alcaldeMedia: 'Erabateko dedikazioa duen alkatea (batez bestekoa)',
    fuenteEstado: 'Gobernua eta goi-karguak: <a href="{url}" rel="noopener">Ogasun Ministerioa, ordainsari-zenbatekoak: {periodo}</a>.',
    fuenteCongreso: 'Diputatuak: <a href="{url}" rel="noopener">Kongresua</a>, esleipen konstituzionala: {asig} hilean, {pagas} ordainsaritan; horrez gain, zergarik ordaintzen ez duen gastuengatiko kalte-ordaina kobratzen dute: {resto} hilean (Madrilen hautatuek, {madrid}), eta osagarriak kargurik badute (Kongresuko presidentetza: {mesa} gehiago hilean eta ordezkaritza-gastuak).',
    fuenteResto: 'Alkateak: Funtzio Publikoa, ISPA. Batez besteko soldata: INE.',
    presidentes: 'Erkidegoetako presidenteak',
    presidentesNota: 'Erkidego bakoitzak bere presidentearen soldata finkatzen du bere aurrekontu-legean, bere gobernuaren erabaki batean edo bere gardentasun-atarian. Zifra argitaratua duten {n} erkidegoetatik, {mas} erkidegotako presidenteek Gobernuko presidenteak baino gehiago kobratzen dute ({pres}).',
    comunidad: 'Erkidegoa', fuente: 'iturria', sinCifra: 'Ez dago zifra ofizial argitaraturik',
    fuenteAuto: 'Zifra bakoitza estekatutako arauarena edo atariarena da (gaztelaniaz). Berrikusia: {fecha}.',
    mcp: 'Datu berak <a href="/mcp/">MCP zerbitzarian</a> (<code>gobierno</code> tresna, <code>ver: "sueldos"</code>).',
    cobro: 'Alkatearen soldata ({m}):', cobroProv: 'Alkatearen soldata ({m}, {p}):', noCobra: 'Ez du udalaren soldatarik kobratzen: ez du erabateko dedikaziorik ez dedikazio partzialik.',
    igual: 'Erabateko dedikazioa duten alkateen batez bestekoaren berdina ({media}).', mas: 'Erabateko dedikazioa duten alkateen batez bestekoa baino % {d} gehiago ({media}).', menos: 'Erabateko dedikazioa duten alkateen batez bestekoa baino % {d} gutxiago ({media}).',
    ficha: 'Fitxa: {m} →', ninguno: 'Izen hori duen udalerri batek ere ez du daturik.',
  },
};
