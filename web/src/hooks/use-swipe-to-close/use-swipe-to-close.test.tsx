import { useState } from 'react';
import { fireEvent, screen, waitFor } from '@testing-library/react';
import { renderWithProviders, t } from '@test/render-with-providers';
import { Button } from '@components/button';
import { Dialog, DialogPlacement } from '@components/dialog';

const Harness = ({ placement = DialogPlacement.BOTTOM }: { placement?: DialogPlacement }) => {
  const [open, setOpen] = useState(true);
  return (
    <Dialog open={open} onClose={() => setOpen(false)} label={t('brand.name')} placement={placement} swipeToClose>
      <Button onClick={() => setOpen(false)}>{t('common.close')}</Button>
    </Dialog>
  );
};

const renderPanel = (placement?: DialogPlacement) => {
  renderWithProviders(<Harness placement={placement} />);
  const panel = screen.getByRole('dialog');
  Object.defineProperty(panel, 'offsetHeight', { value: 600 });
  return panel;
};

const drag = (panel: HTMLElement, path: [x: number, y: number][]) => {
  const [first, ...rest] = path.map(([clientX, clientY]) => ({ touches: [{ clientX, clientY }] }));
  fireEvent.touchStart(panel, first);
  return rest.map((point) => fireEvent.touchMove(panel, point));
};

const expectClosed = () => waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
// Un panel que se está cerrando libera enseguida el scroll de la página.
const expectOpen = () => expect(document.body).toHaveAttribute('data-scroll-lock', 'true');

describe('useSwipeToClose', () => {
  it('sigue al dedo y se cierra al soltarlo lejos', async () => {
    const panel = renderPanel();

    const [notPrevented] = drag(panel, [[100, 100], [100, 180], [100, 300]]);
    expect(notPrevented).toBe(false);
    expect(panel.style.transform).toBe('translateY(200px)');

    fireEvent.touchEnd(panel);
    await expectClosed();
  });

  it('vuelve a su sitio si el gesto es corto o el dedo vuelve hacia arriba', () => {
    const panel = renderPanel();

    drag(panel, [[100, 100], [100, 115]]);
    fireEvent.touchEnd(panel);
    expect(panel.style.transform).toBe('');
    expectOpen();

    drag(panel, [[100, 100], [100, 320], [100, 110]]);
    fireEvent.touchEnd(panel);
    expect(panel.style.transform).toBe('');
    expectOpen();
  });

  it('deja hacer scroll mientras quede contenido por encima', () => {
    const panel = renderPanel();
    panel.scrollTop = 80;

    const [notPrevented] = drag(panel, [[100, 100], [100, 180]]);
    expect(notPrevented).toBe(true);

    // Aunque llegue arriba en el mismo gesto: para cerrar hay que volver a deslizar.
    panel.scrollTop = 0;
    fireEvent.touchMove(panel, { touches: [{ clientX: 100, clientY: 400 }] });
    fireEvent.touchEnd(panel);
    expect(panel.style.transform).toBe('');
    expectOpen();
  });

  it('no reacciona al deslizar hacia arriba, de lado o con dos dedos', () => {
    const panel = renderPanel();

    drag(panel, [[100, 300], [100, 200], [100, 600]]);
    fireEvent.touchEnd(panel);
    drag(panel, [[100, 100], [300, 150], [300, 400]]);
    fireEvent.touchEnd(panel);
    fireEvent.touchStart(panel, { touches: [{ clientX: 100, clientY: 100 }, { clientX: 200, clientY: 100 }] });
    fireEvent.touchMove(panel, { touches: [{ clientX: 100, clientY: 400 }, { clientX: 200, clientY: 400 }] });
    fireEvent.touchEnd(panel);

    expect(panel.style.transform).toBe('');
    expectOpen();
  });

  it('solo actúa en la hoja inferior', () => {
    const panel = renderPanel(DialogPlacement.SIDE);

    drag(panel, [[100, 100], [100, 400]]);
    fireEvent.touchEnd(panel);

    expectOpen();
  });
});
