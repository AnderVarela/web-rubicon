import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders, t } from '@test/render-with-providers';
import type { Producto } from '@/content';
import { ProductCard } from './product-card';

// Productos propios del test: el catálogo de web.json cambia con cada exportación.
const masaMadre: Producto = {
  id: 'pan-de-masa-madre',
  nombre: 'Pan de masa madre',
  descripcion: 'Corteza crujiente y miga abierta. 48 horas de fermentación lenta.',
  descripcionLarga: 'Nuestra pieza de siempre. Corteza crujiente, miga abierta y brillante.',
  precio: 4.2,
  unidad: 'unidad',
  etiqueta: null,
  ingredientes: 'Harina de **trigo**, agua, masa madre (**centeno**), sal.',
  alergenos: ['Gluten'],
  foto: null,
  fotoFicha: null,
};
const zamburinas: Producto = {
  id: 'empanada-de-zamburinas',
  nombre: 'Empanada de zamburiñas',
  descripcion: 'Solo cuando llegan buenas de la lonja.',
  descripcionLarga: 'Solo cuando llegan buenas de la lonja.',
  precio: null,
  unidad: 'unidad',
  etiqueta: 'De temporada',
  ingredientes: 'Harina de **trigo**, **zamburiñas**, cebolla, pimentón, aceite de oliva, **huevo**, sal.',
  alergenos: ['Gluten', 'Huevos', 'Moluscos'],
  foto: null,
  fotoFicha: null,
};

describe('ProductCard', () => {
  it('describe el producto con su precio y abre la ficha al pulsarlo', async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();
    renderWithProviders(<ProductCard product={masaMadre} onOpen={onOpen} />);

    const card = screen.getByRole('button', { name: new RegExp(`^${masaMadre.nombre}, 4,20`) });
    expect(screen.getByText(masaMadre.descripcion)).toBeInTheDocument();

    await user.click(card);
    expect(onOpen).toHaveBeenCalledWith(masaMadre);
  });

  it('anuncia «consultar precio» y la etiqueta cuando el producto no tiene precio', () => {
    renderWithProviders(<ProductCard product={zamburinas} onOpen={vi.fn()} />);

    expect(
      screen.getByRole('button', {
        name: t('product.cardLabel', { name: zamburinas.nombre, price: t('product.cardPriceAsk'), tag: zamburinas.etiqueta! }),
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(zamburinas.etiqueta!)).toBeInTheDocument();
  });
});
