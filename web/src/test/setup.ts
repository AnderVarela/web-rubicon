import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { CONTENT } from '@/content';
import { consentStore } from '@hooks/use-consent';
import { motionStore } from '@hooks/use-motion-preference';
import { HORARIO_DE_PRUEBA } from './horario.fixture';

const HORARIO_REAL = CONTENT.horario;

beforeEach(() => {
  CONTENT.horario = HORARIO_DE_PRUEBA;
});

afterEach(() => {
  cleanup();
  document.body.removeAttribute('data-scroll-lock');
  window.localStorage.clear();
  consentStore.reset();
  motionStore.reset();
  window.history.replaceState(null, '', '/');
  CONTENT.horario = HORARIO_REAL;
});

// jsdom no implementa estas APIs del navegador: son límites externos y se simulan.
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    }) as MediaQueryList;
}

if (!window.scrollTo || String(window.scrollTo).includes('notImplemented')) {
  window.scrollTo = () => undefined;
}

if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = function scrollIntoView() {
    return undefined;
  };
}

if (!Element.prototype.scrollBy) {
  Element.prototype.scrollBy = function scrollBy() {
    return undefined;
  };
}

if (!('ResizeObserver' in window)) {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  Object.defineProperty(window, 'ResizeObserver', { value: ResizeObserverStub, writable: true, configurable: true });
}

if (!('IntersectionObserver' in window)) {
  class IntersectionObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  Object.defineProperty(window, 'IntersectionObserver', { value: IntersectionObserverStub, writable: true, configurable: true });
}
