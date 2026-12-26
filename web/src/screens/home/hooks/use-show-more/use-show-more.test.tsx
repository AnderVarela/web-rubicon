import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders, t } from '@test/render-with-providers';
import { PALMERITAS } from '@test/catalogo.fixture';
import { motionStore } from '@hooks/use-motion-preference';
import { Palmeritas } from '@screens/home/components/palmeritas';
import { VISIBLE_MOBILE } from '@screens/home/components/palmeritas/palmeritas.const';

const total = PALMERITAS.productos.length;
const ROW = 100;
const HIDDEN = (total - VISIBLE_MOBILE) * ROW;

const getList = () => document.getElementById('palmeritas-lista')!;

// jsdom no tiene Element.animate: cada animación queda en marcha hasta que el test la termina.
const mockAnimate = () => {
  const animations: Animation[] = [];
  Element.prototype.animate = vi.fn(() => {
    const animation = { onfinish: null, cancel: vi.fn() } as unknown as Animation;
    animations.push(animation);
    return animation;
  });
  return () => act(() => [...animations].forEach((animation) => animation.onfinish?.({} as AnimationPlaybackEvent)));
};

const renderExpanded = async () => {
  const user = userEvent.setup();
  const scrollBy = vi.spyOn(window, 'scrollBy').mockImplementation(() => undefined);
  renderWithProviders(<Palmeritas category={PALMERITAS} onOpenProduct={vi.fn()} />);
  // jsdom tampoco calcula posiciones: cada elemento ocupa una fila y la lista acaba donde el último.
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function rect(this: Element) {
    const list = getList();
    const rows = this === list ? list.children.length : Array.from(list.children).indexOf(this) + 1;
    return { bottom: rows * ROW } as DOMRect;
  });
  await user.click(screen.getByRole('button', { name: t('palmeritas.showAll', { count: total }) }));
  expect(scrollBy).not.toHaveBeenCalled();
  return { user, scrollBy, button: screen.getByRole('button', { name: t('catalog.showLess') }) };
};

describe('useShowMore', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    Reflect.deleteProperty(Element.prototype, 'animate');
  });

  it('recoge la lista con un fundido, sin que el botón se mueva de la pantalla', async () => {
    const finish = mockAnimate();
    const { user, scrollBy, button } = await renderExpanded();

    await user.click(button);
    // El botón ya ofrece desplegar, pero las tarjetas siguen ahí mientras se desvanecen.
    expect(button).toHaveAccessibleName(t('palmeritas.showAll', { count: total }));
    expect(getList().children).toHaveLength(total);
    expect(scrollBy).not.toHaveBeenCalled();

    finish();
    expect(getList().children).toHaveLength(VISIBLE_MOBILE);
    expect(scrollBy).toHaveBeenCalledExactlyOnceWith({ top: -HIDDEN, behavior: 'instant' });
    expect(getList().animate).toHaveBeenLastCalledWith([{ opacity: 0, offset: 0 }], expect.anything());
    expect(button).toHaveFocus();
  });

  it('si se vuelve a desplegar a mitad, se queda desplegada', async () => {
    const finish = mockAnimate();
    const { user, button } = await renderExpanded();

    await user.click(button);
    await user.click(button);
    finish();

    expect(button).toHaveAccessibleName(t('catalog.showLess'));
    expect(getList().children).toHaveLength(total);
  });

  it('con las animaciones detenidas, la recoge al momento y el botón tampoco se mueve', async () => {
    mockAnimate();
    motionStore.toggle();
    const { user, scrollBy, button } = await renderExpanded();

    await user.click(button);
    expect(Element.prototype.animate).not.toHaveBeenCalled();
    expect(getList().children).toHaveLength(VISIBLE_MOBILE);
    expect(scrollBy).toHaveBeenCalledExactlyOnceWith({ top: -HIDDEN, behavior: 'instant' });
    expect(button).toHaveFocus();
  });
});
