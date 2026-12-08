const ambitos: Record<string, string> = {
  'precio-luz-pvpc': 'Mercado peninsular del PVPC',
  'precio-electricidad': 'Mercado diario peninsular · zona española de OMIE',
  'euribor-12m': 'Zona euro', 'euribor-12m-diario': 'Zona euro',
  'tipo-bce': 'Zona euro', 'euro-dolar': 'Zona euro', brent: 'Mercado internacional',
};
export const ambitoEspecial = (id: string) => ambitos[id] ?? null;
export const ambitoIndicador = (id: string) => ambitoEspecial(id) ?? 'España';
