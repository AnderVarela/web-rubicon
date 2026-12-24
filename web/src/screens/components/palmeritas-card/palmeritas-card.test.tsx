import { screen } from '@testing-library/react';
import { CONTENT, type Categoria } from '@/content';
import { renderWithProviders, t } from '@test/render-with-providers';
import { CATALOGO_DE_PRUEBA, PALMERITAS, PANES } from '@test/catalogo.fixture';
import { PalmeritasCard } from './palmeritas-card';

describe('PalmeritasCard', () => {
  const original: Categoria[] = CONTENT.catalogo;

  afterEach(() => {
    CONTENT.catalogo = original;
  });

  it('lleva a las palmeritas diciendo cuántas hay, también desde otra página', () => {
    CONTENT.catalogo = CATALOGO_DE_PRUEBA;
    renderWithProviders(<PalmeritasCard fromHome={false} />);

    const link = screen.getByRole('link', { name: t('palmeritas.cardLink', { count: PALMERITAS.productos.length }) });
    expect(link).toHaveAttribute('href', '/#palmeritas');
  });

  it('no aparece si no hay palmeritas en el catálogo', () => {
    CONTENT.catalogo = [PANES];
    const { container } = renderWithProviders(<PalmeritasCard />);

    expect(container).toBeEmptyDOMElement();
  });
});
