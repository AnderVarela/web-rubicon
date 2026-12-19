import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders, t } from '@test/render-with-providers';
import type { Producto } from '@/content';
import { ProductSheet } from './product-sheet';

// Producto propio del test: el catálogo de web.json cambia con cada exportación.
const panes = { nombre: 'Panes' };
const espelta: Producto = {
  id: 'pan-de-espelta-y-semillas',
  nombre: 'Pan de espelta y semillas',
  descripcion: 'Espelta integral con pipas de girasol, lino y sésamo.',
  descripcionLarga: 'Espelta integral con pipas de girasol, lino y sésamo.',
  precio: 4.8,
  unidad: 'unidad',
  etiqueta: null,
  ingredientes: 'Harina de **espelta** integral, agua, semillas de girasol, lino y **sésamo**, masa madre, sal.',
  alergenos: ['Gluten', 'Sésamo'],
  foto: null,
  fotoFicha: null,
};

describe('ProductSheet', () => {
  it('enseña ingredientes, alérgenos y permite preguntar por WhatsApp por ese producto', () => {
    renderWithProviders(<ProductSheet product={espelta} categoryName={panes.nombre} onClose={vi.fn()} />);

    const sheet = screen.getByRole('dialog', { name: espelta.nombre });
    expect(within(sheet).getByRole('button', { name: t('product.close') })).toHaveFocus();
    expect(within(sheet).getByText('sésamo', { selector: 'strong' })).toBeInTheDocument();
    expect(within(sheet).getByRole('list', { name: t('product.allergens') })).toHaveTextContent('Sésamo');
    expect(within(sheet).getByText(t('product.traces'))).toBeInTheDocument();

    const whatsapp = within(sheet).getByRole('link', { name: new RegExp(t('product.whatsappTitle')) });
    expect(whatsapp.getAttribute('href')).toContain(encodeURIComponent(t('product.whatsappMessage', { product: espelta.nombre })));
  });

  it('se cierra con Escape o con el botón de cerrar', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    renderWithProviders(<ProductSheet product={espelta} categoryName={panes.nombre} onClose={onClose} />);

    await user.keyboard('{Escape}');
    await user.click(screen.getByRole('button', { name: t('product.close') }));

    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
