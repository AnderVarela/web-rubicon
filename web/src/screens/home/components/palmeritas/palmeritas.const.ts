export const PALMERITAS_TITLE_ID = 'palmeritas-titulo';
export const PALMERITAS_LIST_ID = 'palmeritas-lista';

export const PALMERITAS_MESSAGES = {
  title: 'palmeritas.title',
  lead: 'palmeritas.lead',
  leadPrice: 'palmeritas.leadPrice',
  leadPriceExcept: 'palmeritas.leadPriceExcept',
  priceException: 'palmeritas.priceException',
  leadDetail: 'palmeritas.leadDetail',
  leadPhoto: 'palmeritas.leadPhoto',
  filters: 'palmeritas.filters',
  all: 'palmeritas.all',
  shown: 'palmeritas.shown',
  showAll: 'palmeritas.showAll',
  priceNote: 'catalog.priceNote',
} as const;

// Filtro «Todas» (el resto son las familias de web.json).
export const ALL_FAMILIES = 'todas';

// Con más palmeritas a otro precio, la frase de la cabecera sería una lista.
export const MAX_PRICE_EXCEPTIONS = 3;

// Cuántas se ven de entrada para que la rejilla de 4, 3 o 2 columnas quede completa.
// Desde tableta la primera va a doble tamaño.
export const VISIBLE_DESKTOP = 9;
export const VISIBLE_TABLET = 8;
export const VISIBLE_MOBILE = 6;
