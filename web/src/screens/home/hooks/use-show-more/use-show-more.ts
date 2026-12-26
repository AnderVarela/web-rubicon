import { useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { useReducedMotion } from '@hooks/use-reduced-motion';
import { fadeIn, fadeOut, getBottom, keepBottom } from './use-show-more.helper';

interface ShowMoreOptions {
  // Lista cuyos elementos se despliegan. El botón va justo debajo.
  listRef: RefObject<HTMLElement | null>;
  // Cuántos se ven recogida.
  limit: number;
}

// «Ver todo / Ver menos». Al desplegar, el foco pasa al primer elemento nuevo (con teclado o lector
// de pantalla se sigue por donde se iba); al recoger, la lista cambia con un fundido y el botón se
// queda en el mismo punto de la pantalla.
export const useShowMore = ({ listRef, limit }: ShowMoreOptions) => {
  const reducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  // Mientras se desvanece, los elementos siguen en la lista aunque el botón ya diga «Ver todo».
  const [collapsing, setCollapsing] = useState(false);
  // Dónde acababa la lista antes del cambio; null si no hay nada que compensar.
  const bottomBefore = useRef<number | null>(null);
  const fades = useRef(false);

  // Los dos efectos van antes de pintar, para que no se vea ningún salto.
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!collapsing || !list) return undefined;
    return fadeOut(list, () => {
      bottomBefore.current = getBottom(list);
      setCollapsing(false);
    });
  }, [collapsing, listRef]);

  useLayoutEffect(() => {
    const list = listRef.current;
    const before = bottomBefore.current;
    if (collapsing || before === null || !list) return;
    bottomBefore.current = null;
    if (expanded) {
      list.querySelectorAll<HTMLElement>('button')[limit]?.focus({ preventScroll: true });
      return;
    }
    keepBottom(list, before);
    if (fades.current) fadeIn(list);
  }, [expanded, collapsing, listRef, limit]);

  const toggle = () => {
    const list = listRef.current;
    fades.current = expanded && !reducedMotion && typeof list?.animate === 'function';
    bottomBefore.current = list && !fades.current ? getBottom(list) : null;
    setCollapsing(fades.current);
    setExpanded(!expanded);
  };

  const collapse = () => {
    setCollapsing(false);
    setExpanded(false);
  };

  return { expanded, showAll: expanded || collapsing, toggle, collapse };
};
