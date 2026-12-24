import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act } from 'react';
import { motionStore } from '@hooks/use-motion-preference';
import { renderWithProviders } from '@test/render-with-providers';
import { FaqItem } from './faq-item';

interface FakeAnimation {
  onfinish: (() => void) | null;
  cancel: () => void;
}

const renderItem = () => {
  renderWithProviders(<FaqItem question="¿Abrís los domingos?">No, cerramos.</FaqItem>);
  const question = screen.getByText('¿Abrís los domingos?');
  return { question, details: question.closest('details') };
};

describe('FaqItem', () => {
  const animations: FakeAnimation[] = [];
  const animate = vi.fn(() => {
    const animation: FakeAnimation = { onfinish: null, cancel: vi.fn() };
    animations.push(animation);
    return animation as unknown as Animation;
  });
  const original = Element.prototype.animate;

  beforeEach(() => {
    animations.length = 0;
    animate.mockClear();
    Element.prototype.animate = animate as unknown as typeof original;
  });

  afterEach(() => {
    Element.prototype.animate = original;
  });

  it('al cerrar mantiene la respuesta a la vista hasta que acaba la animación', async () => {
    const user = userEvent.setup();
    const { question, details } = renderItem();

    await user.click(question);
    expect(details).toHaveAttribute('open');
    act(() => animations[0].onfinish?.());

    await user.click(question);
    expect(details).toHaveAttribute('open');
    act(() => animations[1].onfinish?.());
    expect(details).not.toHaveAttribute('open');
  });

  it('si se pulsa otra vez mientras se cierra, se queda abierta', async () => {
    const user = userEvent.setup();
    const { question, details } = renderItem();

    await user.click(question);
    await user.click(question);
    await user.click(question);
    expect(animations[1].cancel).toHaveBeenCalled();
    act(() => animations[2].onfinish?.());

    expect(details).toHaveAttribute('open');
  });

  it('se abre y se cierra sin animación si el visitante la ha detenido', async () => {
    act(() => motionStore.toggle());
    const user = userEvent.setup();
    const { question, details } = renderItem();

    await user.click(question);
    expect(details).toHaveAttribute('open');
    await user.click(question);
    expect(details).not.toHaveAttribute('open');
    expect(animate).not.toHaveBeenCalled();
  });
});
