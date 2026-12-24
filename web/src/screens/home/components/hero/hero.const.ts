export const HERO_TITLE_ID = 'portada-titulo';

export const HERO_MESSAGES = {
  title: 'hero.title',
  intro: 'hero.intro',
  ctaCatalog: 'hero.ctaCatalog',
  ctaDirections: 'visit.directions',
  photoLink: 'hero.photoLink',
} as const;

// Ancho que ocupa la foto dentro del marco: media rejilla en escritorio, casi todo el ancho en móvil.
export const HERO_PHOTO_SIZES = '(min-width: 1320px) 526px, (min-width: 1024px) calc(43vw - 40px), calc(100vw - 24px)';
