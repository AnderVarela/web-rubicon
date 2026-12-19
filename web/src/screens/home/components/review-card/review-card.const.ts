// A partir de esta longitud el texto se recorta a cuatro líneas con «Leer más».
export const LONG_REVIEW_LENGTH = 170;

export const REVIEW_CARD_MESSAGES = {
  rating: 'common.rating',
  google: 'reviews.google',
  more: 'reviews.more',
  less: 'reviews.less',
  quote: 'reviews.quote',
} as const;

export const MS_PER_DAY = 86_400_000;
export const DAYS_PER_WEEK = 7;
export const DAYS_PER_MONTH = 30;
export const DAYS_PER_YEAR = 365;

// Animación de «Leer más»: la misma duración y curva que el resto de la web (tokens.css).
export const TOGGLE_DURATION_TOKEN = '--duration-medium';
export const TOGGLE_EASING_TOKEN = '--ease-out-soft';
export const CLAMP_LINES = 4;
