import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders, t } from '@test/render-with-providers';
import { CONTENT, type Categoria } from '@/content';
import { Hero } from './hero';

describe('Hero', () => {
  const original: Categoria[] = CONTENT.catalogo;

  afterEach(() => {
    CONTENT.catalogo = original;
  });

  it('presenta la panadería y lleva al pan con el botón principal', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Hero onOpenProduct={vi.fn()} />);

    expect(screen.getByRole('heading', { level: 1, name: t('hero.title') })).toBeInTheDocument();
    const section = screen.getByRole('region', { name: t('hero.title') });
    expect(section).toHaveAttribute('id', 'inicio');
    expect(within(section).getByRole('region', { name: t('stories.label') })).toBeInTheDocument();
    expect(within(section).getAllByRole('list', { name: t('hero.facts') })).toHaveLength(1);

    await user.click(screen.getByRole('link', { name: t('hero.ctaCatalog') }));
    expect(window.location.hash).toBe('#pan');
  });

  it('abre la ruta en la app de mapas en otra pestaña', () => {
    renderWithProviders(<Hero onOpenProduct={vi.fn()} />);

    const directions = screen.getByRole('link', { name: t('visit.directions') });
    expect(directions).toHaveAttribute('href', CONTENT.contacto.urlComoLlegar);
    expect(directions).toHaveAttribute('target', '_blank');
  });

  it('sin palmeritas en el catálogo no deja el hueco de las historias', () => {
    CONTENT.catalogo = [];
    renderWithProviders(<Hero onOpenProduct={vi.fn()} />);

    expect(screen.queryByRole('region', { name: t('stories.label') })).not.toBeInTheDocument();
    expect(screen.queryByText(t('hero.meetTeam'))).not.toBeInTheDocument();
  });
});
