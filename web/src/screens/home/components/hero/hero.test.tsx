import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders, t } from '@test/render-with-providers';
import { CONTENT } from '@/content';
import { Hero } from './hero';

describe('Hero', () => {
  it('presenta la panadería y lleva al pan con el botón principal', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Hero />);

    expect(screen.getByRole('heading', { level: 1, name: t('hero.title') })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: t('hero.title') })).toHaveAttribute('id', 'inicio');

    await user.click(screen.getByRole('link', { name: t('hero.ctaCatalog') }));
    expect(window.location.hash).toBe('#pan');
  });

  it('abre la ruta en la app de mapas en otra pestaña', () => {
    renderWithProviders(<Hero />);

    const directions = screen.getByRole('link', { name: t('visit.directions') });
    expect(directions).toHaveAttribute('href', CONTENT.contacto.urlComoLlegar);
    expect(directions).toHaveAttribute('target', '_blank');
  });

  it('la foto de la panera también lleva al pan', () => {
    renderWithProviders(<Hero />);

    expect(screen.getByRole('link', { name: t('hero.photoLink') })).toHaveAttribute('href', '#pan');
  });
});
