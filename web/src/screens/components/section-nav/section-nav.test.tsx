import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CONTENT } from '@/content';
import { renderWithProviders, t } from '@test/render-with-providers';
import { PANES } from '@test/catalogo.fixture';
import { SectionNav } from './section-nav';
import { SectionId, SectionNavVariant } from './section-nav.const';

describe('SectionNav', () => {
  it('lleva a cada sección de la portada y marca dónde está el usuario', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    renderWithProviders(<SectionNav variant={SectionNavVariant.MENU} activeId={SectionId.REVIEWS} onNavigate={onNavigate} />);

    const nav = screen.getByRole('navigation', { name: t('nav.label') });
    // Las reseñas no tienen entrada propia: cuentan como «Nosotros».
    expect(within(nav).getByRole('link', { current: 'location' })).toHaveAccessibleName(t('nav.about'));

    await user.click(within(nav).getByRole('link', { name: t('nav.visit') }));
    expect(onNavigate).toHaveBeenCalledWith(SectionId.VISIT, expect.anything());
  });

  it('desde una página legal vuelve a la portada antes de saltar a la sección', () => {
    renderWithProviders(<SectionNav variant={SectionNavVariant.FOOTER} fromHome={false} />);

    expect(screen.getByRole('link', { name: t('nav.bread') })).toHaveAttribute('href', '/#pan');
    expect(screen.queryByRole('link', { current: 'location' })).not.toBeInTheDocument();
  });

  it('no enlaza a las palmeritas si el catálogo no las trae', () => {
    const original = CONTENT.catalogo;
    CONTENT.catalogo = [PANES];
    renderWithProviders(<SectionNav variant={SectionNavVariant.HEADER} />);

    expect(screen.queryByRole('link', { name: t('nav.palmeritas') })).not.toBeInTheDocument();
    CONTENT.catalogo = original;
  });
});
