import { MOTION_ATTRIBUTE, MOTION_PAUSED_ATTRIBUTE_VALUE, MOTION_PAUSED_VALUE, MOTION_STORAGE_KEY } from './use-motion-preference.const';

// El almacenamiento puede fallar (navegación privada): entonces la elección vale solo para esta visita.
export const readStoredPaused = (storage: Storage | undefined) => {
  try {
    return storage?.getItem(MOTION_STORAGE_KEY) === MOTION_PAUSED_VALUE;
  } catch {
    return false;
  }
};

const storePaused = (storage: Storage | undefined, paused: boolean) => {
  try {
    if (paused) storage?.setItem(MOTION_STORAGE_KEY, MOTION_PAUSED_VALUE);
    else storage?.removeItem(MOTION_STORAGE_KEY);
  } catch {
    // Sin almacenamiento la elección vale solo para esta visita.
  }
};

const applyToRoot = (root: HTMLElement | undefined, paused: boolean) => {
  if (!root) return;
  if (paused) root.setAttribute(MOTION_ATTRIBUTE, MOTION_PAUSED_ATTRIBUTE_VALUE);
  else root.removeAttribute(MOTION_ATTRIBUTE);
};

type Listener = () => void;

// Preferencia del visitante para detener las animaciones (WCAG 2.2.2), compartida sin proveedor de contexto.
export const createMotionStore = (storage: Storage | undefined, root: HTMLElement | undefined) => {
  let paused = readStoredPaused(storage);
  applyToRoot(root, paused);
  const listeners = new Set<Listener>();

  return {
    getPaused: () => paused,
    subscribe: (listener: Listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    toggle: () => {
      paused = !paused;
      storePaused(storage, paused);
      applyToRoot(root, paused);
      listeners.forEach((listener) => listener());
    },
    reset: () => {
      paused = readStoredPaused(storage);
      applyToRoot(root, paused);
      listeners.forEach((listener) => listener());
    },
  };
};

const safeStorage = () => {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
};

export const motionStore = createMotionStore(safeStorage(), typeof document === 'undefined' ? undefined : document.documentElement);
