// Palmeritas de las historias, en orden: el id de web.json. Cada una tiene su foto vertical en
// assets/photos/historias/historia-<id>.jpg. Si falta la foto o la palmerita, se salta.
export const STORY_PRODUCT_IDS = [
  'palmeritas-24', // Pistacho
  'palmeritas-18', // Kinder
  'palmeritas-16', // Mermelada de fresa
  'palmeritas-15', // Fondant
  'palmeritas-21', // Lotus
  'palmeritas-23', // Pantera Rosa
  'palmeritas-22', // Oreo
  'palmeritas-20', // Limón
];

export const STORY_PHOTO_PREFIX = 'historia-';
// La primera es lo más grande de la portada: vite.config.ts la precarga.
export const FIRST_STORY_PHOTO = `${STORY_PHOTO_PREFIX}${STORY_PRODUCT_IDS[0]}`;
export const STORY_PHOTO_SIZES = '(min-width: 1024px) 380px, (min-width: 720px) 338px, 293px';

// Mantener pulsado detiene la historia; al soltar no se pasa a otra.
export const LONG_PRESS_MS = 280;

export const HERO_STORIES_MESSAGES = {
  label: 'stories.label',
  role: 'stories.role',
  previous: 'stories.previous',
  next: 'stories.next',
  pause: 'stories.pause',
  play: 'stories.play',
  position: 'stories.position',
  tag: 'nav.palmeritas',
  open: 'stories.open',
  openLabel: 'stories.openLabel',
  instagram: 'nav.instagram',
  count: 'palmeritas.cardTitle',
  endTitle: 'stories.endTitle',
  endAll: 'stories.endAll',
  endInstagram: 'stories.endInstagram',
} as const;
