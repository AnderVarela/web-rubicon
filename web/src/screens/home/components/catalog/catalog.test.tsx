import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders, t } from '@test/render-with-providers';
import { CONTENT } from '@/content';
import { CATALOGO_DE_PRUEBA, EMPANADAS } from '@test/catalogo.fixture';
import { Catalog } from './catalog';

describe('Catalog', () => {
  const original = CONTENT.catalogo;
  afterEach(() => {
    CONTENT.catalogo = original;
  });

  it('el visitante salta a una categoría, abre una pieza y vuelve a la tarjeta al cerrar', async () => {
    const user = userEvent.setup();
    CONTENT.catalogo = CATALOGO_DE_PRUEBA;
    renderWithProviders(<Catalog />);

    expect(screen.getByRole('region', { name: t('catalog.title').replace(/<\/?em>/g, '') })).toHaveAttribute('id', 'catalogo');
    const categories = screen.getByRole('navigation', { name: t('catalog.categories') });
    await user.click(within(categories).getByRole('link', { name: /Empanadas/ }));
    expect(window.location.hash).toBe('#catalogo-empanadas');

    const empanadas = screen.getByRole('region', { name: t('catalog.region', { category: 'Empanadas' }) });
    const card = within(empanadas).getAllByRole('button')[0];
    await user.click(card);

    const product = EMPANADAS.productos[0];
    const sheet = screen.getByRole('dialog', { name: product.nombre });
    expect(within(sheet).getByText('Empanadas')).toBeInTheDocument();

    await user.click(within(sheet).getByRole('button', { name: t('product.close') }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(card).toHaveFocus();
  });

  it('muestra «Próximamente» en lugar de las categorías si web.json no trae catálogo', () => {
    CONTENT.catalogo = [];
    renderWithProviders(<Catalog />);

    expect(screen.getByRole('heading', { level: 3, name: t('catalog.soon.title').replace(/<\/?em>/g, '') })).toBeInTheDocument();
    expect(screen.getByText(t('catalog.introEmpty'))).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: t('catalog.categories') })).not.toBeInTheDocument();
    expect(screen.queryByText(t('catalog.priceNote'))).not.toBeInTheDocument();
  });
});
