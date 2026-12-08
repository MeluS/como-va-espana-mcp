import { periodLabel, type Point } from './format';

export function tieneMarcaMetodologica(p: Point): boolean {
  return /[bd]/.test(p.marca_eurostat ?? '');
}

/** Aviso basado en las observaciones concretas. Una definición distinta no implica una ruptura. */
export function avisoEurostat(es: Point[], ue: Point[] = []): string {
  const frases: string[] = [];
  for (const [marca, nombre] of [['b', 'ruptura de serie'], ['d', 'definición distinta']]) {
    const periodos = (puntos: Point[]) => puntos.filter(p => p.marca_eurostat?.includes(marca)).map(p => p.t);
    const nacional = periodos(es);
    const union = periodos(ue);
    const indicar = (ambito: string, fechas: string[]) => {
      if (!fechas.length) return;
      const ultimas = fechas.slice(-2).map(t => periodLabel(t)).join(' y ');
      const cuando = fechas.length > 2 ? `en varios periodos, los dos últimos en ${ultimas}` : `en ${ultimas}`;
      frases.push(`Eurostat marca ${nombre} para ${ambito} ${cuando}.`);
    };
    if (nacional.join('|') === union.join('|')) indicar('España y la UE', nacional);
    else {
      indicar('España', nacional);
      indicar('la UE', union);
    }
    if (nacional.length || union.length) frases.push(marca === 'b'
      ? 'Los datos anteriores y posteriores a cada ruptura requieren una base común para comparar su evolución.'
      : 'Para comparar años o países hay que comprobar que miden lo mismo.');
  }
  return frases.join(' ');
}
