// Direcciones de los informes «Cómo va <lugar>» de provincias y comunidades (/como-va/<slug>/). Aparte de
// informe-lugar.ts para que el índice del buscador (ask-index.ts) las use sin cargar el informe entero.
import { PROVINCIAS } from './data';
import { CCAA, slugify } from './territories';

export const slugProvincia = (pv: string) => `provincia-de-${slugify(PROVINCIAS[pv] ?? pv)}`;
const CCAA_SLUG: Record<string, string> = { '13': 'comunidad-de-madrid', '14': 'region-de-murcia' };
export const slugComunidad = (c: string) => CCAA_SLUG[c] ?? slugify(CCAA[c] ?? c);
/** Ceuta y Melilla son a la vez municipio y ciudad autónoma: su informe es el del municipio. */
export const CCAA_SIN_INFORME = new Set(['18', '19']);
