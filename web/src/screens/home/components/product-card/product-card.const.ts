import { PhotoTone } from '@components/photo';

export const PRODUCT_CARD_MESSAGES = {
  detail: 'product.cardDetail',
  photoAlt: 'product.cardPhotoAlt',
} as const;

export enum ProductCardVariant {
  // Palmeritas, sobre fondo oscuro: foto vertical y nombre grande.
  DARK = 'dark',
  // La primera palmerita, a doble tamaño.
  DARK_BIG = 'darkBig',
  // «Nuestro pan»: foto apaisada y nombre pequeño.
  LIGHT = 'light',
}

// Ancho de la foto en cada rejilla: 4, 3 o 2 columnas las palmeritas; 6, 3 o 2 el resto.
export const PRODUCT_CARD_PHOTO_SIZES: Record<ProductCardVariant, string> = {
  [ProductCardVariant.DARK]: '(min-width: 1320px) 280px, (min-width: 1024px) 21vw, (min-width: 720px) 29vw, 44vw',
  [ProductCardVariant.DARK_BIG]: '(min-width: 1320px) 584px, (min-width: 1024px) 44vw, 60vw',
  [ProductCardVariant.LIGHT]: '(min-width: 1320px) 182px, (min-width: 1024px) 14vw, (min-width: 720px) 29vw, 44vw',
};

// Fondos que se alternan en las tarjetas que aún no tienen foto.
export const PLACEHOLDER_TONES = [PhotoTone.SAND, PhotoTone.PEACH, PhotoTone.ROSE, PhotoTone.OAT];
