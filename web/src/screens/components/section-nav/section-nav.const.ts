export enum SectionId {
  HOME = 'inicio',
  PALMERITAS = 'palmeritas',
  ROSCON = 'roscon',
  BREAD = 'pan',
  ABOUT = 'nosotros',
  REVIEWS = 'resenas',
  INSTAGRAM = 'instagram',
  VISIT = 'visitanos',
}

export interface NavItem {
  id: SectionId;
  messageId: string;
  // Secciones que también cuentan como esta al marcar dónde está el visitante.
  covers?: SectionId;
}

// Secciones del menú, en el orden de la página.
export const NAV_ITEMS: NavItem[] = [
  { id: SectionId.PALMERITAS, messageId: 'nav.palmeritas', covers: SectionId.ROSCON },
  { id: SectionId.BREAD, messageId: 'nav.bread' },
  { id: SectionId.ABOUT, messageId: 'nav.about', covers: SectionId.REVIEWS },
  { id: SectionId.VISIT, messageId: 'nav.visit', covers: SectionId.INSTAGRAM },
];

// Nombre de la sección visible, para la barra inferior del móvil.
export const SECTION_MESSAGES: Record<SectionId, string> = {
  [SectionId.HOME]: 'nav.home',
  [SectionId.PALMERITAS]: 'nav.palmeritas',
  [SectionId.ROSCON]: 'nav.roscon',
  [SectionId.BREAD]: 'nav.bread',
  [SectionId.ABOUT]: 'nav.about',
  [SectionId.REVIEWS]: 'nav.reviews',
  [SectionId.INSTAGRAM]: 'nav.instagram',
  [SectionId.VISIT]: 'nav.visit',
};

export enum SectionNavVariant {
  HEADER = 'header',
  FOOTER = 'footer',
  MENU = 'menu',
}

export const SECTION_NAV_MESSAGES = {
  label: 'nav.label',
} as const;

export const ARIA_CURRENT_LOCATION = 'location';
