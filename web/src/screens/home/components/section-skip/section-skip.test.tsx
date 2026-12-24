import { screen } from '@testing-library/react';
import { renderWithProviders, t } from '@test/render-with-providers';
import { CONTENT } from '@/content';
import { SITE_FOOTER_ID } from '@screens/components/site-footer';
import { SectionId } from '@screens/components/section-nav';
import { SectionSkip } from './section-skip';
import { getSkipTarget } from './section-skip.helper';

describe('SectionSkip', () => {
  it('dice qué sección se salta y lleva a la siguiente', () => {
    renderWithProviders(<SectionSkip id={SectionId.BREAD} />);

    expect(screen.getByRole('link', { name: t('common.skipSection', { section: t('nav.bread') }) })).toHaveAttribute('href', `#${SectionId.ABOUT}`);
  });

  it('no lleva a secciones ocultas y, tras la última, va al pie', () => {
    const { catalogo, roscones } = CONTENT;

    expect(getSkipTarget(SectionId.PALMERITAS, { catalogo, roscones: { ...roscones, visible: true } })).toBe(SectionId.ROSCON);
    expect(getSkipTarget(SectionId.PALMERITAS, { catalogo, roscones: { ...roscones, visible: false } })).toBe(SectionId.BREAD);
    expect(getSkipTarget(SectionId.HOME, { catalogo: [], roscones: { ...roscones, visible: false } })).toBe(SectionId.BREAD);
    expect(getSkipTarget(SectionId.VISIT, CONTENT)).toBe(SITE_FOOTER_ID);
  });
});
