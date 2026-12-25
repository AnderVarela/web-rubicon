import { CLOSE_DISTANCE, CLOSE_HEIGHT_RATIO, CLOSE_VELOCITY, MIN_FLICK_DISTANCE } from './use-swipe-to-close.const';

// Solo se arrastra hacia abajo y con el contenido arriba del todo: si queda algo por subir, manda el scroll.
export const canStartSwipe = ({ deltaX, deltaY, scrollTop }: { deltaX: number; deltaY: number; scrollTop: number }) =>
  scrollTop <= 0 && deltaY > 0 && deltaY > Math.abs(deltaX);

// Decide al soltar. Si el dedo iba de vuelta hacia arriba, la persona se ha arrepentido y no se cierra.
export const shouldClose = ({ distance, velocity, height }: { distance: number; velocity: number; height: number }) => {
  if (velocity < 0) return false;
  if (velocity >= CLOSE_VELOCITY && distance >= MIN_FLICK_DISTANCE) return true;
  return distance >= Math.min(CLOSE_DISTANCE, height * CLOSE_HEIGHT_RATIO);
};

// Con la página ampliada, el dedo sirve para moverse por ella.
export const isZoomed = () => (window.visualViewport?.scale ?? 1) > 1.01;
