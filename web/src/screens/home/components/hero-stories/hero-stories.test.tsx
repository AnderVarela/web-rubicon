import { act, fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders, t } from '@test/render-with-providers';
import { producto } from '@test/catalogo.fixture';
import { CONTENT, findPalmeritas, type Categoria } from '@/content';
import { motionStore } from '@hooks/use-motion-preference';
import { HeroStories } from './hero-stories';
import { LONG_PRESS_MS, STORY_PRODUCT_IDS } from './hero-stories.const';
import { getStories, isNearby, wrapIndex } from './hero-stories.helper';
import { getStoryPhoto } from './hero-stories.photos';

const palmeritas = findPalmeritas(CONTENT.catalogo) as Categoria;
const stories = getStories(STORY_PRODUCT_IDS, palmeritas, getStoryPhoto);
const button = (id: string, values?: Record<string, string>) => screen.getByRole('button', { name: t(id, values) });
const openButton = (position: number) => button('stories.openLabel', { product: stories[position].product.nombreCompleto });
// La barra de arriba marca el tiempo: cuando termina su animación, pasa a la siguiente.
const finishBar = () => {
  const bar = screen.getByRole('region').querySelector('.segments') as HTMLElement;
  // jsdom no tiene AnimationEvent y React escucha entonces el nombre antiguo del evento.
  const name = 'AnimationEvent' in window ? 'animationend' : 'webkitAnimationEnd';
  fireEvent(bar.querySelector('.current') as HTMLElement, new Event(name, { bubbles: true }));
};

describe('HeroStories', () => {
  it('todas las palmeritas elegidas siguen en web.json y tienen su foto vertical', () => {
    expect(stories).toHaveLength(STORY_PRODUCT_IDS.length);
  });

  it('se pasa de una a otra y abre la ficha de la que se ve', async () => {
    const user = userEvent.setup();
    const onOpenProduct = vi.fn();
    renderWithProviders(<HeroStories onOpenProduct={onOpenProduct} />);

    expect(openButton(0)).toBeInTheDocument();
    await user.click(button('stories.next'));
    await user.click(openButton(1));
    expect(onOpenProduct).toHaveBeenCalledWith(stories[1].product);

    await user.click(button('stories.previous'));
    expect(openButton(0)).toBeInTheDocument();
  });

  it('avanza sola y termina invitando a ver todas; después vuelve a empezar', () => {
    renderWithProviders(<HeroStories onOpenProduct={vi.fn()} />);

    stories.forEach(finishBar);
    expect(screen.getByRole('link', { name: t('stories.endAll') })).toHaveAttribute('href', '#palmeritas');
    expect(screen.getByText(t('palmeritas.cardTitle', { count: palmeritas.productos.length }))).toBeInTheDocument();

    finishBar();
    expect(openButton(0)).toBeInTheDocument();
  });

  it('se puede pausar, y entonces el lector de pantalla anuncia cada cambio', async () => {
    const user = userEvent.setup();
    renderWithProviders(<HeroStories onOpenProduct={vi.fn()} />);
    const player = screen.getByRole('region', { name: t('stories.label') });
    const live = player.querySelector('[aria-live]');
    expect(live).toHaveAttribute('aria-live', 'off');

    await user.click(button('stories.pause'));
    expect(player).toHaveClass('stopped');
    expect(live).toHaveAttribute('aria-live', 'polite');
    expect(live).toHaveTextContent(t('stories.position', { position: 1, count: stories.length + 1 }));

    await user.click(button('stories.play'));
    act(() => (document.activeElement as HTMLElement).blur());
    expect(player).not.toHaveClass('stopped');
  });

  it('mantener pulsado la detiene y al soltar no cambia', () => {
    let now = 1000;
    vi.spyOn(performance, 'now').mockImplementation(() => now);
    renderWithProviders(<HeroStories onOpenProduct={vi.fn()} />);
    const next = button('stories.next');

    fireEvent.pointerDown(next);
    expect(screen.getByRole('region')).toHaveClass('stopped');
    now += LONG_PRESS_MS + 100;
    fireEvent.pointerUp(next);
    fireEvent.click(next);
    expect(screen.getByRole('region')).not.toHaveClass('stopped');
    expect(openButton(0)).toBeInTheDocument();

    // Con el teclado no hay pulsación larga.
    fireEvent.click(next);
    expect(openButton(1)).toBeInTheDocument();
  });

  it('sin animaciones no avanza sola, pero se puede pasar a mano', async () => {
    const user = userEvent.setup();
    act(() => motionStore.toggle());
    renderWithProviders(<HeroStories onOpenProduct={vi.fn()} />);

    expect(screen.queryByRole('button', { name: t('stories.pause') })).not.toBeInTheDocument();
    finishBar();
    expect(openButton(0)).toBeInTheDocument();
    await user.click(button('stories.next'));
    expect(openButton(1)).toBeInTheDocument();
  });

  it('salta las que ya no están en el catálogo o no tienen foto', () => {
    const catalogo: Categoria = { id: 'palmeritas', nombre: 'Palmeritas', productos: [producto('a', 'A'), producto('b', 'B')] };
    const photo = { src: '/a.jpg', sources: [], preview: null };

    expect(getStories(['a', 'b', 'c'], catalogo, (id) => (id === 'b' ? null : photo)).map(({ product }) => product.id)).toEqual(['a']);
    expect(getStories(['a'], null, () => photo)).toEqual([]);
  });

  it('da la vuelta en los dos extremos y solo carga las vecinas', () => {
    expect(wrapIndex(-1, 9)).toBe(8);
    expect(wrapIndex(9, 9)).toBe(0);
    expect([0, 1, 2, 7, 8].map((index) => isNearby(index, 0, 9))).toEqual([true, true, false, false, true]);
  });
});
