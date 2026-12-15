// Indicadores de «servicios-publicos» en inglés, catalán, gallego y euskera, repartidos en tres ficheros por tamaño.
import type { Fila } from '../tipos';
import p1 from './servicios-publicos-1';
import p2 from './servicios-publicos-2';
import p3 from './servicios-publicos-3';

export default { ...p1, ...p2, ...p3 } satisfies Record<string, Fila>;
