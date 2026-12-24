import { findPalmeritas, type Contenido } from '@/content';
import { SITE_FOOTER_ID } from '@screens/components/site-footer';
import { SectionId } from '@screens/components/section-nav';
import { PAGE_SECTIONS } from './section-skip.const';

type SectionContent = Pick<Contenido, 'catalogo' | 'roscones'>;

const isRendered = (id: SectionId, { catalogo, roscones }: SectionContent) => {
  if (id === SectionId.ROSCON) return roscones.visible;
  if (id === SectionId.PALMERITAS) return Boolean(findPalmeritas(catalogo));
  return true;
};

// La siguiente sección que se pinta; después de la última, el pie.
export const getSkipTarget = (id: SectionId, content: SectionContent): string =>
  PAGE_SECTIONS.slice(PAGE_SECTIONS.indexOf(id) + 1).find((next) => isRendered(next, content)) ?? SITE_FOOTER_ID;
