// Los lugares de los terremotos del IGN en cada lengua: rumbos («NE …»), zonas de mar, países y provincias. Va aparte de los
// textos de la página para que lo puedan cargar el navegador y el Worker sin nada más.
import type { Idioma } from '../unidades';
import { PROV_L } from '../territorios';

export interface TextosLugar {
  rumbos: Record<string, string>; mares: Record<string, string>; provincias: Record<string, string>;
  paises: { francia: string; portugal: string; marruecos: string; argelia: string; andorra: string };
}
type Cinco = [string, string, string, string, string]; // es, en, ca, gl, eu

const RUMBOS: Record<string, Cinco> = {
  N: ['al norte de {x}', 'north of {x}', 'al nord de {x}', 'ao norte de {x}', '{x}, iparraldera'],
  S: ['al sur de {x}', 'south of {x}', 'al sud de {x}', 'ao sur de {x}', '{x}, hegoaldera'],
  E: ['al este de {x}', 'east of {x}', 'a l’est de {x}', 'ao leste de {x}', '{x}, ekialdera'],
  W: ['al oeste de {x}', 'west of {x}', 'a l’oest de {x}', 'ao oeste de {x}', '{x}, mendebaldera'],
  NE: ['al noreste de {x}', 'north-east of {x}', 'al nord-est de {x}', 'ao nordés de {x}', '{x}, ipar-ekialdera'],
  NW: ['al noroeste de {x}', 'north-west of {x}', 'al nord-oest de {x}', 'ao noroeste de {x}', '{x}, ipar-mendebaldera'],
  SE: ['al sureste de {x}', 'south-east of {x}', 'al sud-est de {x}', 'ao sueste de {x}', '{x}, hego-ekialdera'],
  SW: ['al suroeste de {x}', 'south-west of {x}', 'al sud-oest de {x}', 'ao suroeste de {x}', '{x}, hego-mendebaldera'],
};
const CANARIAS: Cinco = ['Atlántico, junto a Canarias', 'Atlantic, near the Canary Islands', 'Atlàntic, vora les Canàries', 'Atlántico, xunto ás Canarias', 'Atlantikoa, Kanariar Uharteen ondoan'];
const MADEIRA: Cinco = ['Atlántico, zona de Madeira', 'Atlantic, Madeira area', 'Atlàntic, zona de Madeira', 'Atlántico, zona de Madeira', 'Atlantikoa, Madeira inguruan'];
const MARRUECOS: Cinco = ['Marruecos', 'Morocco', 'Marroc', 'Marrocos', 'Maroko'];
const ARGELIA: Cinco = ['Argelia', 'Algeria', 'Algèria', 'Alxeria', 'Aljeria'];
/** Las zonas del IGN que no son un municipio, sin tildes. */
const MARES: Record<string, Cinco> = {
  'ALBORAN SUR': ['mar de Alborán, sur', 'Alboran Sea, south', 'mar d’Alboran, sud', 'mar de Alborán, sur', 'Alboran itsasoa, hegoaldea'],
  'ALBORAN NORTE': ['mar de Alborán, norte', 'Alboran Sea, north', 'mar d’Alboran, nord', 'mar de Alborán, norte', 'Alboran itsasoa, iparraldea'],
  'ALBORAN OESTE': ['mar de Alborán, oeste', 'Alboran Sea, west', 'mar d’Alboran, oest', 'mar de Alborán, oeste', 'Alboran itsasoa, mendebaldea'],
  'ESTRECHO DE GIBRALTAR': ['estrecho de Gibraltar', 'Strait of Gibraltar', 'estret de Gibraltar', 'estreito de Xibraltar', 'Gibraltarreko itsasartea'],
  'GOLFO DE CADIZ': ['golfo de Cádiz', 'Gulf of Cádiz', 'golf de Cadis', 'golfo de Cádiz', 'Cadizko golkoa'],
  'GOLFO DE VALENCIA': ['golfo de Valencia', 'Gulf of Valencia', 'golf de València', 'golfo de Valencia', 'Valentziako golkoa'],
  'GOLFO DE LEON': ['golfo de León', 'Gulf of Lion', 'golf del Lleó', 'golfo de León', 'Lehoiaren golkoa'],
  'COSTERO CATALANA': ['mar frente a Cataluña', 'sea off Catalonia', 'mar davant de Catalunya', 'mar fronte a Cataluña', 'Kataluniako kostaren aurreko itsasoa'],
  CANTABRICO: ['mar Cantábrico', 'Bay of Biscay', 'mar Cantàbric', 'mar Cantábrico', 'Kantauri itsasoa'],
  'MEDITERRANEO-ARGELIA': ['Mediterráneo, frente a Argelia', 'Mediterranean, off Algeria', 'Mediterrània, davant d’Algèria', 'Mediterráneo, fronte a Alxeria', 'Mediterraneoa, Aljeriaren aurrean'],
  'MEDITERRANEO-LEVANTE SUR': ['Mediterráneo, frente a Levante', 'Mediterranean, off south-east Spain', 'Mediterrània, davant del Llevant', 'Mediterráneo, fronte ao Levante', 'Mediterraneoa, Levanteren aurrean'],
  'MEDITERRANEO-BALEARES': ['Mediterráneo, junto a Baleares', 'Mediterranean, near the Balearic Islands', 'Mediterrània, vora les Balears', 'Mediterráneo, xunto ás Baleares', 'Mediterraneoa, Balearren ondoan'],
  'MEDITERRANEO-CABO DE PALOS': ['Mediterráneo, cabo de Palos', 'Mediterranean, Cape Palos', 'Mediterrània, cap de Pals', 'Mediterráneo, cabo de Palos', 'Mediterraneoa, Palos lurmuturra'],
  'SW CABO DE SAN VICENTE': ['Atlántico, al suroeste del cabo de San Vicente', 'Atlantic, south-west of Cape St Vincent', 'Atlàntic, al sud-oest del cap de Sant Vicent', 'Atlántico, ao suroeste do cabo de San Vicente', 'Atlantikoa, San Vicente lurmuturra, hego-mendebaldera'],
  'AZORES-CABO DE SAN VICENTE': ['Atlántico, entre las Azores y el cabo de San Vicente', 'Atlantic, between the Azores and Cape St Vincent', 'Atlàntic, entre les Açores i el cap de Sant Vicent', 'Atlántico, entre os Azores e o cabo de San Vicente', 'Atlantikoa, Azoreen eta San Vicente lurmuturraren artean'],
  ATLANTICO: ['océano Atlántico', 'Atlantic Ocean', 'oceà Atlàntic', 'océano Atlántico', 'Ozeano Atlantikoa'],
  'ATLANTICO-CANARIAS': CANARIAS, 'CANARY ISLANDS, SPAIN REG': CANARIAS,
  'TENERIFE-GRAN CANARIA': ['entre Tenerife y Gran Canaria', 'between Tenerife and Gran Canaria', 'entre Tenerife i Gran Canària', 'entre Tenerife e Gran Canaria', 'Tenerife eta Gran Canaria artean'],
  'ATLANTICO-PORTUGAL': ['Atlántico, frente a Portugal', 'Atlantic, off Portugal', 'Atlàntic, davant de Portugal', 'Atlántico, fronte a Portugal', 'Atlantikoa, Portugalen aurrean'],
  'ATLANTICO-GALICIA': ['Atlántico, frente a Galicia', 'Atlantic, off Galicia', 'Atlàntic, davant de Galícia', 'Atlántico, fronte a Galicia', 'Atlantikoa, Galiziaren aurrean'],
  'ATLANTICO-MARRUECOS': ['Atlántico, frente a Marruecos', 'Atlantic, off Morocco', 'Atlàntic, davant del Marroc', 'Atlántico, fronte a Marrocos', 'Atlantikoa, Marokoren aurrean'],
  'ATLANTICO-MADEIRA': MADEIRA, 'MADEIRA ISLANDS,PORTUGAL REG': MADEIRA,
  MOROCCO: MARRUECOS, 'NORTHERN ALGERIA': ARGELIA,
};
const PAISES: Record<keyof TextosLugar['paises'], Cinco> = {
  francia: ['Francia', 'France', 'França', 'Francia', 'Frantzia'], portugal: ['Portugal', 'Portugal', 'Portugal', 'Portugal', 'Portugal'],
  marruecos: MARRUECOS, argelia: ARGELIA, andorra: ['Andorra', 'Andorra', 'Andorra', 'Andorra', 'Andorra'],
};
const PROVINCIAS: Record<string, string> = {
  '01': 'Álava', '02': 'Albacete', '03': 'Alicante', '04': 'Almería', '05': 'Ávila', '06': 'Badajoz', '07': 'Baleares', '08': 'Barcelona', '09': 'Burgos', '10': 'Cáceres',
  '11': 'Cádiz', '12': 'Castellón', '13': 'Ciudad Real', '14': 'Córdoba', '15': 'A Coruña', '16': 'Cuenca', '17': 'Girona', '18': 'Granada', '19': 'Guadalajara', '20': 'Gipuzkoa',
  '21': 'Huelva', '22': 'Huesca', '23': 'Jaén', '24': 'León', '25': 'Lleida', '26': 'La Rioja', '27': 'Lugo', '28': 'Madrid', '29': 'Málaga', '30': 'Murcia', '31': 'Navarra', '32': 'Ourense',
  '33': 'Asturias', '34': 'Palencia', '35': 'Las Palmas', '36': 'Pontevedra', '37': 'Salamanca', '38': 'Santa Cruz de Tenerife', '39': 'Cantabria', '40': 'Segovia', '41': 'Sevilla', '42': 'Soria',
  '43': 'Tarragona', '44': 'Teruel', '45': 'Toledo', '46': 'Valencia', '47': 'Valladolid', '48': 'Bizkaia', '49': 'Zamora', '50': 'Zaragoza', '51': 'Ceuta', '52': 'Melilla',
};
const LENGUAS = ['es', 'en', 'ca', 'gl', 'eu'] as const;
const de = <T extends Record<string, Cinco>>(t: T, i: number) => Object.fromEntries(Object.entries(t).map(([k, v]) => [k, v[i]])) as Record<keyof T, string>;
export const LUGARES = Object.fromEntries(LENGUAS.map((l, i) => [l, {
  rumbos: de(RUMBOS, i), mares: de(MARES, i), paises: de(PAISES, i),
  provincias: i ? Object.fromEntries(Object.entries(PROVINCIAS).map(([c, n]) => [c, PROV_L[c]?.[i - 1] ?? n])) : PROVINCIAS,
}])) as Record<Idioma | 'es', TextosLugar>;
