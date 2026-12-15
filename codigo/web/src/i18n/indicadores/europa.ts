// Indicadores de «europa» en inglés, catalán, gallego y euskera: [nombre, explicación]. Traducción hecha a mano.
import type { Fila } from '../tipos';

const EB = {
  en: 'Face-to-face survey of about a thousand people per country, twice a year; the period is the month fieldwork began. With the EU average and the 27 countries. It is an opinion, not a measure of how the institution works.',
  ca: 'Enquesta cara a cara a unes mil persones per país, dues vegades l\'any; el període és el mes en què va començar el treball de camp. Amb la mitjana de la UE i els 27 països. És una opinió, no una dada de com funciona la institució.',
  gl: 'Enquisa cara a cara a unhas mil persoas por país, dúas veces ao ano; o período é o mes en que comezou o traballo de campo. Coa media da UE e os 27 países. É unha opinión, non un dato de como funciona a institución.',
  eu: 'Aurrez aurreko inkesta, herrialde bakoitzeko mila bat pertsonari, urtean bitan; aldia landa-lana hasi zen hilabetea da. EBko batez bestekoarekin eta 27 herrialdeekin. Iritzi bat da, ez erakundeak nola funtzionatzen duen adierazten duen datua.',
};

export default {
  "confianza-ue": {
    en: ["Trust in the European Union", `Share of respondents who say they tend to trust the European Union. ${EB.en}`],
    ca: ["Confiança en la Unió Europea", `Part dels enquestats que diuen que tendeixen a confiar en la Unió Europea. ${EB.ca}`],
    gl: ["Confianza na Unión Europea", `Parte dos enquisados que din que tenden a confiar na Unión Europea. ${EB.gl}`],
    eu: ["Europar Batasunarekiko konfiantza", `Europar Batasunarengan konfiantza izateko joera dutela dioten inkestatuen zatia. ${EB.eu}`],
  },
  "confianza-gobierno": {
    en: ["Trust in the Government", `Share of respondents who say they tend to trust their country's Government. ${EB.en}`],
    ca: ["Confiança en el Govern", `Part dels enquestats que diuen que tendeixen a confiar en el Govern del seu país. ${EB.ca}`],
    gl: ["Confianza no Goberno", `Parte dos enquisados que din que tenden a confiar no Goberno do seu país. ${EB.gl}`],
    eu: ["Gobernuarekiko konfiantza", `Beren herrialdeko Gobernuarengan konfiantza izateko joera dutela dioten inkestatuen zatia. ${EB.eu}`],
  },
  "confianza-parlamento": {
    en: ["Trust in Parliament", `Share of respondents who say they tend to trust their country's Parliament (in Spain, the Cortes). ${EB.en}`],
    ca: ["Confiança en el Parlament", `Part dels enquestats que diuen que tendeixen a confiar en el Parlament del seu país (a Espanya, les Corts). ${EB.ca}`],
    gl: ["Confianza no Parlamento", `Parte dos enquisados que din que tenden a confiar no Parlamento do seu país (en España, as Cortes). ${EB.gl}`],
    eu: ["Parlamentuarekiko konfiantza", `Beren herrialdeko Parlamentuarengan (Espainian, Gorteak) konfiantza izateko joera dutela dioten inkestatuen zatia. ${EB.eu}`],
  },
  "imagen-ue-positiva": {
    en: ["Positive image of the EU", `Share of respondents for whom the European Union conjures up a very or fairly positive image. ${EB.en}`],
    ca: ["Imatge positiva de la UE", `Part dels enquestats per als quals la Unió Europea evoca una imatge molt o bastant positiva. ${EB.ca}`],
    gl: ["Imaxe positiva da UE", `Parte dos enquisados para os que a Unión Europea evoca unha imaxe moi ou bastante positiva. ${EB.gl}`],
    eu: ["EBren irudi positiboa", `Europar Batasunak irudi oso edo nahiko positiboa iradokitzen dien inkestatuen zatia. ${EB.eu}`],
  },
  "satisfaccion-democracia": {
    en: ["Satisfaction with democracy", `Share of respondents who are very or fairly satisfied with the way democracy works in their country. ${EB.en}`],
    ca: ["Satisfacció amb la democràcia", `Part dels enquestats que estan molt o bastant satisfets amb com funciona la democràcia al seu país. ${EB.ca}`],
    gl: ["Satisfacción coa democracia", `Parte dos enquisados que están moi ou bastante satisfeitos con como funciona a democracia no seu país. ${EB.gl}`],
    eu: ["Demokraziarekiko gogobetetasuna", `Beren herrialdean demokraziak nola funtzionatzen duenarekin oso edo nahiko gogobeteta dauden inkestatuen zatia. ${EB.eu}`],
  },
  "rumbo-pais-correcto": {
    en: ["The country is going in the right direction", `Share of respondents who think that, in general, things are going in the right direction in their country. ${EB.en}`],
    ca: ["El país va en la bona direcció", `Part dels enquestats que creuen que, en general, les coses van en la bona direcció al seu país. ${EB.ca}`],
    gl: ["O país vai na boa dirección", `Parte dos enquisados que cren que, en xeral, as cousas van na boa dirección no seu país. ${EB.gl}`],
    eu: ["Herrialdea norabide onean doa", `Oro har, beren herrialdean gauzak norabide onean doazela uste duten inkestatuen zatia. ${EB.eu}`],
  },
  "pib-per-capita-ue100": {
    en: ["GDP per person compared with the EU", "Wealth per person adjusted for price levels, taking the EU average as 100."],
    ca: ["PIB per habitant davant la UE", "Riquesa per habitant corregida pel nivell de preus, prenent la mitjana de la UE com a 100."],
    gl: ["PIB por habitante fronte á UE", "Riqueza por habitante corrixida polo nivel de prezos, tomando a media da UE como 100."],
    eu: ["Biztanleko BPG EBrekin alderatuta", "Biztanleko aberastasuna, prezio-mailaren arabera zuzendua, EBko batez bestekoa 100 hartuta."],
  },
} satisfies Record<string, Fila>;
