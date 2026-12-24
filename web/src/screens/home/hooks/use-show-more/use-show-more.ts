import { useEffect, useRef, useState, type RefObject } from 'react';

interface ShowMoreOptions {
  // Lista cuyos elementos se despliegan.
  listRef: RefObject<HTMLElement | null>;
  // Adónde se vuelve al recoger.
  anchorRef: RefObject<HTMLElement | null>;
  // Cuántos se ven recogida.
  limit: number;
}

// «Ver todo / Ver menos». Al desplegar, el foco pasa al primer elemento nuevo (con teclado o lector
// de pantalla se sigue por donde se iba); al recoger, se vuelve al principio de la lista.
export const useShowMore = ({ listRef, anchorRef, limit }: ShowMoreOptions) => {
  const [expanded, setExpanded] = useState(false);
  const toggled = useRef(false);

  useEffect(() => {
    if (!toggled.current) return;
    toggled.current = false;
    if (expanded) listRef.current?.querySelectorAll<HTMLElement>('button')[limit]?.focus({ preventScroll: true });
    else anchorRef.current?.scrollIntoView();
  }, [expanded, listRef, anchorRef, limit]);

  const toggle = () => {
    toggled.current = true;
    setExpanded((value) => !value);
  };

  return { expanded, toggle, collapse: () => setExpanded(false) };
};
