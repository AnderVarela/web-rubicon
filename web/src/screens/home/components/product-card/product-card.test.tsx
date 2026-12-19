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
  it('se nombra con su texto visible y abre la ficha al pulsarla', async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();
    renderWithProviders(<ProductCard product={masaMadre} onOpen={onOpen} />);

    // jsdom no separa con espacios los bloques; el navegador sí («Pan de masa madre 4,20 € …»).
    const card = screen.getByRole('button', { name: new RegExp(`^${masaMadre.nombre}\\s*4,20`) });
    expect(card).toHaveAccessibleName(expect.stringContaining(masaMadre.descripcion));
    expect(card).toHaveAccessibleName(expect.stringMatching(new RegExp(`${t('product.cardDetail')}$`)));

    await user.click(card);
    expect(onOpen).toHaveBeenCalledWith(masaMadre);
  });

  it('incluye en el nombre «Consultar en tienda» y la etiqueta tal como se ven', () => {
    renderWithProviders(<ProductCard product={zamburinas} onOpen={vi.fn()} />);

    const card = screen.getByRole('button', { name: new RegExp(zamburinas.nombre) });
    expect(card).toHaveAccessibleName(expect.stringContaining(zamburinas.etiqueta!));
    expect(card).toHaveAccessibleName(expect.stringMatching(new RegExp(`${t('price.ask')}\\s*${t('price.askNote')}`)));
  });
});
