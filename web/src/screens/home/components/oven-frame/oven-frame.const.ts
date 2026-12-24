export interface OvenThickness {
  // Grosor de la piedra en el arco y los lados.
  side: number;
  // Alto de la solera.
  base: number;
}

export const OVEN_THICKNESS_DESKTOP: OvenThickness = { side: 26, base: 30 };
export const OVEN_THICKNESS_TABLET: OvenThickness = { side: 20, base: 24 };
export const OVEN_THICKNESS_MOBILE: OvenThickness = { side: 16, base: 18 };

// Por debajo de este ancho no hay sitio para dibujar la piedra.
export const OVEN_MIN_WIDTH = 80;

// Tonos de piedra: --color-stone-1 … --color-stone-10 en tokens.css.
export const OVEN_STONE_TONES = 10;
export const OVEN_KEYSTONE_COLOR = 'var(--color-stone-key)';

// Semilla fija: las piedras salen siempre iguales, sin cambiar entre visitas.
export const OVEN_SEED = 11;

// Grano oscuro de la piedra: tiñe el ruido de marrón y lo deja casi transparente.
export const OVEN_GRAIN_MATRIX = '0 0 0 0 0.13  0 0 0 0 0.09  0 0 0 0 0.06  0 0 0 0.6 -0.14';
