import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders, t } from '@test/render-with-providers';
import { PALMERITAS } from '@test/catalogo.fixture';
import { Palmeritas } from './palmeritas';
import { VISIBLE_MOBILE } from './palmeritas.const';

const total = PALMERITAS.productos.length;
const getCards = () => within(document.getElementById('palmeritas-lista')!).getAllByRole('button');

describe('Palmeritas', () => {
  it('cuenta cuántas hay, dice su precio y las despliega todas llevando el foco a la primera nueva', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Palmeritas category={PALMERITAS} onOpenProduct={vi.fn()} />);

    expect(screen.getByRole('heading', { level: 2, name: t('palmeritas.title', { count: total }) })).toBeInTheDocument();
    expect(screen.getByText(/5,75\s€ el ¼ kg/)).toBeInTheDocument();
    expect(getCards()).toHaveLength(VISIBLE_MOBILE);

    await user.click(screen.getByRole('button', { name: t('palmeritas.showAll', { count: total }) }));
    expect(getCards()).toHaveLength(total);
    expect(getCards()[VISIBLE_MOBILE]).toHaveFocus();

    await user.click(screen.getByRole('button', { name: t('catalog.showLess') }));
    expect(getCards()).toHaveLength(VISIBLE_MOBILE);
  });

  it('filtra por familia, anuncia cuántas quedan y abre la ficha de la elegida', async () => {
    const user = userEvent.setup();
    const onOpenProduct = vi.fn();
    renderWithProviders(<Palmeritas category={PALMERITAS} onOpenProduct={onOpenProduct} />);

    const filters = screen.getByRole('group', { name: t('palmeritas.filters') });
    await user.click(within(filters).getByRole('button', { name: /^Clásicas/ }));

    expect(within(filters).getByRole('button', { name: /^Clásicas/ })).toHaveAttribute('aria-pressed', 'true');
    expect(getCards()).toHaveLength(2);
    expect(screen.getByText(t('palmeritas.shown', { count: 2 }))).toBeInTheDocument();

    await user.click(getCards()[0]);
    expect(onOpenProduct).toHaveBeenCalledWith(PALMERITAS.productos[5]);
  });
});
