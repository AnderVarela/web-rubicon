import { renderWithProviders } from '@test/render-with-providers';
import { Marquee } from './marquee';

describe('Marquee', () => {
  it('es decorativa: repite las frases en pantalla, pero no al lector de pantalla', () => {
    const { container } = renderWithProviders(<Marquee phrases={['Obrador artesano', 'Desde 2005']} />);

    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
    expect(container.textContent?.match(/Desde 2005/g)!.length % 2).toBe(0);
  });

  it('no deja una banda vacía si web.json no trae frases', () => {
    const { container } = renderWithProviders(<Marquee phrases={[]} />);

    expect(container).toBeEmptyDOMElement();
  });
});
