// «How is Spain doing?»: la versión en inglés de lo esencial (idea A5 del plan para crecer, 9-12-2026).
// 50 indicadores con su nombre, su explicación y su unidad en inglés. Las cifras, los periodos y las fuentes son
// los mismos de la ficha en español: aquí solo se traducen las palabras. La web y el MCP (`en_ingles` de
// `consultar_indicador`) leen esta misma lista.
import { computeDelta, datoAntiguo, yearAgo, type Point } from './format';
import { TRAD, unidadEn } from './traducciones';
import { periodEn } from './periodos-lengua';

export { periodEn };

export interface EnIndicator { name: string; about: string; unit?: string; source?: string }
export interface EnGroup { slug: string; name: string; lead: string; ids: string[] }

export const EN_GROUPS: EnGroup[] = [
  { slug: 'jobs', name: 'Jobs and wages', lead: 'Unemployment, employment and what people earn.', ids: ['tasa-paro', 'tasa-paro-juvenil', 'afiliados-ss', 'paro-registrado', 'tasa-empleo', 'temporalidad', 'salario-medio', 'salario-minimo'] },
  { slug: 'economy', name: 'Economy', lead: 'Growth, output and trade with the rest of the world.', ids: ['pib-variacion-anual', 'pib-per-capita', 'productividad-hora', 'produccion-industrial', 'balanza-cuenta-corriente', 'gasto-id-pib'] },
  { slug: 'prices', name: 'Prices', lead: 'Inflation and what things cost.', ids: ['ipc-general', 'ipc-subyacente', 'ipc-grupo-alimentos', 'gasolina-95', 'precios-industriales'] },
  { slug: 'public-finances', name: 'Public finances', lead: 'Debt, deficit, taxes and pensions.', ids: ['deuda-pib', 'deficit-pib', 'gasto-publico-pib', 'ingresos-publicos-pib', 'presion-fiscal', 'pension-media', 'pensiones-numero'] },
  { slug: 'housing', name: 'Housing', lead: 'House prices, rents and how hard it is to afford a home.', ids: ['precio-vivienda', 'alquiler-fotocasa', 'compraventas-vivienda', 'hipotecas-vivienda', 'edad-emancipacion', 'sobrecarga-vivienda'] },
  { slug: 'markets', name: 'Interest rates and markets', lead: 'The cost of borrowing for households and the State.', ids: ['euribor-12m', 'prima-riesgo', 'bono-10-anos', 'tipo-bce'] },
  { slug: 'population', name: 'Population', lead: 'How many people live in Spain, how long they live and who arrives.', ids: ['poblacion', 'esperanza-vida', 'fecundidad', 'saldo-migratorio', 'poblacion-nacida-extranjero'] },
  { slug: 'inequality', name: 'Poverty and inequality', lead: 'Who is left behind and how income is shared.', ids: ['riesgo-pobreza', 'gini', 'pobreza-infantil', 'brecha-salarial'] },
  { slug: 'services', name: 'Education and health', lead: 'Schools, hospitals and what the State spends on them.', ids: ['abandono-escolar', 'gasto-sanidad-pib', 'espera-quirurgica-dias'] },
  { slug: 'energy', name: 'Energy and climate', lead: 'Renewables and emissions.', ids: ['renovables', 'emisiones-gei'] },
];

export const EN: Record<string, EnIndicator> = {
  'tasa-paro': { name: 'Unemployment rate', about: 'Share of the labour force (people who work or are looking for work) who have no job. The definition of unemployed became stricter in 2001, so earlier figures are not directly comparable.', source: 'INE, Labour Force Survey (EPA)' },
  'tasa-paro-juvenil': { name: 'Youth unemployment (under 25)', about: 'Share of people under 25 in the labour force who are looking for work and do not have a job.', source: 'INE, Labour Force Survey (EPA)' },
  'afiliados-ss': { name: 'Social Security affiliates', about: 'Average number of people registered with Social Security each day of the month, all schemes. This is the monthly headline figure for jobs.', unit: 'people', source: 'Ministry of Inclusion, Social Security and Migration' },
  'paro-registrado': { name: 'Registered unemployment', about: 'People registered as jobseekers without work at the public employment offices. It differs from the unemployment rate, which comes from a survey.', unit: 'people', source: 'SEPE, Public Employment Service' },
  'tasa-empleo': { name: 'Employment rate (20 to 64)', about: 'Share of people aged 20 to 64 who have a job.', source: 'Eurostat' },
  'temporalidad': { name: 'Temporary employment', about: 'Share of employees aged 15 to 64 on a temporary contract.', source: 'Eurostat' },
  'salario-medio': { name: 'Average annual wage', about: 'Average gross earnings per worker in a year, before taxes and social contributions. The survey is published with a long delay; the Spanish page links to more recent wage figures.', source: 'INE, Annual Wage Structure Survey' },
  'salario-minimo': { name: 'Minimum wage', about: 'Statutory monthly minimum wage, paid in 14 instalments a year.', unit: '€/month', source: 'Ministry of Labour and Official State Gazette (BOE)' },
  'pib-variacion-anual': { name: 'GDP growth', about: 'How much the economy has grown compared with the same quarter a year earlier, after inflation. Seasonally and calendar adjusted.', source: 'INE, Quarterly National Accounts' },
  'pib-per-capita': { name: 'GDP per person', about: 'What the economy produces in a year divided by the number of residents, at current prices.', source: 'Eurostat; latest year, INE' },
  'productividad-hora': { name: 'Productivity per hour worked', about: 'GDP per hour worked, in purchasing power standards, compared with the EU average (100).', unit: 'EU = 100', source: 'Eurostat' },
  'produccion-industrial': { name: 'Industrial production, annual change', about: 'Change in the output of industry (excluding construction) compared with the same month a year earlier, calendar adjusted.', source: 'INE, Industrial Production Index' },
  'balanza-cuenta-corriente': { name: 'Current account balance (last 12 months)', about: 'What Spain earned from the rest of the world minus what it paid over the last twelve months, for goods, services (including tourism), income and transfers. A positive figure means the country lends to the rest of the world.', unit: '€ billion', source: 'Banco de España, balance of payments' },
  'gasto-id-pib': { name: 'Spending on R&D', about: 'Research and development spending by businesses, universities and government.', unit: '% of GDP', source: 'Eurostat; latest year, INE' },
  'ipc-general': { name: 'Inflation (CPI)', about: 'How much prices have risen compared with the same month a year earlier. The EU average is the harmonised index (HICP).', source: 'INE, Consumer Price Index' },
  'ipc-subyacente': { name: 'Core inflation', about: 'Annual price rise excluding fresh food and energy, the most volatile items. It shows the underlying trend of inflation.', source: 'INE, Consumer Price Index' },
  'ipc-grupo-alimentos': { name: 'Food prices', about: 'Annual change in the prices of the CPI group "Food and non-alcoholic beverages".', source: 'INE, Consumer Price Index' },
  'gasolina-95': { name: 'Petrol (95 octane)', about: 'Average pump price of 95-octane petrol, taxes included, every Monday.', unit: '€/litre', source: 'European Commission, Weekly Oil Bulletin' },
  'precios-industriales': { name: 'Producer prices, annual change', about: 'Annual change in the prices at which industry sells its products in Spain, at the factory gate and before taxes. They often anticipate part of what later reaches consumer prices.', source: 'INE, Industrial Price Index' },
  'deuda-pib': { name: 'Public debt', about: 'What all public administrations owe, as a percentage of what the country produces in a year.', unit: '% of GDP', source: 'Banco de España, Excessive Deficit Procedure debt' },
  'deficit-pib': { name: 'Public deficit', about: 'Difference between what public administrations take in and what they spend in a year. A negative figure means a deficit.', unit: '% of GDP', source: 'Eurostat; latest year, IGAE (Spanish public sector accounts office)' },
  'gasto-publico-pib': { name: 'Public spending', about: 'Everything public administrations spend in a year, as a percentage of GDP.', unit: '% of GDP', source: 'Eurostat; latest year, IGAE' },
  'ingresos-publicos-pib': { name: 'Public revenue', about: 'Everything public administrations take in during a year (taxes, social contributions and other revenue), as a percentage of GDP.', unit: '% of GDP', source: 'Eurostat; latest year, IGAE' },
  'presion-fiscal': { name: 'Tax burden', about: 'Taxes and social contributions collected by public administrations, as a percentage of GDP.', unit: '% of GDP', source: 'Eurostat' },
  'pension-media': { name: 'Average pension', about: 'Average monthly amount of all contributory pensions.', unit: '€/month', source: 'Social Security' },
  'pensiones-numero': { name: 'Contributory pensions', about: 'Number of contributory pensions paid by Social Security each month: retirement, widowhood, disability, orphanhood and family.', unit: 'pensions', source: 'Social Security' },
  'precio-vivienda': { name: 'House prices', about: 'Annual change in the purchase price of housing (new and second-hand) compared with the same quarter a year earlier.', source: 'INE, Housing Price Index' },
  'alquiler-fotocasa': { name: 'Advertised rent, according to the Fotocasa Real Estate Index', about: 'Average rent asked in Fotocasa listings, in euros per square metre per month: what it costs to rent a flat today. It is not official data, nor what is signed in the contract. It is the rent reference of this website; the official figure from the Ministry of Housing (SERPAVI) is published with a long delay.', unit: '€/m² per month', source: 'Fotocasa Real Estate Index' },
  'compraventas-vivienda': { name: 'Home sales', about: 'Homes that change hands through a sale each month, new and second-hand.', unit: 'homes', source: 'INE, Property Transfer Statistics' },
  'hipotecas-vivienda': { name: 'New home mortgages', about: 'Number of new mortgages signed on homes each month.', unit: 'mortgages', source: 'INE, Mortgage Statistics' },
  'edad-emancipacion': { name: 'Age of leaving the parental home', about: 'Average age at which young people leave their parents\' home.', unit: 'years', source: 'Eurostat' },
  'sobrecarga-vivienda': { name: 'Housing cost overburden', about: 'Share of the population living in households where total housing costs exceed 40% of disposable income.', source: 'Eurostat' },
  'euribor-12m': { name: '12-month Euribor', about: 'Reference interest rate for most variable-rate mortgages in Spain. Monthly average.', source: 'European Central Bank' },
  'prima-riesgo': { name: 'Risk premium', about: 'How much more Spain pays than Germany to borrow for 10 years. Monthly average.', unit: 'basis points', source: 'European Central Bank' },
  'bono-10-anos': { name: '10-year government bond yield', about: 'Market yield on 10-year Spanish government debt, monthly average: what it costs the State to borrow in the long term.', source: 'Eurostat' },
  'tipo-bce': { name: 'ECB interest rate', about: 'Deposit facility rate, the benchmark the European Central Bank uses to make money dearer or cheaper in the euro area.', source: 'European Central Bank' },
  'poblacion': { name: 'Resident population', about: 'People living in Spain at the start of each quarter.', unit: 'people', source: 'INE, Continuous Population Statistics' },
  'esperanza-vida': { name: 'Life expectancy at birth', about: 'Years a person born today would live on average if current death rates remained the same.', unit: 'years', source: 'Eurostat; latest year, INE' },
  'fecundidad': { name: 'Fertility rate', about: 'Average number of children per woman (total fertility rate).', unit: 'children per woman', source: 'Eurostat; latest year, INE' },
  'saldo-migratorio': { name: 'Net migration', about: 'People who arrive minus people who leave in a year, per 1,000 residents.', unit: 'per 1,000 people', source: 'Eurostat' },
  'poblacion-nacida-extranjero': { name: 'Population born abroad', about: 'Out of every 100 people living in Spain, how many were born in another country, whether or not they have Spanish nationality.', unit: '% of population', source: 'INE, Continuous Population Statistics' },
  'riesgo-pobreza': { name: 'At risk of poverty or social exclusion (AROPE)', about: 'Share of the population at risk of poverty, with severe material deprivation or living in households with very low work intensity.', source: 'Eurostat; latest year, INE' },
  'gini': { name: 'Income inequality (Gini)', about: 'From 0 (everyone earns the same) to 100 (one person earns everything).', unit: 'points', source: 'Eurostat; latest year, INE' },
  'pobreza-infantil': { name: 'Child poverty or social exclusion', about: 'Share of children and teenagers under 18 living in households at risk of poverty, with severe material deprivation or with very low work intensity.', source: 'Eurostat' },
  'brecha-salarial': { name: 'Gender pay gap', about: 'How much less women earn per hour than men, on average and unadjusted for type of job.', source: 'Eurostat' },
  'abandono-escolar': { name: 'Early school leaving', about: 'Young people aged 18 to 24 who have not completed upper secondary education and are no longer studying.', source: 'Eurostat; latest year, Ministry of Education' },
  'gasto-sanidad-pib': { name: 'Public health spending', about: 'What public administrations spend on health, as a percentage of GDP.', unit: '% of GDP', source: 'Eurostat; latest years, IGAE and INE' },
  'espera-quirurgica-dias': { name: 'Waiting time for surgery', about: 'Average number of days patients have been waiting for an operation in the public health system, on 30 June and 31 December.', unit: 'days', source: 'Ministry of Health, NHS waiting list information system' },
  'renovables': { name: 'Renewable energy', about: 'Share of final energy consumption that comes from renewable sources.', source: 'Eurostat' },
  'emisiones-gei': { name: 'Greenhouse gas emissions', about: 'Net greenhouse gas emissions within the country, in tonnes of CO₂ equivalent per person.', unit: 'tonnes per person', source: 'Eurostat; latest year, Ministry for the Ecological Transition (MITECO)' },
};

// El resto del catálogo, con su nombre y su explicación de src/i18n (la fuente y su código, los de la ficha en español).
for (const [id, f] of Object.entries(TRAD)) if (!EN[id]) EN[id] = { name: f.en[0], about: f.en[1] };

/** Los 50 de la tabla de la portada. */
export const EN_IDS = EN_GROUPS.flatMap((g) => g.ids);
/** Todos los indicadores con ficha en inglés: los 50 y los traducidos en src/i18n. */
export const EN_FICHAS = Object.keys(EN);
export const enHref = (id: string) => `/en/indicator/${id}/`;
/** Página en inglés de un indicador, si la tiene. */
export const tieneIngles = (id: string) => id in EN;

const UNIT: Record<string, string> = {
  'personas': 'people', '€/mes': '€/month', 'UE = 100': 'EU = 100', 'miles de millones €': '€ billion', '% del PIB': '% of GDP',
  '€/litro': '€/litre', 'pensiones': 'pensions', '€/m² al mes': '€/m² per month', 'viviendas': 'homes', 'hipotecas': 'mortgages',
  'años': 'years', 'puntos básicos': 'basis points', 'hijos': 'children per woman', 'por 1.000 habitantes': 'per 1,000 people',
  '% de la población': '% of population', 'puntos': 'points', 'días': 'days', 'toneladas por habitante': 'tonnes per person',
};
export const unitEn = (id: string, unit: string) => EN[id]?.unit ?? UNIT[unit] ?? unidadEn('en', unit);


/** «Q3 2026», «November 2026», «30 Nov 2026», «2025». Con `moment: 'inicio'`, el primer día del periodo. */

/** El periodo como en la etiqueta de la web: si acabó hace más de un año, «Data for 2024» (va en amarillo). */
export function periodTagEn(t: string, moment?: string): { text: string; old: boolean } {
  const old = datoAntiguo(t);
  return { text: old ? `Data for ${periodEn(t, moment)}` : periodEn(t, moment), old };
}

const numEnGb = (v: number, dec = 1) => numEn(v, dec);
const formatosEn = new Map<number, Intl.NumberFormat>();
export function numEn(v: number, dec = 1): string {
  let formato = formatosEn.get(dec);
  if (!formato) {
    formato = new Intl.NumberFormat('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    if (Number.isInteger(dec)) formatosEn.set(dec, formato);
  }
  return formato.format(v);
}

/** Cifra con su unidad: «10.18%», «22,613,129 people», «1,221.00 €/month» → «€1,221 per month» no: se deja la unidad detrás. */
export function valueEn(v: number, unit: string, dec = 1): string {
  const n = numEn(v, dec);
  if (unit === '%' || unit.startsWith('% ')) return unit === '%' ? `${n}%` : `${n}${unit}`;
  return `${n} ${unit}`;
}

export interface DeltaEn { text: string; dir: 'up' | 'down' | 'flat'; tone: 'good' | 'bad' | 'neutral'; ref: string }

/** El cambio en un año, con el mismo cálculo que la ficha en español (computeDelta), dicho en inglés. */
export function deltaEn(points: Point[], i: { id: string; unit: string; decimals?: number; better?: string; delta?: string; moment?: string }): DeltaEn | null {
  const d = computeDelta(points, i);
  const prev = yearAgo(points, i.id);
  if (!d || !prev) return null;
  const last = points[points.length - 1];
  const mode = i.delta ?? (i.unit === '%' ? 'pp' : 'pct');
  const dec = i.decimals ?? 1;
  const ref = periodEn(prev.t, i.moment, true);
  if (d.dir === 'flat') return { text: 'Unchanged in a year', dir: 'flat', tone: 'neutral', ref };
  const diff = mode === 'pp' ? Math.abs(last.v - prev.v) : Math.abs((last.v - prev.v) / Math.abs(prev.v)) * 100;
  const amount = mode === 'pp' ? `${numEn(diff, Math.min(dec, 2))} ${diff === 1 ? 'point' : 'points'}` : `${numEn(diff, 1)}%`;
  if (i.id.startsWith('deficit-') && last.v < 0 && prev.v < 0) return { text: `The deficit ${d.dir === 'up' ? 'narrows' : 'widens'} by ${amount} in a year`, dir: d.dir, tone: d.tone, ref };
  return { text: `${d.dir === 'up' ? '▲ Up' : '▼ Down'} ${amount} in a year`, dir: d.dir, tone: d.tone, ref };
}

/** Gráfica de líneas sencilla y en inglés (sin la franja de gobiernos ni el cursor de la ficha en español). La usan
 * también /ca/, /gl/ y /eu/ con sus rótulos (`es`, `ue`), su formato de número (`fmt`) y el signo del tanto por ciento
 * delante en euskera (`pctDelante`). */
export function lineSvgEn(es: Point[], eu: Point[], opts: { unit: string; dec: number; aria: string; width?: number; height?: number; from?: string; fmt?: (v: number, dec: number) => string; es?: string; ue?: string; pctDelante?: boolean; mark?: { a: number; b: number | null }; events?: number[] }): string {
  const numEn = opts.fmt ?? numEnGb;
  // Con rótulos de otra lengua («Espainia % 10,18»), el margen derecho crece para que quepan.
  const W = opts.width ?? 720, H = opts.height ?? 300, L = 52, R = opts.es ? Math.max(92, Math.round(20 + 7.6 * (opts.es.length + 8))) : 92, T = 16, B = 30;
  const tn = (t: string) => { const y = Number(t.slice(0, 4)); if (t.length === 4) return y + 0.5; if (t[5] === 'Q') return y + (Number(t[6]) - 0.5) / 4; if (t[5] === 'S') return y + (Number(t[6]) - 0.5) / 2; const m = Number(t.slice(5, 7)); if (t.length === 7) return y + (m - 0.5) / 12; return y + (m - 1) / 12 + Number(t.slice(8, 10)) / 365; };
  const a = es.filter((p) => !opts.from || p.t >= opts.from), b = eu.filter((p) => !opts.from || p.t >= opts.from);
  if (a.length < 2) return '';
  const all = [...a, ...b];
  const t0 = Math.min(...all.map((p) => tn(p.t))), t1 = Math.max(...all.map((p) => tn(p.t)));
  let lo = Math.min(...all.map((p) => p.v)), hi = Math.max(...all.map((p) => p.v));
  if (lo > 0 && lo / hi < 0.35) lo = 0;
  const span = hi - lo || Math.abs(hi) || 1;
  const raw = span / 4, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= raw)!;
  lo = Math.floor(lo / step) * step; hi = Math.ceil(hi / step) * step;
  const X = (t: string) => L + ((tn(t) - t0) / (t1 - t0 || 1)) * (W - L - R);
  const Y = (v: number) => T + (1 - (v - lo) / (hi - lo || 1)) * (H - T - B);
  const big = Math.max(Math.abs(lo), Math.abs(hi));
  const tick = (v: number) => big >= 1e6 ? `${numEn(v / 1e6, step < 1e6 ? 1 : 0)}M` : big >= 1e4 ? numEn(v, 0) : numEn(v, step < 1 ? (step < 0.1 ? 2 : 1) : 0);
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  let s = `<svg class="chart" role="img" aria-label="${esc(opts.aria)}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
  for (let v = lo; v <= hi + step / 2; v += step) {
    const y = Y(v).toFixed(1);
    s += `<line class="${Math.abs(v) < step / 1e6 && lo < 0 ? 'zero' : 'grid'}" x1="${L}" x2="${W - R}" y1="${y}" y2="${y}"/><text x="${L - 8}" y="${(Number(y) + 4).toFixed(1)}" text-anchor="end">${tick(v)}</text>`;
  }
  // El mandato resaltado y los sucesos numerados (balance de mandato), como en la gráfica de la web en castellano.
  const Xn = (x: number) => L + ((x - t0) / (t1 - t0 || 1)) * (W - L - R);
  if (opts.mark) {
    const ma = Math.max(opts.mark.a, t0), mb = Math.min(opts.mark.b ?? t1, t1);
    if (mb > ma) s += `<rect class="mark" x="${Xn(ma).toFixed(1)}" y="${T}" width="${(Xn(mb) - Xn(ma)).toFixed(1)}" height="${(H - T - B).toFixed(1)}"/>`;
  }
  (opts.events ?? []).forEach((e, k) => {
    if (e <= t0 || e >= t1) return;
    const x = Xn(e).toFixed(1);
    s += `<line class="event-line" x1="${x}" x2="${x}" y1="${T + 14}" y2="${H - B}"/><circle class="event-dot" cx="${x}" cy="${T + 8}" r="7"/><text class="event-n" x="${x}" y="${T + 11.5}" text-anchor="middle">${k + 1}</text>`;
  });
  const y0 = Math.ceil(t0), y1 = Math.floor(t1), every = Math.max(1, Math.ceil((y1 - y0 + 1) / 8));
  for (let y = y0; y <= y1; y += every) {
    const x = L + ((y - t0) / (t1 - t0 || 1)) * (W - L - R);
    s += `<text x="${x.toFixed(1)}" y="${H - 8}" text-anchor="middle">${y}</text>`;
  }
  const path = (pts: Point[]) => pts.map((p, k) => `${k ? 'L' : 'M'}${X(p.t).toFixed(1)} ${Y(p.v).toFixed(1)}`).join('');
  const u = opts.unit === '%' ? '%' : '';
  const conPct = (n: string) => (u && opts.pctDelante ? `% ${n}` : `${n}${u}`);
  if (b.length > 1) {
    const e = b[b.length - 1];
    s += `<path class="line-eu" stroke-dasharray="6 4" d="${path(b)}"/><text class="end-eu" x="${(X(e.t) + 8).toFixed(1)}" y="${(Y(e.v) + 4).toFixed(1)}">${opts.ue ?? 'EU'} ${conPct(numEn(e.v, opts.dec))}</text>`;
  }
  const z = a[a.length - 1];
  s += `<path class="line-es" d="${path(a)}"/><circle class="dot-es" cx="${X(z.t).toFixed(1)}" cy="${Y(z.v).toFixed(1)}" r="4.5"/>`;
  s += `<text class="end-es" x="${(X(z.t) + 8).toFixed(1)}" y="${(Y(z.v) - 6).toFixed(1)}">${opts.es ?? 'Spain'} ${tick(z.v) === numEn(z.v, opts.dec) || big < 1e4 ? conPct(numEn(z.v, opts.dec)) : tick(z.v)}</text>`;
  return `${s}</svg>`;
}
