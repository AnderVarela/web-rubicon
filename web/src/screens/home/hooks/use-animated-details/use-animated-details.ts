import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { useReducedMotion } from '@hooks/use-reduced-motion';
import { getToggleTiming } from '@styles/toggle-timing';

// Anima la altura del contenido de un <details> al abrirlo y al cerrarlo.
// Sin movimiento, el navegador lo abre y lo cierra como siempre.
export const useAnimatedDetails = () => {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const reducedMotion = useReducedMotion();
  // Al cerrar, <details> sigue abierto hasta que acaba la animación; `expanded` cambia en el momento de pulsar.
  const [expanded, setExpanded] = useState(false);

  useEffect(() => () => animationRef.current?.cancel(), []);

  const onSummaryClick = (event: MouseEvent) => {
    const details = detailsRef.current;
    const content = contentRef.current;
    if (!details || !content || reducedMotion || typeof content.animate !== 'function') return;
    event.preventDefault();

    // Si se pulsa a mitad, la nueva animación arranca desde la altura en la que iba la anterior.
    const from = details.open ? content.offsetHeight : 0;
    const next = !expanded;
    animationRef.current?.cancel();
    details.open = true;
    const to = next ? content.offsetHeight : 0;

    const animation = content.animate([{ height: `${from}px` }, { height: `${to}px` }], getToggleTiming());
    animationRef.current = animation;
    animation.onfinish = () => {
      details.open = next;
      animationRef.current = null;
      animation.cancel();
    };
    setExpanded(next);
  };

  // Cambios que no pasan por el clic: sin animación, o cuando el buscador del navegador abre la respuesta.
  const onToggle = () => {
    if (!animationRef.current && detailsRef.current) setExpanded(detailsRef.current.open);
  };

  return { detailsRef, contentRef, expanded, onSummaryClick, onToggle };
};
