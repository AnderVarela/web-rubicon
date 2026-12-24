import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Producto } from '@/content';
import { renderWithProviders, t } from '@test/render-with-providers';
import { producto } from '@test/catalogo.fixture';
import { ProductSheet } from './product-sheet';

// Producto propio del test: el catálogo de web.json cambia con cada exportación.
const espelta: Producto = producto('pan-de-espelta', 'Espelta', {
  nombreCompleto: 'Pan de espelta y semillas',
  precio: 4.8,
  unidad: 'unidad',
  ingredientes: 'Harina de **espelta** integral, agua y **sésamo**.',
  alergenos: ['Gluten', 'Sésamo'],
});

describe('ProductSheet', () => {
  it('enseña precio, ingredientes, alérgenos y permite preguntar por WhatsApp por ese producto', () => {
    renderWithProviders(<ProductSheet product={espelta} onClose={vi.fn()} />);

    const sheet = screen.getByRole('dialog', { name: espelta.nombreCompleto });
    expect(within(sheet).getByRole('button', { name: t('product.close') })).toHaveFocus();
    expect(within(sheet).getByText(t('catalog.priceNote'))).toBeInTheDocument();
    expect(within(sheet).getByText('sésamo', { selector: 'strong' })).toBeInTheDocument();
    expect(within(sheet).getByRole('list', { name: t('product.allergens') })).toHaveTextContent('Sésamo');
    expect(within(sheet).getByText(t('product.traces'))).toBeInTheDocument();
    expect(within(sheet).queryByText(t('product.pending.text'))).not.toBeInTheDocument();

    const whatsapp = within(sheet).getByRole('link', { name: new RegExp(t('product.whatsappTitle')) });
    expect(whatsapp.getAttribute('href')).toContain(encodeURIComponent(t('product.whatsappMessage', { product: espelta.nombreCompleto })));
  });

  it('avisa de que faltan los alérgenos en vez de dar a entender que no tiene', () => {
    renderWithProviders(<ProductSheet product={{ ...espelta, ingredientes: null, alergenos: null }} onClose={vi.fn()} />);

    expect(screen.getByText(t('product.pending.text'))).toBeInTheDocument();
    expect(screen.queryByText(t('product.noAllergens'))).not.toBeInTheDocument();
    expect(screen.getByText(t('product.traces'))).toBeInTheDocument();
  });

  it('se cierra con Escape o con el botón de cerrar', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    renderWithProviders(<ProductSheet product={espelta} onClose={onClose} />);

    await user.keyboard('{Escape}');
    await user.click(screen.getByRole('button', { name: t('product.close') }));

    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
