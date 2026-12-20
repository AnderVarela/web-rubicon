import { CONSENT_MAX_AGE_MS, CONSENT_SEPARATOR, CONSENT_STORAGE_KEY, ConsentChoice } from './use-consent.const';

export interface ConsentState {
  choice: ConsentChoice | null;
  settingsOpen: boolean;
}

const isChoice = (value: string | null | undefined): value is ConsentChoice => Object.values(ConsentChoice).includes(value as ConsentChoice);

export const serializeChoice = (choice: ConsentChoice, savedAt: number) => `${choice}${CONSENT_SEPARATOR}${savedAt}`;

const writeChoice = (storage: Storage | undefined, choice: ConsentChoice, savedAt: number) => {
  try {
    storage?.setItem(CONSENT_STORAGE_KEY, serializeChoice(choice, savedAt));
  } catch {
    // Sin almacenamiento la elección vale solo para esta visita.
  }
};

// El almacenamiento puede fallar (navegación privada, cookies bloqueadas): entonces se vuelve a preguntar.
export const readStoredChoice = (storage: Storage | undefined, now = Date.now()): ConsentChoice | null => {
  let value: string | null;
  try {
    value = storage?.getItem(CONSENT_STORAGE_KEY) ?? null;
  } catch {
    return null;
  }
  if (value === null) return null;

  const [choice, savedAtText] = value.split(CONSENT_SEPARATOR);
  if (!isChoice(choice)) return null;

  // Elecciones guardadas antes de que hubiera fecha: el plazo de 12 meses empieza ahora.
  if (savedAtText === undefined) {
    writeChoice(storage, choice, now);
    return choice;
  }

  const savedAt = Number(savedAtText);
  if (!Number.isFinite(savedAt) || now - savedAt >= CONSENT_MAX_AGE_MS) {
    try {
      storage?.removeItem(CONSENT_STORAGE_KEY);
    } catch {
      // Nada que limpiar si no hay almacenamiento.
    }
    return null;
  }
  return choice;
};

export const storeChoice = (storage: Storage | undefined, choice: ConsentChoice, now = Date.now()) => writeChoice(storage, choice, now);

type Listener = () => void;

// Estado compartido por el banner, el diálogo, el mapa y el pie, sin proveedor de contexto.
export const createConsentStore = (storage: Storage | undefined) => {
  let state: ConsentState = { choice: readStoredChoice(storage), settingsOpen: false };
  const listeners = new Set<Listener>();
  const set = (next: Partial<ConsentState>) => {
    state = { ...state, ...next };
    listeners.forEach((listener) => listener());
  };

  return {
    getState: () => state,
    subscribe: (listener: Listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    choose: (choice: ConsentChoice) => {
      storeChoice(storage, choice);
      set({ choice, settingsOpen: false });
    },
    openSettings: () => set({ settingsOpen: true }),
    closeSettings: () => set({ settingsOpen: false }),
    reset: () => set({ choice: readStoredChoice(storage), settingsOpen: false }),
  };
};

const safeStorage = () => {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
};

export const consentStore = createConsentStore(safeStorage());
