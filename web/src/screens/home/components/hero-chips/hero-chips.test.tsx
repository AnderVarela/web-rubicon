import { screen } from '@testing-library/react';
import { renderWithProviders, t } from '@test/render-with-providers';
import { CONTENT } from '@/content';
import { HeroChips } from './hero-chips';

describe('HeroChips', () => {
  const { valoracion } = CONTENT.resenas;

  afterEach(() => {
    CONTENT.resenas.valoracion = valoracion;
  });

  it('lleva al equipo y a las reseñas', () => {
    CONTENT.resenas.valoracion = 4.8;
    renderWithProviders(<HeroChips />);

    expect(screen.getByRole('link', { name: `${t('hero.team')} ${t('hero.meetTeam')}` })).toHaveAttribute('href', '#nosotros');
    const rating = `${t('common.rating', { rating: '4,8' })} ${t('hero.googleReviews', { total: CONTENT.resenas.total })}`;
    expect(screen.getByRole('link', { name: rating })).toHaveAttribute('href', '#resenas');
  });

  it('sin nota en web.json solo enseña el equipo', () => {
    CONTENT.resenas.valoracion = null;
    renderWithProviders(<HeroChips />);

    expect(screen.getAllByRole('link')).toHaveLength(1);
  });
});
