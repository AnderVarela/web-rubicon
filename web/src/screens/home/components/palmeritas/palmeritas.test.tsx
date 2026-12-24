import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders, t } from '@test/render-with-providers';
import { PALMERITAS } from '@test/catalogo.fixture';
import { Palmeritas } from './palmeritas';
import { VISIBLE_MOBILE } from './palmeritas.const';
import { getCommonPrice } from './palmeritas.helper';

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

  it('si una cuesta distinto, dice el precio común y el suyo', () => {
    const [first, ...rest] = PALMERITAS.productos;
    renderWithProviders(<Palmeritas category={{ ...PALMERITAS, productos: [{ ...first, precio: 6 }, ...rest] }} onOpenProduct={vi.fn()} />);

    expect(screen.getByText(new RegExp(`5,75\\s€ el ¼ kg \\(${first.nombre}, 6,00\\s€\\)\\.`))).toBeInTheDocument();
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

describe('getCommonPrice', () => {
  const [product] = PALMERITAS.productos;
  const withPrices = (...prices: (number | null)[]) => prices.map((precio) => ({ ...product, precio }));

  it('no da precio común si falta alguno, si no hay mayoría o si la unidad cambia', () => {
    expect(getCommonPrice([])).toBeNull();
    expect(getCommonPrice(withPrices(5, 5, null))).toBeNull();
    expect(getCommonPrice(withPrices(5, 6))).toBeNull();
    expect(getCommonPrice([product, product, { ...product, unidad: 'unidad' }])).toBeNull();
  });
});
