// Frases que escribe el navegador en «Tu recibo de impuestos» (/calculadoras/recibo-de-impuestos/) al cambiar una cifra.
// Estas son las de la página en castellano; las de inglés, catalán, gallego y euskera están en src/i18n/paginas/recibo.ts
// y llegan en `data-t`. «{x}» se rellena con la cifra ya escrita en la lengua (con «€» o «%»).
export type TextosRecibo = {
  sinSueldo: string; escribe: string;
  text: string; aria: string; irpfLabel: string; exento: string;
};

export const ES: TextosRecibo = {
  sinSueldo: 'Sin sueldo',
  escribe: 'Escribe tu sueldo bruto al año para hacer la cuenta.',
  text: 'El {p} de lo que cuesta tu puesto ({c}). En tu nómina ves {n}; la empresa paga aparte otros {e}.',
  aria: 'IRPF {i}, tu Seguridad Social {t} y la de la empresa {e}.',
  irpfLabel: 'IRPF retenido ({p})',
  exento: 'Con este sueldo no se retiene IRPF en la nómina: todo lo que pagas es cotización a la Seguridad Social.',
};
