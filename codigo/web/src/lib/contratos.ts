// Adjudicaciones de contratos públicos: quién se lleva cada contrato y cuántas ofertas hubo.
// Solo se nombran empresas y entidades. Si el adjudicatario es una persona, no se muestra su nombre.

/** Un NIF de empresa, entidad o administración empieza por una de estas letras; el de una persona, por un número o por X, Y, Z, K, L, M. */
export const isEntity = (id?: string | null) => /^[ABCDEFGHJNPQRSUVW]/i.test((id ?? '').trim());

const n = (v: number, d: number) => v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' } as Intl.NumberFormatOptions);
const eur = (v: number) => (Math.abs(v) >= 1e6 ? `${n(v / 1e6, Math.abs(v) >= 1e8 ? 0 : 1)} M €` : `${n(v, 0)} €`);

type Award = { winner?: string | null; winner_id?: string | null; amount?: number | null; offers?: number | null };

/** «Adjudicada a X por 10.029 € · 1 oferta», o nada si la licitación no tiene adjudicación. */
export function awardText(t: { awards?: Award[] | null; awarded_amount?: number | null }): string | null {
  const awards = t.awards ?? [];
  if (!awards.length) return null;
  const who = (a: Award) => (isEntity(a.winner_id) && a.winner ? a.winner : 'una persona (no se publica el nombre)');
  if (awards.length === 1) {
    const a = awards[0];
    const amount = a.amount ?? t.awarded_amount;
    return `Adjudicada a ${who(a)}${amount ? ` por ${eur(amount)}` : ''}${a.offers ? ` · ${a.offers === 1 ? '1 oferta' : `${a.offers} ofertas`}` : ''}`;
  }
  const names = [...new Set(awards.map(who))];
  const total = t.awarded_amount ?? awards.reduce((s, a) => s + (a.amount ?? 0), 0);
  return `Adjudicada en ${awards.length} lotes${total ? ` por ${eur(total)}` : ''} a ${names.slice(0, 2).join(' y ')}${names.length > 2 ? ` y ${names.length - 2} más` : ''}`;
}
