import { z } from 'zod';

const dato = z.looseObject({ periodo: z.string().min(1), periodo_texto: z.string().min(1), valor: z.number().finite(), texto: z.string().min(1) });
const indicador = z.looseObject({ id: z.string().min(1), nombre: z.string().min(1), unidad: z.string() });
const fuente = z.looseObject({ nombre: z.string().min(1), url: z.string().url().optional() });
const fila = z.array(z.unknown()).min(2).max(3).refine((p) => typeof p[0] === 'string' && typeof p[1] === 'number' && Number.isFinite(p[1]) && (p.length === 2 || p[2] === null || typeof p[2] === 'number' && Number.isFinite(p[2])));
const serie = z.looseObject({ columnas: z.array(z.string()), puntos: z.array(fila) });

// Los campos adicionales conservan los detalles propios de cada indicador. El núcleo sí se valida.
export const SALIDA_INDICADOR = z.looseObject({ indicador, ultimo_dato: dato, serie, fuente, enlace: z.string().url(), como_citar: z.string().min(1) });
export const SALIDA_TERRITORIO = z.looseObject({
  lugar: z.looseObject({ nombre: z.string().min(1), tipo: z.string().min(1), enlace: z.string().url() }),
  indicador: indicador.optional(), ultimo_dato: dato.optional(), serie: serie.optional(),
  datos: z.array(z.looseObject({ indicador: z.string(), nombre: z.string(), texto: z.string() })).optional(),
  enlace: z.string().url(), como_citar: z.string().min(1),
});

export const SALIDA_ESTUDIOS_CONSUMO = z.looseObject({
  naturaleza: z.string().min(1), oficial: z.literal(false),
  fuente: z.looseObject({ id: z.literal('ocu'), nombre: z.string().min(1), url: z.string().url(), oficial: z.literal(false) }),
  estudios: z.array(z.looseObject({
    id: z.string().min(1), titulo: z.string().min(1), enlace: z.string().url(), datos_disponibles: z.boolean(),
    ediciones: z.array(z.looseObject({ id: z.string().min(1), datos_disponibles: z.boolean(), motivos_sin_datos: z.array(z.string()), fuente_url: z.string().url(), como_citar: z.string().min(1) })),
  })),
  licencia: z.string().min(1), enlace: z.string().url(), como_citar: z.string().min(1),
});
