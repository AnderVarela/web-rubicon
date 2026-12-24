import { screen, within } from '@testing-library/react';
import { renderWithProviders, t } from '@test/render-with-providers';
import { CONTENT } from '@/content';
import { HeroFacts } from './hero-facts';

// La hora es un límite externo: se fija para que el estado sea predecible.
const at = (iso: string) => vi.useFakeTimers({ now: new Date(iso), toFake: ['Date'] });

describe('HeroFacts', () => {
  afterEach(() => vi.useRealTimers());

  it('dice si está abierto y lleva al horario, a la ruta y a las reseñas', () => {
    at('2026-10-20T08:30:00Z'); // martes, 10:30 en Madrid
    renderWithProviders(<HeroFacts />);

    const [today, where, google] = within(screen.getByRole('list', { name: t('hero.facts') })).getAllByRole('link');

    expect(today).toHaveAccessibleName(`${t('hero.today')} ${t('status.open')} ${t('status.until', { time: '14:30' })}`);
    expect(today).toHaveAttribute('href', '#visitanos');

    expect(where).toHaveAccessibleName(`${t('hero.where')} ${CONTENT.contacto.direccion} ${CONTENT.contacto.localidad}`);
    expect(where).toHaveAttribute('href', CONTENT.contacto.urlComoLlegar);
    expect(where).toHaveAttribute('target', '_blank');

    expect(google).toHaveAccessibleName(
      `${t('hero.google')} ${t('common.rating', { rating: '4,8' })} ${t('hero.reviews', { total: CONTENT.resenas.total })}`,
    );
    expect(google).toHaveAttribute('href', '#resenas');
  });

  it('no deja un hueco para la nota si web.json no la trae', () => {
    const { valoracion } = CONTENT.resenas;
    CONTENT.resenas.valoracion = null;
    renderWithProviders(<HeroFacts />);

    expect(screen.getAllByRole('link')).toHaveLength(2);
    expect(screen.queryByText(t('hero.google'))).not.toBeInTheDocument();
    CONTENT.resenas.valoracion = valoracion;
  });
});
