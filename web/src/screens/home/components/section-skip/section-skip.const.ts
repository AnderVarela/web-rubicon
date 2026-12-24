import { SectionId } from '@screens/components/section-nav';

// Todas las secciones de la portada, en el orden en que se pintan.
export const PAGE_SECTIONS: SectionId[] = [
  SectionId.HOME,
  SectionId.PALMERITAS,
  SectionId.ROSCON,
  SectionId.BREAD,
  SectionId.ABOUT,
  SectionId.REVIEWS,
  SectionId.INSTAGRAM,
  SectionId.VISIT,
];

export const SECTION_SKIP_MESSAGES = { label: 'common.skipSection' } as const;
