import { renderWithProviders } from '@test/render-with-providers';
import { Seal } from './seal';

describe('Seal', () => {
  it('es decorativo: el lector de pantalla no repite la línea de la portada', () => {
    const { container } = renderWithProviders(<Seal line="Obrador artesano · Fuenlabrada" />);

    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('separa el final y el principio del texto para que el círculo se lea seguido', () => {
    const { container } = renderWithProviders(<Seal line="Obrador" />);

    expect(container.querySelector('textPath')?.textContent).toBe('OBRADOR\u00A0·\u00A0');
  });
});
