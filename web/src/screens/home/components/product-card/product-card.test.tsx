import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders, t } from '@test/render-with-providers';
import { producto } from '@test/catalogo.fixture';
import { ProductCard } from './product-card';
import { ProductCardVariant } from './product-card.const';

const fondant = producto('palmerita-fondant', 'Fondant', { etiqueta: 'Nueva' });

describe('ProductCard', () => {
  it('se nombra con su texto visible y abre la ficha al pulsarla', async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();
    renderWithProviders(<ProductCard product={fondant} variant={ProductCardVariant.DARK} detail="Clásicas" onOpen={onOpen} />);

    const card = screen.getByRole('button', { name: /Fondant Clásicas/ });
    expect(card).toHaveAccessibleName(expect.stringContaining('Nueva'));
    expect(card).toHaveAccessibleName(expect.stringMatching(new RegExp(`${t('product.cardDetail')}$`)));

    await user.click(card);
    expect(onOpen).toHaveBeenCalledWith(fondant);
  });

  it('en los resultados del buscador enseña el nombre completo', () => {
    renderWithProviders(<ProductCard product={fondant} variant={ProductCardVariant.LIGHT} name="Palmerita fondant" onOpen={vi.fn()} />);

    expect(screen.getByRole('button', { name: /Palmerita fondant/ })).toBeInTheDocument();
  });
});
