export const HERO_TITLE_ID = 'portada-titulo';

export const HERO_MESSAGES = {
  title: 'hero.title',
  intro: 'hero.intro',
  ctaCatalog: 'hero.ctaCatalog',
  ctaDirections: 'visit.directions',
  photoAlt: 'hero.photoAlt',
} as const;

// Ancho que ocupa la foto dentro del marco: algo menos de la mitad de la rejilla en escritorio, casi todo el ancho en móvil.
export const HERO_PHOTO_SIZES = '(min-width: 1320px) 410px, (min-width: 1024px) calc(36vw - 52px), calc(90vw - 32px)';
