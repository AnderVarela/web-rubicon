import type { CapaRoscon } from '@/content';

export const DRAWING_VIEW_BOX = '0 0 300 300';
export const DRAWING_CENTER = 150;

// Semillas fijas: la fruta y el azúcar caen siempre en el mismo sitio.
export const OUTSIDE_SEED = 5;
export const INSIDE_SEED = 17;

export const RING_PATH = 'M150,28 a122,122 0 1,0 0.01,0 Z M150,106 a44,44 0 1,0 0.01,0 Z';
export const DOME_PATH = 'M40,178 C40,120 82,82 150,82 C218,82 260,120 260,178';
export const DOME_LIGHT_PATH = 'M52,170 C54,124 90,94 150,94 C210,94 246,124 248,170';
export const BASE_PATH = 'M40,178 L260,178 L260,206 Q260,230 236,230 L64,230 Q40,230 40,206 Z';
export const BASE_CRUST_PATH = 'M40,198 Q40,230 64,230 L236,230 Q260,230 260,198';

export const SUGAR = 'var(--color-roscon-sugar)';
export const SUGAR_GRAIN = 'var(--color-roscon-sugar-grain)';
export const CRUMB_HOLE = 'var(--color-roscon-crumb-hole)';
export const ALMOND = 'var(--color-roscon-almond)';
export const ALMOND_LINE = 'var(--color-roscon-almond-line)';

const RED = 'var(--color-roscon-fruit-red)';
const GREEN = 'var(--color-roscon-fruit-green)';
const ORANGE = 'var(--color-roscon-fruit-orange)';
const YELLOW = 'var(--color-roscon-fruit-yellow)';

export const OUTSIDE_FRUITS = [RED, GREEN, ORANGE, RED, YELLOW, GREEN, ORANGE, RED, GREEN, ORANGE];

// Posición a lo largo de la corteza, de 0 (izquierda) a 1 (derecha).
export const INSIDE_SUGARS = [0.16, 0.3, 0.44, 0.58, 0.72, 0.86];
export const INSIDE_ALMONDS = [
  { at: 0.37, angle: -16 },
  { at: 0.62, angle: 14 },
];
export const INSIDE_FRUITS = [
  { at: 0.24, color: RED },
  { at: 0.5, color: GREEN },
  { at: 0.66, color: ORANGE },
  { at: 0.8, color: RED },
];

export const MAX_LAYERS = 2;
export const LAYER_BASE_HEIGHT = 30;

// Alto de cada relleno en el corte: solo o repartido con otro.
export const LAYER_HEIGHTS: Record<CapaRoscon, { alone: number; shared: number }> = {
  nata: { alone: 36, shared: 26 },
  crema: { alone: 34, shared: 24 },
  trufa: { alone: 34, shared: 24 },
  chocolate: { alone: 30, shared: 24 },
  'crema-tostada': { alone: 34, shared: 24 },
  'crema-chocolate': { alone: 34, shared: 24 },
};

export const LAYER_LINES: Partial<Record<CapaRoscon, string>> = { nata: 'var(--color-roscon-nata-line)' };
