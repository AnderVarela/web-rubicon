import { CONSENT_MAX_AGE_MS, CONSENT_STORAGE_KEY, ConsentChoice } from './use-consent.const';
import { readStoredChoice, serializeChoice, storeChoice } from './use-consent.helper';

const NOW = Date.UTC(2026, 11, 20);

describe('consentimiento guardado', () => {
  beforeEach(() => window.localStorage.clear());

  it('guarda la elección con su fecha', () => {
    storeChoice(window.localStorage, ConsentChoice.ALL, NOW);

    expect(window.localStorage.getItem(CONSENT_STORAGE_KEY)).toBe(serializeChoice(ConsentChoice.ALL, NOW));
    expect(readStoredChoice(window.localStorage, NOW)).toBe(ConsentChoice.ALL);
  });

  it('sigue valiendo justo antes de cumplir 12 meses', () => {
    storeChoice(window.localStorage, ConsentChoice.TECHNICAL, NOW);

    expect(readStoredChoice(window.localStorage, NOW + CONSENT_MAX_AGE_MS - 1)).toBe(ConsentChoice.TECHNICAL);
  });

  it('caduca a los 12 meses y se borra para volver a preguntar', () => {
    storeChoice(window.localStorage, ConsentChoice.ALL, NOW);

    expect(readStoredChoice(window.localStorage, NOW + CONSENT_MAX_AGE_MS)).toBeNull();
    expect(window.localStorage.getItem(CONSENT_STORAGE_KEY)).toBeNull();
  });

  it('da 12 meses desde ahora a las elecciones guardadas sin fecha', () => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, ConsentChoice.ALL);

    expect(readStoredChoice(window.localStorage, NOW)).toBe(ConsentChoice.ALL);
    expect(window.localStorage.getItem(CONSENT_STORAGE_KEY)).toBe(serializeChoice(ConsentChoice.ALL, NOW));
  });

  it('ignora valores que no reconoce', () => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, 'quizas|123');

    expect(readStoredChoice(window.localStorage, NOW)).toBeNull();
  });
});
