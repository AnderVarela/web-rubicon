import { MOTION_STORAGE_KEY } from './use-motion-preference.const';
import { createMotionStore } from './use-motion-preference.helper';

describe('preferencia de movimiento', () => {
  it('parte de la elección guardada y la marca en el documento', () => {
    window.localStorage.setItem(MOTION_STORAGE_KEY, 'detenidas');
    const root = document.createElement('html');

    const store = createMotionStore(window.localStorage, root);

    expect(store.getPaused()).toBe(true);
    expect(root).toHaveAttribute('data-motion', 'paused');
  });

  it('sigue funcionando en esta visita aunque no se pueda guardar', () => {
    const broken = {
      getItem: () => {
        throw new Error('bloqueado');
      },
      setItem: () => {
        throw new Error('bloqueado');
      },
      removeItem: () => {
        throw new Error('bloqueado');
      },
    } as unknown as Storage;
    const root = document.createElement('html');
    const store = createMotionStore(broken, root);

    store.toggle();

    expect(store.getPaused()).toBe(true);
    expect(root).toHaveAttribute('data-motion', 'paused');
  });
});
