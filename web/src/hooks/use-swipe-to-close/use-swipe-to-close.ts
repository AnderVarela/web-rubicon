import { useEffect, useEffectEvent, type RefObject } from 'react';
import { STILL_MS } from './use-swipe-to-close.const';
import { canStartSwipe, isZoomed, shouldClose } from './use-swipe-to-close.helper';

interface Swipe {
  startX: number;
  startY: number;
  dragging: boolean;
  distance: number;
  velocity: number;
  lastY: number;
  lastTime: number;
}

// Cierra un panel inferior al deslizarlo hacia abajo. Es un atajo táctil: el panel
// debe tener siempre otra forma de cerrarse (botón, Escape).
export const useSwipeToClose = (panelRef: RefObject<HTMLElement | null>, active: boolean, onClose: () => void) => {
  const close = useEffectEvent(onClose);

  useEffect(() => {
    const panel = panelRef.current;
    if (!active || !panel) return undefined;
    // null: no hay gesto o ya se ha decidido que es scroll, y no se vuelve a mirar hasta el siguiente toque.
    let swipe: Swipe | null = null;

    // Al soltar, el panel vuelve a su sitio o termina de salir con la transición de su CSS.
    const release = () => {
      swipe = null;
      panel.style.transform = '';
      panel.style.transition = '';
    };

    const onTouchStart = (event: TouchEvent) => {
      release();
      if (event.touches.length !== 1 || isZoomed()) return;
      const { clientX, clientY } = event.touches[0];
      swipe = { startX: clientX, startY: clientY, dragging: false, distance: 0, velocity: 0, lastY: clientY, lastTime: event.timeStamp };
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!swipe) return;
      const { clientX, clientY } = event.touches[0];
      const deltaX = clientX - swipe.startX;
      const deltaY = clientY - swipe.startY;

      if (!swipe.dragging) {
        if (!deltaX && !deltaY) return;
        if (!event.cancelable || !canStartSwipe({ deltaX, deltaY, scrollTop: panel.scrollTop })) {
          swipe = null;
          return;
        }
        swipe.dragging = true;
        panel.style.transition = 'none';
      }

      event.preventDefault();
      swipe.distance = Math.max(0, deltaY);
      const elapsed = event.timeStamp - swipe.lastTime;
      // Media con la medida anterior: al levantar el dedo, el último tramo suele frenarse.
      if (elapsed > 0) swipe.velocity = (swipe.velocity + (clientY - swipe.lastY) / elapsed) / 2;
      swipe.lastY = clientY;
      swipe.lastTime = event.timeStamp;
      panel.style.transform = `translateY(${swipe.distance}px)`;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!swipe?.dragging) return;
      const { distance, lastTime } = swipe;
      const velocity = event.timeStamp - lastTime > STILL_MS ? 0 : swipe.velocity;
      const closes = shouldClose({ distance, velocity, height: panel.offsetHeight });
      release();
      if (closes) close();
    };

    panel.addEventListener('touchstart', onTouchStart, { passive: true });
    // No es pasivo: mientras se arrastra el panel hay que impedir que el navegador haga scroll.
    panel.addEventListener('touchmove', onTouchMove, { passive: false });
    panel.addEventListener('touchend', onTouchEnd);
    panel.addEventListener('touchcancel', release);
    return () => {
      panel.removeEventListener('touchstart', onTouchStart);
      panel.removeEventListener('touchmove', onTouchMove);
      panel.removeEventListener('touchend', onTouchEnd);
      panel.removeEventListener('touchcancel', release);
      release();
    };
  }, [panelRef, active]);
};
