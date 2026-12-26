import { getFadeTiming } from '@styles/toggle-timing';

export const getBottom = (element: HTMLElement) => element.getBoundingClientRect().bottom;

// Compensa con scroll lo que se ha movido el final de la lista: el botón de debajo no cambia de sitio.
export const keepBottom = (list: HTMLElement, before: number) =>
  window.scrollBy({ top: getBottom(list) - before, behavior: 'instant' });

// La lista y todo lo que tiene encima en su sección: al recogerla, puede volver a asomar por arriba de la pantalla.
const getFadingElements = (list: HTMLElement) => {
  const section = list.closest('section');
  const fading: Element[] = [list];
  for (let level: Element | null = list; level && level !== section; level = level.parentElement) {
    for (let above = level.previousElementSibling; above; above = above.previousElementSibling) fading.push(above);
  }
  return fading;
};

// Desvanece la lista y avisa al terminar. Devuelve cómo deshacerlo.
export const fadeOut = (list: HTMLElement, onFinish: () => void) => {
  const timing = getFadeTiming();
  const animations = getFadingElements(list).map((element) => element.animate([{ opacity: 0, offset: 1 }], timing));
  animations[0].onfinish = onFinish;
  return () => {
    animations[0].onfinish = null;
    animations.forEach((animation) => animation.cancel());
  };
};

export const fadeIn = (list: HTMLElement) => {
  const timing: KeyframeAnimationOptions = { ...getFadeTiming(), fill: 'none' };
  getFadingElements(list).forEach((element) => element.animate([{ opacity: 0, offset: 0 }], timing));
};
