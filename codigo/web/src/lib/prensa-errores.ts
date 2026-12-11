// «Diez errores frecuentes al contar un dato» (/prensa/errores/): el texto y un ejemplo con el último dato publicado,
// calculado al compilar con las mismas series que las fichas. Lo comparten la página y el MCP (`sobre_los_datos` con
// `ver: "prensa"`, en `/mcp-datos/prensa.json`). Reglas: cada cifra lleva su periodo; solo se compara el mismo periodo;
// los ejemplos no dan causas ni hablan de gobiernos (la guía es para cualquier dato y cualquier redacción).
import { loadEu, loadSeries } from './data';
import { periodOf, fmtNumber } from './format';
import { ind, textoLinea, type Linea, serie, ultimo, n, nEu, f0, f1, linea, conUe, enT, fuente } from './docentes-datos';

export type ErrorPrensa = {
  id: string;
  titulo: string;
  /** Cómo suele salir mal. */
  mal: string;
  /** Cómo contarlo bien. */
  bien: string;
  /** Por qué importa, en una o dos frases. */
  porque: string;
  /** Guía de /docentes/guias/ que lo explica más despacio, si la hay. */
  guia?: string;
  /** El ejemplo con el último dato publicado. */
  ejemplo: () => Linea[];
};

const P = (id: string, t: string) => periodOf(ind(id), t);

export const ERRORES: ErrorPrensa[] = [
  {
    id: 'cifra-sin-periodo',
    titulo: 'Dar la cifra sin su periodo',
    mal: '«El paro está en el 10 %».',
    bien: '«La tasa de paro fue del 10 % en el tercer trimestre, según la EPA del INE», con el año si no es el actual.',
    porque: 'Cada mes o trimestre hay una cifra distinta y muchas se revisan. Sin el periodo, quien lee no sabe cuál es ni si sigue siendo la última.',
    guia: 'periodo-junto-a-la-cifra',
    ejemplo() {
      const pts = serie('tasa-paro').slice(-3);
      return [
        { antes: `Las tres últimas tasas de paro de la EPA: ${pts.map((p) => `${n('tasa-paro', p.v)} % (${P('tasa-paro', p.t)})`).join(', ')}. Las tres son «la tasa de paro».`, fuente: fuente('tasa-paro') },
        linea('tasa-paro', 'Bien contada: la tasa de paro fue del ', ultimo('tasa-paro').v, ', según la EPA del INE.'),
      ];
    },
  },
  {
    id: 'puntos-y-porcentaje',
    titulo: 'Confundir puntos con porcentaje',
    mal: '«El paro sube un 0,5 %» cuando la tasa pasa del 10 % al 10,5 %.',
    bien: '«La tasa de paro sube medio punto» (o «un 5 % más», que es otra cuenta).',
    porque: 'Si el dato ya es un porcentaje, la resta se da en puntos. El cambio en % se calcula sobre el valor de partida y da una cifra muy distinta.',
    guia: 'porcentaje-y-punto',
    ejemplo() {
      const pts = serie('tasa-paro'), u = pts.at(-1)!, a = pts.at(-2)!, d = u.v - a.v;
      return [
        { antes: `Tasa de paro: ${n('tasa-paro', a.v)} % (${P('tasa-paro', a.t)}) y `, cifra: `${n('tasa-paro', u.v)} %`, t: u.t, id: 'tasa-paro', despues: '.', fuente: fuente('tasa-paro') },
        { antes: `${d >= 0 ? 'Sube' : 'Baja'} ${fmtNumber(Math.abs(d), 2)} puntos; en %, un ${f1(Math.abs((d / a.v) * 100))} % ${d >= 0 ? 'más' : 'menos'}. Decir «${d >= 0 ? 'sube' : 'baja'} un ${fmtNumber(Math.abs(d), 2)} %» es un error.` },
      ];
    },
  },
  {
    id: 'inflacion-baja',
    titulo: 'Leer «baja la inflación» como «bajan los precios»',
    mal: '«Los precios bajan» porque la inflación pasa del 3 % al 2,5 %.',
    bien: '«Los precios suben más despacio: un 2,5 % en un año, frente al 3 % del mes anterior».',
    porque: 'Mientras la inflación sea positiva, los precios siguen subiendo. Que baje solo dice que suben menos que antes.',
    guia: 'tasa-interanual',
    ejemplo() {
      const pts = serie('ipc-general'), u = pts.at(-1)!, a = pts.at(-2)!;
      const out: Linea[] = [{ antes: `Inflación: ${n('ipc-general', a.v)} % (${P('ipc-general', a.t)}) y `, cifra: `${n('ipc-general', u.v)} %`, t: u.t, id: 'ipc-general', despues: ', según el INE.', fuente: fuente('ipc-general') }];
      if (u.v > 0) out.push({ antes: `Con un ${n('ipc-general', u.v)} %, lo que costaba 100 € hace un año cuesta ahora unos ${fmtNumber(100 + u.v, 2)} €: los precios ${u.v < a.v ? 'suben más despacio, pero suben' : 'siguen subiendo'}.` });
      else out.push({ antes: `Con un ${n('ipc-general', u.v)} %, los precios están por debajo de los de hace un año: aquí sí bajan.` });
      return out;
    },
  },
  {
    id: 'mensual-e-interanual',
    titulo: 'Mezclar el cambio mensual con el interanual',
    mal: '«El paro baja en 4.000 personas, un 7 % menos» (la primera cifra es del último mes y la segunda, del último año).',
    bien: 'Una frase por comparación: frente al mes anterior y frente al mismo mes del año anterior, cada una con su cifra.',
    porque: 'El paro registrado y la afiliación tienen mucha estacionalidad (verano, Navidad). Frente al mes anterior pesa la estación; frente al mismo mes del año anterior, no.',
    guia: 'tasa-interanual',
    ejemplo() {
      const id = 'paro-registrado', pts = serie(id), u = pts.at(-1)!, m = pts.at(-2)!, e = enT(id, u.t);
      const out: Linea[] = [{ antes: 'Paro registrado: ', cifra: `${f0(u.v)} personas`, t: u.t, id, despues: ', según el SEPE.', fuente: fuente(id) }];
      out.push({ antes: `Frente al mes anterior (${P(id, m.t)}): ${u.v >= m.v ? '+' : '−'}${f0(Math.abs(u.v - m.v))} personas, un ${f1(Math.abs(((u.v - m.v) / m.v) * 100))} % ${u.v >= m.v ? 'más' : 'menos'}.` });
      if (e?.prev && e.pct != null) out.push({ antes: `Frente al mismo mes del año anterior (${P(id, e.prev.t)}): ${u.v >= e.prev.v ? '+' : '−'}${f0(Math.abs(u.v - e.prev.v))} personas, un ${f1(Math.abs(e.pct))} % ${e.pct >= 0 ? 'más' : 'menos'}.` });
      return out;
    },
  },
  {
    id: 'epa-y-paro-registrado',
    titulo: 'Tomar el paro registrado por la tasa de paro',
    mal: 'Sumar en una frase los parados del SEPE y la tasa de paro de la EPA como si fueran la misma cuenta.',
    bien: 'El paro registrado (SEPE, cada mes) cuenta inscripciones en las oficinas de empleo; la tasa de paro (EPA del INE, cada trimestre) sale de una encuesta. Se citan por separado.',
    porque: 'Son dos medidas distintas, con métodos y calendarios distintos. Mezclarlas da cifras que no cuadran con ninguna fuente.',
    ejemplo() {
      const r = ultimo('paro-registrado'), t = ultimo('tasa-paro');
      return [
        { antes: 'Paro registrado: ', cifra: `${f0(r.v)} personas`, t: r.t, id: 'paro-registrado', despues: ' inscritas en las oficinas de empleo, según el SEPE.', fuente: fuente('paro-registrado') },
        linea('tasa-paro', 'Tasa de paro: ', t.v, ' de la población activa, según la encuesta EPA del INE.'),
      ];
    },
  },
  {
    id: 'periodos-distintos',
    titulo: 'Comparar periodos distintos',
    mal: 'Poner la tasa de paro de España del último trimestre junto a la de la UE del trimestre anterior, porque es la última de cada una.',
    bien: 'Comparar el mismo periodo para los dos, aunque no sea el último de España.',
    porque: 'Cada fuente publica a su ritmo: Eurostat suele ir un trimestre por detrás del INE. Un trimestre de diferencia puede cambiar la comparación.',
    ejemplo() {
      const es = ultimo('tasa-paro'), eu = loadEu('tasa-paro').at(-1), c = conUe('tasa-paro');
      const out: Linea[] = [linea('tasa-paro', 'Último dato de España: ', es.v, ', según el INE.')];
      if (eu && eu.t !== es.t) out.push({ antes: `El último de la UE es del ${P('tasa-paro', eu.t)}: ${nEu('tasa-paro', eu.v)} %, según Eurostat. No se comparan entre sí.` });
      if (c) out.push({ antes: `Mismo periodo (${P('tasa-paro', c.t)}): España ${n('tasa-paro', c.es)} %, según el INE, y la UE ${nEu('tasa-paro', c.eu)} %, según Eurostat.` });
      return out;
    },
  },
  {
    id: 'record-en-euros',
    titulo: 'Llamar «récord» a una cifra en euros que solo crece con la economía',
    mal: '«La deuda pública marca un récord» sin más.',
    bien: 'Dar la cifra en euros y también en relación con el tamaño de la economía (% del PIB) o por habitante, y decir cuál es el récord.',
    porque: 'Las cifras en euros corrientes crecen con los precios y con la economía: casi siempre son «récord». La proporción dice si pesan más o menos que antes.',
    guia: 'porcentaje-del-pib',
    ejemplo() {
      const e = serie('deuda-publica-euros'), u = e.at(-1)!, p = serie('deuda-pib'), pu = p.find((x) => x.t === u.t) ?? p.at(-1)!;
      const maxE = e.reduce((a, b) => (b.v > a.v ? b : a)), maxP = p.reduce((a, b) => (b.v > a.v ? b : a));
      return [
        { antes: 'Deuda pública: ', cifra: `${fmtNumber(u.v, 0)} miles de millones de euros`, t: u.t, id: 'deuda-publica-euros', despues: `, según el Banco de España${maxE.t === u.t ? ': la cifra más alta de la serie en euros' : ''}.`, fuente: fuente('deuda-publica-euros') },
        { antes: `En % del PIB: ${n('deuda-pib', pu.v)} % (${P('deuda-pib', pu.t)}). El máximo de la serie en % del PIB fue el ${n('deuda-pib', maxP.v)} % (${P('deuda-pib', maxP.t)}).`, fuente: fuente('deuda-pib') },
      ];
    },
  },
  {
    id: 'media-que-esconde',
    titulo: 'Leer una media como lo que le pasa a cada uno',
    mal: '«Las pensiones suben un 4 %» porque la pensión media sube un 4 %.',
    bien: '«La pensión media sube un 4 %». Y aparte, cuánto se revalorizan las pensiones por ley.',
    porque: 'Una media cambia también porque cambia quién entra en ella: las pensiones nuevas suelen ser más altas que las que se dan de baja (efecto composición). Y la media esconde diferencias, como la de hombres y mujeres.',
    ejemplo() {
      const id = 'pension-media', u = ultimo(id), e = enT(id, u.t);
      const out: Linea[] = [linea(id, 'Pensión media: ', u.v, `, según la Seguridad Social${e?.pct != null ? `: un ${f1(Math.abs(e.pct))} % ${e.pct >= 0 ? 'más' : 'menos'} que un año antes (${P(id, e.prev!.t)})` : ''}.`)];
      const h = loadSeries('pension-media-hombres').points.find((p) => p.t === u.t), m = loadSeries('pension-media-mujeres').points.find((p) => p.t === u.t);
      if (h && m) out.push({ antes: `En el mismo mes, la de los hombres es de ${f0(h.v)} € y la de las mujeres, de ${f0(m.v)} €: la media de todas no es la pensión de nadie en concreto.` });
      return out;
    },
  },
  {
    id: 'provisional-como-definitivo',
    titulo: 'Dar un dato provisional como definitivo',
    mal: '«La economía creció un 2,5 %», sin decir que es un avance que se revisará.',
    bien: '«Según el avance del INE, la economía creció…». Y si la fuente lo revisa, se cuenta el cambio.',
    porque: 'Muchos datos salen primero como avance o provisionales y se corrigen meses o años después. La web marca el estado de cada dato y lleva un registro de las revisiones de las fuentes.',
    ejemplo() {
      const id = 'pib-variacion-anual', s = loadSeries(id), u = s.points.at(-1)!, est = s.estado ?? {};
      const prov = Object.entries(est).filter(([, v]) => v !== 'definitivo').map(([t]) => t).sort();
      const out: Linea[] = [linea(id, 'Crecimiento del PIB: ', u.v, `, según el INE${est[u.t] && est[u.t] !== 'definitivo' ? `, que lo marca como ${est[u.t]}` : ''}.`)];
      if (prov.length > 1) out.push({ antes: `El INE marca como no definitivos ${prov.length} trimestres, del ${P(id, prov[0])} al ${P(id, prov.at(-1)!)}: todos se pueden revisar.` });
      return out;
    },
  },
  {
    id: 'causa-por-coincidencia',
    titulo: 'Dar una causa porque dos cosas coinciden en el tiempo',
    mal: '«El paro baja gracias a la medida aprobada en enero».',
    bien: 'Contar lo que dice el dato y, si se habla de causas, citar a quien las estudia (el organismo, un estudio) y decir que es su análisis.',
    porque: 'Un dato dice qué ha pasado, no por qué. Casi siempre influyen muchas cosas a la vez, también las de fuera de España, y el mismo dato puede subir o bajar por motivos distintos.',
    ejemplo() {
      const u = ultimo('tasa-paro'), e = enT('tasa-paro', u.t);
      const eu = loadEu('tasa-paro'), e1 = eu.at(-1), e0 = e1 ? eu.find((p) => p.t === `${Number(e1.t.slice(0, 4)) - 1}${e1.t.slice(4)}`) : undefined;
      const out: Linea[] = [];
      if (e?.prev) out.push({ antes: `La tasa de paro pasó del ${n('tasa-paro', e.prev.v)} % (${P('tasa-paro', e.prev.t)}) al `, cifra: `${n('tasa-paro', u.v)} %`, t: u.t, id: 'tasa-paro', despues: ', según la EPA del INE. El dato no dice por qué.', fuente: fuente('tasa-paro') });
      if (e1 && e0) out.push({ antes: `A la vez cambian otras cosas: la tasa de paro de la UE pasó del ${nEu('tasa-paro', e0.v)} % (${P('tasa-paro', e0.t)}) al ${nEu('tasa-paro', e1.v)} % (${P('tasa-paro', e1.t)}), según Eurostat. Ninguno de los dos datos dice por qué.` });
      return out;
    },
  },
];

/** El ejemplo de un error con el último dato publicado (vacío si falta algún dato: nunca un cero). */
export function ejemploError(e: ErrorPrensa): Linea[] {
  try { return e.ejemplo(); } catch { return []; }
}

/** Lo que da el MCP de cada error. */
export function erroresMcp() {
  return ERRORES.map((e, i) => ({
    num: i + 1, id: e.id, error: e.titulo, como_sale_mal: e.mal, como_contarlo_bien: e.bien, por_que: e.porque,
    ejemplo_con_el_ultimo_dato: ejemploError(e).map(textoLinea),
    ...(e.guia ? { guia_para_explicarlo: `/docentes/guias/${e.guia}/` } : {}),
  }));
}
