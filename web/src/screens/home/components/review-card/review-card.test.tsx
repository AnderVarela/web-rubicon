import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders, t } from '@test/render-with-providers';
import type { Resena } from '@/content';
import { ReviewCard } from './review-card';

// Reseñas propias del test: las de web.json cambian con cada exportación.
const NOW = new Date('2026-10-18T12:00:00Z');
const marta: Resena = {
  autor: 'Marta G.',
  puntuacion: 5,
  texto: 'El pan de masa madre aguanta tres días como recién hecho. Y siempre te atienden con una sonrisa.',
  publicadaEn: '2026-10-04T09:00:00Z',
};
const javier: Resena = {
  autor: 'Javier R.',
  puntuacion: 4,
  texto:
    'El pan es de lo mejor que he probado en Madrid y las palmeritas son un vicio. Le quito una estrella porque los sábados por la mañana se forma bastante cola y a veces la hogaza de centeno se acaba antes de las doce. Mi consejo: ve pronto o pide que te la guarden llamando el día antes. Aun así, volveré cada semana.',
  publicadaEn: '2026-09-18T09:00:00Z',
};

describe('ReviewCard', () => {
  it('despliega una reseña larga con «Leer más» y la vuelve a recoger', async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <ul>
        <ReviewCard review={javier} now={NOW} />
      </ul>,
    );

    const toggle = screen.getByRole('button', { name: t('reviews.more') });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(toggle);
    expect(screen.getByRole('button', { name: t('reviews.less') })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('img', { name: t('common.rating', { rating: 4 }) })).toBeInTheDocument();
    expect(screen.getByText('hace 1 mes')).toBeInTheDocument();
  });

  it('no ofrece «Leer más» en una reseña corta y muestra su autor y antigüedad', () => {
    renderWithProviders(
      <ul>
        <ReviewCard review={marta} now={NOW} />
      </ul>,
    );

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByText(marta.autor)).toBeInTheDocument();
    expect(screen.getByText('hace 2 semanas')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: t('common.rating', { rating: 5 }) })).toBeInTheDocument();
  });
});
