export const ROSCON_TITLE_ID = 'roscon-titulo';
export const ROSCON_SIZES_ID = 'roscon-tamanos';
export const ROSCON_FILLINGS_ID = 'roscon-rellenos';

export const ROSCON_MESSAGES = {
  directions: 'visit.directions',
  sizes: 'roscon.sizes',
  fillings: 'roscon.fillings',
} as const;

// Aro que ilustra cada tamaño, de menor a mayor: diámetro y grosor en píxeles.
export const FIRST_RING = { size: 22, stroke: 5 };
export const RING_STEP = { size: 11, stroke: 1 };
export const MAX_RING_SIZE = 56;
