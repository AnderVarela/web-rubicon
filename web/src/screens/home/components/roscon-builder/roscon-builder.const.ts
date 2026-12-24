export const ROSCON_SIZES_ID = 'roscon-tamanos';
export const ROSCON_FILLINGS_ID = 'roscon-rellenos';

export const ROSCON_BUILDER_MESSAGES = {
  sizes: 'roscon.sizes',
  fillings: 'roscon.fillings',
  outside: 'roscon.outside',
  inside: 'roscon.inside',
  outsideAlt: { redondo: 'roscon.outsideAlt', alargado: 'roscon.outsideLongAlt' },
  insideAlt: 'roscon.insideAlt',
  yours: 'roscon.yours',
  summary: 'roscon.summary',
  order: 'roscon.order',
  directions: 'visit.directions',
} as const;

// Lo que sale elegido al entrar: el tercer tamaño y el segundo relleno (medio, de nata).
export const DEFAULT_SIZE_INDEX = 2;
export const DEFAULT_FILLING_INDEX = 1;

// Del tamaño más pequeño al más grande: escala del dibujo y aro de cada botón, en píxeles.
export const SCALE_RANGE = { from: 0.56, to: 1 };
export const RING_SIZE_RANGE = { from: 12, to: 28 };
export const RING_STROKE_RANGE = { from: 3, to: 4.5 };

export const PLAIN_SWATCH = 'var(--color-roscon-plain)';
