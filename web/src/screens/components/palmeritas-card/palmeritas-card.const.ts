export enum PalmeritasCardTone {
  LIGHT = 'light',
  INK = 'ink',
}

export const DEFAULT_PALMERITAS_CARD_TONE = PalmeritasCardTone.LIGHT;

export const PALMERITAS_CARD_MESSAGES = {
  title: 'palmeritas.cardTitle',
  link: 'palmeritas.cardLink',
  photoAlt: 'palmeritas.cardPhotoAlt',
} as const;

export const PALMERITAS_CARD_PHOTO_SIZES = '(min-width: 1024px) 194px, 124px';
